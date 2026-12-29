// Cartões de "Dez mil socos por dia, por gratidão": o elenco e as peças novas desta história.
// Os personagens são nossos: nenhum copia rosto, cabelo, roupa ou símbolo da obra citada na fala.
import { INK } from './toonbase.js';
import { boneco, E, OBJ, suave, rad, cl, lerp, CX, SOLA, DW, DH, SUn, MEMBRO, LUVA } from './boneco.js';
import { fig, maoDe, noMundo } from './figura.js';
export { boneco, E, OBJ, suave, rad, cl, lerp, CX, SOLA, DW, DH, SUn, fig, maoDe, noMundo };

// ---------- elenco ----------
const REM1 = '#d9a24a', REM2 = '#7d8f5a', REM3 = '#5f7f9c';
const BRANCA = '#d8d6e2'; // cabelo, barba e bigode brancos desde o primeiro quadro (pedido do usuário): o mesmo tom do velho do vídeo aprovado
// o herói: cabelo com mechas, contorno macio por dentro (senão a barba branca parece touca) e faixa amarela na testa
const heroi = { corpo: 'forte', roupa: '#c44a26', gola: '#6e2415', faixa: '#2d2738', cab: 'curto', cor: BRANCA, seed: 31, tufo: 27, macio: true, nuca: 0.93, fita: '#e9a835', barba: BRANCA, barbaF: 'cheia', barbaL: 0.18 };
// a roupa, igual em todas as idades: troque só a palavra em ROUPA (as quatro são desenho nosso)
const AT = ['#f1e6cf', '#ecdfc4', '#e3d3b2', '#d8c59f'];                                            // ataduras: amarelam com os anos
export const ROUPAS = {
  atual: () => ({ cachecol: '#e6a52e' }),                                                           // túnica e cachecol
  quimono: (i) => ({ gola: ['#e9a835', '#e0a03a', '#d2963f', '#bd8a48'][i], golaW: 21, faixaP: '#e9a835', no: true, comp: 0.2, hw: 113, calca: ['#8f2f22', '#87301f', '#7f3524', '#774032'][i], calcaL: 36, manga: { k: 0.48, barra: ['#e9a835', '#e0a03a', '#d2963f', '#bd8a48'][i] }, atadura: AT[i], fitaL: [1, 0.95, 0.88, 0.8][i], remsS: [], remsC: [[], [], [[1, 0.6, REM3]], [[1, 0.6, REM3], [-1, 0.42, REM1]]][i] }),
  monge: (i) => ({ gola: '#f1e6cf', manto: ['#e6a52e', '#dc9f33', '#cd963b', '#b88b46'][i], faixa: '#6e4326', no: true, comp: 0.62, contas: '#8a4b2c', atadura: AT[i] }),
  casaco: (i) => ({ haori: ['#34446f', '#36456b', '#3a4866', '#414c62'][i], barra: ['#e9a835', '#e0a03a', '#d2963f', '#bd8a48'][i], gola: '#f1e6cf', comp: 0.5, calca: '#8f2f22', calcaL: 36, manga: { k: 0.6, w0: 28, w1: 50, cor: ['#34446f', '#36456b', '#3a4866', '#414c62'][i], barra: ['#e9a835', '#e0a03a', '#d2963f', '#bd8a48'][i] }, atadura: AT[i], fitaL: [1, 0.95, 0.88, 0.8][i], rems: [] }),
};
const ROUPA = globalThis.ROUPA ?? 'quimono';
const IDADES = [
  {},                                                                                               // 46 anos
  { roupa: '#b94c2b', cab: 'longo', cabL: 0.12, barbaL: 0.3, rasgo: 0.25, rems: [[-40, 150, 21, 18, -0.14, REM1]], cachL: 0.94 },
  { roupa: '#ad5233', cab: 'longo', cabL: 0.5, barbaL: 0.6, bigode: BRANCA, bigodeF: 'cheio', rasgo: 0.6, rems: [[-42, 150, 22, 19, -0.14, REM1], [46, 92, 18, 16, 0.2, REM2]], remsS: [[44, 62, 24, 21, 0.12, REM3]], cachL: 0.8, fita: '#dd9f38' },
  { roupa: '#a55d40', gola: '#5e2a1e', cab: 'longo', cabL: 1, barbaL: 1, bigode: BRANCA, bigodeF: 'cheio', rasgo: 1, rems: [[-42, 150, 23, 20, -0.14, REM1], [46, 92, 20, 17, 0.2, REM2]], remsS: [[44, 62, 26, 22, 0.12, REM3], [-52, 88, 22, 18, -0.2, REM1]], cachL: 0.62, fita: '#cf963e' },
];
const NU = { nu: true, peito: true, roupa: '#fdfbff', manga: null, manto: null, haori: null, cachecol: null, contas: null, no: true, comp: 0.2, hw: 104, calcaL: 36, rems: [], remsS: [] };
const veste = (r, i) => ({ ...heroi, ...IDADES[i], ...ROUPAS[r](i) });
for (const r in ROUPAS) for (const i of [0, 1, 2, 3]) E[`${r}${i}`] = veste(r, i);                    // para a folha de roupas
Object.assign(E, {
  // o herói em quatro idades: 46 anos, um inverno, dois invernos, 50 anos
  heroi: veste(ROUPA, 0), heroi1: veste(ROUPA, 1), heroi2: veste(ROUPA, 2),
  // lembranças de luz: ele menino e ele moço (só a silhueta dourada aparece)
  menino: { corpo: 'menino', roupa: '#d8a040', gola: '#8a5a20', faixa: '#5a3a1c', cab: 'curto', cor: '#7a5226', seed: 31, tufo: 24, fita: '#fff0c0', fitaL: 0.6, comp: 0.24, calca: '#b8842f', calcaL: 27, no: true, noL: 0.7 },
  moco1: { corpo: 'adulto', roupa: '#d8a040', gola: '#8a5a20', faixa: '#5a3a1c', cab: 'curto', cor: '#7a5226', seed: 31, tufo: 27, fita: '#fff0c0', fitaL: 0.9, comp: 0.2, calca: '#b8842f', calcaL: 32, no: true, manga: { k: 0.46, w0: 23, w1: 34 } },
  // sem camisa: a parte de cima do quimono rasgou e voou, e não volta mais (pedido do usuário). Ficam a calça, as ataduras e os restos do quimono presos na faixa.
  heroiS: { ...veste(ROUPA, 2), ...NU, resto: '#b04e2e', calca: '#7f3524', rasgo: 0.7 },
  heroi4: { ...veste(ROUPA, 3), ...NU, resto: '#a55d40', calca: '#774032', rasgo: 1 },
  // o mestre do dojô e a turma
  mestre: { corpo: 'velho', roupa: '#4a4270', gola: '#27223f', faixa: '#d8bf82', haori: '#2f5b5e', barra: '#1c3a3d', cab: 'careca', cor: '#8f8a98', seed: 77, sobr: '#a9a4b3', bigode: '#a9a4b3', bigodeF: 'cheio' },
  aluno1: { corpo: 'menino', roupa: '#9dbbd6', gola: '#5f84a8', faixa: '#fbf6ea', cab: 'tigela', cor: '#2d2433', seed: 14 },
  aluno2: { corpo: 'mulher', roupa: '#9dbbd6', gola: '#5f84a8', faixa: '#5d9a58', cab: 'rabo', cor: '#4a2f2a', seed: 43, elastico: '#5d9a58' },
  aluno3: { corpo: 'forte', roupa: '#9dbbd6', gola: '#5f84a8', faixa: '#7a4b2a', cab: 'coquinho', cor: '#2a2230', seed: 36 },
  aluno4: { corpo: 'adulto', roupa: '#9dbbd6', gola: '#5f84a8', faixa: '#e6b83a', cab: 'curto', cor: '#6a4630', seed: 91 },
  // hoje: o fã e a moça do celular
  fa: { corpo: 'adulto', traje: 'moletom', roupa: '#3f9a6e', gola: '#f4efe2', calca: '#38476f', cab: 'tigela', cor: '#2a2230', seed: 19, fita: '#fbf6ea' },
  moca: { corpo: 'mulher', traje: 'moletom', roupa: '#e0568a', gola: '#fff0f5', calca: '#4b4668', cab: 'rabo', cor: '#3b2630', seed: 58, elastico: '#ffd43b' },
});

