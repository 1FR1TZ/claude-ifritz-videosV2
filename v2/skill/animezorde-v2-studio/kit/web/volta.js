// A virada de verdade (28/12/2026): a cabeça é uma bola e o cabelo dá a volta nela, em qualquer ângulo, de 0 a 360 graus.
// Antes, quem girava era o desenho de frente ficando estreito, como um cartão de papel; isso não volta.
// Cada penteado é um laço em volta da cabeça: a borda de baixo do cabelo, da nuca até a franja e de volta à nuca. O laço gira junto com a cabeça:
//   a metade que está atrás é desenhada antes da cabeça, e a metade da frente, por cima. Quem dá a altura e a largura do penteado é o `perfil`.
// Medidas em raios da cabeça: x de -1 a 1 (a = meia largura), v de -1 (alto) a 1 (queixo).
import { mul, mix, INK } from './toonbase.js';
import { linha, suave, normais } from './boneco.js'; // import em círculo: usar só dentro das funções
const PI = Math.PI, H = PI / 2, cl = (x, a = 0, b = 1) => Math.max(a, Math.min(b, x)), lerp = (a, b, t) => a + (b - a) * t, sm = (a, b, x) => { const t = cl((x - a) / (b - a)); return t * t * (3 - 2 * t); };
export const enrola = (a) => { a = (a + PI) % (2 * PI); return (a < 0 ? a + 2 * PI : a) - PI; }; // ângulo entre -180 e 180 graus
/** quanto a cabeça gira quando o corpo gira `th` (radianos): segura um pouco o olhar na câmera, como bailarina, e depois passa depressa */
export const etaDe = (th) => { const s = Math.sign(th) || 1, t = Math.abs(enrola(th)) * 180 / PI; return s * (t < 90 ? 0.78 * t : 70.2 + (t - 90) * 1.22) * PI / 180; };
// raio da casca do cabelo na altura v: a bola em cima, um cilindro da orelha para baixo
export const ro = (v) => (v > 0 ? 1.05 : Math.sqrt(Math.max(0.12, 1.1025 - v * v)));
const lam = (u, v, r = ro(v)) => Math.asin(cl(u / r, -1, 1));
/** ponto (u, v) do desenho de frente, depois do giro: [x, v, quanto está virado para a câmera] */
export const naBola = (eta, u, v) => { const r = ro(v), l = lam(u, v, r) + eta; return [r * Math.sin(l), v, Math.cos(l)]; };
// curva macia (Catmull-Rom) por pontos de qualquer número de medidas
export const curva = (P, n = 6) => { const out = [], k = P[0].length; for (let i = 0; i < P.length - 1; i++) { const a = P[Math.max(0, i - 1)], b = P[i], c = P[i + 1], d = P[Math.min(P.length - 1, i + 2)]; for (let j = 0; j < n; j++) { const t = j / n, t2 = t * t, t3 = t2 * t, q = []; for (let m = 0; m < k; m++) q.push(0.5 * (2 * b[m] + (c[m] - a[m]) * t + (2 * a[m] - 5 * b[m] + 4 * c[m] - d[m]) * t2 + (3 * b[m] - a[m] - 3 * c[m] + d[m]) * t3)); out.push(q); } } out.push(P[P.length - 1]); return out; };
const junta = (S, n) => { const out = []; for (const t of S) { const c = curva(t, n); out.push(...(out.length ? c.slice(1) : c)); } return out; };
/** o laço completo: janela = franja, da esquerda para a direita, em (u, v) do desenho de frente; costa = da borda direita da janela até a nuca, em [graus, v, raio] (o outro lado é espelhado) */
export const laco = (janela, costa, n = 5) => { const J = janela.map((t) => t.map(([u, v]) => { const r = ro(v); return [lam(u, v, r), v, r]; })), D = costa.map((t) => t.map(([g, v, r]) => [g * PI / 180, v, r ?? ro(v)])), Es = D.map((t) => t.map(([l, v, r]) => [-l, v, r]).reverse()).reverse(); return junta([...Es, ...J, ...D], n); };
/** pedaço do laço que está na metade da frente (ou na de trás), já em x e v; vai da esquerda para a direita (atrás: da direita para a esquerda) */
const metade = (L, eta, tras, raio) => { const n = L.length - 1, A = L.map((p) => enrola(p[0] + eta - (tras ? PI : 0))), dentro = (i) => Math.abs(A[i % n]) <= H, runs = []; let i0 = 0; while (i0 < n && dentro(i0)) i0++; if (i0 >= n) i0 = 0; let cur = null;
  const pt = (p, a) => { const R = raio(p[1]), r = lerp(p[2], Math.max(p[2], R), sm(0.95, 1.5, Math.abs(a))); return [(tras ? -1 : 1) * r * Math.sin(a), p[1], a]; };
  for (let k = 0; k <= n; k++) { const i = (i0 + k) % n, j = (i + 1) % n, ai = A[i], d = enrola(A[j] - ai), aj = ai + d; if (dentro(i)) { cur ??= []; cur.push(pt(L[i], ai)); } const corta = (lim) => { const t = cl((lim - ai) / (d || 1)); return pt([0, lerp(L[i][1], L[j][1], t), lerp(L[i][2], L[j][2], t)], lim); };
    if (dentro(i) !== dentro(j)) { if (dentro(j)) cur = [corta(ai < 0 ? -H : H)]; else { cur.push(corta(aj > 0 ? H : -H)); runs.push(cur); cur = null; } } }
  if (cur?.length) runs.push(cur); runs.sort((a, b) => b.length - a.length); return runs[0] ?? []; };
