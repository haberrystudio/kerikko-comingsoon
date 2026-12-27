import Link from 'next/link';
import { Fragment } from 'react';
import { regions } from '@/content/india';
import { common, indiaPage } from '@/content/pages';
import { indiaRoutes } from '@/content/routes';
import { listNames, pathFor, type Lang } from '@/lib/i18n';
import { Chips } from './Chips';
import { SubPage } from './SubPage';
import { DistanceNote, Trips } from './Trips';

export function IndiaPage({ lang }: { lang: Lang }) {
  const text = indiaPage[lang];
  return (
    <SubPage
      page="india"
      lang={lang}
      text={text}
      vehicle={{ src: '/img/van.webp', width: 520, height: 378, alt: text.vehicleAlt }}
    >
      <section className="wrap sec">
        <h2>{text.find}</h2>
        <Chips places={regions.flatMap((region) => region.states)} lang={lang} />
      </section>
      <section className="wrap sec">
        <h2>{text.routes}</h2>
        <p>{text.routesText}</p>
        <Trips routes={indiaRoutes} lang={lang} />
        <DistanceNote lang={lang} />
        <ul className="chips">
          <li>
            <Link href={pathFor('kerala', lang)}>{text.keralaLink}</Link>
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
        {regions.map((region) => (
          <Fragment key={region.name.en}>
            <h3 className="region">{region.name[lang]}</h3>
            <div className="dir st">
              {region.states.map((state) => (
                <article key={state.id} id={state.id}>
                  <h4>{state.name[lang]}</h4>
                  <p>{listNames(state.cities, lang)}</p>
                  {state.id === 'kerala' && (
                    <p>
                      <Link href={pathFor('kerala', lang)}>{text.keralaLink}</Link>
                    </p>
                  )}
                </article>
              ))}
            </div>
          </Fragment>
        ))}
      </section>
    </SubPage>
  );
}
