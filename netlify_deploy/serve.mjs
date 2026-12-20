import http from 'node:http';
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
      const lines = fs.readFileSync(envFile, 'utf8').split(/\r?\n/);
      for (const ln of lines) {
        const m = ln.match(/^\s*SEATLAYER_SECRET_KEY\s*=\s*(.+?)\s*$/);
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

  const relClean = urlPath.replace(/\\/g, '/').replace(/^\/+/, '');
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
