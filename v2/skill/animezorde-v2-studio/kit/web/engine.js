// Motor de imagem: materiais em cel-shading, contorno de nanquim (normal e profundidade), cartões que recebem a luz da cena, luz e sombra
// do boneco 2.5D, pós-processamento e desfoque de movimento da câmera. Luzes, tone map, pretos quentes, contorno por distância, brilho só
// no que emite luz e luz dos cartões: adaptados de Animated-23D-Xavier (MIT, ver LICENCAS.md).
// Resolução: 1080x1920 x window.SCALE (padrão 1). O contorno esconde o serrilhado, por isso não há MSAA.
import * as THREE from './vendor/three.module.js';
import { PenC, PenR } from './boneco.js';
export { THREE };
export const S = window.SCALE ?? 1;
export const W = window.TAM?.[0] ?? Math.round(1080 * S), H = window.TAM?.[1] ?? Math.round(1920 * S);

export const canvas = document.getElementById('c');
export const renderer = new THREE.WebGLRenderer({ canvas, antialias: false, preserveDrawingBuffer: true, alpha: false });
renderer.setPixelRatio(1); renderer.setSize(W, H, false);
renderer.shadowMap.enabled = true; renderer.shadowMap.type = THREE.PCFShadowMap;
renderer.outputColorSpace = THREE.LinearSRGBColorSpace; // we convert in the composite

export const scene = new THREE.Scene();
export const camera = new THREE.PerspectiveCamera(40, W / H, 0.05, 900);

// ---------- materiais ----------
const gradTex = (() => {
  const d = new Uint8Array([110, 110, 110, 255, 185, 185, 185, 255, 255, 255, 255, 255]); // shadow ~0.5 x lit (measured), not darker
  const t = new THREE.DataTexture(d, 3, 1, THREE.RGBAFormat); t.minFilter = t.magFilter = THREE.NearestFilter; t.needsUpdate = true; return t;
})();
const matCache = new Map();
export const toon = (col, opts = {}) => {
  const k = col + JSON.stringify(opts);
  if (!opts.map && matCache.has(k)) return matCache.get(k);
  const m = new THREE.MeshToonMaterial({ color: new THREE.Color(col), gradientMap: gradTex, ...opts });
  if (!opts.map) matCache.set(k, m);
  return m;
};
// o que emite luz: lâmpada, lua, disco do sol, fogo, tela. Só isto entra no brilho (bloom).
export const glow = (col, intensity = 1) => { const m = new THREE.MeshBasicMaterial({ color: new THREE.Color(col).multiplyScalar(intensity), fog: false }); m.userData.glow = true; return m; };

// ---------- painted canvas textures ----------
export const rng = (seed) => { let s = seed >>> 0 || 1; return () => ((s = (s * 1664525 + 1013904223) >>> 0) / 4294967296); };
const texCache = new Map();
export const ctex = (key, w, h, draw, rep = [1, 1]) => {
  if (texCache.has(key)) return texCache.get(key);
  const c = document.createElement('canvas'); c.width = w; c.height = h;
  const g = c.getContext('2d'); draw(g, rng(key.length * 7919 + w), w, h);
  const t = new THREE.CanvasTexture(c); t.colorSpace = THREE.SRGBColorSpace;
  t.wrapS = t.wrapT = THREE.RepeatWrapping; t.repeat.set(rep[0], rep[1]); t.anisotropy = 4;
  texCache.set(key, t); return t;
};

// box with world-scaled UVs (constant texel density: `tile` metres per texture repeat)
export const tbox = (w, h, d, mat, tile = 2) => {
  const g = new THREE.BoxGeometry(w, h, d);
  const uv = g.attributes.uv, n = g.attributes.normal;
  for (let i = 0; i < uv.count; i++) {
    const ax = Math.abs(n.getX(i)), ay = Math.abs(n.getY(i));
    const sx = ax > 0.5 ? d : w, sy = ay > 0.5 ? d : h;
    uv.setXY(i, uv.getX(i) * sx / tile, uv.getY(i) * sy / tile);
  }
  const m = new THREE.Mesh(g, mat); m.castShadow = m.receiveShadow = true; return m;
};
export const add = (parent, obj, x = 0, y = 0, z = 0, ry = 0) => { obj.position.set(x, y, z); obj.rotation.y = ry; parent.add(obj); return obj; };
export const mesh = (geo, mat, shadow = true) => { const m = new THREE.Mesh(geo, mat); m.castShadow = m.receiveShadow = shadow; return m; };

// ---------- lights ----------
export const hemi = new THREE.HemisphereLight(0xffffff, 0x444466, 1); scene.add(hemi);
export const sun = new THREE.DirectionalLight(0xffffff, 2); sun.castShadow = true;
sun.shadow.mapSize.set(window.SOMBRA ?? 4096, window.SOMBRA ?? 4096); sun.shadow.bias = -0.0006; sun.shadow.normalBias = 0.02;
scene.add(sun, sun.target);
// vertical sky gradient behind everything (upper sky -> horizon, horizon = fog colour so far geometry melts into it)
const skyCache = new Map();
const skyGrad = (top, hor) => { const k = top + hor; if (skyCache.has(k)) return skyCache.get(k);
  const c = document.createElement('canvas'); c.width = 2; c.height = 256; const g = c.getContext('2d'); const gr = g.createLinearGradient(0, 0, 0, 256);
  gr.addColorStop(0, top); gr.addColorStop(0.55, hor); gr.addColorStop(1, hor); g.fillStyle = gr; g.fillRect(0, 0, 2, 256);
  const t = new THREE.CanvasTexture(c); t.colorSpace = THREE.SRGBColorSpace; skyCache.set(k, t); return t; };
// luzes prontas: use em LIGHTS, ex.: { ...LOOKS.day, shadowSize: 12 }
export const LOOKS = {
  day:    { sky: '#d6e4ff', ground: '#9a8a70', hemi: 1.35, sun: '#fff2dc', sunI: 1.65, az: 75, el: 48, skyTop: '#5e93d9', horizon: '#b8d0ec', fog: '#b8d0ec', fogNear: 40, fogFar: 300 },
  golden: { sky: '#9a8ad8', ground: '#7a5a6a', hemi: 1.25, sun: '#ffbf80', sunI: 1.7, az: 6, el: 9, skyTop: '#9a7e9a', horizon: '#ffd18a', fog: '#f4c890', fogNear: 50, fogFar: 260, noShadow: false },
  night:  { sky: '#8a9ae8', ground: '#2c3060', hemi: 1.15, sun: '#c4ceff', sunI: 1.0, az: 210, el: 40, skyTop: '#16307a', horizon: '#3f5fb8', fog: '#34509e', fogNear: 30, fogFar: 180 },
  interiorWarm:  { sky: '#fff0dc', ground: '#7a5a40', hemi: 1.1, sun: '#ffe2b8', sunI: 1.3, az: 30, el: 55, fog: '#c9a88a', bg: '#c9a88a', fogNear: 25, fogFar: 80 },
  interiorNight: { sky: '#9aa8ff', ground: '#403a6a', hemi: 1.05, sun: '#ffd8a0', sunI: 1.1, az: 30, el: 55, fog: '#3a3f7a', bg: '#3a3f7a', fogNear: 20, fogFar: 60 },
};
// luz da cena que os cartões recebem: cor, lado do sol e contraluz quente no fim da tarde
export const CHAR = { uTint: { value: new THREE.Color(1, 1, 1) }, uSide: { value: 0.5 }, uGrad: { value: 0.12 }, uRim: { value: 0 }, uSideTint: { value: new THREE.Color(0.78, 0.8, 1.0) },
  // boneco 2.5D: luz principal (sempre um pouco de frente, do lado do sol), contraluz (de onde o sol está de verdade) e cor do lado da sombra
  uChave: { value: new THREE.Vector3(-0.5, 0.5, 0.7) }, uContra: { value: new THREE.Vector3(-0.7, 0.7, 0.3) }, uContraC: { value: new THREE.Color(1, 1, 1) }, uSomb: { value: new THREE.Color(0.8, 0.78, 1) } };
