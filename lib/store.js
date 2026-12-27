// One private record per person, named by a hash so a contact never appears in a file name.
import {createHash} from 'node:crypto';
export async function save(v) {
  const name = `waitlist/${createHash('sha256').update(v.contact).digest('hex')}.json`, body = JSON.stringify({...v, joined: new Date().toISOString()});
  if (process.env.KERIKKO_LOCAL_DIR) { const {mkdir, writeFile} = await import('node:fs/promises'), {join, dirname} = await import('node:path'); const f = join(process.env.KERIKKO_LOCAL_DIR, name); await mkdir(dirname(f), {recursive: true}); await writeFile(f, body); return; }
  const {put} = await import('@vercel/blob'); await put(name, body, {access: 'private', allowOverwrite: true, addRandomSuffix: false, contentType: 'application/json'});
}
