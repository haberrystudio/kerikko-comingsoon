import Image from 'next/image';
import { demandText } from '@/content/demand';
import { placeNames, type Count } from '@/lib/demand';
import type { Lang } from '@/lib/i18n';
import { getDemand } from '@/lib/live-demand';

function Bars({ counts, lang, className, label }: { counts: Count[]; lang: Lang; className: string; label: string }) {
  const most = Math.max(1, ...counts.map(({ count }) => count));
  return (
    <ol className={`bars ${className}`} aria-label={label}>
      {counts.map(({ id, count }, index) => (
        <li key={id} style={{ '--share': count / most } as React.CSSProperties}>
          <span className="place">{placeNames[id][lang]}</span>
          <span className="track">
            <span className="bar" />
            {index === 0 && (
              <span className="driver">
                <Image src="/img/car.webp" width={520} height={338} alt="" />
              </span>
            )}
            <b>{count}</b>
          </span>
        </li>
      ))}
    </ol>
  );
}

/** Which places the waitlist comes from. Works without JavaScript: the two views are switched by plain radio buttons. */
export async function DemandGraph({ lang }: { lang: Lang }) {
  const text = demandText[lang];
  const demand = await getDemand();
  const fill = (template: string, count: number) => template.replace('{n}', count.toLocaleString('en-IN'));
  const date = new Date(demand.updated).toLocaleDateString(`${lang}-IN`, {
    timeZone: 'Asia/Kolkata',
    day: 'numeric',
    month: 'long',
    year: 'numeric',
  });
  return (
    <section className="demand" id="routes">
      <div className="wrap">
        <div className="chart">
          <h2>{text.title}</h2>
          <fieldset>
            <legend>{text.chart}</legend>
            <div className="seg">
              <label>
                <input type="radio" name="graph" value="from" defaultChecked />
                <span>{text.from}</span>
              </label>
              <label>
                <input type="radio" name="graph" value="to" />
                <span>{text.to}</span>
              </label>
            </div>
          </fieldset>
          <Bars counts={demand.from} lang={lang} className="from" label={`${text.chart}: ${text.from}`} />
          <Bars counts={demand.to} lang={lang} className="to" label={`${text.chart}: ${text.to}`} />
        </div>
        <div className="side">
          <p className="count">
            <strong className="d">{demand.total.toLocaleString('en-IN')}</strong> {text.total}
          </p>
          <ul className="split">
            <li>{fill(text.riders, demand.riders)}</li>
            <li>{fill(text.drivers, demand.drivers)}</li>
          </ul>
          <h3>{text.routes}</h3>
          <p>{text.routesText}</p>
          <ol className="busy">
            {demand.routes.map(({ ends: [a, b], count }) => (
              <li key={a + b}>
                <span className="d">
                  {placeNames[a][lang]}
                  <span className="sr"> {text.and} </span>{' '}
                  <span className="end">
                    <svg width="26" height="18" viewBox="0 0 34 24" aria-hidden="true">
                      <path d="M4 12h26M11 4l-8 8 8 8M23 4l8 8-8 8" />
                    </svg>
                    {placeNames[b][lang]}
                  </span>
                </span>
                <span>{fill(text.people, count)}</span>
              </li>
            ))}
          </ol>
          <a className="btn" href="#join">
            {text.add}
          </a>
          <p className="fine">
            {text.note} {text.updated.replace('{date}', date)}
          </p>
        </div>
      </div>
    </section>
  );
}
