// Biblioteca de efeitos: cartões desenhados em canvas, no mesmo formato dos personagens ({ key, dw, dh, res, draw }). Código nosso.
// Tudo é função pura do tempo, de dois tipos:
//   contínuos, recebem s = segundos (use f / 30): energia, raio, relampago, fogo, fumaca, aura, brilhos, velocidade
//   de uma vez, recebem pr = progresso 0..1 do efeito: explosao, poeira, impacto, onda
// Na cena: const c = energia(f / 30, 1); push({ id: 'ki', ...c, ...noPonto(c, ANCORA.energia, [x, y, z], escala, cam), glow: true })
//   glow = entra no brilho (bloom): energia, raio, relâmpago, fogo, explosão, aura, brilhos. Fumaça, poeira e onda não.
//   Efeito que sai da mão: ponto = noMundo(ator, cam, maoDe(chave, opções, 'R')), de figura.js.
// Quadro de impacto (IMPACTOS) e clarão (FLASHES) ficam no story.js: no máximo 3 por segundo, somados (fotossensibilidade).
// A cor é livre ({ cor }), mas aura dourada com cabelo espetado imita personagem protegido: não usar.
import { INK, Pen } from './toonbase.js';

const hx = (h) => { const n = parseInt(h.slice(1), 16); return [n >> 16, (n >> 8) & 255, n & 255]; };
const rgba = (h, a) => { const [r, g, b] = hx(h); return `rgba(${r},${g},${b},${a})`; };
/** clareia (k > 0, mistura com branco) ou escurece (k < 0, mistura com preto) uma cor #rrggbb */
export const tom = (h, k) => '#' + hx(h).map((v) => Math.round(k >= 0 ? v + (255 - v) * k : v * (1 + k)).toString(16).padStart(2, '0')).join('');
const rn = (i) => { const x = Math.sin(i * 127.1 + 311.7) * 43758.5453; return x - Math.floor(x); };
const cl = (x, a = 0, b = 1) => Math.max(a, Math.min(b, x));
const eo = (x) => 1 - (1 - cl(x)) ** 3; // começa rápido e assenta
let OFF = null;
/** desenha numa camada à parte e aplica UMA opacidade no conjunto (sem aparecer contorno por dentro ao sumir) */
const grupo = (g, a, fn) => {
  if (a <= 0.003) return;
  if (a >= 0.997) { fn(g, null); return; }
  const W = g.canvas.width, H = g.canvas.height;
  if (!OFF || OFF.width < W || OFF.height < H) { OFF = document.createElement('canvas'); OFF.width = Math.max(W, OFF?.width ?? 0); OFF.height = Math.max(H, OFF?.height ?? 0); }
  const o = OFF.getContext('2d'); o.setTransform(1, 0, 0, 1, 0, 0); o.clearRect(0, 0, W, H); o.setTransform(g.getTransform());
  const pp = new Pen(o); fn(o, pp);
  g.save(); g.setTransform(1, 0, 0, 1, 0, 0); g.globalAlpha *= a; g.drawImage(OFF, 0, 0, W, H, 0, 0, W, H); g.restore();
};
/** bolas unidas numa nuvem de desenho: contorno só por fora, sombra embaixo à direita e luz em cima à esquerda */
const nuvem = (p, bolas, cor, ol = 7) => {
  const esc = tom(cor, -0.16);
  for (const [x, y, r] of bolas) p.ell(x, y, r, r * 0.86, esc, ol);
  for (const [x, y, r] of bolas) p.ell(x, y, Math.max(1, r - ol * 0.5), Math.max(1, r * 0.86 - ol * 0.5), esc, 0);
  for (const [x, y, r] of bolas) p.ell(x - r * 0.12, y - r * 0.14, r * 0.8, r * 0.7, cor, 0);
};
/** contorno de chama: liga os pontos com curvas abauladas para fora, com pontas e vales afiados */
const curva = (C, bojo = 0.14) => {
  const out = [];
  for (let i = 0; i < C.length - 1; i++) {
    const [ax, ay] = C[i], [bx, by] = C[i + 1], cx = (ax + bx) / 2 + (by - ay) * bojo, cy = (ay + by) / 2 - (bx - ax) * bojo;
    for (let k = 0; k < 8; k++) { const t = k / 8; out.push([(1 - t) ** 2 * ax + 2 * (1 - t) * t * cx + t * t * bx, (1 - t) ** 2 * ay + 2 * (1 - t) * t * cy + t * t * by]); }
  }
  out.push(C[C.length - 1]); return out;
};

