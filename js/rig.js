// 움직임: 숨쉬기, 공격, 걷기, 날기. 뼈 번호는 몸1 머리2 머리카락3 왼팔4 오른팔5 무기6 다리7,8 망토9 날개10,11 도는것12
import { root, joint, pose } from './crowd.js';
const S = Math.sin, C_ = Math.cos, cl = (x, a, b) => Math.max(a, Math.min(b, x));
export const FACE = { kong: 0, ria: 5, jumi: 10, kaun: 15, rua: 20, geon: 48, mira: 53, soon: 58, ruri: 64 };  // 얼굴 그림 자리: 기본, 깜빡, 싸움, 기쁨, 아픔
const STYLE = { kong: { arm: -0.5, back: 0.5, z: -0.07, tw: -0.35 }, ria: { arm: -1.5, back: 1.1, z: 0.09, tw: 0.35 }, jumi: { arm: -1.1, back: 0.5, z: 0.06, tw: 0.25 }, kaun: { arm: -1.7, back: 1.3, z: 0.1, tw: 0.45 }, rua: { arm: -1.4, back: 0.6, z: 0.05, tw: 0.2 }, geon: { arm: -1.7, back: 1.7, z: 0.13, tw: 0.4 }, mira: { arm: -1.2, back: 0.6, z: 0.05, tw: 0.22 }, soon: { arm: -1.6, back: 0.9, z: 0.05, tw: 0.4 }, ruri: { arm: -1.4, back: 0.8, z: 0.06, tw: 0.3 }, star: { arm: -2.2, back: 0.6, z: 0.02, tw: 0.1 } };
// v: { x,y,z, yaw, s, t(시간), kick(1→0), wind(0→1), sq(눌림), air, still }
// o.model: 내 캐릭터처럼 이름이 따로 있는 모델. 그때 k는 움직임을 빌려 올 친구
export function hero(C, k, form, v, o) {
  const r = C.put(o.model || k + form, o); if (r < 0) return; const t = v.t, st = v.still, A = STYLE[k], q = v.kick, e = q * q * (3 - 2 * q), w = v.wind || 0, br = st ? 0 : S(t * 2.9), sq = (v.sq || 0) + e * 0.1 - w * 0.05, fl = o.model ? (o.float ? 0.06 + 0.03 * S(t * 2.4) : 0) : k === 'rua' ? (form === 3 ? 0.07 + 0.035 * S(t * 2.4) : 0) : 0;
  const R = root(v.x, v.y + fl, v.z, v.lean ?? -0.42, v.yaw, v.roll || 0, v.s * (1 + sq * 0.55), v.s * (1 - sq), v.s * (1 + sq * 0.55));
  const B = joint(C, 1, R, e * 0.16 - w * 0.12 + (v.air ? 0.12 : 0), e * A.tw - w * A.tw * 0.7, st ? 0 : S(t * 1.45) * 0.022, 0, 0, e * A.z - w * A.z * 0.5, 1 - br * 0.008, 1 + br * 0.018, 1 - br * 0.008);
  const H = joint(C, 2, B, -e * 0.12 + w * 0.08 + (st ? 0 : S(t * 1.3 + 1) * 0.035), -e * A.tw * 0.5 + (st ? 0 : S(t * 0.7) * 0.07), st ? 0 : S(t * 1.45 + 0.6) * 0.045 + (v.tilt || 0), 0, br * 0.006, 0);
  joint(C, 3, H, (st ? 0 : S(t * 2.2 - 0.8) * 0.05) - e * 0.22 + (v.air ? -0.35 : 0), 0, st ? 0 : S(t * 1.45 - 0.6) * 0.06);
  joint(C, 4, B, (st ? 0 : S(t * 1.45) * 0.09) - e * 0.35 - (v.cheer || 0) * 2.4, 0, -0.03 + (v.air ? -0.7 : 0) - (v.cheer || 0) * 0.3);
  const a5 = joint(C, 5, B, (st ? 0 : S(t * 1.45 + 2) * 0.05) + e * A.arm + w * A.back - (v.cheer || 0) * 2.2, 0, (v.air ? 0.5 : 0) + e * -0.1); C.bone(6, a5);
  const lg = v.air ? 0.5 : 0; joint(C, 7, R, lg); joint(C, 8, R, -lg); joint(C, 9, B, (st ? 0.05 : 0.09 + S(t * 2.1) * 0.06) + e * 0.35 + (v.air ? 0.6 : 0));
  const fp = st ? 0 : S(t * (form === 3 && !o.model ? 13 : 9)) * 0.42; joint(C, 10, B, 0, fp, fp * 0.25); joint(C, 11, B, 0, -fp, -fp * 0.25); joint(C, 12, R, 0, t * 1.7, 0, 0, st ? 0 : S(t * 2.3) * 0.04, 0);
  // 별이 오를 때 붙는 진화 장식: 몸을 따라 움직이고, 날개는 천천히 퍼덕인다
  if (o.ev && C.put(o.ev, { ...o, line: (o.line ?? 1) * 0.75 }) >= 0) { C.pv = EVP; for (const i of [1, 2, 4, 5, 9]) C.bone(i, pose(i)); const f2 = st ? 0.12 : 0.1 + S(t * 3.1) * 0.2 + e * 0.25 + (v.cheer || 0) * 0.3; joint(C, 10, B, 0, f2, f2 * 0.3); joint(C, 11, B, 0, -f2, -f2 * 0.3); joint(C, 12, R, 0, st ? 0.4 : t * 0.9, 0, 0, st ? 0 : S(t * 1.8) * 0.03, 0); }
}
const EVP = { 10: [0.07, 0.42, -0.2], 11: [-0.07, 0.42, -0.2], 12: [0, 0, 0] };
const FOE = {
  mole: { m: 'walk', leg: 0.8, arm: 0.6, roll: 0.09, b: 0.05, f: 1.1 }, drummer: { m: 'walk', leg: 0.6, arm: 1.0, roll: 0.06, b: 0.06, f: 0.9 }, mirror: { model: 'boss11', m: 'float', b: 0.06, up: 0.05, arm: 0.2 }, boss9: { m: 'hop', a: 0.11, f: 0.55 }, boss10: { m: 'walk', leg: 0.5, arm: 0.45, roll: 0.05, b: 0.04, f: 0.75 }, boss11: { m: 'float', b: 0.06, up: 0.05, arm: 0.2 }, boss12: { m: 'float', b: 0.05, up: 0.08, arm: 0.3 },
  boss13: { m: 'walk', leg: 0.55, arm: 0.35, roll: 0.09, b: 0.06, f: 0.8 }, boss14: { m: 'walk', leg: 0.6, arm: 0.4, roll: 0.08, b: 0.05, f: 0.75, tail: 1 }, boss15: { m: 'float', b: 0.05, up: 0.06, arm: 0.2 }, boss16: { m: 'float', b: 0.06, up: 0.08, arm: 0.3 },
  boss17: { m: 'walk', leg: 0.65, arm: 0.45, roll: 0.09, b: 0.06, f: 0.8 }, boss18: { m: 'crawl', b: 0.05, roll: 0.06, f: 0.8, arm: 0.2 }, boss19: { m: 'float', b: 0.08, up: 0.14, arm: 0.2 }, boss20: { m: 'float', b: 0.07, up: 0.12, arm: 0.35 },
  boss21: { m: 'walk', leg: 0.6, arm: 0.5, roll: 0.1, b: 0.06, f: 0.9, tail: 1 }, boss22: { m: 'walk', leg: 0.4, arm: 0.35, roll: 0.05, b: 0.05, f: 0.85, tail: 1 }, boss23: { m: 'walk', leg: 0.45, arm: 0.5, roll: 0.1, b: 0.06, f: 0.7 }, boss24: { m: 'walk', leg: 0.4, arm: 0.3, roll: 0.13, b: 0.04, f: 0.8 }, boss25: { m: 'float', b: 0.07, up: 0.12, arm: 0.45 },
  boss26: { m: 'walk', leg: 0.7, arm: 0.45, roll: 0.09, b: 0.07, f: 1.0 }, boss27: { m: 'walk', leg: 0.35, arm: 0.25, roll: 0.07, b: 0.05, f: 0.7 }, boss28: { m: 'walk', leg: 0.4, arm: 0.2, roll: 0.05, b: 0.04, f: 0.8, tail: 1 }, boss29: { m: 'hop', a: 0.12, f: 0.8 }, boss30: { m: 'float', b: 0.08, up: 0.1, arm: 0.25, face: 0.6 },
  jelly: { m: 'hop', a: 0.2, f: 1 }, splitter: { m: 'hop', a: 0.15, f: 0.9 }, runner: { m: 'walk', leg: 1.1, b: 0.07, lean: 0.25, f: 1.5 }, swarm: { m: 'crawl', b: 0.045, roll: 0.1, f: 1.6 }, rock: { m: 'walk', leg: 0.7, arm: 0.7, roll: 0.13, b: 0.05, f: 0.8 }, ghost: { m: 'float', b: 0.07, up: 0.12 }, bat: { m: 'fly', b: 0.08, up: 0.1 }, shaman: { m: 'crawl', b: 0.05, roll: 0.09, f: 0.9 }, spirit: { m: 'float', b: 0.07, up: 0.12, spin: 1 },
  boss1: { m: 'hop', a: 0.13, f: 0.62 }, boss2: { m: 'walk', leg: 0.35, arm: 0.22, b: 0.025, f: 1.1, tail: 1 }, boss3: { m: 'walk', leg: 0.6, arm: 0.45, roll: 0.09, b: 0.05, f: 0.66 }, boss4: { m: 'walk', leg: 0.5, roll: 0.05, b: 0.03, f: 0.72, shell: 1 }, boss5: { m: 'walk', leg: 0.4, arm: 0.35, roll: 0.09, b: 0.07, f: 0.72, up: 0.02 }, boss6: { m: 'float', b: 0.05, up: 0.05, arm: 0.18 }, boss7: { m: 'walk', leg: 0.3, arm: 0.34, roll: 0.05, b: 0.06, f: 0.9, up: 0.02 }, boss8: { m: 'walk', leg: 0.45, arm: 0.4, roll: 0.06, b: 0.05, f: 0.7, up: 0.01 },
};
// v: { x,z,yaw,s,t,ph(걸음),hurt,cast,guard,fly }
export function foe(C, k, v, o) {
  const f = FOE[k], r = C.put(f.model || k, o); if (r < 0) return; const t = v.t, p = v.ph * (f.f || 1), hu = v.hurt || 0, ca = v.cast || 0; let y = v.y || 0, sq = hu * 0.14 - ca * 0.12, roll = 0, bx = f.lean || 0;
  if (f.m === 'hop') { const u = (p / 3.14159) % 1, h = S(u * 3.14159); y += h * f.a * v.s; const land = Math.max(0, 1 - u * 6) + Math.max(0, u * 6 - 5); sq += land * 0.17 - h * 0.08; } else if (f.m === 'walk') { y += Math.abs(S(p)) * f.b * v.s; roll = S(p) * (f.roll || 0); sq += (1 - Math.abs(S(p))) * 0.03; } else if (f.m === 'crawl') { y += Math.abs(S(p)) * f.b * v.s; roll = S(p) * f.roll; sq += C_(p * 2) * 0.05; } else { y += (f.up + S(t * 2.6 + v.id) * f.b) * v.s; bx = 0.08; }
  if (v.guard) { sq += 0.12; } if (f.m === 'fly') y += v.fly || 0; const s = v.s, R = root(v.x, y, v.z, -0.24, f.face ? S(v.yaw) * f.face : v.yaw, roll, s * (1 + sq * 0.6), s * (1 - sq), s * (1 + sq * 0.6));
  const B = joint(C, 1, R, bx + ca * -0.2, 0, 0), H = joint(C, 2, B, -bx * 0.7 + S(t * 1.8 + v.id) * 0.04 - (v.guard && f.shell ? 0 : 0), S(t * 0.9 + v.id) * 0.06, S(p) * 0.05, 0, 0, v.guard && f.shell ? -0.3 : 0); joint(C, 3, H, -0.25 - Math.abs(S(p)) * 0.35);
  const am = f.arm || 0, idle = S(t * 2 + v.id) * 0.06; joint(C, 4, B, S(p) * am + idle - ca * 1.7, 0, 0); joint(C, 5, B, -S(p) * am + idle - ca * 1.9, 0, 0); if (C.pv[6]) joint(C, 6, B, idle);
  const lg = f.leg || 0; joint(C, 7, R, -S(p) * lg, 0, 0, 0, Math.max(0, C_(p)) * lg * 0.05); joint(C, 8, R, S(p) * lg, 0, 0, 0, Math.max(0, -C_(p)) * lg * 0.05); joint(C, 9, B, (f.tail ? S(t * 2.2) * 0.1 - ca * 0.5 : 0.1 + Math.abs(S(p)) * 0.14 + S(t * 3 + v.id) * 0.05), f.tail ? S(t * 1.5) * 0.22 : S(t * 2 + v.id) * 0.08);
  const w = k === 'bat' ? S(t * 15 + v.id) * 0.75 : S(t * 4) * 0.2; joint(C, 10, B, 0, 0, w); joint(C, 11, B, 0, 0, -w); joint(C, 12, R, 0, t * 1.5, 0);
}
export function prop(C, k, x, y, z, rx, ry, rz, s, o) { if (C.put(k, o) < 0) return; const R = root(x, y, z, rx, ry, rz, s, s, s); C.bone(1, R); C.bone(0, R); }
// 탑의 진화 장식. 띠와 수정이 천천히 돈다
export function towerEvo(C, k, x, y, z, s, t, o) { if (C.put(k, o) < 0) return; const R = root(x, y, z, 0, 0, 0, s, s, s); C.bone(1, R); C.bone(0, R); C.pv = EVP; joint(C, 12, R, 0, t * 0.7, 0, 0, S(t * 1.6) * 0.05, 0); }
export const clamp = cl;
