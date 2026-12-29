// Peças da criança marrenta: jaqueta de couro aberta e pirulito na boca. Desenho nosso, sem símbolo nenhum.
import { INK, mix } from './toonbase.js';
import { linha, suave } from './boneco.js'; // import em círculo: usar só dentro das funções
/** jaqueta: cor da camiseta de baixo. Lapela larga, zíper de metal na diagonal, bolso com zíper e brilho de couro (C.roupa = cor do couro) */
export const jaqueta = (p, C, { X, shY, hipY, sw, costas, gT }) => { const br = mix(C.roupa, '#cfd4ff', 0.42), esq = mix(C.roupa, '#000000', 0.45), mt = '#e6e9f5';
  if (costas) { p.stroke(linha([[X(-sw * 0.8), shY + 34], [X(0), shY + 44], [X(sw * 0.8), shY + 34]]), 5, esq); return; }
  // camiseta de baixo, no decote em V da jaqueta
  p.poly([[X(-sw * 0.42), shY - 16], [X(sw * 0.42), shY - 16], [X(sw * 0.16), hipY + 26], [X(-sw * 0.10), hipY + 26]], C.jaqueta, 0);
  p.stroke(linha([[X(-sw * 0.30), shY + 6], [X(0), shY + 16], [X(sw * 0.30), shY + 6]]), 5, mix(C.jaqueta, '#5a4a78', 0.35));
  // as duas beiradas, com zíper
  for (const [a, b] of [[-0.42, -0.10], [0.42, 0.16]]) { p.stroke([[X(sw * a), shY - 12], [X(sw * b), hipY + 26]], 13, INK); p.stroke([[X(sw * a), shY - 12], [X(sw * b), hipY + 26]], 6, mt); }
  // lapelas
  for (const s of [-1, 1]) { const L = suave([[X(s * sw * 0.40), shY - 16], [X(s * sw * 0.80), shY - 4], [X(s * sw * 0.88), shY + 34], [X(s * sw * 0.62), shY + 42], [X(s * sw * 0.66), shY + 58], [X(s * sw * 0.24), shY + 92]], 4); p.poly(L, mix(C.roupa, '#ffffff', 0.10), 6); p.stroke([[X(s * sw * 0.52), shY + 2], [X(s * sw * 0.70), shY + 12]], 5, br); }
  // brilho do couro e bolso
  for (const s of [-1, 1]) { p.stroke(linha([[X(s * sw * 0.78), shY + 64], [X(s * sw * 0.72), shY + 96], [X(s * sw * 0.76), hipY - 34]]), 6, br); p.stroke([[X(s * sw * 0.42), hipY - 40], [X(s * sw * 0.68), hipY - 52]], 6, mt); }
  p.stroke(linha([[X(-sw), hipY - 12], [X(-sw * 0.14), hipY - 6]]), 5, esq); p.stroke(linha([[X(sw * 0.2), hipY - 6], [X(sw), hipY - 12]]), 5, esq); void gT; };
/** pirulito no canto da boca: bala redonda com espiral na frente dos lábios e o palito para fora */
export const pirulito = (p, { hx, hc, a, f, rot }, C) => { const u = 2 * a / 100, s = f < -0.15 ? -1 : 1, x = hx + rot * u + s * 9 * u + f * 12 * u, y = hc + 25 * u, r = 9.4 * u; p.esc = false;
  p.stroke([[x, y], [x + s * 25 * u, y + 10 * u]], 13, INK); p.stroke([[x, y], [x + s * 24.4 * u, y + 9.7 * u]], 6.5, '#fffaf0'); p.ell(x, y, r, r, C.pirulito, 7);
  if (!p.relevo) { const E = Array.from({ length: 26 }, (_, i) => { const t = i / 25, an = t * 4.2 * Math.PI, q = r * 0.80 * t; return [x + Math.cos(an) * q, y + Math.sin(an) * q]; }); p.stroke(E, 5, '#fff3fb'); } };

/** capacete de explorador do espaço: casco redondo com a cara aberta, aro colorido e duas antenas curtas. capaceteE: cor do casco, capaceteB: cor do aro */
export const capaceteE = (p, { hx, hc, a, b, f, rot, costas }, C) => { const u = 2 * a / 100, A = a * 1.24, B2 = b * 1.22, y = hc - 0.06 * b, c = C.capaceteE, el = (rx, ry, x0, y0, n = 44) => Array.from({ length: n }, (_, i) => { const t = i / n * 2 * Math.PI; return [x0 + Math.cos(t) * rx, y0 + Math.sin(t) * ry]; }); p.esc = false;
  for (const s of [-1, 1]) { p.stroke([[hx + s * A * 0.70, y - B2 * 0.72], [hx + s * A * 0.92, y - B2 * 1.10]], 12, INK); p.ell(hx + s * A * 0.93, y - B2 * 1.13, 13, 13, C.capaceteB, 7); p.ell(hx + s * A * 1.0, y + 8, 17, 30, C.capaceteB, 8); }
  const F = el(A, B2, hx, y); if (costas) { p.peca(F, c, 'esfera', { cx: hx, cy: y, a: A * 1.1, b: B2 * 1.1 }); p.risco([...F, F[0]], 10); return; }
  const x0 = hx + rot * 0.55 * u + f * 6, V = el(a * 0.90, b * 0.80, x0, hc + 0.10 * b), RG = [...F, F[0], V[0], ...V.slice().reverse()]; p.peca(RG, c, 'esfera', { cx: hx, cy: y, a: A * 1.12, b: B2 * 1.12 }); p.stroke([...F, F[0]], 10, INK); p.stroke([...V, V[0]], 17, INK); p.stroke([...V, V[0]], 8, C.capaceteB); if (!p.relevo) p.stroke(linha([[hx - A * 0.74, y - B2 * 0.42], [hx - A * 0.50, y - B2 * 0.72], [hx - A * 0.16, y - B2 * 0.88]]), 9, '#ffffff'); };
/** duas presas no sorriso (presas: true) */
export const presas = (p, { hx, hc, a, f, rot }) => { const u = 2 * a / 100, x = hx + rot * u + f * 12 * u, y = hc + 24 * u; p.esc = false; for (const s of [-1, 1]) p.poly([[x + s * 6.4 * u - 2.6 * u, y], [x + s * 6.4 * u + 2.6 * u, y], [x + s * 6.4 * u, y + 7.4 * u]], '#ffffff', 5); };