// ---------- objetos na mão (em volta de 0,0 = a palma) ----------
const cantos = (w, h, r) => { const P = []; for (const [x, y, a] of [[w - r, -h + r, -90], [w - r, h - r, 0], [-w + r, h - r, 90], [-w + r, -h + r, 180]]) for (let i = 0; i <= 4; i++) { const t = rad(a + i * 22.5); P.push([x + r * Math.cos(t), y + r * Math.sin(t)]); } return P; };
Object.assign(OBJ, {
  /** celular visto por trás (quem segura olha a tela); tela: true mostra a frente */
  celular: (p, o = {}) => { p.ol = 7; const P = cantos(35, 62, 13).map(([x, y]) => [x, y - 40]); p.poly(P, o.tela ? '#2b2b3a' : '#4a4d66', 8);
    if (o.tela) { p.poly(cantos(28, 53, 8).map(([x, y]) => [x, y - 40]), '#bfe3ff', 0); p.det(P, () => { for (let r = 0; r < 4; r++) for (let c = -1; c <= 1; c++) p.dot(c * 16, -72 + r * 21, 5, '#33507a'); }); }
    else { p.poly(cantos(13, 13, 5).map(([x, y]) => [x + 14, y - 80]), '#31334a', 4); p.dot(14, -80, 6, '#8fb8e8'); } },
  /** tigela com um morro de arroz */
  arroz: (p) => { p.ol = 7; const M = suave([[-56, -34], [-50, -72], [-26, -104], [6, -112], [34, -98], [52, -70], [57, -34]], 6); p.poly(M, '#fffaf0', 8); for (const [x, y] of [[-24, -62], [4, -84], [26, -60], [-2, -56], [-34, -48], [38, -48]]) p.stroke([[x - 5, y + 2], [x + 5, y - 2]], 4, '#cfc4b4'); p.ell(8, -100, 12, 11, '#d8432e', 6);
    p.poly(suave([[-64, -38], [64, -38], [56, 0], [30, 22], [-30, 22], [-56, 0]], 6), '#3f6fb0', 8); p.stroke([[-58, -14], [58, -14]], 8, '#f4efe2'); },
  /** caneta grossa */
  caneta: (p, o = {}) => { p.ol = 6; p.line([[0, 34], [0, -44]], '#f4efe2', 20); p.line([[0, -40], [0, -58]], o.tinta ?? '#e2453c', 15); p.poly([[-6, -62], [6, -62], [3, -80], [-3, -80]], o.tinta ?? '#e2453c', 5); },
  /** palitinhos */
  palitos: (p) => { p.ol = 5; for (const k of [-1, 1]) p.line([[k * 3, 24], [k * 11, -96]], '#b5743c', 7); },
});

