function json(statusCode, body) {
  return {
    statusCode,
    headers: { 'Content-Type': 'application/json; charset=utf-8', 'Cache-Control': 'no-store' },
    body: JSON.stringify(body),
  };
}

export async function handler(event) {
  if (event.httpMethod !== 'POST') return json(405, { available: false, error: 'Method not allowed' });
  let parsed = {};
  try { parsed = JSON.parse(event.body || '{}'); } catch {}
  const eventKey = String(parsed.eventKey || 'autumn-gala-2026').replace(/[^a-zA-Z0-9_-]/g, '');
  const allowedOrigin = String(parsed.origin || event.headers.origin || '').trim();
  const secret = (process.env.SEATLAYER_SECRET_KEY || '').trim();
  if (!secret) {
    return json(200, { available: false, reason: 'SEATLAYER_SECRET_KEY not configured; using interactive local floorplans' });
  }
  try {
    const ac = new AbortController();
    const timer = setTimeout(() => ac.abort(), 5000);
    const upstream = await fetch('https://api.seatlayer.io/v1/events/' + encodeURIComponent(eventKey) + '/buyer-access-sessions', {
      method: 'POST',
      headers: { authorization: 'Bearer ' + secret, 'content-type': 'application/json' },
      body: JSON.stringify({ includePublic: true, allowedOrigin, expiresInSeconds: 1800 }),
      signal: ac.signal,
    }).finally(() => clearTimeout(timer));
    const data = await upstream.json();
    return json(upstream.ok ? 200 : upstream.status, Object.assign({ available: upstream.ok }, data));
  } catch (err) {
    return json(200, { available: false, reason: err.name === 'AbortError' ? 'SeatLayer API timed out' : err.message });
  }
}
