const LOCAL_MAPS = [
  { key: 'autumn-gala-2026', label: 'Royal Albert Hall · Main Auditorium', seats: 1201, source: 'bundled' },
  { key: 'colombo-cricket-fiesta-2026', label: 'Sugathadasa Stadium Oval', seats: 4170, source: 'bundled' },
  { key: 'winter-carols-2026', label: 'Symphony Hall · Birmingham', seats: 872, source: 'bundled' },
  { key: 'chennai-margazhi-2026', label: 'Music Academy Auditorium · Chennai', seats: 946, source: 'bundled' },
  { key: 'london-festival-2026', label: 'Troxy Hall · London Arena', seats: 9492, source: 'bundled' },
];

function json(statusCode, body) {
  return {
    statusCode,
    headers: { 'Content-Type': 'application/json; charset=utf-8', 'Cache-Control': 'no-store' },
    body: JSON.stringify(body),
  };
}

export async function handler(event) {
  if (event.httpMethod !== 'GET') return json(405, { ok: false, error: 'Method not allowed' });
  const secret = (process.env.SEATLAYER_SECRET_KEY || '').trim();
  if (!secret) {
    return json(200, { ok: true, cloudConnected: false, mcpUrl: 'https://mcp.seatlayer.io/mcp', maps: LOCAL_MAPS });
  }
  try {
    const ac = new AbortController();
    const timer = setTimeout(() => ac.abort(), 4500);
    const upstream = await fetch('https://api.seatlayer.io/v1/events', {
      headers: { authorization: 'Bearer ' + secret },
      signal: ac.signal,
    }).finally(() => clearTimeout(timer));
    const data = upstream.ok ? await upstream.json() : null;
    const remote = Array.isArray(data && data.events) ? data.events : [];
    return json(200, { ok: true, cloudConnected: upstream.ok, mcpUrl: 'https://mcp.seatlayer.io/mcp', maps: LOCAL_MAPS, remoteCount: remote.length });
  } catch {
    return json(200, { ok: true, cloudConnected: false, mcpUrl: 'https://mcp.seatlayer.io/mcp', maps: LOCAL_MAPS });
  }
}
