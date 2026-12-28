import type { Demand } from '@/lib/demand';
import type { Lang } from '@/lib/i18n';

const en = {
  title: 'Where is everyone going?',
  total: 'people on the waitlist',
  riders: '{n} want a ride',
  drivers: '{n} can offer seats',
  chart: 'Sign-ups by district',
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
  title: 'എല്ലാവരും എങ്ങോട്ടാ?',
  total: 'പേർ വെയ്റ്റ്\u200cലിസ്റ്റിലുണ്ട്',
  riders: '{n} പേർക്ക് യാത്ര വേണം',
  drivers: '{n} പേർക്ക് സീറ്റ് നൽകാം',
  chart: 'ജില്ല തിരിച്ചുള്ള എണ്ണം',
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
  updated: '2026-12-28T00:30:00+05:30',
  total: 428,
  riders: 347,
  drivers: 113,
  from: [{ id: 'kozhikode', count: 65 }, { id: 'malappuram', count: 52 }, { id: 'ernakulam', count: 45 }, { id: 'kannur', count: 28 }, { id: 'thiruvananthapuram', count: 26 }, { id: 'kollam', count: 23 }, { id: 'kottayam', count: 19 }, { id: 'palakkad', count: 15 }, { id: 'thrissur', count: 15 }, { id: 'kasaragod', count: 13 }, { id: 'alappuzha', count: 10 }, { id: 'wayanad', count: 10 }, { id: 'idukki', count: 7 }, { id: 'other', count: 6 }, { id: 'pathanamthitta', count: 6 }, { id: 'bengaluru', count: 1 }],
  to: [{ id: 'ernakulam', count: 84 }, { id: 'kozhikode', count: 62 }, { id: 'thiruvananthapuram', count: 39 }, { id: 'malappuram', count: 25 }, { id: 'kannur', count: 19 }, { id: 'thrissur', count: 18 }, { id: 'palakkad', count: 15 }, { id: 'alappuzha', count: 14 }, { id: 'kollam', count: 11 }, { id: 'kottayam', count: 11 }, { id: 'other', count: 10 }, { id: 'bengaluru', count: 9 }, { id: 'wayanad', count: 8 }, { id: 'idukki', count: 7 }, { id: 'kasaragod', count: 7 }, { id: 'pathanamthitta', count: 1 }],
  routes: [{ ends: ['ernakulam', 'kozhikode'], count: 25 }, { ends: ['kozhikode', 'malappuram'], count: 25 }, { ends: ['ernakulam', 'malappuram'], count: 15 }, { ends: ['ernakulam', 'thrissur'], count: 15 }, { ends: ['kannur', 'kozhikode'], count: 14 }, { ends: ['kozhikode', 'wayanad'], count: 13 }],
};
