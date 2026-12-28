import Image from 'next/image';
import Link from 'next/link';
import { nav } from '@/content/pages';
import { PAGE_KEYS, pathFor, type Lang } from '@/lib/i18n';
import { INSTAGRAM, LINKEDIN } from '@/lib/seo';

export function Footer({ lang, children }: { lang: Lang; children?: React.ReactNode }) {
  return (
    <footer>
      <div className="wrap">
        <div>
          <Image src="/img/logo-light.svg" alt="Kerikko carpooling and ride sharing" width={945} height={256} />
          <div className="social">
            <a className="ig" href={INSTAGRAM} rel="noopener">
              Instagram: @kerikko.app
            </a>
            <a className="ig" href={LINKEDIN} rel="noopener">
              LinkedIn: Kerikko
            </a>
          </div>
          <nav className="foot" aria-label="Kerikko">
            {PAGE_KEYS.map((page) => (
              <Link key={page} href={pathFor(page, lang)}>
                {nav[lang][page]}
              </Link>
            ))}
          </nav>
        </div>
        {children}
      </div>
    </footer>
  );
}
