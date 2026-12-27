import { GuidePage } from '@/components/GuidePage';
import { pageMetadata } from '@/lib/seo';

export const metadata = pageMetadata('guide', 'ml');

export default function Page() {
  return <GuidePage lang="ml" />;
}
