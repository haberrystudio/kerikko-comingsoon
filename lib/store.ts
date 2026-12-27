import 'server-only';
import { createHash } from 'node:crypto';
import { mkdir, writeFile } from 'node:fs/promises';
import path from 'node:path';
import type { Signup } from './signup';

// Apps Script answers through a redirect, which fetch follows. Anything but {ok: true} counts as a failure.
async function saveToSheet(url: string, signup: Signup) {
  const response = await fetch(url, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify(signup),
    cache: 'no-store',
    signal: AbortSignal.timeout(12_000),
  });
  const result = await response.json().catch(() => null);
  if (!result?.ok) throw new Error(`sheet ${result?.error ?? response.status}`);
}

/** The Google Sheet when SHEET_URL is set, the local data folder in development, otherwise Vercel Blob. */
export async function saveSignup(signup: Signup) {
  if (process.env.SHEET_URL) return saveToSheet(process.env.SHEET_URL, signup);

  // Named by a hash, so a contact never appears in a file name.
  const name = `waitlist/${createHash('sha256').update(signup.contact).digest('hex')}.json`;
  const body = JSON.stringify({ ...signup, joined: new Date().toISOString() });
  const folder = process.env.KERIKKO_LOCAL_DIR ?? (process.env.NODE_ENV === 'development' ? 'data' : undefined);
  if (folder) {
    const file = path.join(/* turbopackIgnore: true */ folder, name);
    await mkdir(path.dirname(file), { recursive: true });
    await writeFile(file, body);
    return;
  }
  const { put } = await import('@vercel/blob');
  await put(name, body, {
    access: 'private',
    allowOverwrite: true,
    addRandomSuffix: false,
    contentType: 'application/json',
  });
}
