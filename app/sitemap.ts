import type { MetadataRoute } from 'next';
import { PAGE_KEYS } from '@/lib/i18n';
import { languageUrls, urlFor } from '@/lib/seo';

export default function sitemap(): MetadataRoute.Sitemap {
  const lastModified = new Date().toISOString().slice(0, 10);
  return PAGE_KEYS.flatMap((page) =>
    (['en', 'ml'] as const).map((lang) => ({
      url: urlFor(page, lang),
      lastModified,
      alternates: { languages: languageUrls(page) },
    })),
  );
}
