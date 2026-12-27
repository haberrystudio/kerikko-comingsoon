import Image from 'next/image';
import Link from 'next/link';
import type { Question } from '@/content/guide';
import { home } from '@/content/home';
import { common, nav } from '@/content/pages';
import { pathFor, type Lang, type PageKey } from '@/lib/i18n';
import { Footer } from './Footer';
import { Header } from './Header';
import { PaperTitle } from './PaperTitle';
import { StructuredData } from './StructuredData';

type Props = {
  page: Exclude<PageKey, 'home'>;
  lang: Lang;
  text: { headline: string[]; lead: string };
  vehicle: { src: string; width: number; height: number; alt: string };
  questions?: Question[];
  children: React.ReactNode;
};

/** The frame shared by the Kerala, India and How it works pages. */
export function SubPage({ page, lang, text, vehicle, questions, children }: Props) {
  return (
    <div className="sub">
      <StructuredData page={page} lang={lang} questions={questions} />
      <a className="skip" href="#main">
        {nav[lang].skip}
      </a>
      <Header page={page} lang={lang} />
      <nav className="wrap crumb" aria-label={nav[lang].crumbs}>
        <ol>
          <li>
            <Link href={pathFor('home', lang)}>{nav[lang].home}</Link>
          </li>
          <li aria-current="page">{nav[lang][page]}</li>
        </ol>
      </nav>
      <main id="main">
        <div className="wrap lite">
          <div>
            <PaperTitle lines={text.headline} />
            <p className="lead">{text.lead}</p>
          </div>
          <div className="ride">
            <div className="check" />
            <Image
              src={vehicle.src}
              width={vehicle.width}
              height={vehicle.height}
              alt={vehicle.alt}
              loading="eager"
              fetchPriority="high"
            />
          </div>
        </div>
        {children}
        <section className="cta">
          <div className="wrap">
            <h2>{common[lang].ctaTitle}</h2>
            <p>{common[lang].ctaText}</p>
            <Link className="btn" href={`${pathFor('home', lang)}#join`}>
              {home[lang].ticket.join}
            </Link>
          </div>
        </section>
      </main>
      <Footer lang={lang} />
    </div>
  );
}
