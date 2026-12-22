// Imagem pronta (PNG ou JPG) como cartão da cena: placa, adesivo, página, ou um wallpaper e um quadro de abertura usados como fundo de transição.
// Personagem nunca entra por aqui: todo personagem é o boneco 2.5D (fig, em figura.js). Só use imagem do usuário ou com licença livre.
//   import { carregaImagens, imagem } from './imagens.js';
//   await carregaImagens('./imagens/', ['placa.png']);                       // no topo do story.js, antes do primeiro quadro
//   C('placa', imagem('placa.png', { h: 0.6 }), x, y, z, 1);                 // h = altura em metros
import { SU } from './engine.js';
const IMG = new Map();
export const carregaImagens = (pasta, nomes) => Promise.all(nomes.map((n) => new Promise((ok, erro) => {
  if (IMG.has(n)) return ok();
  const im = new Image(); im.onload = () => { IMG.set(n, im); ok(); }; im.onerror = () => erro(new Error('imagem não encontrada: ' + pasta + n)); im.src = pasta + n;
})));
/** cartão de uma imagem carregada. o: { h: altura em metros (padrão 1), lit: recebe a luz da cena (padrão false) } */
export const imagem = (nome, o = {}) => {
  const im = IMG.get(nome); if (!im) throw new Error('imagem não carregada: ' + nome);
  const dh = Math.round((o.h ?? 1) / SU), dw = Math.round(dh * im.width / im.height);
  return { key: 'img|' + nome, dw, dh, res: Math.min(1.2, im.height / dh * 1.1), lit: o.lit ?? false, draw: (p, g) => { g.imageSmoothingQuality = 'high'; g.drawImage(im, 0, 0, dw, dh); } };
};