const SOLD = new THREE.Vector3(), FORCA = { contra: 0.25, sombra: 0.5 };
export const applyLight = (L, center) => {
  hemi.color.set(L.sky); hemi.groundColor.set(L.ground); hemi.intensity = L.hemi;
  sun.color.set(L.sun); sun.intensity = L.sunI;
  sun.shadow.normalBias = L.nb ?? 0.02; sun.shadow.bias = L.bs ?? -0.0006; sun.castShadow = !L.noShadow; // big low-sun sets (walls, rooftops): no shadow map at all, so nothing can shimmer
  const az = THREE.MathUtils.degToRad(L.az), el = THREE.MathUtils.degToRad(L.el);
  const c = new THREE.Vector3(...center);
  sun.target.position.copy(c);
  sun.position.set(c.x + Math.cos(el) * Math.sin(az) * 40, c.y + Math.sin(el) * 40, c.z + Math.cos(el) * Math.cos(az) * 40);
  const s = L.shadowSize ?? 14, sc = sun.shadow.camera;
  sc.left = -s; sc.right = s; sc.top = s; sc.bottom = -s; sc.near = 1; sc.far = 100; sc.updateProjectionMatrix();
  scene.fog = new THREE.Fog(new THREE.Color(L.fog), L.fogNear ?? 30, L.fogFar ?? 220);
  scene.background = L.skyTop ? skyGrad(L.skyTop, L.horizon ?? L.fog) : new THREE.Color(L.bg ?? L.fog);
  // card tint: 60 % sun colour + 40 % sky colour, normalised to luminance 1 (faces stay the same brightness day/golden)
  const t = new THREE.Color(L.sun).multiplyScalar(0.6).add(new THREE.Color(L.sky).multiplyScalar(0.4));
  const lum = 0.2126 * t.r + 0.7152 * t.g + 0.0722 * t.b; CHAR.uTint.value.copy(t).multiplyScalar(1 / Math.max(lum, 0.05));
  CHAR.uGrad.value = L.charGrad ?? 0.12;
  CHAR.uRim.value = L.rim ?? ((L.el < 22 && t.b < t.r * 0.8) ? 0.55 : 0); // golden: warm rim on the sun-facing edge
  const luz = (k) => 0.2126 * k.r + 0.7152 * k.g + 0.0722 * k.b, am = new THREE.Color(L.sky).multiplyScalar(0.64).add(new THREE.Color(L.ground).multiplyScalar(0.36)); am.multiplyScalar(1 / Math.max(luz(am), 0.02)).lerp(new THREE.Color(1, 1, 1), 0.42); CHAR.uSomb.value.copy(am);
  const sc2 = new THREE.Color(L.sun); CHAR.uContraC.value.copy(sc2.multiplyScalar(1 / Math.max(luz(sc2), 0.2)));
  FORCA.contra = L.contra ?? Math.max(0.24, CHAR.uRim.value); FORCA.sombra = Math.min(0.62, 1.12 * L.sunI / (L.sunI + 1.1 * L.hemi)); SOLD.subVectors(sun.position, sun.target.position).normalize();
};
const updateCharSide = () => { // which screen side the sun is on, -1..1
  const d = new THREE.Vector3().subVectors(sun.position, sun.target.position).normalize().transformDirection(camera.matrixWorldInverse);
  CHAR.uSide.value = Math.max(-1, Math.min(1, d.x / 0.35));
  // base do personagem: em pé e virado para a câmera (só o giro horizontal da câmera conta)
  const e = camera.matrixWorld.elements, fl = Math.hypot(e[8], e[10]) || 1, fx = e[8] / fl, fz = e[10] / fl, sx = SOLD.x * fz - SOLD.z * fx, sz = SOLD.x * fx + SOLD.z * fz, lado = sx / Math.sqrt(sx * sx + 0.1);
  CHAR.uChave.value.set(lado * 0.64, 0.46, 0.62).normalize();
  const h = Math.hypot(sx, Math.max(SOLD.y, 0.3)) || 1; CHAR.uContra.value.set(sx / h, Math.max(SOLD.y, 0.3) / h, FORCA.contra * (0.55 + 0.45 * THREE.MathUtils.smoothstep(-sz, -0.35, 0.45)));
};

// ---------- render targets ----------
const rtOpts = { type: THREE.HalfFloatType, minFilter: THREE.LinearFilter, magFilter: THREE.LinearFilter };
const rtColor = new THREE.WebGLRenderTarget(W, H, { ...rtOpts, depthBuffer: true, stencilBuffer: true }); // stencil: buraco no chão (fendas)
const rtND = new THREE.WebGLRenderTarget(W, H, { ...rtOpts, minFilter: THREE.NearestFilter, magFilter: THREE.NearestFilter, depthBuffer: true });
const rtComp = new THREE.WebGLRenderTarget(W, H, { ...rtOpts });

// quarter-res targets for bloom (emissive only) and depth blur (soft background / foreground)
const SW = Math.round(W / 4), SH = Math.round(H / 4), rtS = () => new THREE.WebGLRenderTarget(SW, SH, rtOpts);
const rtB1 = rtS(), rtB2 = rtS(), rtD1 = rtS(), rtD2 = rtS(), rtD3 = rtS(), rtH1 = new THREE.WebGLRenderTarget(Math.round(W / 2), Math.round(H / 2), rtOpts), rtH2 = new THREE.WebGLRenderTarget(Math.round(W / 2), Math.round(H / 2), rtOpts);
const fsVert = `varying vec2 vUv; void main(){ vUv = uv; gl_Position = vec4(position.xy, 0.0, 1.0); }`;
// prefilter: bloom = only pixels of glow materials/cards (normal pass writes magenta there); dof = plain copy
const preMat = new THREE.ShaderMaterial({ uniforms: { tCol: { value: rtColor.texture }, tND: { value: rtND.texture }, bright: { value: 1 }, foco: { value: 0 }, dk: { value: 1.3 } }, vertexShader: fsVert,
  fragmentShader: `uniform sampler2D tCol, tND; uniform float bright, foco, dk; varying vec2 vUv;
  void main(){ vec3 c = texture2D(tCol, vUv).rgb; if (bright > 0.5) { vec4 n = texture2D(tND, vUv); float g = step(0.9, n.r) * step(n.g, 0.1) * step(0.9, n.b); c *= g; gl_FragColor = vec4(c, 1.0); return; }
    vec4 n = texture2D(tND, vUv); float d = n.a > 0.0 ? n.a : 1e5, k = clamp(dk * abs(1.0 - foco / d), 0.0, 1.0); bool card = n.a > 0.0 && length(n.rgb) < 0.1; k = d < foco ? (card ? 0.0 : k * smoothstep(0.75, 0.45, d / foco)) : k * smoothstep(1.12, 1.45, d / foco); float w = smoothstep(0.02, 0.16, k); gl_FragColor = vec4(c * w, w); }`, depthTest: false, depthWrite: false });
const blurMat = new THREE.ShaderMaterial({ uniforms: { tIn: { value: null }, dir: { value: new THREE.Vector2(1, 0) } }, vertexShader: fsVert,
  fragmentShader: `uniform sampler2D tIn; uniform vec2 dir; varying vec2 vUv;
  void main(){ vec4 c = texture2D(tIn, vUv) * 0.2270; float w[4]; w[0]=0.1946; w[1]=0.1216; w[2]=0.0540; w[3]=0.0162;
    for (int i = 0; i < 4; i++) { vec2 o = dir * float(i + 1); c += (texture2D(tIn, vUv + o) + texture2D(tIn, vUv - o)) * w[i]; } gl_FragColor = c; }`, depthTest: false, depthWrite: false });
const rtAO = new THREE.WebGLRenderTarget(Math.round(W / 2), Math.round(H / 2), rtOpts), rtAO2 = new THREE.WebGLRenderTarget(Math.round(W / 2), Math.round(H / 2), rtOpts);
const aoMat = new THREE.ShaderMaterial({ uniforms: { tND: { value: rtND.texture }, tg: { value: 0.36 }, asp: { value: W / H }, raio: { value: 0.42 } }, vertexShader: fsVert,
  fragmentShader: `uniform sampler2D tND; uniform float tg, asp, raio; varying vec2 vUv;
  vec3 pos(vec2 uv, float z){ vec2 q = uv * 2.0 - 1.0; return vec3(q.x * tg * asp * z, q.y * tg * z, -z); }
  void main(){ vec4 c = texture2D(tND, vUv); if (c.a <= 0.0 || (c.r > 0.9 && c.g < 0.1 && c.b > 0.9)) { gl_FragColor = vec4(1.0); return; }
    bool card = length(c.rgb) < 0.1; if (card) { gl_FragColor = vec4(1.0, c.a, 0.0, 1.0); return; }
    vec3 P = pos(vUv, c.a), n = normalize(c.rgb * 2.0 - 1.0); float R = raio * (1.0 + 0.10 * c.a), r = R / (2.0 * tg * c.a), giro = fract(52.9829189 * fract(dot(gl_FragCoord.xy, vec2(0.06711056, 0.00583715)))) * 6.2832, oc = 0.0;
    for (int i = 0; i < 16; i++) { float f = float(i), a = f * 2.39996 + giro, d = sqrt((f + 0.5) / 16.0) * r; vec2 uv = vUv + vec2(cos(a) / asp, sin(a)) * d; float zs = texture2D(tND, uv).a; if (zs <= 0.0) continue; vec3 v = pos(uv, zs) - P; float L = length(v); oc += max(0.0, dot(n, v) / (L + 0.02) - 0.10) * (1.0 - smoothstep(0.35 * R, 1.15 * R, L)); }
    gl_FragColor = vec4(1.0 - clamp(oc / 16.0 * 2.3, 0.0, 1.0), c.a, 0.0, 1.0); }`, depthTest: false, depthWrite: false });
const aoBlur = new THREE.ShaderMaterial({ uniforms: { tIn: { value: null }, dir: { value: new THREE.Vector2() } }, vertexShader: fsVert,
  fragmentShader: `uniform sampler2D tIn; uniform vec2 dir; varying vec2 vUv; void main(){ vec4 c = texture2D(tIn, vUv); float s = c.r, w = 1.0; for (int i = 1; i <= 4; i++) for (int k = -1; k <= 1; k += 2) { vec4 q = texture2D(tIn, vUv + dir * float(i * k)); float p = exp(-float(i * i) * 0.09) * (1.0 - smoothstep(0.03 * c.g + 0.05, 0.08 * c.g + 0.2, abs(q.g - c.g))); s += q.r * p; w += p; } gl_FragColor = vec4(s / w, c.g, 0.0, 1.0); }`, depthTest: false, depthWrite: false });
