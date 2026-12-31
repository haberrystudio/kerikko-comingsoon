import type { Demand } from '@/lib/demand';
import type { Lang } from '@/lib/i18n';

const en = {
  title: 'Where is India going?',
  total: 'people on the waitlist',
  riders: '{n} want a ride',
  drivers: '{n} can offer seats',
  chart: 'Sign-ups across India',
  map: 'Map of India: more sign-ups, darker colour',
  few: 'Fewer',
  many: 'More',
  top: 'Top places',
  topText: 'Up to 4 from each state. Kerala is counted by district, other states by city.',
  invite: "Your state isn't on the map yet?",
  inviteLink: 'Be the first',
  credit: 'Map outline',
  from: 'Starting from',
  to: 'Going to',
  people: '{n} people',
  routes: 'Busiest routes',
  routesText: 'Counting both directions.',
  and: 'and',
  add: 'Add your route',
  note: 'Some people want to do both. The graph counts everyone who told us their route. Only totals are shown, never a name, number or email.',
  updated: 'Counted on {date}.',
};

export type DemandText = typeof en;

const ml: DemandText = {
  title: 'ഇന്ത്യ എങ്ങോട്ടാ?',
  total: 'പേർ വെയ്റ്റ്\u200cലിസ്റ്റിലുണ്ട്',
  riders: '{n} പേർക്ക് യാത്ര വേണം',
  drivers: '{n} പേർക്ക് സീറ്റ് നൽകാം',
  chart: 'ഇന്ത്യ മുഴുവനുമുള്ള എണ്ണം',
  map: 'ഇന്ത്യയുടെ ഭൂപടം: കൂടുതൽ പേരുള്ള സംസ്ഥാനത്തിന് കടുത്ത നിറം',
  few: 'കുറവ്',
  many: 'കൂടുതൽ',
  top: 'മുന്നിലുള്ള സ്ഥലങ്ങൾ',
  topText: 'ഓരോ സംസ്ഥാനത്തുനിന്നും 4 എണ്ണം വരെ. കേരളം ജില്ല തിരിച്ചും മറ്റ് സംസ്ഥാനങ്ങൾ നഗരം തിരിച്ചും.',
  invite: 'നിങ്ങളുടെ സംസ്ഥാനം ഭൂപടത്തിൽ ഇല്ലേ?',
  inviteLink: 'ആദ്യത്തെ ആളാകൂ',
  credit: 'ഭൂപടം',
  from: 'എവിടെ നിന്ന്',
  to: 'എവിടേക്ക്',
  people: '{n} പേർ',
  routes: 'കൂടുതൽ പേർ പോകുന്ന റൂട്ടുകൾ',
  routesText: 'രണ്ട് ദിശയിലേക്കുമുള്ള ആകെ എണ്ണം.',
  and: '–',
  add: 'നിങ്ങളുടെ റൂട്ട് ചേർക്കൂ',
  note: 'ചിലർക്ക് രണ്ടും വേണം. റൂട്ട് പറഞ്ഞവരെയാണ് ഗ്രാഫിൽ എണ്ണിയത്. ആകെ എണ്ണം മാത്രമേ കാണിക്കൂ; പേരോ നമ്പറോ ഇമെയിലോ കാണിക്കില്ല.',
  updated: 'എണ്ണിയത്: {date}.',
};

export const demandText: Record<Lang, DemandText> = { en, ml };

/** Real totals counted from the waitlist sheet. Shown until the live count is available. */
export const firstCount: Demand & { updated: string } = {
  updated: '2026-12-31T15:30:00+05:30',
  total: 2979,
  riders: 2298,
  drivers: 1001,
  from: [{ id: 'kozhikode', count: 402 }, { id: 'ernakulam', count: 227 }, { id: 'malappuram', count: 220 }, { id: 'karnataka/bengaluru', count: 184 }, { id: 'kannur', count: 121 }, { id: 'maharashtra/pune', count: 72 }, { id: 'tamil-nadu/chennai', count: 40 }, { id: 'maharashtra/mumbai', count: 33 }, { id: 'karnataka/mysuru', count: 30 }, { id: 'tamil-nadu/coimbatore', count: 21 }, { id: 'karnataka/mangaluru', count: 15 }, { id: 'karnataka/davanagere', count: 14 }],
  to: [{ id: 'ernakulam', count: 394 }, { id: 'kozhikode', count: 343 }, { id: 'malappuram', count: 200 }, { id: 'karnataka/bengaluru', count: 139 }, { id: 'thiruvananthapuram', count: 118 }, { id: 'maharashtra/pune', count: 91 }, { id: 'maharashtra/mumbai', count: 34 }, { id: 'karnataka/mangaluru', count: 33 }, { id: 'karnataka/mysuru', count: 33 }, { id: 'maharashtra/kolhapur', count: 26 }, { id: 'tamil-nadu/coimbatore', count: 25 }, { id: 'tamil-nadu/chennai', count: 23 }],
  fromStates: [{ id: 'kerala', count: 1615 }, { id: 'karnataka', count: 340 }, { id: 'maharashtra', count: 258 }, { id: 'tamil-nadu', count: 115 }, { id: 'gujarat', count: 4 }, { id: 'puducherry', count: 3 }],
  toStates: [{ id: 'kerala', count: 1591 }, { id: 'karnataka', count: 414 }, { id: 'maharashtra', count: 328 }, { id: 'tamil-nadu', count: 144 }, { id: 'goa', count: 9 }, { id: 'gujarat', count: 4 }, { id: 'andhra-pradesh', count: 3 }, { id: 'puducherry', count: 3 }, { id: 'telangana', count: 3 }],
  routes: [{ ends: ['kozhikode', 'malappuram'], count: 148 }, { ends: ['ernakulam', 'kozhikode'], count: 128 }, { ends: ['kozhikode', 'wayanad'], count: 69 }, { ends: ['ernakulam', 'malappuram'], count: 68 }, { ends: ['ernakulam', 'thrissur'], count: 57 }, { ends: ['kannur', 'kozhikode'], count: 56 }],
};
