import fs from 'node:fs';
import path from 'node:path';
import zlib from 'node:zlib';
import { fileURLToPath } from 'node:url';
import { SUN6_ROOT, ASSETS_DIR, FONT_SOURCE_DIR } from './tokens-v3.mjs';
import { buildCssV4 } from './lib/css-v4.mjs';
import { buildPublicWebScreens } from './surfaces/01-public-web.mjs';
import { buildAuthOnboardingScreens } from './surfaces/02-auth-onboarding.mjs';
import { buildOrganiserStudioScreens } from './surfaces/03-organiser-studio.mjs';
import { buildScannerAdminScreens } from './surfaces/04-scanner-admin.mjs';
import {
  buildEmbedHookScript,
  transformPricingV4Html,
  transformFeatureAtlasHtml,
  transformHowItWorksHtml,
  transformOurStoryHtml,
  transformWalletV2Html,
  transformPrepaidPaygV2Html,
  transformTicketConfigV6Html,
  transformPromotionsV7Html,
  transformEmbeddedModuleHtml,
} from './lib/embed-transforms-v3.mjs';

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const UPDATE_ROOT = path.resolve(__dirname, '..');
const OUT_DIR = path.join(UPDATE_ROOT, 'netlify_deploy');
const ZIP_PATH = path.join(UPDATE_ROOT, 'Roxsel_v5_QA_Fixed.zip');
const SKIP_ZIP = process.argv.includes('--no-zip');

// Read-only inputs from sun_6_dec/ (never modified!)
const SL_MANIFEST_PATH = path.join(SUN6_ROOT, 'generator', 'seatlayer-public-v3.json');
const SL_STAGES_JS_PATH = path.join(SUN6_ROOT, 'generator', 'seatlayer-stages-v3.js');
const slManifest = fs.existsSync(SL_MANIFEST_PATH)
  ? JSON.parse(fs.readFileSync(SL_MANIFEST_PATH, 'utf8'))
  : { provider: 'seatlayer', events: {} };

const EMBED_SOURCES = [
  {
    src: path.join(SUN6_ROOT, 'handover_v6.1', 'roxsel-developer-handover', 'reference', 'roxsel-ticket-configuration-v6.html'),
    dest: 'ticket-config-v6.html',
    transform: transformTicketConfigV6Html,
  },
  {
    src: path.join(SUN6_ROOT, 'handover_v7.1', 'roxsel-promotions-v2-fees.html'),
    dest: 'promotions-v7.html',
    transform: transformPromotionsV7Html,
  },
  {
    src: path.join(__dirname, 'sources', 'roxsel-pricing-v5.html'),
    dest: 'pricing-v4.html',
    transform: transformPricingV4Html,
  },
  {
    src: path.join(__dirname, 'sources', 'roxsel-pricing-v5.html'),
    dest: 'pricing-v5.html',
    transform: transformPricingV4Html,
  },
  {
    src: path.join(SUN6_ROOT, 'handover_prepaid_payg_v2', 'index.html'),
    dest: 'prepaid-payg-v2.html',
    transform: transformPrepaidPaygV2Html,
  },
  {
    src: path.join(SUN6_ROOT, 'handover_dec11', 'wallet_v2', 'Roxsel_My_Tickets_Signature_Wallet_v2.html'),
    dest: 'my-tickets-wallet-v2.html',
    transform: transformWalletV2Html,
  },
  {
    src: path.join(SUN6_ROOT, 'handover_dec11', 'our_story', 'Our-Story-Page-preview.html'),
    dest: 'our-story-v1.html',
    transform: transformOurStoryHtml,
  },
  {
    src: path.join(SUN6_ROOT, 'handover_dec11', 'feature_atlas', 'roxsel-feature-atlas-imperial.html'),
    dest: 'feature-atlas-v1.html',
    transform: transformFeatureAtlasHtml,
  },
  {
    src: path.join(SUN6_ROOT, 'handover_dec11', 'how_it_works.html'),
    dest: 'how-it-works-v1.html',
    transform: transformHowItWorksHtml,
  },
  {
    src: path.join(SUN6_ROOT, 'handover_dec11', 'event_studio_v4', 'reference', 'Roxsel_Event_Studio_v4_Light_Ticket_Design.html'),
    dest: 'event-studio-v4.html',
    transform: transformEmbeddedModuleHtml,
  },
];