// ---------- poses do soco ----------
/** chaves da pose: guarda (punhos na cintura) e soco (braço esticado); misturar com golpeT */
export const POSE = {
  guarda: { modo: 'base', R: [34, 118], L: [34, 118], punho: 'RL' },
  soco: { modo: 'base', retoR: 1, R: [240, 22], L: [34, 118], punho: 'RL' },
  perfilGuarda: { modo: 'base', dir: 1, facing: 1, R: [10, 122], L: [22, 116], punho: 'RL' },
  perfilSoco: { modo: 'base', dir: 1, facing: 1, retoR: 1, R: [240, 16], L: [22, 116], punho: 'RL', incl: 4 },
  reza: { maos: 'juntas' },
};
/** tombado: o mesmo cartão, deitado (roll em graus) */
export const caido = (o = {}) => { const { quem = 'heroi', roll = 88, x, y, ...oo } = o; return { ...fig(quem, { modo: 'pe', facing: 1, expr: 'dazed', L: [10, 190], R: [10, 190], ...oo }), roll: -rad(roll), sombra: false, ...(x === undefined ? {} : { x }), ...(y === undefined ? {} : { y }) }; };
/** leque de socos: n braços ao mesmo tempo, direita e esquerda alternadas, espalhados em volta do soco (fase muda o desenho do leque) */
export const leque = (n = 6, fase = 0) => Array.from({ length: n }, (_, i) => { const v = ((i * 0.618 + fase) % 1) * 2 - 1, r = Math.abs(v) * 34 + (i % 3) * 13; return i % 2 ? [286 - r, 20 + v * 170, 'x'] : [236 - r, 22 + v * 170]; });
/** braços riscando de costas, dos dois lados */
export const lequeCostas = (n = 6, fase = 0) => Array.from({ length: n }, (_, i) => { const v = (i * 0.618 + fase) % 1; return [70 + 130 * ((i * 0.38 + fase * 1.7) % 1), -170 + 190 * v, i % 2 ? 1 : -1]; });
/** nota de música que sai do assobio (q 0..1) */
export const nota = (q, i = 0) => ({ key: `nota|${Math.round(q * 24)}|${i}`, dw: 260, dh: 300, res: 0.9, sombra: false, draw: (p, g) => { g.globalAlpha = Math.min(1, q * 8) * (1 - cl((q - 0.7) / 0.3)); g.save(); g.translate(130, 210); g.rotate(rad(12 * Math.sin(q * 9 + i))); p.ol = 7; p.stroke([[20, 0], [20, -120]], 13); if (i % 2) p.poly([[20, -124], [70, -92], [66, -58], [20, -86]], '#2c2140', 7); else { p.stroke([[104, -14], [104, -136]], 13); p.poly([[14, -124], [110, -142], [110, -110], [14, -92]], '#2c2140', 6); p.ell(84, -10, 26, 19, '#2c2140', 7, 0, 360, -18); } p.ell(0, 4, 26, 19, '#2c2140', 7, 0, 360, -18); g.restore(); g.globalAlpha = 1; } });

// ---------- passarinho e neve acumulada ----------
const ave = (p, x, y, s = 1, q = 0) => { const P = (L) => L.map(([a, b]) => [x + a * s, y + b * s]); p.ol = 7 * s;
  p.stroke(P([[-6, -4], [-6, 10]]), 6 * s); p.stroke(P([[9, -4], [9, 10]]), 6 * s); p.poly(P(suave([[-34, -34], [-72, -48], [-78, -36], [-40, -14]], 5)), '#3f77b8', 7 * s);
  const CO = P(suave([[42, -46 - q * 3], [30, -78 - q * 4], [2, -84 - q * 4], [-26, -62], [-40, -32], [-22, -6], [12, -2], [38, -18]], 6)); p.peca(CO, '#5b9bd8', 'esfera'); p.det(CO, () => p.ell(x + 20 * s, y - 14 * s, 34 * s, 26 * s, '#fff3dc', 0)); p.contorno(CO, 8 * s);
  p.poly(P([[42, -58 - q * 3], [66, -50 - q * 3], [42, -43 - q * 3]]), '#f2a03a', 6 * s); p.dot(x + 25 * s, y - (60 + q * 3) * s, 5.5 * s); p.poly(P(suave([[-6, -50], [-34, -40], [-44, -20], [-18, -20], [2, -34]], 5)), '#3f77b8', 6 * s); };
