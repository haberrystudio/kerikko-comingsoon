import { HomePage } from '@/components/HomePage';
import { pageMetadata } from '@/lib/seo';

export const metadata = pageMetadata('home', 'ml');

// Counts the waitlist again at most every 10 minutes, for the graph.
export const revalidate = 600;

export default function Page() {
  return <HomePage lang="ml" />;
}
