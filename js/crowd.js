// 캐릭터 무리: 같은 모델을 한 번에 그리고, 뼈 움직임은 작은 그림(텍스처) 한 장에 담아 보냅니다.
import * as T from '../lib/three.min.js';
import { Pack } from './assets.js';
const BONES = 13, W = BONES * 3 + 3, MAX = 420, F = new Float32Array(W * MAX * 4);
const HEAD = `attribute vec4 aB; attribute float iRow; uniform highp sampler2D uB; uniform float uS; vec4 R0,R1,R2;
vec4 tx(int i){ return texelFetch(uB, ivec2(i, int(iRow+.5)), 0); }
void bones(){ int a=int(aB.x+.5)*3, b=int(aB.y+.5)*3; float w=aB.z/255.; R0=tx(a);R1=tx(a+1);R2=tx(a+2); if(w>0.){R0=mix(R0,tx(b),w);R1=mix(R1,tx(b+1),w);R2=mix(R2,tx(b+2),w);} }
vec3 skin(vec3 p){ vec4 q=vec4(p,1.); return vec3(dot(R0,q),dot(R1,q),dot(R2,q)); } vec3 skinN(vec3 n){ return normalize(vec3(dot(R0.xyz,n),dot(R1.xyz,n),dot(R2.xyz,n))); }\n`;
const COL = '#include <colorspace_fragment>';
export class Crowd {
  constructor(scene, faces, sun) {
    this.scene = scene; this.n = 0; this.parts = {}; this.tex = new T.DataTexture(F, W, MAX, T.RGBAFormat, T.FloatType); this.tex.minFilter = this.tex.magFilter = T.NearestFilter; this.tex.needsUpdate = true; this.outline = true; this.shadow = true; this.faces = faces; this.sun = sun; this.shadeC = { value: new T.Vector4(0.1, 0.05, 0.2, 0.34) }; this.group = new T.Group(); scene.add(this.group);
  }
  mats(s, fs) { // 모델마다 크기(uS)만 다른 재질 네 벌
    const uB = { value: this.tex }, uS = { value: s }, toy = new T.MeshStandardMaterial({ vertexColors: true, roughness: 1, metalness: 1 });
    toy.onBeforeCompile = q => { q.uniforms.uB = uB; q.uniforms.uS = uS;
      q.vertexShader = HEAD + 'attribute vec4 aM; varying vec4 vM; varying vec4 vT; varying vec4 vR; varying float vG;\n' + q.vertexShader.replace('#include <uv_vertex>', 'bones(); vM=aM; vT=tx(39); vR=tx(41); vG=tx(40).z;').replace('#include <beginnormal_vertex>', 'vec3 objectNormal=skinN(normal);').replace('#include <begin_vertex>', 'vec3 transformed=skin(position*uS);').replace('#include <color_vertex>', '#if defined(USE_COLOR_ALPHA)\nvColor=vec4(pow(color.rgb,vec3(2.2)),1.); if(color.r>.98&&color.g<.02&&color.b>.98) vColor.rgb=tx(39).rgb;\n#else\nvColor=pow(color.rgb,vec3(2.2)); if(color.r>.98&&color.g<.02&&color.b>.98) vColor=tx(39).rgb;\n#endif');
      q.fragmentShader = 'varying vec4 vM; varying vec4 vT; varying vec4 vR; varying float vG;\n' + q.fragmentShader.replace('#include <roughnessmap_fragment>', 'float roughnessFactor=vM.y;').replace('#include <metalnessmap_fragment>', 'float metalnessFactor=vM.z;').replace('#include <emissivemap_fragment>', 'totalEmissiveRadiance+=diffuseColor.rgb*(vM.x*2.*1.15+vG);')
        .replace('#include <opaque_fragment>', 'float rm=pow(1.-clamp(dot(normalize(vViewPosition),normal),0.,1.),2.6); outgoingLight+=vR.rgb*rm*(.55+.45*normal.y)*vR.a; outgoingLight=mix(outgoingLight,vT.rgb,vT.a);\n#include <opaque_fragment>'); };
    const line = new T.ShaderMaterial({ side: T.BackSide, uniforms: { uB, uS }, vertexShader: HEAD + 'attribute vec4 aM; attribute vec4 color; varying vec3 c; void main(){ bones(); vec4 p=tx(40); vec3 q=skin(position*uS)+skinN(normal)*.0165*aM.w*p.x; c=pow(color.rgb,vec3(2.2)); if(color.r>.98&&color.g<.02&&color.b>.98) c=tx(39).rgb; float l=dot(c,vec3(.3,.6,.1)); c=mix(vec3(l),c,1.3)*vec3(.26,.16,.24)+vec3(.012,.003,.018); vec4 t=tx(39); c=mix(c,t.rgb*.5,t.a); gl_Position=projectionMatrix*viewMatrix*vec4(q,1.); }', fragmentShader: `varying vec3 c; void main(){ gl_FragColor=vec4(max(c,0.),1.);\n${COL}\n}` });
    const shade = new T.ShaderMaterial({ transparent: true, depthWrite: false, stencilWrite: true, stencilRef: 1, stencilFunc: T.NotEqualStencilFunc, stencilZPass: T.ReplaceStencilOp, uniforms: { uB, uS, d: { value: this.sun }, c: this.shadeC }, vertexShader: HEAD + 'uniform vec3 d; void main(){ bones(); vec3 q=skin(position*uS); float g=tx(40).w; q-=d*max(0.,(q.y-g)/d.y); q.y=g+.012; gl_Position=projectionMatrix*viewMatrix*vec4(q,1.); }', fragmentShader: 'uniform vec4 c; void main(){ gl_FragColor=c; }' });
    const face = fs && new T.ShaderMaterial({ transparent: true, depthWrite: false, uniforms: { uB, uS: { value: fs }, f: { value: this.faces } }, vertexShader: `attribute float iRow; uniform highp sampler2D uB; uniform float uS; varying vec2 u; varying vec4 t; vec4 tx(int i){ return texelFetch(uB, ivec2(i, int(iRow+.5)), 0); } uniform float hb; void main(){ int b=int(hb+.5)*3; vec4 q=vec4(position*uS,1.); vec3 p=vec3(dot(tx(b),q),dot(tx(b+1),q),dot(tx(b+2),q)); t=tx(39); float i=floor(tx(40).y+.5); u=vec2((mod(i,8.)+uv.x)/8., 1.-(floor(i/8.)+1.-uv.y)/9.); gl_Position=projectionMatrix*viewMatrix*vec4(p,1.); gl_Position.z-=.0006*gl_Position.w; }`, fragmentShader: `uniform sampler2D f; varying vec2 u; varying vec4 t; void main(){ vec4 c=texture2D(f,u); if(c.a<.02) discard; c.rgb=pow(c.rgb,vec3(2.2)); c.rgb=mix(c.rgb,t.rgb,t.a*.7); gl_FragColor=c;\n${COL}\n}` });
    return { toy, line, shade, face };
  }
  part(k) {
    let p = this.parts[k]; if (p) return p; const m = Pack.models[k]; if (!m) return null; const M = this.mats(m.s, m.f?.scale_), rows = new T.InstancedBufferAttribute(new Float32Array(MAX), 1); rows.setUsage(T.DynamicDrawUsage); m.g.setAttribute('iRow', rows); p = { m, rows, n: 0, L: [] };
    const add = (g, mt, o) => { const q = new T.Mesh(g, mt); q.frustumCulled = false; q.renderOrder = o; this.group.add(q); p.L.push(q); return q; };
    p.shade = add(m.g, M.shade, 1); p.toy = add(m.g, M.toy, 2); p.line = add(m.g, M.line, 3); if (m.f) { m.f.setAttribute('iRow', rows); M.face.uniforms.hb = { value: m.hb ?? (k[0] === 'b' && k !== 'boss3' && k !== 'boss4' && k !== 'boss5' && k !== 'boss6' || ['jelly', 'rock', 'ghost', 'splitter', 'spirit'].includes(k) ? 1 : 2) }; p.face = add(m.f, M.face, 4); } return this.parts[k] = p;
  }
  // 다시 꾸민 모델은 옛 것을 치운다
  drop(k) { const p = this.parts[k]; if (!p) return; for (const m of p.L) { this.group.remove(m); m.material.dispose(); } p.m.g.dispose(); p.m.f?.dispose(); delete this.parts[k]; }
  begin() { this.n = 0; for (const k in this.parts) this.parts[k].n = 0; }
  // 한 명을 놓는다. 돌려주는 자리에 뼈를 채우면 된다
  put(k, o) { const p = this.part(k); if (!p || this.n >= MAX) return -1; const r = this.n++; p.rows.array[p.n++] = r; const b = r * W * 4, t = b + 39 * 4, q = o.tint, z = o.rim || RIM; F[t] = q ? q[0] : 0; F[t + 1] = q ? q[1] : 0; F[t + 2] = q ? q[2] : 0; F[t + 3] = o.mix || 0; F[t + 4] = o.line ?? 1; F[t + 5] = o.face ?? p.m.face; F[t + 6] = o.glow || 0; F[t + 7] = o.ground ?? 0; F[t + 8] = z[0]; F[t + 9] = z[1]; F[t + 10] = z[2]; F[t + 11] = z[3]; this.base = b; this.pv = p.m.p; return r; }
  bone(i, M) { F.set(M, this.base + i * 12); }
  end() { this.tex.needsUpdate = true; for (const k in this.parts) { const p = this.parts[k], v = p.n > 0; p.m.g.instanceCount = p.n; if (p.m.f) p.m.f.instanceCount = p.n; if (v) { p.rows.clearUpdateRanges?.(); p.rows.addUpdateRange?.(0, p.n); p.rows.needsUpdate = true; } p.toy.visible = v; p.line.visible = v && this.outline; p.shade.visible = v && this.shadow; if (p.face) p.face.visible = v; } }
}
export const RIM = [1, 0.95, 0.85, 0.5];
// ── 뼈 계산 (3x4 행렬) ──
const mul = (o, a, b) => { for (let r = 0; r < 3; r++) { const i = r * 4, x = a[i], y = a[i + 1], z = a[i + 2]; o[i] = x * b[0] + y * b[4] + z * b[8]; o[i + 1] = x * b[1] + y * b[5] + z * b[9]; o[i + 2] = x * b[2] + y * b[6] + z * b[10]; o[i + 3] = x * b[3] + y * b[7] + z * b[11] + a[i + 3]; } return o; };
const rotM = (o, x, y, z) => { const a = Math.cos(x), b = Math.sin(x), c = Math.cos(y), d = Math.sin(y), e = Math.cos(z), f = Math.sin(z); o[0] = c * e; o[1] = -c * f; o[2] = d; o[4] = a * f + b * e * d; o[5] = a * e - b * f * d; o[6] = -b * c; o[8] = b * f - a * e * d; o[9] = b * e + a * f * d; o[10] = a * c; return o; };
const tmp = new Float32Array(12), rr = new Float32Array(12), pool = Array.from({ length: BONES + 1 }, () => new Float32Array(12));
export function root(x, y, z, lean, yaw, roll, sx, sy, sz) { const o = pool[13]; rotM(rr, lean, 0, 0); rotM(tmp, 0, yaw, roll); rr[3] = rr[7] = rr[11] = tmp[3] = tmp[7] = tmp[11] = 0; mul(o, rr, tmp); for (const i of [0, 4, 8]) { o[i] *= sx; o[i + 1] *= sy; o[i + 2] *= sz; } o[3] = x; o[7] = y; o[11] = z; return o; }
export function joint(C, i, par, rx = 0, ry = 0, rz = 0, tx = 0, ty = 0, tz = 0, sx = 1, sy = sx, sz = sx) {
  const p = C.pv[i], q = p || ZERO, o = pool[i]; rotM(rr, rx, ry, rz); for (const k of [0, 4, 8]) { rr[k] *= sx; rr[k + 1] *= sy; rr[k + 2] *= sz; } for (let r = 0; r < 3; r++) rr[r * 4 + 3] = q[r] + (r === 0 ? tx : r === 1 ? ty : tz) - (rr[r * 4] * q[0] + rr[r * 4 + 1] * q[1] + rr[r * 4 + 2] * q[2]); mul(o, par, rr); if (p) C.bone(i, o); return o;
}
const ZERO = [0, 0, 0];
export const pose = i => pool[i]; // 방금 셈한 뼈