const pass = (mat, target) => { fsMesh.material = mat; renderer.setRenderTarget(target); renderer.render(fsScene, fsCam); };
const blur2 = (a, b, rad) => { for (const r0 of rad) { const r = r0 * S; blurMat.uniforms.tIn.value = a.texture; blurMat.uniforms.dir.value.set(r / SW, 0); pass(blurMat, b); blurMat.uniforms.tIn.value = b.texture; blurMat.uniforms.dir.value.set(0, r / SH); pass(blurMat, a); } };

const ndVert = `varying vec3 vN; varying float vZ; varying vec2 vUv;
#include <common>
#include <skinning_pars_vertex>
void main(){ vUv = uv; vec4 pp = vec4(position, 1.0); vec3 nn = normal;
#ifdef USE_INSTANCING
  pp = instanceMatrix * pp; nn = mat3(instanceMatrix) * nn;
#endif
  vN = normalize(normalMatrix * nn); vec4 mv = modelViewMatrix * pp; vZ = -mv.z; gl_Position = projectionMatrix * mv; }`;
export const ndWorld = new THREE.ShaderMaterial({
  vertexShader: ndVert,
  fragmentShader: `varying vec3 vN; varying float vZ; void main(){ gl_FragColor = vec4(normalize(vN)*0.5+0.5, vZ); }`,
  side: THREE.DoubleSide,
});
const ndFrente = ndWorld.clone(); ndFrente.side = THREE.FrontSide;
export const ndFlat = new THREE.ShaderMaterial({ // water / screens: flat normal, no creases
  vertexShader: ndVert,
  fragmentShader: `varying float vZ; void main(){ gl_FragColor = vec4(0.5,1.0,0.5, vZ); }`, side: THREE.DoubleSide,
});
export const ndGlow = new THREE.ShaderMaterial({ vertexShader: ndVert, fragmentShader: `varying float vZ; void main(){ gl_FragColor = vec4(1.0,0.0,1.0, vZ); }`, side: THREE.DoubleSide });
const ndGlowTras = ndGlow.clone(); ndGlowTras.side = THREE.BackSide; // casca que só aparece por trás (contorno do raio): sem isto, a frente dela lavava o cabelo de quem está na frente
// O personagem pisa no chão, e o chão nunca passa na frente dele: a profundidade do cartão conta como se ele estivesse uPe metros mais perto.
const PE_GL = (z) => `{ float zv = ${z} + uPe; gl_Position.z = (projectionMatrix[2][2] * zv + projectionMatrix[3][2]) / (-zv) * gl_Position.w; }`;
const ndCardVert = `uniform float uPe; varying float vZ; varying vec2 vUv; void main(){ vUv = uv; vec4 mv = modelViewMatrix * vec4(position, 1.0); vZ = -mv.z; gl_Position = projectionMatrix * mv; ${PE_GL('mv.z')} }`;
/** malha 3D que cobre um cartão (manta no colo, tricô): conta como se estivesse `metros` mais perto, e o cartão nunca atravessa o pano */
export const adianta = (m, metros) => { const t = metros.toFixed(3), mt = m.material.clone(); mt.onBeforeCompile = (sh) => { sh.vertexShader = sh.vertexShader.replace('#include <project_vertex>', '#include <project_vertex>\n' + PE_GL('mvPosition.z').replace('uPe', t)); }; mt.customProgramCacheKey = () => 'adianta' + t; m.material = mt;
  m.userData.nd = new THREE.ShaderMaterial({ vertexShader: ndVert.replace('gl_Position = projectionMatrix * mv; }', `gl_Position = projectionMatrix * mv; ${PE_GL('mv.z').replace('uPe', t)} }`), fragmentShader: ndWorld.fragmentShader, side: THREE.DoubleSide }); return m; };
export const ndCard = (map, glowing = false, card = null) => new THREE.ShaderMaterial({
  uniforms: { map: { value: map }, gl: { value: glowing ? 1 : 0 }, uBorda: card?.uBorda ?? { value: 0 }, uTexW: card?.uTexW ?? { value: 1 }, uTexH: card?.uTexH ?? { value: 1 }, uPe: card?.uPe ?? { value: 0 } }, vertexShader: ndCardVert, side: THREE.DoubleSide,
  fragmentShader: `uniform sampler2D map; uniform float gl, uBorda, uTexW, uTexH; varying vec2 vUv; varying float vZ;
  float dilata(sampler2D m, vec2 uv, vec2 r) { float a = 0.0; for (int i = 0; i < 12; i++) { float q = float(i) * 0.5235988; a = max(a, texture2D(m, uv + vec2(cos(q), sin(q)) * r).a); } return a; }
  void main(){ if (texture2D(map, vUv).a < 0.5) { if (uBorda <= 0.0 || dilata(map, vUv, uBorda * vec2(1.0 / uTexW, 1.0 / uTexH)) < 0.5) discard; } gl_FragColor = gl > 0.5 ? vec4(1.0,0.0,1.0, vZ) : vec4(0.0,0.0,0.0, vZ); }`,
});

