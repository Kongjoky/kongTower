// 그림 자료를 불러옵니다: 캐릭터 메시 묶음, 얼굴 그림, 맵 배경.
import * as T from '../lib/three.min.js';
const bytes = s => { const b = atob(s), u = new Uint8Array(b.length); for (let i = 0; i < b.length; i++) u[i] = b.charCodeAt(i); return u; };
async function inflate(u) { const s = new Blob([u]).stream().pipeThrough(new DecompressionStream('deflate')); return new Response(s).arrayBuffer(); }
export const Pack = { models: {}, props: [], scenes: [] };
const inter = (src, n, k, Out, pad = k) => { const o = new Out(n * pad); for (let j = 0; j < k; j++) for (let i = 0; i < n; i++) o[i * pad + j] = src[j * n + i]; return o; };
function normals(src, n) { const o = new Int8Array(n * 4); for (let i = 0; i < n; i++) { let x = src[i] / 127, y = src[n + i] / 127; const z = 1 - Math.abs(x) - Math.abs(y); if (z < 0) { const a = x; x = (1 - Math.abs(y)) * (a >= 0 ? 1 : -1); y = (1 - Math.abs(a)) * (y >= 0 ? 1 : -1); } const l = 127 / Math.hypot(x, y, z); o[i * 4] = x * l; o[i * 4 + 1] = y * l; o[i * 4 + 2] = z * l; } return o; }
const BA = (a, k, norm) => new T.BufferAttribute(a, k, norm);
function geometry(buf, m, at) {
  let o = m.o; const n = m.n, take = (A, c) => { const by = c * A.BYTES_PER_ELEMENT, a = new A(buf.slice(o, o + by)); o += by; return a; };
  const g = new T.InstancedBufferGeometry(); g.setAttribute('position', BA(inter(take(Int16Array, n * 3), n, 3, Int16Array, 4), 4, true)); g.setAttribute('normal', BA(normals(take(Int8Array, n * 2), n), 4, true)); g.setAttribute('color', BA(inter(take(Uint8Array, n * 3), n, 3, Uint8Array, 4), 4, true)); g.setAttribute('aM', BA(inter(take(Uint8Array, n * 4), n, 4, Uint8Array), 4, true));
  const b = take(Uint8Array, n * 2), w = take(Uint8Array, n), B = new Uint8Array(n * 4); for (let i = 0; i < n; i++) { B[i * 4] = b[i]; B[i * 4 + 1] = b[n + i]; B[i * 4 + 2] = w[i]; } g.setAttribute('aB', BA(B, 4));
  if (at) o = at; const c = m.t * 3, ix = new Uint16Array(c); if (m.raw) ix.set(take(Uint16Array, c)); else { const d = take(Int16Array, c); let a = 0; for (let i = 0; i < c; i++) ix[i] = a += d[i]; } g.setIndex(BA(ix, 1)); g.instanceCount = 0;
  let f = null; if (m.f) { const q = m.f, k = q.n; f = new T.InstancedBufferGeometry(); f.setAttribute('position', BA(inter(take(Int16Array, k * 3), k, 3, Int16Array, 4), 4, true)); f.setAttribute('normal', BA(normals(take(Int8Array, k * 2), k), 4, true)); f.setAttribute('uv', BA(inter(take(Uint8Array, k * 2), k, 2, Uint8Array), 2, true)); f.setIndex(BA(take(Uint16Array, q.t * 3), 1)); f.instanceCount = 0; f.scale_ = q.s; }
  return { g, f, s: m.s, face: m.f?.i ?? -1, p: m.p, h: m.h, hb: m.hb };
}
// ── 내 캐릭터: 부품을 모아 색을 입혀 한 몸으로 만든다 ──
let more = null;
const lum = c => { const n = parseInt(c.slice(1), 16); return [n >> 16, n >> 8 & 255, n & 255]; };
// list: 부품 이름, pal: { 1 살, 2 머리, 3 옷 첫째, 4 옷 둘째 } 색
// cap: 투구를 쓰면 머리카락 윗부분을 투구 안으로 눌러 넣는다
export function assemble(name, list, pal, cap) {
  const L = list.filter(k => more.parts[k]).map(k => more.parts[k]), n = L.reduce((a, m) => a + m.n, 0), t = L.reduce((a, m) => a + m.t, 0), S = Math.max(...L.map(m => m.s)), base = more.parts.base, f = base.f, col = [null, ...[1, 2, 3, 4].map(i => lum(pal[i] || '#ffffff'))];
  const nf = f.n, size = n * 6 + n * 2 + n * 3 + n * 4 + n * 2 + n + (n & 1 ? 0 : 0), idx = size + (size & 1), fo = idx + t * 6, buf = new ArrayBuffer(fo + (nf * 10 + f.t * 6) + 8), P = new Int16Array(buf, 0, n * 3), N = new Int8Array(buf, n * 6, n * 2), C = new Uint8Array(buf, n * 8, n * 3), A = new Uint8Array(buf, n * 11, n * 4), B = new Uint8Array(buf, n * 15, n * 2), W = new Uint8Array(buf, n * 17, n), I = new Uint16Array(t * 3); let v = 0, q = 0; const p = {}; let h = 0;
  for (const m of L) { let o = m.o; const k = m.n, take = (T_, c) => { const a = new T_((m.buf || more.buf).slice(o, o + c * T_.BYTES_PER_ELEMENT)); o += c * T_.BYTES_PER_ELEMENT; return a; }, mp = take(Int16Array, k * 3), mn = take(Int8Array, k * 2), mc = take(Uint8Array, k * 3), ma = take(Uint8Array, k * 4), mb = take(Uint8Array, k * 2), mw = take(Uint8Array, k), mi = m.raw ? take(Uint16Array, m.t * 3) : take(Int16Array, m.t * 3); if (m.f) o += m.f.n * 10 + m.f.t * 6; const ch = take(Uint8Array, k), r = m.s / S;
    for (let j = 0; j < 3; j++) for (let i = 0; i < k; i++) { P[j * n + v + i] = Math.round(mp[j * k + i] * r); const c = ch[i], u = mc[j * k + i]; C[j * n + v + i] = c ? Math.min(255, col[c][j] * u / 150) : u; }
    for (let j = 0; j < 2; j++) for (let i = 0; i < k; i++) { N[j * n + v + i] = mn[j * k + i]; B[j * n + v + i] = mb[j * k + i]; } for (let j = 0; j < 4; j++) for (let i = 0; i < k; i++) A[j * n + v + i] = ma[j * k + i]; W.set(mw, v);
    if (cap && m.hair) { const q = 32767 / S; for (let i = v; i < v + k; i++) { const y = P[n + i] / q; if (y < 0.8) continue; const x = P[i] / q, z = P[2 * n + i] / q + 0.02, l = Math.hypot(x, z), w = Math.min(1, (y - 0.8) / 0.06), r2 = l > 0.285 ? 1 - w * (1 - 0.285 / l) : 1; P[i] = x * r2 * q; P[2 * n + i] = (z * r2 - 0.02) * q; if (y > 1.02) P[n + i] = 1.02 * q; } }
    let a = 0; for (let i = 0; i < mi.length; i++) { a = m.raw ? mi[i] : a + mi[i]; I[q++] = a + v; } v += k; Object.assign(p, m.p); h = Math.max(h, m.h); }
  // 얼굴 조각은 기본 몸에서 그대로 옮긴다
  new Uint8Array(buf, idx, I.byteLength).set(new Uint8Array(I.buffer)); const src = base.o + base.n * 18 + base.t * 6; new Uint8Array(buf, fo, nf * 10 + f.t * 6).set(new Uint8Array(more.buf, src, nf * 10 + f.t * 6));
  return Pack.models[name] = { ...geometry(buf, { n, t, s: S, raw: 1, o: 0, p: { ...base.p, ...p }, h, f, hb: 2 }, idx), made: true };
}
export async function loadPack(tick) {
  const get = async f => { const r = await fetch(f); if (!r.ok) throw new Error('models ' + r.status); return r.json(); }, [j, j2, j3, j4, j5, j6, j7] = await Promise.all([get('data/models.json'), get('data/more.json'), get('data/boss.json'), get('data/gear.json'), get('data/gear2.json'), get('data/evo.json'), get('data/boss3.json')]); tick?.(0.6); const buf = await inflate(bytes(j.z)); tick?.(0.8);
  for (const k in j.models) Pack.models[k] = geometry(buf, j.models[k]);
  Pack.props = j.props.map(m => ({ p: new Int16Array(buf.slice(m.o, m.o + m.n * 6)), i: new Uint16Array(buf.slice(m.o + m.n * 6, m.o + m.n * 6 + m.t * 6)), s: m.s / 32767 })); Pack.scenes = j.scenes;
  const buf2 = await inflate(bytes(j2.z)); for (const k in j2.models) Pack.models[k] = geometry(buf2, j2.models[k]); const buf3 = await inflate(bytes(j3.z)); for (const k in j3.models) Pack.models[k] = geometry(buf3, j3.models[k]); const buf7 = await inflate(bytes(j7.z)); for (const k in j7.models) Pack.models[k] = geometry(buf7, j7.models[k]); for (const q of [j4, j5, j6]) { const u = await inflate(bytes(q.z)); for (const k in q.models) Pack.models[k] = geometry(u, q.models[k]); for (const k in q.parts) q.parts[k].buf = u; } more = { buf: buf2, parts: { ...j2.parts, ...j4.parts, ...j5.parts, ...j6.parts } }; for (const k in more.parts) more.parts[k].hair = k.startsWith('h_'); for (const [i, L] of [['w_ruri1'], ['w_ruri1', 't_ruri2', 'b_ruri2'], ['w_ruri3', 't_ruri3', 'b_ruri3']].entries()) assemble('ruri' + (i + 1), ['base', 'o_ruri', 'h_ruri', ...L], { 1: '#ffe2cc' }); // 루리는 부품으로 짓는다
  const pb = Pack.props.length; for (const m of j2.props || []) Pack.props.push({ p: new Int16Array(buf2.slice(m.o, m.o + m.n * 6)), i: new Uint16Array(buf2.slice(m.o + m.n * 6, m.o + m.n * 6 + m.t * 6)), s: m.s / 32767 }); Pack.scenes2 = (j2.scenes || []).map(L => L.map(q => [q[0] < 0 ? -1 - q[0] : q[0] + pb, ...q.slice(1)])); tick?.(1);
}
// 그 편의 소품을 제자리에 놓아, 캐릭터가 뒤로 지나갈 때 가려지게 하는 덩어리를 만든다
export function occluder(i) {
  const L = (i > 40 ? Pack.scenes2[i - 41] : Pack.scenes[i]) || [], N = L.reduce((a, q) => a + Pack.props[q[0]].p.length, 0), C = L.reduce((a, q) => a + Pack.props[q[0]].i.length, 0), v = new Float32Array(N), ix = new Uint32Array(C); let o = 0, t = 0;
  for (const [k, x, y, z, q, ry] of L) { const m = Pack.props[k], c = Math.cos(ry), s = Math.sin(ry), u = m.s * q, b = o / 3; for (let j = 0; j < m.p.length; j += 3) { const X = m.p[j] * u, Z = m.p[j + 2] * u; v[o++] = X * c + Z * s + x; v[o++] = m.p[j + 1] * u + y; v[o++] = -X * s + Z * c + z; } for (let j = 0; j < m.i.length; j++) ix[t++] = m.i[j] + b; }
  const g = new T.BufferGeometry(); g.setAttribute('position', BA(v, 3)); g.setIndex(BA(ix, 1)); return g;
}
export const image = src => new Promise((ok, no) => { const i = new Image(); i.onload = () => ok(i); i.onerror = () => no(new Error('그림을 못 불러왔어요: ' + src)); i.src = src; });
export async function texture(src, mip = true) { const im = await image(src); let bm = im; try { bm = await createImageBitmap(im, { imageOrientation: 'flipY', premultiplyAlpha: 'none' }); } catch { /* 옛 브라우저 */ } const t = new T.Texture(bm); t.flipY = bm === im; t.colorSpace = T.NoColorSpace; t.generateMipmaps = mip; t.minFilter = mip ? T.LinearMipmapLinearFilter : T.LinearFilter; t.magFilter = T.LinearFilter; t.anisotropy = 2; t.needsUpdate = true; return t; }
