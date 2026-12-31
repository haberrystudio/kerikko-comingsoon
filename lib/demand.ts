import { regions } from '@/content/india';
import { districts } from '@/content/kerala';
import type { Localized } from './i18n';

export type Trip = { from: string; to: string; count: number };
export type Count = { id: string; count: number };
export type Demand = {
  total: number;
  riders: number;
  drivers: number;
  /** Kerala districts and cities of other states. */
  from: Count[];
  to: Count[];
  /** The same people counted by state. */
  fromStates: Count[];
  toStates: Count[];
  routes: { ends: [string, string]; count: number }[];
};

const KERALA = 'kerala';
const states = regions.flatMap((region) => region.states);
export const stateNames: Record<string, Localized> = Object.fromEntries(states.map(({ id, name }) => [id, name]));

// Cities people type often that are not on the India page.
const MORE_CITIES: Record<string, Localized[]> = {
  karnataka: [
    { en: 'Hassan', ml: 'ഹാസൻ' },
    { en: 'Davanagere', ml: 'ദാവണഗെരെ' },
    { en: 'Tumakuru', ml: 'തുമകൂരു' },
    { en: 'Vijayapura', ml: 'വിജയപുര' },
    { en: 'Chitradurga', ml: 'ചിത്രദുർഗ' },
    { en: 'Ranebennur', ml: 'റാണെബെന്നൂർ' },
    { en: 'Koppal', ml: 'കൊപ്പൽ' },
    { en: 'Kalaburagi', ml: 'കലബുറഗി' },
    { en: 'Chikkamagaluru', ml: 'ചിക്കമഗളൂരു' },
    { en: 'Mandya', ml: 'മാണ്ഡ്യ' },
  ],
  maharashtra: [
    { en: 'Chhatrapati Sambhajinagar', ml: 'ഛത്രപതി സംഭാജിനഗർ' },
    { en: 'Amravati', ml: 'അമരാവതി' },
    { en: 'Karad', ml: 'കരാഡ്' },
    { en: 'Sangli', ml: 'സാംഗ്ലി' },
    { en: 'Satara', ml: 'സതാര' },
    { en: 'Nanded', ml: 'നന്ദേഡ്' },
    { en: 'Kalyan', ml: 'കല്യാൺ' },
  ],
  'tamil-nadu': [{ en: 'Pollachi', ml: 'പൊള്ളാച്ചി' }],
};
const cityId = (state: string, city: string) => `${state}/${city.toLowerCase().replace(/[^a-z]+/g, '-')}`;
const cities = states
  .filter(({ id }) => id !== KERALA)
  .flatMap((state) => [...state.cities, ...(MORE_CITIES[state.id] ?? [])].map((name) => ({ id: cityId(state.id, name.en), name })));

/** Kerala is counted by district, every other state by city. */
export const placeNames: Record<string, Localized> = {
  ...Object.fromEntries(districts.map(({ id, name }) => [id, name])),
  ...Object.fromEntries(cities.map(({ id, name }) => [id, name])),
  'delhi/new-delhi': stateNames.delhi,
};
export const stateOf = (id: string) => (id.includes('/') ? id.split('/')[0] : KERALA);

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
const EXTRA_CITIES: Record<string, string> = {
  'karnataka/bengaluru': 'bangalore, banglore, bengalore, bangaluru, banglur, blr, bengaluru urban, ബാംഗ്ലൂർ, ബാംഗ്ലൂര്, ബംഗളൂരു',
  'karnataka/mysuru': 'mysore',
  'karnataka/mangaluru': 'mangalore',
  'karnataka/hubballi': 'hubli',
  'karnataka/belagavi': 'belgaum, belgavi',
  'karnataka/shivamogga': 'shimoga',
  'karnataka/davanagere': 'davangere',
  'karnataka/tumakuru': 'tumkur',
  'karnataka/vijayapura': 'bijapur',
  'karnataka/kalaburagi': 'gulbarga, kalburgi',
  'karnataka/chikkamagaluru': 'chikmagalur, chikkamagalur',
  'karnataka/madikeri': 'coorg, kodagu',
  'maharashtra/mumbai': 'bombay, navi mumbai',
  'maharashtra/pune': 'poona, pimpri, chinchwad, pimpri chinchwad',
  'maharashtra/nashik': 'nasik',
  'maharashtra/chhatrapati-sambhajinagar': 'aurangabad, sambhajinagar',
  'tamil-nadu/coimbatore': 'kovai',
  'tamil-nadu/chennai': 'madras',
  'tamil-nadu/tiruchirappalli': 'trichy, tiruchirapalli',
  'tamil-nadu/ooty': 'udhagamandalam, udagamandalam',
  'telangana/hyderabad': 'secunderabad',
  'goa/panaji': 'panjim',
  'puducherry/puducherry': 'pondicherry',
  'andhra-pradesh/visakhapatnam': 'vizag',
  'delhi/new-delhi': 'delhi',
  'haryana/gurugram': 'gurgaon',
};
const STATE_SPELLINGS: Record<string, string> = {
  'tamil-nadu': 'tamilnadu',
  puducherry: 'pondicherry',
  odisha: 'orissa',
  'jammu-and-kashmir': 'jammu kashmir',
  uttarakhand: 'uttaranchal',
};

