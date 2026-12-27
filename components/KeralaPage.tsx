import Link from 'next/link';
import { districts, type District } from '@/content/kerala';
import { common, keralaPage } from '@/content/pages';
import { keralaRoutes, nearbyRoutes } from '@/content/routes';
import { listNames, pathFor, type Lang } from '@/lib/i18n';
import { Chips } from './Chips';
import { SubPage } from './SubPage';
import { DistanceNote, Trips } from './Trips';

function DistrictCard({ district, lang }: { district: District; lang: Lang }) {
  const text = common[lang];
  const rows = [
    [text.corporation, district.corporations],
    [text.municipalities, district.municipalities],
    [text.otherTowns, district.otherTowns],
    [text.roads, district.roads],
    [text.stations, district.stations],
    [text.airport, district.airports],
  ] as const;
  return (
    <article id={district.id}>
      <h3>
        {district.name[lang]}
        {lang === 'en' && district.oldName && (
          <>
            {' '}
            <small>({district.oldName})</small>
          </>
        )}
      </h3>
      <p>{district.note[lang]}</p>
      <dl>
        {rows
          .filter(([, places]) => places.length > 0)
          .flatMap(([label, places]) => [
            <dt key={label}>{label}</dt>,
            <dd key={`${label}-names`}>{listNames(places, lang)}</dd>,
          ])}
      </dl>
    </article>
  );
}

export function KeralaPage({ lang }: { lang: Lang }) {
  const text = keralaPage[lang];
  return (
    <SubPage
      page="kerala"
      lang={lang}
      text={text}
      vehicle={{ src: '/img/auto.webp', width: 856, height: 774, alt: text.vehicleAlt }}
    >
      <section className="wrap sec">
        <h2>{text.find}</h2>
        <Chips places={districts} lang={lang} />
      </section>
      <section className="wrap sec">
        <h2>{text.routes}</h2>
        <p>{text.routesText}</p>
        <Trips routes={keralaRoutes} lang={lang} />
      </section>
      <section className="wrap sec">
        <h2>{text.nearbyRoutes}</h2>
        <Trips routes={nearbyRoutes} lang={lang} />
        <DistanceNote lang={lang} />
        <ul className="chips">
          <li>
            <Link href={pathFor('india', lang)}>{text.indiaLink}</Link>
          </li>
          <li>
            <Link href={pathFor('guide', lang)}>{text.guideLink}</Link>
          </li>
        </ul>
      </section>
      <section className="wrap sec last">
        <h2>{text.all}</h2>
        <p>
          {text.allText} {common[lang].notLaunched}
        </p>
        <div className="dir">
          {districts.map((district) => (
            <DistrictCard key={district.id} district={district} lang={lang} />
          ))}
        </div>
      </section>
    </SubPage>
  );
}