/** contorno de fora, da borda s (1 = direita) na altura v0, por cima da cabeça, até a outra borda na altura v1 */
const porCima = (P, s, v0, v1) => { const lado = (v) => { const out = []; for (let i = 0; i < P.length; i++) { if (P[i][1] >= v) { const a = P[Math.max(0, i - 1)], b = P[i], t = cl((v - a[1]) / (b[1] - a[1] || 1)); out.push([lerp(a[0], b[0], t), v]); break; } out.push(P[i]); } return out; }; return [...lado(v0).reverse().map(([r, v]) => [s * r, v]), ...lado(v1).slice(1).map(([r, v]) => [-s * r, v])]; };
export const elipse = (q, ate = 1, n = 16) => Array.from({ length: n + 1 }, (_, i) => { const t = -H + (Math.asin(cl(ate / (1 + q), -1, 1)) + H) * i / n; return [(1 + q) * Math.cos(t), (1 + q) * Math.sin(t)]; });
/** calota lisa ou repicada: y = altura da franja (0 = topo, 1 = queixo), ate = até onde desce do lado, abre = abertura do rosto, nuca = até onde desce atrás */
export const calota = ({ y, ate, abre = 0.84, onda = 0, dentes = 8, arco = 12, folga = 6, nuca = 0.62, dn = 0, justo = false }) => { const b = 108, vF = -1 + 2 * y, w = abre - 0.04, M = []; for (let i = 0; i <= dentes; i++) { const u = (i / dentes) * 2 - 1; M.push([u * w, vF + (i % 2 ? onda / b : 0) + (arco / b) * u * u]); } const vb = M[0][1], J = [[-abre - 0.02, ate], [-abre, lerp(ate, vb, 0.5)], ...M, [abre, lerp(ate, vb, 0.5)], [abre + 0.02, ate]], g = lam(abre, ate) * 180 / PI, C0 = [[g, ate], [g + 16, lerp(ate, nuca, 0.18)], [112, lerp(ate, nuca, 0.72)], [150, nuca], [180, nuca + 0.02]].map((q, i) => (justo && i ? [q[0], q[1], q[1] > 0 ? Math.sqrt(1.10 - q[1] * q[1]) : ro(q[1])] : q)); // justo: cabelo preso acompanha a nuca, sem aba
  return { perfil: elipse(folga / 113, 0.97), laco: laco([J], dn ? [C0.slice(0, 3), ...denteNuca(112, lerp(ate, nuca, 0.72), nuca, dn)] : [C0]), franja: 1 }; };
