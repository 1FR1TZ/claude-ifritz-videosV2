// O general réptil: elmo em forma de cabeça de lagarto, cauda de placas com lâmina na ponta, couraça de escamas, pedras âmbar e pés com garra.
// São peças do boneco modular (boneco.js), desenhadas com as mesmas duas canetas: cor e relevo.
import { INK, mul, mix } from './toonbase.js';
import { CX, SOLA, suave, linha, trecho, normais, l2, sm, cl, lerp, rad } from './boneco.js';
const esc = (c, q = 0.72) => mul(c, [q, q * 0.95, q * 1.08]), PI = Math.PI;

/** forma de olho, com ponta dos dois lados: serve para as pedras */
const lente = (x, y, rx, ry, g = 0, w = 1) => { const P = [], n = 9, c = Math.cos(rad(g)), s = Math.sin(rad(g)); for (const q of [-1, 1]) for (let i = 0; i < n; i++) { const t = (i / n) * 2 - 1, u = q < 0 ? t : -t, v = q * ry * (1 - Math.abs(u) ** 1.7); P.push([x + (u * rx * c - v * s) * w, y + u * rx * s + v * c]); } return P; };
/** pedra âmbar com aro de metal e brilho */
export const gema = (p, x, y, rx, ry, g, C, w = 1, k0 = 1) => {
  const k = (c) => (k0 < 1 ? esc(c, k0) : c), AR = lente(x, y, rx * 1.42, ry * 1.52, g, w), PE = lente(x, y, rx, ry, g, w), pd = C.pedra ?? '#ffa726';
  p.peca(AR, k(C.metalB)); p.risco(AR, 5.5); p.peca(PE, k(pd), 'esfera'); p.det(PE, () => { p.poly(lente(x + rx * 0.1, y + ry * 0.42, rx * 0.8, ry * 0.6, g, w), k(mix(pd, '#ffe9a0', 0.55)), 0); p.poly(lente(x - rx * 0.24, y - ry * 0.34, rx * 0.34, ry * 0.26, g, w), '#fffbe6', 0); }); p.risco(PE, 4);
};

