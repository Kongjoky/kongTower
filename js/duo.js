// 둘이 한 판을 하는 방법. 연결은 net.js, 규칙은 sim.js가 맡고 여기서는 두 폰의 시간을 맞춥니다.
import { Sim } from './sim.js'; import { HERO_KEYS, ALL_KEYS, RELICS, EPISODES, SENDS, EMOTES, RULES, TRAIN, cleanTeam, cleanHt, DIFFS, weatherAt } from './data.js'; import { cleanLook, power } from './look.js'; import { cleanGear, cleanTowers, TRAITS } from './shop.js';
export const STEP = 1 / 60; const TURN = 0.2, RING = 64, AHEAD = 15, SIGN = 25;
const val = o => Object.values(o || {}).filter(Boolean), int = (v, a, b) => { v = Math.floor(+v); return v >= a && v <= b ? v : null; };
// 친구가 보낸 캐릭터. 모르는 값이면 기본 모습으로
export const lookOf = m => cleanLook(m?.me?.l), gearOf = m => (m?.me?.sg === 0 ? null : cleanGear(m?.me?.g));
// 친구가 직접 만들어 데려온 친구들: { 자리: { l 모습, t 성격 } }
export const madeOf = m => Object.fromEntries(ALL_KEYS.filter(k => m?.mk?.[k]).map(k => [k, { l: cleanLook(m.mk[k].l), t: int(m.mk[k].t, 0, TRAITS.length - 1) || 0 }]));
const meOf = (m, lv) => { return { ...power(lookOf(m)), ...(lv === 0 ? { sp2: null, ul: 0, rc: -1 } : { g: cleanGear(m?.me?.g) }), lv: lv ?? (int(m?.me?.v, 1, 999) || 1), tr: TRAIN.map((t, i) => (lv === 0 ? 0 : int(m?.me?.tr?.[i], 0, t.max) || 0)) }; }; // 겨루기(lv 0)에서는 훈련, 레벨, 두 번째 특기를 빼고 필살기도 같게 한다
const wrap = m => ({ me: meOf(m), tws: cleanTowers(m?.tws), tm: cleanTeam(m?.tm), tt: Object.fromEntries(Object.entries(madeOf(m)).map(([k, q]) => [k, q.t])), meta: Object.fromEntries(ALL_KEYS.filter(k => HERO_KEYS.includes(k) || m?.lv?.[k] != null).map(k => [k, int(m?.lv?.[k], 0, RULES.metaMax) || 0]).concat([['ht', cleanHt(m?.lv?.ht)]])), relics: Object.fromEntries(Object.entries(m?.rl || {}).filter(([k, v]) => int(k, 0, RELICS.length - 1) != null && int(v, 1, 3)).slice(0, 3)) });
// 날씨는 판이 시작하는 서버 시각으로 정해서 두 폰이 늘 같다
export const makeSim = (r, me = 0) => new Sim({ stage: int(r.e, 0, EPISODES.length - 1) || 0, diff: r.m !== 'vs' && DIFFS[r.d] ? r.d : 'easy', seed: int(r.seed, 1, 2e9) || 1, mode: r.m === 'vs' ? 'vs' : 'coop', wx: weatherAt(int(r.t0, 1, 9e15) || 0), players: r.m === 'vs' ? [{ me: meOf(me ? r.gm : r.hm, 0) }] : [wrap(r.hm), wrap(r.gm)] });