const compMat = new THREE.ShaderMaterial({
  uniforms: {
    tCol: { value: rtColor.texture }, tND: { value: rtND.texture }, px: { value: new THREE.Vector2(1 / W, 1 / H) },
    inkR: { value: 2.6 * S }, inkCol: { value: new THREE.Color(0x1d1420) }, inkFar: { value: new THREE.Vector2(140, 520) },
    sat: { value: 1.25 }, gain: { value: 1.0 }, lift: { value: 0.0 }, vig: { value: 0.22 }, gam: { value: 1.12 }, expo: { value: 1.15 },
    blackLift: { value: new THREE.Color(35 / 255, 19 / 255, 20 / 255) }, blackAmt: { value: 0.3 },
    tint: { value: new THREE.Color(0, 0, 0) }, tintAmt: { value: 0 }, flash: { value: 0 }, fade: { value: 0 },
    impact: { value: 0 }, impactCol: { value: new THREE.Color(0.08, 0.03, 0.05) }, // quadro de impacto (imagem em duas cores, invertida)
    inkOn: { value: 1 }, degrau: { value: window.DEGRAU ?? 0.006 }, camR: { value: new THREE.Vector3() }, camU: { value: new THREE.Vector3() }, camF: { value: new THREE.Vector3() },
    tAO: { value: rtAO.texture }, ao: { value: 0 }, aoCor: { value: new THREE.Color(0.36, 0.24, 0.40) },
    tBloom: { value: rtB1.texture }, tSoft: { value: rtH1.texture }, tSoft2: { value: rtD1.texture }, bloom: { value: 0.5 }, dofFocus: { value: 0 }, dofAmt: { value: 0.55 }, dofK: { value: 1.3 },
  },
  vertexShader: `varying vec2 vUv; void main(){ vUv = uv; gl_Position = vec4(position.xy, 0.0, 1.0); }`,
  fragmentShader: `
  uniform sampler2D tCol, tND, tBloom, tSoft, tSoft2, tAO; uniform float ao; uniform vec3 aoCor; uniform vec2 px, inkFar; uniform float inkR, sat, gain, lift, vig, gam, expo, blackAmt, tintAmt, flash, fade, inkOn, bloom, dofFocus, dofAmt, dofK, impact; uniform vec3 impactCol;
  uniform vec3 inkCol, tint, blackLift, camR, camU, camF; uniform float degrau; varying vec2 vUv;
  vec3 raio(vec2 uv){ return camF + camR * (uv.x * 2.0 - 1.0) + camU * (uv.y * 2.0 - 1.0); }
  float L(vec3 c){ return dot(c, vec3(0.2126,0.7152,0.0722)); }
  vec3 toSRGB(vec3 c){ c = max(c, 0.0); return mix(12.92*c, 1.055*pow(c, vec3(1.0/2.4)) - 0.055, step(0.0031308, c)); }
  vec3 neutral(vec3 c){ // Khronos PBR Neutral tone map: keeps hue and saturation, rolls off only the top
    const float start = 0.76, desat = 0.15; float x = min(c.r, min(c.g, c.b)); float off = x < 0.08 ? x - 6.25 * x * x : 0.04; c -= off;
    float peak = max(c.r, max(c.g, c.b)); if (peak < start) return c; float d = 1.0 - start; float np = 1.0 - d * d / (peak + d - start);
    c *= np / peak; float g = 1.0 - 1.0 / (desat * (peak - np) + 1.0); return mix(c, vec3(np), g); }
  void main(){
    vec3 c = texture2D(tCol, vUv).rgb;
    vec4 nd = texture2D(tND, vUv);
    float d0 = nd.a > 0.0 ? nd.a : 1e5;
    bool card = nd.a > 0.0 && length(nd.rgb) < 0.1;
    bool glowPx = nd.r > 0.9 && nd.g < 0.1 && nd.b > 0.9;
    if (ao > 0.0 && !card && !glowPx && nd.a > 0.0) c *= mix(vec3(1.0), aoCor, clamp((1.0 - texture2D(tAO, vUv).r) * ao, 0.0, 1.0)); // cantos e encaixes
    float ink = 0.0;
    if (!card && !glowPx && nd.a > 0.0 && inkOn > 0.5) {
      vec3 n0 = nd.rgb*2.0-1.0, p0 = raio(vUv) * d0;
      float r = inkR * mix(1.25, 0.8, smoothstep(6.0, 90.0, d0)); // ~5 px near, ~3 px far at 1080 (measured)
      for (int i = 0; i < 8; i++) {
        float a = float(i) * 0.785398;
        vec2 o = vec2(cos(a), sin(a)) * r * px;
        vec4 s = texture2D(tND, vUv + o);
        float ds = s.a > 0.0 ? s.a : 1e5;
        if (ds - d0 > 0.04 * d0 + 0.04) ink = 1.0;
        if (s.a > 0.0 && length(s.rgb) > 0.1) {
          vec3 n1 = s.rgb*2.0-1.0;
          if (dot(n0, n1) < 0.8 && abs(ds - d0) < 0.2 * d0 + 0.3) ink = max(ink, 0.8); // creases from ~35 deg
          else if (degrau > 0.0 && dot(n0, n1) > 0.9 && dot(n0, raio(vUv + o) * ds - p0) < -degrau * d0) ink = max(ink, 0.8); // degrau entre duas faces paralelas (folha na parede, moldura): traço contínuo, sem picotar
        }
      }
      ink *= 1.0 - smoothstep(inkFar.x, inkFar.y, d0);
    }
    c = mix(c, inkCol * 0.3, ink * 0.94);
    if (dofFocus > 0.0 && d0 > 1.4) { float coc = clamp(dofK * abs(1.0 - dofFocus / d0), 0.0, 1.0);
      if (d0 < dofFocus) coc = card ? 0.0 : coc * smoothstep(0.75, 0.45, d0 / dofFocus); // foreground blur only on props/world well in front
      else coc *= smoothstep(1.12, 1.45, d0 / dofFocus);                                   // subject plane stays sharp
      coc *= dofAmt; vec4 q1 = texture2D(tSoft, vUv), q2 = texture2D(tSoft2, vUv); vec3 s1 = mix(c, q1.rgb / max(q1.a, 1e-3), smoothstep(0.03, 0.15, q1.a)), s2 = mix(s1, q2.rgb / max(q2.a, 1e-3), smoothstep(0.03, 0.15, q2.a)); c = coc < 0.4 ? mix(c, s1, smoothstep(0.0, 0.4, coc)) : mix(s1, s2, smoothstep(0.4, 1.0, coc)); } // lente fina: fundo e primeiro plano
    c += texture2D(tBloom, vUv).rgb * bloom * (card ? 0.22 : 1.0); // brilho só em volta do que acende; o personagem não fica lavado
    c = neutral(c * expo);
    float l = L(c); c = mix(vec3(l), c, sat);
    c = c * gain + lift;
    c = mix(c, c * (0.55 + 0.9 * tint) + tint * 0.08, tintAmt);
    vec2 q = vUv - 0.5; c *= 1.0 - vig * smoothstep(0.25, 0.85, length(q * vec2(1.0, 0.75)) * 1.6);
    // quadro de impacto (anime): o que é claro vira tinta escura e o que é escuro vira papel branco, em duas cores só
    if (impact > 0.0) { float m = smoothstep(0.3, 0.38, L(c)); c = mix(c, mix(vec3(1.0), impactCol, m), impact); }
    c = mix(c, vec3(1.0), flash);
    c = mix(c, vec3(0.0), fade);
    vec3 o = pow(toSRGB(c), vec3(1.0 / gam));          // gamma lifts the mids without washing the top (not exposure)
    o = o + blackLift * blackAmt * (1.0 - o);           // warm lifted blacks (measured black point ~ 35,19,20)
    gl_FragColor = vec4(o, 1.0);
  }`,
  depthTest: false, depthWrite: false,
});
// camera motion blur (shutter 180 deg): reproject each pixel with the previous frame's camera, blur along the motion
const mbMat = new THREE.ShaderMaterial({
  uniforms: { tIn: { value: rtComp.texture }, tND: { value: rtND.texture }, invProj: { value: new THREE.Matrix4() }, camWorld: { value: new THREE.Matrix4() },
    prevVP: { value: new THREE.Matrix4() }, on: { value: 0 }, shutter: { value: 0.35 }, maxPx: { value: 22 * S }, zMin: { value: 1.4 }, px: { value: new THREE.Vector2(1 / W, 1 / H) },
    nMov: { value: 0 }, movI: { value: Array.from({ length: 4 }, () => new THREE.Matrix4()) }, movP: { value: Array.from({ length: 4 }, () => new THREE.Matrix4()) }, movC: { value: Array.from({ length: 4 }, () => new THREE.Vector3()) }, movH: { value: Array.from({ length: 4 }, () => new THREE.Vector3()) } },
  vertexShader: fsVert,
  fragmentShader: `uniform sampler2D tIn, tND; uniform mat4 invProj, camWorld, prevVP, movI[4], movP[4]; uniform vec3 movC[4], movH[4]; uniform int nMov; uniform float on, shutter, maxPx, zMin; uniform vec2 px; varying vec2 vUv;
  void main(){ vec3 c = texture2D(tIn, vUv).rgb; if (on < 0.5) { gl_FragColor = vec4(c, 1.0); return; }
    float z = texture2D(tND, vUv).a; if (z > 0.0 && z < zMin) { gl_FragColor = vec4(c, 1.0); return; } z = z > 0.0 ? z : 2000.0; // screen titles ride with the camera: never blurred
    vec4 v = invProj * vec4(vUv * 2.0 - 1.0, 1.0, 1.0); v.xyz /= v.w; vec3 vp = v.xyz * (z / -v.z);
    vec4 wp = camWorld * vec4(vp, 1.0); for (int i = 0; i < 4; i++) { if (i >= nMov) break; vec4 q = movI[i] * wp; if (all(lessThan(abs(q.xyz - movC[i]), movH[i]))) { wp = movP[i] * q; break; } } vec4 pp = prevVP * wp; vec2 puv = pp.xy / pp.w * 0.5 + 0.5;
    vec2 vel = (vUv - puv) * shutter; float len = length(vel / px);
    if (len < 1.5) { gl_FragColor = vec4(c, 1.0); return; }
    vel *= min(1.0, maxPx / len); vec3 acc = vec3(0.0);
    for (int i = 0; i < 16; i++) { float t = float(i) / 15.0 - 0.5; acc += texture2D(tIn, vUv + vel * t).rgb; }
    gl_FragColor = vec4(acc / 16.0, 1.0); }`, depthTest: false, depthWrite: false,
});
const fsScene = new THREE.Scene(), fsCam = new THREE.OrthographicCamera(-1, 1, 1, -1, 0, 1);
const fsMesh = new THREE.Mesh(new THREE.PlaneGeometry(2, 2), compMat); fsScene.add(fsMesh);
export const grade = compMat.uniforms;
export const motion = mbMat.uniforms;
/** previous-frame camera for motion blur: call with {pos, look, fov, roll} of frame f-1 (or null to switch it off) */
export const setPrevCam = (c) => {
  if (!c || window.NOMB) { mbMat.uniforms.on.value = 0; return; }
  const pc = camera.clone(); pc.fov = c.fov; pc.updateProjectionMatrix(); pc.position.set(...c.pos); pc.up.set(0, 1, 0); pc.lookAt(...c.look); pc.rotateZ(c.roll ?? 0); pc.updateMatrixWorld();
  mbMat.uniforms.prevVP.value.multiplyMatrices(pc.projectionMatrix, pc.matrixWorldInverse); mbMat.uniforms.on.value = 1;
};

/** peças que andam (carro, corredor): cada uma borra pelo movimento dela em relação à câmera, e não como se fosse chão parado.
 *  lista: [{ id, m: [x, y, z, giro], c: centro da caixa, h: meia caixa }], a de agora e a do quadro anterior */
const mvV = new THREE.Vector3(), mvE = new THREE.Vector3(1, 1, 1), mvQ = new THREE.Quaternion(), mvY = new THREE.Vector3(0, 1, 0), poeM = (M, [x, y, z, g]) => M.compose(mvV.set(x, y, z), mvQ.setFromAxisAngle(mvY, g), mvE);
export const setMoveis = (L = [], A = []) => { const u = mbMat.uniforms; let n = 0; for (const o of L) { const a = A.find((q) => q.id === o.id); if (!a || n >= 4) continue; poeM(u.movI.value[n], o.m).invert(); poeM(u.movP.value[n], a.m); u.movC.value[n].set(...o.c); u.movH.value[n].set(...o.h); n++; } u.nMov.value = n; };

