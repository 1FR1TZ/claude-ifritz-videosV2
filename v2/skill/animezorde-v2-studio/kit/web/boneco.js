// Modelo modular 2.5D dos personagens. Cada um é montado por peças, sempre na mesma ordem (a troca de pose nunca troca a camada):
//   1 pernas e pés · 2 saia do quimono · 3 tronco, gola, faixa e casaco · 4 cabeça, cabelo e rosto · 5 braços, mãos e objetos
//   (de perfil, o braço de trás é a camada 0, sempre atrás do tronco)
// O mesmo desenho roda duas vezes: com a caneta de COR (PenC: cor, tinta e oclusão entre as peças) e com a caneta de RELEVO
// (PenR: para onde aponta a superfície de cada peça). O engine cruza o relevo com o sol, o céu e o fogo da cena.
import { Pen, INK, FACE, mouth, taper, mul, mix, blobPts, headBlob, thickAngle } from './toonbase.js';
export const rad = (d) => (d * Math.PI) / 180, cl = (x, a = 0, b = 1) => Math.max(a, Math.min(b, x)), lerp = (a, b, t) => a + (b - a) * t;
const l2 = (a, b, t) => [a[0] + (b[0] - a[0]) * t, a[1] + (b[1] - a[1]) * t], sm = (a, b, x) => { const t = cl((x - a) / (b - a)); return t * t * (3 - 2 * t); };
export const CX = 450, SOLA = 1175, DW = 900, DH = 1200, SUn = 0.00225;
const GROSSO = thickAngle(rad(-120)), OC = [24, 12, 44], ocr = (a) => `rgba(${OC},${a})`;
export const BRANCO = '#ffffff', MEMBRO = '#3b2a35', LUVA = '#4a3642';

// ---------- curvas ----------
export const suave = (P, n = 7) => { // curva fechada que passa pelos pontos (Catmull-Rom)
  const out = [], L = P.length;
  for (let i = 0; i < L; i++) { const a = P[(i + L - 1) % L], b = P[i], c = P[(i + 1) % L], d = P[(i + 2) % L];
    for (let k = 0; k < n; k++) { const t = k / n, t2 = t * t, t3 = t2 * t; out.push([0, 1].map((j) => 0.5 * (2 * b[j] + (c[j] - a[j]) * t + (2 * a[j] - 5 * b[j] + 4 * c[j] - d[j]) * t2 + (3 * b[j] - a[j] - 3 * c[j] + d[j]) * t3))); } }
  return out;
};
const linha = (P, n = 6) => { const out = []; for (let i = 0; i < P.length - 1; i++) { const a = P[Math.max(0, i - 1)], b = P[i], c = P[i + 1], d = P[Math.min(P.length - 1, i + 2)]; for (let k = 0; k < n; k++) { const t = k / n, t2 = t * t, t3 = t2 * t; out.push([0, 1].map((j) => 0.5 * (2 * b[j] + (c[j] - a[j]) * t + (2 * a[j] - 5 * b[j] + 4 * c[j] - d[j]) * t2 + (3 * b[j] - a[j] - 3 * c[j] + d[j]) * t3))); } } out.push(P[P.length - 1]); return out; };
/** membro sem junta aparente: reta, curva macia, reta */
const membro = (a, j, b, r = 0.6, n = 8) => { const p = l2(j, a, r), q = l2(j, b, r), out = [a]; for (let i = 0; i <= n; i++) { const t = i / n, s = 1 - t; out.push([s * s * p[0] + 2 * s * t * j[0] + t * t * q[0], s * s * p[1] + 2 * s * t * j[1] + t * t * q[1]]); } out.push(b); return out; };
const ik2 = (a, c, l1, l2_) => { let dx = c[0] - a[0], dy = c[1] - a[1], d = Math.hypot(dx, dy) || 1; const mx = l1 + l2_ - 1; if (d > mx) { dx *= mx / d; dy *= mx / d; d = mx; }
  const x = (l1 * l1 - l2_ * l2_ + d * d) / (2 * d), h = Math.sqrt(Math.max(0, l1 * l1 - x * x)), ux = dx / d, uy = dy / d; return { m: [a[0] + dx, a[1] + dy], j: [1, -1].map((s) => [a[0] + ux * x - uy * h * s, a[1] + uy * x + ux * h * s]) }; };
const giro = ([x, y], a, [cx, cy]) => [cx + (x - cx) * Math.cos(a) - (y - cy) * Math.sin(a), cy + (x - cx) * Math.sin(a) + (y - cy) * Math.cos(a)];

// ---------- caneta de cor ----------
export class PenC extends Pen {
  peca(pts, cor) { this.path(pts, true); this.g.fillStyle = cor; this.g.fill(); }
  /** peça com a cor escurecendo de leve para baixo */
  pecaV(pts, cor, k = [0.86, 0.83, 0.9]) { let y0 = 1e9, y1 = -1e9; for (const q of pts) { y0 = Math.min(y0, q[1]); y1 = Math.max(y1, q[1]); } const h = this.g.createLinearGradient(0, y0, 0, y1); h.addColorStop(0, cor); h.addColorStop(0.45, cor); h.addColorStop(1, mul(cor, k)); this.path(pts, true); this.g.fillStyle = h; this.g.fill(); }
  contorno(pts, w = 11, k = 0.34) { this.inkRing(pts, w, GROSSO, k); }
  risco(pts, w) { this.poly(pts, null, w); }
  det(pts, fn) { this.clip(pts, fn); }
  tubos(L, cor, tinta = 7) { for (const [pts, w] of L) this.stroke(pts, w, INK); for (const [pts, w] of L) this.stroke(pts, w - tinta, cor); }
  bolas(L, cor, tinta = 6) { for (const [x, y, rx, ry, r] of L) this.ell(x, y, rx + tinta * 0.5, ry + tinta * 0.5, INK, tinta, 0, 360, r); for (const [x, y, rx, ry, r] of L) this.ell(x, y, rx, ry, cor, 0, 0, 360, r); }
  /** oclusão de contato: escurece só o que já está desenhado, ou seja, as camadas de baixo */
  ocl(fn) { const g = this.g; g.save(); g.globalCompositeOperation = 'source-atop'; fn(g); g.restore(); }
  oclTraco(pts, w, a = 0.34, dx = 0, dy = 8) { this.ocl((g) => { g.translate(dx, dy); g.lineCap = g.lineJoin = 'round'; g.strokeStyle = ocr(1); for (let i = 0; i < 18; i++) { g.globalAlpha = a * 0.078; g.lineWidth = w * (2.95 - i * 0.115); this.path(pts, false); g.stroke(); } }); }
  oclElipse(x, y, rx, ry, a = 0.4, meio = 0.55) { this.ocl((g) => { g.translate(x, y); g.scale(1, ry / rx); const h = g.createRadialGradient(0, 0, 0, 0, 0, rx); h.addColorStop(0, ocr(a)); h.addColorStop(meio, ocr(a * 0.6)); h.addColorStop(1, ocr(0)); g.fillStyle = h; g.fillRect(-rx, -rx, 2 * rx, 2 * rx); }); }
  semBrilho() {}
  prega(pts, w, cor) { const n = pts.length - 1; this.path([...pts.map(([x, y], i) => [x - w * 0.5 * (i / n), y]), ...pts.map(([x, y], i) => [x + w * 0.5 * (i / n), y]).reverse()], true); this.g.fillStyle = cor; this.g.fill(); }
}