// ---------- cauda ----------
// caminhos em volta do quadril (0, 0), para o lado de trás = +x; o chão fica em y = 286
export const CAUDA = {
  volta: { P: [[0, 0], [92, 40], [166, 98], [184, 170], [118, 212], [4, 216], [-108, 196], [-178, 148], [-222, 98], [-264, 92], [-286, 128]], vira: 0.58 }, // passa por trás das pernas e sai do outro lado
  chao: { P: [[0, 0], [80, 60], [134, 140], [184, 208], [250, 226], [304, 190], [318, 124], [294, 70]] },                                    // apoia no chão e levanta a ponta
  alta: { P: [[0, 2], [88, 66], [168, 62], [216, -8], [214, -104], [222, -196], [262, -262]] },                                             // armada: sobe atrás do ombro
  curta: { P: [[0, 2], [78, 62], [136, 104], [182, 78], [190, 2], [180, -74], [204, -138]] },                                               // armada, mais perto do corpo
  solta: { P: [[0, 2], [96, 40], [186, 66], [262, 40], [318, -20], [356, -92]] },                                                           // esticada para trás, em pulo ou golpe
};
const AMO = 46, pronta = {};
const eixo = (nome) => (pronta[nome] ??= (() => { const c = CAUDA[nome]; if (!c) throw new Error(`cauda desconhecida: "${nome}" (${Object.keys(CAUDA).join(', ')})`); return trecho(linha(c.P, 10), 0, 1, AMO); })());
/** pose: nome em CAUDA, ou [de, para, 0..1]. s: +1 cauda para a direita da tela, -1 para a esquerda. onda: 0..1, balanço. abre: largura (1 = inteira) */
export const cauda = (p, C, { s, hipY, pose = 'volta', onda = 0, abre = 1, forca = 1, base = false }) => {
  const [a, b, k] = Array.isArray(pose) ? pose : [pose, pose, 0], A = eixo(a), B = eixo(b), va = CAUDA[a].vira ?? 2, vb = CAUDA[b].vira ?? 2, vira = k < 0.5 ? va : vb, L0 = A.map((q, i) => l2(q, B[i], k)), N0 = normais(L0);
  // balanço: nasce parado no quadril e cresce até a ponta
  const LP = L0.map(([x, y], i) => { const t = i / AMO, h = forca * 15 * t ** 1.6 * Math.sin(2 * PI * (onda - t * 0.55)); return [(x + N0[i][0] * h) * abre, y + N0[i][1] * h]; }), NL = normais(LP), W = LP.map((_, i) => lerp(33, 10, (i / AMO) ** 0.8));
  // dorso: o lado das placas escuras; em "volta" ele troca de lado atrás das pernas
  const sg = (t) => (t > vira ? -1 : 1), D = NL.map(([, , tx, ty], i) => { const q = sg(i / AMO); return [ty * q, -tx * q]; }), X = ([x, y]) => [CX + s * x, hipY + y], pt = (i, v, u = 0) => X([LP[i][0] + D[i][0] * W[i] * v + NL[i][2] * u, LP[i][1] + D[i][1] * W[i] * v + NL[i][3] * u]);
  const P = LP.map(X), c1 = C.roupa, c2 = C.placa ?? mix(c1, '#ffffff', 0.12), pele = C.pele2 ?? '#a9bfae', mb = C.metalB;
  // passo das placas: menor onde a cauda afina
  const J = []; { let d = 0, prox = 6; for (let i = 1; i <= AMO; i++) { d += Math.hypot(LP[i][0] - LP[i - 1][0], LP[i][1] - LP[i - 1][1]); if (d >= prox && i < AMO - 1) { J.push(i); prox = d + W[i] * 0.95 + 9; } } }
  // lâmina
  const e = AMO, [ex, ey] = LP[e], [, , tx, ty] = NL[e], [dx, dy] = D[e], G = (u, v) => X([ex + tx * u + dx * v, ey + ty * u + dy * v]), LA = [...linha([G(-6, -12), G(10, -19), G(40, -24), G(78, -14), G(118, 12)], 5), ...linha([G(118, 12), G(80, 13), G(44, 19), G(14, 20), G(-6, 12)], 5).slice(1)];
  p.peca(LA, mb); p.det(LA, () => { p.poly([...linha([G(-8, 1), G(20, 0), G(56, 0), G(120, 12)], 5), G(80, 26), G(40, 36), G(-8, 30)], esc(mb, 0.66), 0); p.stroke(linha([G(0, -7), G(36, -12), G(76, -6)], 5), 5, mix(mb, '#fff6d8', 0.72)); }); p.risco(LA, 8.5);
  for (const [u, q] of [[22, 1], [10, -1]]) { const F = [G(u - 16, q * 12), G(u - 2, q * 37), G(u + 14, q * 15)]; p.peca(F, q > 0 ? esc(mb, 0.8) : mb); p.risco(F, 7); }
  // espinhos do dorso: por trás do tubo, só a ponta aparece
  for (const i of J.slice().reverse()) { const w = W[i], escondido = Math.abs(LP[i][0]) < 74 && LP[i][1] > 120, h = (0.82 * w + 7) * (D[i][1] > 0.35 ? 0.62 : 1); if (escondido) continue; const T = [pt(i, 0.2, -w * 0.62), pt(i, 1 + h / w, w * 0.78), pt(i, 0.2, w * 0.7)]; p.peca(T, c2); p.det(T, () => p.poly([pt(i, 0.2, w * 0.1), pt(i, 1 + h / w, w * 0.78), pt(i, 0.2, w * 0.75)], esc(c2, 0.7), 0)); p.risco(T, 7); }
  const bd = (v) => LP.map((_, i) => pt(i, v)), PO = [...bd(1), ...bd(-1).reverse()], NP = P.map((_, i) => W[i]);
  p.cone(PO, P, NP, pele);
  p.det(PO, () => {
    for (let q = 0; q < J.length + 1; q++) { const i0 = q ? J[q - 1] : 0, i1 = J[q] ?? AMO; // cada placa cobre o começo da seguinte
      const T = []; for (let i = i0; i <= i1; i++) T.push(pt(i, 1.25)); for (let i = i1; i >= i0; i--) T.push(pt(i, -0.12 - 0.22 * Math.sin(PI * (i - i0) / Math.max(1, i1 - i0)))); p.poly(T, q % 2 ? c1 : mix(c1, c2, 0.55), 0); p.stroke([pt(i1, 1.2), pt(i1, 0.5, 3), pt(i1, -0.16)], 4.6, INK); p.stroke([pt(i1, -0.2), pt(i1, -0.62, 3), pt(i1, -1.1, -2)], 3.6, esc(pele, 0.62)); }
    p.stroke(LP.map((_, i) => pt(i, -0.2)), 3.6, INK); p.stroke(LP.map((_, i) => pt(i, 0.62)).slice(1, -2), 4.2, mix(c2, '#ffffff', 0.34)); p.stroke(bd(-0.94), 9, esc(pele, 0.72)); });
  p.risco(PO, 8.5);
  if (base) { const O = (k) => { const L = []; for (let i = 0; i < 26; i++) { const t = i / 26 * 2 * PI; L.push([CX + 46 * k * Math.cos(t), hipY - 2 + 37 * k * Math.sin(t)]); } return L; }; p.oclTraco([[CX, hipY + 4], [CX + 1, hipY + 6]], 60, 0.4, 0, 6); p.peca(O(1), mb, 'esfera'); p.risco(O(1), 8); p.peca(O(0.74), c2, 'esfera'); p.risco(O(0.74), 5); gema(p, CX, hipY - 2, 16, 9, 0, C); }
  const an = [pt(AMO - 2, -1.25), pt(AMO - 2, 1.25), pt(AMO, 1.5, 3), pt(AMO, -1.5, 3)]; p.peca(an, mb); p.risco(an, 6);
};

