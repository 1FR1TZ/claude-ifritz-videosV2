// Câmera e vida mínima. Gestos de câmera medidos no canal de referência (Animated-23D-Xavier, MIT; voo entre lugares: style-short, MIT):
// - a câmera quase nunca para: no plano parado ela empurra devagar (0,15 a 0,35% por quadro)
// - deslize simétrico, com entrada e saída longas (smootherstep), de 18 a 45 quadros; nunca um tranco de 3 quadros
// - mudança de lugar em voo contínuo (via) ou plano novo com fusão; corte seco só na abertura (0 a 3 s) e no clímax (seco: true em SHOTS)
// - drama: inclinação de 4 a 8 graus (0,06 a 0,14 rad) com dur >= 18; impacto: tremor de 7 quadros que troca de lado
// No story.js:
//   const CAM = [{ f: 0, pos, look, fov: 40, push: 0.0025 },
//                { f: 120, dur: 32, pos, look, fov: 38, roll: 0.08 },        // desliza para outro enquadramento
//                { f: 420, dur: 45, via: [x, y, z], pos, look }];            // voa até outro lugar passando por um ponto
//   st.cam = shotCam(CAM, f, KICKS);
export const clamp01 = (x) => Math.max(0, Math.min(1, x));
export const glide = (u) => { const x = clamp01(u); return x * x * x * (x * (6 * x - 15) + 10); };
const lerp = (a, b, t) => a + (b - a) * t;
const lv = (a, b, t) => a.map((v, i) => lerp(v, b[i], t));
const bez = (a, c, b, t) => a.map((v, i) => (1 - t) * (1 - t) * v + 2 * (1 - t) * t * c[i] + t * t * b[i]);
/** empurrão lento na direção do ponto olhado: o assunto cresce `rate` por quadro (0,0015 a 0,0035 no plano parado; 0,006 por ~35 quadros em palavra de impacto) */
export const push = (pos, look, frames, rate = 0.0025) => { const k = (1 - rate) ** frames; return pos.map((v, i) => look[i] + (v - look[i]) * k); }; // antes da chave: mais longe, já empurrando
/** chave: { f, pos, look, fov, roll, dur (quadros do deslize, padrão 24), cut, via (ponto de controle do voo), push (empurrão no plano parado) }
 *  Contínua: cada chave é um estado que já vem empurrando devagar (push) e o deslize mistura o estado anterior, ainda em movimento,
 *  com o próximo. O empurrão nunca volta a zero no meio do plano. */
export const shotCam = (keys, f, kicks = []) => {
  let fov0 = 40; const est = (k) => { const fim = k.f + (k.cut ? 0 : (k.dur ?? 24)); fov0 = k.fov ?? fov0; return { pos: push(k.pos, k.look, f - fim, k.push ?? 0.0025), look: k.look, fov: fov0, roll: k.roll ?? 0 }; };
  let cur = est(keys[0]), cutF = keys[0].f;
  for (const k of keys.slice(1)) {
    if (f < k.f) break;
    const tgt = est(k);
    if (k.cut) { cur = tgt; cutF = k.f; continue; }
    const t = glide((f - k.f) / (k.dur ?? 24));
    cur = { pos: k.via ? bez(cur.pos, k.via, tgt.pos, t) : lv(cur.pos, tgt.pos, t), look: lv(cur.look, tgt.look, t), fov: lerp(cur.fov, tgt.fov, t), roll: lerp(cur.roll, tgt.roll, t) };
  }
  const pos = cur.pos;
  // tremor de impacto: troca de lado a cada quadro e some em 7
  let kx = 0, kr = 0;
  for (const [k0, g] of kicks) { const n = f - k0; if (n >= 0 && n < 7) { const a = g * (n % 2 ? -1 : 1) * (1 - n / 7) ** 1.5; kx += a * 0.02; kr += a * 0.004; } }
  return { pos: [pos[0] + kx, pos[1] + kx * 0.5, pos[2]], look: cur.look, fov: cur.fov, roll: cur.roll + kr, cutAt: cutF };
};
export const isCut = (keys, f) => keys.some((k) => k.cut && k.f === f);
/** piscada: pálpebra 0..1 no formato de 4 quadros (meio, fechado, fechado, meio). faixa = [menor, maior] intervalo em quadros.
 *  Sem faixa: 15 a 69 quadros (0,5 a 2,3 s), a do vídeo aprovado. Vídeo novo usa PISCA: 2 a 5 s, a piscada esparsa das instruções do projeto. */
export const PISCA = [60, 150];
const blinkCache = new Map();
export const blinkAt = (f, seed = 1, [menor, maior] = [15, 69]) => {
  const k = `${seed}|${menor}|${maior}`; let list = blinkCache.get(k);
  if (!list) { list = []; let s = (seed * 9301 + 49297) % 233280, t = 10 + (seed % 20); while (t < 20000) { list.push(t); s = (s * 9301 + 49297) % 233280; t += menor + Math.floor((s / 233280) * (maior - menor)); } blinkCache.set(k, list); }
  for (const t of list) { if (t > f) break; const n = f - t; if (n < 4) return [0.5, 1, 1, 0.5][n]; }
  return 0;
};
/** gesto com preparo e um leve exagero: 0 -> 1 em d quadros a partir de t0 (chega de 0 a 3 quadros antes da palavra). Corpo do vídeo: d de 10 a 14; pico: 6 a 8 */
export const gest = (f, t0, d = 10) => { const u = (f - t0) / d; if (u <= 0) return u > -0.4 ? -0.08 * Math.sin(Math.PI * (u + 0.4) / 0.4) : 0; if (u >= 1.6) return 1; if (u >= 1) return 1 + 0.08 * Math.sin(Math.PI * (u - 1) / 0.6) * (1 - (u - 1) / 0.6); return glide(u) * 1.0; };