const denteNuca = (g0, v0, v1, d) => { const S = [], n = 4; let a = [g0, v0]; for (let i = 1; i <= n; i++) { const g = lerp(g0, 180, i / n), v = lerp(v0, v1, i / n), p = [lerp(a[0], g, 0.55), v + d], z = [g, i === n ? v + d * 0.4 : v]; S.push([a, p], [p, z]); a = z; } return S; };

// ---------- os penteados ----------
const G = (k) => k; // só para alinhar a leitura
export const PENTEADO = {
  // a heroína: até o ombro, pontas viradas para fora, franja jogada
  ondas: { perfil: curva([[0, -1.24], [0.36, -1.22], [0.72, -1.09], [1.02, -0.80], [1.16, -0.38], [1.17, 0.10], [1.28, 0.46]], 5), laco: laco(
    [[[-0.98, 0.54], [-0.86, 0.02], [-0.66, -0.22], [-0.46, -0.47]], [[-0.46, -0.47], [-0.40, -0.34], [-0.36, -0.14]], [[-0.36, -0.14], [-0.14, -0.31], [0.02, -0.52]], [[0.02, -0.52], [0.09, -0.42], [0.14, -0.22]], [[0.14, -0.22], [0.36, -0.46], [0.48, -0.77]], [[0.48, -0.77], [0.76, -0.34], [0.92, 0.10], [0.96, 0.56]]],
    [[[66, 0.56, 1.06], [70, 0.46, 1.10], [73, 0.50, 1.10]], [[73, 0.50, 1.10], [77, 0.78, 1.12], [83, 0.92, 1.16]], [[83, 0.92, 1.16], [90, 0.84, 1.38], [98, 0.82, 1.68]], [[98, 0.79, 1.68], [104, 0.94, 1.38], [112, 0.97, 1.20]], [[112, 0.97, 1.20], [120, 1.14, 1.34], [128, 1.29, 1.62]], [[128, 1.29, 1.62], [138, 1.30, 1.30], [146, 1.15, 1.14]], [[146, 1.15, 1.14], [152, 1.34, 1.18], [159, 1.46, 1.26]], [[159, 1.46, 1.26], [165, 1.34, 1.16], [170, 1.20, 1.12]], [[170, 1.20, 1.12], [175, 1.34, 1.13], [180, 1.42, 1.16]]]), escuro: [0.76, 0.74, 0.84], mechaP: [[[0.46, -0.80], [0.28, -0.52], [0.14, -0.22]], [[0.34, -0.38], [0.44, -0.56], [0.48, -0.77]]], // mechaP: contorno da mecha clara (C.mecha)
    fios: [[[0.44, -0.86], [0.10, -0.86], [-0.34, -0.62], [-0.74, -0.16]], [[0.42, -0.98], [-0.08, -1.00], [-0.62, -0.82], [-0.96, -0.24]], [[0.54, -0.86], [0.80, -0.62], [0.98, -0.14]]], fiosC: [100, 128, 152, 180, 208, 232, 260] },
  // cabelo preso: testa redonda, rabo de lado
  rabo: { ...calota({ y: 0.18, ate: 0.12, abre: 0.85, arco: 34, nuca: 0.60 }), fios: [[[-0.30, -0.66], [-0.56, -0.80], [-0.70, -0.90]], [[-0.62, -0.46], [-0.86, -0.50], [-1.0, -0.42]], [[0.24, -0.68], [0.56, -0.80], [0.74, -0.78]], [[0.66, -0.42], [0.88, -0.44], [1.0, -0.34]]], fiosC: [100, 150, 210, 260], cauda: { l: 118, v: -0.66 } },
  // curto em camadas: franja jogada para um lado e pontas no alto
  camadas: { perfil: elipse(0.10, 0.95), laco: laco(
    [[[-0.97, 0.20], [-0.86, -0.24], [-0.72, -0.50]], [[-0.72, -0.50], [-0.48, -0.62]], [[-0.48, -0.62], [-0.30, -0.36]], [[-0.30, -0.36], [-0.14, -0.52]], [[-0.14, -0.52], [0.06, -0.24]], [[0.06, -0.24], [0.24, -0.46]], [[0.24, -0.46], [0.42, -0.16]], [[0.42, -0.16], [0.60, -0.42]], [[0.60, -0.42], [0.74, -0.14]], [[0.74, -0.14], [0.86, -0.34]], [[0.86, -0.34], [0.92, -0.08], [0.98, 0.22]]],
    [[[69, 0.22, 1.05], [80, 0.10, 1.08]], [[80, 0.10, 1.08], [92, 0.34, 1.12]], [[92, 0.34, 1.12], [104, 0.20, 1.07]], [[104, 0.20, 1.07], [120, 0.46, 1.09]], [[120, 0.46, 1.09], [134, 0.32, 1.05]], [[134, 0.32, 1.05], [150, 0.58, 1.05]], [[150, 0.58, 1.05], [165, 0.42, 1.03]], [[165, 0.42, 1.03], [180, 0.64, 1.03]]]),
    espinhos: [[0, -1.02, 0.10, 0.16, -1.58, 0.24], ...[24, 96, 168, 240, 312].map((g, i) => [g, -0.86, 0.66, 0.86 + 0.08 * (i % 2), -1.40 + 0.06 * (i % 2), 0.25]), ...[0, 60, 120, 180, 240, 300].map((g, i) => [g + 34, -0.52, 0.92, 1.24, -1.0 + 0.10 * (i % 2), 0.24]), ...[88, 140, 220, 272].map((g) => [g, -0.10, 1.04, 1.24, -0.12, 0.2])],
    fios: [[[-0.44, -0.72], [-0.10, -0.86], [0.30, -0.72], [0.62, -0.38]], [[-0.50, -0.86], [-0.02, -0.98], [0.52, -0.84], [0.84, -0.42]], [[-0.62, -0.70], [-0.84, -0.60], [-0.98, -0.26]]], fiosC: [110, 145, 180, 215, 250] },
  // médio repicado: franja para os dois lados e pontas abertas em três alturas
  repicado: { perfil: curva([[0, -1.32], [0.40, -1.29], [0.74, -1.13], [1.05, -0.80], [1.18, -0.36], [1.13, 0.10], [1.10, 0.50]], 5), laco: laco(
    [[[-0.96, 0.38], [-0.78, -0.22], [-0.60, -0.48]], [[-0.60, -0.48], [-0.56, -0.40], [-0.52, -0.22]], [[-0.52, -0.22], [-0.30, -0.38], [-0.16, -0.58]], [[-0.16, -0.58], [-0.09, -0.48], [-0.02, -0.33]], [[-0.02, -0.33], [0.24, -0.50], [0.40, -0.75]], [[0.40, -0.75], [0.74, -0.36], [0.92, 0.0], [0.98, 0.42]]],
    [[[69, 0.42, 1.06], [78, 0.44, 1.12]], [[78, 0.44, 1.12], [94, 0.98, 1.24]], [[94, 0.98, 1.24], [108, 0.78, 1.12]], [[108, 0.78, 1.12], [122, 1.10, 1.24]], [[122, 1.10, 1.24], [136, 0.88, 1.10]], [[136, 0.88, 1.10], [150, 1.22, 1.16]], [[150, 1.22, 1.16], [165, 0.94, 1.08]], [[165, 0.94, 1.08], [180, 1.28, 1.10]]]), escuro: [0.80, 0.78, 0.86],
    espinhos: [...[86, 128, 172, 216, 260].map((g) => [g, -0.02, 1.08, 1.46, 0.18, 0.2]), ...[98, 146, 194, 242, 284].map((g) => [g, 0.36, 1.06, 1.42, 0.62, 0.2])],
    fios: [[[0.36, -0.84], [0.06, -0.86], [-0.40, -0.62], [-0.78, -0.20]], [[0.34, -0.94], [-0.10, -1.0], [-0.60, -0.82], [-0.96, -0.30]], [[0.46, -0.84], [0.72, -0.66], [0.94, -0.26]]], fiosC: [104, 138, 172, 206, 240] },
  // comprido e liso, até a cintura
  longo: { perfil: [...elipse(0.055, 0.10), [1.10, 0.34], [1.13, 0.70], [1.15, 1.10], [1.13, 1.55]], laco: laco(
    [[[-0.89, 0.50], [-0.87, 0.0], [-0.83, -0.50], [-0.62, -0.42], [-0.415, -0.58], [-0.21, -0.46], [0, -0.60], [0.21, -0.46], [0.415, -0.58], [0.62, -0.42], [0.83, -0.50], [0.87, 0.0], [0.89, 0.50]]],
    [[[58, 0.50, 1.05], [72, 0.62, 1.06], [90, 0.66, 1.08], [96, 0.90, 1.10], [98, 1.60, 1.13]], [[98, 1.60, 1.13], [106, 1.90, 1.12]], [[106, 1.90, 1.12], [118, 1.64, 1.10]], [[118, 1.64, 1.10], [132, 1.96, 1.10]], [[132, 1.96, 1.10], [146, 1.66, 1.08]], [[146, 1.66, 1.08], [160, 1.98, 1.08]], [[160, 1.98, 1.08], [170, 1.68, 1.06]], [[170, 1.68, 1.06], [180, 1.94, 1.06]]]), escuro: [0.84, 0.83, 0.84], comprido: true,
    fios: [[[-0.14, -0.70], [-0.44, -0.80], [-0.66, -0.74]], [[0.14, -0.70], [0.44, -0.80], [0.66, -0.74]]], fiosC: [104, 124, 146, 168, 192, 214, 236, 256] },
  // arrepiado do novato, com os chifrinhos por cima
  chifrinhos: { ...calota({ y: 0.21, ate: 0.04, abre: 0.84, onda: 10, arco: 8, nuca: 0.56, dn: 0.10 }), espinhos: [[0, -1.0, 0.08, 0.10, -1.36, 0.26], ...[10, 72, 134, 226, 288].map((g, i) => [g, -0.84, 0.62, 0.78, -1.26 + 0.05 * (i % 2), 0.27]), ...[40, 100, 160, 200, 260, 320].map((g, i) => [g, -0.48, 0.92, 1.24, -0.76 + 0.06 * (i % 2), 0.26]), ...[92, 150, 210, 268].map((g) => [g, -0.06, 1.0, 1.20, -0.02, 0.2])], fios: [], fiosC: [120, 160, 200, 240] },
  curto: { ...calota({ y: 0.21, ate: 0.02, abre: 0.84, onda: 9, arco: 8, nuca: 0.60, dn: 0.06 }), fios: [[[-0.24, -0.86], [0.10, -0.92], [0.42, -0.84]], [[-0.44, -0.72], [0.08, -0.80], [0.56, -0.70]]], fiosC: [120, 160, 200, 240] },
  coquinho: { ...calota({ y: 0.18, ate: -0.2, abre: 0.88, onda: 5, nuca: 0.60 }), fios: [], fiosC: [130, 180, 230] },
  // o elenco do vídeo aprovado (o birote, o coque e o chapéu continuam desenhados no boneco.js, por cima desta calota)
  coque: { ...calota({ y: 0.115, ate: 0.36, abre: 0.88, arco: 9, nuca: 0.50, justo: true }), fios: [], fiosC: [116, 148, 180, 212, 244] },
  tigela: { ...calota({ y: 0.30, ate: 0.36, abre: 0.83, arco: 8, nuca: 0.72 }), fios: [[[-0.34, -0.84], [0.06, -0.92], [0.44, -0.82]], [[-0.52, -0.66], [0.08, -0.76], [0.60, -0.62]]], fiosC: [112, 146, 180, 214, 248] },
  mulher: { ...calota({ y: 0.165, ate: 0.40, abre: 0.84, arco: 40, nuca: 0.70, justo: true }), fios: [[[-0.16, -0.78], [-0.52, -0.74], [-0.80, -0.44]], [[0.16, -0.78], [0.52, -0.74], [0.80, -0.44]]], fiosC: [112, 146, 180, 214, 248] },
  avo: { ...calota({ y: 0.17, ate: 0.24, abre: 0.87, arco: 24, nuca: 0.66, justo: true }), fios: [[[-0.14, -0.78], [-0.50, -0.76], [-0.80, -0.52]], [[0.14, -0.78], [0.50, -0.76], [0.80, -0.52]]], fiosC: [112, 146, 180, 214, 248] },
  alto: { ...calota({ y: 0.20, ate: 0.42, abre: 0.85, onda: 12, arco: 12, nuca: 0.60, dn: 0.05 }), fios: [], fiosC: [120, 160, 200, 240] },
  lenco: { ...calota({ y: 0.28, ate: -0.10, abre: 0.93, arco: 10, nuca: 0.50, justo: true }), fios: [], fiosC: [] },
  chapeu: { ...calota({ y: 0.20, ate: 0.10, abre: 0.86, nuca: 0.60 }), fios: [], fiosC: [120, 160, 200, 240] },
  careca: { laco: [], perfil: elipse(0, 1), nada: true },
};
void G;
export const raioDe = (P) => (v) => { if (v <= P[0][1]) return 0; for (let i = 1; i < P.length; i++) if (P[i][1] >= v) { const a = P[i - 1], b = P[i]; return lerp(a[0], b[0], (v - a[1]) / (b[1] - a[1] || 1)); } return P[P.length - 1][0]; };
for (const k in PENTEADO) PENTEADO[k].raio = raioDe(PENTEADO[k].perfil);

