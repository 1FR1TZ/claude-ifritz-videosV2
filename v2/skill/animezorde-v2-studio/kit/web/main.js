import { THREE, scene, camera, applyLight, renderFrame as rf, drawActors, grade, setPrevCam, setMoveis, motion, S as ESC, LOOKS } from './engine.js';
import * as W from './world.js';
import { state, LIGHTS } from './story.js';
// opcionais do world.js: FOGO = luzes de fogo da cena (clarão nos personagens); CHAO = { cenário: (x, z) => altura } (sombra que segue o terreno)
const { updateWorld, FOGO = [], CHAO = {} } = W;
window.renderFrame = (f) => {
  const s = state(f);
  applyLight(window.LIGHTOVR ? LOOKS[window.LIGHTOVR] : typeof s.light === 'string' ? LIGHTS[s.light] : s.light, s.center);
  updateWorld(window.TESTSET ?? s.set, s.world, f, s.cam?.pos);
  if (window.SEMSOLTAS) for (const o of W.dyn?.soltas ?? []) o.visible = false; // conferência: a mesma imagem sem o que voa (tools/rosto_livre.mjs)
  const c = s.cam;
  camera.fov = c.fov; camera.updateProjectionMatrix();
  camera.position.set(...c.pos); camera.up.set(0, 1, 0); camera.lookAt(...c.look);
  camera.rotateZ(c.roll ?? 0); camera.updateMatrixWorld();
  // motion blur from the previous frame's camera (none across a hard cut or a big jump)
  const an = f > 0 ? state(f - 1) : null, p = an?.cam ?? null; setMoveis(s.moveis, an?.moveis); motion.zMin.value = s.mbPerto ?? 1.4; motion.maxPx.value = (s.mbMax ?? 22) * ESC;
  const jump = p && Math.hypot(p.pos[0] - c.pos[0], p.pos[1] - c.pos[1], p.pos[2] - c.pos[2]) > (s.salto ?? 3);
  setPrevCam(p && !jump && !s.cut ? p : null);
  drawActors(s.actors, { fogo: FOGO, chao: CHAO[s.set] ?? null });
  const gr = s.grade;
  grade.sat.value = (gr.sat ?? 1.12) * 1.12; grade.vig.value = gr.vig ?? 0.22; grade.flash.value = gr.flash ?? 0; grade.fade.value = gr.fade ?? 0;
  grade.impact.value = gr.impact ?? 0; grade.impactCol.value.set(gr.impactCol ?? '#140810');
  grade.tint.value.set(gr.tint ?? 0); grade.tintAmt.value = gr.tintAmt ?? 0;
  grade.ao.value = gr.ao ?? 0; grade.dofAmt.value = s.dofAmt ?? 0.55; grade.dofK.value = s.dofK ?? 1.3; grade.bloom.value = gr.bloom ?? 0.5;  // bloom touches emissive sources only (lamps, moon, fire, screens), so it stays on
  if (gr.gam !== undefined) grade.gam.value = gr.gam; if (gr.expo !== undefined) grade.expo.value = gr.expo;
  if (window.CRU) { grade.sat.value = 1; grade.vig.value = 0; grade.flash.value = 0; grade.gam.value = 1; grade.expo.value = 0.5; grade.blackAmt.value = 0; } // imagem sem acabamento e pela metade da luz: é a que vai para dentro de uma tela (tela(t, 2)), que depois recebe o acabamento uma vez só
  grade.dofFocus.value = s.dof ? (s.dofFocus ?? Math.hypot(c.look[0] - c.pos[0], c.look[1] - c.pos[1], c.look[2] - c.pos[2])) : 0;
  return rf();
};
window.camDe = (f) => { const c = state(f).cam; return [...c.pos, ...c.look, c.fov, c.roll ?? 0]; }; // para as conferências de câmera
// caixas medidas para o tools/bbox.mjs: [mínimo x, y, z, máximo x, y, z] de cada peça do cenário guardada em dyn (listas viram nome[0], nome[1]…)
window.dbgBox = () => Object.fromEntries(Object.entries(W.dyn ?? {}).flatMap(([k, v]) => (Array.isArray(v) ? v.map((o, i) => [`${k}[${i}]`, o]) : [[k, v]])).filter(([, o]) => o?.isObject3D).map(([k, o]) => { const b = new THREE.Box3().setFromObject(o); return [k, [...b.min.toArray(), ...b.max.toArray()].map((x) => Math.round(x * 100) / 100)]; }));
window.ready = true;