function copyWithEmbedHook(srcPath, destPath, transformFn) {
  if (!fs.existsSync(srcPath)) {
    console.warn(`  [warn] Missing optional embed source: ${srcPath}`);
    return false;
  }
  let html = fs.readFileSync(srcPath, 'utf8');
  if (typeof transformFn === 'function') {
    html = transformFn(html);
  }
  const embedHook = buildEmbedHookScript();
  html = html.includes('</head>')
    ? html.replace('</head>', embedHook + '</head>')
    : html.includes('<style>')
      ? html.replace('<style>', embedHook + '<style>')
      : html.includes('</body>')
        ? html.replace('</body>', embedHook + '</body>')
        : html.replace('</html>', embedHook + '</html>');
  fs.writeFileSync(destPath, html, 'utf8');
  return true;
}

function buildServeScript() {
  return `import http from 'node:http';
import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const ROOT_PREFIX = __dirname.endsWith(path.sep) ? __dirname : __dirname + path.sep;
const PORT = Number(process.env.PORT || 4173);
const MAX_BODY_BYTES = 64 * 1024;

function loadSeatLayerSecret() {
  if (process.env.SEATLAYER_SECRET_KEY) return process.env.SEATLAYER_SECRET_KEY.trim();
  for (const envFile of [path.join(__dirname, '.env'), path.resolve(__dirname, '..', '.env')]) {
    try {
      if (!fs.existsSync(envFile)) continue;
      const lines = fs.readFileSync(envFile, 'utf8').split(/\\r?\\n/);
      for (const ln of lines) {
        const m = ln.match(/^\\s*SEATLAYER_SECRET_KEY\\s*=\\s*(.+?)\\s*$/);
        if (m) return m[1].replace(/^["']|["']$/g, '');
      }
    } catch {}
  }
  return '';
}

const MIME = {
  '.html': 'text/html; charset=utf-8',
  '.css': 'text/css; charset=utf-8',
  '.js': 'application/javascript; charset=utf-8',
  '.mjs': 'application/javascript; charset=utf-8',
  '.json': 'application/json; charset=utf-8',
  '.jpg': 'image/jpeg',
  '.jpeg': 'image/jpeg',
  '.png': 'image/png',
  '.webp': 'image/webp',
  '.svg': 'image/svg+xml',
  '.ttf': 'font/ttf',
};

function isAllowedLocalOrigin(originHeader) {
  if (!originHeader) return true;
  try {
    const u = new URL(originHeader);
    return (u.hostname === '127.0.0.1' || u.hostname === 'localhost' || u.hostname === '::1') && (u.protocol === 'http:' || u.protocol === 'https:');
  } catch {
    return false;
  }
}

function readBody(req) {
  return new Promise((resolve, reject) => {
    const chunks = [];
    let size = 0;
    req.on('data', (c) => {
      size += c.length;
      if (size > MAX_BODY_BYTES) {
        const err = new Error('Payload too large');
        err.statusCode = 413;
        reject(err);
        req.destroy();
        return;
      }
      chunks.push(c);
    });
    req.on('end', () => resolve(Buffer.concat(chunks).toString('utf8')));
    req.on('error', (err) => reject(err));
  });
}

function sendJson(res, status, obj) {
  res.writeHead(status, { 'Content-Type': 'application/json; charset=utf-8', 'Cache-Control': 'no-store' });
  res.end(JSON.stringify(obj));
}

http.createServer(async (req, res) => {
  let urlPath = '/';
  try {
    urlPath = decodeURIComponent((req.url || '/').split('?')[0]);
  } catch {
    return sendJson(res, 400, { ok: false, error: 'Malformed URL encoding' });
  }

  if (urlPath.startsWith('/api/seatlayer/')) {
    if (!isAllowedLocalOrigin(req.headers.origin)) {
      return sendJson(res, 403, { ok: false, error: 'Cross-origin API access denied' });
    }
    const secret = loadSeatLayerSecret();

    if (req.method === 'GET' && urlPath === '/api/seatlayer/maps') {
      const localMaps = [
        { key: 'autumn-gala-2026', label: 'Royal Albert Hall · Main Auditorium', seats: 1201, source: 'bundled' },
        { key: 'colombo-cricket-fiesta-2026', label: 'Sugathadasa Stadium Oval', seats: 4170, source: 'bundled' },
        { key: 'winter-carols-2026', label: 'Symphony Hall · Birmingham', seats: 872, source: 'bundled' },
        { key: 'chennai-margazhi-2026', label: 'Music Academy Auditorium · Chennai', seats: 946, source: 'bundled' },
        { key: 'london-festival-2026', label: 'Troxy Hall · London Arena', seats: 9492, source: 'bundled' },
      ];
      if (!secret) {
        return sendJson(res, 200, { ok: true, cloudConnected: false, mcpUrl: 'https://mcp.seatlayer.io/mcp', maps: localMaps });
      }
      try {
        const ac = new AbortController();
        const timer = setTimeout(() => ac.abort(), 4000);
        const upstream = await fetch('https://api.seatlayer.io/v1/events', {
          headers: { authorization: 'Bearer ' + secret },
          signal: ac.signal,
        }).finally(() => clearTimeout(timer));
        const data = upstream.ok ? await upstream.json() : null;
        const remote = Array.isArray(data && data.events) ? data.events : [];
        return sendJson(res, 200, { ok: true, cloudConnected: upstream.ok, mcpUrl: 'https://mcp.seatlayer.io/mcp', maps: localMaps, remoteCount: remote.length });
      } catch {
        return sendJson(res, 200, { ok: true, cloudConnected: false, mcpUrl: 'https://mcp.seatlayer.io/mcp', maps: localMaps });
      }
    }

    if (req.method === 'POST' && urlPath === '/api/seatlayer/events/clone-map') {
      let raw = '';
      try { raw = await readBody(req); } catch (err) { return sendJson(res, err.statusCode || 400, { ok: false, error: err.message }); }
      let parsed = {};
      try { parsed = JSON.parse(raw || '{}'); } catch {}
      const eventSlug = String(parsed.eventSlug || '').replace(/[^a-zA-Z0-9_-]/g, '');
      const templateEventKey = String(parsed.templateEventKey || 'autumn-gala-2026').replace(/[^a-zA-Z0-9_-]/g, '');
      const title = String(parsed.title || eventSlug || 'New Event');
      if (!eventSlug) return sendJson(res, 400, { ok: false, error: 'Missing eventSlug' });
      if (!secret) {
        return sendJson(res, 200, { ok: true, mode: 'local-template', eventSlug, templateEventKey, message: 'Linked bundled map template locally.' });
      }
      try {
        const ac = new AbortController();
        const timer = setTimeout(() => ac.abort(), 4000);
        const upstream = await fetch('https://api.seatlayer.io/v1/events/' + encodeURIComponent(templateEventKey) + '/clone', {
          method: 'POST',
          headers: { authorization: 'Bearer ' + secret, 'content-type': 'application/json' },
          body: JSON.stringify({ key: eventSlug, name: title }),
          signal: ac.signal,
        }).finally(() => clearTimeout(timer));
        if (upstream.ok) {
          const data = await upstream.json();
          return sendJson(res, 200, Object.assign({ ok: true, mode: 'seatlayer-cloud', eventSlug, templateEventKey }, data));
        }
        return sendJson(res, 200, { ok: true, mode: 'local-template', eventSlug, templateEventKey, reason: 'SeatLayer cloud clone unavailable (' + upstream.status + '); using local template.' });
      } catch {
        return sendJson(res, 200, { ok: true, mode: 'local-template', eventSlug, templateEventKey, reason: 'SeatLayer API unreachable; using local template.' });
      }
    }

    if (req.method === 'POST' && urlPath === '/api/seatlayer/buyer-access') {
      let raw = '';
      try { raw = await readBody(req); } catch (err) { return sendJson(res, err.statusCode || 400, { available: false, error: err.message }); }
      let parsed = {};
      try { parsed = JSON.parse(raw || '{}'); } catch {}
      const eventKey = String(parsed.eventKey || 'autumn-gala-2026').replace(/[^a-zA-Z0-9_-]/g, '');
      const allowedOrigin = parsed.origin || req.headers.origin || ('http://127.0.0.1:' + PORT);
      if (!secret) {
        return sendJson(res, 200, { available: false, reason: 'SEATLAYER_SECRET_KEY not configured; using interactive local floorplans' });
      }
      try {
        const ac = new AbortController();
        const timer = setTimeout(() => ac.abort(), 4000);
        const upstream = await fetch('https://api.seatlayer.io/v1/events/' + encodeURIComponent(eventKey) + '/buyer-access-sessions', {
          method: 'POST',
          headers: { authorization: 'Bearer ' + secret, 'content-type': 'application/json' },
          body: JSON.stringify({ includePublic: true, allowedOrigin, expiresInSeconds: 1800 }),
          signal: ac.signal,
        }).finally(() => clearTimeout(timer));
        const data = await upstream.json();
        return sendJson(res, upstream.ok ? 200 : upstream.status, Object.assign({ available: upstream.ok }, data));
      } catch (err) {
        return sendJson(res, 200, { available: false, reason: err.name === 'AbortError' ? 'SeatLayer API timed out' : err.message });
      }
    }

    return sendJson(res, 404, { ok: false, error: 'Unknown API endpoint' });
  }

  const relClean = urlPath.replace(/\\\\/g, '/').replace(/^\\/+/, '');
  const candidate = path.resolve(__dirname, relClean || 'index.html');
  if (candidate !== __dirname && !candidate.startsWith(ROOT_PREFIX)) {
    res.writeHead(403);
    return res.end('Forbidden');
  }
  const baseName = path.basename(candidate).toLowerCase();
  if (baseName.startsWith('.env') || baseName === 'serve.mjs' || candidate.includes(path.sep + 'netlify' + path.sep)) {
    res.writeHead(403);
    return res.end('Forbidden');
  }
  let filePath = candidate;
  if (fs.existsSync(filePath) && fs.statSync(filePath).isDirectory()) {
    filePath = path.join(filePath, 'index.html');
  }
  if (!fs.existsSync(filePath)) {
    res.writeHead(404);
    return res.end('Not found');
  }
  res.writeHead(200, { 'Content-Type': MIME[path.extname(filePath).toLowerCase()] || 'application/octet-stream' });
  fs.createReadStream(filePath).pipe(res);
}).listen(PORT, '127.0.0.1', () => {
  console.log('Roxsel v5 (QA Fixed) running at http://127.0.0.1:' + PORT + '/');
  console.log('SeatLayer Cloud API:', loadSeatLayerSecret() ? 'LIVE ENABLED' : 'OFFLINE INTERACTIVE FLOORPLANS (set SEATLAYER_SECRET_KEY in .env to enable Cloud holds)');
});
`;
}