/** ponto de cada efeito que deve ficar em cima do alvo (em unidades de desenho do cartão) */
export const ANCORA = { energia: [350, 350], raio: [150, 350], relampago: [350, 30], fogo: [350, 960], fumaca: [500, 1050],
  explosao: [600, 700], poeira: [800, 640], impacto: [550, 550], aura: [450, 1300], onda: [800, 300], brilhos: [400, 400] };

/** posição do cartão para que o ponto ANCORA dele caia no ponto P do mundo. O cartão nasce da base e gira para a câmera:
 *  passe cam = posição da câmera para acertar o lado; sem cam, supõe a câmera olhando ao longo do eixo z. */
export const noPonto = (c, [ax, ay], P, s = 1, cam = null) => {
  const SU = 0.00225, ox = (ax - c.dw / 2) * SU * s, oy = (c.dh - ay) * SU * s;
  let rx = 1, rz = 0;
  if (cam) { const dx = cam[0] - P[0], dz = cam[2] - P[2], L = Math.hypot(dx, dz) || 1; rx = dz / L; rz = -dx / L; }
  return { x: P[0] - ox * rx, y: P[1] - oy, z: P[2] - ox * rz, scale: s };
};

// ---------- energia em camadas (esfera de poder) ----------
/** desenha a energia com centro (cx, cy) e raio R direto num canvas (serve também para desenhar energia dentro de outro cartão).
 *  o: { cor, suga (partículas entrando: carregando) } */
export const drawEnergia = (g, cx, cy, R, s, o = {}) => {
  if (R < 2) return;
  const cor = o.cor ?? '#4ac8f0', claro = tom(cor, 0.72), escuro = tom(cor, -0.6);
  g.save(); g.lineCap = 'round';
  const h = g.createRadialGradient(cx, cy, R * 0.4, cx, cy, R * 2.1);
  h.addColorStop(0, rgba(cor, 0.6)); h.addColorStop(0.5, rgba(cor, 0.2)); h.addColorStop(1, rgba(cor, 0));
  g.fillStyle = h; g.beginPath(); g.arc(cx, cy, R * 2.1, 0, 7); g.fill();
  for (let i = 0; i < 16; i++) { // partículas: entrando (carga) ou saindo
    const ph = (s * (o.suga ? 1.4 : 0.9) + rn(i)) % 1, u = o.suga ? 1 - ph : ph, ang = rn(i + 40) * 6.283 + s * 0.6;
    const d = R * (1.05 + u), x = cx + Math.cos(ang) * d, y = cy + Math.sin(ang) * d;
    g.globalAlpha = Math.sin(Math.PI * ph); g.fillStyle = claro; g.beginPath(); g.arc(x, y, R * 0.05 * (1 + rn(i + 9)), 0, 7); g.fill();
    if (o.suga) { g.strokeStyle = rgba(claro, 0.7); g.lineWidth = R * 0.03; g.beginPath(); g.moveTo(x, y); g.lineTo(x + Math.cos(ang) * R * 0.28, y + Math.sin(ang) * R * 0.28); g.stroke(); }
  }
  g.globalAlpha = 1;
  const pul = 1 + 0.04 * Math.sin(s * 30), b = g.createRadialGradient(cx - R * 0.2, cy - R * 0.25, R * 0.05, cx, cy, R * pul);
  b.addColorStop(0, '#ffffff'); b.addColorStop(0.35, claro); b.addColorStop(0.8, cor); b.addColorStop(1, rgba(cor, 0.85));
  g.fillStyle = b; g.beginPath(); g.arc(cx, cy, R * pul, 0, 7); g.fill();
  for (let k = 0; k < 5; k++) { // redemoinho por dentro
    const ang = k * Math.PI / 5 + s * (k % 2 ? 1.7 : -2.3), ph = s * 10 + k * 1.3;
    g.save(); g.translate(cx, cy); g.rotate(ang); g.strokeStyle = 'rgba(255,255,255,0.85)'; g.lineWidth = R * 0.07;
    g.beginPath(); g.ellipse(0, 0, R * 0.9, R * 0.3, 0, ph % 6.283, (ph % 6.283) + 2.1); g.stroke(); g.restore();
  }
  g.fillStyle = 'rgba(255,255,255,0.9)'; g.beginPath(); g.ellipse(cx - R * 0.32, cy - R * 0.36, R * 0.2, R * 0.12, -0.6, 0, 7); g.fill();
  g.strokeStyle = rgba(escuro, 0.8); g.lineWidth = Math.max(3, R * 0.045); g.beginPath(); g.arc(cx, cy, R * pul, 0, 7); g.stroke();
  const fr = Math.floor(s * 10); // faíscas na borda, trocam a cada 3 quadros
  g.strokeStyle = '#ffffff'; g.lineWidth = Math.max(2, R * 0.035);
  for (let i = 0; i < 3; i++) {
    const a0 = rn(fr * 7 + i) * 6.283; g.beginPath(); g.moveTo(cx + Math.cos(a0) * R * 0.95, cy + Math.sin(a0) * R * 0.95);
    for (let j = 1; j <= 4; j++) { const d = R * (0.95 + 0.17 * j), a = a0 + (rn(fr * 13 + i * 5 + j) - 0.5) * 0.5; g.lineTo(cx + Math.cos(a) * d, cy + Math.sin(a) * d); }
    g.stroke();
  }
  g.restore();
};
export const energia = (s, forca = 1, o = {}) => ({ key: `fx|en|${Math.round(s * 30)}|${Math.round(forca * 40)}|${o.cor ?? ''}|${o.suga ? 1 : 0}`,
  dw: 700, dh: 700, res: 0.7, draw: (p, g) => drawEnergia(g, 350, 350, 120 * cl(forca, 0, 1.3), s, o) });

