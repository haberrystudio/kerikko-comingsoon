import Image from 'next/image';
import { guideQuestions } from '@/content/guide';
import { home } from '@/content/home';
import { guidePage } from '@/content/pages';
import type { Lang } from '@/lib/i18n';
import { SubPage } from './SubPage';

export function GuidePage({ lang }: { lang: Lang }) {
  const questions = guideQuestions[lang];
  const photos = home[lang].how.steps.slice(1);
  return (
    <SubPage
      page="guide"
      lang={lang}
      text={guidePage[lang]}
      vehicle={{ src: '/img/car.webp', width: 520, height: 338 }}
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
