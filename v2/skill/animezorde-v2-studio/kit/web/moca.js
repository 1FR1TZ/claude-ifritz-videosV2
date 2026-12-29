// O corpo de moça (29/12/2026, pedido: "deixar o modelo das meninas mais femininos").
// corpo: 'moca' em boneco.js = ombro estreito, cintura marcada, braços e pernas finos e pernas juntas. Aqui ficam as peças que só ela usa:
//   cilios: true   dois cílios no canto de fora de cada olho e sobrancelha mais fina
//   saia: true     saia rodada, com pregas que dão a volta junto com o corpo (barraS = cor da barra; saiaW = abertura)
//   laco: true     laço na faixa da cintura, no lugar do nó
// Continua o boneco do canal: cabeça branca redonda, olho oval preto, mão em luva. Nada de decote nem de roupa curta sem calça por baixo.
import { mix, INK, taper } from './toonbase.js';
import { linha, suave, normais } from './boneco.js'; // import em círculo: usar só dentro das funções
const PI = Math.PI, lerp = (a, b, t) => a + (b - a) * t;

/** cílios no canto de fora do olho; acompanham cada tipo de olho do rosto */
const CIL = {
  dot: [[2.7, -5.4, 8.4, -9.4, 3.1], [4.1, -2.4, 9.8, -4.4, 2.9]], small: [[2.1, -4.3, 7.2, -7.8, 2.9], [3.3, -1.8, 8.4, -3.6, 2.7]],
  lid: [[7.0, -3.2, 12.0, -7.0, 3.2], [7.8, -2.4, 13.0, -3.6, 2.8]], slit: [[7.0, 1.2, 12.2, -2.4, 3.2]], dash: [[7.2, 1.2, 12.4, -1.8, 3.2]],
  happy: [[6.0, -1.0, 10.8, -4.8, 3.1], [7.4, 0.8, 12.6, -0.9, 2.8]], calmo: [[5.4, 0.2, 9.0, 4.0, 3.0], [7.5, -1.7, 12.2, 0.8, 2.8]],
  pidao: [[5.2, -7.6, 10.8, -11.8, 3.2], [7.5, -3.6, 13.2, -5.6, 3.0]], shock: [[8.4, -8.0, 13.2, -12.8, 3.0], [10.9, -3.4, 16.4, -5.8, 2.8]], shockHalf: [[8.4, -8.0, 13.2, -12.8, 3.0], [10.9, -3.4, 16.4, -5.8, 2.8]],
};
export const cilios = (p, tipo, x, y, u, lado, look = 0) => { const L = CIL[tipo]; if (!L) return; const lx = tipo === 'dot' || tipo === 'small' || tipo === 'pidao' ? x + look * 3.2 * u : x; for (const [a, b, c, d, w] of L) taper(p, [lx + lado * a * u, y + b * u], [lx + lado * c * u, y + d * u], w * u, 1.0 * u, INK); };

/** contorno do tronco: meias larguras de cima para baixo. solta = 1 no moletom e na camiseta (cintura menos marcada) */
export const troncoMoca = (sw, shY, hipY, solta = 0) => { const k = (a, b) => lerp(a, b, solta); return [[sw * 0.46, shY - 5], [sw * 0.80, shY + 11], [sw * 0.93, shY + 44], [sw * k(0.90, 0.95), shY + 84], [sw * k(0.75, 0.90), hipY - 82], [sw * k(0.75, 0.90), hipY - 58], [sw * k(0.97, 1.0), hipY - 16], [sw * 0.82, hipY + 11], [sw * 0.32, hipY + 20]]; };