// ---------- raio (energia disparada em linha) ----------
/** comp 0..1 = quanto do raio já saiu; o: { cor, some (0..1, apagando) }. Sai do ponto ANCORA.raio para a direita. */
export const raio = (s, comp = 1, o = {}) => ({ key: `fx|ra|${Math.round(s * 30)}|${Math.round(comp * 60)}|${o.cor ?? ''}|${Math.round((o.some ?? 0) * 20)}`,
  dw: 2400, dh: 700, res: 0.55, draw: (p, g) => {
    const cor = o.cor ?? '#4ac8f0', claro = tom(cor, 0.7), cy = 350, x0 = 150, L = x0 + 1950 * cl(comp), a = 1 - (o.some ?? 0);
    if (a <= 0 || comp <= 0) return;
    g.save(); g.globalAlpha = a;
    const W = (x) => Math.min(1, 0.5 + (x - x0) / 500); // afina perto das mãos
    const camada = (w, fill, ph) => {
      const wob = 1 + 0.06 * Math.sin(s * 40 + ph), top = [], bot = [];
      for (let x = x0; x <= L; x += 50) { const ww = w * W(x) * wob * (1 + 0.05 * Math.sin(x * 0.03 - s * 30 + ph)); top.push([x, cy - ww / 2]); bot.push([x, cy + ww / 2]); }
      g.fillStyle = fill; g.beginPath(); [...top, ...bot.reverse()].forEach(([x, y], i) => (i ? g.lineTo(x, y) : g.moveTo(x, y))); g.closePath(); g.fill();
    };
    camada(300, rgba(cor, 0.3), 0); camada(210, rgba(cor, 0.78), 1); camada(130, rgba(claro, 0.95), 2); camada(56, '#ffffff', 3);
    g.strokeStyle = 'rgba(255,255,255,0.75)'; g.lineWidth = 8; // anéis correndo pelo raio
    for (let k = 0; k < 6; k++) { const x = x0 + 120 + ((s * 900 + k * 380) % Math.max(1, L - x0 - 120)); if (x > L - 80) continue; g.beginPath(); g.ellipse(x, cy, 26, 150 * W(x), 0, 0, 7); g.stroke(); }
    g.strokeStyle = rgba(claro, 0.85); g.lineWidth = 5; // estrias
    for (let k = 0; k < 8; k++) { const y = cy + (rn(k) - 0.5) * 150, xs = x0 + ((s * 1400 + rn(k + 3) * 2000) % Math.max(1, L - x0)); g.beginPath(); g.moveTo(xs, y); g.lineTo(Math.min(L, xs + 220), y); g.stroke(); }
    drawEnergia(g, L, cy, 115, s, { cor }); drawEnergia(g, x0, cy, 70, s + 0.3, { cor });
    g.restore();
  } });

