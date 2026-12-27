import Image from 'next/image';
import Link from 'next/link';
import { guideQuestions } from '@/content/guide';
import { home } from '@/content/home';
import { guidePage } from '@/content/pages';
import { pathFor, type Lang } from '@/lib/i18n';
import { SubPage } from './SubPage';

export function GuidePage({ lang }: { lang: Lang }) {
  const text = guidePage[lang];
  const questions = guideQuestions[lang];
  const photos = home[lang].how.steps.slice(1);
  return (
    <SubPage
      page="guide"
      lang={lang}
      text={text}
      vehicle={{ src: '/img/car.webp', width: 520, height: 338, alt: text.vehicleAlt }}
      questions={questions}
    >
      <div className="wrap qa">
        <div>
          {questions.map(({ question, answer }) => (
            <section key={question}>
              <h2>{question}</h2>
              <p>{answer}</p>
            </section>
          ))}
          <ul className="chips">
            <li>
              <Link href={pathFor('kerala', lang)}>{text.keralaLink}</Link>
            </li>
            <li>
              <Link href={pathFor('india', lang)}>{text.indiaLink}</Link>
            </li>
          </ul>
        </div>
        <div className="pics">
          {photos.map(({ image, alt }) => (
            <Image key={image} src={`/img/${image}.webp`} width={640} height={640} alt={alt} />
          ))}
        </div>
      </div>
    </SubPage>
  );
}