// ---------- cards ----------
export const SU = 0.00225; // metres per design unit (1000 units = 2.25 m)
const cardGeo = new THREE.PlaneGeometry(1, 1); cardGeo.translate(0, 0.5, 0);
// lit card (characters): scene tint, soft shade on the side away from the sun, warm inner rim at golden hour.
// Ported from cardshade.ts of Animated-23D-Xavier (MIT), simplified for MeshBasicMaterial.
const DILATA = `
float dilata(sampler2D m, vec2 uv, vec2 r) { float a = 0.0; for (int i = 0; i < 12; i++) { float q = float(i) * 0.5235988; a = max(a, texture2D(m, uv + vec2(cos(q), sin(q)) * r).a); } return a; }
`;
const CARD_FRAG = `
#ifdef USE_MAP
if (uBorda > 0.0 && diffuseColor.a < 0.5) { if (dilata(map, vMapUv, uBorda * vec2(1.0 / uTexW, 1.0 / uTexH)) > 0.5) diffuseColor = vec4(vec3(0.97, 0.90, 0.76) * diffuse, 1.0); }
if (uLit > 0.5) {
  vec3 tk = mix(vec3(1.0), uTint, 0.4); tk /= pow(max(dot(tk, vec3(0.2126,0.7152,0.0722)), 0.2), 0.7);
  float head = smoothstep(0.565, 0.6, vMapUv.y);
  float hw = mix(0.15, 0.2, head) * uCardW;
  float uu = clamp((vMapUv.x - 0.5) / hw, -1.0, 1.0);
  float side = sign(uSide) * smoothstep(0.0, 0.35, abs(uSide));
  float t = uu * side;
  if (uRel > 0.5) {
    // cel-shading 2.5D: o relevo de cada peça (RG = direção, B = superfície) recebe a luz da cena em dois tons, com passagem macia
    vec4 rl = texture2D(tRel, vMapUv); float tem = step(0.5, rl.a), m = mix(1.0, smoothstep(0.15, 0.50, rl.b), tem), gls = smoothstep(0.84, 0.97, rl.b) * tem, pto = smoothstep(0.40, 0.50, rl.b) * (1.0 - smoothstep(0.60, 0.70, rl.b)) * tem; vec2 q = (rl.xy * 2.0 - 1.0) * tem; float q2 = dot(q, q); if (q2 > 0.98) { q *= sqrt(0.98 / q2); q2 = 0.98; }
    vec3 n = vec3(q, sqrt(1.0 - q2)), b = diffuseColor.rgb; float lu = dot(b, vec3(0.2126,0.7152,0.0722)), claro = smoothstep(0.42, 0.8, lu), d = dot(n, uChave);
    float luz = mix(smoothstep(0.05, 0.47, d), smoothstep(-0.30, 0.30, d), claro);
    vec3 c = b * mix(mix(uSomb * 0.46, mix(uSomb, vec3(1.0), 0.12) * 0.60, claro), vec3(1.0), luz);
    c *= 1.0 + 0.07 * smoothstep(0.62, 0.98, d);
    vec2 vol = -uChave.xy / max(length(uChave.xy), 1e-3);
    c += b * uSomb * 0.16 * smoothstep(0.80, 0.99, dot(q, vol)) * m;                                   // luz rebatida na borda da sombra
    float us = q.x / max(sqrt(1.0 - n.y * n.y), 0.25), ks = uChave.x / 0.62, br = exp(-pow((us - sign(ks) * 0.66) / 0.055, 2.0)) * smoothstep(0.2, 0.75, abs(ks)) * (1.0 - smoothstep(0.42, 0.8, abs(n.y)));
    c += mix(b, diffuse, 0.6) * 0.36 * br * (1.0 - claro * 0.5) * gls;                                // faixa de brilho dos cilindros, do lado da luz
    if (pto > 0.01) { vec2 e = 1.2 / vec2(textureSize(tRel, 0)); vec4 v = vec4(texture2D(tRel, vMapUv + vec2(e.x, 0.0)).b, texture2D(tRel, vMapUv - vec2(e.x, 0.0)).b, texture2D(tRel, vMapUv + vec2(0.0, e.y)).b, texture2D(tRel, vMapUv - vec2(0.0, e.y)).b), k = step(abs(v - 0.549), vec4(0.13)); pto *= k.x * k.y * k.z * k.w; } // só dentro da peça, nunca na beirada da tinta
    c += diffuse * vec3(0.072, 0.054, 0.074) * pto * smoothstep(0.25, 0.98, d);                                   // membros, luvas e cabelo preto também mostram volume
    float ct = smoothstep(0.76, 0.95, dot(q, uContra.xy)) * m * uContra.z;                              // contraluz: um fio de luz na borda de onde vem o sol
    c += uContraC * ct * (diffuse * (0.06 + 0.34 * pto) + b * 1.05) * (1.0 - claro); c *= mix(vec3(1.0), uContraC / max(max(uContraC.r, uContraC.g), uContraC.b) * 0.45 + 0.60, min(ct * 1.7, 1.0) * claro);
    float fg = smoothstep(0.02, 0.72, dot(n, uFogoD)) * mix(0.35, 1.0, m); c += (b * 0.9 + diffuse * 0.025 * m) * uFogoC * fg;  // clarão do fogo, do lado do fogo
    c *= mix(0.86, 1.0, smoothstep(0.015, 0.2, vMapUv.y));                                              // assenta no chão
    diffuseColor.rgb = c * tk * 1.02;
  } else {
  float g = mix(uGrad * 1.2, min(uGrad * 3.0, 0.35), head);
  float dark = smoothstep(-0.15, 0.9, -t);
  vec3 sk = mix(vec3(1.0), uSideTint, dark * 0.5 * step(0.001, g));
  diffuseColor.rgb *= tk * (1.0 - g * dark) * sk * (1.0 + 0.04 * smoothstep(0.0, 0.9, t)) * 1.03;
  if (uRim > 0.0) {
    vec2 du = vec2(sign(uSide) * 2.5 / uTexW, 0.0);
    float edge = step(texture2D(map, vMapUv + du).a, 0.5);
    vec4 c1 = texture2D(map, vMapUv - du * 5.0);
    float inner = step(0.5, c1.a) * step(0.25, max(c1.r, max(c1.g, c1.b)));
    diffuseColor.rgb += vec3(0.95, 0.52, 0.16) * uRim * edge * inner * smoothstep(0.1, 0.4, abs(uSide)) * step(0.27, vMapUv.y);
  }
  }
}
#endif
`;
const cardShade = (m, card) => {
  m.onBeforeCompile = (sh) => {
    Object.assign(sh.uniforms, CHAR, { uLit: card.uLit, uCardW: card.uCardW, uTexW: card.uTexW, uTexH: card.uTexH, uBorda: card.uBorda, uRel: card.uRel, tRel: card.tRel, uFogoD: card.uFogoD, uFogoC: card.uFogoC, uPe: card.uPe });
    sh.vertexShader = sh.vertexShader.replace('#include <common>', '#include <common>\nuniform float uPe;').replace('#include <project_vertex>', '#include <project_vertex>\n' + PE_GL('mvPosition.z'));
    sh.fragmentShader = sh.fragmentShader
      .replace('#include <common>', '#include <common>\nuniform vec3 uTint, uSideTint; uniform float uSide, uGrad, uRim, uLit, uCardW, uTexW, uTexH, uBorda, uRel; uniform sampler2D tRel; uniform vec3 uChave, uContra, uContraC, uSomb, uFogoD, uFogoC;\n' + DILATA)
      .replace('#include <map_fragment>', '#include <map_fragment>\n' + CARD_FRAG);
  };
  m.customProgramCacheKey = () => 'card-lit-5';
};
export class Card {
  constructor(dw = 600, dh = 1000, res = 1.2, relevo = false, fr = 1) {
    this.dw = dw; this.dh = dh; this.resP = res; this.relevo = !!relevo; this.res = res * Math.min(window.SCALE ?? 1, 1.5);
    this.c = document.createElement('canvas'); this.c.width = Math.round(dw * this.res); this.c.height = Math.round(dh * this.res);
    this.g = this.c.getContext('2d'); this.pen = new PenC(this.g);
    this.tex = new THREE.CanvasTexture(this.c); this.tex.colorSpace = THREE.SRGBColorSpace; this.tex.anisotropy = 4;
    this.uLit = { value: 0 }; this.uCardW = { value: 600 / dw }; this.uTexW = { value: this.c.width }; this.uTexH = { value: this.c.height }; this.uBorda = { value: 0 }; this.uPe = { value: 0 };
    this.uRel = { value: relevo ? 1 : 0 }; this.tRel = { value: null }; this.uFogoD = { value: new THREE.Vector3(0, 0, 1) }; this.uFogoC = { value: new THREE.Color(0, 0, 0) };
    this.fr = fr; if (relevo) { this.cr = document.createElement('canvas'); this.cr.width = Math.round(this.c.width * fr); this.cr.height = Math.round(this.c.height * fr); this.gr = this.cr.getContext('2d'); this.penR = new PenR(this.gr); this.texR = new THREE.CanvasTexture(this.cr); this.texR.colorSpace = THREE.NoColorSpace; this.tRel.value = this.texR; }
    this.mat = new THREE.MeshBasicMaterial({ map: this.tex, transparent: true, alphaTest: 0.04, side: THREE.DoubleSide, fog: true, depthWrite: true });
    cardShade(this.mat, this);
    this.nd = ndCard(this.tex, false, this); this.ndGlow = ndCard(this.tex, true);
    this.mesh = new THREE.Mesh(cardGeo, this.mat); this.mesh.customDepthMaterial = new THREE.MeshDepthMaterial({ depthPacking: THREE.RGBADepthPacking, map: this.tex, alphaTest: 0.5, side: THREE.DoubleSide }); this.mesh.userData.nd = this.nd; this.mesh.userData.card = true;
    this.mesh.scale.set(dw * SU, dh * SU, 1);
    this.key = null; scene.add(this.mesh);
  }
  solta() { scene.remove(this.mesh); this.tex.dispose(); this.texR?.dispose(); this.mat.dispose(); this.nd.dispose(); this.ndGlow.dispose(); this.c.width = this.c.height = 1; if (this.cr) this.cr.width = this.cr.height = 1; }
  draw(key, fn) {
    if (key === this.key) return; this.key = key;
    const g = this.g; g.setTransform(1, 0, 0, 1, 0, 0); g.clearRect(0, 0, this.c.width, this.c.height);
    g.setTransform(this.res, 0, 0, this.res, 0, 0); this.pen.rot = null; fn(this.pen, g); this.tex.needsUpdate = true;
    if (this.relevo) { const h = this.gr; h.setTransform(1, 0, 0, 1, 0, 0); h.globalAlpha = 1; h.clearRect(0, 0, this.cr.width, this.cr.height); h.setTransform(this.res * this.fr, 0, 0, this.res * this.fr, 0, 0); fn(this.penR, h); this.texR.needsUpdate = true; }
  }
}
/** multidão: milhares de pessoas numa malha só (uma folha com todas as poses já desenhadas, em cor e em relevo), com a mesma luz do boneco 2.5D.
 *  A: { cor, rel: canvas; cols, rows }. por(lista): [[x, y, z, escala, coluna, linha, vira], …]; sombras deitadas no chão, sem somar uma na outra */
