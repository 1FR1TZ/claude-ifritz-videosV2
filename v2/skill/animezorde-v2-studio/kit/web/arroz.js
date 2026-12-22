// Cartões de "O velho que queimou a colheita" (o vídeo aprovado como modelo em 22/12/2026). O elenco está em E, no boneco.js.
// Num vídeo novo este arquivo dá lugar aos cartões da história nova.
import { INK, thickAngle } from './toonbase.js';
import { boneco, PenC as Pen, E, OBJ, suave, rad, cl, lerp, CX, SOLA, DW, DH, SUn, BRANCO, MEMBRO, LUVA } from './boneco.js';
import { fig, maoDe, noMundo } from './figura.js';
export { boneco, E, CX, SOLA, DW, DH, SUn, rad, cl, lerp, fig, maoDe, noMundo };
const rn = (i) => { const x = Math.sin(i * 127.1 + 311.7) * 43758.5453; return x - Math.floor(x); };

// ---------- cartões da história ----------
/** ondas do som do sino (pr 0..1) */
export const somSino = (pr) => ({ key: 'som|' + Math.round(pr * 40), dw: 1200, dh: 1200, res: 0.5, draw: (p, g) => { if (pr <= 0 || pr >= 1) return; for (let i = 0; i < 4; i++) { const q = pr * 1.5 - i * 0.16; if (q <= 0 || q >= 1) continue; g.globalAlpha = (1 - q) * 0.95; const r = 130 + 440 * q; for (const [a0, a1] of [[-60, 40], [120, 220], [-150, -80]]) { p.arc(600, 600, r, r, a0 + i * 9, a1 + i * 9, 20 * (1 - q) + 8, INK); p.arc(600, 600, r, r, a0 + i * 9, a1 + i * 9, 13 * (1 - q) + 3, '#ffe9a0'); } } g.globalAlpha = 1; } });
/** rolo de papel com a lenda pintada; ab = abertura 0..1 */
export const rolo = (ab) => ({ key: 'rolo|' + Math.round(ab * 60), dw: 1000, dh: 1700, res: 0.85, draw: (p, g) => { const h = 90 + 1330 * ab, y0 = 850 - h / 2, y1 = 850 + h / 2; p.ol = 12; g.save(); g.beginPath(); g.rect(100, y0, 800, h); g.clip(); g.fillStyle = '#efdcae'; g.fillRect(100, 0, 800, 1700); for (let i = 0; i < 60; i++) { g.globalAlpha = 0.13; g.fillStyle = i % 2 ? '#b98a4a' : '#fff6da'; g.fillRect(100 + rn(i) * 760, rn(i + 9) * 1700, 60 + rn(i + 3) * 190, 8 + rn(i + 5) * 26); } g.globalAlpha = 1;
  g.fillStyle = '#d9694a'; g.beginPath(); g.arc(690, 430, 105, 0, 7); g.fill(); const mt = (c, P) => p.poly(suave(P, 8), c, 8); mt('#c9c08a', [[80, 1060], [300, 830], [520, 900], [600, 1080], [600, 1500], [80, 1500]]);
  for (const [x, y, s] of [[196, 872, 0.95], [336, 850, 0.72]]) { p.poly(suave([[x - 80 * s, y], [x - 96 * s, y - 100 * s], [x - 128 * s, y - 108 * s], [x, y - 250 * s], [x + 128 * s, y - 108 * s], [x + 96 * s, y - 100 * s], [x + 80 * s, y]], 5), '#d8a24a', 8); p.poly(suave([[x - 92 * s, y - 70 * s], [x - 70 * s, y - 230 * s], [x - 24 * s, y - 180 * s], [x + 6 * s, y - 350 * s], [x + 40 * s, y - 200 * s], [x + 78 * s, y - 250 * s], [x + 94 * s, y - 70 * s]], 6), '#e2543c', 7); p.poly(suave([[x - 50 * s, y - 70 * s], [x - 24 * s, y - 170 * s], [x + 6 * s, y - 230 * s], [x + 36 * s, y - 160 * s], [x + 52 * s, y - 70 * s]], 6), '#f6b84a', 0); }
  const on = (x, y, s, c) => { p.poly(suave([[x + 330 * s, y + 260 * s], [x - 190 * s, y + 260 * s], [x - 150 * s, y + 60 * s], [x - 40 * s, y - 90 * s], [x + 90 * s, y - 130 * s], [x + 30 * s, y - 60 * s], [x + 40 * s, y + 20 * s], [x + 170 * s, y + 90 * s]], 7), c, 9); for (let i = 0; i < 4; i++) p.stroke(suave([[x - 120 * s + i * 42 * s, y + 240 * s], [x - 90 * s + i * 40 * s, y + 90 * s], [x - 10 * s + i * 26 * s, y - 40 * s]], 6).slice(0, 13), 5, '#f3e6c4'); for (let i = 0; i < 7; i++) p.ell(x + (104 - i * 22) * s, y + (-126 + i * i * 2 + (i % 2) * 14) * s, 26 * s, 22 * s, '#fbf4e0', 7); };
  on(640, 1010, 1.15, '#4a6c9a'); on(330, 1200, 0.95, '#5d82b0'); on(720, 1300, 1.05, '#3c5a88'); g.save(); g.translate(322, 462); g.scale(0.36, 0.36); boneco(new Pen(g), g, 'velho', { R: [205, 30], expr: 'stern', facing: 1 }); g.restore(); g.restore(); p.stroke([[100, y0], [100, y1]], 12); p.stroke([[900, y0], [900, y1]], 12);
  for (const y of [y0, y1]) { p.poly([[70, y - 46], [930, y - 46], [930, y + 46], [70, y + 46]], '#b9854c', 12); p.stroke([[80, y - 18], [920, y - 18]], 9, '#dcb27a'); for (const x of [40, 960]) { p.ell(x, y, 32, 40, '#7a2f2a', 11); p.ell(x, y, 13, 17, '#e8c06a', 5); } } } });