export const passarinho = (q = 0) => ({ key: 'ave|' + Math.round(q * 6), dw: 260, dh: 200, res: 1, lit: true, relevo: true, draw: (p) => ave(p, 130, 176, 1.25, q) });
/** neve acumulada na cabeça e nos ombros (n 0..1), por cima do boneco; a cabeça vem de maoDe(..., 'C') */
const acumulo = (p, [x, y, r], n) => { if (n <= 0) return; const h = r * 0.95, k = 0.2 + 0.5 * n, T = suave([[x - r * 0.8, y - h * 0.52], [x - r * 0.72, y - h * (0.72 + k * 0.5)], [x - r * 0.3, y - h * (0.98 + k * 0.7)], [x + r * 0.16, y - h * (1.0 + k * 0.72)], [x + r * 0.62, y - h * (0.8 + k * 0.6)], [x + r * 0.8, y - h * 0.5], [x + r * 0.55, y - h * 0.66], [x + r * 0.28, y - h * 0.62], [x, y - h * 0.76], [x - r * 0.34, y - h * 0.62], [x - r * 0.58, y - h * 0.7]], 6); p.peca(T, '#ffffff', 'esfera'); p.contorno(T, 8, 0.25); };
/** o herói ajoelhado rezando, com neve na cabeça e o passarinho em cima */
export const rezando = (o = {}) => { const { quem = 'heroi4', neve = 0.8, ave: temAve = true, q = 0, ...oo } = o, op = { modo: 'sentado', maos: 'juntas', expr: 'smile_closed', ...oo }, { res = 1, ...ob } = op; return { key: `rezando|${quem}|${neve.toFixed(2)}|${temAve}|${Math.round(q * 6)}|` + JSON.stringify(ob), dw: DW, dh: DH, res, lit: true, relevo: true, draw: (p, g) => { boneco(p, g, quem, ob); const C = maoDe(quem, ob, 'C'); acumulo(p, C, neve); if (temAve) ave(p, C[0] + 6, C[1] - C[2] * 0.95 * (1.14 + 0.36 * neve), 0.92, q); } }; };
/** qualquer pose, com neve acumulada na cabeça (n 0..1) */
export const nevado = (quem, o = {}, n = 0.5) => { const { res = 1, ...ob } = o; return { key: `nevado|${quem}|${n.toFixed(2)}|` + JSON.stringify(ob), dw: DW, dh: DH, res, lit: true, relevo: true, draw: (p, g) => { boneco(p, g, quem, ob); acumulo(p, maoDe(quem, ob, 'C'), n); } }; };
/** tábua de treino, de pé e em perspectiva; q = segundos desde a quebra (negativo = inteira). O soco entra no ponto (450, 600) */
export const tabuaQ = (q = -1) => ({ key: 'tab|' + Math.round(Math.max(-0.05, q) * 30), dw: 1100, dh: 1200, res: 0.85, lit: true, draw: (p, g) => { const X = 450, Y = 600, C1 = '#e0a860', C2 = '#b87a40', C3 = '#8a5630', Z = [[-46, 6], [-26, -16], [-8, 14], [8, -10], [22, 8], [40, -6]];
  const meia = (s) => { const T = s < 0 ? [[-46, -176], [20, -196], ...Z.filter((v) => v[0] < 23).reverse()] : [[-46, 176], [20, 196], ...Z.filter((v) => v[0] < 23).reverse()], L = s < 0 ? [[20, -196], [42, -188], Z[5], Z[4]] : [[20, 196], [42, 188], Z[5], Z[4]]; p.poly(L, C3, 8); p.poly(T, C1, 8); p.clip(T, () => { for (const [x, d] of [[-34, 6], [-19, -5], [-3, 4], [11, -3]]) p.stroke([[x, s * 200], [x + d, s * 96], [x, 0]], 4, C2); }); };
  if (q < 0) { g.save(); g.translate(X, Y); meia(-1); meia(1); g.restore(); return; }
  for (const s of [-1, 1]) { g.save(); g.translate(X + (s < 0 ? 620 : 300) * q, Y + s * 40 + (s < 0 ? -1500 * q + 1900 * q * q : 160 * q + 1700 * q * q)); g.rotate(s < 0 ? 6.4 * q : -3.4 * q); g.translate(0, -s * 40); meia(s); g.restore(); }
  for (let i = 0; i < 9; i++) { const v = 330 + 420 * R1(i + 3), an = (R1(i + 9) - 0.6) * 2.2, x = X + Math.cos(an) * v * q * 1.4, y = Y + Math.sin(an) * v * q * 1.4 + 1500 * q * q, r = 6 * q * (R1(i) - 0.5) * 6 + i; g.save(); g.translate(x, y); g.rotate(r); p.poly([[-20, -5], [16, -7], [24, 2], [-12, 7]], i % 2 ? C1 : C2, 5); g.restore(); } } });
