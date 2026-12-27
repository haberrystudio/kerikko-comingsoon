import { GuidePage } from '@/components/GuidePage';
import { pageMetadata } from '@/lib/seo';

export const metadata = pageMetadata('guide', 'en');

export default function Page() {
  return <GuidePage lang="en" />;
}