function buildNetlifyToml() {
  return `[build]
  publish = "."

[functions]
  directory = "netlify/functions"
  node_bundler = "esbuild"

[[redirects]]
  from = "/api/seatlayer/maps"
  to = "/.netlify/functions/seatlayer-maps"
  status = 200

[[redirects]]
  from = "/api/seatlayer/events/clone-map"
  to = "/.netlify/functions/seatlayer-clone-map"
  status = 200

[[redirects]]
  from = "/api/seatlayer/buyer-access"
  to = "/.netlify/functions/seatlayer-buyer-access"
  status = 200

[[headers]]
  for = "/*"
  [headers.values]
    X-Frame-Options = "SAMEORIGIN"
    X-Content-Type-Options = "nosniff"
    Referrer-Policy = "strict-origin-when-cross-origin"
    Permissions-Policy = "camera=(self), microphone=(), geolocation=()"
    Content-Security-Policy = "default-src 'self' data: blob: https://cdn.seatlayer.io https://api.seatlayer.io; script-src 'self' 'unsafe-inline' https://cdn.seatlayer.io; style-src 'self' 'unsafe-inline' https://fonts.googleapis.com; img-src 'self' data: blob: https:; font-src 'self' data: https://fonts.gstatic.com; connect-src 'self' https://api.seatlayer.io https://cdn.seatlayer.io; frame-src 'self' https://cdn.seatlayer.io https://www.openstreetmap.org https://maps.google.com;"

[[headers]]
  for = "/assets/*"
  [headers.values]
    Cache-Control = "public, max-age=0, must-revalidate"
`;
}