/** pedaços de pano que voam da barra (q 0..1), a partir do centro (300, 300) */
export const trapos = (q) => ({ key: 'trp|' + Math.round(q * 30), dw: 600, dh: 800, res: 0.8, draw: (p, g) => { g.globalAlpha = 1 - cl((q - 0.7) / 0.3); for (let i = 0; i < 9; i++) { const l = i % 2 ? 1 : -1, t = q * 0.9, x = 300 + l * (70 + 46 * R1(i + 4) + (170 + 330 * R1(i + 21)) * t), y = 300 - (120 + 300 * R1(i + 13)) * t + 420 * t * t, r = 17 + 14 * R1(i + 8), w = q * 9 * (R1(i) - 0.5) + i; g.save(); g.translate(x, y); g.rotate(w); g.scale(1, 0.55 + 0.45 * Math.sin(q * 14 + i)); p.poly([[-r, -r * 0.5], [-r * 0.2, -r * 0.75], [r * 0.9, -r * 0.4], [r * 0.55, r * 0.1], [r, r * 0.6], [0, r * 0.45], [-r * 0.7, r * 0.8]], i % 2 ? '#c9502c' : '#a8401f', 6); g.restore(); } g.globalAlpha = 1; } });
/** traço riscado na pedra, desenhado de cima para baixo (q 0..1); o meio fica em (100, 200) */
export const tracinho = (q, n = 0) => ({ key: `trc|${Math.round(q * 20)}|${n}`, dw: 200, dh: 400, res: 1.2, sombra: false, draw: (p) => { if (q <= 0) return; const y1 = lerp(56, 346, q); p.stroke([[104, 58], [101, y1]], 60, '#4a3f66'); p.stroke([[100, 54], [97, y1 - 4]], 38, '#fffaf0'); } });
/** montinho de neve alto, com a borda de baixo sumindo no chão (largura w em unidades) */
export const montao = (n = 0, w = 760, h = 300) => ({ key: `mont|${n}|${w}|${h}`, dw: 1000, dh: 460, res: 1, lit: true, relevo: true, draw: (p) => { const X = 500, B = 452, T = suave([[X - w * 0.56, B], [X - w * 0.5, B - h * 0.2], [X - w * 0.36, B - h * 0.52], [X - w * 0.2, B - h * 0.66], [X - w * 0.05, B - h * (0.98 - 0.06 * n)], [X + w * 0.13, B - h * 0.88], [X + w * 0.25, B - h * 0.6], [X + w * 0.4, B - h * 0.44], [X + w * 0.52, B - h * 0.16], [X + w * 0.57, B]], 7); p.peca(T, '#fbfcff', 'esfera', { cx: X, cy: B, a: w * 0.6, b: h * 1.05 }); p.det(T, () => { for (const [x, y, r] of [[-0.3, 0.2, 60], [0.05, 0.46, 84], [0.3, 0.16, 62]]) p.arc(X + x * w, B - y * h, r, r * 0.5, 200, 330, 5, '#b7c4ea'); }); p.contorno(T, 9, 0.3); } });
/** o braço que sai da neve: sobe s (0..1), mão aberta para cima (abre) ou fechada; balanço em graus */
export const bracoNeve = (s, giro = 0, fechada = false) => ({ key: `brn|${Math.round(s * 30)}|${Math.round(giro)}|${fechada}`, dw: 440, dh: 640, res: 1.2, lit: true, relevo: true, draw: (p, g) => { const y = lerp(700, 150, s); g.save(); g.translate(220, 620); g.rotate(rad(giro)); g.translate(-220, -620); p.tubos([[[[214, 660], [228, lerp(660, y, 0.5)], [220, y + 20]], 25]], MEMBRO, 8); if (fechada) p.bolas([[220, y, 45, 43, 0]], LUVA, 8); else p.bolas([[220, y - 6, 33, 47, 0], [184, y + 18, 26, 15, -140]], LUVA, 8); g.restore(); } });
/** linhas de pico correndo para o punho, por cima da cena (tela inteira, 3 quadros; v muda o desenho) */
export const linhasPico = (v = 0, [X, Y] = [610, 760]) => ({ key: `lpk|${v}|${X}|${Y}`, dw: 1080, dh: 1920, res: 1, draw: (p) => { const n = 44; for (let i = 0; i < n; i++) { const a = ((i + 0.35 * v + 0.6 * R1(i + v * 7)) / n) * 6.283, c = Math.cos(a), s = Math.sin(a), R = Math.min(c > 0 ? (1080 - X) / c : c < 0 ? -X / c : 1e9, s > 0 ? (1920 - Y) / s : s < 0 ? -Y / s : 1e9) + 40, r0 = Math.max(330, R * (Math.abs(s) < 0.62 ? 0.8 + 0.12 * R1(i + 5) : 0.42 + 0.34 * R1(i + 5 + v * 3) + 0.05 * v)), w = 15 + 26 * R1(i + 9 + v); if (r0 > R - 60) continue; p.poly([[X + c * r0, Y + s * r0], [X + c * R - s * w, Y + s * R + c * w], [X + c * R + s * w, Y + s * R - c * w]], i % 4 ? '#ffffff' : '#fff0b8', 9); } } });
// ---------- ar empurrado pelo soco ----------
const R1 = (i) => { const x = Math.sin(i * 91.7 + 13.1) * 43758.5453; return x - Math.floor(x); };
/** sopro do soco para a direita: dois anéis de ar em perspectiva, riscos retos e a neve (ou flor, ou folha) empurrada. pr 0..1; o punho fica em (150, 500) */
export const rajada = (pr, cor = '#ffffff') => ({ key: `raj|${Math.round(pr * 40)}|${cor}`, dw: 1100, dh: 1000, res: 0.9, draw: (p, g) => { if (pr <= 0 || pr >= 1) return; const eo = 1 - (1 - pr) ** 2.6, some = 1 - cl((pr - 0.62) / 0.38), x0 = 150, y0 = 500; g.globalAlpha = some; p.ol = 8;
  const tufo = (x, y, r) => { const B = [[-0.85, 0.22, 0.66], [0.85, 0.26, 0.62], [-0.3, -0.34, 0.7], [0.36, -0.3, 0.64], [0, 0.1, 0.95]]; for (const [a, b, k] of B) p.ell(x + a * r, y + b * r, r * k, r * k * 0.92, mulCor(cor, 0.84), 8); for (const [a, b, k] of B) p.ell(x + a * r, y + b * r, r * k - 3, r * k * 0.92 - 3, mulCor(cor, 0.84), 0); for (const [a, b, k] of B) p.ell(x + a * r - r * 0.09, y + b * r - r * 0.12, r * k * 0.8, r * k * 0.7, cor, 0); };
  // cone de ar comprimido, do punho até o anel grande
  const c2 = x0 + 60 + 190 * eo, r2 = 80 + 170 * eo, CO = [[x0 + 24, y0 - 30], [c2, y0 - r2 * 0.97], [c2 + 60, y0 - r2 * 0.5], [c2 + 74, y0], [c2 + 60, y0 + r2 * 0.5], [c2, y0 + r2 * 0.97], [x0 + 24, y0 + 30]], gd = g.createLinearGradient(x0, 0, c2 + 60, 0); gd.addColorStop(0, 'rgba(255,255,255,0.72)'); gd.addColorStop(0.55, 'rgba(255,255,255,0.3)'); gd.addColorStop(1, 'rgba(255,255,255,0.1)'); p.path(CO, true); g.fillStyle = gd; g.fill();
  // o que voa por trás do anel
  for (let i = 0; i < 6; i++) { const a = lerp(-1.08, 1.08, i / 5), d = (230 + 130 * R1(i + 30)) * eo; tufo(x0 + 60 + Math.cos(a) * d, y0 + Math.sin(a) * d * 0.98 + 40 * pr * pr, (24 + 20 * R1(i + 40)) * (0.5 + 0.5 * eo)); }
  // riscos: finos nas pontas, sempre para a frente
  for (let i = 0; i < 6; i++) { const k = i - 2.5, y = y0 + k * 58 + 14 * (R1(i) - 0.5), a = x0 + 66 + 30 * Math.abs(k), b = a + (320 + 270 * R1(i + 7)) * eo, h = 7 + 5 * R1(i + 11); p.poly([[a, y], [lerp(a, b, 0.25), y - h], [b, y + k * 14], [lerp(a, b, 0.25), y + h]], '#ffffff', 5); }
  // anéis: elipse inteira, mais grossa embaixo e à direita, com o miolo aberto
  const anel = (cx, rx, ry, w) => { const F2 = [], T = []; for (let i = 0; i <= 60; i++) { const a = (i / 60) * Math.PI * 2, k = 0.72 + 0.28 * Math.cos(a - 0.5); F2.push([cx + rx * Math.cos(a), y0 + ry * Math.sin(a)]); T.push([cx + (rx - w * 0.5 * k) * Math.cos(a), y0 + (ry - w * k) * Math.sin(a)]); } g.beginPath(); F2.forEach(([x, y], i) => (i ? g.lineTo(x, y) : g.moveTo(x, y))); g.closePath(); T.reverse().forEach(([x, y], i) => (i ? g.lineTo(x, y) : g.moveTo(x, y))); g.closePath(); g.fillStyle = '#ffffff'; g.fill('evenodd'); p.path(F2, true); g.lineWidth = 8; g.strokeStyle = INK; g.lineJoin = 'round'; g.stroke(); p.path(T, true); g.lineWidth = 6; g.stroke(); };
  anel(x0 + 4 + 14 * eo, 20 + 24 * eo, 58 + 78 * eo, 24); anel(c2, 32 + 52 * eo, r2, 34);
  // na frente: pedacinhos
  for (let i = 0; i < 12; i++) { const a = (R1(i + 60) - 0.5) * 1.6, d = (230 + 520 * R1(i + 70)) * eo, r = 7 + 10 * R1(i + 80); p.ell(x0 + 60 + Math.cos(a) * d, y0 + Math.sin(a) * d * 0.8 + 50 * pr * pr, r, r * 0.88, cor, 6); } g.globalAlpha = 1; } });
