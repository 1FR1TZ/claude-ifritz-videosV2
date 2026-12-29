// Legenda em cima de rosto: em cada quadro com legenda, projeta a cabeça dos personagens principais e aponta quando a faixa da legenda
// (67% a 74% da altura) cobre os olhos ou a boca. Multidão (cache: true), personagem de costas e
// rosto minúsculo (dos olhos à boca, menos de 1,2% da altura da tela: gente ao longe, com a câmera passando) não contam,
// nem passagem de menos de 0,2 s.
// uso: node tools/rosto_legenda.mjs [a cada quantos quadros = 2]      (precisa do work/legenda.json, do captions.py)
import fs from 'fs'; import { abre } from './_pagina.mjs';
const passo = Number(process.argv[2] || 2), LEG = JSON.parse(fs.readFileSync('work/legenda.json', 'utf8'));
const { pg, fecha } = await abre('', { html: `<!doctype html><canvas id="c"></canvas><script type="module">window.T = await import('/web/vendor/three.module.js'); window.S = await import('/web/story.js'); window.A = await import('/web/figura.js'); window.ready = true;</script>`, init: { SCALE: 0.1 } });
const R = await pg.evaluate(({ passo, LEG }) => { const { T, S, A } = window, cam = new T.PerspectiveCamera(40, 1080 / 1920, 0.05, 900), U = 0.00225, out = []; let n = 0;
  for (let f = 0; f < S.N; f += passo) { const t = f / 30, L = LEG.find(([, a, b]) => t >= a && t <= b); if (!L) continue; const s = S.state(f), c = s.cam; cam.fov = c.fov; cam.updateProjectionMatrix(); cam.position.set(...c.pos); cam.up.set(0, 1, 0); cam.lookAt(...c.look); cam.rotateZ(c.roll ?? 0); cam.updateMatrixWorld();
    const meia = (String(L[0]).length * 0.026) / 2 + 0.01;   // meia largura da legenda, em fração da tela
    for (const a of s.actors) { if (!a.k || a.cache || !a.relevo || a.o?.costas) continue; const C = A.maoDe(a.k, a.o ?? {}, 'C'), k = a.scale ?? 1, yaw = Math.atan2(c.pos[0] - a.x, c.pos[2] - a.z), r = a.roll ?? 0, ponto = (x, y) => { const u0 = (x - 450) * U * k, v0 = (1200 - y) * U * k, u = u0 * Math.cos(r) - v0 * Math.sin(r), v = u0 * Math.sin(r) + v0 * Math.cos(r), p = new T.Vector3(a.x + Math.cos(yaw) * u, a.y + v, a.z - Math.sin(yaw) * u).project(cam); return [(p.x + 1) / 2, (1 - p.y) / 2, p.z]; };
      const [x0, y0, z0] = ponto(C[0], C[1] - C[2] * 0.12), [, y1] = ponto(C[0], C[1] + C[2] * 0.42), [x2] = ponto(C[0] + C[2] * 0.5, C[1]); if (z0 > 1 || x0 < -0.05 || x0 > 1.05 || y1 - y0 < 0.012) continue; n++; const mr = Math.abs(x2 - x0); if (y1 > 0.672 && y0 < 0.735 && Math.abs(x0 - 0.5) < mr + meia) out.push([f, a.id, L[0], y0.toFixed(2), y1.toFixed(2)]); } }
  return { out, n }; }, { passo, LEG }); await fecha();
const G = []; for (const [f, id, t, a, b] of R.out) { const u = G.find((q) => q.id === id && q.t === t && f - q.b <= passo * 2); if (u) u.b = f; else G.push({ id, t, a: f, b: f, y: `${a} a ${b}` }); }
for (let i = G.length - 1; i >= 0; i--) if (G[i].b - G[i].a < 6) G.splice(i, 1);
if (!R.n) { console.log('ERRO: nenhum rosto medido. O ator precisa vir do fig(), que leva k e o'); process.exitCode = 1; }
console.log((G.length ? 'legenda em cima do rosto' : 'nenhum rosto coberto pela legenda') + ` (${R.n} medidas)` + (G.length ? ':' : '')); for (const g of G) console.log(`  ${g.id}  quadros ${g.a} a ${g.b}  "${g.t}"  (rosto em ${g.y} da altura)`);
