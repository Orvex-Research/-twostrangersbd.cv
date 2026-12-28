// Gives a person who is in a call a short-lived login for Cloudflare's TURN relay, which
// carries the call when two networks refuse a direct connection. Setup: docs/TURN.md.
// The Cloudflare token stays here and never reaches a browser.
const ORIGINS = ['https://twostrangersbd.cv'], TTL = 6 * 3600; // seconds; longer than a call

Deno.serve(async (req: Request) => {
  const origin = req.headers.get('origin') ?? '';
  const headers: Record<string, string> = { 'content-type': 'application/json', 'cache-control': 'no-store', vary: 'Origin' };
  if (ORIGINS.includes(origin)) Object.assign(headers, { 'access-control-allow-origin': origin, 'access-control-allow-methods': 'POST, OPTIONS', 'access-control-allow-headers': req.headers.get('access-control-request-headers') ?? 'authorization, apikey, content-type, x-client-info' });
  const answer = (status: number, body: unknown) => new Response(JSON.stringify(body), { status, headers });
  if (req.method === 'OPTIONS') return new Response(null, { status: 204, headers });
  if (req.method !== 'POST') return answer(405, { error: 'POST only' });

  const id = Deno.env.get('TURN_KEY_ID'), token = Deno.env.get('TURN_KEY_API_TOKEN');
  if (!id || !token) return answer(500, { error: 'TURN_KEY_ID and TURN_KEY_API_TOKEN are not set' });
  const authorization = req.headers.get('authorization'), apikey = req.headers.get('apikey');
  if (!authorization || !apikey) return answer(401, { error: 'Sign in first' });
  try {
    // The database checks the login itself and says whether this person is in a call now.
    const may = await fetch(`${Deno.env.get('SUPABASE_URL')}/rest/v1/rpc/may_use_turn`, { method: 'POST', headers: { authorization, apikey, 'content-type': 'application/json' }, body: '{}' });
    if (!may.ok || await may.json() !== true) return answer(403, { error: 'Not in a call' });
    const r = await fetch(`https://rtc.live.cloudflare.com/v1/turn/keys/${id}/credentials/generate-ice-servers`, { method: 'POST', headers: { authorization: `Bearer ${token}`, 'content-type': 'application/json' }, body: JSON.stringify({ ttl: TTL }) });
    if (!r.ok) { console.error('Cloudflare answered', r.status); return answer(502, { error: `Cloudflare answered ${r.status}` }); }
    const { iceServers } = await r.json();
    // Browsers refuse port 53, and trying it only makes connecting slower.
    const list = [iceServers].flat().map(s => ({ ...s, urls: [s.urls].flat().filter((u: string) => !/:53(\?|$)/.test(u)) })).filter(s => s.urls.length);
    return answer(200, { iceServers: list });
  } catch (e) { console.error(e); return answer(502, { error: 'Could not reach the relay service' }); }
});