const mulCor = (h, k) => { const n = parseInt(h.slice(1), 16); return '#' + [16, 8, 0].map((s) => Math.round(((n >> s) & 255) * (s ? k : Math.min(1, k + 0.08))).toString(16).padStart(2, '0')).join(''); };
/** vapor da respiração: três bolinhas que crescem e somem (pr 0..1) */
export const vapor = (pr, d = 1) => ({ key: `vap|${Math.round(pr * 26)}|${d}`, dw: 400, dh: 260, res: 0.9, sombra: false, draw: (p, g) => { if (pr <= 0 || pr >= 1) return; const B = []; for (const [x, y, r, a] of [[84, 168, 20, 0], [136, 146, 30, 0.08], [200, 146, 38, 0.16], [172, 112, 27, 0.2], [248, 124, 27, 0.24]]) { const q = cl((pr - a) / 0.4); if (q > 0) B.push([d > 0 ? x + 60 * pr : 400 - x - 60 * pr, y - 30 * pr, r * (0.35 + 0.65 * q)]); } g.globalAlpha = 1 - cl((pr - 0.45) / 0.55); p.ol = 5; for (const [x, y, r] of B) p.ell(x, y, r + 2, (r + 2) * 0.86, '#7f86c8', 0); for (const [x, y, r] of B) p.ell(x, y, r - 2, (r - 2) * 0.86, '#ffffff', 0); g.globalAlpha = 1; } });
/** torrão de neve que cai do galho e se desfaz (pr 0..1) */
export const torrao = (pr, i = 0) => ({ key: `tor|${Math.round(pr * 30)}|${i}`, dw: 240, dh: 240, res: 0.7, draw: (p) => { const r = 52 * (1 - 0.35 * pr); for (let k = 0; k < 5; k++) { const a = k * 1.26 + i, d = 26 + 46 * pr; p.ell(120 + Math.cos(a) * d, 120 + Math.sin(a) * d * 0.8, r * 0.5, r * 0.46, '#ffffff', 7); } p.ell(120, 120, r, r * 0.86, '#ffffff', 7); p.ell(120, 120, r * 0.92, r * 0.78, '#ffffff', 0); } });
// ---------- meditação e agradecimento ----------
/** figura de luz dourada: qualquer personagem, em qualquer pose, feito de luz (a 0..1 = presença; some para baixo) */
export const ouro = (k, o = {}, a = 1) => { const { res = 1, ...ob } = o, q = Math.round(cl(a) * 20) / 20; return { key: `ouro|${k}|${q}|` + JSON.stringify(ob), dw: DW, dh: DH, res, lit: false, glow: 1.2, fog: false, sombra: false, draw: (p, g) => { if (q <= 0) return; boneco(p, g, k, ob); g.save(); g.globalCompositeOperation = 'source-atop'; const c = g.createLinearGradient(0, 330, 0, 1180); c.addColorStop(0, 'rgba(255,238,170,0.66)'); c.addColorStop(0.5, 'rgba(255,208,96,0.7)'); c.addColorStop(1, 'rgba(255,168,52,0.74)'); g.fillStyle = c; g.fillRect(-60, -60, DW + 120, DH + 120);
  g.save(); g.setTransform(1, 0, 0, 1, 0, 0); g.globalCompositeOperation = 'destination-over'; for (const [b, cor] of [[9, 'rgba(255,244,196,0.95)'], [34, 'rgba(255,190,74,0.9)']]) { g.shadowColor = cor; g.shadowBlur = b * res; g.drawImage(g.canvas, 0, 0); } g.restore();
  g.globalCompositeOperation = 'destination-in'; const m = g.createLinearGradient(0, 760, 0, 1195); m.addColorStop(0, `rgba(0,0,0,${0.97 * q})`); m.addColorStop(1, `rgba(0,0,0,${0.1 * q})`); g.fillStyle = m; g.fillRect(-60, -60, DW + 120, DH + 120); g.restore(); } }; };
