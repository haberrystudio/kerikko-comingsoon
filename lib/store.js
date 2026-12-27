// Where a sign-up goes: the Google Sheet when SHEET_URL is set, a local folder in preview, otherwise Vercel Blob.
// Files are named by a hash so a contact never appears in a file name.
import {createHash} from 'node:crypto';
async function saveToSheet(v) {
  // Apps Script answers through a redirect, which fetch follows. Anything but {ok: true} counts as a failure.
  const r = await fetch(process.env.SHEET_URL, {method: 'POST', headers: {'Content-Type': 'application/json'}, body: JSON.stringify(v), signal: AbortSignal.timeout(12000)});
  const d = await r.json().catch(() => null); if (!d?.ok) throw new Error('sheet ' + (d?.error ?? r.status));
}
export async function save(v) {
  if (process.env.SHEET_URL) return saveToSheet(v);
  const name = `waitlist/${createHash('sha256').update(v.contact).digest('hex')}.json`, body = JSON.stringify({...v, joined: new Date().toISOString()});
  if (process.env.KERIKKO_LOCAL_DIR) { const {mkdir, writeFile} = await import('node:fs/promises'), {join, dirname} = await import('node:path'); const f = join(process.env.KERIKKO_LOCAL_DIR, name); await mkdir(dirname(f), {recursive: true}); await writeFile(f, body); return; }
  const {put} = await import('@vercel/blob'); await put(name, body, {access: 'private', allowOverwrite: true, addRandomSuffix: false, contentType: 'application/json'});
}