// ---------- desenho ----------
/** gente deitada: o cabelo que passaria do chão se espalha rente a ele. m.chao = { cx, cy (centro da cabeça), a (quanto ela tombou), dy (altura do chão a partir do centro) } */
export const piso = (m, X, Y) => { const c = m.chao; if (!c) return [X, Y]; const s = Math.sin(c.a), k = Math.cos(c.a), d = (X - c.cx) * s + (Y - c.cy) * k - c.dy; return d > 0 ? [X - d * 0.95 * s, Y - d * 0.95 * k] : [X, Y]; };
export const T = (m) => ([x, v]) => piso(m, m.hx + x * m.a, m.hc + v * m.b), vol = (m, q = 1.3) => ({ cx: m.hx, cy: m.hc - 0.1 * m.b, a: m.a * q, b: m.b * q });
/** várias peças da mesma cor viram uma só: a tinta fica apenas por fora do conjunto */
export const uniao = (p, m, L, cor, w = 9, q = 1.45) => { for (const P of L) p.risco(P, w * 1.9); for (const P of L) p.peca(P, cor, 'esfera', vol(m, q)); };
/** ponta de cabelo no espaço: [graus, v da base, raio da base, raio da ponta, v da ponta, meia largura, graus que a ponta anda para o lado, curva do tufo] */
const espinho = (m, E, eta) => { const [g, v0, r0, r1, v1, w, dg = 0, cv] = E, l = g * PI / 180 + eta, z = Math.cos(l), b = [r0 * Math.sin(l), v0], t = [r1 * Math.sin(l + dg * PI / 180), v1], d = Math.hypot(t[0] - b[0], t[1] - b[1]) || 1, nx = -(t[1] - b[1]) / d, ny = (t[0] - b[0]) / d, me = [lerp(b[0], t[0], 0.55), lerp(b[1], t[1], 0.55)], P = [[b[0] + nx * w, b[1] + ny * w], [me[0] + nx * w * 0.52, me[1] + ny * w * 0.52], t, [me[0] - nx * w * 0.44, me[1] - ny * w * 0.44], [b[0] - nx * w, b[1] - ny * w]]; if (cv !== undefined) { const M = (k) => [me[0] + nx * w * (k + cv), me[1] + ny * w * (k + cv)]; return { z, P: [...curva([[b[0] + nx * w, b[1] + ny * w], M(0.62), t], 6), ...curva([t, M(-0.52), [b[0] - nx * w, b[1] - ny * w]], 6)].map(T(m)) }; } return { z, P: P.map(T(m)) }; };
export const geo = (m, st) => { const f = metade(st.laco, m.eta, false, st.raio), t = metade(st.laco, m.eta, true, st.raio), F = f.length ? [...f, ...porCima(st.perfil, 1, f[f.length - 1][1], f[0][1])] : [], A = t.length ? [...t, ...porCima(st.perfil, -1, t[t.length - 1][1], t[0][1])] : [], Es = (st.espinhos ?? []).map((e) => espinho(m, e, m.eta)); return { f, t, F: F.map(T(m)), A: A.map(T(m)), Es }; };
/** o rabo de cavalo: uma mecha presa na bola, que cai do lado */
const caudaCab = (p, m, C, st, frente) => { const { l, v } = st.cauda, la = l * PI / 180 + m.eta, z = Math.cos(la); if ((z >= 0.02) !== frente) return; const Q = curva([[0.92, v, 1], [1.24, v - 0.14, 0.97], [1.50, v + 0.26, 0.95], [1.56, v + 0.80, 0.94], [1.40, v + 1.36, 0.96]].map(([r, y, k]) => [r * Math.sin(l * PI / 180 * k + m.eta), y]), 7).map(T(m)), N = normais(Q), n = Q.length - 1, W = Q.map((_, i) => m.a * lerp(0.16, 0.25, sm(0, 0.4, i / n)) * (1 - sm(0.55, 1, i / n) * 0.94)), bd = (s) => Q.map(([x, y], i) => [x + N[i][0] * W[i] * s, y + N[i][1] * W[i] * s]), P = [...bd(1), ...bd(-1).reverse()];
  p.oclTraco(Q.slice(4), m.a * 0.34, 0.3, 0, 7); p.peca(P, m.c2, 'esfera', vol(m, 1.7)); p.det(P, () => { for (const s of [-0.3, 0.34]) p.stroke(Q.slice(3, n - 3).map(([x, y], i) => [x + N[i + 3][0] * W[i + 3] * s, y + N[i + 3][1] * W[i + 3] * s]), 4, m.fio); }); p.risco(P, 8.5); const [x, y] = Q[2]; p.esc = false; p.ell(x, y, 15 + 5 * Math.abs(z), 21, C.elastico ?? '#e2543c', 7, 0, 360, 34 * Math.sign(Math.sin(la) || 1)); p.esc = true; };
