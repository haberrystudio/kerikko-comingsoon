// Saves the waitlist as kerikko-waitlist.csv (opens in Excel).  Local sign-ups: npm run export   Live: npm run export -- --live
import { readFile, readdir, writeFile } from 'node:fs/promises';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
const D = path.dirname(path.dirname(fileURLToPath(import.meta.url))),
  rows = [];
if (process.argv.includes('--live')) {
  const { list, get } = await import('@vercel/blob');
  let cursor;
  do {
    const p = await list({ prefix: 'waitlist/', cursor });
    for (const b of p.blobs)
      rows.push(JSON.parse(await new Response((await get(b.pathname, { access: 'private' })).stream).text()));
    cursor = p.hasMore ? p.cursor : undefined;
  } while (cursor);
} else {
  const dir = path.join(process.env.KERIKKO_LOCAL_DIR ?? path.join(D, 'data'), 'waitlist');
  for (const f of await readdir(dir).catch(() => [])) rows.push(JSON.parse(await readFile(path.join(dir, f), 'utf8')));
}
const K = ['joined', 'contact', 'role', 'from', 'to', 'lang'],
  cell = (v) =>
    `"${String(v ?? '')
      .replace(/^(?!\+91\d{10}$)(?=[=+\-@])/, "'")
      .replaceAll('"', '""')}"`;
rows.sort((a, b) => (a.joined < b.joined ? -1 : 1));
const out = path.join(process.env.KERIKKO_OUT ?? D, 'kerikko-waitlist.csv');
await writeFile(out, '\ufeff' + [K.join(','), ...rows.map((r) => K.map((k) => cell(r[k])).join(','))].join('\r\n'));
console.log(rows.length + ' sign-ups saved to ' + out);
