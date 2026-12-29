// Penteados novos que dão a volta com a cabeça (29/12/2026). Mesmo sistema do volta.js: um laço em volta da cabeça + mechas soltas presas num ponto dela.
//   ventania  curto repicado com a franja jogada para um lado (o atirador)
//   rabao     rabo de cavalo alto e cheio, com franja, mechas no rosto e laço
//   cachos    comprido e ondulado, com a franja aberta no meio e uma flor
//   trancas   duas tranças baixas com laços, franja cheia
// Mecha solta: { P: [[graus, v, raio], …], w: [meia largura em cada ponto], tranca: quantos gomos, laco: em que fração do comprimento, ponta: true }
import { mul, mix } from './toonbase.js';
import { linha, suave, normais } from './boneco.js'; // import em círculo: usar só dentro das funções
import { registra, laco, curva, elipse, vol, piso, naBola, MECHAS } from './volta.js';
const PI = Math.PI, rad = (a) => a * PI / 180, cl = (x, a = 0, b = 1) => Math.max(a, Math.min(b, x)), lerp = (a, b, t) => a + (b - a) * t, sm = (a, b, x) => { const t = cl((x - a) / (b - a)); return t * t * (3 - 2 * t); };
const interp = (L, t) => { const x = cl(t) * (L.length - 1), i = Math.min(L.length - 2, Math.floor(x)); return lerp(L[i], L[i + 1], x - i); };

/** laço de cabelo no ponto (x, y): duas alças e o nó; k = largura (achata quando vira de lado) */
export const lacoCabelo = (p, x, y, s, cor, k = 1, r = 0) => { const g = p.g; g.save(); g.translate(x, y); g.rotate(rad(r)); g.scale(k, 1); p.esc = false;
  for (const q of [-1, 1]) { const R = suave([[q * 3, 5], [q * 13, 22], [q * 20, 44], [q * 8, 40], [q * 1, 14]].map(([a, b]) => [a * s, b * s]), 5); p.poly(R, mul(cor, [0.84, 0.82, 0.88]), 6 * Math.min(1, s)); }
  for (const q of [-1, 1]) { const A = suave([[q * 3, -5], [q * 18, -21], [q * 38, -23], [q * 45, -3], [q * 37, 15], [q * 17, 12], [q * 3, 5]].map(([a, b]) => [a * s, b * s]), 6); p.peca(A, cor, 'esfera'); p.risco(A, 7 * Math.min(1, s)); p.stroke(linha([[q * 9 * s, -2 * s], [q * 21 * s, -8 * s], [q * 32 * s, -7 * s]]), 3.8, mul(cor, [0.66, 0.62, 0.7])); }
  p.ell(0, 0, 10 * s, 11.5 * s, mix(cor, '#ffffff', 0.12), 6 * Math.min(1, s)); g.restore(); };

