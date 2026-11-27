import { createServer } from 'node:http';
import { createReadStream, existsSync, statSync, watch } from 'node:fs';
import { resolve, extname, sep } from 'node:path';
import { spawnSync } from 'node:child_process';
import { createGzip } from 'node:zlib';

const watchMode = process.argv.includes('--watch');
function compile() {
  return spawnSync(process.execPath, ['scripts/build.mjs'], { stdio: 'inherit' }).status === 0;
}
if (watchMode && !compile()) process.exit(1);
const root = resolve('dist');
if (!existsSync(resolve(root, 'index.html'))) throw Error('Run npm run build before npm run preview.');
const mime = { '.html':'text/html; charset=utf-8', '.css':'text/css; charset=utf-8', '.js':'text/javascript; charset=utf-8',
  '.svg':'image/svg+xml', '.ico':'image/x-icon', '.webp':'image/webp', '.jpg':'image/jpeg', '.png':'image/png', '.pdf':'application/pdf', '.woff2':'font/woff2', '.txt':'text/plain' };
const port = Number(process.env.PORT || 4173);
createServer((request, response) => {
  try {
    const pathname = decodeURIComponent(new URL(request.url, 'http://localhost').pathname);
    const file = resolve(root, '.' + (pathname.endsWith('/') ? pathname + 'index.html' : pathname));
    if (!file.startsWith(root + sep) || !existsSync(file) || !statSync(file).isFile()) {
      response.writeHead(404).end('Not found'); return;
    }
    const type = mime[extname(file)] || 'application/octet-stream';
    const compress = /^(text\/|image\/svg)/.test(type) && /\bgzip\b/.test(request.headers['accept-encoding'] || '');
    response.writeHead(200, { 'Content-Type': type, Vary: 'Accept-Encoding',
      ...(compress ? { 'Content-Encoding':'gzip' } : { 'Content-Length':statSync(file).size }) });
    if (request.method === 'HEAD') response.end();
    else {
      const stream = createReadStream(file).on('error', () => response.destroy());
      (compress ? stream.pipe(createGzip()) : stream).pipe(response);
    }
  } catch { response.writeHead(400).end('Bad request'); }
}).listen(port, '127.0.0.1', () => console.log('Portfolio preview at http://127.0.0.1:' + port));
if (watchMode) {
  let timeout;
  for (const folder of ['src', 'public', 'scripts']) {
    watch(folder, { recursive: true }, () => { clearTimeout(timeout); timeout = setTimeout(compile, 160); });
  }
}
