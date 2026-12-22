// Animação secundária: preparação, exagero, achatar e esticar, balanço que continua depois do movimento e tremor de impacto.
// Tudo é função pura do quadro f. São recursos de PICO (abertura, golpe, susto, clímax): no corpo do vídeo, a pose é firme e o gesto é gest().
//   import { golpeT, achata, balanco, tremor, entra } from './anim.js';
const cl = (x, a = 0, b = 1) => Math.max(a, Math.min(b, x));

/** progresso de uma ação que começa no quadro a e dura dur quadros, com PREPARAÇÃO (nos prep quadros antes de a o valor fica negativo:
 *  o corpo recua) e EXAGERO (passa de 1 e volta). exagero = 1.7 dá ~10% (1.2 ≈ 5%, 2.5 ≈ 19%). Fora da ação: 0 antes, 1 depois.
 *  Use para misturar duas poses do boneco: R: lv(guarda, soco, golpeT(f, 1180, 14)). */
export const golpeT = (f, a, dur = 16, prep = 8, recuo = 0.12, exagero = 1.7) => {
  if (f < a - prep) return 0;
  if (f < a) { const u = (f - (a - prep)) / prep; return -recuo * Math.sin(u * Math.PI / 2); }          // recua
  const u = cl((f - a) / dur), c = exagero;
  return 1 + (c + 1) * (u - 1) ** 3 + c * (u - 1) ** 2;                                                   // passa do ponto e volta
};

/** achatar e esticar no impacto: devolve [sx, sy] para o campo stretch do ator. No quadro f0 achata (mais largo e mais baixo), depois
 *  estica um pouco e assenta em ~10 quadros. A base do cartão continua no chão. */
export const achata = (f, f0, forca = 0.14) => {
  const d = f - f0;
  if (d < 0 || d > 14) return [1, 1];
  const k = forca * Math.exp(-d / 4) * Math.cos(d * 0.75);
  return [1 + k, 1 - k];
};

/** balanço que continua depois que o movimento para: oscilação que some, de -1 a 1, a partir de f0.
 *  Some ao giro de um objeto na mão (rotR, rotL) ou à inclinação do corpo (incl). */
export const balanco = (f, f0, forca = 1, freq = 0.35, amort = 9) => {
  const d = f - f0;
  if (d < 0) return 0;
  return forca * Math.exp(-d / amort) * Math.sin(d * freq);
};

/** tremor de impacto num ator (não na câmera): deslocamento [dx, dy] em metros que troca de lado a cada quadro e some em dur quadros */
export const tremor = (f, f0, dur = 7, amp = 0.03) => {
  const d = f - f0;
  if (d < 0 || d >= dur) return [0, 0];
  const k = amp * (1 - d / dur), s = d % 2 ? -1 : 1;
  return [s * k, (d % 3 === 0 ? 1 : -1) * k * 0.5];
};

/** entrada de objeto com exagero: escala 0..1 que passa de 1 e volta, em dur quadros (~0,5 s = 14 quadros) */
export const entra = (f, a, dur = 14) => {
  const u = cl((f - a) / dur), c = 1.9;
  return u <= 0 ? 0 : u >= 1 ? 1 : 1 + (c + 1) * (u - 1) ** 3 + c * (u - 1) ** 2;
};
