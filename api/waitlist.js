import {check} from '../lib/signup.js'; import {save} from '../lib/store.js';
const json = (status, data) => Response.json(data, {status, headers: {'Cache-Control': 'no-store'}});
export async function POST(request) {
  const origin = request.headers.get('origin'); if (origin && URL.parse(origin)?.host !== request.headers.get('host')) return json(403, {error: 'origin'});
  if (!(request.headers.get('content-type') || '').startsWith('application/json')) return json(415, {error: 'type'});
  const raw = await request.text(); if (raw.length > 2000) return json(413, {error: 'size'});
  let body; try { body = JSON.parse(raw); } catch { return json(400, {error: 'json'}); }
  if (body?.website) return json(200, {ok: true});            // hidden field only bots fill in
  const {error, value} = check(body); if (error) return json(422, {error});
  try { await save(value); } catch (e) { console.error('waitlist save failed:', e?.message); return json(503, {error: 'save'}); }
  return json(200, {ok: true});
}