export const montaMultidao = (parent, A, max) => {
  const tx = (c, sp) => { const t = new THREE.CanvasTexture(c); t.colorSpace = sp; t.anisotropy = 4; t.generateMipmaps = true; t.minFilter = THREE.LinearMipmapLinearFilter; return t; }, tc = tx(A.cor, THREE.SRGBColorSpace), tr = tx(A.rel, THREE.NoColorSpace), uCel = { value: new THREE.Vector2(1 / A.cols, 1 / A.rows) };
  const h = { uLit: { value: 1 }, uCardW: { value: 600 / 900 }, uTexW: { value: A.cor.width }, uTexH: { value: A.cor.height }, uBorda: { value: 0 }, uRel: { value: 1 }, tRel: { value: tr }, uFogoD: { value: new THREE.Vector3(0, 0, 1) }, uFogoC: { value: new THREE.Color(0, 0, 0) }, uPe: { value: 0.3 } };
  const g = cardGeo.clone(), aC = new THREE.InstancedBufferAttribute(new Float32Array(max * 2), 2); g.setAttribute('aCel', aC);
  const m = new THREE.MeshBasicMaterial({ map: tc, alphaTest: 0.45, side: THREE.DoubleSide, fog: true }); cardShade(m, h); const antes = m.onBeforeCompile;
  m.onBeforeCompile = (sh) => { antes(sh); sh.uniforms.uCel = uCel; sh.vertexShader = 'attribute vec2 aCel; uniform vec2 uCel; varying vec2 vLoc;\n' + sh.vertexShader.replace('#include <uv_vertex>', '#include <uv_vertex>\n vLoc = uv; vMapUv = (uv + aCel) * uCel;'); sh.fragmentShader = 'varying vec2 vLoc;\n' + sh.fragmentShader.replace('smoothstep(0.015, 0.2, vMapUv.y)', 'smoothstep(0.015, 0.2, vLoc.y)'); }; m.customProgramCacheKey = () => 'card-multidao-1';
  const I = new THREE.InstancedMesh(g, m, max); I.frustumCulled = false; I.userData.card = true; I.count = 0; parent.add(I);
  I.userData.nd = new THREE.ShaderMaterial({ side: THREE.DoubleSide, uniforms: { map: { value: tc }, uCel, uPe: h.uPe }, vertexShader: `attribute vec2 aCel; uniform vec2 uCel; uniform float uPe; varying float vZ; varying vec2 vUv; void main(){ vUv = (uv + aCel) * uCel; vec4 mv = modelViewMatrix * instanceMatrix * vec4(position, 1.0); vZ = -mv.z; gl_Position = projectionMatrix * mv; ${PE_GL('mv.z')} }`, fragmentShader: `uniform sampler2D map; varying vec2 vUv; varying float vZ; void main(){ if (texture2D(map, vUv).a < 0.45) discard; gl_FragColor = vec4(0.0, 0.0, 0.0, vZ); }` });
  const gs = cardGeo.clone(); gs.setAttribute('aCel', aC); const ms = new THREE.ShaderMaterial({ ...multiplica, uniforms: { map: { value: tc }, uCel, uOp: { value: 0.5 }, uCor: SCOR, ...NEBLINA }, vertexShader: `attribute vec2 aCel; uniform vec2 uCel; varying vec2 vUv; varying float vT, vZ; void main(){ vUv = (uv * vec2(1.0, 0.8) + vec2(0.0, 0.02) + aCel) * uCel; vT = uv.y; vec4 mv = modelViewMatrix * instanceMatrix * vec4(position, 1.0); vZ = -mv.z; gl_Position = projectionMatrix * mv; }`, fragmentShader: `uniform sampler2D map; uniform float uOp, uFn, uFf; uniform vec3 uCor; varying vec2 vUv; varying float vT, vZ; void main(){ if (texture2D(map, vUv).a < 0.4) discard; float a = uOp * (1.0 - 0.92 * smoothstep(0.3, 1.0, vT)) * (1.0 - smoothstep(uFn, uFf, vZ)); gl_FragColor = vec4(mix(vec3(1.0), uCor, a), 1.0); }`, stencilWrite: true, stencilFunc: THREE.EqualStencilFunc, stencilRef: 0, stencilZPass: THREE.IncrementStencilOp });
  const Z = new THREE.InstancedMesh(gs, ms, max); Z.frustumCulled = false; Z.count = 0; Z.renderOrder = -3; parent.add(Z); const M = new THREE.Matrix4(), W0 = 900 * SU, H0 = 1200 * SU;
  return { I, Z, por: (L, cam = camera.position.toArray()) => { const n = Math.min(L.length, max), sh = Math.hypot(SOLD.x, SOLD.z) || 1, dx = -SOLD.x / sh, dz = -SOLD.z / sh, kL = Math.min(sh / Math.max(SOLD.y, 0.05), 1.9); let px = dz, pz = -dx;
    for (let i = 0; i < n; i++) { const [x, y, z, s, c, r, v] = L[i], yaw = Math.atan2(cam[0] - x, cam[2] - z), w = W0 * s * (v ? -1 : 1), a = Math.cos(yaw), b = Math.sin(yaw), e = H0 * s; M.set(a * w, 0, b, x, 0, e, 0, y, -b * w, 0, a, z, 0, 0, 0, 1); I.setMatrixAt(i, M); aC.setXY(i, c, A.rows - 1 - r);
      const q = px * a - pz * b < 0 ? -1 : 1, l = H0 * 0.8 * s * kL; M.set(px * q * w, dx * l, 0, x, 0, 0, 1, y + 0.035, pz * q * w, dz * l, 0, z, 0, 0, 0, 1); Z.setMatrixAt(i, M); }
    I.count = Z.count = n; I.instanceMatrix.needsUpdate = Z.instanceMatrix.needsUpdate = aC.needsUpdate = true; } };
};
// ---------- sombra no chão: 1) a silhueta do próprio personagem, deitada para o lado oposto do sol, firme no pé e macia na ponta;
//            2) a oclusão de contato, embaixo dos pés. As duas seguem o relevo do terreno e ficam entre o cenário e o boneco.
const multiplica = { transparent: true, depthWrite: false, polygonOffset: true, polygonOffsetFactor: -2, polygonOffsetUnits: -8, blending: THREE.CustomBlending, blendEquation: THREE.AddEquation, blendSrc: THREE.ZeroFactor, blendDst: THREE.SrcColorFactor, side: THREE.DoubleSide };
const SVERT = `attribute float aT; varying vec2 vUv; varying float vT, vZ; void main(){ vUv = uv; vT = aT; vec4 mv = modelViewMatrix * vec4(position, 1.0); vZ = -mv.z; gl_Position = projectionMatrix * mv; }`;
const NEBLINA = { uFn: { value: 40 }, uFf: { value: 300 } }, SCOR = { value: new THREE.Color(0.4, 0.36, 0.52) };
const novaSombra = () => new THREE.ShaderMaterial({ ...multiplica, uniforms: { map: { value: null }, uOp: { value: 0.5 }, uRes: { value: 1 }, uCor: SCOR, ...NEBLINA }, vertexShader: SVERT,
  fragmentShader: `uniform sampler2D map; uniform float uOp, uRes, uFn, uFf; uniform vec3 uCor; varying vec2 vUv; varying float vT, vZ;
  void main(){ float r = mix(7.0, 46.0, vT) * uRes, lod = log2(max(r, 1.0)); vec2 px = r * 0.62 / vec2(textureSize(map, 0));
    float a = 0.25 * (textureLod(map, vUv + px * vec2(1.0, 0.35), lod).a + textureLod(map, vUv + px * vec2(-1.0, -0.35), lod).a + textureLod(map, vUv + px * vec2(0.35, -1.0), lod).a + textureLod(map, vUv + px * vec2(-0.35, 1.0), lod).a);
    a = smoothstep(0.06, 0.72, a) * uOp * (1.0 - smoothstep(0.30, 1.0, vT) * 0.92) * (1.0 - smoothstep(uFn, uFf, vZ));
    gl_FragColor = vec4(mix(vec3(1.0), uCor, a), 1.0); }` });
