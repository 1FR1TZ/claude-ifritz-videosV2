// Folha de personagens do modelo 2.5D, com a luz e a sombra de verdade (Trava 2).
// uso: node tools/prova.mjs lista.json stills/elenco.jpg [largura=1500] [altura=560] [--mod arroz.js]
// lista.json = [{ "L": [["chave", { opções de boneco() }], ...], "luz": "nome em LIGHTS" | "look": "day", "chao": "#c9b48a", "fogo": [x, y, z, força] }, ...]
//   cada item vira uma faixa; `passo` = distância entre bonecos, `esc` nas opções = tamanho. --mod = arquivo de cartões que acrescenta roupas em E.
import fs from 'fs'; import { execFileSync } from 'child_process'; import { abre, grava } from './_pagina.mjs';
const a = process.argv.slice(2), im = a.indexOf('--mod'), mod = im >= 0 ? a.splice(im, 2)[1] : ''; const [lista, out = 'stills/elenco.jpg', w = '1500', h = '560'] = a;
if (!lista) { console.log('uso: node tools/prova.mjs lista.json saida.jpg [largura] [altura] [--mod cartoes.js]'); process.exit(1); }
const L = JSON.parse(fs.readFileSync(lista, 'utf8')), { pg, fecha } = await abre('web/prova.html', { init: { TAM: [Number(w), Number(h)], SCALE: 1, MOD: mod } }), F = [];
for (let i = 0; i < L.length; i++) { const f = `/tmp/prova_${process.pid}_${i}.jpg`; grava(f, await pg.evaluate((q) => window.prova(q), L[i])); F.push(f); }
await fecha(); execFileSync('python3', ['-c', 'import cv2,sys,numpy as np; cv2.imwrite(sys.argv[1], np.vstack([cv2.imread(f) for f in sys.argv[2:]]), [1, 93])', out, ...F]); F.forEach((f) => fs.unlinkSync(f)); console.log(out, L.length, 'faixa(s)');