function buildRootRedirectHtml() {
  return `<!DOCTYPE html>
<html lang="en-GB">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width, initial-scale=1">
<meta http-equiv="refresh" content="0; url=./01_public_web/index.html">
<title>Roxsel Tickets v5</title>
<script>window.location.replace('./01_public_web/index.html');</script>
</head>
<body>
<p>Opening <a href="./01_public_web/index.html">Roxsel Tickets</a>...</p>
</body>
</html>
`;
}

function copyDirRecursive(srcDir, destDir) {
  if (!fs.existsSync(srcDir)) return;
  fs.mkdirSync(destDir, { recursive: true });
  for (const ent of fs.readdirSync(srcDir, { withFileTypes: true })) {
    const src = path.join(srcDir, ent.name);
    const dest = path.join(destDir, ent.name);
    if (ent.isDirectory()) copyDirRecursive(src, dest);
    else fs.copyFileSync(src, dest);
  }
}

const CRC32_TABLE = new Uint32Array(256);
for (let i = 0; i < 256; i++) {
  let c = i;
  for (let j = 0; j < 8; j++) c = (c & 1) ? (0xedb88320 ^ (c >>> 1)) : (c >>> 1);
  CRC32_TABLE[i] = c >>> 0;
}

function crc32(buf) {
  let c = 0xffffffff;
  for (let i = 0; i < buf.length; i++) c = CRC32_TABLE[(c ^ buf[i]) & 0xff] ^ (c >>> 8);
  return (c ^ 0xffffffff) >>> 0;
}