const novoContato = () => new THREE.ShaderMaterial({ ...multiplica, uniforms: { uOp: { value: 0.5 }, uF: { value: 1 }, uCor: SCOR, ...NEBLINA }, vertexShader: SVERT,
  fragmentShader: `uniform float uOp, uFn, uFf, uF; uniform vec3 uCor; varying vec2 vUv; varying float vT, vZ;
  void main(){ vec2 q = vUv * 2.0 - 1.0; float d = length(q), a = 0.55 * (1.0 - smoothstep(0.05, 1.0, d)) + 0.65 * (1.0 - smoothstep(0.22, 0.62, length(q * vec2(1.0, 1.5)))); a = min(a, 1.0) * uOp * (1.0 - smoothstep(uFn, uFf, vZ)); gl_FragColor = vec4(mix(vec3(1.0), pow(uCor * 0.72, vec3(uF)), a), 1.0); }` });
const malha = (nx, ny) => { const g = new THREE.BufferGeometry(), n = (nx + 1) * (ny + 1), uv = new Float32Array(n * 2), at = new Float32Array(n), ix = []; for (let j = 0; j <= ny; j++) for (let i = 0; i <= nx; i++) { const k = j * (nx + 1) + i; uv[k * 2] = i / nx; uv[k * 2 + 1] = j / ny; at[k] = j / ny; if (i < nx && j < ny) ix.push(k, k + 1, k + nx + 1, k + 1, k + nx + 2, k + nx + 1); }
  g.setAttribute('position', new THREE.BufferAttribute(new Float32Array(n * 3), 3)); g.setAttribute('uv', new THREE.BufferAttribute(uv, 2)); g.setAttribute('aT', new THREE.BufferAttribute(at, 1)); g.setIndex(ix); return g; };
const SNX = 4, SNY = 10, sombras = [], contatos = []; let nSom = 0;
export const FOLGA = 0.024; // da linha da sola até o fim da tinta do pé, em metros: o quanto o cartão sobe para o pé inteiro aparecer
const V0 = 25 / 1200, V1 = 0.80; // trecho do cartão que vira sombra: da sola ao alto da cabeça
const poeSombra = (a, c, chao) => {
  const s = a.scale ?? 1, st = a.stretch?.[0] ?? 1, yaw = Math.atan2(camera.position.x - a.x, camera.position.z - a.z), rx = Math.cos(yaw), rz = -Math.sin(yaw), base = (a.y ?? 0) + (V0 * c.dh * SU - FOLGA) * s, h0 = chao(a.x, a.z), alt = Math.max(0, base - h0);
  if (!sombras[nSom]) { const m = new THREE.Mesh(malha(SNX, SNY), novaSombra()), b = new THREE.Mesh(malha(3, 2), novoContato()); m.frustumCulled = b.frustumCulled = false; m.renderOrder = b.renderOrder = -2; scene.add(m, b); sombras.push(m); contatos.push(b); }
  const m = sombras[nSom], b = contatos[nSom]; nSom++;
  const sh = Math.hypot(SOLD.x, SOLD.z) || 1, dx = -SOLD.x / sh, dz = -SOLD.z / sh, kL = Math.min(sh / Math.max(SOLD.y, 0.05), 1.9), lz = a.luz ?? 0; let px = dz, pz = -dx; if (px * rx + pz * rz < 0) { px = -px; pz = -pz; }
  const L = c.dw * SU * s, A = (V1 - V0) * c.dh * SU * s * kL, x0 = a.x + dx * (alt * kL - 0.03 * s), z0 = a.z + dz * (alt * kL - 0.03 * s), P = m.geometry.attributes.position.array, U = m.geometry.attributes.uv.array;
  for (let j = 0; j <= SNY; j++) { const t = (j / SNY) ** 1.25, w = Math.min(1, t / 0.22), k = w * w * (3 - 2 * w); let ux = rx + (px - rx) * k, uz = rz + (pz - rz) * k; const n = Math.hypot(ux, uz) || 1; ux /= n; uz /= n; for (let i = 0; i <= SNX; i++) { const q = (j * (SNX + 1) + i) * 3, u = 0.2 + (0.6 * i) / SNX, e = (u - 0.5) * L * st, x = x0 + dx * A * t + ux * e, z = z0 + dz * A * t + uz * e; P[q] = x; P[q + 1] = chao(x, z) + 0.028; P[q + 2] = z; const v = (j * (SNX + 1) + i) * 2; U[v] = u; U[v + 1] = V0 + (V1 - V0) * t; m.geometry.attributes.aT.array[j * (SNX + 1) + i] = t; } }
  m.geometry.attributes.position.needsUpdate = m.geometry.attributes.uv.needsUpdate = m.geometry.attributes.aT.needsUpdate = true; const M = m.material.uniforms; M.map.value = c.tex; M.uRes.value = c.res; M.uOp.value = FORCA.sombra * 1.5 * (1 - lz) / (1 + 0.9 * alt); b.material.uniforms.uF.value = 1 + 1.3 * lz; m.visible = lz < 0.98;
  const bw = (a.larg ?? 0.60) * s * st * (1 + 0.3 * lz), bd = 0.34 * s * (1 + 0.25 * lz) * Math.min(2.1, Math.max(1, 0.24 * Math.hypot(camera.position.x - a.x, camera.position.z - a.z) / Math.max(0.1, camera.position.y - h0))), /* câmera rente ao chão: a mancha fica mais funda, senão vira um risco */ B = b.geometry.attributes.position.array; for (let j = 0; j <= 2; j++) for (let i = 0; i <= 3; i++) { const q = (j * 4 + i) * 3, e = ((i / 3) * 2 - 1) * bw, r = (1 - j) * bd, x = a.x + rx * e - rz * r, z = a.z + rz * e + rx * r; B[q] = x; B[q + 1] = chao(x, z) + 0.034; B[q + 2] = z; } b.geometry.attributes.position.needsUpdate = true; b.material.uniforms.uOp.value = (0.62 + 0.3 * FORCA.sombra) / (1 + 5 * alt); b.visible = true;
};

/** manchas de contato escolhidas pela cena: [x, y, z, meia largura, meia fundura, força] */
const manchas = []; let nMan = 0;
const poeMancha = ([x, y, z, bw, bd, k = 1], yaw) => { if (!manchas[nMan]) { const b = new THREE.Mesh(malha(3, 2), novoContato()); b.frustumCulled = false; b.renderOrder = -2; scene.add(b); manchas.push(b); } const b = manchas[nMan++], B = b.geometry.attributes.position.array, rx = Math.cos(yaw), rz = -Math.sin(yaw); for (let j = 0; j <= 2; j++) for (let i = 0; i <= 3; i++) { const q = (j * 4 + i) * 3, e = ((i / 3) * 2 - 1) * bw, r = (1 - j) * bd; B[q] = x + rx * e - rz * r; B[q + 1] = y + 0.006; B[q + 2] = z + rz * e + rx * r; } b.geometry.attributes.position.needsUpdate = true; b.material.uniforms.uOp.value = (0.62 + 0.3 * FORCA.sombra) * k; b.visible = true; };

const pool = new Map(), guardados = new Map(), pessoas = new Map(); let serie = 0;
// clarão do fogo em cada personagem: soma das luzes de fogo da cena, vista pela base do cartão
const VF = new THREE.Vector3(), clarao = (h, a, fogo) => { const s = a.scale ?? 1, yaw = Math.atan2(camera.position.x - a.x, camera.position.z - a.z), cx = Math.cos(yaw), cz = Math.sin(yaw), y = (a.y ?? 0) + 1.15 * s; let X = 0, Y = 0, Z = 0, I = 0, r = 0, g = 0, b = 0;
  for (const l of fogo) { if (!(l.intensity > 0)) continue; VF.set(l.position.x - a.x, l.position.y - y, l.position.z - a.z); const D = VF.length() || 1, w = l.distance > 0 ? Math.max(0, 1 - (D / l.distance) ** 4) ** 2 : 1, i = l.intensity * w / Math.max(D ** l.decay, 0.5); X += ((VF.x * cx - VF.z * cz) / D) * i; Y += (VF.y / D) * i; Z += ((VF.x * cz + VF.z * cx) / D) * i; r += l.color.r * i; g += l.color.g * i; b += l.color.b * i; I += i; }
  if (I <= 0) { h.uFogoC.value.setRGB(0, 0, 0); return; } const n = Math.hypot(X, Y, Z) || 1, q = Math.min(0.62, 0.30 * I) / I; h.uFogoD.value.set(X / n, Y / n * 0.7, Z / n + 0.22).normalize(); h.uFogoC.value.setRGB(r * q, g * q, b * q); };
