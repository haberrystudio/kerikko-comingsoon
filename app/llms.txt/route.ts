// A plain-text summary of the site for assistants and answer engines.
import { guideQuestions } from '@/content/guide';
import { home } from '@/content/home';
import { nav } from '@/content/pages';
import { PAGE_KEYS } from '@/lib/i18n';
import { INSTAGRAM, LINKEDIN, pageText, urlFor } from '@/lib/seo';

export const dynamic = 'force-static';

export function GET() {
  const pages = PAGE_KEYS.flatMap((page) =>
    (['en', 'ml'] as const).map(
      (lang) => `- [${nav[lang][page]} (${lang})](${urlFor(page, lang)}): ${pageText(page, lang).description}`,
    ),
  );
  const questions = guideQuestions.en.map(({ question, answer }) => `### ${question}\n\n${answer}`);
  const text = `# Kerikko (Kerikko Carpooling & Ride Sharing)

> ${home.en.faq.questions[0].answer} It has not launched yet. People can join a free waitlist.

- Brand / Keywords: Kerikko, Kerikko carpooling, Kerikko car pooling, Kerikko ride sharing
- Status: coming soon, no launch date set (free waitlist open)
- Area: all 14 districts of Kerala, all 28 states and 8 union territories of India
- Vehicles: cars (carpooling), auto-rickshaws, vans, bikes and any vehicle with a seat to spare
- Languages: English and Malayalam
- Instagram: ${INSTAGRAM}
- LinkedIn: ${LINKEDIN}

## Pages

${pages.join('\n')}

## Questions and answers

${questions.join('\n\n')}
`;
  return new Response(text, { headers: { 'Content-Type': 'text/plain; charset=utf-8' } });
}