/** ponto (u, v) de um desenho feito de frente, levado pela volta da cabeça: q = ±1 se o desenho está espelhado. Sem m.eta, usa o deslocamento antigo */
export const naCabeca = (m, q = 1) => (u, v) => { if (m.eta === undefined) return [m.hx + (u + (Math.abs(u) < 0.98 ? (m.f ?? 0) * 0.066 * q : 0)) * m.a * q, m.hc + v * m.b]; const r = Math.max(ro(v), Math.abs(u)), l = cl(Math.asin(cl(u * q / r, -1, 1)) + m.eta, -1.5, 1.5); return [m.hx + r * Math.sin(l) * m.a, m.hc + v * m.b]; };
/** completa a borda de dentro do cabelo com o lado da cabeça que ficou virado para a câmera (atrás da têmpora): S = pontas [graus, v], da têmpora para a nuca */
export const ladoPerto = (m, q, IN, S) => { if (m.eta === undefined || Math.abs(m.eta) < 0.05) return IN; const s = m.eta > 0 ? -1 : 1, P = S.map(([g, v]) => [s * g * PI / 180 + m.eta, v]).filter(([l]) => Math.abs(l) < 1.5).map(([l, v]) => [m.hx + Math.max(1.02, ro(v)) * Math.sin(l) * m.a, m.hc + v * m.b]); if (!P.length) return IN; const u = P[P.length - 1]; P.push([m.hx + s * 1.03 * m.a, (u[1] + m.hc + 0.2 * m.b) / 2]); return s * q > 0 ? [...P.reverse(), ...IN] : [...IN, ...P]; };
export const temVolta = (cab) => !!PENTEADO[cab];
/** penteado, elmo ou chapéu novo: { perfil, laco, …, tras?, frente? }; com `tras` e `frente` ele se desenha sozinho (chapeus.js) */
export const registra = (nome, st) => { if (st.perfil) st.raio = raioDe(st.perfil); PENTEADO[nome] = st; };
/** o que fica atrás da cabeça */
export const cabeloTras = (p, m, C) => { const st = PENTEADO[C.cab]; if (st.nada) return; if (st.tras) return st.tras(p, m, C, st); const { A, Es } = geo(m, st), cor = mul(m.c2, st.escuro ?? [0.8, 0.78, 0.86]); if (st.cauda) caudaCab(p, m, C, st, false); if (st.mechas && !m.jaMechas) MECHAS.fn?.(p, m, C, st, false); const L = [...Es.filter((e) => e.z < 0).map((e) => e.P), ...(A.length > 3 ? [A] : [])]; uniao(p, m, L, cor, 9, st.comprido ? 2.2 : 1.45);
  if (A.length > 3) p.det(A, () => riscosC(p, m, st, true)); };
