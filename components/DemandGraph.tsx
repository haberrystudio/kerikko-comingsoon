import Image from 'next/image';
import { demandText } from '@/content/demand';
import { mapHeight, stateShapes } from '@/content/india-map';
import { placeNames, stateNames, stateOf, type Count } from '@/lib/demand';
import type { Lang } from '@/lib/i18n';
import { getDemand } from '@/lib/live-demand';

type Side = { counts: Count[]; lang: Lang; className: string; label: string };

const number = (count: number) => count.toLocaleString('en-IN');

function Bars({ counts, lang, className, label }: Side) {
  const most = Math.max(1, ...counts.map(({ count }) => count));
  return (
    <ol className={`bars ${className}`} aria-label={label}>
      {counts.map(({ id, count }, index) => (
        <li key={id} style={{ '--share': count / most } as React.CSSProperties}>
          <span className="place">
            {placeNames[id][lang]} <small>{stateNames[stateOf(id)][lang]}</small>
          </span>
          <span className="track">
            <span className="bar" />
            {index === 0 && (
              <span className="driver">
                <Image src="/img/car.webp" width={520} height={338} alt="" />
              </span>
            )}
            <b>{number(count)}</b>
          </span>
        </li>
      ))}
    </ol>
  );
}

// Kerala has many times more sign-ups than the rest, so the shades go up in big steps.
const STEPS = [3, 30, 100, 300, 1000];
const shade = (count: number) => STEPS.filter((step) => count >= step).length;

/** The map itself is a picture for sighted visitors. The list under it says the same in words and numbers. */
function StateMap({ counts, lang, className, label }: Side) {
  const levels = Object.fromEntries(counts.map(({ id, count }) => [id, shade(count)]));
  return (
    <div className={`states ${className}`}>
      <svg viewBox={`-6 -6 1012 ${mapHeight + 12}`} aria-hidden="true">
        {Object.entries(stateShapes).map(([id, shape]) => (
          <path key={id} d={shape} className={levels[id] ? `s${levels[id]}` : undefined} />
        ))}
      </svg>
      <ol aria-label={label}>
        {counts.map(({ id, count }) => (
          <li key={id}>
            <i className={`s${shade(count)}`} />
            {stateNames[id][lang]} <b>{number(count)}</b>
          </li>
        ))}
      </ol>
    </div>
  );
}

/** Where in India the waitlist comes from. Works without JavaScript: the two views are switched by plain radio buttons. */
export async function DemandGraph({ lang }: { lang: Lang }) {
  const text = demandText[lang];
  const demand = await getDemand();
  const fill = (template: string, count: number) => template.replace('{n}', number(count));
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
          <div className="plots">
            <div>
              <StateMap counts={demand.fromStates} lang={lang} className="from" label={`${text.map}. ${text.from}`} />
              <StateMap counts={demand.toStates} lang={lang} className="to" label={`${text.map}. ${text.to}`} />
              <p className="scale" aria-hidden="true">
                {text.few}
                {STEPS.map((step, index) => (
                  <i key={step} className={`s${index + 1}`} />
                ))}
                {text.many}
              </p>
              <p className="invite">
                {text.invite} <a href="#join">{text.inviteLink}</a>
              </p>
            </div>
            <div>
              <h3>{text.top}</h3>
              <p className="rule">{text.topText}</p>
              <Bars counts={demand.from} lang={lang} className="from" label={`${text.top}: ${text.from}`} />
              <Bars counts={demand.to} lang={lang} className="to" label={`${text.top}: ${text.to}`} />
            </div>
          </div>
        </div>
        <div className="side">
          <p className="count">
            <strong className="d">{number(demand.total)}</strong> {text.total}
          </p>
          <ul className="split">
            <li>{fill(text.riders, demand.riders)}</li>
            <li>{fill(text.drivers, demand.drivers)}</li>
          </ul>
          <a className="btn" href="#join">
            {text.add}
          </a>
          <p className="fine">
            {text.note} {text.updated.replace('{date}', date)} {text.credit}:{' '}
            <a href="https://projects.datameet.org/maps/">DataMeet India</a>,{' '}
            <a href="https://creativecommons.org/licenses/by/4.0/">CC BY 4.0</a>.
          </p>
        </div>
        <div className="side">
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
        </div>
      </div>
    </section>
  );
}
