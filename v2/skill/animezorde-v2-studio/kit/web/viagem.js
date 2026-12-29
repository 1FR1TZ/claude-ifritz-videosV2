// Viagem: a câmera que atravessa o cenário, como nas referências do Rick Clips (medidas em 24/12/2026).
// Regra: todo plano começa num enquadramento e termina em outro; a câmera viaja em arrancadas de 0,5 a 1 s, a cada 2 a 5 s, e entre uma e outra deriva devagar, nunca para.
import { glide } from './camera.js';
import { cl, lerp } from './base.js';
const PI = Math.PI, lv = (a, b, t) => a.map((v, i) => lerp(v, b[i], t));
/** câmera por chaves em cima de um caminho (caminho.js).
 *  chave: { f, dur, em: nome em `quem` (a câmera anda junto com ele) ou nada (parada no mundo), pos: [frente, lado, altura], look: [frente, lado, altura], fov, roll,
 *           deriva: [frente, lado, altura] por segundo (derivaL: o mesmo para o ponto olhado; zoom: graus de lente; gira: inclinação), via: [frente, lado, altura] = ponto por onde o voo passa,
 *           mira: [frente, lado, altura] = quem fica no quadro enquanto a câmera dá a volta nele,
 *           volta: 1 ou -1 = a câmera vira o rosto por esse lado (meia-volta), em vez de levar o ponto olhado em linha reta, adianta: 0..1 = quanto o olhar chega antes do corpo,
 *           abre: graus de lente a mais no meio da arrancada, tomba: inclinação no meio, corte: true = corte limpo }
 *  quem: { nome: { s, l } } = onde cada um está agora no caminho */
export const viagem = (rota, K, f, quem = {}) => {
  let fv = 50; const est = (k) => { const q = quem[k.em] ?? { s: 0, l: 0 }, t = (f - k.f - (k.dur ?? 0) * 0.5) / 30, D = k.deriva ?? [0, 0, 0], E = k.derivaL ?? [0, 0, 0], no = (p, d) => [q.s + p[0] + d[0] * t, q.l + p[1] + d[1] * t, p[2] + d[2] * t]; fv = k.fov ?? fv; return { pos: no(k.pos, D), look: rota.P(...no(k.look, E)), via: k.via && no(k.via, [0, 0, 0]), fov: fv + (k.zoom ?? 0) * t, roll: (k.roll ?? 0) + (k.gira ?? 0) * t }; };
  const rumo = (c) => { const p = rota.P(...c.pos), d = c.look.map((v, i) => v - p[i]), h = Math.hypot(d[0], d[2]); return [Math.atan2(d[0], d[2]), Math.atan2(d[1], h), Math.hypot(h, d[1])]; };
  let c = est(K[0]);
  for (const k of K.slice(1)) { if (f < k.f) break; const b = est(k); if (k.corte) { c = b; continue; } const x = cl((f - k.f) / (k.dur ?? 20)), G = k.curva ?? glide, u = G(x), uo = k.adianta ? G(cl(x / (1 - k.adianta))) : u, m = Math.sin(PI * x) ** 2, p = b.via ? c.pos.map((v, i) => (1 - u) ** 2 * v + 2 * (1 - u) * u * b.via[i] + u * u * b.pos[i]) : lv(c.pos, b.pos, u); let look;
    if (k.volta) { const A = rumo(c), B = rumo(b); let dy = (B[0] - A[0]) % (2 * PI); if (k.volta > 0 && dy < 0) dy += 2 * PI; if (k.volta < 0 && dy > 0) dy -= 2 * PI; const y = A[0] + dy * uo, e = lerp(A[1], B[1], uo) + (k.sobe ?? 0) * m, D = lerp(A[2], B[2], u), w = rota.P(...p); look = [w[0] + Math.sin(y) * Math.cos(e) * D, w[1] + Math.sin(e) * D, w[2] + Math.cos(y) * Math.cos(e) * D]; } else if (k.mira) { const Mi = rota.P(...((q) => [q.s + k.mira[0], q.l + k.mira[1], k.mira[2]])(quem[k.em] ?? { s: 0, l: 0 })); look = c.look.map((v, i) => (1 - uo) ** 2 * v + 2 * (1 - uo) * uo * Mi[i] + uo * uo * b.look[i]); } else look = lv(c.look, b.look, uo);
    c = { pos: p, look, fov: lerp(c.fov, b.fov, u) + (k.abre ?? 0) * m, roll: lerp(c.roll, b.roll, u) + (k.tomba ?? 0) * m }; }
  return { pos: rota.P(...c.pos), look: c.look, fov: c.fov, roll: c.roll, cru: c };
};
/** curva que passa pelas chaves [[quadro, valor], …] sem parar em nenhuma nem voltar atrás: para a posição de quem corre, dirige ou cai */
export const curva = (K) => { const n = K.length, h = [], d = [], m = Array(n).fill(0); for (let i = 0; i < n - 1; i++) { h[i] = K[i + 1][0] - K[i][0]; d[i] = (K[i + 1][1] - K[i][1]) / h[i]; } m[0] = d[0]; m[n - 1] = d[n - 2]; for (let i = 1; i < n - 1; i++) if (d[i - 1] * d[i] > 0) { const a = 2 * h[i] + h[i - 1], b = h[i] + 2 * h[i - 1]; m[i] = (a + b) / (a / d[i - 1] + b / d[i]); }
  return (x) => { if (x <= K[0][0]) return K[0][1] + m[0] * (x - K[0][0]); if (x >= K[n - 1][0]) return K[n - 1][1] + m[n - 1] * (x - K[n - 1][0]); let i = 0; while (K[i + 1][0] < x) i++; const t = (x - K[i][0]) / h[i], q = t * t, c = q * t; return (2 * c - 3 * q + 1) * K[i][1] + (c - 2 * q + t) * h[i] * m[i] + (3 * q - 2 * c) * K[i + 1][1] + (c - q) * h[i] * m[i + 1]; }; };
