// 그림 자료를 불러옵니다: 캐릭터 메시 묶음, 얼굴 그림, 맵 배경.
import * as T from '../lib/three.min.js';
const bytes = s => { const b = atob(s), u = new Uint8Array(b.length); for (let i = 0; i < b.length; i++) u[i] = b.charCodeAt(i); return u; };
async function inflate(u) { const s = new Blob([u]).stream().pipeThrough(new DecompressionStream('deflate')); return new Response(s).arrayBuffer(); }
export const Pack = { models: {}, props: [], scenes: [] };
const inter = (src, n, k, Out, pad = k) => { const o = new Out(n * pad); for (let j = 0; j < k; j++) for (let i = 0; i < n; i++) o[i * pad + j] = src[j * n + i]; return o; };
function normals(src, n) { const o = new Int8Array(n * 4); for (let i = 0; i < n; i++) { let x = src[i] / 127, y = src[n + i] / 127; const z = 1 - Math.abs(x) - Math.abs(y); if (z < 0) { const a = x; x = (1 - Math.abs(y)) * (a >= 0 ? 1 : -1); y = (1 - Math.abs(a)) * (y >= 0 ? 1 : -1); } const l = 127 / Math.hypot(x, y, z); o[i * 4] = x * l; o[i * 4 + 1] = y * l; o[i * 4 + 2] = z * l; } return o; }
const BA = (a, k, norm) => new T.BufferAttribute(a, k, norm);
function geometry(buf, m) {
  let o = m.o; const n = m.n, take = (A, c) => { const by = c * A.BYTES_PER_ELEMENT, a = new A(buf.slice(o, o + by)); o += by; return a; };
  const g = new T.InstancedBufferGeometry(); g.setAttribute('position', BA(inter(take(Int16Array, n * 3), n, 3, Int16Array, 4), 4, true)); g.setAttribute('normal', BA(normals(take(Int8Array, n * 2), n), 4, true)); g.setAttribute('color', BA(inter(take(Uint8Array, n * 3), n, 3, Uint8Array, 4), 4, true)); g.setAttribute('aM', BA(inter(take(Uint8Array, n * 4), n, 4, Uint8Array), 4, true));
  const b = take(Uint8Array, n * 2), w = take(Uint8Array, n), B = new Uint8Array(n * 4); for (let i = 0; i < n; i++) { B[i * 4] = b[i]; B[i * 4 + 1] = b[n + i]; B[i * 4 + 2] = w[i]; } g.setAttribute('aB', BA(B, 4));
  const c = m.t * 3, ix = new Uint16Array(c); if (m.raw) ix.set(take(Uint16Array, c)); else { const d = take(Int16Array, c); let a = 0; for (let i = 0; i < c; i++) ix[i] = a += d[i]; } g.setIndex(BA(ix, 1)); g.instanceCount = 0;
  let f = null; if (m.f) { const q = m.f, k = q.n; f = new T.InstancedBufferGeometry(); f.setAttribute('position', BA(inter(take(Int16Array, k * 3), k, 3, Int16Array, 4), 4, true)); f.setAttribute('normal', BA(normals(take(Int8Array, k * 2), k), 4, true)); f.setAttribute('uv', BA(inter(take(Uint8Array, k * 2), k, 2, Uint8Array), 2, true)); f.setIndex(BA(take(Uint16Array, q.t * 3), 1)); f.instanceCount = 0; f.scale_ = q.s; }
  return { g, f, s: m.s, face: m.f?.i ?? -1, p: m.p, h: m.h };
}
export async function loadPack(tick) {
  const r = await fetch('data/models.json'); if (!r.ok) throw new Error('models ' + r.status); const j = await r.json(); tick?.(0.6); const buf = await inflate(bytes(j.z)); tick?.(0.8);
  for (const k in j.models) Pack.models[k] = geometry(buf, j.models[k]);
  Pack.props = j.props.map(m => ({ p: new Int16Array(buf.slice(m.o, m.o + m.n * 6)), i: new Uint16Array(buf.slice(m.o + m.n * 6, m.o + m.n * 6 + m.t * 6)), s: m.s / 32767 })); Pack.scenes = j.scenes; tick?.(1);
}
// 그 편의 소품을 제자리에 놓아, 캐릭터가 뒤로 지나갈 때 가려지게 하는 덩어리를 만든다
export function occluder(i) {
  const L = Pack.scenes[i], N = L.reduce((a, q) => a + Pack.props[q[0]].p.length, 0), C = L.reduce((a, q) => a + Pack.props[q[0]].i.length, 0), v = new Float32Array(N), ix = new Uint32Array(C); let o = 0, t = 0;
  for (const [k, x, y, z, q, ry] of L) { const m = Pack.props[k], c = Math.cos(ry), s = Math.sin(ry), u = m.s * q, b = o / 3; for (let j = 0; j < m.p.length; j += 3) { const X = m.p[j] * u, Z = m.p[j + 2] * u; v[o++] = X * c + Z * s + x; v[o++] = m.p[j + 1] * u + y; v[o++] = -X * s + Z * c + z; } for (let j = 0; j < m.i.length; j++) ix[t++] = m.i[j] + b; }
  const g = new T.BufferGeometry(); g.setAttribute('position', BA(v, 3)); g.setIndex(BA(ix, 1)); return g;
}
export const image = src => new Promise((ok, no) => { const i = new Image(); i.onload = () => ok(i); i.onerror = () => no(new Error('그림을 못 불러왔어요: ' + src)); i.src = src; });
export async function texture(src, mip = true) { const im = await image(src); let bm = im; try { bm = await createImageBitmap(im, { imageOrientation: 'flipY', premultiplyAlpha: 'none' }); } catch { /* 옛 브라우저 */ } const t = new T.Texture(bm); t.flipY = bm === im; t.colorSpace = T.NoColorSpace; t.generateMipmaps = mip; t.minFilter = mip ? T.LinearMipmapLinearFilter : T.LinearFilter; t.magFilter = T.LinearFilter; t.anisotropy = 2; t.needsUpdate = true; return t; }