// ---------- elmo ----------
const c2_ = (E) => E.cor2;
/** parte de trás do elmo: barbatanas laterais e vela do alto. m = { hx, hc, a, b, f, rot, topo } */
export const elmoFundo = (p, C, m) => { const E = C.elmo, { hx, hc, a, b, f, rot } = m, x0 = hx - rot * 0.5; p.esc = false;
  // vela: espinhos em fila da testa à nuca, com membrana. De frente eles se cobrem; de lado, a vela abre para trás
  if (!m.costas) { const ps = f * rad(58), R = (fi, r, e = 0) => [x0 + rot * 0.8 + r * a * Math.cos(rad(fi)) * Math.sin(ps) + e * (0.17 - 0.07 * Math.min(1, Math.abs(f) * 1.6)) * a, hc - r * b * Math.sin(rad(fi))], fs = [[62, 1.55], [88, 1.88], [113, 1.8], [137, 1.62]], tp = fs.map(([fi, r]) => R(fi + 7, r)), sg = f < 0 ? -1 : 1, V = [R(46, 1.02, sg)];
    tp.forEach((q, i) => { V.push(q); if (i < 3) V.push(R((fs[i][0] + fs[i + 1][0]) / 2 + 9, 1.36)); }); V.push(R(158, 1.05, -sg), [x0, hc]); if (Math.abs(f) > 0.12) { p.peca(V, E.membrana); p.det(V, () => p.stroke(fs.map(([fi]) => R(fi + 6, 1.2)), 26, esc(E.membrana, 0.76))); p.risco(V, 8); }
    for (let i = 3; i >= 0; i--) { const [fi, r] = fs[i], T = [R(fi - 9, 1.0, 1), l2(R(fi, 1.0, 1), tp[i], 0.5), tp[i], l2(R(fi, 1.0, -1), tp[i], 0.5), R(fi + 9, 1.0, -1)]; p.peca(T, c2_(E)); p.det(T, () => p.poly([R(fi, 0.9), tp[i], ...(f < 0 ? [R(fi - 9, 1, 1), R(fi - 9, 0.9, 1)] : [R(fi + 9, 1, 1.4), R(fi + 9, 0.9, 1.4)])], esc(c2_(E), 0.7), 0)); p.risco(T, 7.5); } }
  // barbatanas: três espinhos com membrana, uma de cada lado
  for (const s of f > 0 ? [1, -1] : [-1, 1]) { const lg = a * (0.74 - 0.2 * s * f), rx = x0 + s * a * 0.93, tp = [[56, 0.98], [25, 1.12], [-7, 0.86]].map(([g, k], i) => [rx + s * lg * k * Math.cos(rad(g)), hc + (-0.36 + 0.17 * i) * b - lg * k * Math.sin(rad(g))]), rz = [0, 1, 2].map((i) => [rx, hc + (-0.42 + 0.22 * i) * b]), V = [[rx, hc - 0.62 * b]];
    tp.forEach((q, i) => { V.push(q); if (i < 2) V.push(l2(l2(q, tp[i + 1], 0.5), rz[1], 0.34)); }); V.push([rx, hc + 0.3 * b]);
    p.peca(V, E.membrana); p.det(V, () => { p.poly([rz[0], l2(rz[0], tp[0], 0.62), l2(rz[1], tp[1], 0.62), l2(rz[2], tp[2], 0.62), [rx, hc + 0.34 * b]], esc(E.membrana, 0.78), 0); });
    for (let i = 0; i < 3; i++) { p.stroke([rz[i], tp[i]], 15, INK); } p.risco(V, 8.5); for (let i = 0; i < 3; i++) { const n = [-(tp[i][1] - rz[i][1]), tp[i][0] - rz[i][0]], l = Math.hypot(...n), PO = [[rz[i][0] + n[0] / l * 6, rz[i][1] + n[1] / l * 6], tp[i], [rz[i][0] - n[0] / l * 6, rz[i][1] - n[1] / l * 6]]; p.peca(PO, E.cor2); } }
};
/** parte da frente: o crânio do lagarto por cima da cabeça branca, com focinho, dentes e pedras no lugar dos olhos */
export const elmoFrente = (p, C, m) => { const E = C.elmo, { hx, hc, a, b, f, rot, hp, costas } = m, q0 = f * 25, U = (u, v, z = 0) => [hx + u * a + q0 * (0.35 + 0.55 * z), hc + v * b], mb = C.metalB, c1 = E.cor, c2 = E.cor2; p.esc = false;
  if (costas) { const CA = suave([U(0, -1.32), U(0.44, -1.22), U(0.86, -0.92), U(1.1, -0.4), U(1.09, 0.12), U(0.9, 0.52), U(0.46, 0.66), U(0, 0.6), U(-0.46, 0.66), U(-0.9, 0.52), U(-1.09, 0.12), U(-1.1, -0.4), U(-0.86, -0.92), U(-0.44, -1.22)], 6);
    p.det(hp, () => p.oclTraco([U(-0.9, 0.56), U(0, 0.68), U(0.9, 0.56)], 17, 0.34, 0, 8)); p.peca(CA, c1, 'esfera', { cx: hx, cy: hc - 0.3 * b, a: 1.12 * a, b: 1.05 * b }); p.det(CA, () => { escamas(p, U, c1, -1.0, 0.5, 0.95); p.stroke(linha([U(-1.0, 0.44), U(-0.46, 0.6), U(0, 0.54), U(0.46, 0.6), U(1.0, 0.44)], 6), 14, mb); }); p.risco(CA, 9);
    for (const [y, h] of [[0.3, 0.2], [0, 0.26], [-0.34, 0.31], [-0.7, 0.36], [-1.06, 0.42]]) { const T = [U(-0.12, y + 0.16), U(-0.1, y - h * 0.4), U(0, y - h), U(0.1, y - h * 0.4), U(0.12, y + 0.16), U(0, y + 0.24)]; p.oclTraco([T[4], T[5], T[0]], 12, 0.4, 0, 6); p.peca(T, E.vela); p.det(T, () => p.poly([U(0, y + 0.3), U(0, y - h), U(0.2, y)], esc(E.vela, 0.72), 0)); p.risco(T, 7); } return; }
  // calota com as bochechas: a boca aberta do lagarto deixa o rosto à mostra
  const lat = (s) => { const w = 1 - 0.05 * s * f; return [U(s * 0.3, -1.29, 0.2), U(s * 0.62 * w, -1.18, 0.15), U(s * 0.92 * w, -0.88), U(s * 1.09 * w, -0.44), U(s * 1.1 * w, -0.04), U(s * 1.03 * w, 0.28), U(s * 0.9 * w, 0.5)]; }, dentro = (s) => { const w = 1 - 0.07 * s * f; return [U(s * 0.83 * w, 0.2, 0.5), U(s * 0.83 * w, -0.14, 0.6), U(s * 0.74 * w, -0.4, 0.7), U(s * 0.5 * w, -0.55, 0.9)]; };
  const IN = linha([...dentro(1), U(0, -0.6, 1), ...dentro(-1).reverse()], 6), FO = linha([lat(-1)[6], ...lat(-1).slice(0, 6).reverse(), U(0, -1.32, 0.2), ...lat(1)], 6), CA = [...FO, ...IN];
  p.det(hp, () => p.oclTraco(IN, 19, 0.38, 0, 9)); p.peca(CA, c1, 'esfera', { cx: hx, cy: hc - 0.3 * b, a: 1.12 * a, b: 1.05 * b });
  p.det(CA, () => { escamas(p, U, c1, -1.2, 0.2, 1.05); p.stroke(IN, 25, mb); p.stroke(IN.map(([x, y], i) => { const c = [hx + q0, hc + 0.1 * b], l = Math.hypot(x - c[0], y - c[1]); return [x + (x - c[0]) / l * 12.5, y + (y - c[1]) / l * 12.5]; }), 4.4); });
  p.risco(CA, 9);
  // focinho em cunha, visto de cima: largo entre os olhos, estreito na ponta, que cobre a testa; vira junto com o rosto
  const F = (u, v, z) => [hx + u * a + q0 * (0.55 + 0.75 * z), hc + v * b], beira = [F(-0.62, -0.5, 0.2), F(-0.42, -0.56, 0.5), F(-0.2, -0.545, 0.9), F(0, -0.53, 1), F(0.2, -0.545, 0.9), F(0.42, -0.56, 0.5), F(0.62, -0.5, 0.2)];
  p.det(hp, () => p.oclTraco(beira, 16, 0.32, 0, 13));
  // dentes: por baixo do focinho, por cima da testa
  const den = (u, v0, h, w, z) => { const T = [F(u - w, v0 - 0.05, z), F(u + w, v0 - 0.05, z), F(u, v0 + h, z)]; p.risco(T, 8.5); p.peca(T, '#fff6e0'); };
  for (const s of [-1, 1]) for (const [u, v0, h, w, z] of [[0.5, -0.5, 0.14, 0.062, 0.35], [0.335, -0.52, 0.155, 0.068, 0.65], [0.165, -0.505, 0.15, 0.068, 0.92], [0, -0.49, 0.14, 0.066, 1]]) den(s * u, v0, h, w, z);
  for (const s of [-1, 1]) { const w = 1 - 0.07 * s * f, T = [U(s * 0.62 * w, -0.48, 0.8), U(s * 0.81 * w, -0.3, 0.6), U(s * 0.72 * w, 0.02, 0.75)]; p.oclTraco([T[2], l2(T[0], T[1], 0.5)], 12, 0.3, 2, 5); p.peca(T, '#fff3d8'); p.det(T, () => p.poly([l2(T[0], T[1], 0.6), T[1], T[2]], '#d9c49a', 0)); p.risco(T, 6); }
  const MU = [...linha([F(-0.44, -0.56, 0.5), F(-0.5, -0.76, 0.25), F(-0.44, -1.0, 0.12), F(-0.24, -1.2, 0.05), F(0, -1.26, 0), F(0.24, -1.2, 0.05), F(0.44, -1.0, 0.12), F(0.5, -0.76, 0.25), F(0.44, -0.56, 0.5)], 6), ...linha([F(0.44, -0.56, 0.5), F(0.24, -0.515, 0.9), F(0, -0.49, 1.05), F(-0.24, -0.515, 0.9), F(-0.44, -0.56, 0.5)], 6).slice(1)];
  p.peca(MU, c2, 'esfera');
  p.det(MU, () => { p.stroke(linha([F(-0.6, -0.6, 0.4), F(-0.24, -0.55, 0.9), F(0, -0.525, 1.05), F(0.24, -0.55, 0.9), F(0.6, -0.6, 0.4)], 5), 12.5, mb); p.stroke(linha([F(-0.6, -0.655, 0.4), F(-0.24, -0.605, 0.9), F(0, -0.58, 1.05), F(0.24, -0.605, 0.9), F(0.6, -0.655, 0.4)], 5), 4); const cl2 = mix(c2, '#ffffff', 0.2), es = esc(c2, 0.62);
    for (const [v, r, z] of [[-1.12, 0.13, 0.08], [-0.94, 0.15, 0.25], [-0.77, 0.12, 0.55]]) { const L = [F(0, v - r * 0.95, z - 0.05), F(r, v, z), F(0, v + r * 0.95, z + 0.1), F(-r, v, z)]; p.poly(L, cl2, 0); p.stroke([...L, L[0]], 3.6, es); } for (const s of [-1, 1]) p.stroke(linha([F(s * 0.2, -0.7, 0.75), F(s * 0.31, -0.88, 0.35), F(s * 0.3, -1.12, 0.1)], 5), 4.4, es); });
  p.risco(MU, 8.5); for (const s of [-1, 1]) p.stroke(linha([F(s * 0.12, -0.665, 0.95), F(s * 0.19, -0.7, 0.88), F(s * 0.25, -0.69, 0.82)], 4), 8, INK);
  // olhos do elmo: pedras, nunca olhos de verdade; a placa de cima dá a cara de bravo
  for (const s of [-1, 1]) { const w = Math.cos(rad(16 + 24 * s * f)), [x, y] = U(s * 0.73 * (1 - 0.04 * s * f), -0.74, 0.4), S = (u, v) => U(s * u * (1 - 0.04 * s * f), v, 0.4), PL = suave([S(0.44, -0.74), S(0.52, -0.94), S(0.78, -1.0), S(1.0, -0.78), S(1.03, -0.6), S(0.84, -0.8)], 5); gema(p, x, y, 21, 10.5, s * 30, C, w); p.oclTraco([S(0.5, -0.8), S(0.76, -0.86), S(0.98, -0.68)], 9, 0.36, 0, 6); p.peca(PL, c2, 'esfera'); p.risco(PL, 7); }
};
/** escamas: arcos pequenos em fileiras, presos dentro da peça */
const escamas = (p, U, c, v0, v1, u1) => { let r = 0; for (let v = v0; v < v1; v += 0.17, r++) for (let i = -5; i <= 5; i++) { const u = (i + (r % 2) * 0.5) * 0.23; if (Math.abs(u) > u1) continue; const [x, y] = U(u, v); p.arc(x, y, 12.5, 9.5, 15, 165, 3.4, esc(c, 0.64)); } };

