// 효과: 빛, 고리, 불꽃, 연기 조각을 한 번에 그립니다. 조각 그림도 여기서 코드로 그립니다.
import * as T from '../lib/three.min.js';
const N = 1500, G = 4, Q = 128;
export const GLOW = 0, RING = 1, SPARK = 2, SMOKE = 3, FLAME = 4, SNOW = 5, LEAF = 6, STREAK = 7, WAVE = 8, BOLT = 9, CIRCLE = 10, SLASH = 11, STAR = 12, FRAME = 13, SWIRL = 14, PILLAR = 15;
export const BILL = 0, GROUND = 1, ALONG = 2, UP = 3;
// 조각 그림: 붉은 값 = 하얗게 달아오른 정도, 투명도 = 모양
function atlas() {
  const c = document.createElement('canvas'); c.width = c.height = Q * G; const g = c.getContext('2d', { willReadFrequently: true }), im = g.createImageData(Q, Q); let s = 9; const r = () => (s = s * 16807 % 2147483647) / 2147483647, ss = (a, b, x) => { const t = Math.max(0, Math.min(1, (x - a) / (b - a))); return t * t * (3 - 2 * t); };
  const blobs = Array.from({ length: 9 }, () => [(r() - 0.5) * 0.9, (r() - 0.5) * 0.9, 0.3 + r() * 0.22]), bolt = [0]; for (let i = 1; i < 8; i++) bolt.push((r() - 0.5) * 0.75); bolt.push(0);
  const F = [
    (x, y, d) => [Math.pow(Math.max(0, 1 - d), 2.2), Math.pow(Math.max(0, 1 - d * 1.9), 2)],
    (x, y, d) => [ss(0.07, 0, Math.abs(d - 0.82)) + 0.35 * ss(0.3, 0, Math.abs(d - 0.8)) * (d < 0.82 ? 1 : 0.6), ss(0.035, 0, Math.abs(d - 0.82)) * 0.5],
    (x, y, d) => { const a = Math.max(0, 1 - d), k = Math.min(1, 0.014 / (Math.abs(x * y) + 0.004)) * a * a; return [Math.min(1, k * 1.15 + Math.pow(a, 5)), Math.min(1, k * 0.8 + Math.pow(a, 6))]; },
    (x, y) => { let v = 0, l = 0; for (const [a, b, q] of blobs) { const d = Math.hypot(x - a * 0.8, y - b * 0.8) / q; if (d < 1) { v = Math.max(v, ss(1, 0.35, d)); l += (1 - d) * (0.6 - (y - b * 0.8) * 1.2); } } return [v, Math.max(0, Math.min(0.8, l * 0.55))]; },
    (x, y) => { const h = (1 - y) / 2, w = 0.62 * Math.pow(Math.max(0, Math.sin(Math.pow(h, 0.62) * 3.1416)), 0.9) * (1 - h * 0.25), k = Math.abs(x + Math.sin(h * 6) * 0.13 * h) / (w + 1e-4); return [ss(1, 0.7, k) * ss(0, 0.05, h), ss(0.65, 0, k) * ss(0.95, 0.15, h)]; },
    (x, y, d) => { const a = Math.atan2(y, x), u = Math.abs(((a / 1.0472 + 60.5) % 1) - 0.5) * 1.0472, px = d * Math.cos(u), py = d * Math.sin(u); let v = ss(0.075, 0.035, py) * ss(0.92, 0.88, px); for (const b of [0.42, 0.68]) v = Math.max(v, ss(0.06, 0.025, Math.abs(px - b - py)) * ss(0.26, 0.22, py)); return [v, v * 0.7]; },
    (x, y) => { const w = 0.42 * Math.cos(x * 1.62), k = Math.abs(y) / Math.max(0.001, w); return [Math.abs(x) < 0.95 ? ss(1, 0.86, k) : 0, ss(0.12, 0.03, Math.abs(y)) * 0.5 + (y < 0 ? 0.22 : 0)]; },
    (x, y) => { const e = ss(1, 0.55, Math.abs(x)), k = Math.abs(y); return [e * Math.pow(Math.max(0, 1 - k), 1.8), e * ss(0.34, 0, k)]; },
    (x, y, d) => [ss(0, 0.9, d) * ss(1, 0.9, d) * Math.pow(d, 2.2), ss(0.78, 0.92, d) * ss(1, 0.93, d) * 0.8],
    (x, y) => { const u = (x + 1) * 4, i = Math.min(7, Math.floor(u)), v = bolt[i] + (bolt[i + 1] - bolt[i]) * (u - i), k = Math.abs(y * 1.0 - v * 0.8); return [Math.min(1, ss(0.13, 0.02, k) + 0.4 * ss(0.5, 0, k)), ss(0.08, 0.01, k)]; },
    (x, y, d) => { const a = Math.atan2(y, x), t = Math.abs(((a / 0.5236 + 24) % 1) - 0.5) * 2; let v = Math.max(ss(0.03, 0.008, Math.abs(d - 0.93)), ss(0.025, 0.006, Math.abs(d - 0.7)), ss(0.02, 0.005, Math.abs(d - 0.76)) * 0.7); if (d > 0.76 && d < 0.93) v = Math.max(v, ss(0.5, 0.7, t) * 0.75); for (const o of [0, 1.0472]) for (let i = 0; i < 3; i++) { const q = o + i * 2.0944, n = x * Math.cos(q) + y * Math.sin(q); if (d < 0.7) v = Math.max(v, ss(0.028, 0.008, Math.abs(n - 0.35))); } return [Math.min(1, v + 0.2 * ss(1, 0.2, d)), v * 0.22]; },
    (x, y) => { const d = Math.hypot(x, y + 0.35), a = Math.atan2(x, y + 0.35), e = Math.max(0, 1 - Math.abs(a) / 1.35), w = 0.3 * Math.pow(e, 0.7), k = Math.abs(d - 0.95) / Math.max(0.001, w); return [e > 0 ? ss(1, 0.4, k) : 0, ss(0.6, 0, k) * e]; },
    (x, y, d) => { const a = Math.atan2(x, -y), u = Math.abs(((a / 1.25664 + 5.5) % 1) - 0.5) * 1.25664, k = d * (Math.cos(u) * 0.62 + Math.sin(u) * 0.86); return [ss(0.56, 0.5, k), ss(0.42, 0.1, k)]; },
    (x, y) => { const q = Math.max(Math.abs(x) - 0.72, 0), w = Math.max(Math.abs(y) - 0.72, 0), d = Math.hypot(q, w) + Math.min(Math.max(Math.abs(x), Math.abs(y)) - 0.72, 0) - 0.2; return [Math.max(ss(0.05, 0.01, Math.abs(d + 0.05)), d < 0 ? 0.22 + 0.4 * ss(-0.35, 0, d) : 0), ss(0.04, 0.01, Math.abs(d + 0.05)) * 0.7]; },
    (x, y, d) => { const a = Math.atan2(y, x), v = 0.5 + 0.5 * Math.sin(a * 3 + d * 9); return [ss(1, 0.75, d) * (0.45 + 0.55 * v), v * v * ss(0.9, 0.1, d) * 0.75]; },
    (x, y) => { const h = (1 - y) / 2, k = Math.abs(x) / (0.62 + 0.3 * h); return [Math.pow(Math.max(0, 1 - k), 1.5) * ss(1, 0.35, h) * ss(0, 0.03, h), ss(0.55, 0, k) * ss(0.9, 0.05, h) * 0.8]; },
  ];
  F.forEach((f, n) => { const D = im.data; for (let j = 0; j < Q; j++) for (let i = 0; i < Q; i++) { const x = (i + 0.5) / Q * 2 - 1, y = (j + 0.5) / Q * 2 - 1, m = 1.06, [a, h] = f(x * m, y * m, Math.hypot(x, y) * m), k = (j * Q + i) * 4, e = Math.min(1, Math.min(i, j, Q - 1 - i, Q - 1 - j) / 3); D[k] = D[k + 1] = D[k + 2] = Math.min(255, Math.max(0, h) * 255); D[k + 3] = Math.min(255, Math.max(0, a) * e * 255); } g.putImageData(im, n % G * Q, Math.floor(n / G) * Q); });
  const raw = g.getImageData(0, 0, Q * G, Q * G), t = new T.DataTexture(new Uint8Array(raw.data.buffer), Q * G, Q * G, T.RGBAFormat); t.minFilter = T.LinearMipmapLinearFilter; t.magFilter = T.LinearFilter; t.generateMipmaps = true; t.needsUpdate = true; return t;
}
export class Fx {
  constructor(scene) {
    const g = new T.InstancedBufferGeometry(); g.setAttribute('position', new T.BufferAttribute(new Float32Array([-0.5, -0.5, 0, 0.5, -0.5, 0, 0.5, 0.5, 0, -0.5, 0.5, 0]), 3)); g.setIndex([0, 1, 2, 0, 2, 3]); const A = (n, k = 4) => { const a = new T.InstancedBufferAttribute(new Float32Array(N * k), k); a.setUsage(T.DynamicDrawUsage); g.setAttribute(n, a); return a; };
    this.a = A('iA'); this.b = A('iB'); this.c = A('iC'); this.d = A('iD'); this.g = g; g.instanceCount = 0; this.i = 0; this.parts = []; this.list = []; this.q = 1; this.am = 1; this.col = new T.Color(); this.cc = new Map();
    const m = new T.ShaderMaterial({ transparent: true, depthWrite: false, side: T.DoubleSide, blending: T.CustomBlending, blendEquation: T.AddEquation, blendSrc: T.OneFactor, blendDst: T.OneMinusSrcAlphaFactor, uniforms: { m: { value: atlas() } },
      vertexShader: `attribute vec4 iA,iB,iC,iD; varying vec2 u; varying vec4 c; varying float ad; void main(){ float r=iA.w, cs=cos(r), sn=sin(r); vec2 q=position.xy*iB.xy; float md=floor(iB.w+.5); vec3 p=iA.xyz; vec3 X=vec3(viewMatrix[0][0],viewMatrix[1][0],viewMatrix[2][0]), Y=vec3(viewMatrix[0][1],viewMatrix[1][1],viewMatrix[2][1]);
        if(md<.5){ q=vec2(q.x*cs-q.y*sn,q.x*sn+q.y*cs); p+=X*q.x+Y*q.y; } else if(md<1.5){ q=vec2(q.x*cs-q.y*sn,q.x*sn+q.y*cs); p+=vec3(q.x,0.,-q.y); } else if(md<2.5){ vec3 e=normalize(iD.xyz), w=normalize(cross(e,normalize(cameraPosition-p))); p+=e*q.x+w*q.y; } else { p+=X*q.x+vec3(0.,q.y+iB.y*.5,0.); }
        float k=floor(iB.z+.5); vec2 t=position.xy+.5; t.y=1.-t.y; u=(vec2(mod(k,4.),floor(k/4.))+t)/4.; c=iC; ad=iD.w; gl_Position=projectionMatrix*viewMatrix*vec4(p,1.); }`,
      fragmentShader: `uniform sampler2D m; varying vec2 u; varying vec4 c; varying float ad; void main(){ vec4 t=texture2D(m,u); float a=t.a*c.a; if(a<.004) discard; vec3 k=mix(c.rgb,vec3(1.),t.r*.7); gl_FragColor=vec4(k*a,a*(1.-ad)); }` });
    this.mesh = new T.Mesh(g, m); this.mesh.frustumCulled = false; this.mesh.renderOrder = 6; scene.add(this.mesh);
    const g2 = this.g2 = new T.InstancedBufferGeometry(); g2.setAttribute('position', g.attributes.position); g2.setIndex(g.index); const A2 = n => { const a = new T.InstancedBufferAttribute(new Float32Array(260 * 4), 4); a.setUsage(T.DynamicDrawUsage); g2.setAttribute(n, a); return a; }; this.low = { a: A2('iA'), b: A2('iB'), c: A2('iC'), d: A2('iD'), i: 0, n: 260 }; this.high = { a: this.a, b: this.b, c: this.c, d: this.d, i: 0, n: N }; g2.instanceCount = 0; this.mesh2 = new T.Mesh(g2, m); this.mesh2.frustumCulled = false; this.mesh2.renderOrder = 0; scene.add(this.mesh2); this.l = this.high;
  }
  rgb(c) { let v = this.cc.get(c); if (!v) { const n = parseInt(c.slice(1), 16); v = [(n >> 16) / 255, (n >> 8 & 255) / 255, (n & 255) / 255]; this.cc.set(c, v); } return v; }
  // 한 조각 그리기
  quad(cell, mode, x, y, z, w, h, rot, c, a, add = 1, dx = 1, dy = 0, dz = 0) { const l = this.l; if (l.i >= l.n || a <= 0) return; const i = l.i++ * 4, k = typeof c === 'string' ? this.rgb(c) : c, A = l.a.array, B = l.b.array, C = l.c.array, D = l.d.array; A[i] = x; A[i + 1] = y; A[i + 2] = z; A[i + 3] = rot; B[i] = w; B[i + 1] = h; B[i + 2] = cell; B[i + 3] = mode; C[i] = k[0]; C[i + 1] = k[1]; C[i + 2] = k[2]; C[i + 3] = a; D[i] = dx; D[i + 1] = dy; D[i + 2] = dz; D[i + 3] = add * this.am; }
  line(cell, x, y, z, X, Y, Z, w, c, a, add = 1) { const dx = X - x, dy = Y - y, dz = Z - z, L = Math.hypot(dx, dy, dz) || 0.01; this.quad(cell, ALONG, (x + X) / 2, (y + Y) / 2, (z + Z) / 2, L * 1.06, w, 0, c, a, add, dx, dy, dz); }
  // 흩날리는 조각들
  burst(x, y, z, c, n = 8, o = {}) {
    n = Math.ceil(n * (this.q < 0.7 ? 0.5 : 1)); const v = o.v ?? 1.8;
    for (let i = 0; i < n && this.parts.length < 760; i++) { const a = Math.random() * 6.283, u = 0.35 + Math.random() * 0.8, up = (o.up ?? 2.2) * (0.35 + Math.random() * 0.9), rr = (o.r || 0) * Math.sqrt(Math.random()); this.parts.push({ x: x + Math.cos(a) * rr, y, z: z + Math.sin(a) * rr, vx: Math.cos(a) * v * u, vy: up, vz: Math.sin(a) * v * u, g: o.g ?? 6, d: o.d ?? 0, c: Array.isArray(c) ? c[i % c.length] : c, s: (o.s || 0.16) * (0.6 + Math.random() * 0.8), e: o.e ?? 0.2, k: Array.isArray(o.k) ? o.k[i % o.k.length] : o.k ?? GLOW, rt: Math.random() * 6.28, rv: (Math.random() - 0.5) * (o.rv ?? 6), t: -(o.dl || 0) * Math.random(), l: (o.l || 0.55) * (0.7 + Math.random() * 0.6), a: o.a ?? 1, add: o.add ?? 1, tr: o.tr || 0, fl: o.fl ?? 0.05 }); }
  }
  // 커지며 사라지는 모양: k 조각, m 놓는 법, r0→r1 크기
  add(o) { if (this.list.length < 260) this.list.push({ t: -(o.dl || 0), l: 0.3, y: 0.3, a: 1, add: 1, rot: 0, rv: 0, m: GROUND, ...o }); }
  begin() { this.low.i = this.high.i = 0; }
  update(dt) {
    const P = this.parts; for (let i = P.length - 1; i >= 0; i--) { const p = P[i]; p.t += dt; if (p.t >= p.l) { P[i] = P[P.length - 1]; P.pop(); } }
    for (const p of P) { if (p.t < 0) continue; const f = 1 - p.d * dt; p.vx *= f; p.vy = p.vy * f - p.g * dt; p.vz *= f; p.x += p.vx * dt; p.y += p.vy * dt; p.z += p.vz * dt; if (p.y < p.fl) { p.y = p.fl; p.vy *= -0.35; p.vx *= 0.7; p.vz *= 0.7; } p.rt += p.rv * dt; const u = p.t / p.l, s = p.s * (1 + (p.e - 1) * u), a = p.a * Math.min(1, (1 - u) * 2.2) * Math.min(1, p.t * 30 + 0.3); if (p.tr) this.quad(STREAK, ALONG, p.x, p.y, p.z, s * (1 + Math.hypot(p.vx, p.vy, p.vz) * p.tr), s * 0.5, 0, p.c, a, p.add, p.vx, p.vy, p.vz + 0.001); else this.quad(p.k, BILL, p.x, p.y, p.z, s, s, p.rt, p.c, a, p.add); }
    for (const f of this.list) { f.t += dt; if (f.t < 0) continue; const u = Math.min(1, f.t / f.l), e = 1 - Math.pow(1 - u, f.ease ?? 3), a = f.a * (f.hold ? Math.min(1, (1 - u) * f.hold) : 1 - u * u) * (f.fin ? Math.min(1, u / f.fin) : 1); if (f.line) { this.line(f.k, f.x, f.y, f.z, f.X, f.Y, f.Z, f.w * (1 - u * 0.7), f.c, a, f.add); continue; } const r = f.r0 + (f.r1 - f.r0) * e, h = f.h0 != null ? f.h0 + (f.h1 - f.h0) * e : r; this.quad(f.k, f.m, f.x, f.y + (f.vy || 0) * f.t, f.z, r, h, f.rot + f.rv * f.t, f.c, a, f.add); }
    this.list = this.list.filter(f => f.t < f.l);
  }
  end() { for (const [l, g] of [[this.low, this.g2], [this.high, this.g]]) { g.instanceCount = l.i; for (const k of ['a', 'b', 'c', 'd']) { l[k].clearUpdateRanges?.(); if (l.i) { l[k].addUpdateRange?.(0, l.i * 4); l[k].needsUpdate = true; } } } }
}