// ---------- relâmpago ----------
/** raio elétrico que tremeluz (troca de forma a cada 2 quadros). o: { cor, de: [x, y], ate: [x, y] } no cartão 700×1300 */
export const relampago = (s, o = {}) => ({ key: `fx|re|${Math.floor(s * 15)}|${o.cor ?? ''}|${JSON.stringify(o.de ?? '')}${JSON.stringify(o.ate ?? '')}`,
  dw: 700, dh: 1300, res: 0.6, draw: (p, g) => {
    const cor = o.cor ?? '#9fd8ff', fr = Math.floor(s * 15), A = o.de ?? [350, 30], B = o.ate ?? [350, 1270];
    const bolt = (a, b, n, amp, seed) => {
      const pts = [a], nx = -(b[1] - a[1]), ny = b[0] - a[0], L = Math.hypot(nx, ny) || 1;
      for (let i = 1; i < n; i++) { const u = i / n, off = (rn(seed + i) - 0.5) * 2 * amp * Math.sqrt(Math.sin(Math.PI * u)); pts.push([a[0] + (b[0] - a[0]) * u + (nx / L) * off, a[1] + (b[1] - a[1]) * u + (ny / L) * off]); }
      pts.push(b); return pts;
    };
    const main = bolt(A, B, 14, 110, fr * 31), brs = [], dir = Math.atan2(B[1] - A[1], B[0] - A[0]);
    for (let k = 0; k < 3; k++) { const a = main[3 + Math.floor(rn(fr * 17 + k) * 8)], ang = dir + (rn(fr + k * 9) - 0.5) * 1.6, len = 180 + 220 * rn(fr * 3 + k);
      brs.push(bolt(a, [a[0] + Math.cos(ang) * len, a[1] + Math.sin(ang) * len], 6, 40, fr * 7 + k * 50)); }
    g.save(); g.lineCap = 'round'; g.lineJoin = 'round'; g.globalAlpha = 0.65 + 0.35 * rn(fr * 5 + 1);
    const st = (pts, w, c) => { g.strokeStyle = c; g.lineWidth = w; g.beginPath(); g.moveTo(...pts[0]); for (const q of pts.slice(1)) g.lineTo(...q); g.stroke(); };
    for (const [w, c] of [[60, rgba(cor, 0.25)], [26, rgba(tom(cor, -0.3), 0.85)], [9, '#ffffff']]) { st(main, w, c); for (const b2 of brs) st(b2, w * 0.55, c); }
    g.restore();
  } });

// ---------- fogo e fumaça ----------
/** chama em camadas, com três línguas que tremem e brasas subindo; a base da chama fica em ANCORA.fogo.
 *  o: { cores: [fora, meio, dentro, miolo] } */
export const fogo = (s, forca = 1, o = {}) => ({ key: `fx|fo|${Math.round(s * 20)}|${Math.round(forca * 10)}|${(o.cores ?? []).join('')}`,
  dw: 700, dh: 1000, res: 0.6, draw: (p, g) => {
    const cores = o.cores ?? ['#e2453c', '#ff9a3a', '#ffe14a', '#fff6c8'], F = cl(forca, 0, 1.2), bx = 350, by = 960;
    const sw = Math.sin(s * 3.1) * 0.5 + Math.sin(s * 5.3) * 0.3; // a ponta balança
    g.save();
    cores.forEach((col, j) => {
      const k = [1, 0.74, 0.5, 0.27][j], H = 820 * k * F, W = 270 * k * F, ph = j * 1.7;
      const fl = (a, b) => 1 + 0.15 * Math.sin(s * a + ph) + 0.07 * Math.sin(s * b + ph * 2);
      const C = [[bx - W, by], [bx - W * 0.98, by - H * 0.22], [bx - W * 0.7, by - H * 0.56 * fl(11, 23)], [bx - W * 0.46, by - H * 0.4],
        [bx - W * 0.08 + sw * 40 * k, by - H * 0.84 * fl(9, 19)], [bx + W * 0.26, by - H * 0.48], [bx + W * 0.5 + sw * 25 * k, by - H * 0.68 * fl(13, 17)],
        [bx + W * 0.7, by - H * 0.38], [bx + W * 0.98, by - H * 0.2], [bx + W, by]];
      p.poly(curva(C, -0.12), col, j === 0 ? 8 : 0);
    });
    for (let i = 0; i < 8; i++) { const ph = (s * 0.7 + rn(i)) % 1, x = 350 + (rn(i + 5) - 0.5) * 360 * F + 30 * Math.sin(s * 3 + i), y = 900 - ph * 860 * F;
      g.globalAlpha = 1 - ph; g.fillStyle = i % 2 ? '#ffe14a' : '#ff9a3a'; g.beginPath(); g.arc(x, y, 9 * (1 - ph * 0.5), 0, 7); g.fill(); }
    g.restore();
  } });
/** fumaça subindo: bolas que nascem, crescem e somem encolhendo (nuvem com contorno só por fora); base em ANCORA.fumaca.
 *  o: { cor } */
