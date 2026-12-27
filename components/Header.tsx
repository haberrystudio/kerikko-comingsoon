import Image from 'next/image';
import Link from 'next/link';
import { nav } from '@/content/pages';
import { pathFor, type Lang, type PageKey } from '@/lib/i18n';
import { LanguageSwitch } from './LanguageSwitch';

export function Header({ page = 'home', lang }: { page?: PageKey; lang: Lang }) {
  const text = nav[lang];
  return (
    <header className="wrap">
      <Link href={pathFor('home', lang)}>
        <Image src="/img/logo.svg" alt="Kerikko carpooling and ride sharing" width={945} height={256} loading="eager" />
      </Link>
      <nav className="top" aria-label={text.label}>
        {(['kerala', 'india', 'guide'] as const).map((key) => (
          <Link key={key} href={pathFor(key, lang)} aria-current={key === page ? 'page' : undefined}>
            {text[key]}
          </Link>
        ))}
      </nav>
      <LanguageSwitch page={page} current={lang} />
    </header>
  );
}
