// O lutador de quimono verde: cabelo bagunçado e baixo com franja por cima da faixa, sol bordado no peito e munhequeira.
// Peças do boneco modular (boneco.js), desenhadas com as duas canetas: cor e relevo.
import { INK, mul, mix } from './toonbase.js';
import { linha, trecho, normais, l2, lerp } from './boneco.js';
import { naCabeca, ladoPerto, registra } from './volta.js';
const esc = (c, q = 0.72) => mul(c, [q, q * 0.95, q * 1.08]);
/** lado para onde as mechas vão: para trás de quem está de perfil; de frente, para a direita da tela, como na imagem de referência */
const lado = ({ f, costas }) => (costas || f > 0.3 ? -1 : 1);
/** ponto na cabeça: u e v em raios (0, 0 = centro); k = quanto acompanha o giro do rosto. O que passa do alto da cabeça é um pouco abaixado */
const ponto = (m) => { const { hx, hc, a, b, rot } = m, q = lado(m); return (u, v, k = 0) => [hx + u * a * q + rot * k, hc + (v < -1 ? -1 + (v + 1) * 0.86 : v) * b]; };
/** contorno feito de trechos curvos, com ponta viva entre um trecho e outro */
const mechas = (U, L, k) => { const out = []; for (const t of L) { const c = linha(t.map(([u, v]) => U(u, v, k)), 5); out.push(...(out.length ? c.slice(1) : c)); } return out; };
const FIO = (c) => mix(c, '#8f97dc', 0.5);
// ---- traçado do cabelo (imagem do dono do canal, 23/12/2026): vale, ponta, vale…, da têmpora esquerda à direita ----
const FORA = [[[-1.0, 0.12], [-1.05, -0.02], [-1.1, -0.15]], [[-1.1, -0.15], [-1.18, -0.08], [-1.25, 0.02]], [[-1.25, 0.02], [-1.27, -0.2], [-1.18, -0.43]], [[-1.18, -0.43], [-1.28, -0.42], [-1.39, -0.42]], [[-1.39, -0.42], [-1.21, -0.58], [-1.08, -0.85], [-0.9, -1.04]], [[-0.9, -1.04], [-1.0, -1.05], [-1.11, -1.03]], [[-1.11, -1.03], [-0.97, -1.17], [-0.8, -1.21], [-0.645, -1.15]], [[-0.645, -1.15], [-0.665, -1.32], [-0.58, -1.5], [-0.4, -1.66]], [[-0.4, -1.66], [-0.49, -1.45], [-0.5, -1.25]], [[-0.5, -1.25], [-0.36, -1.43], [-0.14, -1.56], [0.12, -1.62], [0.38, -1.74]], [[0.38, -1.74], [0.31, -1.6], [0.2, -1.49]], [[0.2, -1.49], [0.42, -1.51], [0.75, -1.47], [0.98, -1.52], [1.15, -1.6]], [[1.15, -1.6], [1.08, -1.36], [0.93, -1.19]], [[0.93, -1.19], [1.15, -1.12], [1.36, -0.93], [1.5, -0.6]], [[1.5, -0.6], [1.34, -0.67], [1.17, -0.66]], [[1.17, -0.66], [1.27, -0.42], [1.33, -0.2], [1.33, 0.06]], [[1.33, 0.06], [1.23, -0.13], [1.11, -0.24]], [[1.11, -0.24], [1.17, -0.05], [1.17, 0.12], [1.11, 0.3]], [[1.11, 0.3], [1.05, 0.14], [1.0, 0.06]]];
/** a parte de baixo da nuca, que aparece dos dois lados do rosto, e o nó da faixa por trás do cabelo */
export const nucaSolta = (p, m, no) => { const U = ponto(m), P = [...mechas(U, [[[1.0, -0.2], [1.05, 0.2], [1.04, 0.42]], [[1.04, 0.42], [1.08, 0.66], [1.2, 0.8]], [[1.2, 0.8], [1.04, 0.79], [0.96, 0.74]], [[0.96, 0.74], [0.95, 0.9], [0.84, 1.04]], [[0.84, 1.04], [0.78, 0.94], [0.7, 0.8]], [[0.7, 0.8], [0, 0.7], [-0.72, 0.8]], [[-0.72, 0.8], [-0.82, 0.98], [-0.95, 1.06]], [[-0.95, 1.06], [-1.0, 0.92], [-0.98, 0.74]], [[-0.98, 0.74], [-1.08, 0.74], [-1.2, 0.7]], [[-1.2, 0.7], [-1.08, 0.5], [-1.04, 0.2], [-1.0, -0.2]]], -0.6)];
  if (no) { const [x, y] = [m.hx + no.s * m.a * 1.1 - m.rot * 0.5, m.hc + 0.1 * m.b]; p.esc = false; for (const [dx, dy, g] of [[13, -15, -34], [16, 11, 30]]) p.ell(x + no.s * dx, y + dy, 19, 10, no.cor, 6.5, 0, 360, no.s * g); }
  p.esc = true; p.peca(P, esc(m.c2, 0.78), 'esfera'); p.risco(P, 8.5); };
