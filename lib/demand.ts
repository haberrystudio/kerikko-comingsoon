import { districts } from '@/content/kerala';
import type { Localized } from './i18n';

export type Trip = { from: string; to: string; count: number };
export type Count = { id: string; count: number };
export type Demand = {
  total: number;
  riders: number;
  drivers: number;
  from: Count[];
  to: Count[];
  routes: { ends: [string, string]; count: number }[];
};

// Bengaluru gets its own line because so many Kerala trips go there. Everywhere else outside Kerala is one group.
const BENGALURU = 'bengaluru';
const OTHER = 'other';
export const placeNames: Record<string, Localized> = {
  ...Object.fromEntries(districts.map(({ id, name }) => [id, name])),
  [BENGALURU]: { en: 'Bengaluru', ml: 'ബെംഗളൂരു' },
  [OTHER]: { en: 'Other states', ml: 'മറ്റ് സംസ്ഥാനങ്ങൾ' },
};

// Spellings and smaller places people really type, on top of the towns already listed on the Kerala page.
const EXTRA: Record<string, string> = {
  thiruvananthapuram:
    'tvm, trivandrum, thampanoor, pattom, vellanad, kattakada, kazhakuttam, kazhakkkottam, kazhakoottam, kilimanoor, pallichal, balaramapuram, chirayinkeezhu, eanchakkal, technopark',
  kollam: 'quilon, karunagapalli, karunagapally, paripally, kottiyam, ayoor, pathanapuram, karikode, karicode, sankaramangalam, chavara',
  pathanamthitta: 'kulanada, tiruvalla, sabarimala, pampa',
  alappuzha: 'alleppey, ezhupunna, thuravoor, thrichattukulam, harippad, ambalapuzha, karthikappally, kayankulam, aroor',
  kottayam: 'thalayolaparambu, mundakkayam, meenachil, thengana, changanacherry, palai, kanjirapally',
  idukki: 'cheruthoni, cheruthony, vandiperiyar, devikulam, nedumkandom',
  ernakulam:
    'kochi, cochin, ekm, eranakulam, eranamkulam, vyttila, vytilla, vaytilla, kaloor, palarivattom, thevara, kunnathunad, nedumbassery, infopark, cusat, tripunithura, muvatupuzha',
  thrissur: 'trichur, thrisur, vadanappally, vadanappalliy, choondal, chelakkara, talappilly, perumbilavu, kodugalloor, guruvayoor',
  palakkad: 'palghat, cherppulasseri, ottapalam, vallapuzha, kongad, puthupariyaram, vadakkenchery, vadakkencherry, kallekkad',
  malappuram:
    'changaramkulam, changuvetty, chelari, puthanathani, kottakal, kottackal, areekode, areacode, ernad, vengara, calicut university, velimukku, vallikunnu, makkaraparambu, moorkanade, vailathur, perintalmanna',
  kozhikode:
    'calicut, clt, kozhikkode, kozikode, vadakara, kuttiadi, atholi, omassery, engapuzha, koyilandi, quilandy, pantheerankave, pantheerankavu, kunnamangalam, thondayad',
  wayanad: 'sultan bathery, sulthanbathery, sultanbathery, bathery',
  kannur: 'cannanore, tellicherry, thalasseri, payyanur, thaliparamba, kuthuparamb',
  kasaragod: 'kasargod, kasaragode, kumbla, bombrana, hosdurg, cherkala, nileswaram, nileshwar',
};
const OUTSIDE: Record<string, string> = {
  [BENGALURU]: 'bengaluru, bangalore, banglore, blr, ബെംഗളൂരു, ബാംഗ്ലൂർ, ബാംഗ്ലൂര്',
  [OTHER]:
    'mysuru, mysore, mangaluru, mangalore, udupi, coimbatore, kovai, pollachi, chennai, madurai, salem, ooty, mahe, goa, hyderabad, mumbai, pune, delhi, മംഗളൂരു, മൈസൂരു, കോയമ്പത്തൂർ, ചെന്നൈ',
};

const tidy = (text: string) =>
  ` ${text
    .normalize('NFC')
    .toLowerCase()
    .replace(/[^\p{L}\p{M}\p{N}\u200c\u200d]+/gu, ' ')
    .trim()} `;

const LOOKUP: [name: string, id: string][] = [
  ...districts.flatMap(({ id, name, corporations, municipalities, otherTowns }) =>
    [name, ...corporations, ...municipalities, ...otherTowns].flatMap(({ en, ml }) => [en, ml]).map((town) => [town, id] as const),
  ),
  ...Object.entries(EXTRA).flatMap(([id, names]) => names.split(', ').map((town) => [town, id] as const)),
  ...Object.entries(OUTSIDE).flatMap(([id, names]) => names.split(', ').map((town) => [town, id] as const)),
].map(([town, id]) => [tidy(town), id]);

const ELSEWHERE =
  /^ (karnataka|tamil nadu|puducherry|goa|telangana|andhra pradesh|maharashtra|delhi|gujarat|rajasthan|west bengal|uttar pradesh|punjab|haryana|odisha|bihar|jharkhand|assam) $/;

/** The district (or "bengaluru" / "other") that a typed place belongs to, or null when it isn't a place we know. */
export function placeId(text: string): string | null {
  const parts = text.split(',').map(tidy).filter((part) => part.trim());
  if (parts.length > 1 && ELSEWHERE.test(parts[parts.length - 1])) {
    return parts.some((part) => /bengaluru|bangalore/.test(part)) ? BENGALURU : OTHER;
  }
  // The first part is the most exact. Inside a part the earliest name wins, then the longest.
  for (const part of parts) {
    let best: { at: number; length: number; id: string } | null = null;
    for (const [name, id] of LOOKUP) {
      const at = part.indexOf(name);
      if (at >= 0 && (!best || at < best.at || (at === best.at && name.length > best.length))) best = { at, length: name.length, id };
    }
    if (best) return best.id;
  }
  return null;
}

const ranked = (counts: Map<string, number>): Count[] =>
  [...counts].map(([id, count]) => ({ id, count })).sort((a, b) => b.count - a.count || a.id.localeCompare(b.id));

/** Turns typed trips into totals. Nothing a person typed ever comes out, only our own place names and numbers. */
export function countDemand(people: { total: number; riders: number; drivers: number }, trips: Trip[]): Demand {
  const from = new Map<string, number>();
  const to = new Map<string, number>();
  const routes = new Map<string, number>();
  const add = (counts: Map<string, number>, key: string, count: number) => counts.set(key, (counts.get(key) ?? 0) + count);
  for (const trip of trips) {
    const start = placeId(trip.from);
    const end = placeId(trip.to);
    if (start) add(from, start, trip.count);
    if (end) add(to, end, trip.count);
    // Both directions are one route, so "Kozhikode to Kochi" and "Kochi to Kozhikode" are counted together.
    if (start && end && start !== end && start !== OTHER && end !== OTHER) add(routes, [start, end].sort().join(' '), trip.count);
  }
  return {
    total: people.total,
    riders: people.riders,
    drivers: people.drivers,
    from: ranked(from),
    to: ranked(to),
    routes: ranked(routes)
      .slice(0, 6)
      .map(({ id, count }) => ({ ends: id.split(' ') as [string, string], count })),
  };
}
