// servidor local + navegador para as ferramentas de conferência (rodar sempre de dentro da pasta do projeto)
import { chromium } from 'playwright'; import http from 'http'; import fs from 'fs'; import path from 'path';
export const raiz = path.resolve('.');
const TIPOS = { '.html': 'text/html; charset=utf-8', '.js': 'text/javascript; charset=utf-8', '.json': 'application/json', '.png': 'image/png', '.jpg': 'image/jpeg', '.ttf': 'font/ttf' };
/** caminho do Chrome: variável CHROME, senão os lugares de costume (undefined = o Chromium do próprio Playwright) */
export const chrome = () => { if (process.env.CHROME) return process.env.CHROME; const pw = '/opt/pw-browsers', L = ['/usr/bin/google-chrome', '/usr/bin/chromium', '/usr/bin/chromium-browser']; if (fs.existsSync(pw)) for (const d of fs.readdirSync(pw).filter((d) => d.startsWith('chromium-')).sort().reverse()) L.push(`${pw}/${d}/chrome-linux64/chrome`, `${pw}/${d}/chrome-linux/chrome`); return L.find((p) => fs.existsSync(p)); };
/** abre uma página do projeto (ex.: 'web/index.html') ou um HTML solto ({ html }) e espera window.ready; init = variáveis de window */
export const abre = async (pagina, { html, init = {}, tela = [540, 960] } = {}) => {
  const srv = http.createServer((q, r) => { const u = decodeURIComponent(q.url.split('?')[0]); if (u === '/web/_solta.html') { r.writeHead(200, { 'Content-Type': TIPOS['.html'] }); return r.end(html); }
    const p = path.join(raiz, u); if (!fs.existsSync(p) || fs.statSync(p).isDirectory()) { r.writeHead(404); return r.end(); } r.writeHead(200, { 'Content-Type': TIPOS[path.extname(p)] || 'application/octet-stream' }); fs.createReadStream(p).pipe(r); }).listen(0);
  const ex = chrome(), b = await chromium.launch({ ...(ex ? { executablePath: ex } : {}), args: ['--use-angle=swiftshader', '--enable-unsafe-swiftshader', '--ignore-gpu-blocklist', '--use-gl=angle'] }), pg = await b.newPage({ viewport: { width: tela[0], height: tela[1] } });
  pg.on('pageerror', (e) => console.log('[erro]', e.message, e.stack?.split('\n').slice(1, 3).join(' ') ?? '')); pg.on('console', (m) => { if (['error', 'warning'].includes(m.type()) && !/404|GPU stall|swiftshader/i.test(m.text())) console.log('[page]', m.text().slice(0, 900)); });
  await pg.addInitScript((o) => Object.assign(window, o), init); await pg.goto(`http://localhost:${srv.address().port}/${html ? 'web/_solta.html' : pagina}`); await pg.waitForFunction(() => window.ready === true, null, { timeout: 120000 });
  return { pg, fecha: async () => { await b.close(); srv.close(); } };
};
/** grava um data:image/jpeg;base64 em arquivo */
export const grava = (f, url) => fs.writeFileSync(f, Buffer.from(url.split(',')[1], 'base64'));