// ---------- caneta de relevo: R = para a direita, G = para cima, B = matéria: 0 tinta · 140 escuro (membros, luvas, cabelo preto)
//            · 196 fosco (cabeça, objetos) · 255 tecido com brilho ----------
const TR = 'rgb(128,128,0)', FOSCO = 196, ESCURO = 140, cn = (x, y, b = 255) => `rgb(${Math.round(128 + 127 * cl(x, -1, 1))},${Math.round(128 + 127 * cl(y, -1, 1))},${b})`;
let NIMG = null, NFOS = null, NESC = null, ESF = null, ESFE = null;
const imagens = () => { if (NIMG) return; const faz = (w, h, B, fn) => { const c = document.createElement('canvas'); c.width = w; c.height = h; const g = c.getContext('2d'), d = g.createImageData(w, h); for (let j = 0; j < h; j++) for (let i = 0; i < w; i++) { const [x, y] = fn(i / (w - 1) * 2 - 1, j / (h - 1) * 2 - 1), k = (j * w + i) * 4; d.data[k] = 128 + 127 * x; d.data[k + 1] = 128 + 127 * y; d.data[k + 2] = B; d.data[k + 3] = 255; } g.putImageData(d, 0, 0); return c; };
  const cil = (x, y) => [x * Math.sqrt(1 - y * y * 0.98), y], bola = (x, y) => { const r = Math.hypot(x, y), k = r > 0.985 ? 0.985 / r : 1; return [x * k, -y * k]; };
  NIMG = faz(128, 65, 255, cil); NFOS = faz(128, 65, FOSCO, cil); NESC = faz(128, 65, ESCURO, cil); ESF = faz(192, 192, FOSCO, bola); ESFE = faz(192, 192, ESCURO, bola); };
const perfilTronco = (v) => (v < 0.24 ? 0.8 * (1 - v / 0.24) ** 1.5 : v > 0.82 ? -0.82 * ((v - 0.82) / 0.18) ** 1.4 : 0), almofada = (v) => -0.8 * (2 * v - 1) ** 3;
export class PenR extends Pen {
  constructor(g) { super(g); this.relevo = true; this.esc = false; imagens(); }
  tr(pts, w) { const g = this.g; g.lineCap = g.lineJoin = 'round'; this.path(pts, false); g.strokeStyle = TR; g.lineWidth = w; g.stroke(); }
  /** volume por varredura: em cada altura a peça vai da borda esquerda (-1) à direita (+1); o = { ny: perfil vertical, borda: silhueta que dá a largura } */
  varre(pts, o = {}) { const g = this.g, ext = o.borda ?? pts, ny = o.ny ?? almofada, L = ext.length; let y0 = 1e9, y1 = -1e9; for (const q of ext) { y0 = Math.min(y0, q[1]); y1 = Math.max(y1, q[1]); } const H = y1 - y0 || 1, passo = Math.max(1.6, Math.min(2.6, H / 9)); let xl = null, xr = null;
    g.save(); this.path(pts, true); g.clip();
    for (let y = y0 - 2; y < y1 + 2; y += passo) { const ym = cl(y + passo / 2, y0 + 0.6, y1 - 0.6); let a = 1e9, b = -1e9; for (let i = 0; i < L; i++) { const p = ext[i], q = ext[(i + 1) % L]; if ((p[1] <= ym) !== (q[1] <= ym)) { const x = p[0] + ((ym - p[1]) / (q[1] - p[1])) * (q[0] - p[0]); if (x < a) a = x; if (x > b) b = x; } }
      if (b > a) { xl = a; xr = b; } if (xl === null) continue; const r = cl(Math.round((ny((ym - y0) / H) * 0.5 + 0.5) * 64), 0, 64); g.drawImage(this.esc ? NESC : o.brilho ? NIMG : NFOS, 0, r, 128, 1, xl - 1, y, xr - xl + 2, passo + 1.2); }
    g.restore(); }
  esfera(pts, o) { const g = this.g; let { cx, cy, a, b } = o; if (cx === undefined) { let x0 = 1e9, x1 = -1e9, y0 = 1e9, y1 = -1e9; for (const q of pts) { x0 = Math.min(x0, q[0]); x1 = Math.max(x1, q[0]); y0 = Math.min(y0, q[1]); y1 = Math.max(y1, q[1]); } cx = (x0 + x1) / 2; cy = (y0 + y1) / 2; a = (x1 - x0) / 2; b = (y1 - y0) / 2; } g.save(); this.path(pts, true); g.clip(); g.drawImage(this.esc ? ESFE : ESF, cx - a * 1.06, cy - b * 1.06, a * 2.12, b * 2.12); g.restore(); }
  tuboN(pts, w, B = FOSCO) { const g = this.g; g.lineCap = 'round'; g.lineWidth = w; g.lineJoin = 'round'; this.path(pts, false); g.strokeStyle = cn(0, 0, B); g.stroke(); for (let i = 0; i < pts.length - 1; i++) { const [ax, ay] = pts[i], [bx, by] = pts[i + 1], l = Math.hypot(bx - ax, by - ay) || 1, nx = -(by - ay) / l, ny = (bx - ax) / l; for (const t of [-0.84, -0.46, 0.46, 0.84]) { const k = w * 0.46 * t; g.strokeStyle = cn(nx * t, -ny * t, B); g.lineWidth = w * 0.24; g.beginPath(); g.moveTo(ax + nx * k, ay + ny * k); g.lineTo(bx + nx * k, by + ny * k); g.stroke(); } } }
  peca(pts, cor, forma = 'cilindro', o = {}) { forma === 'esfera' ? this.esfera(pts, o) : this.varre(pts, forma === 'tronco' ? { ny: perfilTronco, brilho: true, ...o } : o); }
  pecaV(pts, cor, k, o = {}) { this.varre(pts, { ny: (v) => (v > 0.94 ? -0.3 : 0.12), brilho: true, ...o }); }
  contorno(pts, w = 11, k = 0.34) { super.inkRing(pts, w, GROSSO, k, TR); }
  inkRing(pts, w0, thick, k) { super.inkRing(pts, w0, thick, k, TR); }
  risco(pts, w) { this.poly(pts, null, w); }
  tubos(L, cor, tinta = 7) { for (const [pts, w] of L) this.tr(pts, w); for (const [pts, w] of L) this.tuboN(pts, w - tinta, ESCURO); }
  bolas(L, cor, tinta = 6) { for (const [x, y, rx, ry, r] of L) this.ell(x, y, rx + tinta * 0.5, ry + tinta * 0.5, INK, tinta, 0, 360, r); const e = this.esc; this.esc = true; for (const [x, y, rx, ry, r] of L) super.ell(x, y, rx, ry, '#ffffff', 0, 0, 360, r); this.esc = e; }
  poly(pts, fill, ol) { const g = this.g, w = ol ?? this.ol; if (fill) { if (fill === INK) { this.path(pts, true); g.fillStyle = TR; g.fill(); } else this.varre(pts); } if (w) { this.path(pts, true); g.lineWidth = w; g.strokeStyle = TR; g.lineJoin = 'round'; g.stroke(); } }
  line(pts, fill, w, ink = true) { if (ink) this.tr(pts, w + 1.8 * this.ol); this.tuboN(pts, w); }
  stroke(pts, w, fill = INK) { if (fill === INK) this.tr(pts, w); }
  dot(cx, cy, r, fill = INK) { if (fill === INK) { this.g.beginPath(); this.g.arc(cx, cy, r, 0, 7); this.g.fillStyle = TR; this.g.fill(); } }
  /** tira o brilho de uma faixa sem mexer na direção do relevo */
  semBrilho(pts, w) { const g = this.g; g.save(); g.globalCompositeOperation = 'multiply'; g.lineCap = g.lineJoin = 'round'; g.strokeStyle = 'rgb(255,255,196)'; g.lineWidth = w; this.path(pts, false); g.stroke(); g.restore(); }
  prega(pts, w) { const g = this.g, n = pts.length - 1; g.save(); for (const s of [-1, 1]) { for (const [k, al] of [[3.6, 0.03], [2.9, 0.04], [2.2, 0.045], [1.5, 0.05], [0.8, 0.05]]) { g.globalAlpha = al; g.fillStyle = cn(-s * 0.62, 0, FOSCO); this.path([...pts, ...pts.map(([x, y], i) => [x + s * w * k * (i / n), y]).reverse()], true); g.fill(); } } g.restore(); }
  vinco(pts, w, nx, ny, a, dentro) { const g = this.g; g.save(); if (dentro) { this.path(dentro, true); g.clip(); } g.globalAlpha = a; g.lineCap = 'round'; g.lineWidth = w; g.strokeStyle = cn(nx, ny); this.path(pts, false); g.stroke(); g.restore(); }
  det() {} clip() {} band() {} ocl() {} oclTraco() {} oclElipse() {}
}

