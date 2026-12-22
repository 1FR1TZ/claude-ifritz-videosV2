// O personagem pronto para a cena: cartão com relevo (luz e sombra do modelo 2.5D) e o ponto da mão no mundo.
import { boneco, PenC, CX, DW, DH, SUn } from './boneco.js';

/** cartão do personagem k (chave de E, no boneco.js) com as opções de pose de boneco(); extra vai direto para o ator */
export const fig = (k, o = {}, extra = {}) => { const { res = 1, ...oo } = o; return { key: `${k}|${JSON.stringify(oo)}`, dw: DW, dh: DH, res, lit: true, relevo: true, draw: (p, g) => boneco(p, g, k, oo), ...extra }; };
// ponto da mão no cartão (unidades de desenho), com cache
const rascunho = document.createElement('canvas').getContext('2d'), MC = new Map();
/** onde a mão está no cartão: lado 'R' | 'L' (mão), 'jR' | 'jL' (cotovelo) ou 'C' (cabeça: [x, y, raio]) */
export const maoDe = (k, o, lado = 'R') => { const key = k + JSON.stringify(o); let s = MC.get(key); if (!s) { s = {}; boneco(new PenC(rascunho), rascunho, k, o, s); if (MC.size > 4000) MC.clear(); MC.set(key, s); } return s[lado]; };
/** ponto do cartão -> mundo, com o cartão girado para a câmera (dz: metros para a frente) */
export const noMundo = (a, cam, [px, py], dz = 0.12) => { const yaw = Math.atan2(cam[0] - a.x, cam[2] - a.z), s = a.scale ?? 1, X = (px - CX) * SUn * s, Y = (DH - py) * SUn * s; return [a.x + Math.cos(yaw) * X + Math.sin(yaw) * dz, a.y + Y, a.z - Math.sin(yaw) * X + Math.cos(yaw) * dz]; };
