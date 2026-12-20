function json(statusCode, body) {
  return {
    statusCode,
    headers: { 'Content-Type': 'application/json; charset=utf-8', 'Cache-Control': 'no-store' },
    body: JSON.stringify(body),
  };
}

export async function handler(event) {
  if (event.httpMethod !== 'POST') return json(405, { ok: false, error: 'Method not allowed' });
  let parsed = {};
  try { parsed = JSON.parse(event.body || '{}'); } catch {}
  const eventSlug = String(parsed.eventSlug || '').replace(/[^a-zA-Z0-9_-]/g, '');
  const templateEventKey = String(parsed.templateEventKey || 'autumn-gala-2026').replace(/[^a-zA-Z0-9_-]/g, '');
  const title = String(parsed.title || eventSlug || 'New Event');
  if (!eventSlug) return json(400, { ok: false, error: 'Missing eventSlug' });

  const secret = (process.env.SEATLAYER_SECRET_KEY || '').trim();
  if (!secret) {
    return json(200, { ok: true, mode: 'local-template', eventSlug, templateEventKey, message: 'Linked bundled map template locally.' });
  }
  try {
    const ac = new AbortController();
    const timer = setTimeout(() => ac.abort(), 5000);
    const upstream = await fetch('https://api.seatlayer.io/v1/events/' + encodeURIComponent(templateEventKey) + '/clone', {
      method: 'POST',
      headers: { authorization: 'Bearer ' + secret, 'content-type': 'application/json' },
      body: JSON.stringify({ key: eventSlug, name: title }),
      signal: ac.signal,
    }).finally(() => clearTimeout(timer));
    if (upstream.ok) {
      const data = await upstream.json();
      return json(200, Object.assign({ ok: true, mode: 'seatlayer-cloud', eventSlug, templateEventKey }, data));
    }
    return json(200, { ok: true, mode: 'local-template', eventSlug, templateEventKey, reason: 'SeatLayer cloud clone unavailable (' + upstream.status + '); using local template.' });
  } catch {
    return json(200, { ok: true, mode: 'local-template', eventSlug, templateEventKey, reason: 'SeatLayer API unreachable; using local template.' });
  }
}
