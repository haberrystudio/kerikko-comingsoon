import type { Lang } from '@/lib/i18n';
import { COFFEE } from '@/lib/seo';

const BUTTON: Record<Lang, string> = {
  en: 'Buy us a coffee',
  ml: 'ഒരു കാപ്പി വാങ്ങിത്തരൂ',
};

export function CoffeeLink({ lang }: { lang: Lang }) {
  return (
    <a className="btn coffee" href={COFFEE} target="_blank" rel="noopener">
      <svg
        viewBox="0 0 24 24"
        fill="none"
        stroke="currentColor"
        strokeWidth="2.2"
        strokeLinecap="round"
        strokeLinejoin="round"
        aria-hidden="true"
      >
        <path d="M4 10h13v5a5 5 0 0 1-5 5H9a5 5 0 0 1-5-5zM17 11h1.5a2.5 2.5 0 0 1 0 5H17M8 3v3M12.5 3v3" />
      </svg>
      {BUTTON[lang]}
    </a>
  );
}
