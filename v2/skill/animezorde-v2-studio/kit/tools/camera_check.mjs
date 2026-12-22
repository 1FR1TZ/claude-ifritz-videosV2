// Procura trancos de câmera (aceleração brusca de posição, giro ou zoom) fora das trocas de plano. Tremor pedido na história aparece aqui: conferir se foi de propósito.
// uso: node tools/camera_check.mjs
import { abre } from './_pagina.mjs';
const { pg, fecha } = await abre('web/index.html', { init: { SCALE: 0.1 } });
const { K, cuts } = await pg.evaluate(async () => { const S = await import('/web/story.js'), K = []; for (let f = 0; f < S.N; f++) K.push(window.camDe(f)); return { K, cuts: (S.SHOT_LIST ?? S.SHOTS ?? []).map((s) => s.a) }; }); await fecha();
const C = new Set(cuts), dir = (c) => { const d = [0, 1, 2].map((i) => c[i + 3] - c[i]), l = Math.hypot(...d); return [...d.map((v) => v / l), l]; }; let n = 0;
for (let f = 2; f < K.length; f++) { if (C.has(f) || C.has(f - 1)) continue; const [a, b, c] = [K[f - 2], K[f - 1], K[f]], L = dir(b)[3], ac = Math.hypot(...[0, 1, 2].map((i) => c[i] - 2 * b[i] + a[i])) / L, ar = Math.hypot(...[0, 1, 2].map((i) => dir(c)[i] - 2 * dir(b)[i] + dir(a)[i])), z = Math.abs(c[6] - 2 * b[6] + a[6]) / c[6];
  if (ac > 0.02 || ar > 0.012 || z > 0.02) { n++; if (n < 60) console.log('quadro', f, 'posição', ac.toFixed(3), 'giro', ar.toFixed(3), 'zoom', z.toFixed(3)); } }
console.log('pontos bruscos:', n);