// ---------- couraça ----------
/** desenho da couraça, preso dentro do tronco. X = posição na superfície do cilindro; o cinto fica com quem chama */
export const peitoEscama = (p, C, { X, shY, hipY, sw, costas, gT, TO }) => { const c1 = C.roupa, c2 = C.placa ?? mix(c1, '#ffffff', 0.12), mb = C.metalB, pele = C.pele2 ?? '#a9bfae', w = Math.cos(gT), y1 = hipY - 58;
  if (costas) { p.stroke(linha([[X(0), shY + 10], [X(0), y1]]), 5, esc(c1, 0.6)); for (const s of [-1, 1]) { const PL = linha([[X(s * 6), shY + 30], [X(s * 50), shY + 34], [X(s * 82), shY + 60], [X(s * 74), shY + 104], [X(s * 40), shY + 128], [X(s * 6), shY + 120]]); p.poly(PL, c2, 5); p.stroke(PL.slice(-14), 9, mb); } for (let y = shY + 142; y < y1; y += 22) p.stroke(linha([[X(-sw * 0.8), y - 4], [X(0), y + 5], [X(sw * 0.8), y - 4]]), 4.4, esc(c1, 0.6)); return; }
  // ventre: placas claras de réptil, do peito ao cinto
  const VE = [...linha([[X(26), shY + 96], [X(46), shY + 128], [X(50), hipY - 92], [X(40), y1 + 14]]), ...linha([[X(-40), y1 + 14], [X(-50), hipY - 92], [X(-46), shY + 128], [X(-26), shY + 96]])]; p.poly(VE, pele, 5.5); for (let y = shY + 124, i = 0; y < y1 + 4; y += 21, i++) { const k = X(47) - X(0), k2 = X(-47) - X(0); p.stroke(linha([[X(0) + k2, y - 6], [X(0), y + 3], [X(0) + k, y - 6]]), 4.4, esc(pele, 0.6)); p.stroke(linha([[X(0) + k2 * 0.7, y + 3], [X(0), y + 9], [X(0) + k * 0.7, y + 3]]), 3, mix(pele, '#ffffff', 0.5)); }
  for (const s of [-1, 1]) for (let y = shY + 138; y < hipY - 74; y += 26) p.stroke(linha([[X(s * 54), y + 2], [X(s * 74), y + 7], [X(s * 93), y - 4]]), 4.2, esc(c1, 0.6));
  // peitoral: duas placas com beirada de metal, e a pedra no meio
  for (const s of [-1, 1]) { const PL = linha([[X(s * 5), shY + 42], [X(s * 40), shY + 30], [X(s * 80), shY + 34], [X(s * 95), shY + 66], [X(s * 84), shY + 98], [X(s * 52), shY + 116], [X(s * 20), shY + 108], [X(s * 5), shY + 88], [X(s * 5), shY + 42]]); p.oclTraco(PL.slice(18, 44), 10, 0.34, 0, 6); p.poly(PL, c2, 5); p.stroke(PL.slice(17, 43), 13.5, INK); p.stroke(PL.slice(17, 43), 7.5, mb); for (const k of [0.36, 0.66]) p.stroke(linha([[X(s * 22), shY + 46 + 52 * k], [X(s * 52), shY + 40 + 58 * k], [X(s * 82), shY + 40 + 46 * k]]), 4, esc(c2, 0.68)); p.stroke(linha([[X(s * 24), shY + 44], [X(s * 50), shY + 38], [X(s * 76), shY + 42]]), 4.4, mix(c2, '#ffffff', 0.42)); }
  p.band(linha([[X(-sw * 0.6), shY - 14], [X(-sw * 0.38), shY + 18], [X(0), shY + 30], [X(sw * 0.38), shY + 18], [X(sw * 0.6), shY - 14]]), mb, 13, 4);
  gema(p, X(0), shY + 79, 25, 15, 90, C, w);
};