export const fumaca = (s, forca = 1, o = {}) => ({ key: `fx|fu|${Math.round(s * 20)}|${Math.round(forca * 10)}|${o.cor ?? ''}`,
  dw: 1000, dh: 1100, res: 0.55, draw: (p, g) => {
    const F = cl(forca, 0, 1.2), bolas = [];
    for (let i = 0; i < 12; i++) { const ph = (s * 0.35 + rn(i)) % 1, x = 500 + (rn(i + 3) - 0.5) * 380 * F + 70 * Math.sin(s * 1.5 + i) * ph, y = 1020 - ph * 860 * F;
      const r = (70 + 60 * rn(i + 8)) * F * Math.min(1, ph * 5) * (0.7 + 0.6 * ph) * (1 - cl((ph - 0.72) / 0.28)); if (r > 6) bolas.push([x, y, r]); }
    nuvem(p, bolas, o.cor ?? '#d6d1cb', 7);
  } });

// ---------- explosão, poeira, impacto, onda (de uma vez: pr 0..1) ----------
/** clarão → bola de fogo em camadas → fumaça rolando por cima, com anel de choque e pedaços voando (~1 s = 30 quadros).
 *  Base do efeito (meio da bola) em ANCORA.explosao. o: { cores: [fora, meio, dentro, miolo], fumaca } */
export const explosao = (pr, o = {}) => ({ key: `fx|ex|${Math.round(pr * 60)}|${(o.cores ?? []).join('')}`, dw: 1200, dh: 1200, res: 0.6, draw: (p, g) => {
  if (pr <= 0 || pr >= 1) return;
  const cx = 600, cy = 700, cores = o.cores ?? ['#e2453c', '#ff9a3a', '#ffe14a', '#fffbe8'];
  const R = 420 * eo(pr / 0.45) * (1 - 0.55 * cl((pr - 0.45) / 0.4)), fum = cl((pr - 0.38) / 0.37); // a fumaça só entra quando o fogo para de crescer
  g.save();
  if (pr < 0.5) { const rr = 120 + 900 * eo(pr / 0.5), a = 1 - pr / 0.5; g.lineWidth = 30 * a + 4;
    g.strokeStyle = rgba(INK, 0.35 * a); g.lineWidth = 30 * a + 14; g.beginPath(); g.ellipse(cx, cy + 120, rr * 0.5, rr * 0.18, 0, 0, 7); g.stroke();
    g.strokeStyle = rgba('#ffffff', 0.9 * a); g.lineWidth = 30 * a + 4; g.beginPath(); g.ellipse(cx, cy + 120, rr * 0.5, rr * 0.18, 0, 0, 7); g.stroke(); }
  if (pr < 0.85 && R > 4) [[cores[0], 1, 8], [cores[1], 0.78, 0], [cores[2], 0.55, 0], [cores[3], 0.3, 0]].forEach(([col, k, ol]) => {
    const pts = []; for (let i = 0; i <= 44; i++) { const a = (i / 44) * 6.283, lob = 1 + 0.16 * Math.sin(a * 7 + pr * 9) + 0.09 * Math.sin(a * 13 - pr * 14); pts.push([cx + Math.cos(a) * R * k * lob, cy + Math.sin(a) * R * k * lob * 0.88]); }
    p.poly(pts, col, ol); });
  if (fum > 0) grupo(g, 1 - cl((pr - 0.72) / 0.28), (gg, pp) => { // fumaça por cima, nuvem unida, some no fim
    const bolas = [];
    for (let i = 0; i < 10; i++) { const ang = -Math.PI / 2 + (i - 4.5) * 0.62 + (rn(i) - 0.5) * 0.3, d = 420 * (0.55 + 0.25 * rn(i + 4)), up = Math.max(0, -Math.sin(ang));
      bolas.push([cx + Math.cos(ang) * d * 0.95, cy + Math.sin(ang) * d * 0.62 - fum * (120 + 140 * up), 420 * (0.24 + 0.1 * rn(i + 7)) * (0.55 + 0.65 * fum)]); }
    for (let i = 0; i < 3; i++) { const k2 = cl((pr - 0.55) / 0.25); if (k2 > 0) bolas.push([cx + (i - 1) * 150, cy - 40 - fum * 120 - (i % 2) * 60, 170 * (0.55 + 0.45 * k2)]); }
    nuvem(pp ?? p, bolas, o.fumaca ?? '#d0cac3', 8);
  });
  if (pr < 0.15) { const a = 1 - pr / 0.15, rr = 150 + 900 * pr, h = g.createRadialGradient(cx, cy, 0, cx, cy, rr); h.addColorStop(0, `rgba(255,255,255,${a})`); h.addColorStop(0.45, `rgba(255,250,220,${0.8 * a})`); h.addColorStop(1, 'rgba(255,240,200,0)');
    g.fillStyle = h; g.beginPath(); g.arc(cx, cy, rr, 0, 7); g.fill(); }
  g.globalAlpha = 1 - cl((pr - 0.6) / 0.4);
  for (let i = 0; i < 10; i++) { const ang = -Math.PI * (0.1 + 0.8 * rn(i + 20)), v = 700 + 500 * rn(i + 30), tt = pr * 1.2, x = cx + Math.cos(ang) * v * tt, y = cy + Math.sin(ang) * v * tt + 900 * tt * tt, r = 14 + 14 * rn(i + 40);
    if (x > 20 && x < 1180 && y < 1180 && y > 20 && Math.hypot(x - cx, (y - cy) / 0.88) > R * 1.08) p.poly([[x - r, y], [x, y - r * 0.8], [x + r, y + r * 0.2], [x + r * 0.2, y + r]], '#4a3a34', 5); }
  g.restore();
} });
/** nuvem de poeira no chão (pouso, pisada forte, queda): sobe no meio e rola para os dois lados, com pedrinhas.
 *  O chão fica em ANCORA.poeira. o: { cor } */
