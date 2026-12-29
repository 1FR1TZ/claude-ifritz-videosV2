// Quem vira de lado, quando e quanto: percorre a história e lista os trechos com |facing| alto, perfil ou giro.
// uso: node tools/viradas.mjs [facing mínimo = 0.45]
import { abre } from './_pagina.mjs';
const min = Number(process.argv[2] || 0.45);
const { pg, fecha } = await abre('', { html: `<!doctype html><canvas id="c"></canvas><script type="module">window.S = await import('/web/story.js'); window.ready = true;</script>`, init: { SCALE: 0.1 } });
const R = await pg.evaluate((min) => { const { S } = window, out = []; for (let f = 0; f < S.N; f++) { const s = S.state(f); for (const a of s.actors) { const o = a.o ?? {}; if (!a.k) continue; const fa = Math.abs(o.facing ?? 0), pf = ['lado', 'corre'].includes(o.modo) || (o.modo === 'base' && o.dir), t = pf ? 'perfil:' + o.modo : o.costas ? (fa > min ? 'costas-3/4' : '') : fa > min ? 'virado' : ''; if (t) out.push([f, a.id, a.k, t, +(o.facing ?? 0).toFixed(2)]); } } return out; }, min); await fecha();
const G = []; for (const [f, id, k, t, fa] of R) { const u = G.find((q) => q.id === id && q.t === t && f - q.b <= 2); if (u) { u.b = f; u.mi = Math.min(u.mi, fa); u.ma = Math.max(u.ma, fa); } else G.push({ id, k, t, a: f, b: f, mi: fa, ma: fa }); }
G.sort((x, y) => x.a - y.a); for (const g of G) console.log(`${g.a}-${g.b}`.padEnd(11), g.id.padEnd(6), g.k.padEnd(9), g.t.padEnd(14), `facing ${g.mi} a ${g.ma}`);