// ---------- tipos de corpo: a = meia largura da cabeça, sw e hw = ombro e barra, comp = comprimento da roupa, sw0 = alcance das mãos ----------
const PALHA = '#d9b36a';
export const CORPO = {
  velho: { a: 118, torso: 236, leg: 250, sw: 79, hw: 108, comp: 0.9, sw0: 104 },
  adulto: { a: 116, torso: 244, leg: 300, sw: 76, hw: 97, comp: 0.5, sw0: 102 },
  forte: { a: 121, torso: 250, leg: 286, sw: 96, hw: 116, comp: 0.5, sw0: 126 },
  mulher: { a: 113, torso: 230, leg: 286, sw: 71, hw: 106, comp: 0.9, sw0: 94 },
  menino: { a: 112, torso: 172, leg: 190, sw: 64, hw: 83, comp: 0.36, sw0: 84, mao: 154 },
  avo: { a: 112, torso: 160, leg: 140, sw: 74, hw: 100, comp: 0.88, sw0: 88, mao: 146 },
};
const GRIS = '#d8d6e2'; // cabelo e barba brancos: cinza bem claro, para não sumir na cabeça branca
export const E = {
  velho: { corpo: 'velho', roupa: '#dcc79c', gola: '#8d6f48', faixa: '#5a3a4a', haori: '#3a4a8c', barra: '#28336a', cab: 'coque', cor: GRIS, seed: 5, barba: GRIS, sobr: GRIS },
  neto: { corpo: 'menino', roupa: '#7c9a4e', gola: '#4f6a34', faixa: '#3f5230', cab: 'tigela', cor: '#2d2433', seed: 12, rem: '#c98a4a' },
  m1: { corpo: 'adulto', roupa: '#c2562f', gola: '#7a2f1c', faixa: '#f2e6cc', cab: 'coquinho', cor: '#2a2230', seed: 21, fita: '#fbf6ea' },
  m2: { corpo: 'forte', roupa: '#d39a2c', gola: '#8a5a18', faixa: '#5a3420', cab: 'curto', cor: '#33262a', seed: 33, fita: '#fbf6ea', listra: '#b47a1c' },
  m3: { corpo: 'mulher', roupa: '#2f8a86', gola: '#1c5a5c', faixa: '#e88a4a', cab: 'mulher', cor: '#2a2230', seed: 41, ponto: '#bfe6dc' },
  m4: { corpo: 'adulto', roupa: '#4a5fa8', gola: '#2c3a72', faixa: '#f2e6cc', cab: 'chapeu', cor: '#2a2230', seed: 52 },
  m5: { corpo: 'adulto', roupa: '#8a4a72', gola: '#5a2c4c', faixa: '#e6c25a', cab: 'lenco', cor: '#f2e6cc', seed: 63, ponto2: '#c2562f' },
  m6: { corpo: 'mulher', roupa: '#c84a5a', gola: '#7e2a3a', faixa: '#f2d27a', cab: 'mulher', cor: '#3a2a2a', seed: 74, listra: '#e87a80' },
  m7: { corpo: 'forte', roupa: '#5a7a4a', gola: '#36502e', faixa: '#e8dcc0', cab: 'careca', cor: '#2a2230', seed: 85, fita: '#fbf6ea', bigode: '#33262a' },
  m8: { corpo: 'adulto', roupa: '#b8743c', gola: '#74441e', faixa: '#33406e', cab: 'coquinho', cor: '#4a3630', seed: 96, listra: '#955a28' },
  moco: { corpo: 'forte', roupa: '#2f8a86', gola: '#1c5a5c', faixa: '#f2e6cc', cab: 'curto', cor: '#2a2230', seed: 47, fita: '#fbf6ea' },
  avo: { corpo: 'avo', roupa: '#9a86b8', gola: '#5e4c80', faixa: '#e8c06a', cab: 'avo', cor: '#cfccd8', seed: 58 },
  k1: { corpo: 'menino', roupa: '#d8432e', gola: '#8a2a20', faixa: '#f2e6cc', cab: 'tigela', cor: '#2d2433', seed: 112 },
  k2: { corpo: 'menino', roupa: '#e6a83a', gola: '#9a6a1c', faixa: '#c2562f', cab: 'mulher', cor: '#33262a', seed: 123, ponto: '#fff0c0' },
  banho: { corpo: 'velho', roupa: BRANCO, cab: 'coque', cor: GRIS, seed: 5, barba: GRIS, sobr: GRIS, toalha: true, nu: true },
  monge: { corpo: 'adulto', roupa: '#e0932f', gola: '#fbf6ea', faixa: '#6a3a24', cab: 'careca', cor: '#2a2230', seed: 68 },
};

// ---------- objetos na mão (desenhados em volta de 0,0 = a palma; a luva entra por cima) ----------
export const OBJ = {
  tocha: (p) => { p.ol = 7; p.line([[0, 70], [0, -120]], '#8a5a34', 17); p.poly(suave([[24, -118], [16, -84], [-16, -84], [-24, -118], [-20, -168], [0, -180], [20, -168]]), '#e2bd72', 7); for (const x of [-10, 2, 12]) p.stroke([[x, -92], [x * 1.3, -160]], 3, '#a8803e'); p.band([[-18, -96], [18, -96]], '#6a4028', 9, 3); },
  balde: (p, o = {}) => { p.ol = 7; p.arc(0, 34, 50, 40, 190, 350, 8); p.poly([[-52, 36], [52, 36], [40, 128], [-40, 128]], '#c08a50', 8); p.ell(0, 36, 52, 14, o.vazio ? '#7a5230' : '#6ab4e8', 7); for (const x of [-26, 0, 26]) p.stroke([[x, 52], [x * 0.8, 126]], 3, '#8a5a30'); p.stroke([[-49, 66], [49, 66]], 7, '#6a4a34'); p.stroke([[-43, 110], [43, 110]], 7, '#6a4a34'); },
  xicara: (p) => { p.ol = 6; const P = suave([[30, -44], [27, -4], [14, 8], [-14, 8], [-27, -4], [-30, -44]]); p.poly(P, '#e8e2d2', 7); p.stroke([[-28, -24], [28, -24]], 7, '#4a6ab0'); p.ell(0, -45, 30, 8, '#8fae5a', 6); },
  baqueta: (p) => { p.ol = 6; p.line([[0, 20], [0, -120]], '#d9b36a', 14); },
  lampiao: (p) => { p.ol = 6; p.stroke([[0, 0], [0, 46]], 5); p.ell(0, 100, 44, 54, '#ff9a4a', 7); for (const y of [70, 88, 106, 124]) p.arc(0, y - 6, 42 - Math.abs(y - 100) * 0.35, 9, 10, 170, 3, '#b8482a'); p.poly([[-20, 44], [20, 44], [20, 54], [-20, 54]], '#3a2a2a', 4); p.poly([[-20, 146], [20, 146], [20, 158], [-20, 158]], '#3a2a2a', 4); },
  vara: (p) => { p.ol = 6; p.line([[0, 250], [0, -330]], '#c9a25e', 13); },
  peixe: (p) => { p.ol = 6; p.poly(suave([[70, 0], [30, 24], [-30, 18], [-62, 34], [-56, 0], [-62, -34], [-30, -18], [30, -24]]), '#ff9a5a', 7); p.poly(suave([[52, 8], [20, 20], [-20, 14], [0, 6]], 5), '#ffe2bc', 0); p.dot(42, -5, 5); },
  barquinho: (p) => { p.ol = 6; p.poly(suave([[74, -14], [50, 26], [-50, 26], [-74, -14], [0, -6]], 5), '#c9824a', 7); p.line([[0, -8], [0, -92]], '#7a4a2a', 7); p.poly([[8, -90], [56, -34], [8, -26]], '#fbf6ea', 6); },
};