// 협동: 방장이 0.2초마다 '이번 차례에 할 일'을 정해 보내고, 두 폰이 똑같은 차례를 똑같이 돌린다
const CMD = { // 받은 말이 바른지 보고 규칙에 넘긴다
  summon: s => s.summon(), lucky: s => s.lucky(), autoMerge: s => s.autoMerge(), call: s => s.call(), trial: s => s.trial(), gift: s => s.gift(),
  special: s => s.special(), setAim: (s, a) => s.setAim(+a?.[0], int(a?.[1], 0, 3) ?? 0), pick: (s, a) => ALL_KEYS.includes(a) && s.pick(a), trainUp: (s, a) => ALL_KEYS.includes(a) && s.trainUp(a), sell: (s, a) => s.sell(+a), drop: (s, a) => s.drop(+a?.[0], String(a?.[1])), skill: (s, a) => Number.isFinite(a?.[0]) && Number.isFinite(a?.[1]) && s.skill(a[0], a[1]),
  upTower: (s, a) => s.upTower(int(a, 0, 4) ?? 0), moveTower: (s, a) => s.moveTower(int(a?.[0], 0, 4) ?? 0, String(a?.[1])),
  card: (s, a) => s.chooseCard(String(a)), spec: (s, a) => s.cur.specAsk.includes(+a?.[1]) && s.chooseSpec(a[0] ? 1 : 0, +a[1]),
};
export class Coop {
  constructor(link, room, me, fresh = true) { Object.assign(this, { link, me, kind: 'coop', rd: room.rd, sim: fresh ? makeSim(room) : null, T: 0, made: 0, pend: new Map(), out: [], speed: 1, paused: null, ack: 0, signs: {}, acc: 0, clock: 0, cur: null, step: 0, qn: 0, qs: 0, rq: 0, dumpFor: 0, wait: 0, left: null, ackT: 0, fixes: 0 }); if (!fresh) { this.qn = Math.max(0, ...val(room.q).map(q => q.n)); this.qs = this.qn; this.ask(room); } this.see(room); }
  get host() { return this.me === 0; }
  ask(room) { this.rq = Math.max(this.rq, room?.rq?.n || 0, room?.s?.n || 0, Date.now()) + 1; this.asking = 1; this.askT = 0; this.link.write({ rq: { n: this.rq, w: this.me } }); }
  cmd(f, a) { const c = a === undefined ? { f } : { f, a }; if (this.solo) return this.apply(this.me, c); if (this.host) this.out.push([0, c]); else { this.qn++; this.link.write({ ['q/k' + this.qn % RING]: { n: this.qn, c } }); } }
  // 방의 최신 모습을 볼 때마다 새로 온 것만 챙긴다
  see(r) {
    if (!r || this.solo || r.rd !== this.rd) return; const other = r.solo && r.solo !== this.link.uid; if (other) this.lost = true; if (r.lf && r.lf !== this.link.uid) this.left = 'left';
    if (this.host) { if (r.a > this.ack) this.ack = r.a; for (const q of val(r.q).filter(q => q.n > this.qs).sort((a, b) => a.n - b.n)) { this.qs = q.n; if (q.c?.f) this.out.push([1, q.c]); } }
    else if (!this.asking) for (const t of val(r.t)) if (t.n > this.T && !this.pend.has(t.n) && !(this.cur?.n === t.n)) this.pend.set(t.n, t);
    if (r.rq && r.rq.w !== this.me && r.rq.n > this.dumpFor && this.sim) { this.dumpFor = r.rq.n; this.needDump = r.rq.n; }
    if (this.asking && r.s?.n === this.rq) { this.asking = 0; const s = r.s; try { this.sim = Sim.restore(s.d); } catch (e) { console.warn(e); return this.ask(r); } this.T = s.T; this.speed = s.sp || 1; this.paused = s.pz ?? null; this.cur = null; this.acc = 0; this.signs = {}; for (const n of this.pend.keys()) if (n <= this.T) this.pend.delete(n); if (this.host) { this.made = this.ack = this.T; this.pend.clear(); } this.fixes++; this.swap = true; this.link.write({ s: null, rq: null }); this.see({ ...r, s: null, rq: null }); }
  }
  apply(who, c) {
    if (c.f === 'pause') { if (this.paused == null) this.paused = who; return; } if (c.f === 'play') { this.paused = null; return; } if (c.f === 'speed') { this.speed = this.speed % 3 + 1; return; }
    const s = this.sim; if (!CMD[c.f] || s.over) return; s.cur = s.P[who]; const v = CMD[c.f](s, c.a); s.cur = s.P[this.solo ? this.me : 0]; return v;
  }
  produce(dt) {
    this.clock += dt; const gap = this.paused != null && !this.out.length ? 1 : TURN; if (this.clock < gap) return; if (this.made - this.ack > AHEAD || !this.link.online || this.asking) { this.clock = gap; return; } this.clock = Math.min(TURN, this.clock - gap);
    const n = ++this.made, t = { n, k: this.paused != null ? 0 : 12 * this.speed }; if (this.out.length) t.c = this.out.splice(0, 24); if (this.sg) { t.g = this.sg; this.sg = null; } this.pend.set(n, t); this.link.write({ ['t/k' + n % RING]: t });
  }
  frame(dt) {
    if (this.solo) { const s = this.sim; if (this.paused != null) return; this.acc = Math.min(0.25, this.acc + dt * this.speed); while (this.acc >= STEP && !s.over) { s.step(STEP); this.acc -= STEP; } return; }
    if (this.asking) { if ((this.askT += dt) > 5) { this.askT = 0; this.ask(this.link.room); } this.wait += dt; return; }
    if (this.host) this.produce(dt); else if ((this.ackT += dt) > 1) { this.ackT = 0; this.link.write({ a: this.T }); }
    const back = this.pend.size; this.acc += dt * (back > 20 ? 8 : back > 6 ? 2.5 : back > 2 ? 1.25 : 1); let ran = false;
    for (let g = 0; g < 4000; g++) {
      if (!this.cur) { if (this.needDump && !this.pend.size) { this.link.write({ s: { n: this.needDump, T: this.T, sp: this.speed, pz: this.paused, d: this.sim.dump() } }); this.needDump = 0; } const t = this.pend.get(this.T + 1); if (!t) { this.acc = Math.min(this.acc, TURN / 2); break; } this.pend.delete(t.n); this.cur = t; this.step = 0; for (const [w, c] of t.c || []) this.apply(w ? 1 : 0, c || {}); }
      const t = this.cur; ran = true; if (this.step < t.k) { const per = TURN / t.k; if (this.acc < per) break; this.acc -= per; if (!this.sim.over) this.sim.step(STEP); this.step++; continue; }
      this.T = t.n; this.cur = null; if (this.T % SIGN === 0) { const s = this.sim.sign(); if (this.host) this.sg = [this.T, s]; else { this.signs = { [this.T]: s, [this.T - SIGN]: this.signs[this.T - SIGN] }; } }
      if (t.g && !this.host && this.signs[t.g[0]] != null && this.signs[t.g[0]] !== t.g[1]) { this.ask(this.link.room); break; } // 두 화면이 어긋나면 방장의 판을 통째로 다시 받는다
    }
    this.wait = (this.host ? this.made - this.ack > AHEAD || !this.link.online : !ran) ? this.wait + dt : 0;
  }
  goSolo() { if (this.solo) return; this.solo = true; this.wait = 0; this.asking = 0; this.acc = 0; if (this.sim) { this.sim.takeover(this.me); this.paused = null; } }
}