export const MORADORES = ['m1', 'm2', 'm3', 'm4', 'm5', 'm6', 'm7', 'm8'];

// o moço com a avó nas costas (um cartão só)
export const carregando = (o = {}) => ({ key: 'carrega|' + JSON.stringify(o), dw: DW, dh: DH, res: o.res ?? 1, lit: true, relevo: true, draw: (p, g) => {
  g.save(); g.translate(CX + 104, 40); g.scale(0.8, 0.8); g.translate(-CX, -238); boneco(p, g, 'avo', { expr: o.expr2 ?? 'smile_closed', facing: 0, R: [18, 120], L: [-30, 96], cab: 5, modo: 'sentado' }); g.restore();
  boneco(p, g, 'moco', { modo: o.modo ?? 'corre', fase: o.fase ?? 0, expr: o.expr ?? 'pained', R: [14, 118], L: [14, 118], incl: -4, blink: o.blink ?? 0, react: 'gota' }); } });

// ---------- cartões de cena ----------
const tinta = (g, s, x, y, size, col, st = 18, fonte = 'Anton') => { g.font = `${size}px ${fonte}`; g.textAlign = 'center'; g.textBaseline = 'middle'; g.lineJoin = 'round'; g.lineWidth = st; g.strokeStyle = INK; g.strokeText(s, x, y); g.fillStyle = col; g.fillText(s, x, y); };
export const numero = (s, col = '#ffd43b') => ({ key: 'num|' + s + col, dw: 520, dh: 300, res: 0.8, draw: (p, g) => tinta(g, s, 260, 160, 210, col, 30) });
export const marca = () => ({ key: 'marca', dw: 200, dh: 200, res: 0.8, draw: (p) => { p.ol = 12; p.line([[40, 104], [84, 148], [160, 52]], '#7ee06a', 26); } });
export const moeda = (t) => ({ key: 'moe|' + Math.round(t * 12) % 12, dw: 200, dh: 200, res: 0.8, draw: (p) => { const k = Math.max(0.16, Math.abs(Math.cos(t * Math.PI))); p.ell(100, 100, 82 * k, 82, '#e9b43c', 11); if (k > 0.4) { p.ell(100, 100, 60 * k, 60, null, 5); p.poly([[100 - 17 * k, 83], [100 + 17 * k, 83], [100 + 17 * k, 117], [100 - 17 * k, 117]], '#8a5a1c', 5); } } });
/** close da luva entregando moedas: a mesma mão em mitene do modelo (silhueta única, sem dedos separados), palma para cima */
export const maoMoedas = (t) => ({ key: 'mm|' + Math.round(t * 20), dw: 1200, dh: 800, res: 0.8, lit: true, relevo: true, sombra: false, draw: (p) => { p.ol = 12;
  p.tubos([[[[-90, 756], [160, 730], [330, 690], [470, 646]], 158]], MEMBRO, 28);
  const PM = suave([[404, 566], [500, 560], [620, 592], [760, 586], [856, 540], [914, 470], [958, 452], [992, 486], [974, 576], [904, 656], [780, 712], [620, 732], [480, 722], [396, 690]], 7), DE = suave([[440, 610], [470, 500], [528, 424], [580, 404], [618, 436], [604, 506], [566, 566], [520, 630]], 6);
  for (const P of [PM, DE]) p.poly(P, INK, 30); p.esc = true; p.peca(PM, LUVA, 'esfera', { cx: 690, cy: 610, a: 310, b: 150 }); p.peca(DE, LUVA, 'esfera'); p.esc = false;
  p.oclTraco([[500, 640], [560, 580], [606, 500]], 46, 0.4, 4, 6); p.oclTraco([[600, 590], [760, 588], [850, 552]], 64, 0.55, 0, 2);
  for (let i = 0; i < 9; i++) { const c = [632 + (i % 4) * 64 + (i > 3 ? 22 : 0) + (i > 7 ? 42 : 0), 568 - Math.floor(i / 4) * 38 - (i % 4 === 3 ? 8 : 0)]; p.ell(c[0], c[1], 48, 25, '#e9b43c', 9); p.poly([[c[0] - 9, c[1] - 6], [c[0] + 9, c[1] - 6], [c[0] + 9, c[1] + 6], [c[0] - 9, c[1] + 6]], '#8a5a1c', 4); } } });
