// Local preview: node server.js  (sign-ups go to ./data, or to the Google Sheet when .env.local has SHEET_URL=...)
import http from 'node:http'; import {readFile} from 'node:fs/promises'; import path from 'node:path'; import {fileURLToPath} from 'node:url';
const D = path.dirname(fileURLToPath(import.meta.url)), PUB = path.join(D, 'public'); try { process.loadEnvFile(path.join(D, '.env.local')); } catch {} process.env.KERIKKO_LOCAL_DIR ??= path.join(D, 'data');
const {POST} = await import('./api/waitlist.js'), {GET} = await import('./api/places.js'), T = {'.html': 'text/html; charset=utf-8', '.css': 'text/css', '.js': 'text/javascript', '.svg': 'image/svg+xml', '.webp': 'image/webp', '.woff2': 'font/woff2', '.jpg': 'image/jpeg'};
http.createServer(async (q, r) => {
  const p = decodeURIComponent(q.url.split('?')[0]);
  if (p === '/api/waitlist') { if (q.method !== 'POST') return r.writeHead(405).end(); const c = []; for await (const x of q) c.push(x); const a = await POST(new Request('http://' + q.headers.host + p, {method: 'POST', headers: q.headers, body: Buffer.concat(c)})); r.writeHead(a.status, Object.fromEntries(a.headers)); return r.end(await a.text()); }
  if (p === '/api/places') { const a = await GET(new Request('http://' + q.headers.host + q.url, {headers: q.headers})); r.writeHead(a.status, Object.fromEntries(a.headers)); return r.end(await a.text()); }
  const f = path.join(PUB, p === '/' ? 'index.html' : path.normalize(p)); if (!f.startsWith(PUB + path.sep)) return r.writeHead(403).end();
  try { const b = await readFile(f); r.writeHead(200, {'content-type': T[path.extname(f)] ?? 'application/octet-stream'}); r.end(b); } catch { r.writeHead(404).end('Not found'); }
}).listen(process.env.PORT ?? 4180, '127.0.0.1', () => console.log('ready'));