export const poeira = (pr, o = {}) => ({ key: `fx|po|${Math.round(pr * 50)}|${o.cor ?? ''}`, dw: 1600, dh: 700, res: 0.55, draw: (p, g) => {
  if (pr <= 0 || pr >= 1) return;
  const sp = eo(pr / 0.6), chao = 640;
  grupo(g, 1 - cl((pr - 0.5) / 0.5), (gg, pp) => {
    const bolas = [];
    for (let i = 0; i < 5; i++) bolas.push([800 + (i - 2) * 75 * (0.5 + sp), chao - 70 - 110 * sp * (1 - Math.abs(i - 2) * 0.3) - 30 * (i % 2), (105 + 35 * (i % 2)) * (0.45 + 0.85 * sp)]);
    for (const lado of [-1, 1]) for (let i = 0; i < 6; i++) { const d = 80 + sp * (100 + 80 * i), r = (60 + 16 * i) * (0.45 + 0.75 * sp); bolas.push([800 + lado * d, chao - r * 0.7 - 10 * i * sp, r]); }
    nuvem(pp ?? p, bolas, o.cor ?? '#ddd0b2', 6);
  });
  for (let i = 0; i < 8; i++) { const lado = i % 2 ? 1 : -1, tt = pr * 1.4, x = 800 + lado * (60 + 520 * tt * (0.6 + 0.4 * rn(i))), y = chao - 420 * tt * (0.5 + 0.5 * rn(i + 3)) + 600 * tt * tt; if (y < chao + 10) p.ell(x, y, 9, 7, o.cor === '#ffffff' ? '#ffffff' : '#7a6a58', 4); }   // na neve, os grãos também são brancos
} });
/** estrela de impacto de mangá (soco, chute, batida): aparece com exagero e some. o: { cor, semente } (~0,4 s = 12 quadros) */
export const impacto = (pr, o = {}) => ({ key: `fx|im|${Math.round(pr * 40)}|${o.cor ?? ''}|${o.semente ?? 0}`, dw: 1100, dh: 1100, res: 0.65, draw: (p, g) => {
  if (pr <= 0 || pr >= 1) return;
  const cor = o.cor ?? '#ffe14a', sd = o.semente ?? 0, sc = pr < 0.25 ? 1.15 * eo(pr / 0.25) : 1.15 - 0.15 * cl((pr - 0.25) / 0.2), c = 550;
  const star = (R, n, k) => { const pts = []; for (let i = 0; i < n * 2; i++) { const ang = (i / (n * 2)) * 6.283 + rn(sd) * 0.5, r = i % 2 ? R * k * (0.85 + 0.3 * rn(sd + i)) : R * (0.8 + 0.4 * rn(sd + i + 50)); pts.push([c + Math.cos(ang) * r * sc, c + Math.sin(ang) * r * sc]); } return pts; };
  g.save(); g.globalAlpha = 1 - cl((pr - 0.6) / 0.4); p.ol = 12;
  g.strokeStyle = '#ffffff'; g.lineCap = 'round';
  for (let i = 0; i < 14; i++) { const ang = (i / 14) * 6.283 + rn(sd + i * 3) * 0.3, r0 = 300 * sc, r1 = r0 + (60 + 50 * rn(sd + i)) * (0.6 + pr); g.lineWidth = 14 * (1 - pr) + 2;
    g.beginPath(); g.moveTo(c + Math.cos(ang) * r0, c + Math.sin(ang) * r0); g.lineTo(c + Math.cos(ang) * r1, c + Math.sin(ang) * r1); g.stroke(); }
  p.poly(star(330, 11, 0.55), '#ffffff', 12); p.poly(star(220, 11, 0.55), cor, 0); p.poly(star(110, 7, 0.6), '#ffffff', 0);
  g.restore();
} });
/** onda de choque no chão: anel achatado com borda de tinta (aparece no claro e no escuro), riscos e um anel de dentro.
 *  O centro fica em ANCORA.onda (no chão). o: { cor } */
