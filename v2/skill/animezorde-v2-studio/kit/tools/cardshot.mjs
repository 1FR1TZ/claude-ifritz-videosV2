// Foto de uma página de folha (web/efeitos.html). uso: node tools/cardshot.mjs "efeitos.html?e=energia,raio" stills/efeitos.png
import { chromium } from 'playwright'; import http from 'http'; import fs from 'fs'; import path from 'path'; import { chrome } from './_pagina.mjs';
const root = path.resolve('.'), page = process.argv[2] || 'efeitos.html', out = process.argv[3] || 'stills/efeitos.png';
const T = { '.html': 'text/html; charset=utf-8', '.js': 'text/javascript; charset=utf-8', '.ttf': 'font/ttf' };
const srv = http.createServer((q, r) => { let p = path.join(root, decodeURIComponent(q.url.split('?')[0])); if (!fs.existsSync(p) || fs.statSync(p).isDirectory()) { r.writeHead(404); return r.end(); } r.writeHead(200, { 'Content-Type': T[path.extname(p)] || 'application/octet-stream' }); fs.createReadStream(p).pipe(r); }).listen(0);
const b = await chromium.launch({ executablePath: chrome() });
const pg = await b.newPage({ viewport: { width: 2000, height: 1500 } });
pg.on('pageerror', e => { console.log('[pageerror]', e.message); process.exit(1); });
await pg.goto(`http://localhost:${srv.address().port}/web/${page}`); await pg.waitForFunction(() => window.done === true, null, { timeout: 60000 });
await pg.screenshot({ path: out, fullPage: true }); await b.close(); srv.close(); console.log('ok');