const VOL = ({ hx, hc, a, b }) => ({ cx: hx, cy: hc - 0.32 * b, a: a * 1.42, b: b * 1.34 });
/** a massa do cabelo: mechas grandes jogadas para um lado */
export const cabeloSolto = (p, m) => { const { hp, c2, costas, f, rot } = m, U = ponto(m), k = -0.5, fora = mechas(U, FORA, k), fio = FIO(c2), som = esc(c2, 0.62);
  if (costas) { const CA = [...fora, ...mechas(U, [[[1.0, 0.06], [1.08, 0.36], [1.12, 0.72]], [[1.12, 0.72], [0.98, 0.72], [0.84, 0.66]], [[0.84, 0.66], [0.8, 0.9], [0.66, 1.12]], [[0.66, 1.12], [0.52, 1.0], [0.4, 0.86]], [[0.4, 0.86], [0.3, 1.04], [0.12, 1.2]], [[0.12, 1.2], [0.0, 1.06], [-0.1, 0.9]], [[-0.1, 0.9], [-0.24, 1.06], [-0.42, 1.16]], [[-0.42, 1.16], [-0.52, 0.98], [-0.58, 0.8]], [[-0.58, 0.8], [-0.74, 0.88], [-0.94, 0.9]], [[-0.94, 0.9], [-0.96, 0.6], [-1.0, 0.12]]], 0).slice(1)]; p.peca(CA, c2, 'esfera', { ...VOL(m), cy: m.hc - 0.2 * m.b, b: m.b * 1.45 }); p.det(CA, () => { for (const L of [[[-0.62, -0.8], [-0.7, -0.4], [-0.66, 0.1]], [[-0.28, -1.0], [-0.34, -0.4], [-0.28, 0.36]], [[0.06, -1.1], [0.04, -0.4], [0.06, 0.5]], [[0.42, -1.05], [0.44, -0.4], [0.36, 0.36]], [[0.78, -0.9], [0.86, -0.4], [0.76, 0.1]]]) p.stroke(linha(L.map(([u, v]) => U(u, v))), 4.4, fio); }); p.risco(CA, 9); return; }
  const G = naCabeca(m, lado(m)), IN0 = linha([[0.99, 0.06], [0.93, 0.0], [0.86, 0.13], [0.82, -0.14], [0.75, -0.44], [0.42, -0.6], [0, -0.63], [-0.42, -0.6], [-0.72, -0.44], [-0.69, -0.2], [-0.67, 0.07], [-0.77, -0.02], [-0.74, 0.27], [-0.87, 0.06], [-0.99, 0.12]].map(([u, v]) => G(u, v)), 4), IN = ladoPerto(m, lado(m), IN0, [[74, 0.10], [80, 0.48], [87, 0.30], [95, 0.70], [104, 0.48], [115, 0.82], [128, 0.60]]), CA = [...fora, ...IN];
  p.det(hp, () => p.oclTraco(IN0, 15, 0.3, 0, 7)); p.peca(CA, c2, 'esfera', VOL(m));
  const L = (P, w, cor) => p.stroke(linha(P.map(([u, v]) => U(u, v, k)), 6), w, cor);
  p.det(CA, () => { // dobras escuras e o brilho azulado das mechas
    for (const P of [[[-0.5, -1.05], [-0.36, -0.94], [-0.24, -0.84], [-0.14, -1.0], [0.0, -1.14]], [[0.16, -1.44], [0.05, -1.36], [-0.02, -1.28]], [[0.92, -1.18], [0.74, -1.16], [0.6, -1.14]], [[1.16, -0.65], [1.02, -0.72], [0.9, -0.74]], [[-0.88, -1.03], [-0.76, -1.02], [-0.66, -0.96]]]) L(P, 5.5, som);
    for (const P of [[[0.2, -1.41], [0.46, -1.42], [0.76, -1.37], [1.0, -1.41]], [[1.0, -1.05], [1.2, -0.95], [1.35, -0.74]], [[1.18, -0.5], [1.25, -0.3], [1.27, -0.14]], [[-0.38, -1.36], [-0.2, -1.47], [0.02, -1.53]]]) L(P, 7, fio); for (const [u, v] of [[0.42, -1.27], [0.52, -1.2], [-0.84, -0.86], [-0.74, -0.9]]) { const [x, y] = U(u, v, k); p.ell(x, y, 8, 3.6, fio, 0, 0, 360, -16 * lado(m)); } });
  void rot; p.risco(CA, 9); };