const vazio = [];
// ator: { id, x, y, z, scale, stretch: [sx, sy], key, draw(caneta, g), dw, dh, roll, yawOff, color, sombra, chaoFixo, larg, flat: { rx, ry, rz }, face, lit, glow, relevo }
// luz: 0..1 = luz forte colada no personagem (bola de luz, aura): some a sombra do sol, e a do pé fica mais funda
// lit: recebe a luz da cena. glow: emite luz (fogo, magia) e entra no brilho. relevo: boneco 2.5D, com luz, sombra projetada e contato no chão.
export const drawActors = (actors, { fogo = vazio, chao = null } = {}) => {
  serie++; for (const m of pessoas.values()) m.visible = false;
  for (const c of pool.values()) c.mesh.visible = false;
  for (let i = 0; i < sombras.length; i++) sombras[i].visible = contatos[i].visible = false;
  nMan = 0; for (const b of manchas) b.visible = false; for (const a of actors) for (const q of a.contatos ?? []) poeMancha(q, a.contatoGiro ?? 0);
  nSom = 0; if (scene.fog) { NEBLINA.uFn.value = scene.fog.near; NEBLINA.uFf.value = scene.fog.far; }
  const sombreia = (a, c) => { if (a.relevo && a.sombra !== false) poeSombra(a, c, a.chaoFixo || !chao ? () => (a.y ?? 0) + (V0 * c.dh * SU - FOLGA) * (a.scale ?? 1) : chao); };
  for (const a of actors) {
    if (a.cache) {
      const k = a.key + '@' + (a.res ?? 0.4) + (a.relevo ? 'r' : ''); let c = guardados.get(k);
      if (!c) { c = new Card(a.dw, a.dh, a.res ?? 0.4, a.relevo, 0.62); scene.remove(c.mesh); c.draw(a.key, a.draw); c.uTexW.value = c.c.width; c.uTexH.value = c.c.height; renderer.initTexture(c.tex); if (c.texR) renderer.initTexture(c.texR); c.c.width = c.c.height = 1; if (c.cr) c.cr.width = c.cr.height = 1; guardados.set(k, c); }
      c.uso = serie; let m = pessoas.get(a.id);
      if (!m) { const h = { uLit: { value: 1 }, uRel: { value: 1 }, tRel: { value: null }, uCardW: { value: 1 }, uTexW: { value: 1 }, uTexH: { value: 1 }, uBorda: { value: 0 }, uPe: { value: 0 }, uFogoD: { value: new THREE.Vector3(0, 0, 1) }, uFogoC: { value: new THREE.Color(0, 0, 0) } }, mt = new THREE.MeshBasicMaterial({ map: c.tex, transparent: true, alphaTest: 0.04, side: THREE.DoubleSide, fog: true, depthWrite: true }); cardShade(mt, h); m = new THREE.Mesh(cardGeo, mt); m.userData.card = true; m.userData.h = h; scene.add(m); pessoas.set(a.id, m); }
      const h = m.userData.h; m.material.map = c.tex; h.tRel.value = c.texR ?? null; h.uRel.value = c.texR ? 1 : 0; h.uCardW.value = 600 / c.dw; h.uTexW.value = c.uTexW.value; h.uTexH.value = c.uTexH.value; h.uBorda.value = c.relevo ? 0 : 9 * (a.borda ?? 0) * c.res; m.material.color.set(a.color ?? 0xffffff); h.uPe.value = c.uPe.value = a.pe ?? (a.relevo ? 0.3 : 0); clarao(h, a, fogo);
      m.userData.nd = c.nd; m.visible = true; const s = a.scale ?? 1; m.scale.set(a.dw * SU * s * (a.vira ? -1 : 1), a.dh * SU * s, 1); m.position.set(a.x, a.y ?? 0, a.z);
      m.rotation.set(0, Math.atan2(camera.position.x - a.x, camera.position.z - a.z), a.roll ?? 0, 'YXZ'); m.renderOrder = a.order ?? 0; sombreia(a, c); continue;
    }
    let c = pool.get(a.id); const rs = a.res ?? 1.2;
    if (!c || c.dw !== (a.dw ?? 600) || c.dh !== (a.dh ?? 1000) || c.relevo !== !!a.relevo || (a.relevo && c.resP !== rs)) { if (c) c.solta(); c = new Card(a.dw ?? 600, a.dh ?? 1000, rs, a.relevo); pool.set(a.id, c); }
    c.draw(a.key, a.draw); c.uBorda.value = a.borda ? 9 * a.borda * c.res : 0; c.uPe.value = a.pe ?? (a.relevo ? 0.3 : 0);
    const m = c.mesh; m.visible = true;
    const s = a.scale ?? 1;
    m.scale.set(c.dw * SU * s * (a.stretch?.[0] ?? 1), c.dh * SU * s * (a.stretch?.[1] ?? 1), 1); // stretch: [sx, sy] achatar/esticar (a base fica no chão)
    m.position.set(a.x, a.y ?? 0, a.z);
    if (a.face) { m.quaternion.copy(camera.quaternion); } // screen titles: always square to the lens, even when the camera tilts
    else if (a.flat) { m.rotation.set(a.flat.rx ?? 0, a.flat.ry ?? 0, a.flat.rz ?? 0, 'XYZ'); }
    else {
      const yaw = Math.atan2(camera.position.x - a.x, camera.position.z - a.z) + (a.yawOff ?? 0);
      m.rotation.set(0, yaw, a.roll ?? 0, 'YXZ');
    }
    m.renderOrder = a.order ?? 0; m.castShadow = !!a.proj; // proj: a silhueta também faz sombra na parede e nos móveis
    m.material.color.set(a.color ?? 0xffffff);
    if (a.glow) m.material.color.multiplyScalar(a.glow === true ? 1.6 : a.glow);
    m.material.fog = a.fog ?? true;
    c.uLit.value = (a.lit ?? (!a.face && !a.flat && !a.glow && (a.dw ?? 600) <= 900 && (a.dh ?? 1000) === 1000)) ? 1 : 0;
    m.userData.nd = a.glow ? c.ndGlow : c.nd; if (a.relevo) { clarao(c, a, fogo); sombreia(a, c); }
  }
  if (guardados.size > 160) for (const [k, c] of guardados) if (c.uso < serie - 16) { c.solta(); guardados.delete(k); }
};

// ---------- frame ----------
export const renderFrame = (opts = {}) => {
  updateCharSide();
  // colour pass (MSAA 4)
  renderer.setRenderTarget(rtColor); renderer.setClearColor(scene.background ?? new THREE.Color(0), 1); renderer.clear(); renderer.render(scene, camera);
  // normal + depth pass
  const swapped = [], hidden = [];
  const fog = scene.fog, bg = scene.background; scene.fog = null; scene.background = null;
  scene.traverse((o) => {
    if (!o.isMesh || !o.visible) return;
    if (o.userData.noInk || (o.material && o.material.transparent && !o.userData.card)) { hidden.push(o); o.visible = false; return; }
    swapped.push([o, o.material]); o.material = o.userData.nd ?? (o.material?.userData?.glow ? (o.material.side === THREE.BackSide ? ndGlowTras : ndGlow) : o.material?.side === THREE.FrontSide ? ndFrente : ndWorld);
  });
  const sh = renderer.shadowMap.enabled; renderer.shadowMap.enabled = false;
  renderer.setRenderTarget(rtND); renderer.setClearColor(0x000000, 0); renderer.clear(); renderer.render(scene, camera);
  renderer.shadowMap.enabled = sh;
  for (const [o, m] of swapped) o.material = m; for (const o of hidden) o.visible = true;
  scene.fog = fog; scene.background = bg;
  // bloom (emissive only) + soft image for depth blur (quarter res)
  if (compMat.uniforms.bloom.value > 0) { preMat.uniforms.bright.value = 1; pass(preMat, rtB1); blur2(rtB1, rtB2, [1.5, 3.5, 6]); }
  else { renderer.setRenderTarget(rtB1); renderer.setClearColor(0x000000, 1); renderer.clear(); }
  if (compMat.uniforms.dofFocus.value > 0) { preMat.uniforms.bright.value = 0; preMat.uniforms.foco.value = compMat.uniforms.dofFocus.value; preMat.uniforms.dk.value = compMat.uniforms.dofK.value; pass(preMat, rtH1); { const w = Math.round(W / 2), h = Math.round(H / 2); for (const r of [1.1]) { blurMat.uniforms.tIn.value = rtH1.texture; blurMat.uniforms.dir.value.set(r * S / w, 0); pass(blurMat, rtH2); blurMat.uniforms.tIn.value = rtH2.texture; blurMat.uniforms.dir.value.set(0, r * S / h); pass(blurMat, rtH1); } } pass(preMat, rtD1); blur2(rtD1, rtD3, [0.9, 1.5]); }
  if (compMat.uniforms.ao.value > 0) { aoMat.uniforms.tg.value = Math.tan(camera.fov * Math.PI / 360); pass(aoMat, rtAO); aoBlur.uniforms.tIn.value = rtAO.texture; aoBlur.uniforms.dir.value.set(2 / W, 0); pass(aoBlur, rtAO2); aoBlur.uniforms.tIn.value = rtAO2.texture; aoBlur.uniforms.dir.value.set(0, 2 / H); pass(aoBlur, rtAO); }
  // composite -> motion blur -> screen
  { const e = camera.matrixWorld.elements, t = Math.tan(camera.fov * Math.PI / 360), u = compMat.uniforms; u.camR.value.set(e[0], e[1], e[2]).multiplyScalar(t * camera.aspect); u.camU.value.set(e[4], e[5], e[6]).multiplyScalar(t); u.camF.value.set(-e[8], -e[9], -e[10]); }
  pass(compMat, rtComp);
  mbMat.uniforms.invProj.value.copy(camera.projectionMatrixInverse); mbMat.uniforms.camWorld.value.copy(camera.matrixWorld);
  fsMesh.material = mbMat; renderer.setRenderTarget(null); renderer.render(fsScene, fsCam);
  return canvas.toDataURL('image/jpeg', 0.93);
};
