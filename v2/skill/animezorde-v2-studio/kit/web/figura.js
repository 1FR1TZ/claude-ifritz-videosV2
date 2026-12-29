// O personagem pronto para a cena: cartão com relevo (luz e sombra do modelo 2.5D) e o ponto da mão no mundo.
import { boneco, PenC, CX, DW, DH, SUn } from './boneco.js';

/** cartão do personagem k (chave de E, no boneco.js) com as opções de pose de boneco(); extra vai direto para o ator */
export const fig = (k, o = {}, extra = {}) => { const { res = 1, ...oo } = o; return { k, o: oo, key: `${k}|${JSON.stringify(oo)}`, dw: DW, dh: DH, res, lit: true, relevo: true, draw: (p, g) => boneco(p, g, k, oo), ...extra }; }; // k e o vão no ator: é por eles que as ferramentas conferem pose, rosto e cotovelo
// ponto da mão no cartão (unidades de desenho), com cache
const rascunho = document.createElement('canvas').getContext('2d'), MC = new Map();
/** onde a mão está no cartão: lado 'R' | 'L' (mão), 'jR' | 'jL' (cotovelo) ou 'C' (cabeça: [x, y, raio]) */
export const maoDe = (k, o, lado = 'R') => { const key = k + JSON.stringify(o); let s = MC.get(key); if (!s) { s = {}; boneco(new PenC(rascunho), rascunho, k, o, s); if (MC.size > 4000) MC.clear(); MC.set(key, s); } return s[lado]; };
/** ponto do cartão -> mundo, com o cartão girado para a câmera (dz: metros para a frente) */
export const noMundo = (a, cam, [px, py], dz = 0.12) => { const yaw = Math.atan2(cam[0] - a.x, cam[2] - a.z), s = a.scale ?? 1, ro = a.roll ?? 0, X0 = (px - CX) * SUn * s, Y0 = (DH - py) * SUn * s, X = X0 * Math.cos(ro) - Y0 * Math.sin(ro), Y = X0 * Math.sin(ro) + Y0 * Math.cos(ro); return [a.x + Math.cos(yaw) * X + Math.sin(yaw) * dz, a.y + Y, a.z - Math.sin(yaw) * X + Math.cos(yaw) * dz]; };
/** pose do braço para a mão chegar num ponto do mundo: a = { x, y, z, scale } do ator, k e o = personagem e pose, alvo = [x, y, z], lado = 'R' | 'L'. Devolve [dx, dy], limitado ao tamanho do braço (max, em unidades de desenho) */
export const alcanca = (a, cam, k, o, alvo, lado = 'R', max = 150) => { const yaw = Math.atan2(cam[0] - a.x, cam[2] - a.z), s = a.scale ?? 1, X = (alvo[0] - a.x) * Math.cos(yaw) - (alvo[2] - a.z) * Math.sin(yaw), Y = alvo[1] - a.y, px = X / (SUn * s) + CX, py = DH - Y / (SUn * s), q = [40, 60], m = maoDe(k, { ...o, [lado]: q }, lado), sg = lado === 'R' ? 1 : -1, om = [m[0] - sg * q[0], m[1] - q[1]]; let dx = (px - om[0]) * sg, dy = py - om[1]; const L = Math.hypot(dx, dy); if (L > max) { dx *= max / L; dy *= max / L; } return [Math.round(dx), Math.round(dy)]; };
