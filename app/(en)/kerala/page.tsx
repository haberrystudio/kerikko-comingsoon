import { KeralaPage } from '@/components/KeralaPage';
import { pageMetadata } from '@/lib/seo';

export const metadata = pageMetadata('kerala', 'en');

export default function Page() {
  return <KeralaPage lang="en" />;
}
