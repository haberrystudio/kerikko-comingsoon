import { KeralaPage } from '@/components/KeralaPage';
import { pageMetadata } from '@/lib/seo';

export const metadata = pageMetadata('kerala', 'ml');

export default function Page() {
  return <KeralaPage lang="ml" />;
}