/** franja por cima da faixa: três mechas caídas, sem tapar os olhos */
export const franjaSolta = (p, m) => { const { c2, hp } = m, G = naCabeca(m, lado(m)), V = (P) => P.map(([u, v]) => G(u, v)), fio = FIO(c2);
  for (const [esq, dir, brilho] of [
    [[[-0.83, -0.66], [-0.81, -0.44], [-0.73, -0.24], [-0.56, -0.05]], [[-0.56, -0.05], [-0.58, -0.3], [-0.52, -0.52], [-0.4, -0.76]], [[-0.66, -0.36], [-0.62, -0.52], [-0.55, -0.66]]],
    [[[0.42, -0.84], [0.5, -0.6], [0.62, -0.32], [0.74, -0.07]], [[0.74, -0.07], [0.84, -0.3], [0.88, -0.52], [0.88, -0.7]], [[0.73, -0.34], [0.72, -0.52], [0.64, -0.7]]],
    [[[-0.02, -0.8], [0.0, -0.62], [0.05, -0.44], [0.12, -0.25]], [[0.12, -0.25], [0.31, -0.4], [0.4, -0.62], [0.34, -0.86]], [[0.2, -0.45], [0.28, -0.6], [0.24, -0.76]]]]) { const A = linha(V(esq), 7), B = linha(V(dir), 7), PO = [...A, ...B.slice(1)]; p.det(hp, () => p.oclTraco(PO.slice(8, -8), 11, 0.3, 2, 6)); p.peca(PO, c2, 'esfera', VOL(m)); p.stroke(A, 8); p.stroke(B, 8); p.det(PO, () => p.stroke(linha(V(brilho), 6), 6.5, fio)); }
  const TP = [...linha(V([[-0.97, -0.5], [-0.72, -0.6], [-0.4, -0.67], [0, -0.71], [0.4, -0.67], [0.72, -0.6], [0.99, -0.5]]), 5), ...linha(V([[1.0, -0.84], [0, -1.02], [-0.98, -0.82]]), 5)]; p.peca(TP, c2, 'esfera', VOL(m)); // apaga o começo do traço das mechas
  p.stroke(linha(V([[-0.4, -0.73], [-0.3, -0.79], [-0.2, -0.74], [-0.1, -0.8], [-0.02, -0.76]]), 5), 5, esc(c2, 0.55)); };
/** sol bordado no peito: w = giro do corpo (1 = de frente) */
export const solPeito = (p, cor, x, y, w) => { if (w < 0.25) return; p.ell(x, y, 23 * w, 23, '#fff8e6', 5.5); for (let i = 0; i < 8; i++) { const t = i * Math.PI / 4 + 0.2, c = Math.cos(t), s = Math.sin(t); p.poly([[x + (c * 9 - s * 3.4) * w, y + s * 9 + c * 3.4], [x + c * 18 * w, y + s * 18], [x + (c * 9 + s * 3.4) * w, y + s * 9 - c * 3.4]], cor, 0); } p.ell(x, y, 8.5 * w, 8.5, cor, 3.4); };
/** munhequeira: faixa larga de tecido logo antes da mão */
export const munhequeira = (p, cor, P) => { const Q = trecho(P, 0.77, 0.955, 6), N = normais(Q), W = [18, 20, 20.5, 20, 20.5, 20, 18], bd = (k) => Q.map(([x, y], i) => [x + N[i][0] * W[i] * k, y + N[i][1] * W[i] * k]), PO = [...bd(1), ...bd(-1).reverse()]; p.cone(PO, Q, W, cor); p.det(PO, () => { for (const i of [2, 4]) p.stroke([[Q[i][0] - N[i][0] * 24, Q[i][1] - N[i][1] * 24], [Q[i][0] + N[i][0] * 24, Q[i][1] + N[i][1] * 24]], 3.4, esc(cor, 0.66)); }); p.risco(PO, 8); };
// a cabeça do lutador também dá a volta (volta.js); a faixa e a franja entram depois, no boneco.js
registra('solto', { tras: (p, m, C) => { if (!m.costas0) nucaSolta(p, m, C.fita ? { s: Math.sign(m.vento ?? 1) || 1, cor: C.fita } : null); }, frente: (p, m) => { p.esc = true; cabeloSolto(p, m); } });
