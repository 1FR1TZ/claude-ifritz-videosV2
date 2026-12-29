// Procura saltos de cotovelo no filme inteiro (modelo 2.5D): a junta muda de lugar de um quadro para o outro sem a mão se mexer junto.
// uso: node tools/cotovelos.mjs     (só pancada rápida, como a batida do tambor, pode aparecer)
import { abre } from './_pagina.mjs';
const { pg, fecha } = await abre('', { html: `<!doctype html><canvas id="c"></canvas><script type="module">window.S = await import('/web/story.js'); window.A = await import('/web/figura.js'); window.ready = true;</script>`, init: { SCALE: 0.1 } });
const R = await pg.evaluate(() => { const { S, A } = window, ini = new Set((S.SHOT_LIST ?? S.SHOTS ?? []).map((s) => s.a)), P = new Map(), out = []; let n = 0;
  for (let f = 0; f < S.N; f++) { const s = S.state(f); for (const q of s.actors) { if (!q.relevo || !q.k || !q.o) continue; const v = {}; for (const m of ['R', 'L', 'jR', 'jL']) v[m] = A.maoDe(q.k, q.o, m); const a = P.get(q.id);
    if (a && a.f === f - 1 && !ini.has(f) && a.k === q.k && a.costas === !!q.o.costas) for (const m of ['R', 'L']) { const d = (x) => Math.hypot(v[x][0] - a.v[x][0], v[x][1] - a.v[x][1]), dm = d(m), dj = d('j' + m); n++; if (dj > 34 && dj > dm * 1.8) out.push([f, q.id, m, Math.round(dm), Math.round(dj)]); }
    P.set(q.id, { f, v, k: q.k, costas: !!q.o.costas }); } } return { n, out }; });
if (!R.n) { console.log('ERRO: nenhum braço medido. O ator precisa vir do fig(), que leva k e o'); process.exitCode = 1; }
console.log(R.n, 'braços conferidos;', R.out.length, 'saltos'); if (R.out.length) console.log('quadro · ator · mão · mão andou · cotovelo andou\n' + R.out.slice(0, 40).map((v) => v.join(' · ')).join('\n')); await fecha();
