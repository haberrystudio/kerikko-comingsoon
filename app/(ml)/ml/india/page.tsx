import { IndiaPage } from '@/components/IndiaPage';
import { pageMetadata } from '@/lib/seo';

export const metadata = pageMetadata('india', 'ml');

export default function Page() {
  return <IndiaPage lang="ml" />;
}
