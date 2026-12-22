// folha de prova do modelo 2.5D: personagens em fila num chão liso, com a luz de qualquer cena (usada por tools/prova.mjs)
import { THREE, scene, camera, applyLight, renderFrame as rf, drawActors, grade, setPrevCam, toon, mesh, LOOKS } from './engine.js';
import { fig } from './figura.js';
import { LIGHTS } from './story.js';
import * as W from './world.js';
for (const g of Object.values(W.SETS ?? {})) g.visible = false; for (const d of Object.values(W.dyn ?? {})) if (d?.isObject3D) d.visible = false;
// cartões do vídeo (--mod): podem acrescentar roupas em E e trazer figuras próprias; os do modelo aprovado entram se existirem
const M = { ...(await import('./arroz.js').catch(() => ({}))), ...(window.MOD ? await import('./' + window.MOD) : {}) };
const chao = mesh(new THREE.PlaneGeometry(200, 200), toon('#ffffff')); chao.rotation.x = -Math.PI / 2; chao.userData.noInk = true; scene.add(chao);
const fogo = [new THREE.PointLight(0xff8a3a, 0, 60, 1.1)]; scene.add(fogo[0]);
window.prova = (q) => { // q: { L: [[chave, opções]...], luz | look, ovr, chao, passo, alt, fogo: [x, y, z, força] }; chave que for uma função dos cartões (ex.: carregando) também vale
  const n = q.L.length, passo = q.passo ?? 0.92, larg = n * passo; applyLight(q.look ? LOOKS[q.look] : { ...(LIGHTS[q.luz] ?? Object.values(LIGHTS)[0]), ...(q.ovr ?? {}) }, [0, 0, 0]); chao.material = toon(q.chao ?? '#c9b48a');
  if (q.fogo) { fogo[0].position.set(...q.fogo.slice(0, 3)); fogo[0].intensity = q.fogo[3]; fogo[0].distance = 46; } else fogo[0].intensity = 0;
  const alt = q.alt ?? 2.15, asp = window.TAM[0] / window.TAM[1], D = 26, h = Math.max(alt, (larg + 0.1) / asp); camera.fov = (2 * Math.atan(h / 2 / D) * 180) / Math.PI; camera.position.set(0, q.camY ?? 2.4, D); camera.up.set(0, 1, 0); camera.lookAt(0, q.meio ?? 0.86, 0); camera.updateProjectionMatrix(); camera.updateMatrixWorld();
  setPrevCam(null); drawActors(q.L.map(([k, o = {}], i) => { const { esc = 1, ...oo } = o, op = { ...oo, res: q.res ?? 1.2 }; return { id: 'p' + i, x: (i - (n - 1) / 2) * passo, y: -0.055 * esc, z: 0, scale: esc, ...(typeof M[k] === 'function' ? M[k](op) : fig(k, op)) }; }), { fogo, chao: () => 0 });
  grade.sat.value = 1.1 * 1.12; grade.vig.value = 0; grade.bloom.value = 0.5; grade.dofFocus.value = 0; return rf(); };
window.ready = true;
