import type { Metadata } from 'next';
import type { Question } from '@/content/guide';
import { home } from '@/content/home';
import { guidePage, indiaPage, keralaPage, nav } from '@/content/pages';
import { pathFor, type Lang, type PageKey } from './i18n';

// The one official address search engines should list.
export const SITE = (process.env.SITE_URL ?? 'https://kerikko.com').replace(/\/+$/, '');
export const INSTAGRAM = 'https://www.instagram.com/kerikko.app/';
export const LINKEDIN = 'https://www.linkedin.com/company/kerikko';
export const WHATSAPP = 'https://whatsapp.com/channel/0029Vb9ahZ32UPBMG2irMN1u';
export const COFFEE = 'https://buymeacoffee.com/kerikko';

export const urlFor = (page: PageKey, lang: Lang) => SITE + pathFor(page, lang).replace(/^\/$/, '');

export const languageUrls = (page: PageKey) => ({
  'en-IN': urlFor(page, 'en'),
  'ml-IN': urlFor(page, 'ml'),
  'x-default': urlFor(page, 'en'),
});

export function pageText(page: PageKey, lang: Lang): { title: string; description: string } {
  return { home, kerala: keralaPage, india: indiaPage, guide: guidePage }[page][lang];
}

export function pageMetadata(page: PageKey, lang: Lang): Metadata {
  const { title, description } = pageText(page, lang);
  const url = urlFor(page, lang);
  const image = { url: '/img/share.jpg', width: 1200, height: 630, alt: home[lang].autoAlt };
  return {
    metadataBase: new URL(SITE),
    title,
    description,
    keywords: [
      'Kerikko',
      'Kerikko carpooling',
      'Kerikko car pooling',
      'Kerikko ride sharing',
      'carpooling Kerala',
      'carpooling India',
      'ride sharing Kerala',
      'ride sharing India',
    ],
    icons: { icon: { url: '/favicon.svg', type: 'image/svg+xml' } },
    robots: { index: true, follow: true, 'max-image-preview': 'large' },
    alternates: { canonical: url, languages: languageUrls(page) },
    other: { 'business-profile-verification': 'i5woe9X4bpkTq6r1rn0rOTqxO2IlIbJxo1EvQ1VBDHU' },
    openGraph: {
      type: 'website',
      siteName: 'Kerikko',
      locale: lang === 'ml' ? 'ml_IN' : 'en_IN',
      title,
      description,
      url,
      images: [image],
    },
    twitter: { card: 'summary_large_image', title, description, images: [image] },
  };
}

/** Structured data (schema.org) for one page. Questions are listed only when the page shows them. */
export function structuredData(page: PageKey, lang: Lang, questions?: Question[]) {
  const { title, description } = pageText(page, lang);
  const url = urlFor(page, lang);
  const organization = { '@id': `${SITE}/#organization` };
  const website = { '@id': `${SITE}/#website` };
  const app = { '@id': `${SITE}/#app` };
  const graph: object[] = [
    {
      '@type': 'Organization',
      ...organization,
      name: 'Kerikko',
      alternateName: ['Kerikko Carpooling', 'Kerikko Car Pooling', 'Kerikko Ride Sharing'],
      url: SITE,
      logo: { '@type': 'ImageObject', url: `${SITE}/img/share.jpg`, width: 1200, height: 630 },
      description: home.en.faq.questions[0].answer,
      areaServed: { '@type': 'Country', name: 'India' },
      sameAs: [INSTAGRAM, LINKEDIN],
    },
    {
      '@type': 'WebSite',
      ...website,
      name: 'Kerikko',
      alternateName: ['Kerikko Carpooling', 'Kerikko Ride Sharing'],
      url: SITE,
      inLanguage: ['en-IN', 'ml-IN'],
      publisher: organization,
    },
    {
      '@type': 'SoftwareApplication',
      ...app,
      name: 'Kerikko',
      alternateName: ['Kerikko Carpooling', 'Kerikko Car Pooling', 'Kerikko Ride Sharing'],
      applicationCategory: 'TravelApplication',
      operatingSystem: 'Android, iOS, Web',
      url: SITE,
      description: home.en.description,
      publisher: organization,
      offers: { '@type': 'Offer', price: '0', priceCurrency: 'INR', description: 'Free waitlist signup' },
    },
    {
      '@type': 'WebPage',
      '@id': `${SITE}${pathFor(page, lang)}#webpage`,
      url,
      name: title,
      description,
      inLanguage: `${lang}-IN`,
      isPartOf: website,
      about: [organization, app],
      primaryImageOfPage: { '@type': 'ImageObject', url: `${SITE}/img/share.jpg` },
    },
  ];
  if (questions) {
    graph.push({
      '@type': 'FAQPage',
      mainEntity: questions.map(({ question, answer }) => ({
        '@type': 'Question',
        name: question,
        acceptedAnswer: { '@type': 'Answer', text: answer },
      })),
    });
  }
  if (page !== 'home') {
    graph.push({
      '@type': 'BreadcrumbList',
      itemListElement: [
        { '@type': 'ListItem', position: 1, name: nav[lang].home, item: urlFor('home', lang) },
        { '@type': 'ListItem', position: 2, name: nav[lang][page], item: url },
      ],
    });
  }
  return { '@context': 'https://schema.org', '@graph': graph };
}
