// Trava de ritmo ([PACING] das instruções do projeto): confere o filme inteiro, sem renderizar.
//   poses-chave sustentadas de 0,6 a 1,2 s · 1 ou 2 partes do corpo em movimento por vez · corte seco só na abertura (0 a 3 s) e no clímax
// uso: node tools/ritmo.mjs        (o clímax vem de `export const CLIMAX = [primeiro, último]` no story.js)
// O que aparece na lista não é erro automático: plano de pico (grito, golpe, corrida) pode não ter pose firme. Conferir um por um.
import { abre } from './_pagina.mjs';
const { pg, fecha } = await abre('', { html: `<!doctype html><canvas id="c"></canvas><script type="module">window.S = await import('/web/story.js'); window.A = await import('/web/figura.js'); window.ready = true;</script>`, init: { SCALE: 0.1 } });
const R = await pg.evaluate(() => { const { S, A } = window, F = [];
  for (let f = 0; f < S.N; f++) F.push(S.state(f).actors.filter((q) => q.relevo && q.k && q.o).map((q) => ({ id: q.id, R: A.maoDe(q.k, q.o, 'R'), L: A.maoDe(q.k, q.o, 'L'), g: q.o.facing ?? 0, c: q.o.cab ?? 0, i: q.o.incl ?? 0, p: [q.x, q.y, q.z], anda: q.o.modo === 'corre' || q.o.modo === 'lado' })));
  return { F, P: (S.SHOT_LIST ?? S.SHOTS).map((s) => ({ a: s.a, b: s.b, id: s.id ?? '', seco: !!s.seco })), C: S.CLIMAX ?? null }; }); await fecha();
const { F, P, C } = R, livre = (f) => f <= 90 || (C && f >= C[0] && f <= C[1]), d2 = (a, b) => Math.hypot(a[0] - b[0], a[1] - b[1]), seg = (n) => (n / 30).toFixed(1).replace('.', ','), H = [], sem = [], muitas = []; let tot = 0, ate2 = 0;
for (const s of P) { const ids = new Set(); for (let f = s.a; f <= s.b; f++) for (const q of F[f]) ids.add(q.id); let maior = 0, tem = false, seguidas = 0, pior = 0;
  for (const id of ids) { let run = 0; seguidas = 0; const fim = () => { if (run > 5) H.push(run); maior = Math.max(maior, run); run = 0; };
    for (let f = s.a + 1; f <= s.b; f++) { const x = F[f].find((q) => q.id === id), y = F[f - 1].find((q) => q.id === id); if (!x || !y) { fim(); continue; } tem = true;
      // partes: mão direita, mão esquerda (ou as pernas, quando anda), cabeça, tronco e o corpo mudando de lugar
      const n = (x.anda ? 1 : (d2(x.R, y.R) > 2.2) + (d2(x.L, y.L) > 2.2)) + (Math.abs(x.g - y.g) > 0.012 || Math.abs(x.c - y.c) > 0.35) + (Math.abs(x.i - y.i) > 0.35) + (!x.anda && Math.hypot(...x.p.map((v, k) => v - y.p[k])) > 0.012);
      tot++; if (n <= 2) { ate2++; seguidas = 0; } else pior = Math.max(pior, ++seguidas); if (n === 0) run++; else fim(); } fim(); }
  if (tem && maior < 18 && !livre(s.a)) sem.push(`${s.id} (${seg(s.a)} s)`); if (pior > 8 && !livre(s.a)) muitas.push(`${s.id} (${seg(s.a)} s, ${pior} quadros)`); }
H.sort((a, b) => a - b); const med = (H[H.length >> 1] ?? 0) / 30, pc = tot ? (100 * ate2) / tot : 100, dur = F.length / P.length / 30, secos = P.slice(1).filter((s) => s.seco), fora = secos.filter((s) => !livre(s.a)), ok = (v) => (v ? 'ok  ' : 'VER ');
console.log(ok(med >= 0.6 && med <= 1.2) + `pose sustentada: ${med.toFixed(1).replace('.', ',')} s no meio da lista (meta 0,6 a 1,2 s; vídeo aprovado: 1,0 s)`);
console.log(ok(pc >= 85) + `até 2 partes em movimento em ${pc.toFixed(0)}% do tempo (meta 85% ou mais; vídeo aprovado: 91%)`);
console.log(ok(dur >= 1.3 && dur <= 2.6) + `${P.length} planos, um a cada ${dur.toFixed(2).replace('.', ',')} s (vídeo aprovado: 1,75 s)`);
console.log(ok(!fora.length) + `${secos.length} corte(s) seco(s)` + (fora.length ? ', fora da abertura e do clímax: ' + fora.map((s) => `${s.id} (${seg(s.a)} s)`).join(', ') : ''));
if (!C) console.log('VER o story.js não diz onde é o clímax: export const CLIMAX = [primeiro, último]');
if (sem.length) console.log('planos sem pose firme de 0,6 s (é pico?): ' + sem.join(', '));
if (muitas.length) console.log('mais de 2 partes juntas por mais de 8 quadros (é pico?): ' + muitas.join(', '));
