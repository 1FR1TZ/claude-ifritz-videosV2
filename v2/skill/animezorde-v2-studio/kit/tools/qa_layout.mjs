// Conferência de enquadramento: olha um a cada N quadros do web/story.js e aponta
//   CORTE      texto de cena (número, placa) com um pedaço fora do quadro
//   TEXTO      dois textos um em cima do outro
//   TEXTxROSTO texto cobrindo o rosto de um personagem
//   LADO       corpo de personagem cortado pela borda lateral (reenquadrar, a não ser que seja figurante ou só um instante)
//   FLUTUA     personagem acima do chão (CHAO do world.js) sem estar sentado nem apoiado (chaoFixo)
//   BORDA      cartão com um pedaço fora do quadro (só aviso: normal em close)
// Texto de cena é o cartão com `texto: true` ou com key começando em "num|" (o numero() dos cartões). Multidão (cache: true) não conta.
// uso (na pasta do projeto): node tools/qa_layout.mjs [a cada quantos quadros = 3] [--avisos]      (--avisos lista também os BORDA)
import { chromium } from 'playwright';
import http from 'http'; import fs from 'fs'; import path from 'path'; import { chrome } from './_pagina.mjs';
const root = path.resolve('.'), step = Number(process.argv[2] || 3);
const types = { '.html': 'text/html', '.js': 'text/javascript', '.json': 'application/json' };
const srv = http.createServer((q, r) => { const p = path.join(root, decodeURIComponent(q.url.split('?')[0])); if (!fs.existsSync(p) || fs.statSync(p).isDirectory()) { r.writeHead(404); return r.end(); } r.writeHead(200, { 'Content-Type': types[path.extname(p)] || 'application/octet-stream' }); fs.createReadStream(p).pipe(r); }).listen(0);
const b = await chromium.launch({ ...(chrome() ? { executablePath: chrome() } : {}), args: ['--use-angle=swiftshader', '--enable-unsafe-swiftshader', '--ignore-gpu-blocklist', '--use-gl=angle'] });
const pg = await b.newPage();
pg.on('pageerror', e => console.log('[pageerror]', e.message));
await pg.goto(`http://localhost:${srv.address().port}/web/index.html`);
await pg.waitForFunction(() => window.ready === true, null, { timeout: 120000 });
const res = await pg.evaluate(async (step) => {
  const THREE = await import('/web/vendor/three.module.js');
  const FIG = await import('/web/figura.js'), S = await import('/web/story.js'), CHAO = (await import('/web/world.js')).CHAO ?? {};
  const N = S.N, cam = new THREE.PerspectiveCamera(40, 1080 / 1920, 0.05, 900);
  const isText = (a) => a.texto === true || /^num\|/.test(a.key || '');
  const box = (a, c, rosto = null) => { // caixa na tela do cartão inteiro ou, com rosto = [x, y, raio], só da cabeça
    const s = a.scale ?? 1; if (!(s > 0.01)) return null; a = { dw: 600, dh: 1000, ...a };
    const w = a.dw * 0.00225 * s, h = a.dh * 0.00225 * s, yaw = Math.atan2(c.pos[0] - a.x, c.pos[2] - a.z), r = a.roll ?? 0;
    const rx = Math.cos(yaw), rz = -Math.sin(yaw); let x0 = 9, y0 = 9, x1 = -9, y1 = -9, zmin = 9;
    const q = rosto ? [[-1, -1], [1, -1], [-1, 1], [1, 1]].map(([i, j]) => [(rosto[0] + i * rosto[2] * 0.85 - a.dw / 2) * 0.00225 * s, (a.dh - rosto[1] - j * rosto[2] * 0.85) * 0.00225 * s]) : [[-w / 2, 0], [w / 2, 0], [-w / 2, h], [w / 2, h]];
    for (const [u, v] of q) {
      const U = u * Math.cos(r) - v * Math.sin(r), V = u * Math.sin(r) + v * Math.cos(r);
      const p = new THREE.Vector3(a.x + rx * U, a.y + V, a.z + rz * U).project(cam);
      x0 = Math.min(x0, p.x); x1 = Math.max(x1, p.x); y0 = Math.min(y0, p.y); y1 = Math.max(y1, p.y); zmin = Math.min(zmin, p.z);
    }
    if (zmin > 1) return null; // atrás da câmera
    return { x0: (x0 + 1) / 2, x1: (x1 + 1) / 2, y0: (1 - y1) / 2, y1: (1 - y0) / 2 };
  };
  const inter = (p, q) => Math.max(0, Math.min(p.x1, q.x1) - Math.max(p.x0, q.x0)) * Math.max(0, Math.min(p.y1, q.y1) - Math.max(p.y0, q.y0));
  const area = (p) => (p.x1 - p.x0) * (p.y1 - p.y0);
  const hits = {};
  const add = (k, f) => { (hits[k] ||= []).push(f); };
  for (let f = 0; f < N; f += step) {
    const st = S.state(f), c = st.cam;
    cam.position.set(...c.pos); cam.up.set(0, 1, 0); cam.lookAt(...c.look); cam.fov = c.fov; cam.updateProjectionMatrix(); cam.rotateZ(c.roll || 0); cam.updateMatrixWorld();
    const items = st.actors.map((a) => ({ a, b: box(a, c), t: isText(a), p: !!a.k })).filter((o) => o.b && !o.a.cache);
    const vis = (o) => o.b.x1 > 0 && o.b.x0 < 1 && o.b.y1 > 0 && o.b.y0 < 1;
    for (const o of items) {
      if (!vis(o)) continue;
      const out = o.b.x0 < 0.01 || o.b.x1 > 0.99 || o.b.y0 < 0.01 || o.b.y1 > 0.99;
      if (o.t && out) add(`CORTE|${o.a.id}`, f);
      if (!o.t && out && area(o.b) < 0.5) add(`BORDA|${o.a.id}`, f);
      if (o.p) { const cx = (o.b.x0 + o.b.x1) / 2, hw = (o.b.x1 - o.b.x0) * 0.15; if (cx + hw > 0 && cx - hw < 1 && (cx - hw < 0.015 || cx + hw > 0.985)) add(`LADO|${o.a.id}`, f); }
      if (o.p && (CHAO[st.set] || !Object.keys(CHAO).length) && o.a.y - (CHAO[st.set]?.(o.a.x, o.a.z) ?? 0) > 0.05 && o.a.o?.modo !== 'sentado' && !o.a.chaoFixo) add(`FLUTUA|${o.a.id}`, f);
    }
    const T = items.filter((o) => o.t && vis(o)), P = items.filter((o) => o.p && vis(o));
    for (let i = 0; i < T.length; i++) for (let j = i + 1; j < T.length; j++) { const I = inter(T[i].b, T[j].b); if (I > 0.08 * Math.min(area(T[i].b), area(T[j].b))) add(`TEXTO|${T[i].a.id} x ${T[j].a.id}`, f); }
    for (const t of T) for (const p of P) { const r = p.a.o ? box(p.a, c, FIG.maoDe(p.a.k, p.a.o, 'C')) : null; if (r && inter(t.b, r) > 0.2 * area(r)) add(`TEXTxROSTO|${t.a.id} x ${p.a.id}`, f); }
  }
  return { hits, N };
}, step);
const runs = (fr) => { const out = []; let a = fr[0], p = fr[0]; for (const f of fr.slice(1)) { if (f - p > step) { out.push([a, p]); a = f; } p = f; } out.push([a, p]); return out; };
const lines = Object.entries(res.hits).map(([k, fr]) => ({ k, r: runs(fr).filter(([a, b]) => b - a >= step * 2) })).filter((o) => o.r.length);
for (const { k, r } of lines) if (process.argv.includes('--avisos') || !k.startsWith('BORDA')) console.log(k.padEnd(48), r.map(([a, b]) => `${a}-${b}`).join(', '));
const av = lines.filter((o) => o.k.startsWith('BORDA')).length, er = lines.length - av; console.log(er ? `${er} problemas a revisar (e ${av} avisos BORDA)` : `OK: nenhum problema de layout encontrado (${av} avisos BORDA)`);
await b.close(); srv.close();
