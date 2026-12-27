'use client';

import { saveDraft } from '@/lib/draft';
import { pathFor, type Lang, type PageKey } from '@/lib/i18n';

const LANGUAGES: [Lang, string][] = [
  ['ml', 'മലയാളം'],
  ['en', 'English'],
];

export function LanguageSwitch({ page, current }: { page: PageKey; current: Lang }) {
  return (
    <div className="lang" role="group" aria-label="Language / ഭാഷ">
      {LANGUAGES.map(([lang, name]) => (
        <a
          key={lang}
          href={pathFor(page, lang)}
          hrefLang={lang}
          lang={lang}
          data-lang={lang}
          aria-current={lang === current || undefined}
          onClick={saveDraft}
        >
          {name}
        </a>
      ))}
    </div>
  );
}
