// Gente andando ao contrário: compara para onde cada um OLHA (rumo) com para onde ele ANDA, e com para onde o FUNDO corre atrás dele.
// 1) "de costas": o corpo anda no sentido oposto ao do rosto. 2) "fundo junto": quem corre de lado, com o fundo distante passando no mesmo sentido em que ele
// olha (a câmera gira na frente dele): parece esteira ao contrário. Trechos de menos de 4 quadros não contam.
// uso: node tools/sentido.mjs
import { abre } from './_pagina.mjs';
const { pg, fecha } = await abre('', { html: `<!doctype html><canvas id="c"></canvas><script type="module">window.T = await import('/web/vendor/three.module.js'); window.S = await import('/web/story.js'); window.ready = true;</script>`, init: { SCALE: 0.1 } });
const R = await pg.evaluate(() => { const { T, S } = window, out = []; let n = 0, ant = null, ca = null; const mk = (c) => { const k = new T.PerspectiveCamera(c.fov, 1080 / 1920, 0.05, 900); k.position.set(...c.pos); k.lookAt(...c.look); k.rotateZ(c.roll ?? 0); k.updateMatrixWorld(); return k; };
  for (let f = 0; f < S.N; f++) { const s = S.state(f), M = new Map(s.actors.filter((a) => a.rumo != null).map((a) => [a.id, { k: a.k, x: a.x, z: a.z, y: a.y, r: a.rumo, modo: a.o?.modo, dir: a.o?.dir }])), c = mk(s.cam);
    if (ant && !s.cut) for (const [id, a] of M) { const b = ant.get(id); if (!b || b.k !== a.k) continue; const dx = a.x - b.x, dz = a.z - b.z, d = Math.hypot(dx, dz); if (d > 1.2) continue; const v = new T.Vector3(a.x, a.y + 1, a.z).project(c); if (v.z > 1 || Math.abs(v.x) > 1.15 || Math.abs(v.y) > 1.15) continue; n++;
      if (d > 0.03 && (dx * Math.sin(a.r) + dz * Math.cos(a.r)) / d < -0.3) out.push([f, id, a.k, 'de costas']);
      if (a.modo === 'lado') { const longe = new T.Vector3(a.x, a.y + 1, a.z).sub(c.position).normalize().multiplyScalar(80).add(c.position), p1 = longe.clone().project(c), p0 = longe.clone().project(ca), fx = (p1.x - p0.x) * 540; const e = new T.Vector3(a.x + Math.sin(a.r) * 0.3, a.y + 1, a.z + Math.cos(a.r) * 0.3).project(c).x - v.x; if (Math.sign(fx) === Math.sign(e) && Math.abs(fx) > 5) out.push([f, id, a.k, 'fundo junto']); } }
    ant = M; ca = c; } return { out, n }; }); await fecha();
const G = []; for (const [f, id, k, t] of R.out) { const u = G.find((q) => q.id === id && q.t === t && f - q.b <= 3); if (u) u.b = f; else G.push({ id, k, t, a: f, b: f }); }
const L = G.filter((g) => g.b - g.a >= 3); console.log(L.length ? `gente ao contrário (${R.n} medidas):` : `ninguém anda ao contrário (${R.n} medidas)`); for (const g of L) console.log(`  ${g.t.padEnd(12)} ${g.k} (${g.id})  quadros ${g.a} a ${g.b}`); if (L.length) process.exitCode = 1;
