// Luzes da história: cada lugar com a sua, e a mistura entre dia, tarde e noite.
import { THREE } from './engine.js';
const base = { hemi: 1.12, fogNear: 120, fogFar: 760, rim: 0.5, shadowSize: 12, nb: 0.05, bs: -0.0012 }, fogo = { ...base, sky: '#f6c8d4', ground: '#8a5478', sun: '#ffb184', sunI: 2.0, az: 200, el: 33, fog: '#d8646a', bg: '#b2405e', rim: 0.8 };
const cor = (a, b, t) => '#' + new THREE.Color(a).lerp(new THREE.Color(b), t).getHexString();
export const mistura = (a, b, t) => Object.fromEntries(Object.keys({ ...a, ...b }).map((k) => { const x = a[k] ?? b[k], y = b[k] ?? a[k]; return [k, typeof x === 'string' ? cor(x, y, t) : typeof x === 'number' ? x + (y - x) * t : t < 0.5 ? x : y]; }));
const praiaD = { ...base, sky: '#e4f2ff', ground: '#e0c490', sun: '#fff1cc', sunI: 2.5, az: 30, el: 44, fog: '#cfeefc', bg: '#8ed4fa' }, praiaT = { ...base, sky: '#ffd0c0', ground: '#a87a86', sun: '#ffb070', sunI: 2.1, az: 214, el: 16, fog: '#f0a08a', bg: '#f08a90', rim: 0.75 }, praiaN = { ...base, sky: '#a8b8ff', ground: '#5a5a8e', sun: '#cfdcff', sunI: 1.35, az: 40, el: 46, fog: '#4a5aa8', bg: '#26327e', rim: 0.9, hemi: 1.0 };
/** luz da praia pela hora do céu (0 = meio-dia, 0,5 = meia-noite) */
export const luzHora = (h) => { const c = Math.cos(h * 2 * Math.PI), s = (a, b, x) => { const t = Math.max(0, Math.min(1, (x - a) / (b - a))); return t * t * (3 - 2 * t); }; return c >= 0 ? mistura(praiaT, praiaD, s(0.05, 0.55, c)) : mistura(praiaT, praiaN, s(0.05, 0.55, -c)); };
export const LUZ = {
  fogoL: fogo, golpeL: { ...fogo, sky: '#e2deff', ground: '#8a608a', sun: '#f2fff8', sunI: 2.2, fog: '#c07a92' },
  limpoL: { ...base, sky: '#dcecff', ground: '#c8b080', sun: '#fff0cc', sunI: 2.6, az: 36, el: 42, fog: '#cfe6f8', bg: '#7ac4f6' },
  claroL: { ...base, sky: '#eafffb', ground: '#c8c0a0', sun: '#fffbe8', sunI: 2.9, az: 36, el: 42, fog: '#d8f4f6', bg: '#8ad8f6' },
  praiaD, praiaT, praiaN,
  portaL: { ...base, sky: '#8f9cf4', ground: '#5a5088', sun: '#b8c8ff', sunI: 1.15, az: 30, el: 40, fog: '#3a4696', bg: '#1c2a78', hemi: 0.85, rim: 0.9 },
  quartoL: { ...base, sky: '#b4b4ff', ground: '#8a6a8a', sun: '#ffe0b8', sunI: 1.35, az: 28, el: 52, fog: '#5a5cae', bg: '#34367a', hemi: 0.95, shadowSize: 6, rim: 0.7 },
  campoN: { ...base, sky: '#aeb4f0', ground: '#4a5a88', sun: '#ffe6b4', sunI: 1.9, az: 24, el: 62, fog: '#101a56', bg: '#0f1648', hemi: 0.62, rim: 0.8, fogNear: 7, fogFar: 34 }, campoL: { ...base, sky: '#dfe8ff', ground: '#6aa870', sun: '#fffdf0', sunI: 2.0, az: 24, el: 56, fog: '#5a6ac0', bg: '#26327e', hemi: 1.0, shadowSize: 26, fogNear: 70, fogFar: 360 },
  mesaN: { ...base, sky: '#8e98f0', ground: '#6a5080', sun: '#ffd490', sunI: 1.5, az: -38, el: 50, fog: '#5a5cae', bg: '#34367a', hemi: 0.78, shadowSize: 9, rim: 0.7 },
  ilhaD: { ...praiaD, fogNear: 170, fogFar: 900, shadowSize: 42 }, ilhaT: { ...praiaT, az: 190, el: 14, fogNear: 140, fogFar: 1100 },
};