export const onda = (pr, o = {}) => ({ key: `fx|on|${Math.round(pr * 40)}|${o.cor ?? ''}`, dw: 1600, dh: 500, res: 0.55, draw: (p, g) => {
  if (pr <= 0 || pr >= 1) return;
  const cor = o.cor ?? '#eaf8ff', r = 80 + 700 * eo(pr), a = 1 - pr ** 1.5, cx = 800, cy = 300; g.save(); g.lineCap = 'round';
  const anel = (k, w, c) => { g.strokeStyle = c; g.lineWidth = w; g.beginPath(); g.ellipse(cx, cy, r * k, r * k * 0.24, 0, 0, 7); g.stroke(); };
  anel(1, 34 * a + 16, rgba(INK, 0.4 * a)); anel(1, 34 * a + 4, rgba(cor, 0.95 * a)); anel(0.78, 10 * a + 2, rgba('#ffffff', 0.8 * a));
  g.strokeStyle = rgba('#ffffff', 0.85 * a); g.lineWidth = 6;
  for (let i = 0; i < 18; i++) { const ang = (i / 18) * 6.283 + rn(i) * 0.2, c = Math.cos(ang), s2 = Math.sin(ang), k0 = 1.06 + 0.05 * rn(i + 5), k1 = k0 + 0.1 + 0.08 * rn(i + 9);
    g.beginPath(); g.moveTo(cx + c * r * k0, cy + s2 * r * k0 * 0.24); g.lineTo(cx + c * r * k1, cy + s2 * r * k1 * 0.24); g.stroke(); }
  g.restore();
} });

// ---------- aura, brilhos, velocidade (contínuos) ----------
/** aura em volta do personagem: cartão ATRÁS dele, mesma escala e mesma posição (a base dos dois coincide; ANCORA.aura
 *  é o meio do chão). Funciona com o cartão de frente (600 ou 900 de largura). o: { cor, forca } */
