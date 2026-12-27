import type { MetadataRoute } from 'next';
import { PAGE_KEYS } from '@/lib/i18n';
import { languageUrls, urlFor } from '@/lib/seo';

const PRIORITIES = { home: 1.0, kerala: 0.9, india: 0.9, guide: 0.8 } as const;

export default function sitemap(): MetadataRoute.Sitemap {
  const lastModified = new Date().toISOString().slice(0, 10);
  return PAGE_KEYS.flatMap((page) =>
    (['en', 'ml'] as const).map((lang) => ({
      url: urlFor(page, lang),
      lastModified,
      changeFrequency: 'weekly' as const,
      priority: PRIORITIES[page],
      alternates: { languages: languageUrls(page) },
    })),
  );
}
