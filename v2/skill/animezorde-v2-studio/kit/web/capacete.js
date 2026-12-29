// Capacete de bombeiro do Mestre: casco redondo, aba larga atrás, crista no meio e emblema de gota. Desenho nosso.
import { mul, mix } from './toonbase.js';
import { suave, linha, lerp } from './boneco.js'; // import em círculo: usar só dentro da função
const esc = (c, q = 0.72) => mul(c, [q, q * 0.95, q * 1.08]);
export const capacete = (p, C, { hx, hc, a, b, f, rot, costas, topo }) => { const m = C.capacete, y0 = hc - 0.66 * b, per = Math.abs(f) > 0.8, gx = f * 0.10 * a, U = (u, v) => [hx + u * a, y0 + v * b]; p.esc = false;
  const ABA = costas ? suave([U(-1.32, 0.10), U(-0.7, 0.30), U(0, 0.42), U(0.7, 0.30), U(1.32, 0.10), U(0.9, -0.12), U(0, -0.2), U(-0.9, -0.12)], 6)
    : per ? suave([U(-1.30 * Math.sign(f), 0.26), U(-0.6 * Math.sign(f), 0.10), U(0.3 * Math.sign(f), 0.06), U(1.24 * Math.sign(f), 0.10), U(1.30 * Math.sign(f), -0.02), U(0.8 * Math.sign(f), -0.16), U(-0.7 * Math.sign(f), -0.14), U(-1.34 * Math.sign(f), 0.10)], 6)
    : suave([U(-1.30, 0.06), U(-0.74, 0.12), U(0, 0.15), U(0.74, 0.12), U(1.30, 0.06), U(1.18, -0.10), U(0, -0.20), U(-1.18, -0.10)], 6);
  const CASCO = suave([U(-1.02, 0.0), U(-1.0, -0.32), U(-0.74, -0.70), U(-0.30, -0.89), U(0, -0.92), U(0.30, -0.89), U(0.74, -0.70), U(1.0, -0.32), U(1.02, 0.0), U(0.5, 0.06), U(0, 0.08), U(-0.5, 0.06)], 6);
  p.oclElipse(hx, y0 + 0.2 * b, a * 1.05, b * 0.34, 0.34); p.peca(CASCO, m, 'esfera', { cx: hx, cy: y0 - 0.1 * b, a: a * 1.12, b: b * 1.08 });
  p.det(CASCO, () => { const k = per ? 0 : gx * 1.6; for (const u of per ? [0] : [-0.52, 0, 0.52]) p.stroke(linha([[hx + u * a * 0.86 + k, y0 - 1.16 * b + Math.abs(u) * 0.2 * b], [hx + u * a * 1.12 + k * 1.2, y0 - 0.5 * b], [hx + u * a * 1.2 + k, y0 + 0.06 * b]]), u ? 6 : 24, u ? esc(m, 0.66) : mix(m, '#ffd98a', 0.18)); if (!p.relevo) p.arc(hx, y0 - 0.1 * b, a * 0.84, b * 0.82, 208, 250, 9, mix(m, '#ffffff', 0.55)); });
  p.risco(CASCO, 9.5); p.peca(ABA, esc(m, 0.86)); p.risco(ABA, 9.5);
  if (!costas) { const ex = hx + (per ? 0.62 * a * Math.sign(f) : gx * 2.2), ey = y0 - 0.36 * b, w = per ? 0.55 : 1, EM = suave([[ex - 27 * w, ey - 26], [ex, ey - 36], [ex + 27 * w, ey - 26], [ex + 25 * w, ey + 12], [ex, ey + 34], [ex - 25 * w, ey + 12]], 5); p.peca(EM, '#ffd24a'); p.risco(EM, 7); const GO = suave([[ex, ey - 21], [ex + 12 * w, ey + 3], [ex + 9 * w, ey + 15], [ex, ey + 19], [ex - 9 * w, ey + 15], [ex - 12 * w, ey + 3]], 5); p.poly(GO, '#3f8fd6', 4.5); }
  void rot; void lerp; void topo; };