export const aura = (s, o = {}) => ({ key: `fx|au|${Math.round(s * 24)}|${o.cor ?? ''}|${Math.round((o.forca ?? 1) * 10)}`, dw: 900, dh: 1300, res: 0.55, draw: (p, g) => {
  const cor = o.cor ?? '#7ad0ff', claro = tom(cor, 0.6), F = cl(o.forca ?? 1, 0, 1.3), cx = 450, cy = 820, RX = 250 * (0.85 + 0.15 * F), RY = 470;
  const env = (k, ph) => { const pts = []; for (let i = 0; i <= 72; i++) { const a = (i / 72) * 6.283, up = Math.max(0, -Math.sin(a));
      const tg = 1 + (0.08 + 0.3 * up) * F * (0.5 + 0.5 * Math.sin(a * 9 + s * 14 + ph)) + 0.06 * Math.sin(a * 17 - s * 20);
      pts.push([cx + Math.cos(a) * RX * k * tg, Math.min(1290, cy + Math.sin(a) * RY * k * (Math.sin(a) < 0 ? tg : 1))]); } return pts; };
  g.save();
  const fora = env(1.12, 0); g.globalAlpha = 0.55; p.poly(fora, cor, 0); g.globalAlpha = 0.7; p.poly(env(0.98, 2), claro, 0);
  g.globalAlpha = 0.9; g.strokeStyle = tom(cor, -0.35); g.lineWidth = 5; g.lineJoin = 'round'; g.beginPath(); fora.forEach(([x, y], i) => (i ? g.lineTo(x, y) : g.moveTo(x, y))); g.closePath(); g.stroke();
  for (let i = 0; i < 10; i++) { const ph = (s * 0.8 + rn(i)) % 1, x = cx + (rn(i + 3) - 0.5) * RX * 2.2, y = cy + RY * 0.6 - ph * RY * 1.9;
    g.globalAlpha = Math.sin(Math.PI * ph); g.fillStyle = i % 2 ? '#ffffff' : claro; g.beginPath(); g.ellipse(x, y, 6, 16, 0, 0, 7); g.fill(); }
  g.restore();
} });
/** brilhos de quatro pontas piscando (magia, revelação, objeto especial). o: { cor, n } */
export const brilhos = (s, o = {}) => ({ key: `fx|br|${Math.round(s * 24)}|${o.cor ?? ''}|${o.n ?? 9}`, dw: 800, dh: 800, res: 0.6, draw: (p, g) => {
  const cor = o.cor ?? '#fff6c8', n = o.n ?? 9; g.save();
  for (let i = 0; i < n; i++) { const ph = (s * (0.6 + 0.5 * rn(i)) + rn(i + 7)) % 1, k = Math.sin(Math.PI * ph), R = (26 + 40 * rn(i + 3)) * k; if (R < 2) continue;
    g.save(); g.translate(80 + rn(i + 1) * 640, 80 + rn(i + 2) * 640); g.rotate(s * 1.5 + i); g.globalAlpha = k;
    const h = g.createRadialGradient(0, 0, 0, 0, 0, R * 1.6); h.addColorStop(0, rgba(cor, 0.6)); h.addColorStop(1, rgba(cor, 0)); g.fillStyle = h; g.beginPath(); g.arc(0, 0, R * 1.6, 0, 7); g.fill();
    g.fillStyle = '#ffffff'; g.beginPath(); for (let j = 0; j < 8; j++) { const a = (j / 8) * 6.283, r = j % 2 ? R * 0.22 : R; g.lineTo(Math.cos(a) * r, Math.sin(a) * r); } g.closePath(); g.fill(); g.restore(); }
  g.restore();
} });
/** linhas de velocidade na tela inteira (cartão 1080×1920, use em TELA do story.js). o.tipo 'radial' = linhas de
 *  concentração das bordas para o centro (susto, revelação, golpe); 'reto' = riscos correndo para trás (corrida, voo).
 *  o: { cor ('#ffffff' ou INK), forca, centro: [x, y], dir (-1 corre para a esquerda) } */
export const velocidade = (s, o = {}) => ({ key: `fx|ve|${Math.floor(s * 15)}|${o.tipo ?? 'radial'}|${o.cor ?? ''}|${Math.round((o.forca ?? 1) * 10)}|${o.dir ?? -1}`,
  dw: 1080, dh: 1920, res: 0.5, draw: (p, g) => {
    const cor = o.cor ?? '#ffffff', fr = Math.floor(s * 15), F = cl(o.forca ?? 1, 0.3, 1.5), [cx, cy] = o.centro ?? [540, 860]; g.save(); g.fillStyle = cor;
    if ((o.tipo ?? 'radial') === 'radial') {
      const n = Math.round(70 * F);
      for (let i = 0; i < n; i++) { const ang = (i / n) * 6.283 + (rn(fr * 3 + i) - 0.5) * 0.06, w = 0.004 + 0.012 * rn(fr + i * 7), r0 = (380 + 260 * rn(fr * 11 + i)) / Math.max(0.6, F), R = 1500;
        g.globalAlpha = 0.55 + 0.45 * rn(i + fr); g.beginPath(); g.moveTo(cx + Math.cos(ang) * r0, cy + Math.sin(ang) * r0 * 1.3);
        g.lineTo(cx + Math.cos(ang - w) * R, cy + Math.sin(ang - w) * R * 1.3); g.lineTo(cx + Math.cos(ang + w) * R, cy + Math.sin(ang + w) * R * 1.3); g.closePath(); g.fill(); }
    } else {
      const dir = o.dir ?? -1;
      for (let i = 0; i < Math.round(44 * F); i++) { const y = 40 + rn(i) * 1840, len = 160 + 420 * rn(i + 20), h = 5 + 11 * rn(i + 80);
        const x = ((((rn(i + 40) * 1600 + dir * s * 2600 * (0.7 + 0.6 * rn(i + 60))) % 1600) + 1600) % 1600) - 260;
        g.globalAlpha = 0.5 + 0.4 * rn(i + 9); g.beginPath(); g.moveTo(x, y); g.lineTo(x + len, y - h / 2); g.lineTo(x + len, y + h / 2); g.closePath(); g.fill(); }
    }
    g.restore();
  } });

export const EFEITOS = { energia, raio, relampago, fogo, fumaca, explosao, poeira, impacto, onda, aura, brilhos, velocidade };
export { INK };