/** pontos e meias larguras de uma mecha solta, já na tela, e a profundidade média (z > 0 = do lado da câmera) */
const mechaPts = (m, M) => { const C3 = curva(M.P, 7), n = C3.length - 1, Q = C3.map(([g, v, r]) => { const l = rad(g) + m.eta; return piso(m, m.hx + r * Math.sin(l) * m.a, m.hc + v * m.b); }), W = C3.map((_, i) => m.a * interp(M.w, i / n)), z = Math.cos(rad(M.z ?? M.P[Math.min(2, M.P.length - 1)][0]) + m.eta); return { Q, W, z, n }; };
const mechaSolta = (p, m, C, M, frente) => { const { Q, W, z, n } = mechaPts(m, M); if ((z >= 0) !== frente || z < (M.some ?? -2)) return; const N = normais(Q), cor = frente ? m.c2 : mul(m.c2, [0.86, 0.84, 0.9]);
  if (M.tranca) { const k = M.tranca, G = []; for (let i = 0; i < k; i++) { const t = (i + 0.5) / k, j = Math.round(t * n * (M.fim ?? 0.86)), [x, y] = Q[j], [, , tx, ty] = N[j]; G.push({ x, y, w: W[j], a: Math.atan2(ty, tx), L: (n * (M.fim ?? 0.86) / k) }); } const pas = Math.hypot(Q[n][0] - Q[0][0], Q[n][1] - Q[0][1]) * (M.fim ?? 0.86) / k;
    // ponta solta, depois do laço
    { const j0 = Math.round(n * (M.fim ?? 0.86)), P2 = Q.slice(j0 - 1), W2 = P2.map((_, i) => lerp(W[j0] * 0.55, W[j0] * 1.05, sm(0, 0.5, i / (P2.length - 1))) * (1 - 0.92 * sm(0.55, 1, i / (P2.length - 1)))), N2 = normais(P2), PO = [...P2.map(([x, y], i) => [x + N2[i][0] * W2[i], y + N2[i][1] * W2[i]]), ...P2.map(([x, y], i) => [x - N2[i][0] * W2[i], y - N2[i][1] * W2[i]]).reverse()]; p.oclTraco(P2, W[j0], 0.3, 0, 7); p.peca(PO, cor, 'esfera', vol(m, 2)); p.risco(PO, 7.5); }
    p.oclTraco(Q.slice(2, -2), W[2] * 2.2, 0.32, 0, 9);
    for (let i = k - 1; i >= 0; i--) { const { x, y, w, a } = G[i], s = i % 2 ? 1 : -1, c = Math.cos(a), q = Math.sin(a), E = suave([[-0.62, -0.30 * s], [-0.20, 0.86 * s], [0.44, 0.98 * s], [0.78, 0.30 * s], [0.60, -0.62 * s], [0.06, -0.98 * s], [-0.50, -0.86 * s]].map(([u, v]) => { const U = u * pas * 1.02, V = v * w; return [x + c * U - q * V, y + q * U + c * V]; }), 5); p.peca(E, cor, 'esfera'); p.risco(E, 7); p.stroke(linha([[-0.30, 0.44 * s], [0.14, 0.34 * s], [0.46, -0.10 * s]].map(([u, v]) => { const U = u * pas, V = v * w; return [x + c * U - q * V, y + q * U + c * V]; })), 3.6, m.fio); }
    if (M.laco) { const j = Math.round(n * (M.fim ?? 0.86)), [x, y] = Q[j]; lacoCabelo(p, x, y, 0.62, C.elastico ?? '#fff1d6', Math.max(0.6, Math.abs(z)), 0); p.esc = true; } return; }
  const bd = (s) => Q.map(([x, y], i) => [x + N[i][0] * W[i] * s, y + N[i][1] * W[i] * s]), P = [...bd(1), ...bd(-1).reverse()];
  p.oclTraco(Q.slice(4), m.a * 0.34, 0.3, 0, 8); p.peca(P, cor, 'esfera', vol(m, 1.8)); p.det(P, () => { for (const s of [-0.42, 0.02, 0.44]) p.stroke(Q.slice(3, n - 3).map(([x, y], i) => [x + N[i + 3][0] * W[i + 3] * s, y + N[i + 3][1] * W[i + 3] * s]), 4.4, m.fio); }); p.risco(P, 8.5);
  if (M.laco) { const j = Math.round(M.laco * n), [x, y] = Q[j], [, , tx, ty] = N[j]; lacoCabelo(p, x, y, 0.98, C.elastico ?? '#fff1d6', Math.max(0.5, Math.abs(z)), Math.atan2(tx, -ty) * 180 / PI); p.esc = true; } };

/** monta tras/frente a partir do laço + mechas: usa o desenho padrão do volta.js e acrescenta as mechas e os enfeites */
const comMechas = (st, { mechas = [] } = {}) => ({ ...st, mechas });
export const desenhaMechas = (p, m, C, st, frente) => { for (const M of st.mechas ?? []) mechaSolta(p, m, C, M, frente); };
MECHAS.fn = desenhaMechas;

