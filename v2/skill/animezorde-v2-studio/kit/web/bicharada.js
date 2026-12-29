// Seis bichos prontos, com o corpo do nosso boneco: coelha, cachorro, gata, urso, raposa e rato. Desenho nosso. Basta importar este arquivo.
import { E } from './boneco.js';
const M = (k = 0.21, w0 = 25, w1 = 28) => ({ k, w0, w1 });
Object.assign(E, {
  bCoelha: { corpo: 'mulher', traje: 'vestido', roupa: '#ff6f9c', gola: '#fff3dc', ponto: '#ffd9e6', calca: '#ff6f9c', calcaC: 0.2, manga: M(0.24, 24, 27), cab: 'careca', cor: '#fdfcff', seed: 31, luvaC: '#fdfcff', focinho: { tipo: 'coelho', cor: '#ffffff', nariz: '#ff7f9f', sobe: 0.02 }, bicho: { tipo: 'coelho', dobra: 1 } },
  bCao: { corpo: 'adulto', traje: 'moletom', roupa: '#3aa06a', gola: '#fff3dc', calca: '#5a4a6a', manga: M(0.86, 27, 25), cab: 'careca', cor: '#fdfcff', seed: 47, pelo: '#e2a152', luvaC: '#e2a152', focinho: { tipo: 'cao', cor: '#fff1dc', sobe: 0.055 }, bicho: { tipo: 'cachorro', cor: '#b06f2c' } },
  bGata: { corpo: 'mulher', traje: 'vestido', roupa: '#8a6ae0', gola: '#fff3dc', calca: '#8a6ae0', manga: M(0.24, 24, 27), cab: 'careca', cor: '#fdfcff', seed: 12, pelo: '#8f87a0', luvaC: '#8f87a0', focinho: { tipo: 'gato', cor: '#fdfaff', nariz: '#ff8fae', bigode: true, sobe: 0.04 }, bicho: { tipo: 'gato', cor: '#8f87a0' } },
  bUrso: { corpo: 'forte', traje: 'camiseta', roupa: '#f2b132', gola: '#fff3dc', listra: '#d8921f', calca: '#4a4a66', calcaC: 0.9, manga: M(0.24, 28, 31), cab: 'careca', cor: '#fdfcff', seed: 23, pelo: '#b98050', luvaC: '#b98050', focinho: { tipo: 'urso', cor: '#f3d6ae', sobe: 0.05 }, bicho: { tipo: 'urso', cor: '#b98050', dentro: '#f0c79a' } },
  bRaposa: { corpo: 'adulto', traje: 'moletom', roupa: '#4a8ae0', gola: '#fff3dc', calca: '#3a3a52', manga: M(0.86, 27, 25), cab: 'careca', cor: '#fdfcff', seed: 34, pelo: '#f08a3a', luvaC: '#3a2f3e', focinho: { tipo: 'raposa', cor: '#fff6ea', sobe: 0.05 }, bicho: { tipo: 'raposa', cor: '#f08a3a', dentro: '#fff0dc', pontaE: '#fff6ea' } },
  bRato: { corpo: 'menino', traje: 'camiseta', roupa: '#e2544a', gola: '#fff3dc', calca: '#4a5aa0', calcaC: 0.9, manga: M(0.24, 25, 28), cab: 'careca', cor: '#fdfcff', seed: 45, bicho: { tipo: 'rato', cor: '#9aa0b8', dentro: '#ffb0c8' } },
});