// ---------- rosto: olhos ovais verticais, sobrancelha em traço e boca pequena; nada além disso ----------
const olho = (p, tipo, x, y, u, lado, look) => { const g = p.g, lx = x + look * 3.2 * u, lw = 3.5 * u, tampa = (yl, ry) => { g.save(); g.beginPath(); g.rect(x - 16 * u, yl, 32 * u, 30 * u); g.clip(); p.ell(lx, yl + ry * 0.1, 4.8 * u, ry, INK, 0); g.restore(); p.stroke([[x - 8.6 * u, yl + 0.5 * u], [x, yl - 0.2 * u], [x + 8.6 * u, yl + 0.5 * u]], lw); };
  switch (tipo) {
    case 'dot': p.ell(lx, y, 4.7 * u, 6.8 * u, INK, 0); break;
    case 'small': p.ell(lx, y, 3.7 * u, 5.4 * u, INK, 0); break;
    case 'lid': tampa(y - 3.4 * u, 9.6 * u); break;
    case 'slit': tampa(y + 1 * u, 5 * u); break;
    case 'happy': p.arc(x, y + 3.4 * u, 8 * u, 6.8 * u, 200, 340, 3.8 * u); break;
    case 'dash': p.stroke([[x - 8.4 * u, y + 1.4 * u], [x + 8.4 * u, y + 1.4 * u]], 3.8 * u); break;
    case 'spiral': { const s = []; for (let t = 1; t < 15; t++) s.push([x + Math.cos(t * 0.9) * t * 0.6 * u, y + Math.sin(t * 0.9) * t * 0.6 * u]); p.stroke(s, 2.6 * u); break; }
    case 'squeeze': p.stroke([[x + 6.4 * u * lado, y - 5.4 * u], [x - 6.4 * u * lado, y], [x + 6.4 * u * lado, y + 5.4 * u]], 3.8 * u); break;
    default: p.ell(x, y, 11.4 * u, 11.8 * u, BRANCO, 2.8 * u); p.ell(lx - lado * 1.4 * u, y + 0.6 * u, 3.1 * u, 4.3 * u, INK, 0); if (tipo === 'shockHalf') p.stroke([[x - 11 * u, y - 2 * u], [x + 11 * u, y - 2 * u]], 3 * u); } };
const MEIO = { dot: 'lid', small: 'lid', lid: 'slit', shock: 'shockHalf' }, FECHADO = { happy: 1, squeeze: 1 };
const rosto = (p, hx, hc, W, expr, gira, look, lid, C) => { const F = FACE[expr]; if (!F) throw new Error(`expressão desconhecida: "${expr}"`); const u = W / 100, ag = Math.abs(gira), fx = hx + gira * u, y0 = hc + 4, ex = (F.eye[0] === 'shock' ? 12.4 : 13.2) * u * (1 - ag * 0.008), sinal = Math.sign(gira);
  for (const s of [-1, 1]) { const longe = sinal && s === sinal ? 1 - ag * 0.006 : 1, x = fx + s * ex * longe; let k = F.eye[(gira ? s === sinal : s > 0) ? 1 : 0]; if (lid > 0 && !FECHADO[k]) k = lid >= 1 ? 'dash' : MEIO[k] ?? k;
    olho(p, k, x, y0, u, s, look); const [dI, dO] = F.brow, by = y0 - (C.fita || C.cab === 'chapeu' ? 15.5 : C.cab === 'mulher' || C.cab === 'tigela' ? 17.5 : 19.5) * u;
    if (C.sobr) continue; if (k === 'shock' || k === 'shockHalf') p.arc(x, by - 6 * u, 9 * u, 3 * u, 200, 340, 4 * u); else taper(p, [x - s * 8.5 * u, by + dI * u], [x + s * 8.5 * u * longe, by + dO * u], 5 * u, 2.6 * u, INK); }
  mouth(p, F.mouth, hx + gira * 1.12 * u, y0 + 20 * u, u);
  if (C.bigode) for (const s of [-1, 1]) taper(p, [hx + gira * 1.12 * u + s * 1.5 * u, y0 + 12.5 * u], [hx + gira * 1.12 * u + s * 15 * u, y0 + 15 * u], 5 * u, 1.8 * u, C.bigode);
  if (C.sobr) { const T = { stern: 9, determined: 10, angry: 13, sad: -10, scared: -8, pained: -6, shock: -4, proud: 2 }[expr] ?? 3, up = expr === 'shock' || expr === 'scared' ? 16 : 0; p.ol = 7.5; for (const s of [-1, 1]) { const x = fx + s * 14 * u, y = y0 - 22 * u - up; p.line([[x - s * 9 * u, y + T], [x + s * 1 * u, y - 4], [x + s * 9.5 * u, y + 5 - T * 0.4]], C.sobr, 11); } p.ol = 9; }
  if (expr === 'nervous') p.ell(hx + 40 * u * (sinal || 1), y0 - 22 * u, 3 * u, 5 * u, '#9fd4ff', 2 * u); };

// ---------- o boneco ----------
/** o: { expr, look, blink, facing, modo: 'pe'|'corre'|'lado'|'sentado', fase, dir, incl, cab (inclinação da cabeça), R, L: [dx, dy]
 *  da mão a partir do ombro (dx para fora), objR, objL: nome em OBJ, rotR, rotL, costas, react } */
