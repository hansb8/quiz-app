import { createServer } from 'node:http';
import { readFile } from 'node:fs/promises';
import { extname, resolve, sep } from 'node:path';
import { fileURLToPath } from 'node:url';

const root = resolve(fileURLToPath(new URL('.', import.meta.url)));
const port = Number(process.env.PORT || 4173);
const mimeTypes = { '.html':'text/html; charset=utf-8', '.css':'text/css; charset=utf-8', '.js':'text/javascript; charset=utf-8', '.json':'application/json; charset=utf-8', '.svg':'image/svg+xml' };

const server = createServer(async (req, res) => {
  if (req.method !== 'GET' && req.method !== 'HEAD') {
    res.writeHead(405, { 'Content-Type':'text/plain; charset=utf-8' });
    return res.end('Method not allowed');
  }
  let pathname;
  try { pathname = decodeURIComponent(new URL(req.url || '/', `http://127.0.0.1:${port}`).pathname); }
  catch { res.writeHead(400); return res.end('Bad request'); }
  const filename = resolve(root, `.${pathname === '/' ? '/index.html' : pathname}`);
  if (filename !== root && !filename.startsWith(root + sep)) { res.writeHead(403); return res.end('Forbidden'); }
  try {
    const data = await readFile(filename);
    res.writeHead(200, { 'Content-Type':mimeTypes[extname(filename)] || 'application/octet-stream', 'Content-Length':data.length, 'X-Content-Type-Options':'nosniff', 'Cache-Control':'no-store' });
    res.end(req.method === 'HEAD' ? undefined : data);
  } catch { res.writeHead(404, { 'Content-Type':'text/plain; charset=utf-8' }); res.end('Not found'); }
});

server.listen(port, '127.0.0.1', () => console.log(`헌법재판소 체험 앱: http://127.0.0.1:${port}`));
server.on('error', (error) => { console.error(error.message); process.exitCode = 1; });

