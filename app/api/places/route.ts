// Address search. Asks OpenStreetMap's free Photon service from the server, so visitors' own devices never contact it.
import type { Place } from '@/lib/towns';

type Feature = { properties?: Record<string, string | undefined> };

const reply = (status: number, data: object, cache = 'no-store') =>
  Response.json(data, { status, headers: { 'Cache-Control': cache } });
const CACHE = 'public, max-age=3600, s-maxage=86400';
const memory = new Map<string, Place[]>();
let pausedUntil = 0;

function tidy(features: Feature[] = []): Place[] {
  const found = new Map<string, Place>();
  for (const { properties: p = {} } of features) {
    const base = (p.name ?? [p.housenumber, p.street].filter(Boolean).join(' ')).trim();
    if (p.countrycode !== 'IN' || (base.match(/[\p{L}\p{N}]/gu) ?? []).length < 2) continue;
    const isStation = p.osm_key === 'railway' && p.osm_value === 'station';
    const name = isStation && !/station|metro/i.test(base) ? `${base} railway station` : base;
    const parts: string[] = [];
    for (const part of [p.district ?? p.locality, p.city ?? p.county, p.state]) {
      if (part && part !== base && !name.endsWith(`, ${part}`) && !parts.includes(part)) parts.push(part);
    }
    const value = [name, ...parts].join(', ').slice(0, 120);
    const key = value.toLowerCase();
    if (!found.has(key)) found.set(key, { name, area: parts.join(', '), value });
    if (found.size === 6) break;
  }
  return [...found.values()];
}

export async function GET(request: Request) {
  if (['cross-site', 'same-site'].includes(request.headers.get('sec-fetch-site') ?? ''))
    return reply(403, { error: 'origin' });
  const query = (new URL(request.url).searchParams.get('q') ?? '').trim().replace(/\s+/g, ' ').toLowerCase();
  if (query.length < 3 || query.length > 80) return reply(400, { error: 'q' });
  const known = memory.get(query);
  if (known) return reply(200, { places: known }, CACHE);
  if (Date.now() < pausedUntil) return reply(503, { error: 'busy' });

  try {
    const params = new URLSearchParams({ q: query, lang: 'en', limit: '20', bbox: '68.1,6.5,97.5,35.7' });
    const response = await fetch(`${process.env.PLACES_URL ?? 'https://photon.komoot.io/api/'}?${params}`, {
      headers: { 'User-Agent': 'waitlist-site/1.0' },
      cache: 'no-store',
      signal: AbortSignal.timeout(4000),
    });
    if (!response.ok) {
      if (response.status === 429 || response.status === 403) pausedUntil = Date.now() + 30_000;
      throw new Error(`status ${response.status}`);
    }
    const places = tidy((await response.json()).features);
    const oldest = memory.keys().next().value;
    if (memory.size > 500 && oldest) memory.delete(oldest);
    memory.set(query, places);
    return reply(200, { places }, CACHE);
  } catch (error) {
    console.error('place search failed:', error instanceof Error ? error.message : 'unknown');
    return reply(503, { error: 'busy' });
  }
}
