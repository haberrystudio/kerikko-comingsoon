export type Lang = 'en' | 'ml';
export type Localized = Record<Lang, string>;

export const PAGES = { home: '/', kerala: '/kerala', india: '/india', guide: '/how-it-works' } as const;
export type PageKey = keyof typeof PAGES;
export const PAGE_KEYS = Object.keys(PAGES) as PageKey[];

/** Address of a page: English at the root, Malayalam under /ml. */
export function pathFor(page: PageKey, lang: Lang): string {
  if (lang === 'en') return PAGES[page];
  return page === 'home' ? '/ml' : `/ml${PAGES[page]}`;
}

export const listNames = (places: Localized[], lang: Lang) => places.map((place) => place[lang]).join(', ');