export const boneco = (p0, g, k, o = {}, saida = null) => {
  if (!E[k]) throw new Error(`personagem desconhecido: "${k}" (acrescente a roupa dele em E: ${Object.keys(E).join(', ')})`);
  const p = p0.peca ? p0 : new PenC(g), C = E[k], B = CORPO[C.corpo], f = o.facing ?? 0, costas = !!o.costas, modo = o.modo ?? 'pe', ph = o.fase ?? 0, dois = Math.PI * 2, d = o.dir ?? 1;
  const lado = modo === 'lado', corre = lado || modo === 'corre', sent = modo === 'sentado', bob = corre ? -16 * Math.abs(Math.sin(dois * ph)) : 0;
  const hipY = sent ? SOLA - 70 : SOLA - B.leg + bob, shY = hipY - B.torso, comp = sent ? Math.min(0.3, 48 / B.leg) : corre ? Math.min(0.56, B.comp) : B.comp, hem = hipY + B.leg * comp, bal = corre ? 12 * Math.sin(dois * ph + 1) : 0;
  const { sw, hw } = B, gT = f * (lado ? 0.72 : 0.42), X = (dx, r = sw) => CX + r * Math.sin(Math.asin(cl(dx / r, -1, 1)) + gT), esc = (c, q = 0.72) => mul(c, [q, q * 0.95, q * 1.08]);
  p.ol = 9; p.rot = null;
  const inc = rad((o.incl ?? 0) + (corre ? 1.8 * Math.sin(dois * ph) : 0)), piv = [CX, hipY];
  // ---- braços: a mão vai ao ponto pedido (R, L); o ombro acompanha a borda do tronco ----
  const braco = (s) => { const T = (s > 0 ? o.R : o.L) ?? (corre ? [28 + 34 * Math.sin(dois * ph + (s > 0 ? 0 : Math.PI)), 96 - 74 * Math.sin(dois * ph + (s > 0 ? 0 : Math.PI))]   : [20, B.mao ?? 206]), n = Math.hypot(T[0], T[1]) || 1, q = Math.min(1, 215 / n);
    const m = [CX + s * (B.sw0 - 16) + s * T[0] * q, shY + 34 + T[1] * q], rO = C.haori ? sw + 7 : sw, a = [CX + s * rO * (s * f > 0 && !lado ? 0.95 + 0.03 * Math.abs(f) : 0.95 * Math.cos(gT)), shY + 40], D = Math.hypot(m[0] - a[0], m[1] - a[1]), Lm = B.mao ? B.mao * 1.02 : 206, Lt = cl(D * 1.03, Lm + 44 * sm(10, 110, a[1] - m[1]), 270), l1 = Lt * 0.52, l2b = Lt * 0.48, ux = (m[0] - a[0]) / (D || 1), uy = (m[1] - a[1]) / (D || 1), dd = Math.min(D, Lt - 1), t = sm(0.24, 0.62, D / Lt), x0 = cl((l1 * l1 - l2b * l2b + dd * dd) / (2 * dd || 1), 0, l1), x = lerp(dd * 0.52, x0, t), h = lerp(Lt * 0.49, Math.sqrt(Math.max(0, l1 * l1 - x0 * x0)), t);
    // o cotovelo prefere ficar para fora e para baixo; ao trocar de lado passa pelo meio (como um giro do braço), sem saltar
    const q2 = cl((-uy * s * 0.8 + ux * 0.55) / 0.971 / 0.42, -1, 1), w = 1.5 * q2 - 0.5 * q2 ** 3, ex = lerp(s * 0.64, -uy * w, t), ey = lerp(0.77, ux * w, t), j = [a[0] + ux * x + ex * h, a[1] + uy * x + ey * h]; return { a, j, m, s, P: membro(a, j, m) }; };
  const AR = braco(1), AL = braco(-1);
  if (saida) { saida.R = giro(AR.m, inc, piv); saida.L = giro(AL.m, inc, piv); saida.jR = giro(AR.j, inc, piv); saida.jL = giro(AL.j, inc, piv); saida.C = [...giro([CX + f * 5, shY - 14 - headBlob(C.seed, B.a, f).b * 0.92], inc, piv), B.a]; return; }
  const luva = (x, y, dx, dy, s, segura) => { const an = Math.atan2(dy, dx), pol = segura ? 0 : cl(0.55 - dy * 0.8), L = [[x + dx * 3, y + dy * 3, 22, 18.5, (an * 180) / Math.PI]]; if (pol > 0.12) { const tx = s * dy, ty = -s * dx; L.push([x + dx * 3 + tx * 17 * pol, y + dy * 3 + ty * 17 * pol, 11, 7.5, (Math.atan2(ty * 0.85 + dy * 0.5, tx * 0.85 + dx * 0.5) * 180) / Math.PI]); } p.bolas(L, LUVA); };
  const desBraco = (A, cor = MEMBRO) => { const [mx, my] = A.m, q = A.P[A.P.length - 3], l = Math.hypot(mx - q[0], my - q[1]) || 1, dx = (mx - q[0]) / l, dy = (my - q[1]) / l, nm = A.s > 0 ? o.objR : o.objL;
    p.oclTraco(A.P, 17, 0.55, 0, 9); p.oclElipse(mx + dx * 5, my + dy * 5 + 9, 34, 30, 0.34);
    p.tubos([[A.P, 17]], cor); if (nm) { const ol = p.ol; g.save(); g.translate(mx + dx * 6, my + dy * 6); g.rotate(rad((A.s > 0 ? o.rotR : o.rotL) ?? 0)); OBJ[nm](p, o); g.restore(); p.ol = ol; }
    luva(mx + dx * 5, my + dy * 5, dx, dy, A.s, !!nm); };
  const gira = (fn) => { g.save(); g.translate(piv[0], piv[1]); g.rotate(inc); g.translate(-piv[0], -piv[1]); fn(); g.restore(); };
  // ---- 0: braço de trás (só de perfil) ----
  const longe = lado ? (d > 0 ? AR : AL) : null; if (longe) gira(() => desBraco(longe, esc(MEMBRO, 0.86)));
  // ---- 1: pernas e pés ----
  const perna = (P, dir, cor) => { const [x, y] = P[P.length - 1]; p.tubos([[P, 17], [[[x - dir[0] * 2, y - dir[1] * 2], [x + dir[0] * 27, y + dir[1] * 27 + 1]], 18]], cor); };
  if (sent) { const S = suave([[CX + hw + 14, SOLA - 58], [CX + hw + 30, SOLA - 20], [CX + 40, SOLA - 5], [CX - 40, SOLA - 5], [CX - hw - 30, SOLA - 20], [CX - hw - 14, SOLA - 58]], 6); p.pecaV(S, C.roupa); p.contorno(S, 9); }
  else if (lado) for (const [q0, tras] of [[0.5, true], [0, false]]) { const q = dois * (ph + q0), s = ik2([CX, hipY], [CX + d * Math.cos(q) * 128, SOLA - 9 - Math.max(0, Math.sin(q)) * 96], B.leg * 0.53, B.leg * 0.53), j = s.j.reduce((m, v) => (d * v[0] > d * m[0] ? v : m)), l = Math.hypot(s.m[0] - j[0], s.m[1] - j[1]) || 1, vx = (s.m[0] - j[0]) / l, vy = (s.m[1] - j[1]) / l;
      let e = [d * 0.35 + vy * d * 0.65, -vx * d * 0.65]; const n = Math.hypot(...e) || 1; perna(membro([CX, hipY], j, s.m, 0.45), [e[0] / n, e[1] / n], tras ? esc(MEMBRO, 0.8) : MEMBRO); }
  else for (const s of [-1, 1]) { const up = modo === 'corre' ? Math.max(0, Math.sin(dois * (ph + (s > 0 ? 0.5 : 0)))) : 0, fx = CX + s * (34 + up * 10), fy = SOLA - 9 - up * 100; perna(membro([CX + s * 26, hipY - 10], [CX + s * (34 + up * 26), (hipY + fy) / 2 - up * 16], [fx, fy], 0.45), [s, 0], MEMBRO); }
  // ---- parte de cima (gira no quadril) ----
  g.save(); g.translate(piv[0], piv[1]); g.rotate(inc); g.translate(-piv[0], -piv[1]);
  const casacoAtras = costas && C.haori, cor = casacoAtras ? C.haori : C.roupa, esp = (R, b = 0) => suave([...R.map(([x, y, q = 0]) => [CX + x + bal * q, y]), ...R.slice().reverse().map(([x, y, q = 0]) => [CX - x + bal * q, y])], 6);
  // ---- 2: saia do quimono ----
  const L = hem - hipY, kx = (y) => lerp(1, hw / sw, sm(0, 0.9, (y - hipY) / L)), dobras = [-0.62, 0.1, 0.66];
  const frente = linha([[X(-16), hipY - 22], [X(-17) + bal * 0.1, hipY + L * 0.25], [X(-18) + bal * 0.3, hipY + L * 0.55], [CX + (X(-22) - CX) * hw / sw + bal * 0.7, hem + 12]]); // abertura da frente do quimono
  if (!C.nu) { const SA = esp([[sw * 0.74, hipY - 20], [lerp(sw, hw, 0.6), hipY + L * 0.2, 0.05], [hw * 0.955, hipY + L * 0.6, 0.25], [hw, hem - 10, 0.5], [hw * 0.86, hem + 5, 0.8], [hw * 0.38, hem + 11, 1]]);
    p.pecaV(SA, C.roupa); p.det(SA, () => {
      if (C.listra) for (let i = -4; i <= 4; i++) p.stroke(linha([[X(sw * Math.sin(i * 0.33)), hipY - 20], [CX + (X(sw * Math.sin(i * 0.33)) - CX) * kx(hipY + L * 0.5) + bal * 0.2, hipY + L * 0.5], [CX + (X(sw * Math.sin(i * 0.33)) - CX) * hw / sw + bal, hem + 14]]), 7, C.listra);
      if (C.ponto) for (let y = hipY + 12, r = 0; y < hem + 14; y += 38, r++) for (let i = -4; i <= 4; i++) { const t = (i + (r % 2) * 0.5) * 0.36 + gT; if (Math.abs(t) < 1.4) p.ell(CX + sw * kx(y) * Math.sin(t) + bal * sm(hipY, hem, y), y, 6 * Math.cos(t) + 1.5, 6, C.ponto, 0); }
      p.stroke(frente, 5, esc(C.roupa, 0.6)); });
    for (const q of dobras) p.prega(linha([[X(sw * q * 0.8), hipY + 16], [CX + (X(sw * q * 0.9) - CX) * kx(hipY + L * 0.5) + bal * 0.3, hipY + L * 0.55], [CX + (X(sw * q) - CX) * hw / sw + bal * 0.8, hem + 6]]), 7, `rgba(${OC},0.2)`);
    p.contorno(SA, 10); }
  // ---- 3: tronco (cápsula; a altura não muda em nenhum giro) ----
  const TO = esp([[sw * 0.48, shY - 5], [sw * 0.86, shY + 12], [sw * 0.99, shY + 50], [sw, shY + B.torso * 0.5], [sw * 1.035, hipY - 48], [sw * 0.98, hipY - 10], [sw * 0.74, hipY + 12], [sw * 0.3, hipY + 20]]);
  if (!C.nu && !(C.haori && !costas)) p.oclTraco(linha([[CX - sw * 0.98, hipY - 16], [CX - sw * 0.72, hipY + 12], [CX, hipY + 21], [CX + sw * 0.72, hipY + 12], [CX + sw * 0.98, hipY - 16]]), 22, 0.62, 0, 8);
  p.peca(TO, C.roupa, 'tronco');
  const fy0 = hipY - 65, fy1 = hipY - 23, arcoF = (y, k = 1) => linha([[CX - sw - 14, y - 5 * k], [CX - sw * 0.5, y], [CX, y + 2 * k], [CX + sw * 0.5, y], [CX + sw + 14, y - 5 * k]]);
  p.det(TO, () => {
    if (C.listra) for (let i = -4; i <= 4; i++) { const x = X(sw * Math.sin(i * 0.33)); p.stroke([[x, shY - 10], [x, hipY + 26]], 7, C.listra); }
    if (C.ponto) for (let y = shY + 24, r = 0; y < hipY + 20; y += 38, r++) for (let i = -4; i <= 4; i++) { const t = (i + (r % 2) * 0.5) * 0.36 + gT; if (Math.abs(t) < 1.4) p.ell(CX + sw * Math.sin(t), y, 6 * Math.cos(t) + 1.5, 6, C.ponto, 0); }
    if (C.rem && !costas) { g.save(); g.translate(X(-30), hipY - 88); g.rotate(-0.12); p.poly([[-18, -17], [18, -17], [18, 17], [-18, 17]], C.rem, 4); for (const q of [-10, 0, 10]) { p.stroke([[q, -22], [q, -13]], 3); p.stroke([[q, 13], [q, 22]], 3); } g.restore(); }
    if (C.nu) { for (const s of [-1, 1]) p.stroke([[X(s * 44), shY + 66], [X(s * 14), shY + 70]], 5, '#cfc6da'); return; }
    if (!costas) { const nk = Math.min(40, sw * 0.5), V = [[X(-nk), shY - 14], [X(nk), shY - 14], [X(2), shY + 74]]; p.poly(V, k === 'monge' ? '#fbf6ea' : BRANCO, 0);
      p.oclTraco(linha([[X(-nk), shY - 14], [X(-nk * 0.3), shY + 34], [X(2), shY + 60]]), 20, 0.3, 0, 5); p.band(linha([[X(-nk), shY - 16], [X(-nk * 0.42), shY + 30], [X(3), shY + 62]]), C.gola, 19, 4);
      p.oclTraco(linha([[X(nk), shY - 14], [X(nk * 0.3), shY + 44], [X(-44), hipY - 62]]), 20, 0.3, 0, 5); p.band(linha([[X(nk), shY - 16], [X(nk * 0.35), shY + 40], [X(-46), hipY - 58]]), C.gola, 19, 4); }
    else p.stroke([[X(0), shY], [X(0), hipY]], 4.5, esc(cor, 0.7));
    p.oclTraco(arcoF(fy1), 12, 0.5, 0, 5); p.poly([...arcoF(fy0), ...arcoF(fy1).reverse()], C.faixa, 5); p.stroke(arcoF(fy0 + 14), 3, esc(C.faixa, 0.82)); });
  p.vinco?.(arcoF(fy0 + 5), 11, 0, 0.6, 0.5, TO); p.vinco?.(arcoF(fy1 - 5), 11, 0, -0.6, 0.5, TO);
  p.contorno(TO, 11);
  if (!C.nu && !sent && !casacoAtras) { if (!costas) { const x = X(sw * 0.5), T2 = suave([[x - 9, fy0 + 26], [x + 9, fy0 + 27], [x + 12 + bal * 0.5, hipY + 14], [x + 10 + bal * 0.5, hipY + 21], [x - 11 + bal * 0.5, hipY + 19], [x - 11 + bal * 0.5, hipY + 12]], 5); p.oclTraco([[x, fy0 + 30], [x + bal * 0.5, hipY + 14]], 20, 0.36, 0, 5); p.peca(T2, C.faixa); p.contorno(T2, 6); }
    else { const no = suave([[CX + 38, fy0 - 2], [CX + 44, fy0 + 24], [CX + 34, fy1 + 10], [CX - 34, fy1 + 10], [CX - 44, fy0 + 24], [CX - 38, fy0 - 2], [CX, fy0 + 6]], 6); p.oclTraco([[CX - 30, fy1 + 4], [CX + 30, fy1 + 4]], 22, 0.45, 0, 7); p.peca(no, mul(C.faixa, [0.94, 0.92, 0.95]), 'esfera'); p.contorno(no, 7); p.stroke([[CX, fy0 + 10], [CX, fy1 + 6]], 4, esc(C.faixa, 0.6)); } }
  // casaco (haori): segue a mesma cápsula, aberto na frente
  if (C.haori && !sent) { const hs = sw + 9, hb = hw + 7, y1 = hipY + B.leg * 0.43, F = [[hs * 0.5, shY - 9], [hs * 0.87, shY + 9], [hs, shY + 50], [hs, shY + B.torso * 0.52], [hs * 1.07, hipY - 30], [lerp(hs * 1.07, hb, 0.62), hipY + 26, 0.3], [hb, y1 - 12, 0.8], [hb * 0.96, y1 + 4, 1]], perfilC = (v) => (v < 0.2 ? 0.8 * (1 - v / 0.2) ** 1.5 : v > 0.95 ? -0.3 : 0.05);
    const SIL = [...linha(F.map(([x, y, q = 0]) => [CX + x + bal * q, y])), ...linha(F.map(([x, y, q = 0]) => [CX - x + bal * q, y])).reverse()];
    if (costas) { p.oclTraco([[CX - hb + bal, y1], [CX + hb + bal, y1]], 26, 0.5, 0, 10); p.peca(SIL, C.haori, '', { ny: perfilC, brilho: true }); p.det(SIL, () => { p.stroke([[CX, shY], [CX + bal * 0.5, y1 + 10]], 5, esc(C.haori, 0.68)); p.band([[CX - 230, y1 - 8], [CX + 230, y1 - 8]], C.barra, 24, 0); }); for (const q of [-0.5, 0.52]) p.prega(linha([[CX + hs * q, hipY - 40], [CX + hb * q * 1.05 + bal, y1 + 2]]), 7, `rgba(${OC},0.22)`); p.contorno(SIL, 11); }
    else { const RO = [[X(-sw * 0.7), hipY - 16], [X(sw * 0.7), hipY - 16], [X(sw * 0.7), hipY + 44], [X(-sw * 0.7), hipY + 44]], w1 = lerp(sw, hw, 0.6); p.peca(RO, C.roupa, '', { ny: () => 0.12, borda: [[CX - sw, hipY - 16], [CX + sw, hipY - 16], [CX + w1, hipY + 44], [CX - w1, hipY + 44]], brilho: true }); p.det(RO, () => p.stroke(frente, 5, esc(C.roupa, 0.6))); p.oclTraco([[X(-sw * 0.6), hipY - 20], [X(sw * 0.6), hipY - 20]], 13, 0.55, 0, 3);
    for (const s of [-1, 1]) { const lap = linha([[X(s * 17, hs), shY - 13], [X(s * 24, hs), shY + 56], [X(s * 31, hs), hipY - 34], [CX + (X(s * 44, hs) - CX) * 1.06 + bal * 0.7, y1 + 6]]), fora = linha(F.map(([x, y, q = 0]) => [CX + s * x + bal * q, y])), PN = [...lap, ...fora.slice().reverse()];
      p.oclTraco(lap, 24, 0.6, 0, 4); p.peca(PN, C.haori, '', { ny: perfilC, borda: SIL, brilho: true }); p.det(PN, () => p.band([[CX - 230, y1 - 8], [CX + 230, y1 - 8]], C.barra, 24, 0)); p.contorno(PN, 9, 0.3); p.band(lap.map(([x, y]) => [x + s * 5, y]), C.barra, 13, 3.5); p.semBrilho(lap.map(([x, y]) => [x + s * 6, y]), 24); } } }
  // ---- 4: cabeça ----
  const a = B.a, b = a * 0.955, W = 2 * a, b0 = headBlob(C.seed, a, f).b, hx = CX + f * 5, hc = shY - 14 - b0 * 0.92, topo = hc - b, rot = f * (lado ? 16 : 10.5), c2 = C.cor, brancoC = c2 === GRIS || C.cab === 'avo', fioC = brancoC ? mul(c2, [0.8, 0.79, 0.86]) : mix(c2, '#ffffff', 0.3);
  p.oclElipse(CX + f * 6, shY + 8, a * 0.84, 46, 0.62, 0.6);
  g.save(); g.translate(hx, hc + b0); g.rotate(rad(o.cab ?? 0)); g.translate(-hx, -(hc + b0));
  const hp = blobPts(hx, hc, { a, b, nTop: 2.03, nBot: 2.12, egg: -0.035, asym: 0.012 * f, rot: 0, noise: 0.0035, seed: C.seed }, 84), esfera = (q = 0) => ({ cx: hx, cy: hc, a: a + q, b: b + q });
  const no = (x, y, s) => { p.ell(x, y, 33 * s, 27 * s, c2, 8); p.stroke(linha([[x - 20 * s, y - 6 * s], [x - 4 * s, y - 14 * s], [x + 14 * s, y - 10 * s]]), 3.2, fioC); p.poly(suave([[x + 22 * s, y - 20 * s], [x + 36 * s, y - 48 * s], [x + 12 * s, y - 40 * s], [x, y - 50 * s], [x - 12 * s, y - 40 * s], [x - 36 * s, y - 48 * s], [x - 22 * s, y - 20 * s]], 5), c2, 7); p.band([[x - 21 * s, y - 16 * s], [x + 21 * s, y - 16 * s]], '#c2562f', 9 * s, 3); };
  const birote = (q) => { p.ell(hx - rot * 0.7, topo - 16, 52 * q, 40 * q, c2, 8); for (const r of [0.72, 0.42]) p.arc(hx - rot * 0.7, topo - 12, 50 * q * r, 38 * q * r, 205, 320, 3.4, fioC); if (C.cab === 'mulher') { p.line([[hx - 72, topo - 42], [hx + 72, topo - 4]], '#e8c06a', 7); p.ell(hx + 77, topo - 2, 11, 11, '#e2453c', 5); } };
  const laco = (x, y, s) => { p.poly(suave([[x, y - 8], [x + s * 26, y - 30], [x + s * 38, y - 16], [x + s * 20, y + 1], [x + s * 36, y + 22], [x + s * 20, y + 30], [x - s * 1, y + 9]], 5), C.fita ?? c2, 6); };
  const atras = () => { if (C.cab === 'coque') no(hx + 3 - rot * 0.5, topo - 8, 1); if (C.cab === 'coquinho') no(hx + 3 - rot * 0.5, topo - 4, 0.82); if (C.cab === 'avo') birote(0.92); if (C.cab === 'mulher') birote(1.02); };
  p.esc = !brancoC && C.cab !== 'lenco'; if (!costas) { atras(); if (C.cab === 'lenco') p.poly(suave([[hx + 0.9 * a, hc - 40], [hx + 1.2 * a, hc - 34], [hx + 1.36 * a, hc + 6], [hx + 1.2 * a, hc + 26], [hx + 1.1 * a, hc - 6], [hx + 0.92 * a, hc - 12]], 5), c2, 7); }
  p.esc = false; p.peca(hp, BRANCO, 'esfera', esfera()); p.contorno(hp, 12, 0.36); p.esc = !brancoC && C.cab !== 'lenco';
  // cabelo: uma calota com volume próprio, um pouco maior que a cabeça; a franja faz sombra na testa
  const arcoFora = (q, yd, ye = yd, kd = 1, ke = 1) => { const H = b + q, an2 = (y) => Math.asin(cl((y * b) / H, -0.98, 0.98)), t0 = an2(yd), t1 = -Math.PI - an2(ye), P = []; for (let i = 0; i <= 24; i++) { const v = i / 24, t = lerp(t0, t1, v), e = lerp(-2, q, Math.min(lerp(kd, 1, sm(0, 0.3, v)), lerp(ke, 1, sm(0, 0.3, 1 - v)))); P.push([hx + (a + e) * Math.cos(t), hc + (b + e) * Math.sin(t)]); } return P; };
  const calota = ({ y, ate, abre = 0.82, onda = 0, dentes = 8, arco = 12, folga = 6 }) => { const yF = topo + y * 2 * b, vF = (yF + arco * 0.9 - hc) / b, xi = (s) => hx + s * a * (abre + s * f * 0.07), kF = (s) => (ate > vF ? sm(12.5, 18.5, a + folga - a * (abre + s * f * 0.07)) : 1), at = (s) => lerp(Math.min(vF, ate), ate, kF(s)), yE = hc + at(-1) * b, yD = hc + at(1) * b, IN = []; if (yE > yF + 26) IN.push([xi(-1) - 9, yE], [xi(-1), lerp(yE, yF, 0.5)]); for (let i = 0; i <= dentes; i++) { const u = (i / dentes) * 2 - 1; const ks = kF(u < 0 ? -1 : 1), xr = lerp(a * Math.sqrt(Math.max(0, 1 - vF * vF)) - 3, a * (abre - 0.05), ks); IN.push([hx + u * xr + f * 8 * lerp(1 - u * u, 1, ks), yF + (i % 2 ? onda : 0) + arco * u * u]); } if (yD > yF + 26) IN.push([xi(1), lerp(yD, yF, 0.5)], [xi(1) + 9, yD]);
    const CA = [...arcoFora(folga, at(1), at(-1), kF(1), kF(-1)), ...linha(IN, 5)]; p.det(hp, () => p.oclTraco(linha(IN, 5), 15, brancoC ? 0.2 : 0.3, 0, 7)); p.peca(CA, c2, 'esfera', esfera(folga)); p.det(CA, () => { for (const [r, q] of [[0.93, 34], [0.8, 30], [0.67, 24]]) { const yy = hc - b * r; if (yy < yF - 8) p.arc(hx + f * 8, hc, a * r, b * r, -90 - q, -90 + q, 3.4, fioC); } if (C.ponto2) for (let i = 0; i < 11; i++) p.ell(hx - 104 + i * 21 + f * 8, topo + 14 + ((i * 7) % 3) * 17 + Math.abs(i - 5) * 3.4, 6, 6, C.ponto2, 0); }); p.risco(CA, 8.5); };
  const nuca = (ate) => { const yl = hc + ate * b, x1 = a * Math.sqrt(Math.max(0, 1 - ate * ate)), CA = [...arcoFora(6, ate), ...linha([[hx - x1, yl], [hx - x1 * 0.5, yl + 13], [hx, yl + 8], [hx + x1 * 0.5, yl + 14], [hx + x1, yl]], 5)]; p.det(hp, () => p.oclTraco([[hx - x1, yl + 6], [hx + x1, yl + 6]], 15, 0.24, 0, 6)); p.peca(CA, c2, 'esfera', esfera(6)); p.det(CA, () => { for (let i = -2; i <= 2; i++) if (C.cab !== 'lenco') p.stroke(linha([[hx + i * 15, topo + 24 + Math.abs(i) * 4], [hx + i * 34, hc - 6], [hx + i * 37, yl - 14]]), 3.4, fioC); if (C.ponto2) for (let i = 0; i < 16; i++) p.ell(hx - 96 + (i % 6) * 38, topo + 30 + Math.floor(i / 6) * 44 + (i % 2) * 16, 6, 6, C.ponto2, 0); }); p.risco(CA, 8.5); };
  if (costas) { const N = { coque: 0.5, coquinho: 0.62, curto: 0.62, tigela: 0.72, mulher: 0.7, avo: 0.66, lenco: 0.5, chapeu: 0.6 }[C.cab]; if (N) nuca(N); atras(); }
  else { const N = { coque: { y: 0.115, ate: 0.36, abre: 0.88, arco: 9 }, coquinho: { y: 0.18, ate: -0.2, abre: 0.88, onda: 5 }, curto: { y: 0.21, ate: 0.02, abre: 0.84, onda: 9, arco: 8 }, tigela: { y: 0.3, ate: 0.36, abre: 0.83, arco: 8 }, mulher: { y: 0.165, ate: 0.4, abre: 0.84, arco: 40 }, avo: { y: 0.17, ate: 0.24, abre: 0.87, arco: 24 }, lenco: { y: 0.28, ate: -0.1, abre: 0.93, arco: 10 }, chapeu: { y: 0.2, ate: 0.1, abre: 0.86 } }[C.cab]; if (N) calota(N); }
  p.esc = false;
  if (C.fita) { const y = topo + 0.235 * 2 * b, F2 = linha([[hx - a - 12, y + 6], [hx - a * 0.5, y - 1], [hx + f * 8, y - 3], [hx + a * 0.5, y - 1], [hx + a + 12, y + 6]]); if (!costas) laco(hx + (f < -0.4 ? -1 : 1) * a * 0.97, y + 3, f < -0.4 ? -1 : 1); p.det(blobPts(hx, hc, { a: a + 5, b: b + 5, nTop: 2.03, nBot: 2.12, egg: -0.035, asym: 0.012 * f, rot: 0, noise: 0.0035, seed: C.seed }, 84), () => { p.oclTraco(F2, 20, 0.26, 0, 6); p.band(F2, C.fita, 21, 4.5); }); if (costas) { laco(hx - 5, y, 1); laco(hx + 5, y, -1); p.ell(hx, y, 13, 13, C.fita, 6); } }
  if (!costas) {
    if (!p.relevo) rosto(p, hx, hc, W, o.expr ?? 'neutral', rot, o.look ?? 0, o.blink ?? 0, C);
    if (C.barba) { const fx = hx + rot * 1.1 * a / 50, BA = suave([[fx + 34, hc + 0.61 * b], [fx + 25, hc + 1.02 * b], [fx + 5, hc + 1.42 * b], [fx - 20, hc + 1.06 * b], [fx - 34, hc + 0.61 * b], [fx, hc + 0.68 * b]], 6); p.oclTraco([[fx, hc + 0.8 * b], [fx + 2, hc + 1.3 * b]], 44, 0.36, 0, 9); p.peca(BA, C.barba); p.contorno(BA, 8, 0.2); for (const q of [-13, 0, 12]) p.stroke(linha([[fx + q, hc + 0.76 * b], [fx + q * 0.8, hc + 0.96 * b], [fx + q * 0.4 + 2, hc + 1.16 * b]]), 3, fioC); }
  }
  if (C.toalha) { const y = topo - 2; p.oclTraco([[hx - 78, y + 26], [hx + 78, y + 26]], 18, 0.3, 0, 6); const TL = suave([[hx + 84, y - 18], [hx + 90, y + 18], [hx, y + 30], [hx - 90, y + 18], [hx - 84, y - 18], [hx, y - 28]], 6); p.peca(TL, '#fdfcff'); p.det(TL, () => { p.stroke(linha([[hx - 90, y + 2], [hx, y + 9], [hx + 90, y + 2]]), 5, '#8fb4d8'); p.band([[hx + 40, y - 34], [hx + 45, y + 36]], '#e2543c', 10, 0); }); p.contorno(TL, 9); }
  if (C.cab === 'chapeu') { const y = topo + 42, x = hx + f * 4, CH = suave([[x + 172, y + 12], [x + 96, y + 30], [x, y + 37], [x - 96, y + 30], [x - 172, y + 12], [x - 74, y - 58], [x, y - 92], [x + 74, y - 58]], 6); p.det(hp, () => p.oclTraco(linha([[x - 120, y + 26], [x, y + 36], [x + 120, y + 26]]), 30, 0.4, 0, 12)); p.peca(CH, '#e3c17c', '', { ny: (v) => (v > 0.86 ? -0.5 : 0.62 - 0.25 * v) }); p.det(CH, () => { for (let i = -5; i <= 5; i++) p.stroke([[x + i * 5, y - 82], [x + i * 37, y + 32 - Math.abs(i) * 3]], 3, '#b28a48'); for (const [w, h, q] of [[116, 22, 8], [66, 14, -26]]) p.arc(x, y + q - 12, w, h, 10, 170, 3, '#b28a48'); }); p.contorno(CH, 10, 0.25); }
  const RX = p.relevo ? [] : [].concat(o.react ?? []), u = W / 100;
  if (!costas) { if (RX.includes('gota')) { const x = hx + 0.62 * W, y = hc - 0.3 * b; p.poly(suave([[x, y - 40], [x + 20, y + 6], [x, y + 28], [x - 20, y + 6]], 6), '#9fd4ff', 7); p.ell(x - 7, y + 6, 5, 9, '#ffffff', 0); }
    if (RX.includes('veia')) { const x = hx - 0.33 * W, y = hc - 0.62 * b; for (const [q, r] of [[-1, -1], [1, -1], [1, 1], [-1, 1]]) p.arc(x + q * 18, y + r * 18, 17, 17, q < 0 ? (r < 0 ? 0 : 270) : (r < 0 ? 90 : 180), q < 0 ? (r < 0 ? 90 : 360) : (r < 0 ? 180 : 270), 9, '#e2453c'); }
    if (RX.includes('lagrimas')) for (const s of [-1, 1]) { const x = hx + rot * u + s * 13.5 * u; p.poly(suave([[x + 7, hc + 14], [x + 13, hc + 60], [x, hc + 78], [x - 13, hc + 60], [x - 7, hc + 14]], 5), '#8fd0ff', 5); } }
  g.restore();
  // ---- 5: braços, mãos e objetos, sempre por cima ----
  for (const A of [AR, AL]) if (A !== longe) desBraco(A);
  g.restore();
};
