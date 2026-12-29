import Image from 'next/image';
import Link from 'next/link';
import { home } from '@/content/home';
import { regions } from '@/content/india';
import { districts } from '@/content/kerala';
import { pathFor, type Lang } from '@/lib/i18n';
import { Chips } from './Chips';
import { CoffeeLink } from './CoffeeLink';
import { DemandGraph } from './DemandGraph';
import { Footer } from './Footer';
import { Header } from './Header';
import { PaperTitle } from './PaperTitle';
import { StructuredData } from './StructuredData';
import { WaitlistTicket } from './WaitlistTicket';
import { WhatsAppLink } from './WhatsAppLink';

const VEHICLES = [
  { src: '/img/van.webp', width: 520, height: 378 },
  { src: '/img/bike.webp', width: 520, height: 528, className: 'sm' },
  { src: '/img/car.webp', width: 520, height: 338 },
  { src: '/img/auto.webp', width: 856, height: 774 },
  { src: '/img/truck.webp', width: 520, height: 339 },
];
// Repeated so the passing traffic never shows a gap.
const TRAFFIC = [VEHICLES, VEHICLES, VEHICLES, VEHICLES].flat();

export function HomePage({ lang }: { lang: Lang }) {
  const text = home[lang];
  const states = regions.flatMap((region) => region.states);
  return (
    <>
      <StructuredData page="home" lang={lang} questions={text.faq.questions} />
      <a className="skip" href="#join">
        {text.skip}
      </a>
      <div className="grid">
        <Header lang={lang} />
        <main>
          <section className="wrap hero">
            <div className="copy">
              <div>
                <PaperTitle lines={text.headline} twoTapes />
                <p className="lead">{text.lead}</p>
              </div>
              <div className="scene">
                <div className="check" />
                <Image
                  className="s-auto"
                  src="/img/auto.webp"
                  width={856}
                  height={774}
                  alt={text.autoAlt}
                  loading="eager"
                  fetchPriority="high"
                />
                <Image
                  className="s-girl"
                  src="/img/girl.webp"
                  width={240}
                  height={784}
                  alt={text.girlAlt}
                  loading="eager"
                />
                <Image
                  className="s-bike"
                  src="/img/bike.webp"
                  width={520}
                  height={528}
                  alt={text.bikeAlt}
                  loading="eager"
                />
              </div>
            </div>
            <WaitlistTicket lang={lang} text={text.ticket} />
          </section>
          <section className="street">
            <h2>{text.anyVehicle}</h2>
            <div className="lane" aria-hidden="true">
              {TRAFFIC.map((vehicle, index) => (
                <Image key={index} {...vehicle} alt="" loading="lazy" decoding="async" />
              ))}
            </div>
            <div className="roadline" />
          </section>
          <DemandGraph lang={lang} />
          <section className="community">
            <div className="wrap">
              <div>
                <h2>{text.community.title}</h2>
                <p>{text.community.text}</p>
              </div>
              <WhatsAppLink lang={lang} />
            </div>
          </section>
          <section className="how">
            <div className="wrap">
              <h2>{text.how.title}</h2>
              <ol className="steps">
                {text.how.steps.map((step) => (
                  <li key={step.image}>
                    <Image src={`/img/${step.image}.webp`} width={640} height={640} alt={step.alt} />
                    <h3>{step.title}</h3>
                    <p>{step.text}</p>
                  </li>
                ))}
              </ol>
            </div>
          </section>
          <div className="plain">
            <section className="wrap areas">
              <h2>{text.areas.title}</h2>
              <p>{text.areas.text}</p>
              <div className="two">
                <div>
                  <h3>
                    <Link href={pathFor('kerala', lang)}>{text.areas.kerala}</Link>
                  </h3>
                  <Chips places={districts} lang={lang} page={pathFor('kerala', lang)} />
                </div>
                <div>
                  <h3>
                    <Link href={pathFor('india', lang)}>{text.areas.india}</Link>
                  </h3>
                  <Chips places={states} lang={lang} page={pathFor('india', lang)} />
                </div>
              </div>
            </section>
            <section className="wrap faq">
              <div>
                <h2>{text.faq.title}</h2>
                <p>
                  <Link href={pathFor('guide', lang)}>{text.faq.more}</Link>
                </p>
              </div>
              <div>
                {text.faq.questions.map(({ question, answer }, index) => (
                  <details key={question} open={index === 0}>
                    <summary className="d">{question}</summary>
                    <p>{answer}</p>
                  </details>
                ))}
              </div>
            </section>
          </div>
          <section className="community support">
            <div className="wrap">
              <div>
                <h2>{text.support.title}</h2>
                <p>{text.support.text}</p>
              </div>
              <CoffeeLink lang={lang} />
            </div>
          </section>
        </main>
      </div>
      <Footer lang={lang}>
        <a className="btn" href="#join">
          {text.ticket.join}
        </a>
      </Footer>
    </>
  );
}