function collectFilesPosix(rootDir, curDir = rootDir, list = []) {
  for (const ent of fs.readdirSync(curDir, { withFileTypes: true })) {
    const full = path.join(curDir, ent.name);
    if (ent.isDirectory()) collectFilesPosix(rootDir, full, list);
    else if (ent.isFile()) {
      list.push({ full, name: path.relative(rootDir, full).split(path.sep).join('/') });
    }
  }
  return list;
}

// Pure Node.js ZIP writer: guarantees POSIX '/' separators (fixes Netlify's backslash rejection of PowerShell 5.1 Compress-Archive)
function makeZip(zipPath, srcDir) {
  if (fs.existsSync(zipPath)) fs.unlinkSync(zipPath);
  const files = collectFilesPosix(srcDir).sort((a, b) => a.name.localeCompare(b.name));
  const now = new Date();
  const dosTime = ((now.getHours() & 0x1f) << 11) | ((now.getMinutes() & 0x3f) << 5) | ((now.getSeconds() >>> 1) & 0x1f);
  const dosDate = (((Math.max(1980, now.getFullYear()) - 1980) & 0x7f) << 9) | (((now.getMonth() + 1) & 0x0f) << 5) | (now.getDate() & 0x1f);
  const unixFileAttrs = (0o100644 << 16) >>> 0;

  const localParts = [];
  const centralParts = [];
  let offset = 0;

  for (const file of files) {
    const raw = fs.readFileSync(file.full);
    const nameBuf = Buffer.from(file.name, 'utf8');
    const deflated = raw.length > 0 ? zlib.deflateRawSync(raw, { level: 6 }) : raw;
    const useStore = raw.length === 0 || deflated.length >= raw.length;
    const method = useStore ? 0 : 8;
    const payload = useStore ? raw : deflated;
    const crc = crc32(raw);

    const lfh = Buffer.alloc(30);
    lfh.writeUInt32LE(0x04034b50, 0);
    lfh.writeUInt16LE(20, 4);
    lfh.writeUInt16LE(0x0800, 6);
    lfh.writeUInt16LE(method, 8);
    lfh.writeUInt16LE(dosTime, 10);
    lfh.writeUInt16LE(dosDate, 12);
    lfh.writeUInt32LE(crc, 14);
    lfh.writeUInt32LE(payload.length, 18);
    lfh.writeUInt32LE(raw.length, 22);
    lfh.writeUInt16LE(nameBuf.length, 26);
    lfh.writeUInt16LE(0, 28);
    localParts.push(lfh, nameBuf, payload);

    const cdh = Buffer.alloc(46);
    cdh.writeUInt32LE(0x02014b50, 0);
    cdh.writeUInt16LE(0x0314, 4);
    cdh.writeUInt16LE(20, 6);
    cdh.writeUInt16LE(0x0800, 8);
    cdh.writeUInt16LE(method, 10);
    cdh.writeUInt16LE(dosTime, 12);
    cdh.writeUInt16LE(dosDate, 14);
    cdh.writeUInt32LE(crc, 16);
    cdh.writeUInt32LE(payload.length, 20);
    cdh.writeUInt32LE(raw.length, 24);
    cdh.writeUInt16LE(nameBuf.length, 28);
    cdh.writeUInt16LE(0, 30);
    cdh.writeUInt16LE(0, 32);
    cdh.writeUInt16LE(0, 34);
    cdh.writeUInt16LE(0, 36);
    cdh.writeUInt32LE(unixFileAttrs, 38);
    cdh.writeUInt32LE(offset, 42);
    centralParts.push(cdh, nameBuf);

    offset += 30 + nameBuf.length + payload.length;
  }

  const centralBuf = Buffer.concat(centralParts);
  const eocd = Buffer.alloc(22);
  eocd.writeUInt32LE(0x06054b50, 0);
  eocd.writeUInt16LE(0, 4);
  eocd.writeUInt16LE(0, 6);
  eocd.writeUInt16LE(files.length, 8);
  eocd.writeUInt16LE(files.length, 10);
  eocd.writeUInt32LE(centralBuf.length, 12);
  eocd.writeUInt32LE(offset, 16);
  eocd.writeUInt16LE(0, 20);

  fs.writeFileSync(zipPath, Buffer.concat([...localParts, centralBuf, eocd]));
}