// ---------- o atirador: repicado, franja jogada para um lado, nuca em pontas ----------
registra('ventania', { perfil: curva([[0, -1.25], [0.42, -1.23], [0.79, -1.07], [1.05, -0.76], [1.13, -0.36], [1.09, 0.06]], 5), mechaP: [[[-0.20, -0.94], [0.02, -0.58], [0.24, -0.31], [0.52, -0.12]], [[0.52, -0.12], [0.41, -0.36], [0.16, -0.68], [-0.20, -0.94]]], laco: laco(
  [[[-0.97, 0.20], [-0.90, -0.14], [-0.80, -0.42]], [[-0.80, -0.42], [-0.72, -0.28], [-0.68, -0.08]], [[-0.68, -0.08], [-0.54, -0.40], [-0.40, -0.74]],
    [[-0.40, -0.74], [-0.24, -0.46], [0.02, -0.24]], [[0.02, -0.24], [0.06, -0.36], [0.05, -0.50]], [[0.05, -0.50], [0.24, -0.30], [0.52, -0.12]], [[0.52, -0.12], [0.52, -0.26], [0.46, -0.42]], [[0.46, -0.42], [0.66, -0.22], [0.90, 0.10]], [[0.90, 0.10], [0.95, 0.16], [0.99, 0.26]]],
  [[[70, 0.26, 1.06], [80, 0.10, 1.09]], [[80, 0.10, 1.09], [92, 0.42, 1.17]], [[92, 0.42, 1.17], [104, 0.26, 1.09]], [[104, 0.26, 1.09], [119, 0.62, 1.17]], [[119, 0.62, 1.17], [132, 0.44, 1.08]], [[132, 0.44, 1.08], [149, 0.80, 1.13]], [[149, 0.80, 1.13], [165, 0.58, 1.05]], [[165, 0.58, 1.05], [180, 0.88, 1.07]]]), escuro: [0.76, 0.74, 0.82],
  espinhos: [[8, -0.96, 0.26, 0.76, -1.46, 0.40, 58, 0.16], [66, -0.84, 0.52, 1.24, -1.22, 0.42, 26, 0.18], [90, -0.48, 0.90, 1.50, -0.60, 0.37, 16, 0.2], [98, -0.08, 1.00, 1.42, 0.02, 0.29, 12, 0.2], [152, -0.94, 0.30, 0.90, -1.52, 0.44, 12, 0.16], [172, -0.58, 0.86, 1.52, -0.92, 0.42, 14, 0.18], [160, -0.12, 1.00, 1.52, -0.22, 0.36, 10, 0.18], [214, -0.80, 0.62, 1.30, -1.12, 0.40, -26, -0.18], [248, -0.36, 0.94, 1.46, -0.50, 0.36, -30, -0.18], [228, 0.02, 1.00, 1.46, -0.06, 0.33, -16, -0.18]],
  fios: [[[-0.36, -0.88], [-0.10, -0.66], [0.18, -0.42]], [[-0.28, -1.0], [0.16, -0.78], [0.52, -0.46]], [[-0.10, -1.08], [0.44, -0.88], [0.80, -0.40]], [[-0.46, -0.84], [-0.68, -0.62], [-0.82, -0.30]]], fiosC: [120, 150, 182, 214, 246] });

// ---------- rabo de cavalo alto e cheio ----------
const franjaMoca = [[[-0.97, 0.66], [-0.91, 0.24], [-0.86, -0.12], [-0.76, -0.40]], [[-0.76, -0.40], [-0.68, -0.28], [-0.60, -0.17]], [[-0.60, -0.17], [-0.48, -0.34], [-0.38, -0.52]], [[-0.38, -0.52], [-0.26, -0.36], [-0.14, -0.27]], [[-0.14, -0.27], [0.0, -0.44], [0.10, -0.60]], [[0.10, -0.60], [0.22, -0.40], [0.36, -0.25]], [[0.36, -0.25], [0.48, -0.40], [0.56, -0.54]], [[0.56, -0.54], [0.66, -0.34], [0.76, -0.16]], [[0.76, -0.16], [0.80, -0.26], [0.83, -0.34]], [[0.83, -0.34], [0.89, -0.02], [0.92, 0.30], [0.97, 0.66]]];
registra('rabao', { ...comMechas({ perfil: elipse(0.065, 0.97), laco: laco(franjaMoca, [[[67, 0.66, 1.05], [71, 0.44, 1.08], [76, 0.10, 1.07]], [[76, 0.10, 1.07], [90, 0.30, 1.06], [112, 0.50, 1.05], [144, 0.62, 1.04], [180, 0.66, 1.04]]]), escuro: [0.78, 0.76, 0.86],
  fios: [[[0.10, -0.92], [-0.22, -0.78], [-0.50, -0.50]], [[0.16, -0.92], [0.34, -0.72], [0.52, -0.44]], [[0.26, -0.94], [0.62, -0.74], [0.86, -0.34]], [[-0.02, -0.98], [-0.50, -0.80], [-0.88, -0.28]]], fiosC: [104, 140, 176, 212, 250] },
  { mechas: [{ P: [[148, -0.84, 0.62], [142, -1.24, 0.98], [136, -1.18, 1.48], [133, -0.66, 1.84], [132, 0.10, 1.92], [136, 0.82, 1.72], [146, 1.44, 1.66]], w: [0.13, 0.24, 0.33, 0.36, 0.34, 0.25, 0.02], z: 140, laco: 0.10 }] }) });

