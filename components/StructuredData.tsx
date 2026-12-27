import type { Question } from '@/content/guide';
import type { Lang, PageKey } from '@/lib/i18n';
import { structuredData } from '@/lib/seo';

export function StructuredData({ page, lang, questions }: { page: PageKey; lang: Lang; questions?: Question[] }) {
  const json = JSON.stringify(structuredData(page, lang, questions)).replace(/</g, '\\u003c');
  return <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: json }} />;
}
