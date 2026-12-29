// Modelos 3D da Kenney (CC0) com os materiais do vídeo, para receberem a mesma sombra e o mesmo contorno.
// uso: const K = await loadKit(['tree_pineRoundA', 'rock_largeA']); place(group, K, 'tree_pineRoundA', x, y, z, scale, rotY)
import { THREE, toon } from './engine.js';
import { GLTFLoader } from './vendor/loaders/GLTFLoader.js';

// troca a paleta original por cores naturais, pelo nome do material; nome fora da lista mantém a cor
const PALETTE = {
  plant: '#4f9a4a', carpet: '#c8584a', carpetDarker: '#9a3a34', carpetWhite: '#f2efe6', metal: '#b8c0c8', metalMedium: '#5a6a72', metalDark: '#3a4448', lamp: '#ffe9a0', glass: '#bfe0f0',
  leafs: '#5ea04c', leafsGreen: '#5ea04c', woodBirch: '#e8e0d0', woodInner: '#d8b07a', colorRed: '#e2453c', colorRedDark: '#a8282a', colorTan: '#d8b88a', colorYellow: '#ffd43b', colorWhite: '#f4f1ec', colorPurple: '#9a5ac8', leafsDark: '#3f7f3c', leafsLight: '#8cc45a', leafsFall: '#e08a3a', leafsFallDark: '#c86a2a',
  grass: '#6cb04e', grassDark: '#4a8f3e', woodBark: '#8a5a3a', woodBarkDark: '#6a4028', wood: '#b07a4a', woodDark: '#8a5a32',
  stone: '#a8a8b4', stoneDark: '#8a8a98', rock: '#b08a6a', rockDark: '#8e6a50', dirt: '#a8784a', dirtDark: '#8a5e38', sand: '#e8d29a',
  water: '#4a8ad0', flowerRed: '#e2453c', flowerYellow: '#ffd43b', flowerPurple: '#9a5ac8', mushroom: '#e2453c', tent: '#c8463c',
};
const loader = new GLTFLoader();
export const loadKit = async (names, base = './assets/kenney-nature/', opt = {}) => {
  const kit = {};
  await Promise.all(names.map((n) => new Promise((res) => loader.load(base + n + '.glb', (g) => {
    g.scene.traverse((o) => {
      if (!o.isMesh) return;
      const src = o.material, nm = src.name || '', col = (opt.colors && opt.colors[nm]) ?? PALETTE[nm] ?? '#' + src.color.getHexString();
      if (src.map && !opt.flat) { // kit com textura: mantém a textura, com filtro macio para parecer pintada
        src.map.colorSpace = THREE.SRGBColorSpace; src.map.magFilter = opt.nearest ? THREE.NearestFilter : THREE.LinearFilter; src.map.minFilter = opt.nearest ? THREE.NearestFilter : THREE.LinearMipmapLinearFilter; src.map.generateMipmaps = !opt.nearest; src.map.anisotropy = 4; src.map.needsUpdate = true;
        o.material = toon(opt.tint ?? '#ffffff', { map: src.map, transparent: false, alphaTest: src.alphaTest || (src.transparent ? 0.5 : 0), side: src.side }); o.material.color.setScalar(opt.bright ?? 1.25);
      } else o.material = toon(col);
      o.castShadow = o.receiveShadow = true;
    });
    kit[n] = g.scene; res();
  }, undefined, () => { console.warn('kit: missing ' + n); res(); }))));
  return Object.fromEntries(names.filter((n) => kit[n]).map((n) => [n, kit[n]])); // sempre na ordem pedida: a de chegada muda a cada render, e a cidade sorteada mudaria no meio do filme
};
export const place = (parent, kit, name, x, y, z, s = 1, ry = 0) => {
  if (!kit[name]) return null;
  const o = kit[name].clone(true); o.position.set(x, y, z); o.scale.setScalar(s); o.rotation.y = ry; parent.add(o); return o;
};
