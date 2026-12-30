import fs from 'node:fs';
import path from 'node:path';
import vm from 'node:vm';
import { fileURLToPath } from 'node:url';

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const DEPLOY_DIR = path.resolve(__dirname, '..', 'netlify_deploy');

const ERRORS = [];
const WARNINGS = [];

function walkHtml(dir) {
  const results = [];
  if (!fs.existsSync(dir)) return results;
  for (const ent of fs.readdirSync(dir, { withFileTypes: true })) {
    const full = path.join(dir, ent.name);
    if (ent.isDirectory()) results.push(...walkHtml(full));
    else if (ent.name.endsWith('.html')) results.push(full);
  }
  return results;
}

function calcEan13CheckDigit(first12) {
  let sum = 0;
  for (let i = 0; i < 12; i++) {
    const d = Number(first12.charAt(i));
    sum += (i % 2 === 0) ? d : d * 3;
  }
  return String((10 - (sum % 10)) % 10);
}

function isValidEan13(raw) {
  const s = String(raw || '').trim();
  if (!/^04\d{11}$/.test(s)) return false;
  return calcEan13CheckDigit(s.slice(0, 12)) === s.charAt(12);
}

function checkStandardsUnitTests() {
  const tests = [
    ['0400000000015', true],
    ['0400000000022', true],
    ['0400000000039', true],
    ['0400000000046', true],
    ['0400000000014', false],
    ['400000000015', false],
    ['5000000000015', false],
  ];
  for (const [code, expected] of tests) {
    const got = isValidEan13(code);
    if (got !== expected) ERRORS.push(`EAN-13 unit test failed for ${code}: expected ${expected}, got ${got}`);
  }
  const qrRegex = /^RXT1:[A-Za-z0-9_-]{43}$/;
  const samples = [
    'RXT1:AAECAwQFBgcICQoLDA0ODxAREhMUFRYXGBkaGxwdHh8',
    'RXT1:BBECAwQFBgcICQoLDA0ODxAREhMUFRYXGBkaGxwdHh9',
  ];
  for (const tok of samples) {
    if (!qrRegex.test(tok)) ERRORS.push(`QR token format test failed for ${tok}`);
  }
}

function checkJsAssets() {
  for (const name of ['astryx-motion-v4.js', 'roxsel-platform-v4.js', 'seatlayer-runtime-v4.js']) {
    const fp = path.join(DEPLOY_DIR, 'assets', name);
    if (!fs.existsSync(fp)) {
      ERRORS.push(`Missing required deployed JS asset: assets/${name}`);
      continue;
    }
    try {
      new vm.Script(fs.readFileSync(fp, 'utf8'), { filename: `assets/${name}` });
    } catch (err) {
      ERRORS.push(`JS syntax error in assets/${name}: ${err.message}`);
    }
  }
}