const tidy = (text: string) =>
  ` ${text
    .normalize('NFC')
    .toLowerCase()
    .replace(/[^\p{L}\p{M}\p{N}\u200c\u200d]+/gu, ' ')
    .trim()} `;

type Name = [name: string, id: string];
const split = (names: Record<string, string>): Name[] =>
  Object.entries(names).flatMap(([id, list]) => list.split(', ').map((name): Name => [tidy(name), id]));
const both = (id: string, name: Localized): Name[] => [
  [tidy(name.en), id],
  [tidy(name.ml), id],
];

const DISTRICTS: Name[] = [
  ...districts.flatMap(({ id, name, corporations, municipalities, otherTowns }) =>
    [name, ...corporations, ...municipalities, ...otherTowns].flatMap((town) => both(id, town)),
  ),
  ...split(EXTRA),
];
const CITIES: Name[] = [...cities.flatMap(({ id, name }) => both(id, name)), ...split(EXTRA_CITIES)];
const STATES = new Map<string, string>([...states.flatMap(({ id, name }) => both(id, name)), ...split(STATE_SPELLINGS)]);

/** The first part is the most exact. Inside a part the earliest name wins, then the longest, then the first in the list. */
function search(parts: string[], names: Name[]): string | null {
  for (const part of parts) {
    let best: { at: number; length: number; id: string } | null = null;
    for (const [name, id] of names) {
      const at = part.indexOf(name);
      if (at >= 0 && (!best || at < best.at || (at === best.at && name.length > best.length))) best = { at, length: name.length, id };
    }
    if (best) return best.id;
  }
  return null;
}

/** Where a typed place is: its state, and our own name for the district or city when we know it. */
export function findPlace(text: string): { state: string; place: string | null } | null {
  const parts = text
    .split(',')
    .map((part) => tidy(part.replace(/\d{6}/g, '')))
    .filter((part) => part.trim() && part !== ' india ' && part !== ' ഇന്ത്യ ');
  const state = STATES.get(parts[parts.length - 1] ?? '');
  if (state && (parts.length > 1 || state === KERALA)) {
    return { state, place: state === KERALA ? search(parts, DISTRICTS) : search(parts, CITIES.filter(([, id]) => stateOf(id) === state)) };
  }
  const place = search(parts, [...DISTRICTS, ...CITIES]);
  if (place) return { state: stateOf(place), place };
  return state ? { state, place: null } : null;
}

const ranked = (counts: Map<string, number>): Count[] =>
  [...counts].map(([id, count]) => ({ id, count })).sort((a, b) => b.count - a.count || a.id.localeCompare(b.id));

/** A place or state is shown from its third sign-up. */
const enough = ({ count }: Count) => count >= 3;
const TOP = 12;
const PER_STATE = 4;
/** The biggest places, but at most four from one state, so that the list shows all of India. */
function topPlaces(counts: Map<string, number>): Count[] {
  const used = new Map<string, number>();
  return ranked(counts)
    .filter(({ id }) => {
      const state = stateOf(id);
      used.set(state, (used.get(state) ?? 0) + 1);
      return used.get(state)! <= PER_STATE;
    })
    .filter(enough)
    .slice(0, TOP);
}

/** Turns typed trips into totals. Nothing a person typed ever comes out, only our own place names and numbers. */
export function countDemand(people: { total: number; riders: number; drivers: number }, trips: Trip[]): Demand {
  const from = new Map<string, number>();
  const to = new Map<string, number>();
  const fromStates = new Map<string, number>();
  const toStates = new Map<string, number>();
  const routes = new Map<string, number>();
  const add = (counts: Map<string, number>, key: string, count: number) => counts.set(key, (counts.get(key) ?? 0) + count);
  for (const trip of trips) {
    const start = findPlace(trip.from);
    const end = findPlace(trip.to);
    if (start) add(fromStates, start.state, trip.count);
    if (end) add(toStates, end.state, trip.count);
    if (start?.place) add(from, start.place, trip.count);
    if (end?.place) add(to, end.place, trip.count);
    // Both directions are one route, so "Pune to Mumbai" and "Mumbai to Pune" are counted together.
    if (start?.place && end?.place && start.place !== end.place) add(routes, [start.place, end.place].sort().join(' '), trip.count);
  }
  return {
    total: people.total,
    riders: people.riders,
    drivers: people.drivers,
    from: topPlaces(from),
    to: topPlaces(to),
    fromStates: ranked(fromStates).filter(enough),
    toStates: ranked(toStates).filter(enough),
    routes: ranked(routes)
      .slice(0, 6)
      .map(({ id, count }) => ({ ends: id.split(' ') as [string, string], count })),
  };
}