/** saia rodada: nasce na cintura (y0) e abre em ondas até a barra (y1). gi = giro do corpo em radianos: as pregas andam com ele */
export const saiaRodada = (p, C, { CX, sw, hw, y0, y1, bal = 0, gi = 0, esc, roda = 0 }) => { const n = 9, w0 = sw * 0.79, w1 = hw * (C.saiaW ?? 1.0) * (1 + 0.10 * roda), H = y1 - y0, onda = (t) => Math.cos(n * (t - gi)), cor = C.saiaC ?? C.roupa, B = [];
  for (let i = 0; i <= 44; i++) { const t = lerp(PI / 2, -PI / 2, i / 44), c = Math.cos(t); B.push([CX + bal * 0.6 + w1 * (1 + 0.030 * onda(t)) * Math.sin(t), y1 - 9 * roda + 14 * c + 4.5 * onda(t) * (0.35 + 0.65 * c)]); }
  const lat = (s, F) => linha([[CX + s * w0, y0], [CX + s * lerp(w0, w1, 0.40) + bal * 0.08, y0 + H * 0.26], [CX + s * lerp(w0, w1, 0.79) + bal * 0.3, y0 + H * 0.64], F]), SA = [...lat(1, B[0]), ...B.slice(1, -1), ...lat(-1, B[B.length - 1]).reverse()];
  p.oclTraco(B, 26, 0.42, 0, 13); p.pecaV(SA, cor); p.det(SA, () => { for (let k = 0; k < n; k++) { const t = gi + (k + 0.5) * 2 * PI / n, c = Math.cos(t); if (c < 0.12) continue; const x0 = CX + w0 * Math.sin(t), x1 = CX + bal * 0.6 + w1 * 0.97 * Math.sin(t), yb = y1 + 14 * c - 4, P = [[lerp(x0, x1, 0.34), lerp(y0, yb, 0.34)], [lerp(x0, x1, 0.7), lerp(y0, yb, 0.7)], [x1, yb]]; p.stroke(linha(P), 4.8 * Math.max(0.5, c), esc(cor, 0.64)); }
    if (C.barraS) { const Q = B.map(([x, y]) => [x, y - 10]); p.band(Q, C.barraS, 12, 4); } });
  p.contorno(SA, 9.5); p.stroke(linha([[CX - w0, y0 + 1], [CX, y0 + 6], [CX + w0, y0 + 1]]), 6); };

/** laço na faixa: duas alças e duas pontas; x, y = centro do laço */
export const lacoFaixa = (p, C, { x, y, bal = 0, esc, cor }) => { const c = cor ?? C.faixa, q = C.lacoK ?? 1;
  for (const [s, k] of [[-1, 0.88], [1, 1]]) { const P = linha([[x + s * 5, y + 5], [x + s * 17 * q + bal * 0.3, y + 36 * q * k], [x + s * 24 * q + bal * 0.9, y + 78 * q * k]]), N = normais(P), W = P.map((_, i) => lerp(6, 14 * q, i / (P.length - 1))), a = P.map(([u, v], i) => [u + N[i][0] * W[i], v + N[i][1] * W[i]]), b = P.map(([u, v], i) => [u - N[i][0] * W[i], v - N[i][1] * W[i]]), m = P[P.length - 1], T = N[N.length - 1], PO = [...a, [m[0] - T[2] * 11, m[1] - T[3] * 11], ...b.reverse()]; p.oclTraco(P, 22, 0.34, 0, 6); p.peca(PO, s < 0 ? esc(c, 0.84) : esc(c, 0.92)); p.risco(PO, 6.5); }
  for (const s of [-1, 1]) { const A = suave([[x + s * 4, y - 6], [x + s * 19 * q, y - 23 * q], [x + s * 40 * q, y - 24 * q], [x + s * 47 * q, y - 3 * q], [x + s * 38 * q, y + 17 * q], [x + s * 18 * q, y + 13 * q], [x + s * 4, y + 6]], 6); p.oclTraco(A, 12, 0.3, 0, 7); p.peca(A, c, 'esfera'); p.det(A, () => { p.stroke(linha([[x + s * 9, y - 3], [x + s * 22 * q, y - 9 * q], [x + s * 33 * q, y - 8 * q]]), 4, esc(c, 0.62)); p.stroke(linha([[x + s * 10, y + 4], [x + s * 22 * q, y + 4 * q], [x + s * 31 * q, y + 7 * q]]), 3.6, esc(c, 0.70)); }); p.risco(A, 7); }
  const NO = suave([[x - 10, y - 11], [x + 10, y - 11], [x + 12, y], [x + 10, y + 12], [x - 10, y + 12], [x - 12, y]], 5); p.peca(NO, mix(c, '#ffffff', 0.12), 'esfera'); p.risco(NO, 6.5); };