function checkPage(filePath) {
  const rel = path.relative(DEPLOY_DIR, filePath).replace(/\\/g, '/');
  const isEmbedAsset = rel.startsWith('assets/');
  const html = fs.readFileSync(filePath, 'utf8');

  const scriptRe = /<script(?:\s[^>]*)?>([\s\S]*?)<\/script>/gi;
  let m;
  let sIdx = 0;
  while ((m = scriptRe.exec(html)) !== null) {
    const openTag = m[0].slice(0, m[0].indexOf('>'));
    if (/\bsrc\s*=/.test(openTag)) continue;
    const typeMatch = openTag.match(/\btype\s*=\s*["']?([^"'\s>]+)/i);
    if (typeMatch) {
      const t = typeMatch[1].toLowerCase();
      if (t !== 'text/javascript' && t !== 'application/javascript' && t !== 'module') continue;
    }
    const body = m[1].trim();
    if (!body) continue;
    sIdx += 1;
    try {
      new vm.Script(body, { filename: `${rel}#script${sIdx}` });
    } catch (err) {
      ERRORS.push(`JS syntax error in ${rel} (script #${sIdx}): ${err.message}`);
    }
  }

  if (isEmbedAsset) {
    if (/['"]\/contact['"]\s*:\s*['"]\.\.\/01_public_web\/organiser-profile\.html['"]/.test(html)) {
      ERRORS.push(`QA regression (H-2): /contact still routes to organiser-profile.html in ${rel}`);
    }
    return;
  }

  const staticHtml = html
    .replace(/<script[\s\S]*?<\/script>/gi, '')
    .replace(/<style[\s\S]*?<\/style>/gi, '')
    .replace(/<!--[\s\S]*?-->/g, '');
  const refRe = /\b(?:href|src)\s*=\s*"([^"]+)"/gi;
  while ((m = refRe.exec(staticHtml)) !== null) {
    const rawUrl = m[1].trim();
    if (
      !rawUrl || rawUrl.startsWith('#') || rawUrl.startsWith('http://') ||
      rawUrl.startsWith('https://') || rawUrl.startsWith('mailto:') ||
      rawUrl.startsWith('tel:') || rawUrl.startsWith('data:') || rawUrl.startsWith('javascript:')
    ) continue;
    const clean = rawUrl.split('#')[0].split('?')[0];
    if (!clean) continue;
    const target = path.resolve(path.dirname(filePath), clean);
    if (!fs.existsSync(target)) {
      ERRORS.push(`Broken internal link in ${rel}: ${rawUrl} -> ${path.relative(DEPLOY_DIR, target)}`);
    }
  }

  if (/checkout\.html\?free=1["']/.test(html)) {
    ERRORS.push(`QA regression (C-4): checkout.html?free=1 missing &event=<slug> in ${rel}`);
  }
  if (/href=["']\.\.\/assets\/[^"']+\.html/i.test(staticHtml) || /Open Full Screen/i.test(staticHtml)) {
    ERRORS.push(`QA regression (flow-escape): Direct link to raw assets/*.html or "Open Full Screen" found in ${rel}`);
  }
  if (/type="email"[^>]*maxlength="180"/i.test(html)) {
    ERRORS.push(`QA regression (D01): stale email maxlength="180" (must be 254) in ${rel}`);
  }
  if (/\/01_public_web\/resale\.html/i.test(html) === false && rel === '01_public_web/index.html' && !/resale\.html/.test(html)) {
    ERRORS.push(`Missing link to guest Resale Portal (resale.html) in ${rel}`);
  }
  if (rel === '01_public_web/contact.html' && /value="Ranjith Silva"/.test(html)) {
    ERRORS.push(`QA regression (M-13): contact.html still pre-fills Ranjith Silva`);
  }
  if (/\/\^ops@\|smokearts\/i/.test(html)) {
    ERRORS.push(`QA regression (H-7): wildcard ops@/smokearts admin escalation still present in ${rel}`);
  }

  const forbidden = [
    { name: 'US spelling (organizer)', re: /\borganizers?\b/i },
    { name: 'US spelling (customize)', re: /\bcustomiz(?:e|ed|es|ing|ation)\b/i },
    { name: 'US spelling (unauthorized)', re: /\bunauthorized\b/i },
    { name: 'US spelling (installments)', re: /\binstallments?\b/i },
    { name: 'US spelling (Privacy Center)', re: /Privacy Center/i },
    { name: 'US spelling (canceled)', re: /\bcanceled\b/i },
    { name: 'US spelling (fulfillment)', re: /\bfulfillment\b/i },
    { name: 'Stale fee (£0.69)', re: /£0\.69/ },
    { name: 'Stale fee (£0.48)', re: /£0\.48/ },
    { name: 'Dev leak (Developer Pack)', re: /Developer Pack/i },
    { name: 'Dev leak (01_box_office_schema.sql)', re: /01_box_office_schema\.sql/i },
    { name: 'Dev leak (01_prepaid_v1.sql)', re: /01_prepaid_v1\.sql/i },
    { name: 'Dev leak (HY-12)', re: /\bHY-12\b/ },
    { name: 'Dev leak (P12 FLAT250)', re: /P12 FLAT250/ },
    { name: 'Dev leak (api.openapi.yaml)', re: /api\.openapi\.yaml/i },
    { name: 'Dev leak (001_schema.sql)', re: /001_schema\.sql/i },
    { name: 'Dev leak (event-service.mjs)', re: /event-service\.mjs/i },
    { name: 'Dev leak (monitor.mjs)', re: /monitor\.mjs/i },
    { name: 'Dev leak (payment_adapter.mjs)', re: /payment_adapter\.mjs/i },
    { name: 'Dev leak (Phase 3)', re: /Phase\s+3\b/i },
  ];
  const textOnly = html.replace(/<style[\s\S]*?<\/style>/gi, '').replace(/<!--[\s\S]*?-->/g, '');
  for (const rule of forbidden) {
    if (rule.re.test(textOnly)) {
      const match = textOnly.match(rule.re);
      ERRORS.push(`${rule.name} found in ${rel}: "${match ? match[0] : ''}"`);
    }
  }

  if (rel !== 'index.html') {
    if (!/lang="en-GB"/i.test(html)) WARNINGS.push(`Missing lang="en-GB" in ${rel}`);
    if (!/class="rx-skip"/.test(html)) WARNINGS.push(`Missing WCAG skip link in ${rel}`);
    if (!/id="mainContent"/.test(html)) WARNINGS.push(`Missing #mainContent landmark in ${rel}`);
  }
}

function main() {
  if (!fs.existsSync(DEPLOY_DIR)) {
    console.error(`FAIL: Missing build folder ${DEPLOY_DIR}. Run "node generator/build-html-v3.mjs" first.`);
    process.exit(1);
  }
  checkStandardsUnitTests();
  checkJsAssets();
  const files = walkHtml(DEPLOY_DIR);
  const appFiles = files.filter((f) => !path.relative(DEPLOY_DIR, f).startsWith('assets'));
  for (const f of files) checkPage(f);

  console.log(`Checked ${appFiles.length} app HTML pages (+ ${files.length - appFiles.length} embedded asset HTMLs).`);
  if (WARNINGS.length) {
    console.log(`\nWARNINGS (${WARNINGS.length}):`);
    for (const w of WARNINGS) console.log('  - ' + w);
  }
  if (ERRORS.length) {
    console.error(`\nFAIL: ${ERRORS.length} error(s) found:`);
    for (const e of ERRORS) console.error('  ✗ ' + e);
    process.exit(1);
  }
  console.log('\nPASS: Zero syntax errors, zero broken internal links, zero QA/US/dev-leak regressions, and EAN-13/QR checks passed.');
}

main();
