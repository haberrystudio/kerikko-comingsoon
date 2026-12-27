import type { Route } from '@/content/routes';
import { common } from '@/content/pages';
import { listNames, type Lang } from '@/lib/i18n';
import { Arrow } from './Arrow';

export function Trips({ routes, lang }: { routes: Route[]; lang: Lang }) {
  const text = common[lang];
  return (
    <ul className="trips">
      {routes.map(({ from, to, km, via }) => (
        <li key={`${from.en}-${to.en}`}>
          <div>
            <p className="d">
              {from[lang]}
              <span className="sr"> {lang === 'en' ? 'to' : '–'} </span>
              <Arrow width={22} height={18} />
              {to[lang]}
            </p>
            {via.length > 0 && <small>{text.via + listNames(via, lang)}</small>}
          </div>
          <p className="km">{text.distance.replace('{}', String(km))}</p>
        </li>
      ))}
    </ul>
  );
}

export function DistanceNote({ lang }: { lang: Lang }) {
  return (
    <p className="src">
      {common[lang].distanceNote} ©{' '}
      <a href="https://www.openstreetmap.org/copyright" rel="noopener">
        OpenStreetMap
      </a>
      .
    </p>
  );
}