function main() {
  console.log('Building Roxsel Tickets v5 (QA Fixed)...');
  console.log('  Read-only source :', SUN6_ROOT);
  console.log('  Output directory :', OUT_DIR);

  const screenGroups = [
    { folder: '01_public_web', screens: buildPublicWebScreens(slManifest) },
    { folder: '', screens: buildAuthOnboardingScreens() },
    { folder: '', screens: buildOrganiserStudioScreens(slManifest) },
    { folder: '', screens: buildScannerAdminScreens() },
  ];

  fs.rmSync(OUT_DIR, { recursive: true, force: true });
  const assetsDir = path.join(OUT_DIR, 'assets');
  const fontsDir = path.join(assetsDir, 'fonts');
  fs.mkdirSync(fontsDir, { recursive: true });

  // Stylesheet, Astryx Motion, Platform v4, and SeatLayer Runtime v4 (fixed parity!)
  fs.writeFileSync(path.join(assetsDir, 'roxsel-v3.css'), buildCssV4('petrol'), 'utf8');
  for (const jsAsset of ['astryx-motion-v4.js', 'roxsel-platform-v4.js', 'seatlayer-runtime-v4.js']) {
    const srcJs = path.join(__dirname, 'assets', jsAsset);
    if (fs.existsSync(srcJs)) fs.copyFileSync(srcJs, path.join(assetsDir, jsAsset));
    else console.warn(`  [warn] Missing JS asset: ${srcJs}`);
  }
  fs.writeFileSync(path.join(assetsDir, 'seatlayer-public-v3.json'), JSON.stringify(slManifest, null, 2), 'utf8');
  if (fs.existsSync(SL_STAGES_JS_PATH)) {
    fs.copyFileSync(SL_STAGES_JS_PATH, path.join(assetsDir, 'seatlayer-stages-v3.js'));
  }

  // Embedded reference modules (transformed to British English + canonical pricing + QA fixes)
  let embedsCopied = 0;
  for (const item of EMBED_SOURCES) {
    if (copyWithEmbedHook(item.src, path.join(assetsDir, item.dest), item.transform)) {
      embedsCopied += 1;
    }
  }

  // Images & fonts (read-only copy from sun_6_dec/sources/)
  for (const img of ['hero-symphony.jpg', 'event-festival.jpg', 'event-charity.jpg', 'roxsel-emblem.png', 'roxsel-wordmark.png', 'roxsel-emblem-dark.jpg', 'roxsel-wordmark.webp']) {
    const src = path.join(ASSETS_DIR, img);
    if (fs.existsSync(src)) fs.copyFileSync(src, path.join(assetsDir, img));
  }
  for (const fnt of ['DMSans-Variable.ttf', 'Manrope-Variable.ttf']) {
    const src = path.join(FONT_SOURCE_DIR, fnt);
    if (fs.existsSync(src)) fs.copyFileSync(src, path.join(fontsDir, fnt));
  }

  // Write all surface HTML pages
  let pageCount = 0;
  for (const grp of screenGroups) {
    for (const [filename, html] of Object.entries(grp.screens)) {
      const target = grp.folder
        ? path.join(OUT_DIR, grp.folder, filename)
        : path.join(OUT_DIR, filename);
      fs.mkdirSync(path.dirname(target), { recursive: true });
      fs.writeFileSync(target, html, 'utf8');
      pageCount += 1;
    }
  }

  // Copy Netlify Functions into netlify_deploy/netlify/functions/
  copyDirRecursive(path.join(UPDATE_ROOT, 'netlify', 'functions'), path.join(OUT_DIR, 'netlify', 'functions'));

  // Root redirect, Netlify config, local server & env template
  fs.writeFileSync(path.join(OUT_DIR, 'index.html'), buildRootRedirectHtml(), 'utf8');
  fs.writeFileSync(path.join(OUT_DIR, 'netlify.toml'), buildNetlifyToml(), 'utf8');
  fs.writeFileSync(path.join(OUT_DIR, '_redirects'), '/  /01_public_web/index.html  302\n', 'utf8');
  fs.writeFileSync(path.join(OUT_DIR, 'serve.mjs'), buildServeScript(), 'utf8');
  fs.writeFileSync(path.join(OUT_DIR, '.env.example'), 'PORT=4173\nSEATLAYER_SECRET_KEY=replace_with_your_seatlayer_secret_key\n', 'utf8');

  if (!SKIP_ZIP) {
    makeZip(ZIP_PATH, OUT_DIR);
  }

  console.log(`Built ${pageCount + 1} HTML pages (+ ${embedsCopied} embedded modules) in:`);
  console.log(`  Folder: ${OUT_DIR}`);
  if (!SKIP_ZIP) {
    console.log(`  Zip   : ${ZIP_PATH}`);
  }
}

main();