// 겨루기: 각자 자기 판을 돌린다. 시작 시각이 같아서 어느 쪽도 멈추거나 빨리 할 수 없다
export const GONE = 25;
export class Versus {
  constructor(link, room, me, saved) { Object.assign(this, { link, me, kind: 'vs', rd: room.rd, t0: room.t0, sim: makeSim(room, me), n: 0, xs: 0, xn: 0, beat: 0, other: null, still: 0, quiet: 0, end: null, left: null }); if (saved?.rd === room.rd && saved.c === link.code) { this.sim = Sim.restore(saved.d); this.n = saved.n; this.xs = saved.xs; this.xn = saved.xn; this.swap = true; } this.see(room); }
  key(i) { return i ? 'g' : 'h'; }
  see(r) {
    if (!r || r.rd !== this.rd || this.end) return; const o = 1 - this.me, b = r['b' + this.key(o)]; if (b && b.n !== this.other?.n) { this.other = b; this.still = 0; } if (r.lf && r.lf !== this.link.uid) this.left = 'left';
    for (const x of val(r['x' + this.key(o)]).filter(x => x.n > this.xs).sort((a, b) => a.n - b.n)) { this.xs = x.n; if (SENDS[x.k]) this.sim.recv(x.k); }
    if (r.end) this.finish(r.end.w === this.link.uid ? 'win' : 'lose', r.end.y);
  }
  finish(res, why) { if (this.end) return; this.end = { res, why }; if (!this.sim.over) this.sim.over = { win: res === 'win', stars: 0, wave: this.sim.wave }; }
  cmd(f, a) { const s = this.sim; if (this.end || s.over) return; if (f === 'send') { const k = int(a, 0, 3); if (!s.send(k)) return; this.xn++; this.link.write({ [`x${this.key(this.me)}/k${this.xn % RING}`]: { n: this.xn, k } }); this.pulse(); return true; } return CMD[f]?.(s, a); }
  // 상대에게 보이는 내 판의 요약
  pulse() { const s = this.sim; this.beat = 0; this.link.write({ ['b' + this.key(this.me)]: { n: this.n, l: s.lives, w: s.wave, k: s.kills, e: s.enemies.length, p: s.heroes.map(h => h.kind + h.tier + '@' + h.cell).join('|'), ...(this.dead ? { o: this.dead } : {}) } }); }
  save() { return { rd: this.rd, c: this.link.code, n: this.n, xs: this.xs, xn: this.xn, d: this.sim.dump() }; }
  get lead() { return (this.t0 - this.link.now()) / 1000; } // 시작까지 남은 초
  frame(dt) {
    const s = this.sim; if (this.end) return; if (this.lead > 0) return; const goal = Math.floor(-this.lead / STEP); let k = Math.min(goal - this.n, Math.max(4, Math.ceil(dt / STEP) * 8), 60);
    while (k-- > 0 && !s.over) { s.step(STEP); this.n++; } if (s.over && !this.dead) { this.dead = this.n; this.pulse(); }
    if ((this.beat += dt) > 1) this.pulse(); const o = this.other; this.still += dt; if (this.left) return this.finish('win', 'left');
    if (this.dead) { this.quiet += dt; if (o?.o) this.finish(o.o > this.dead ? 'lose' : o.o < this.dead ? 'win' : 'draw', 'end'); else if ((o && o.n >= this.dead) || this.quiet > 6) this.finish('lose', 'end'); return; }
    if (o?.o && this.n >= o.o) { this.pulse(); return this.finish('win', 'end'); } if (this.still > GONE && this.link.fresh) { this.link.write({ end: { w: this.link.uid, y: 'gone' } }); this.finish('win', 'gone'); }
  }
}
export const emote = i => EMOTES[int(i, 0, EMOTES.length - 1) ?? 0];