export const peixeSalta = (t) => ({ key: 'pxs|' + Math.round(t * 20), dw: 300, dh: 240, res: 0.8, draw: (p, g) => { g.save(); g.translate(150, 130); g.rotate(Math.sin(t * 14) * 0.5); OBJ.peixe(p); g.restore(); } });
export const bolhas = (t, n = 9) => ({ key: 'bol|' + Math.round(t * 24) + n, dw: 700, dh: 1100, res: 0.6, draw: (p, g) => { for (let i = 0; i < n; i++) { const q = (t * (0.25 + 0.2 * rn(i)) + rn(i + 4)) % 1, r = 9 + 22 * rn(i + 9), x = 100 + 500 * rn(i + 2) + 26 * Math.sin(t * 3 + i), y = 1060 - q * 1000; g.globalAlpha = Math.min(1, (1 - q) * 3); p.ell(x, y, r, r, 'rgba(200,245,255,0.35)', 4); p.arc(x - r * 0.1, y - r * 0.1, r * 0.55, r * 0.55, 190, 280, 4, '#ffffff'); } g.globalAlpha = 1; } });
export const pontaPe = OBJ;
/** par de olhos no escuro (a = abertos 0..1) */
export const olhos = (a, l = 0) => ({ key: `olh|${Math.round(a * 4)}|${Math.round(l * 3)}`, dw: 200, dh: 100, res: 0.8, draw: (p) => { for (const s of [-1, 1]) { const x = 100 + s * 34; if (a > 0.3) { p.ell(x, 50, 25, 25 * a, '#ffffff', 0); p.ell(x + l * 8, 52, 8, 9 * a, '#0a0e20', 0); } else p.stroke([[x - 22, 50], [x + 22, 50]], 7, '#dfe4f4'); } } });
/** respingo de mar: gotas e espuma que sobem e caem (pr 0..1); base no meio de baixo */
export const respingo = (pr, s = 0) => ({ key: `resp|${Math.round(pr * 40)}|${s}`, dw: 1200, dh: 1200, res: 0.55, draw: (p, g) => { if (pr <= 0 || pr >= 1) return; const eo = 1 - (1 - pr) ** 2.4; g.globalAlpha = 1 - cl((pr - 0.72) / 0.28);
  const B = []; for (let i = 0; i < 26; i++) { const a = -Math.PI * (0.16 + 0.68 * rn(i + s)), v = 420 + 640 * rn(i + 11 + s), x = 600 + Math.cos(a) * v * eo * 0.9, y = 1050 + Math.sin(a) * v * eo * 1.18 + 480 * pr * pr, r = (34 + 78 * rn(i + 5 + s)) * (1 - 0.45 * pr); B.push([x, y, r]); }
  for (let i = 0; i < 7; i++) B.push([330 + i * 90, 1040 - 230 * eo * (1 - Math.abs(i - 3) * 0.2) + 190 * pr * pr, 112 * (1 - 0.35 * pr) * (0.55 + 0.45 * Math.min(1, pr * 5))]);
  for (const [x, y, r] of B) p.ell(x, y, r, r * 0.92, '#bfe0f4', 9); for (const [x, y, r] of B) p.ell(x - r * 0.1, y - r * 0.12, r * 0.84, r * 0.78, '#ffffff', 0);
  for (let i = 0; i < 22; i++) { const a = -Math.PI * (0.1 + 0.8 * rn(i + 40 + s)), v = 700 + 600 * rn(i + 60), x = 600 + Math.cos(a) * v * eo, y = 1050 + Math.sin(a) * v * eo * 1.22 + 560 * pr * pr; p.ell(x, y, 11, 15, '#dff2ff', 5); } g.globalAlpha = 1; } });
