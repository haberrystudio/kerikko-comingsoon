import 'server-only';
import { firstCount } from '@/content/demand';
import { countDemand, type Trip } from './demand';

const isCount = (value: unknown): value is number => Number.isInteger(value) && (value as number) >= 0;

/** The latest totals from the Google Sheet, asked for at most every 10 minutes. */
export async function getDemand(): Promise<typeof firstCount> {
  const url = process.env.SHEET_URL;
  if (!url) return firstCount;
  try {
    const response = await fetch(url, { next: { revalidate: 600 }, signal: AbortSignal.timeout(10_000) });
    const data = JSON.parse(await response.text());
    if (!data.ok || ![data.total, data.riders, data.drivers].every(isCount) || !Array.isArray(data.trips)) {
      throw new Error('unexpected answer');
    }
    const trips = (data.trips as Trip[]).filter(
      (trip) => typeof trip?.from === 'string' && typeof trip.to === 'string' && isCount(trip.count),
    );
    return { ...countDemand(data, trips), updated: new Date().toISOString() };
  } catch (error) {
    // Never logs the address or the answer.
    console.warn('live count unavailable:', error instanceof SyntaxError ? 'not JSON' : (error as Error).name);
    // On the running site, failing here makes Next.js keep showing the last good count and try again later.
    const running = process.env.NODE_ENV === 'production' && process.env.NEXT_PHASE !== 'phase-production-build';
    if (running) throw new Error('live count unavailable');
    return firstCount;
  }
}
