import { readFile } from 'node:fs/promises';
import { createServer } from 'node:http';
import { extname } from 'node:path';

const root = new URL('../dist/', import.meta.url);
const contentTypes = {
  '.html': 'text/html; charset=utf-8',
  '.css': 'text/css; charset=utf-8',
  '.js': 'text/javascript; charset=utf-8',
  '.jpg': 'image/jpeg',
  '.svg': 'image/svg+xml',
  '.webp': 'image/webp',
};

const server = createServer(async (request, response) => {
  const pathname = new URL(request.url, 'http://127.0.0.1').pathname;
  const asset = pathname === '/' ? 'index.html' : pathname.slice(1);

  if (asset !== 'index.html' && !/^assets\/[a-z0-9-]+\.(css|js|jpg|svg|webp)$/.test(asset)) {
    response.writeHead(404).end('Not found');
    return;
  }

  try {
    const data = await readFile(new URL(asset, root));
    response.writeHead(200, { 'Content-Type': contentTypes[extname(asset)], 'Cache-Control': 'no-store' });
    response.end(request.method === 'HEAD' ? undefined : data);
  } catch (error) {
    const missing = error.code === 'ENOENT';
    response.writeHead(missing ? 404 : 500).end(missing ? 'Not found' : 'Preview error');
  }
});

const port = Number(process.env.LUVMOM_PREVIEW_PORT || 4173);
server.listen(port, '127.0.0.1', () => console.log(`Local preview: http://127.0.0.1:${server.address().port}`));