// ---------- comprido e ondulado, franja aberta no meio ----------
registra('cachos', { perfil: curva([[0, -1.21], [0.38, -1.18], [0.72, -1.05], [1.00, -0.76], [1.13, -0.34], [1.15, 0.14], [1.27, 0.66], [1.24, 1.0], [1.34, 1.4]], 5), laco: laco(
  [[[-0.97, 0.60], [-0.90, 0.20], [-0.81, -0.04]], [[-0.81, -0.04], [-0.58, -0.28], [-0.30, -0.56], [-0.13, -0.84]], [[-0.13, -0.84], [0.10, -0.52], [0.44, -0.26], [0.80, -0.06]], [[0.80, -0.06], [0.90, 0.20], [0.97, 0.60]]],
  [[[66, 0.60, 1.07], [72, 0.84, 1.14], [79, 1.10, 1.30]], [[79, 1.10, 1.30], [84, 1.30, 1.22], [91, 1.60, 1.44]], [[91, 1.60, 1.44], [99, 1.58, 1.26], [107, 1.50, 1.18]], [[107, 1.50, 1.18], [117, 1.78, 1.26], [128, 1.96, 1.40]], [[128, 1.96, 1.40], [137, 1.86, 1.20], [146, 1.74, 1.14]], [[146, 1.74, 1.14], [155, 2.00, 1.18], [164, 2.10, 1.24]], [[164, 2.10, 1.24], [172, 1.94, 1.14], [180, 1.90, 1.12]]]), escuro: [0.80, 0.78, 0.84], comprido: true,
  extra: (p, m, C) => { if (!C.florCab) return; const [x, v, z] = naBola(m.eta, -0.80, -0.46); if (z < -0.1) return; p.esc = false; p.g.save(); p.g.translate(m.hx + x * m.a * 1.10, m.hc + v * m.b); p.g.scale(Math.max(0.4, Math.min(1, z + 0.35)), 1); for (let i = 0; i < 5; i++) { const t = i / 5 * 2 * PI - PI / 2; p.ell(Math.cos(t) * 17, Math.sin(t) * 17, 14, 14, C.florCab, 7); } for (let i = 0; i < 5; i++) { const t = i / 5 * 2 * PI - PI / 2; p.ell(Math.cos(t) * 16, Math.sin(t) * 16, 12.5, 12.5, C.florCab, 0); } p.ell(0, 0, 9, 9, '#ffb03a', 4); p.g.restore(); },  // flor presa do lado (florCab: cor)
  fios: [[[-0.18, -0.92], [-0.52, -0.62], [-0.86, -0.12]], [[-0.10, -1.02], [-0.62, -0.82], [-0.98, -0.26]], [[-0.04, -0.94], [0.36, -0.62], [0.82, -0.18]], [[0.04, -1.02], [0.58, -0.82], [0.97, -0.26]]], fiosC: [100, 126, 152, 180, 208, 234, 260] });

// ---------- duas tranças baixas ----------
registra('trancas', { ...comMechas({ perfil: elipse(0.075, 0.97), laco: laco(
  [[[-0.93, 0.36], [-0.88, -0.02], [-0.82, -0.26]], [[-0.82, -0.26], [-0.66, -0.20], [-0.52, -0.30]], [[-0.52, -0.30], [-0.36, -0.22], [-0.20, -0.30], [-0.04, -0.46]], [[-0.04, -0.46], [0.14, -0.28], [0.32, -0.22], [0.50, -0.30]], [[0.50, -0.30], [0.66, -0.20], [0.82, -0.26]], [[0.82, -0.26], [0.88, -0.02], [0.93, 0.36]]],
  [[[62, 0.36, 1.05], [80, 0.46, 1.09], [100, 0.60, 1.10]], [[100, 0.60, 1.10], [128, 0.62, 1.07], [156, 0.64, 1.05], [180, 0.66, 1.04]]]), escuro: [0.80, 0.78, 0.86],
  fios: [[[-0.04, -0.98], [-0.26, -0.74], [-0.36, -0.42]], [[0.02, -0.98], [0.22, -0.74], [0.32, -0.42]], [[-0.14, -1.0], [-0.62, -0.78], [-0.90, -0.24]], [[0.12, -1.0], [0.62, -0.78], [0.90, -0.24]]], fiosC: [104, 130, 156, 204, 230, 256] },
  { mechas: [1, -1].map((s) => ({ P: [[s * 104, 0.42, 1.0], [s * 106, 0.80, 1.16], [s * 108, 1.20, 1.16], [s * 110, 1.62, 1.10], [s * 112, 2.02, 1.08]], w: [0.19, 0.185, 0.17, 0.155, 0.14], tranca: 6, fim: 0.84, laco: true, z: s * 108 })) }) });