// fios de cabelo que descem do alto até a ponta, em cada lado da cabeça (graus)
const riscosC = (p, m, st, tras) => { for (const g of st.fiosC ?? []) { const l = g * PI / 180 + m.eta, z = Math.cos(l); if (tras ? z > -0.12 : z < 0.12) continue; const vf = st.laco.reduce((a, q) => { const d = Math.abs(enrola(q[0] - g * PI / 180)); return d < a[0] ? [d, q[1]] : a; }, [9, 0.5])[1] - 0.18, P = []; for (let i = 0; i <= 8; i++) { const v = lerp(-0.92, vf, i / 8); P.push([(v < 0 ? Math.max(st.raio(v), ro(v)) : Math.max(1.05, st.raio(Math.min(v, 0.6)))) * 0.97 * Math.sin(l), v]); } p.stroke(P.map(T(m)), 4.6, m.fio); } };
/** o que passa por cima da cabeça: franja, lados e, de costas, a nuca */
export const cabeloFrente = (p, m, C) => { const st = PENTEADO[C.cab]; if (st.nada) return; if (st.frente) return st.frente(p, m, C, st); const { f, F, Es } = geo(m, st), t = T(m); if (F.length < 4) return; const janela = f.filter((q) => { const l = Math.abs(enrola(q[2] - m.eta)); return l < 1.2 && Math.abs(q[2]) < 1.5; }).map(t); if (janela.length > 2) p.det(m.hp, () => p.oclTraco(janela, 15, 0.32, 0, 8));
  if (st.comprido || Math.abs(m.eta) > 0.7) { const baixo = f.filter((q) => Math.abs(enrola(q[2] - m.eta)) > 1.25).map(t); if (baixo.length > 2) p.oclTraco(baixo, 24, 0.4, 0, 9); }
  uniao(p, m, [...Es.filter((e) => e.z >= 0).map((e) => e.P), F], m.c2, 9, st.comprido ? 2.2 : 1.45);
  p.det(F, () => { riscosC(p, m, st, false); for (const L of st.fios ?? []) { const Q = curva(L, 6).map(([u, v]) => naBola(m.eta, u, v)).filter((q) => q[2] > 0.1); if (Q.length > 3) p.stroke(Q.map(t), 4.8, m.fio); }
    if (C.mecha && st.mechaP) { const Q = st.mechaP.flatMap((L) => curva(L, 5)).map(([u, v]) => naBola(m.eta, u, v)); if (Q.every((q) => q[2] > 0.05)) p.poly(Q.map(t), C.mecha, 6); } });
  if (C.ponto2) p.det(F, () => { for (let i = 0; i < 30; i++) { const [x, v, z] = naBola(m.eta + i * 2.399, 0, -0.90 + 1.3 * (i + 0.5) / 30); if (z > 0.12) p.ell(m.hx + x * m.a, m.hc + v * m.b, 6 * Math.max(0.5, z), 6, C.ponto2, 0); } });
  if (janela.length > 2) p.stroke(janela, 9);
  if (st.cauda) caudaCab(p, m, C, st, true); if (st.mechas) MECHAS.fn?.(p, m, C, st, true); };
/** quem desenha mechas soltas e tranças (penteados.js registra aqui) */
export const MECHAS = { fn: null };