/** vibração de quem anda: pequena, sem repetir, some com k = 0 */
export const treme = (cam, f, k = 1) => { const t = f / 30, n = (a, b, c) => Math.sin(t * a) * 0.5 + Math.sin(t * b + 1.3) * 0.3 + Math.sin(t * c + 4.1) * 0.2; cam.pos = [cam.pos[0] + 0.010 * k * n(31, 47, 71), cam.pos[1] + 0.012 * k * n(37, 53, 83), cam.pos[2]]; cam.roll = (cam.roll ?? 0) + 0.0035 * k * n(23, 41, 59); return cam; };
/** que desenho mostrar para quem está virado para `ang` e é visto da câmera: frente, meio perfil, perfil ou costas. corre: usa as poses de corrida; lim: a partir de quantos graus já vale o meio perfil */
export const vista = (ang, pos, cam, corre = false, lim = 34) => {
  const x = cam[0] - pos[0], z = cam[2] - pos[2], fr = Math.sin(ang) * x + Math.cos(ang) * z, di = -Math.cos(ang) * x + Math.sin(ang) * z, r = Math.atan2(di, fr) * 180 / PI, a = Math.abs(r), s = Math.sign(r) || 1, q = (v) => Math.round(v * 20) / 20;
  if (a > 132) return { ...(corre ? { modo: 'corre' } : {}), costas: true, facing: q(s * (180 - a) / 48 * 0.8), rel: r };
  if (corre && a > lim) return { modo: 'lado', dir: s, facing: q(s * cl(0.42 + (a - 34) / 60, 0, 1)), rel: r };
  return { ...(corre ? { modo: 'corre' } : {}), facing: q(s * cl(a / (corre ? 62 : 75), 0, 1)), rel: r };
};
