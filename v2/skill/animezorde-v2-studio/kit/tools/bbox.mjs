// Caixa medida (mínimo e máximo em x, y, z) de cada peça de cenário guardada em `dyn` no world.js. uso: node tools/bbox.mjs
import { chromium } from 'playwright'; import http from 'http'; import fs from 'fs'; import path from 'path'; import { chrome } from './_pagina.mjs';
const root = path.resolve('.');
const srv = http.createServer((q, r) => { let p = path.join(root, decodeURIComponent(q.url.split('?')[0])); if (!fs.existsSync(p) || fs.statSync(p).isDirectory()) { r.writeHead(404); return r.end(); } r.writeHead(200, { 'Content-Type': p.endsWith('.html') ? 'text/html' : p.endsWith('js') ? 'text/javascript' : 'application/octet-stream' }); fs.createReadStream(p).pipe(r); }).listen(0);
const b = await chromium.launch({ executablePath: chrome(), args: ['--use-angle=swiftshader', '--enable-unsafe-swiftshader', '--ignore-gpu-blocklist', '--use-gl=angle'] });
const pg = await b.newPage({ viewport: { width: 540, height: 960 } });
pg.on('pageerror', e => { console.log('[pageerror]', e.message); process.exit(1); });
await pg.goto(`http://localhost:${srv.address().port}/web/index.html`); await pg.waitForFunction(() => window.ready === true, null, { timeout: 120000 });
console.log(JSON.stringify(await pg.evaluate(() => window.dbgBox()), null, 0).replace(/\],"/g, '],\n"'));
await b.close(); srv.close();