// ---------- pés ----------
/** pé descalço de réptil: três dedos curtos com garra. pt(u, v): u para a ponta do pé, v para baixo */
export const peGarra = (p, C, pt, k0) => { const k = (c) => (k0 < 1 ? esc(c, k0) : c), pele = k(C.garra), un = k('#2b2330'), D = [[33, -8, 11, 7.5, -9], [38, 2, 12, 8, 4], [25, 6.5, 12.5, 7.5, 15]];
  const oval = (u, v, rx, ry, g) => { const P = [], c = Math.cos(rad(g)), s = Math.sin(rad(g)); for (let i = 0; i < 22; i++) { const t = i / 22 * 2 * PI, a = rx * Math.cos(t), b = ry * Math.sin(t); P.push(pt(u + a * c - b * s, v + a * s + b * c)); } return P; };
  const PE = suave([pt(-20, -15), pt(3, -21), pt(24, -13), pt(33, -2), pt(26, 9), pt(4, 11.5), pt(-19, 10.5)], 5);
  for (const [u, v, rx, ry, g] of D) { const G = [pt(u + rx * 0.55, v - ry * 0.75), pt(u + rx + 13, v + 4 + g * 0.12), pt(u + rx * 0.5, v + ry * 0.75)]; p.peca(G, un); p.risco(G, 5.5); }
  for (const [u, v, rx, ry, g] of [D[0], D[2], D[1]]) { const O = oval(u, v, rx, ry, g); p.risco(O, 8); p.peca(O, pele, 'esfera'); }
  p.risco(PE, 8.5); p.peca(PE, pele, 'esfera'); p.det(PE, () => { for (const [u, v] of [[16, -6], [18, 2]]) p.stroke([pt(u - 7, v), pt(u + 9, v + 1)], 3, esc(pele, 0.66)); });
};
/** joelheira: placa em ponta acima da caneleira, com a beirada de metal em V */
export const joelheira = (p, C, Q, N, W, k0) => { const k = (c) => (k0 < 1 ? esc(c, k0) : c), [x, y] = Q[0], [nx, ny, tx, ty] = N[0], w = W[0] + 3, G = (u, v) => [x + nx * u + tx * v, y + ny * u + ty * v], PO = suave([G(-w, 10), G(-w * 0.82, -12), G(0, -34), G(w * 0.82, -12), G(w, 10), G(0, 24)], 6); p.peca(PO, k(C.placa ?? C.roupa), 'esfera'); p.det(PO, () => p.stroke(linha([G(-w * 1.05, 6), G(-w * 0.4, 14), G(0, 21), G(w * 0.4, 14), G(w * 1.05, 6)]), 10, k(C.metalB))); p.risco(PO, 7.5); };
/** saiote de escamas: duas fileiras que se cobrem, com a beirada de metal; elas dão a volta no corpo e giram junto com ele */
export const saiote = (p, C, { hipY, hem, sw, hw, bal, gT }) => { const c1 = C.roupa, c2 = C.placa ?? mix(c1, '#ffffff', 0.12), y1 = hem + 4, base = [[CX - sw * 0.94, hipY - 20], [CX + sw * 0.94, hipY - 20], [CX + hw * 0.95, y1 - 20], [CX - hw * 0.95, y1 - 20]]; p.pecaV(base, esc(c1, 0.5)); p.risco(base, 8);
  for (const [n, y0, yb, cor, me] of [[7, hipY - 22, y1, c1, 0], [7, hipY - 22, lerp(hipY, y1, 0.52), c2, 0.5]]) { const k = lerp(1, hw / sw, cl((yb - hipY) / (y1 - hipY || 1))), dv = PI / n, L = [], S = (v) => Math.sin(cl(v, -PI / 2, PI / 2)); for (let j = -n * 2; j <= n * 2; j++) { const v0 = gT + (j - 0.5 + me) * dv, v1 = v0 + dv; if (v1 > -PI / 2 + 0.1 && v0 < PI / 2 - 0.1) L.push([v0, v1, j]); } L.sort((a, b) => Math.abs(b[0] + b[1]) - Math.abs(a[0] + a[1]));
    for (const [v0, v1, j] of L) { const s0 = S(v0), s1 = S(v1), a0 = CX + s0 * sw * 0.97 - 2, b0 = CX + s1 * sw * 0.97 + 2, xa = CX + s0 * sw * k + bal * 0.6, xb = CX + s1 * sw * k + bal * 0.6, xm = lerp(xa, xb, 0.5), d = 8 * Math.cos((v0 + v1) / 2), PO = [[a0, y0], [b0, y0], ...linha([[xb + 3, yb - 26 + d], [lerp(xm, xb, 0.72), yb - 8 + d], [xm, yb + 6 + d], [lerp(xm, xa, 0.72), yb - 8 + d], [xa - 3, yb - 26 + d]], 4)]; p.oclTraco(PO.slice(6, -4), 13, 0.42, 0, 7); p.peca(PO, j % 2 ? cor : esc(cor, 0.9)); p.det(PO, () => { p.stroke(PO.slice(2), 13, C.metalB); p.stroke([[xm, y0 + 24], [xm, yb - 14]], 3.4, esc(cor, 0.62)); }); p.risco(PO, 7); } } };
/** espinhos da ombreira, por trás das placas. A = braço, s = lado */
export const espinhosOmbro = (p, C, A, shY) => { const c2 = C.placa ?? C.roupa; for (const [dx, g, h] of [[2, -86, 56], [33, -44, 50]]) { const x = A.a[0] + A.s * (6 + dx), y = shY + 4 + Math.abs(dx - 4) * 0.28, t = rad(g), ux = Math.cos(t) * A.s, uy = Math.sin(t), T = [[x - uy * 16, y + ux * 16], [x + ux * h, y + uy * h], [x + uy * 16, y - ux * 16]]; p.peca(T, C.metalB); p.det(T, () => p.poly([[x, y], [x + ux * h, y + uy * h], [x + uy * 14, y - ux * 14]], esc(C.metalB, 0.7), 0)); p.risco(T, 7); } };
