// Peças comuns dos cenários em viagem: rota do mundo, placas, telas que mudam, móveis na medida, pisos e paredes.
import { THREE, toon, glow, ctex, add, mesh, tbox } from './engine.js';
import { loadKit } from './kit.js';
import { rn, COR, pincel } from './base.js';
export const PI = Math.PI, V3 = (...a) => new THREE.Vector3(...a);
/** rota reta do mundo: para escrever a câmera de `viagem` direto em [x, y, z] */
export const MUNDO = { P: (x, y, z) => [x, y, z], ang: () => 0, y: () => 0 };
export const texto = (g, s, x, y, tam, cor, f = 'PoppinsB', al = 'center') => { g.font = `${tam}px ${f}`; g.textAlign = al; g.textBaseline = 'middle'; g.fillStyle = cor; g.fillText(s, x, y); };
export const rr = (g, x, y, w, h, r) => { g.beginPath(); g.moveTo(x + r, y); g.arcTo(x + w, y, x + w, y + h, r); g.arcTo(x + w, y + h, x, y + h, r); g.arcTo(x, y + h, x, y, r); g.arcTo(x, y, x + w, y, r); g.closePath(); };
/** placa em caixa fina: frente desenhada (+z), verso liso */
export const placa = (w, h, key, fn, px = 220, borda = '#cfc6b4', verso = '#8a8276') => { const t = ctex('p3-' + key, Math.round(w * px), Math.round(h * px), (g, r, W, H) => fn(g, W, H, r)), L = toon(borda); return mesh(new THREE.BoxGeometry(w, h, 0.05), [L, L, L, L, toon('#ffffff', { map: t }), toon(verso)]); };
/** superfície que muda durante o vídeo: pinta(chave, fn) só redesenha quando a chave muda */
export const lousaV = (w, h) => { const c = document.createElement('canvas'); c.width = w; c.height = h; const g = c.getContext('2d'), t = new THREE.CanvasTexture(c); t.colorSpace = THREE.SRGBColorSpace; t.anisotropy = 4; let u = null; return { t, g, c, pinta: (key, fn) => { if (key === u) return; u = key; g.setTransform(1, 0, 0, 1, 0, 0); g.globalAlpha = 1; g.clearRect(0, 0, w, h); fn(g, w, h); t.needsUpdate = true; } }; };
/** material que emite a própria imagem (tela acesa): não recebe sombra nem névoa. k = força */
export const tela = (t, k = 1) => { const m = new THREE.MeshBasicMaterial({ map: t, fog: false }); m.color.setScalar(k); return m; };
export const moveis = (nomes, colors) => loadKit(nomes, './assets/kenney-furn/', { colors });
/** móvel com a largura pedida (metros), centrado em x e z e apoiado em y */
export const movel = (p, K, nome, x, y, z, larg, ry = 0) => { if (!K[nome]) return null; const o = K[nome].clone(true), b = new THREE.Box3().setFromObject(o), s = larg / (b.max.x - b.min.x), G = new THREE.Group(); o.scale.setScalar(s); o.position.set(-(b.min.x + b.max.x) / 2 * s, -b.min.y * s, -(b.min.z + b.max.z) / 2 * s); G.add(o); add(p, G, x, y, z, ry); return G; };
/** todas as malhas de um modelo em cópias instanciadas: pos(i) = [x, y, z, escala, giro] (centrado e apoiado, com a largura pedida) */
export const tropa = (p, K, nome, larg, n, pos, sombra = false) => { const o = K[nome].clone(true); o.updateMatrixWorld(true); const b = new THREE.Box3().setFromObject(o), s = larg / (b.max.x - b.min.x), N = new THREE.Matrix4().makeScale(s, s, s).multiply(new THREE.Matrix4().makeTranslation(-(b.min.x + b.max.x) / 2, -b.min.y, -(b.min.z + b.max.z) / 2)), M = new THREE.Matrix4(), q = new THREE.Quaternion(), out = []; o.traverse((m) => { if (!m.isMesh) return; const g = m.geometry.clone().applyMatrix4(new THREE.Matrix4().multiplyMatrices(N, m.matrixWorld)), I = new THREE.InstancedMesh(g, m.material, n); for (let i = 0; i < n; i++) { const [x, y, z, e = 1, ry = 0] = pos(i); q.setFromAxisAngle(V3(0, 1, 0), ry); M.compose(V3(x, y, z), q, V3(e, e, e)); I.setMatrixAt(i, M); } I.castShadow = I.receiveShadow = sombra; I.frustumCulled = false; p.add(I); out.push(I); }); return out; };
export const piso = (key, base, cores, tinta = '#5a3222') => pincel(key, base, cores, { dir: 0, jit: 0.05, len: 280, wid: 20, n: 220, fino: 70, tinta, finoAl: 0.4, fim: (g) => { g.fillStyle = 'rgba(60,30,24,0.6)'; for (let i = 0; i < 6; i++) g.fillRect(0, i * 85.3, 512, 4); } });
export const parede = (key, base, cores, tinta) => pincel(key, base, cores, { dir: 1.5, jit: 0.25, len: 200, wid: 40, n: 110, al: 0.35, fino: 10, tinta, finoAl: 0.16, finoW: 3 });
/** parede com um buraco (janela ou porta): x0..x1, y0..y1 é a parede; bx0..bx1, by0..by1 é o vão. Fica no plano z, com espessura e */
export const paredeVao = (p, z, [x0, x1, y0, y1], [a0, a1, b0, b1], mat, e = 0.12, tile = 2) => { for (const [u0, u1, v0, v1] of [[x0, a0, y0, y1], [a1, x1, y0, y1], [a0, a1, y0, b0], [a0, a1, b1, y1]]) if (u1 - u0 > 0.01 && v1 - v0 > 0.01) { const m = tbox(u1 - u0, v1 - v0, e, mat, tile); m.position.set((u0 + u1) / 2, (v0 + v1) / 2, z); p.add(m); } };
/** caixa simples no lugar */
export const cx = (p, w, h, d, cor, x, y, z, ry = 0) => add(p, mesh(new THREE.BoxGeometry(w, h, d), typeof cor === 'string' ? toon(cor) : cor), x, y, z, ry);
/** facho de luz de holofote: cone aceso, fraco, sem contorno */
export const facho = (p, cor, comp, r0, r1, al = 0.2) => { const g = new THREE.CylinderGeometry(r1, r0, comp, 28, 1, true).translate(0, comp / 2, 0), c = new Float32Array(g.attributes.position.count * 3); for (let i = 0; i < g.attributes.position.count; i++) { const k = Math.max(0, 1 - g.attributes.position.getY(i) / comp) ** 1.2; c.set([k, k, k], i * 3); } g.setAttribute('color', new THREE.BufferAttribute(c, 3)); const m = mesh(g, new THREE.MeshBasicMaterial({ color: COR(cor), vertexColors: true, transparent: true, opacity: al, blending: THREE.AdditiveBlending, depthWrite: false, side: THREE.DoubleSide, fog: false }), false); m.userData.noInk = true; m.renderOrder = 3; p.add(m); return m; };
export { rn, COR, THREE, toon, glow, ctex, add, mesh, tbox, pincel };