/** respiração dourada que sai da boca e vai se abrindo (q 0..1; d = lado); a boca fica em (60, 200) */
export const sopro = (q, d = 1) => ({ key: `spr|${Math.round(q * 40)}|${d}`, dw: 700, dh: 400, res: 0.9, sombra: false, lit: false, glow: 1.25, fog: false, draw: (p, g) => { if (q <= 0 || q >= 1) return; for (let i = 0; i < 80; i++) { const t0 = i / 80 * 0.62, u = cl((q - t0) / 0.5); if (u <= 0 || u >= 1) continue; const e = 1 - (1 - u) ** 1.9, L = 90 + 470 * R1(i + 2), x = 60 + L * e, y = 200 + (R1(i + 9) - 0.5) * 210 * e ** 1.3 - 70 * e * e + 12 * Math.sin(u * 7 + i * 1.7), r = (2.4 + 4.6 * R1(i + 5)) * (0.6 + 0.6 * u), X = d > 0 ? x : 700 - x; g.globalAlpha = Math.min(1, u * 7) * (1 - u) ** 0.7; const c = g.createRadialGradient(X, y, 0, X, y, r * 2.6); c.addColorStop(0, 'rgba(255,248,206,1)'); c.addColorStop(0.32, 'rgba(255,214,104,0.95)'); c.addColorStop(1, 'rgba(255,176,60,0)'); g.fillStyle = c; g.beginPath(); g.arc(X, y, r * 2.6, 0, 7); g.fill(); } g.globalAlpha = 1; } });
/** faíscas douradas que sobem das mãos juntas (q 0..1), a partir de (250, 420) */
export const faiscas = (q, n = 40) => ({ key: `fai|${Math.round(q * 40)}|${n}`, dw: 500, dh: 560, res: 0.9, sombra: false, lit: false, glow: 1.25, fog: false, draw: (p, g) => { if (q <= 0 || q >= 1) return; for (let i = 0; i < n; i++) { const u = cl((q - 0.4 * R1(i + 3)) / 0.6); if (u <= 0 || u >= 1) continue; const an = (R1(i + 7) - 0.5) * 2.6, L = 90 + 230 * R1(i + 13), e = 1 - (1 - u) ** 2, x = 250 + Math.sin(an) * L * e, y = 420 - Math.cos(an * 0.8) * L * 1.1 * e, r = (1.8 + 3.4 * R1(i + 17)) * (1 - 0.4 * u); g.globalAlpha = Math.min(1, u * 6) * (1 - u) ** 0.6; const c = g.createRadialGradient(x, y, 0, x, y, r * 2.8); c.addColorStop(0, 'rgba(255,250,214,1)'); c.addColorStop(0.3, 'rgba(255,216,110,0.95)'); c.addColorStop(1, 'rgba(255,176,60,0)'); g.fillStyle = c; g.beginPath(); g.arc(x, y, r * 2.8, 0, 7); g.fill(); } g.globalAlpha = 1; } });
/** onda dourada que se abre no chão (usar deitada: flat rx = -90°); q 0..1 */
export const ondaChao = (q) => ({ key: `ond|${Math.round(q * 40)}`, dw: 1000, dh: 1000, res: 0.6, sombra: false, lit: false, glow: 1.1, fog: false, draw: (p, g) => { if (q <= 0 || q >= 1) return; for (const [k, w, a] of [[1, 26, 0.9], [0.8, 14, 0.5]]) { const r = 470 * (1 - (1 - q) ** 1.7) * k; if (r < 4) continue; g.globalAlpha = a * (1 - q) ** 0.8; g.lineWidth = w * (1 - 0.6 * q) + 2; g.strokeStyle = '#ffd86e'; g.beginPath(); g.arc(500, 500, r, 0, 7); g.stroke(); } g.globalAlpha = 1; } });
/** a parte de cima do quimono, vazia, voando no vento (q 0..1 = tempo; o meio fica em (360, 320)) */
export const casaquinho = (q, cor = '#ad5233', barra = '#d2963f') => ({ key: `csq|${Math.round(q * 40)}|${cor}`, dw: 720, dh: 640, res: 0.95, lit: false, sombra: false, draw: (p, g) => { const w = (x, y) => [360 + x + 9 * Math.sin(q * 15 + y * 0.022), 320 + y + 13 * Math.sin(q * 17 + x * 0.018)], P = (L) => L.map(([x, y]) => w(x, y)), esc = mulCor(cor, 0.74); g.globalAlpha = 1 - cl((q - 0.86) / 0.14); p.ol = 9;
  const M = (s) => [[s * 58, -112], [s * 96, -104], [s * 214, -52 - 30 * Math.sin(q * 12 + s)], [s * 226, -18 - 30 * Math.sin(q * 12 + s)], [s * 206, -6 - 26 * Math.sin(q * 12 + s)], [s * 214, 14 - 26 * Math.sin(q * 12 + s)], [s * 176, 26 - 20 * Math.sin(q * 12 + s)], [s * 84, -22]]; for (const s of [-1, 1]) { p.poly(P(M(s)), s < 0 ? esc : cor, 9); p.stroke(P([[s * 200, -56 - 30 * Math.sin(q * 12 + s)], [s * 166, 20 - 20 * Math.sin(q * 12 + s)]]), 8, barra); }
  p.poly(P([[-44, -122], [44, -122], [92, -96], [92, 20], [104, 128], [78, 104], [60, 140], [30, 112], [4, 146], [-22, 110], [-50, 142], [-74, 106], [-104, 130], [-92, 20], [-92, -96]]), cor, 9); p.poly(P([[-38, -122], [38, -122], [4, -52]]), esc, 5); p.stroke(P([[-38, -120], [2, -48], [-34, 104]]), 21); p.stroke(P([[-38, -120], [2, -48], [-34, 104]]), 12, barra); p.stroke(P([[38, -120], [4, -56]]), 21); p.stroke(P([[38, -120], [4, -56]]), 12, barra); p.stroke(P([[52, -40], [58, 60]]), 4.5, esc); p.stroke(P([[-60, -30], [-66, 70]]), 4.5, esc); g.globalAlpha = 1; } });
/** cartão sem desenho: guarda lugar na folha de personagens */
export const vazio = () => ({ key: 'vazio', dw: 10, dh: 10, res: 0.2, sombra: false, draw: () => {} });
export { INK, MEMBRO, LUVA };