const chamaCurva = (C, bojo) => { const out = []; for (let i = 0; i < C.length; i++) { const [ax, ay] = C[i], [bx, by] = C[(i + 1) % C.length], cx = (ax + bx) / 2 + (by - ay) * bojo, cy = (ay + by) / 2 - (bx - ax) * bojo; for (let k = 0; k < 8; k++) { const t = k / 8; out.push([(1 - t) ** 2 * ax + 2 * (1 - t) * t * cx + t * t * bx, (1 - t) ** 2 * ay + 2 * (1 - t) * t * cy + t * t * by]); } } return out; };
/** labareda: chama de base arredondada (para fogo no alto da pilha e na tocha); base em (350, 940) */
export const labareda = (s, forca = 1) => ({ key: `lab|${Math.round(s * 20)}|${Math.round(forca * 10)}`, dw: 700, dh: 1000, res: 0.6, draw: (p) => { const F = cl(forca, 0, 1.2), sw = Math.sin(s * 3.1) * 0.5 + Math.sin(s * 5.3) * 0.3;
  ['#e2453c', '#ff9a3a', '#ffe14a', '#fff6c8'].forEach((col, j) => { const k = [1, 0.72, 0.47, 0.25][j], H = 800 * k * F, W = 235 * k * F, by = 940 - 34 * j * F, bx = 350, ph = j * 1.7, fl = (a, b) => 1 + 0.15 * Math.sin(s * a + ph) + 0.07 * Math.sin(s * b + ph * 2);
    const C = [[bx, by], [bx - W * 0.72, by - H * 0.07], [bx - W, by - H * 0.27], [bx - W * 0.72, by - H * 0.58 * fl(11, 23)], [bx - W * 0.42, by - H * 0.42], [bx - W * 0.05 + sw * 44 * k, by - H * 0.9 * fl(9, 19)], [bx + W * 0.3, by - H * 0.5], [bx + W * 0.58 + sw * 26 * k, by - H * 0.7 * fl(13, 17)], [bx + W * 0.98, by - H * 0.27], [bx + W * 0.72, by - H * 0.07]]; p.poly(chamaCurva(C, -0.13), col, j === 0 ? 8 : 0); }); } });
/** halo quente (luz do fogo no ar): cartão somado, sem contorno */
export const halo = (cor = '255,150,60', a = 0.55) => ({ key: 'halo|' + cor + a, dw: 1000, dh: 1000, res: 0.35, draw: (p, g) => { const h = g.createRadialGradient(500, 500, 20, 500, 500, 500); h.addColorStop(0, `rgba(${cor},${a})`); h.addColorStop(0.4, `rgba(${cor},${a * 0.4})`); h.addColorStop(1, `rgba(${cor},0)`); g.fillStyle = h; g.fillRect(0, 0, 1000, 1000); } });
export { suave, OBJ, tinta, INK, Pen };
