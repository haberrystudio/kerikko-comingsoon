import { checkSignup } from '@/lib/signup';
import { saveSignup } from '@/lib/store';

const reply = (status: number, data: object) =>
  Response.json(data, { status, headers: { 'Cache-Control': 'no-store' } });

export async function POST(request: Request) {
  const origin = request.headers.get('origin');
  if (origin && URL.parse(origin)?.host !== request.headers.get('host')) return reply(403, { error: 'origin' });
  if (!request.headers.get('content-type')?.startsWith('application/json')) return reply(415, { error: 'type' });
  const raw = await request.text();
  if (raw.length > 2000) return reply(413, { error: 'size' });

  let body;
  try {
    body = JSON.parse(raw);
  } catch {
    return reply(400, { error: 'json' });
  }
  if (body?.website) return reply(200, { ok: true }); // hidden field only bots fill in

  const result = checkSignup(body);
  if ('error' in result) return reply(422, result);
  try {
    await saveSignup(result.value);
  } catch (error) {
    console.error('waitlist save failed:', error instanceof Error ? error.message : 'unknown');
    return reply(503, { error: 'save' });
  }
  return reply(200, { ok: true });
}
