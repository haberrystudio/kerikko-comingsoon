// Address search. Asks OpenStreetMap's free Photon service from the server, so visitors' own devices never contact it.
const json = (status, data, cache = 'no-store') => Response.json(data, {status, headers: {'Cache-Control': cache}});
const memory = new Map(); let pausedUntil = 0;
export function tidy(features) {
  const seen = new Set(), out = [];
  for (const {properties: p = {}} of features ?? []) {
    let name = String(p.name ?? [p.housenumber, p.street].filter(Boolean).join(' ')).trim();
    if (p.countrycode !== 'IN' || (name.match(/[\p{L}\p{N}]/gu) ?? []).length < 2) continue;
    const base = name; if (p.osm_key === 'railway' && p.osm_value === 'station' && !/station|metro/i.test(name)) name += ' railway station';
    const parts = []; for (const x of [p.district ?? p.locality, p.city ?? p.county, p.state]) if (x && x !== base && !name.endsWith(', ' + x) && !parts.includes(x)) parts.push(x);
    const area = parts.join(', '), value = [name, ...parts].join(', ').slice(0, 120), k = value.toLowerCase();
    if (!seen.has(k)) { seen.add(k); out.push({name, area, value}); }
    if (out.length === 6) break;
  }
  return out;
}
export async function GET(request) {
  if (['cross-site', 'same-site'].includes(request.headers.get('sec-fetch-site'))) return json(403, {error: 'origin'});
  const q = (new URL(request.url).searchParams.get('q') ?? '').trim().replace(/\s+/g, ' ').toLowerCase();
  if (q.length < 3 || q.length > 80) return json(400, {error: 'q'});
  if (memory.has(q)) return json(200, {places: memory.get(q)}, 'public, max-age=3600, s-maxage=86400');
  if (Date.now() < pausedUntil) return json(503, {error: 'busy'});
  try {
    const url = (process.env.PLACES_URL ?? 'https://photon.komoot.io/api/') + '?' + new URLSearchParams({q, lang: 'en', limit: '20', bbox: '68.1,6.5,97.5,35.7'});
    const r = await fetch(url, {headers: {'User-Agent': 'waitlist-site/1.0'}, signal: AbortSignal.timeout(4000)});
    if (!r.ok) { if (r.status === 429 || r.status === 403) pausedUntil = Date.now() + 30000; throw new Error('status ' + r.status); }
    const places = tidy((await r.json()).features); if (memory.size > 500) memory.delete(memory.keys().next().value); memory.set(q, places);
    return json(200, {places}, 'public, max-age=3600, s-maxage=86400');
  } catch (e) { console.error('place search failed:', e?.message); return json(503, {error: 'busy'}); }
}
