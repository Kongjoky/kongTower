// 게임 규칙만 들어 있는 순수 로직. 화면이 없어도 돌아가므로 자동 플레이로 난이도를 잴 수 있습니다.
import { _t } from './i18n.js';
import { COLS, ROWS, HERO_KEYS, HARD_KEYS, ALL_KEYS, HEROES, ABILS, ULTS, metaUp, ME_GROW, ME_BONUS, ME_LV, ME_LVMAX, DAILY, TIER_MULT, TIER_RANGE, MAX_TIER, DUOS, TRAIN, HT, duoKey, ENEMIES, EPISODES, ENDLESS, RULES as R, DIFFS, CARDS, REACTS, RELICS, VERSUS, SENDS, mapNo, BOSSRUSH, WEATHER, cleanTeam, teamSize } from './data.js'; import { gearSum, RACES, TOWERS, TRAITS, TOWER_MAX, TOWER_POW, TOWER_SIDE, TOWER_UP, cleanTowers } from './shop.js';

export function rng(seed) { let a = seed >>> 0; const f = () => { a = (a + 0x6D2B79F5) | 0; let t = Math.imul(a ^ (a >>> 15), 1 | a); t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t; return ((t ^ (t >>> 14)) >>> 0) / 4294967296; }; f.state = () => a; f.set = s => { a = s | 0; }; return f; }

// 꺾이는 점을 둥글게 이어 거리로 위치를 찾는 길
export class Path {
  constructor(corners, fly) {
    const pts = [], n = corners.length, r = 0.42;
    if (fly) pts.push([...corners[0]], [...corners[n - 1]]);
    else corners.forEach((c, i) => {
      if (i === 0 || i === n - 1) return pts.push([...c]);
      const a = corners[i - 1], b = corners[i + 1], u = [Math.sign(a[0] - c[0]), Math.sign(a[1] - c[1])], v = [Math.sign(b[0] - c[0]), Math.sign(b[1] - c[1])];
      const p0 = [c[0] + u[0] * r, c[1] + u[1] * r], p1 = [c[0] + v[0] * r, c[1] + v[1] * r];
      for (let k = 0; k <= 6; k++) { const t = k / 6, s = 1 - t; pts.push([s * s * p0[0] + 2 * s * t * c[0] + t * t * p1[0], s * s * p0[1] + 2 * s * t * c[1] + t * t * p1[1]]); }
    });
    this.pts = pts; this.acc = [0];
    for (let i = 1; i < pts.length; i++) this.acc.push(this.acc[i - 1] + Math.hypot(pts[i][0] - pts[i - 1][0], pts[i][1] - pts[i - 1][1]));
    this.len = this.acc[this.acc.length - 1];
  }
  at(d, o) {
    const { pts, acc } = this; let i = o.seg || 1;
    if (acc[i - 1] > d) i = 1;
    while (i < pts.length - 1 && acc[i] < d) i++;
    o.seg = i; const t = (d - acc[i - 1]) / (acc[i] - acc[i - 1] || 1), a = pts[i - 1], b = pts[i];
    o.x = a[0] + (b[0] - a[0]) * t; o.z = a[1] + (b[1] - a[1]) * t; o.dx = b[0] - a[0]; o.dz = b[1] - a[1];
  }
}
export function pathCells(stage) {
  const s = new Set();
  for (const p of stage.paths) for (let i = 1; i < p.length; i++) {
    let [x, z] = p[i - 1]; const [X, Z] = p[i], dx = Math.sign(X - x), dz = Math.sign(Z - z);
    for (;;) { s.add(x + ',' + z); if (x === X && z === Z) break; x += dx; z += dz; }
  }
  return s;
}

// 길마다 장치가 놓인 구간을 거리로 바꿔 둔다: { k 종류, a 시작, b 끝, to 나오는 곳 }
export function zones(stage, paths) {
  return paths.map(P => { const out = [], o = {}; for (const [k, x, z, X, Z] of stage.tiles || []) {
    if (k === 'p') { let a = -1, b = -1, da = 0.36, db = 0.36; for (let d = 0; d <= P.len; d += 0.05) { P.at(d, o); const p = Math.hypot(o.x - x, o.z - z), q = Math.hypot(o.x - X, o.z - Z); if (p < da) { da = p; a = d; } if (q < db) { db = q; b = d; } } if (a >= 0 && b > a) out.push({ k, a, b: a + 0.5, to: b }); continue; }
    let s = -1; for (let d = 0; d <= P.len; d += 0.05) { P.at(d, o); const on = Math.round(o.x) === x && Math.round(o.z) === z; if (on && s < 0) s = d; if (!on && s >= 0) { out.push({ k, a: s, b: d }); s = -1; } } if (s >= 0) out.push({ k, a: s, b: P.len }); }
    return out.map((q, i) => ({ ...q, i })); });
}
// K: 약점과 내성을 고를 다섯 친구 (방장의 팀)
export function waveInfo(stage, w, K = HERO_KEYS) {
  const T = stage.types, r = rng(w * 7919 + (stage.id ?? 77) * 613 + T.length * 1009), g = [], last = !stage.endless && w >= stage.waves, mod = stage.mod;
  const n = 9 + Math.min(16, Math.floor(w * 0.55));
  const has = t => T.includes(t) ? t : 'jelly';
  const late = T.filter(t => !['jelly', 'runner', 'swarm'].includes(t));
  const special = late[Math.floor(r() * late.length)];
  const m = (w - 1) % 5;
  let title;
  if (stage.rush) { const b = i => 'boss' + (1 + (w - 1 + i) % 30); g.push({ t: b(0), n: 1, gap: 1 }); if (w > 7) g.push({ t: b(7), n: 1, mini: true, gap: 1, delay: 5 }); if (w > 14) g.push({ t: b(13), n: 1, mini: w < 25, gap: 1, delay: 5 }); title = _t('두목'); }
  else if (stage.endless ? w % 10 === 0 : stage.boss && w % 10 === 0) { g.push({ t: 'jelly', n: 6 + (w >> 2), gap: 0.7 }, { t: stage.endless ? 'boss' + (1 + ((w / 10 - 1) % 30)) : stage.boss, n: 1, gap: 1, delay: 1 }, { t: 'swarm', n: 10, gap: 0.4, delay: 2 }); title = _t('두목'); }
  // 네 번째 편의 마지막에는 앞 장 두목이 작아져서 다시 온다
  else if (last && stage.no === 3 && stage.ch > 0) { g.push({ t: 'jelly', n, gap: 0.6 }, { t: stage.back, n: 1, mini: true, gap: 1, delay: 1 }, { t: special, n: 4, gap: 1, delay: 1 }); title = _t('두목'); }
  else if (last) { g.push({ t: special, n: 1, elite: true, gap: 1 }, { t: 'jelly', n, gap: 0.55, delay: 0.5 }, { t: has('rock'), n: 1, elite: true, gap: 1, delay: 1 }, { t: 'runner', n: 6, gap: 0.45, delay: 0.5 }); title = _t('마지막'); }
  else if (w % 5 === 0) { const t = w > 5 ? special : 'jelly'; g.push({ t, n: 1, elite: true, gap: 1 }, { t: 'jelly', n: n - 2, gap: 0.65, delay: 1 }); title = _t('대장'); }
  else if (m === 0) g.push({ t: 'jelly', n, gap: 0.75 }), w > 5 && g.push({ t: special, n: 2 + (w >> 3), gap: 1.0, delay: 0.5 });
  else if (m === 1) g.push({ t: w < 3 ? 'jelly' : 'runner', n: n - 1, gap: 0.62 });
  else if (m === 2) g.push({ t: 'swarm', n: Math.round(n * 2), gap: 0.3 });
  else { g.push({ t: w < 5 ? has('rock') : special, n: Math.round(n * 0.55), gap: 1.0 }, { t: 'runner', n: Math.round(n * 0.4), gap: 0.5, delay: 0.5 }); }
  if (mod === 'swarm' && m !== 2) g.push({ t: 'swarm', n: 5 + (w >> 1), gap: 0.3, delay: 0.6 });
  if (mod === 'sky') g.push({ t: 'bat', n: 2 + (w >> 2), gap: 0.9, delay: 0.4 });
  if (mod === 'elite' && w % 3 === 0 && !title) { g.push({ t: special, n: 1, elite: true, gap: 1, delay: 1 }); title = _t('대장'); }
  const e = Math.floor(r() * 5), f = (e + 1 + Math.floor(r() * 4)) % 5;
  return { w, groups: g, title, weak: w >= 3 ? K[e] : null, resist: w >= 6 ? K[f] : null };
}
export const waveHp = (stage, w, diff = 'easy') => R.baseHp * Math.pow(stage.gr || R.growth, Math.min(w, 20) - 1) * Math.pow(1.17, Math.max(0, w - 20)) * stage.hp * ((diff === 'hard' ? stage.hm : diff === 'normal' ? stage.nm : 0) || DIFFS[diff].hp);

// 사람마다 따로 갖는 값. 혼자 할 때는 P[0] 하나뿐이고, 늘 '지금 사람'(cur)의 값을 읽고 쓴다
const OWN = ['gold', 'goldF', 'shards', 'train', 'cards', 'summons', 'trials', 'trialCd', 'charge', 'offer', 'offT', 'specAsk', 'cardFor', 'callNext', 'meta', 'relics', 'sends', 'sendCd', 'me', 'ultCd', 'tt', 'tm'];
// 건, 미라, 순의 레벨이 오지 않으면 다섯 친구의 레벨 평균으로 본다. 따로 키운 레벨은 save.js의 allLv가 넘긴다
const hardMeta = m => { const v = Math.floor(HERO_KEYS.reduce((s, k) => s + (m?.[k] || 0), 0) / HERO_KEYS.length); return Object.fromEntries(HARD_KEYS.map(k => [k, v])); };
const GS = new WeakMap(), HS = new WeakMap(); // 장비 힘의 합은 한 번만 셈한다
export class Sim {
  // mode: solo(혼자), coop(둘이 한 판을 함께), vs(각자 판에서 겨루기)
  constructor({ stage = 0, endless = false, diff = 'easy', meta = {}, relics = {}, seed = 1, mode = 'solo', players, me = null, daily = null, kit = {}, rush = false, wx = 0 } = {}) {
    this.mode = mode; this.live = mode !== 'solo'; this.P = (players || [{ meta, relics, me, tt: kit.tt, tm: kit.tm }]).map((q, i) => ({ i, tt: { ...q.tt }, tm: cleanTeam(q.tm), me: q.me ? { ...q.me } : null, gold: 0, goldF: 0, offer: null, offT: 0, specAsk: [], callNext: false, cardFor: 0, sends: 0, sendCd: 0, ultCd: 15, meta: { ...hardMeta(q.meta), ...q.meta }, relics: { ...q.relics } })); this.cur = this.P[0];
    if (mode === 'vs') endless = true; this.stageIndex = stage; this.endless = endless; this.rush = !!rush && endless && mode !== 'vs'; this.wx = WEATHER[wx] ? wx : 0; this.wk = mode === 'vs' ? HERO_KEYS : this.P[0].tm.slice(0, 5); this.diff = diff; this.seed = seed;
    this.stage = mode === 'vs' ? { ...ENDLESS, ...VERSUS, name: _t('겨루기'), world: EPISODES[stage].world, theme: EPISODES[stage].theme, no: EPISODES[stage].no, paths: EPISODES[stage].paths, blocked: EPISODES[stage].blocked, cols: EPISODES[stage].cols, rows: EPISODES[stage].rows, tiles: EPISODES[stage].tiles, pads: EPISODES[stage].pads } : endless ? (this.rush ? BOSSRUSH : ENDLESS) : daily ? { ...EPISODES[stage], mod: daily, hp: EPISODES[stage].hp * DAILY.hp } : EPISODES[stage]; this.daily = daily; const mod = this.mod = this.stage.mod; this.waves = endless ? 0 : this.stage.waves; this.waveMax = mode === 'vs' ? VERSUS.every : mod === 'rush' ? 18 : this.rush ? 40 : R.waveMax;
    this.r = rng(seed); this.tws = [];
    this.paths = this.stage.paths.map(p => new Path(p)); this.air = this.stage.paths.map(p => new Path(p, true));
    const pc = this.pathSet = pathCells(this.stage);
    const bl = new Set(this.stage.blocked.map(b => b.join())); this.cells = []; this.cols = this.stage.cols || COLS; this.rows = this.stage.rows || ROWS; this.zones = zones(this.stage, this.paths); this.pads = Object.fromEntries((this.stage.pads || []).map(([k, x, z]) => [x + ',' + z, k]));
    for (let z = 0; z < this.rows; z++) for (let x = 0; x < this.cols; x++) if (!pc.has(x + ',' + z) && !bl.has(x + ',' + z)) this.cells.push(x + ',' + z);
    this.cellSet = new Set(this.cells);
    this.each(() => { this.gold = (this.rush ? 200 : mod === 'save' ? 80 : R.startGold) + this.rel(0) + 4 * this.tr(5); this.shards = (this.rush ? 3 : mod === 'stars' ? 4 : 1) + this.rel(2); this.train = Object.fromEntries(ALL_KEYS.map(k => [k, 0])); this.cards = {}; this.summons = 0; this.trials = 0; this.trialCd = 0; this.charge = 0; }); this.lives = R.lives; this.maxLives = R.lives; this.wave = 0; this.time = 0;
    this.heroes = []; this.enemies = []; this.shots = []; this.fields = []; this.rolls = []; this.songT = 0; this.queue = []; this.events = []; this.nid = 1;
    this.kills = 0; this.waveT = 0; this.started = false; this.over = null; this.picks = 0;
    this.stats = { dmg: {}, merges: 0, leaks: 0, reacts: 0 };
    this.each(() => { const r = this.rel(14); this.lives += r; this.maxLives += r; if (!this.me) return; if (this.perk(3)) { this.lives += 4; this.maxLives += 4; } const gl = gearSum(this.me.g).life; this.lives += gl; this.maxLives += gl; this.addMe(); }); this.setTowers(mode === 'vs' ? [] : cleanTowers(players ? players[0].tws : kit.tws ?? kit.tw)); /* 겨루기는 탑 없이 하지만, 탑의 힘을 더한 값(sum)은 있어야 한다 */ for (const [i, T] of this.tws.entries()) { const v = Math.round((TOWERS[T.k].life || 0) * (i ? TOWER_SIDE : 1)); this.lives += v; this.maxLives += v; } this.events = [];
  }
  // 내 캐릭터는 처음부터 길이 잘 보이는 칸에 서 있다. 합치거나 돌려보낼 수 없다
  addMe() { const L = this.freeCells(), rg = 1.9; let c = null, best = -1; for (const q of L) { const [x, z] = q.split(',').map(Number); let n = 0; for (const [i, p] of this.paths.entries()) for (let d = 0; d < p.len; d += 0.33) { if (this.zones[i].some(w => w.k === 'p' && d > w.a && d < w.to)) continue; const o = {}; p.at(d, o); if (Math.hypot(o.x - x, o.z - z) <= rg) n++; } n += { H: 1, P: 2, S: -3 }[this.pads[q]] || 0; if (n > best) { best = n; c = q; } } return this.add('me', ME_GROW.filter(w => this.wave >= w).length || 1, c, 'me'); }
  // 내 캐릭터의 특기는 둘까지, 훈련은 여섯 가지
  perk(i) { return !!this.me && (this.me.sp === i || this.me.sp2 === i); }
  has(h, i) { return h.kind === 'me' && (h.sp === i || h.sp2 === i); }
  tr(i) { return this.me?.tr?.[i] || 0; }
  // 장비와 종족의 힘, 직접 만든 친구의 성격
  gv(k) { const m = this.me; if (!m) return 0; let g = GS.get(m); if (!g) GS.set(m, g = gearSum(m.g)); return g[k] / 100; }
  rc(k) { return (RACES[this.me?.rc]?.[k] || 0) / 100; }
  // 친구마다 따로 훈련한 능력. 콤비는 두 친구의 가운데 값을 쓴다
  hv(h, k) { const t = this.meta?.ht; if (!t || h.kind === 'me') return 0; let m = HS.get(t); if (!m) HS.set(t, m = {}); const q = m[h.kind] ||= (() => { const o = {}, A = h.kind.split('+'); for (const a of A) HT[a]?.forEach(([s, up], i) => { o[s] = (o[s] || 0) + up * (t[a]?.[i] || 0) / A.length; }); return o; })(); return q[k] || 0; }
  tv(h, k) { const t = this.tt?.[h.kind]; return t == null ? 0 : (TRAITS[t]?.[k] || 0) / 100; }
  // ── 탑 ── 첫 탑은 별등대 자리(cell 없음), 나머지는 길 가까운 칸에 선다. sum에는 모두에게 주는 힘을 더해 둔다
  setTowers(L) { this.tws = []; for (const [i, q] of L.entries()) { const [k, lv, c] = Array.isArray(q) ? q : [q, 1, null], cell = i ? (this.cellSet.has(c) && !this.heroAt(c) && !this.towerAt(c) ? c : this.towerSpot()) : null; if (i && !cell) break; const [x, z] = cell ? cell.split(',').map(Number) : [0, 0]; this.tws.push({ k, lv: Math.max(1, Math.min(TOWER_MAX, lv || 1)), t: 0, cell, x, z }); } this.tsum(); }
  // 길이 잘 보이면서 다른 탑과 떨어진 칸. 특별한 칸은 친구들에게 남겨 둔다
  towerSpot() { let c = null, best = -1; for (const q of this.freeCells()) { const [x, z] = q.split(',').map(Number); let n = 0; for (const [i, p] of this.paths.entries()) for (let d = 0; d < p.len; d += 0.33) { if (this.zones[i].some(w => w.k === 'p' && d > w.a && d < w.to)) continue; const o = {}; p.at(d, o); if (Math.hypot(o.x - x, o.z - z) <= 2.2) n += 0.6 + 0.8 * d / p.len; } if (this.pads[q]) n *= 0.4; for (const T of this.tws) if (T.cell && Math.hypot(T.x - x, T.z - z) < 2.9) n *= 0.3; for (const h of this.heroes) if (h.kind === 'me' && Math.hypot(h.x - x, h.z - z) < 1.5) n *= 0.6; if (n > best) { best = n; c = q; } } return c; }
  towerAt(c) { return this.tws.find(T => T.cell === c); }
  pow(T) { return TOWER_POW[T.lv - 1] * (T.cell ? TOWER_SIDE : 1); }
  tsum() { const o = this.sum = { atkAll: 0, spdAll: 0, gold: 0, star: 0, coin: 0 }; for (const T of this.tws) { const D = TOWERS[T.k], p = this.pow(T); for (const k of ['atkAll', 'spdAll', 'gold', 'star']) o[k] += (D[k] || 0) * p; o.coin += p * (D.gold || 0) / 12; } o.star = Math.min(75, o.star); }
  towerCost(i) { const T = this.tws[i]; return T && T.lv < TOWER_MAX ? TOWER_UP[T.lv - 1] : 0; }
  upTower(i) { const T = this.tws[i], c = this.towerCost(i); if (this.over || !c) return; if (this.gold < c) return this.fail('gold'); this.gold -= c; T.lv++; this.tsum(); if (TOWERS[T.k].life) { this.lives++; this.maxLives++; } this.ev('twup', { i, lv: T.lv }); return true; }
  moveTower(i, cell) {
    const T = this.tws[i]; if (!T?.cell || this.over || !this.cellSet.has(cell) || cell === T.cell) return; const h = this.heroAt(cell), o = this.towerAt(cell), from = T.cell, put = (q, c) => { q.cell = c; [q.x, q.z] = c.split(',').map(Number); };
    if (h && h.o !== this.cur.i) return; put(T, cell); if (h) this.place(h, from); if (o) put(o, from); this.dirty(); this.ev('twmove', { i }); return true;
  }
  get W() { return WEATHER[this.wx]; }
  get keys() { if (this.mode === 'vs') return HERO_KEYS; const n = teamSize(this.diff), t = this.tm; if (t.cut !== n) { Object.defineProperty(t, 'cut', { value: n, writable: true, configurable: true, enumerable: false }); Object.defineProperty(t, 'on', { value: t.slice(0, n), writable: true, configurable: true, enumerable: false }); } return t.on; }
  // 일곱 명이면 2, 아홉 명이면 4. 식구가 많을수록 자리와 짝 운을 조금 더 준다
  get extra() { return this.keys.length - 5; }
  // 막사 자리를 차지하는 친구들. 내 캐릭터는 세지 않는다
  crew() { return this.mine().filter(h => h.kind !== 'me'); }
  pad(h) { return this.pads[h.cell]; }
  ev(t, o) { this.events.push({ t, who: this.cur.i, ...o }); }
  each(f) { const k = this.cur; for (const p of this.P) { this.cur = p; f(p); } this.cur = k; }
  // 그 친구의 주인을 '지금 사람'으로 두고 일을 한다
  by(h, f) { if (this.P.length < 2) return f(); const k = this.cur; this.cur = this.P[h?.o || 0]; const v = f(); this.cur = k; return v; }
  mine() { return this.P.length < 2 ? this.heroes : this.heroes.filter(h => h.o === this.cur.i); }
  get mapIndex() { return this.endless && this.mode !== 'vs' ? 60 : mapNo(this.stageIndex); }
  get big() { return this.cols > COLS; }
  // 지닌 유물의 값
  rel(i) { const l = this.relics[i]; return l ? RELICS[i].v[Math.min(3, l) - 1] : 0; }
  n(id) { return this.cards[id] || 0; }
  get cap() { return (this.mode === 'coop' ? (this.mod === 'camp' ? R.coopCap - 2 : R.coopCap) * (this.alone ? 2 : 1) : this.mod === 'camp' ? R.campCap : R.cap) + R.campCard * this.n('camp') + Math.round(R.hardCap * this.extra / 3); }
  get summonCost() { return Math.round((R.summonBase + R.summonStep * this.summons) * (1 - 0.15 * this.n('cheap')) * (1 - this.rel(12) / 100) * (this.mod === 'camp' ? 0.75 : 1)); }
  trainCost(k) { return R.trainBase + R.trainStep * this.train[k]; }
  get skillNeed() { return Math.round(R.skillKills * (this.n('meteor') ? 0.7 : 1) * (this.mod === 'meteor' ? 0.5 : 1) * (this.perk(9) ? 0.75 : 1) * (1 - this.rel(1) / 100) * (1 - this.sum.star / 100)); }
  heroAt(c) { return this.heroes.find(h => h.cell === c); }
  hero(id) { return this.heroes.find(h => h.id === id); }
  freeCells() { return this.cells.filter(c => !this.heroAt(c) && !this.towerAt(c)); }
  add(kind, tier, cell, how) {
    if (!cell) { const f = this.freeCells(); if (!f.length) return null;
      // 길과 가까운 칸을 더 자주 고른다
      const near = f.filter(c => { const [x, z] = c.split(',').map(Number); return [[1, 0], [-1, 0], [0, 1], [0, -1]].some(d => this.pathSet.has((x + d[0]) + ',' + (z + d[1]))); });
      const from = near.length && this.r() < 0.85 ? near : f; cell = from[Math.floor(this.r() * from.length)]; }
    const [x, z] = cell.split(',').map(Number);
    const h = { id: this.nid++, o: this.cur.i, kind, tier, cell, x, z, cd: 0.3, spec: null, shots: 0, focus: 0, focusId: 0, frozen: 0, aim: 0 }; if (kind === 'me') { h.ab = this.me.ab; h.sp = this.me.sp; h.sp2 = this.me.sp2 ?? null; h.who = this.cur.i; }
    this.heroes.push(h); this.ev('summon', { id: h.id, how }); if (tier >= 4 && HEROES[kind] && kind !== 'me') this.askSpec(h); this.dirty(); return h;
  }
  askSpec(h) { if (h.spec == null && !this.specAsk.includes(h.id)) this.specAsk.push(h.id); }
  chooseSpec(i, id = this.specAsk[0]) { this.specAsk = this.specAsk.filter(q => q !== id); const h = this.hero(id); if (h) { h.spec = i; this.ev('spec', { id }); } }
  room() { return this.crew().length < this.cap && this.freeCells().length > 0; }
  // 자리가 꽉 차도 별 1개 친구가 있으면, 새로 온 친구가 그 친구와 바로 합쳐진다
  canSummon() { return this.room() || this.crew().some(h => h.tier === 1); }
  summon() {
    if (this.over || this.gold < this.summonCost) return this.fail('gold'); if (!this.canSummon()) return this.fail('cap');
    this.gold -= this.summonCost; this.summons++;
    if (!this.room()) { const L = this.crew().filter(h => h.tier === 1), b = L[Math.floor(this.r() * L.length)]; b.tier++; this.stats.merges++; b.cd = 0.25; this.ev('merge', { id: b.id, tier: b.tier, fx: b.x, fz: b.z - 0.6 }); this.dirty(); return b; }
    const up = this.rel(10) / 100 + (this.perk(2) ? 0.12 : 0), roll = () => { const q = this.r(), k = this.pickKind(); return [k, (q < 0.02 ? 3 : q < 0.15 ? 2 : 1) + (up > 0 && this.r() < up ? 1 : 0)]; };
    let [k, t] = roll(); if (this.summons === 2) { const f = this.crew()[0]; k = f?.kind || k; t = f?.tier || t; }  // 첫 판에 합치기를 바로 해 볼 수 있게
    const h = this.add(k, t, null, 'summon');
    if (this.n('twin') && this.r() < 0.18 && this.room()) this.add(...roll(), null, 'summon');
    return h;
  }
  pickKind() { const day = this.mod?.startsWith('day_') ? this.mod.slice(4) : null; if (day && this.r() < 0.25) return day; const one = this.crew().filter(h => h.tier === 1), K = this.keys; if (one.length && this.r() < R.pairLuck + R.hardLuck * this.extra / 3) return one[Math.floor(this.r() * one.length)].kind; return K[Math.floor(this.r() * K.length)]; }
  fail(why) { this.ev('fail', { why }); return null; }
  lucky() {
    if (this.over || this.shards < 1) return this.fail('shard'); if (!this.room()) return this.fail('cap');
    this.shards--; const q = this.r(), k = this.pickKind();
    if (q < 0.08 && this.mod !== 'stars') { this.gold += 25; this.ev('lucky', { res: 0 }); return { miss: true }; }
    const t = q < 0.14 ? 4 : q < 0.5 ? 3 : 2; const h = this.add(k, t, null, 'lucky'); this.ev('lucky', { res: t, id: h.id }); return h;
  }
  pick(k) { if (!this.keys.includes(k)) return null; if (this.over || this.shards < 2) return this.fail('shard'); if (!this.room()) return this.fail('cap'); this.shards -= 2; const h = this.add(k, 3, null, 'lucky'); this.ev('lucky', { res: 3, id: h.id }); return h; }
  canMerge(a, b) { return a && b && a !== b && a.kind !== 'me' && a.o === b.o && a.kind === b.kind && a.tier === b.tier && a.tier < MAX_TIER && !!HEROES[a.kind]; }
  canFuse(a, b) { return a && b && a !== b && a.o === b.o && HEROES[a.kind] && HEROES[b.kind] && a.tier >= 4 && b.tier >= 4 && !!DUOS[duoKey(a.kind, b.kind)]; }
  // a를 끌어 b(또는 칸)에 놓는다
  drop(id, cell) {
    const a = this.hero(id); if (!a || this.over || a.o !== this.cur.i || !this.cellSet.has(cell) || a.cell === cell) return null;
    const b = this.heroAt(cell); if (b && b.o !== a.o) return null;
    if (this.canMerge(a, b)) return this.merge(a, b);
    if (this.canFuse(a, b)) return this.fuse(a, b);
    const from = a.cell, T = this.towerAt(cell); if (T) { T.cell = from; T.x = a.x; T.z = a.z; this.ev('twmove', { i: this.tws.indexOf(T) }); } this.place(a, cell); if (b) this.place(b, from); this.dirty(); this.ev('move', { id: a.id }); return a;
  }
  place(h, cell) { h.cell = cell; [h.x, h.z] = cell.split(',').map(Number); }
  remove(h) { this.heroes.splice(this.heroes.indexOf(h), 1); for (const p of this.P) p.specAsk = p.specAsk.filter(i => i !== h.id); this.ev('gone', { id: h.id }); }
  merge(a, b) {
    this.remove(a); b.tier++; this.stats.merges++; if (b.spec == null) b.spec = a.spec;
    if (this.n('fuse') && b.tier < MAX_TIER && this.r() < 0.15) b.tier++; if (this.rel(16) && b.tier < MAX_TIER && this.r() < this.rel(16) / 100) b.tier++;
    b.cd = 0.25; this.ev('merge', { id: b.id, tier: b.tier, fx: a.x, fz: a.z }); if (b.tier >= 4) this.askSpec(b); this.dirty(); return b;
  }
  fuse(a, b) { const key = duoKey(a.kind, b.kind), cell = b.cell; this.remove(a); this.remove(b); const h = this.add(key, 6, cell, 'fuse'); this.ev('fuse', { id: h.id, key }); return h; }
  // 합칠 수 있는 짝을 모두 찾아 한 번 합친다
  autoMerge() {
    const hs = [...this.crew()].sort((p, q) => p.tier - q.tier);
    for (const a of hs) { const m = this.heroes.filter(b => this.canMerge(a, b)); if (m.length) { const all = [a, ...m].sort((p, q) => this.cover(q) - this.cover(p)); return this.merge(all[1], all[0]); } }
    return null;
  }
  pairs() { for (const a of this.mine()) for (const b of this.heroes) if (this.canMerge(a, b)) return true; return false; }
  cover(h, cell) { const [x, z] = (cell || h.cell).split(',').map(Number), rg = this.range(h); let n = 0; for (const [i, p] of this.paths.entries()) for (let d = 0; d < p.len; d += 0.33) { if (this.zones[i].some(w => w.k === 'p' && d > w.a && d < w.to)) continue; const o = {}; p.at(d, o); if (Math.hypot(o.x - x, o.z - z) <= rg) n++; } return n; }
  // 누구를 먼저 때릴지 바꾼다
  setAim(id, v) { const h = this.hero(id); if (!h || h.o !== this.cur.i || !(v >= 0 && v < 4)) return; h.aim = v; this.ev('aim', { id }); return true; }
  sellValue(h) { return Math.round(HEROES[h.kind] ? R.summonBase * (this.mod === 'camp' ? 0.75 : 1) * Math.pow(2, h.tier - 1) * R.sellRate : 250); }
  sell(id) { const h = this.hero(id); if (!h || h.o !== this.cur.i || h.kind === 'me') return; this.gold += this.sellValue(h); this.remove(h); this.ev('sell', { x: h.x, z: h.z }); this.dirty(); }
  trainUp(k) { if (!this.keys.includes(k)) return; const c = this.trainCost(k); if (this.over || this.gold < c) return this.fail('gold'); this.gold -= c; this.train[k]++; this.dirty(); this.ev('train', { k }); return true; }
  trial() {
    if (this.over || !this.started || this.trialCd > 0) return this.fail('trial');
    this.trialCd = R.trialCd * (1 - this.rel(17) / 100); this.trials++;
    this.spawn('spirit', { hpMul: R.trialHp * (1 + 0.2 * this.trials), weak: this.wk[Math.floor(this.r() * 5)] }); this.ev('trial', {}); return true;
  }
  call() { if (this.over || this.mode === 'vs' || (!this.live && this.offer)) return; if (!this.started) { this.started = true; this.nextWave(); return; } if (this.queue.length || this.endWave()) return; const left = Math.max(0, this.waveMax - this.waveT), g = Math.round(left * 0.8); this.each(() => { this.gold += g; }); this.ev('early', { g }); if (this.live) { this.offers(); this.nextWave(); } else if (this.cardDue()) { this.callNext = true; this.makeOffer(); } else this.nextWave(); }
  offers() { this.each(() => { if (this.cardDue() && !this.offer) this.makeOffer(); }); }
  // 이번 웨이브 뒤에 받을 카드가 남았는지
  cardDue() { return this.cardFor !== this.wave && (R.cardWaves.includes(this.wave) || (this.wave > 20 && this.wave % 4 === 0)); }
  canCall() { return !this.over && this.mode !== 'vs' && (!this.started || (!this.queue.length && !this.endWave() && (this.live || !this.offer))); }
  endWave() { return !this.endless && this.wave >= this.waves; }
  nextWave() {
    if (this.wave > 0) {
      this.each(() => { const sv = this.mod === 'save' ? 1 : 0, mul = 1 + this.n('bank') + sv, it = Math.min(R.interestCap + 25 * (this.n('bank') + sv), Math.floor(this.gold * R.interest * mul));
        const clear = Math.round((10 + this.wave) * (this.mod === 'rush' ? 1.8 : 1)) + this.rel(18); this.gold += it + clear; this.ev('income', { it, clear }); });
      this.each(() => { if (this.perk(4)) { const g = 8 + 2 * this.wave; this.gold += g; this.ev('perk', { g }); } if (this.perk(3) && this.wave % 3 === 0 && this.lives < this.maxLives) { this.lives++; this.ev('heal', {}); } });
      if (this.sum.coin) this.each(() => { this.gold += Math.round((10 + 2 * this.wave) * this.sum.coin); }); for (const T of this.tws) { const v = TOWERS[T.k].heal; if (v && this.wave % (T.cell ? v * 2 : v) === 0 && this.lives < this.maxLives) { this.lives++; this.ev('heal', {}); } }
      if (this.wave % 2 === 0) { const g = this.heroes.filter(h => h.kind === 'kaun' && h.spec === 0).length; if (g && this.lives < this.maxLives) { this.lives = Math.min(this.maxLives, this.lives + g); this.ev('heal', {}); } }
    }
    this.wave++; this.waveT = 0; const gr = ME_GROW.filter(w => this.wave >= w).length; for (const h of this.heroes) if (h.kind === 'me' && h.tier < gr) { h.tier = gr; this.ev('grow', { id: h.id, x: h.x, z: h.z, tier: gr }); } const w = this.info = waveInfo(this.stage, this.wave, this.wk); this.idle = 0;
    const count = w.groups.reduce((s, g) => s + g.n * (ENEMIES[g.t].gold || 0) * (g.elite ? 6 : 1), 0);
    this.goldEach = (30 + 4.2 * Math.min(this.wave, 30)) / count * (this.mod === 'wind' ? 1.2 : 1); let t = 0.4, i = 0;
    for (const g of w.groups) { t += g.delay || 0; for (let k = 0; k < g.n; k++) { this.queue.push({ at: t, type: g.t, elite: g.elite, mini: g.mini, path: i++ % this.paths.length }); t += g.gap; } }
    this.queue.sort((a, b) => a.at - b.at); this.ev('wave', { w: this.wave, title: w.title }); if (!this.live) this.snapshot();
  }
  spawn(type, o = {}) {
    const E = ENEMIES[type], base = waveHp(this.stage, Math.max(1, this.wave), this.diff) * (this.mode === 'coop' ? R.coopHp : 1); let mul = E.hp;
    if (E.boss) mul *= this.rush ? (o.mini ? R.rushMini : R.rushHp) : o.mini ? 13 : this.wave >= 20 ? 23 : 19; if (o.elite) mul = Math.max(E.hp, 1) * 8.5; if (o.hpMul) mul = o.hpMul; if (o.child) mul = 0.32;
    const e = { id: this.nid++, type, d: o.d || 0, pi: o.path || 0, hp: base * mul, max: base * mul, spd: E.spd * (DIFFS[this.diff]?.spd || 1) * (o.elite ? 0.8 : 1) * (this.mod === 'wind' ? 1.15 : 1) * (1 - this.rel(28) / 100), size: (o.child ? 0.42 : E.size) * (o.elite ? 1.45 : o.mini ? 0.82 : 1), mini: !!o.mini, sent: !!o.sent, mark: null, markT: 0, rcd: 0, vuln: 0,
      slowT: 0, slow: 0, stun: 0, burn: 0, burnT: 0, poison: 0, poisonT: 0, shield: (E.shield ? E.shield + (this.wave >> 2) : 0) + (this.mod === 'shield' && !E.boss && type !== 'spirit' && !o.child ? 2 + (this.wave >> 3) : 0), armor: Math.max(E.armor || 0, this.mod === 'iron' && !E.boss && type !== 'spirit' ? 0.06 : 0) * base, elite: !!o.elite, big: !!(E.boss || o.elite || type === 'spirit'),
      weak: o.weak || this.info?.weak, resist: o.weak ? null : this.info?.resist, fly: !!E.fly, child: !!o.child, off: (this.r() - 0.5) * 0.34, power: 4, guard: 0, dash: 0, phase: 0 };
    if (E.boss) e.off = 0; (e.fly ? this.air : this.paths)[e.pi].at(e.d, e); this.enemies.push(e); this.ev('spawn', { id: e.id }); return e;
  }
  // 그 친구의 기본 수치. 내 캐릭터는 고른 공격을 따른다
  base(h) { return h.kind === 'me' ? ABILS[h.ab] : HEROES[h.kind] || DUOS[h.kind]; }
  range(h) { const lit = h.aura > 0 || h.kind.includes('kaun') || h.ab === 3, U = this.base(h); return (DUOS[h.kind] ? U.range : U.range + TIER_RANGE * (h.tier - 1)) * (this.pad(h) === 'H' ? 1.2 : 1) * (h.kind === 'me' ? 1 + this.tv_(2) + this.gv('rng') + this.rc('rng') : 1 + this.tv(h, 'rng') + (this.hv(h, 'rng') + (h.kind === 'geon' ? this.hv(h, 'area') : 0)) / 100) * (h.kind === 'geon' && h.spec === 0 ? 1.3 : 1) * (1 + 0.12 * this.n('range')) * (1 + this.rel(5) / 100) * (this.W.rng || 1) * (this.mod === 'fog' && !lit ? 0.88 : 1) * (h.ink > 0 && !lit ? 0.6 : 1); }
  dirty() { this.stale = true; }
  refresh() {
    this.stale = false;
    for (const h of this.heroes) { let sp = 0, dm = 0, nk = 0; for (const k of this.heroes) { if (k === h || Math.max(Math.abs(k.x - h.x), Math.abs(k.z - h.z)) > 1) continue; if (k.kind === 'kaun') { this.by(k, () => { sp = Math.max(sp, HEROES.kaun.aura[k.tier - 1] + this.hv(k, 'aura') / 100); }); if (k.spec === 0) dm = Math.max(dm, 0.25); } else if (DUOS[k.kind]?.aura) sp = Math.max(sp, DUOS[k.kind].aura); if (this.has(k, 0)) dm = Math.max(dm, 0.2); if (this.has(k, 1)) sp = Math.max(sp, 0.2); this.by(k, () => { nk = Math.max(nk, k.kind === 'me' ? this.gv('help') : this.tv(k, 'help')); }); } h.aura = sp; h.auraD = dm + nk; }
  }
  mulMe(h) { const k = ABILS[h.ab].k; return (HEROES[k] ? this.mul(k) / metaUp(this.meta[k] || 0) : 1 + (this.rel(7) + this.rel(19) + this.rel(29)) / 100) * ME_BONUS * (1 + ME_LV * Math.min(ME_LVMAX, this.me?.lv || 0) + this.tv_(0) + this.gv('atk') + this.rc('atk')) * (1 + 0.5 * this.n('dmg_me')) * (1 + this.rel(11) / 100); }
  // 훈련으로 얻은 힘. 레벨, 훈련, 장비, 종족은 서로 곱하지 않고 더한다. 곱하면 끝까지 키운 내 캐릭터 혼자 판을 다 깨 버린다
  tv_(i) { return TRAIN[i].up * this.tr(i) / 100; }
  mul(kind) { const D = DUOS[kind]; if (D) return (this.mul(D.a) + this.mul(D.b)) / 2; return (this.mod === 'day_' + kind ? 1.3 : 1) * (1 + (this.rel(7) + this.rel(19) + this.rel(29)) / 100) * (1 + R.trainGain * this.train[kind]) * (1 + 0.35 * this.n('dmg_' + kind)) * metaUp(this.meta[kind] || 0); }
  dmgOf(h) { const U = this.base(h); let d = U.dmg * (DUOS[h.kind] ? 1 : TIER_MULT[h.tier - 1]) * (h.kind === 'me' ? this.mulMe(h) : this.mul(h.kind)) * (1 + (h.auraD || 0)) * (this.pad(h) === 'P' ? 1.3 : 1); if (h.kind === 'ria' && h.spec === 0) d *= 1.2; if (h.kind !== 'me') d *= 1 + this.tv(h, 'atk') + this.hv(h, 'atk') / 100; return d; }
  rateOf(h) { return this.base(h).rate * (1 + this.sum.spdAll / 100) * (1 + (this.rel(9) + this.rel(19)) / 100) * (this.pad(h) === 'S' ? 0.75 : 1) * (h.mud > 0 ? 0.5 : 1) * (1 + 0.12 * this.n('haste')) * (1 + (h.aura || 0)) * (h.kind === 'kong' && h.spec === 0 ? 1.7 : 1) * (this.songT > 0 ? 1.4 : 1) * (h.kind === 'me' ? 1 + this.tv_(1) + (this.has(h, 7) ? 0.25 : 0) + this.gv('spd') : 1 + this.tv(h, 'spd') + this.hv(h, 'spd') / 100); }
  els(h) { const D = DUOS[h.kind]; return D ? [D.a, D.b] : [this.el(h)]; }
  el(h) { return h.kind === 'me' ? ABILS[h.ab].k : h.kind; }
  hit(e, dmg, src, o) { return this.by(src, () => this.hit_(e, dmg, src, o)); }
  hit_(e, dmg, src, o = {}) {
    if (e.hp <= 0) return 0;
    if (e.under && !o.dot) return 0;
    if (e.shield > 0 && !o.dot) { e.shield = Math.max(0, e.shield - (o.strip || 1)); this.ev('block', { x: e.x, z: e.z }); return 0; }
    const els = this.els(src); let m = src.kind === 'star' || src.kind === 'tw' ? 1 : (1 + this.gv('team')) * (1 + this.sum.atkAll / 100), wk = false; const we = this.W.el; if (we) { let q = 0; for (const k of els) q += we[k] || 1; m *= q / els.length; } if (e.vuln > 0) m *= 1.2 + (e.soft ? e.soft - 0.2 : 0);
    if (els.includes(e.weak)) { m *= R.weak + 0.3 * this.n('study'); wk = true; } else if (els.includes(e.resist) && els.length === 1) m *= R.resist;
    if (e.big && this.n('hunter')) m *= 1 + 0.4 * this.n('hunter'); if (e.big && this.rel(4) && e.type !== 'spirit') m *= 1 + this.rel(4) / 100; if (e.big && this.rel(29)) m *= 1 + this.rel(29) / 100; if (e.fly) m *= 1 + this.rel(21) / 100; if (e.hp < e.max / 2) m *= 1 + this.rel(25) / 100; if (o.react) m *= 1 + this.rel(26) / 100; if (src.kind === 'tw') m *= 1 + this.rel(22) / 100; else if (src.kind === 'star') m *= 1 + this.rel(23) / 100; else if (DUOS[src.kind]) m *= 1 + this.rel(24) / 100; if (e.slowT > 0) m *= (1 + 0.2 * this.n('cold')) * (1 + this.rel(3) / 100);
    if (e.big && this.has(src, 6)) m *= 1.6; if (HEROES[src.kind] || DUOS[src.kind]) { if (e.big) m *= 1 + this.hv(src, 'boss') / 100; if (e.slowT > 0) m *= 1 + this.hv(src, 'chill') / 100; } let crit = false; const cr = 0.12 * this.n('crit') + this.rel(6) / 100 + (src.kind === 'me' ? this.tv_(3) + this.gv('crit') : HEROES[src.kind] || DUOS[src.kind] ? this.hv(src, 'crit') / 100 : 0); if (!o.dot && cr > 0 && this.r() < cr) { m *= 2.5 * (1 + this.rel(27) / 100); crit = true; }
    let d = dmg * m; if (e.armor && !o.dot && !o.pierce) d = Math.max(d * 0.35, d - e.armor); if (e.guard > 0 && !o.pierce) d *= 0.2;
    e.hp -= d; this.stats.dmg[src.kind] = (this.stats.dmg[src.kind] || 0) + d; if (this.P.length > 1) { const w = this.stats.own || (this.stats.own = {}); w[this.cur.i] = (w[this.cur.i] || 0) + d; }
    if (!o.dot) this.ev('hit', { id: e.id, x: e.x, z: e.z, d, crit, wk, k: DUOS[src.kind] ? src.kind : this.el(src) });
    if (e.hp > 0 && !o.dot && !e.big && this.has(src, 10) && this.r() < 0.15) e.stun = Math.max(e.stun, 0.6);
    if (e.hp <= 0) this.kill(e, src); else if (!o.dot && !o.react && HEROES[src.kind]) this.react(e, src, dmg);
    return d;
  }
  // 속성 연계: 짝이 되는 두 친구가 이어서 때리면 터진다
  react(e, src, dmg) {
    const k = this.el(src); if (!HEROES[k]) return; const key = e.mark && e.mark !== k ? duoKey(e.mark, k) : null;
    if (!key || !REACTS[key] || e.markT <= 0 || e.rcd > 0) { e.mark = k; e.markT = 2.5; return; }
    e.rcd = 3; e.mark = null; this.stats.reacts++; this.ev('react', { key, x: e.x, z: e.z });
    if (key === 'kong+ria') { e.burn = Math.max(e.burn, dmg * 0.6); e.burnT = Math.max(e.burnT, 3); e.burnSrc = src; }
    else if (key === 'ria+rua') { for (const q of this.enemies) if (q.hp > 0 && Math.hypot(q.x - e.x, q.z - e.z) < 0.95) this.hit(q, dmg * 0.7, src, { react: true }); }
    else if (key === 'kaun+rua') this.hit(e, dmg * 1.4, src, { react: true });
    else if (key === 'ria+soon') { for (const q of this.enemies) if (q.hp > 0 && Math.hypot(q.x - e.x, q.z - e.z) < 0.95) { q.burn = Math.max(q.burn, dmg * 0.8); q.burnT = Math.max(q.burnT, 3); q.burnSrc = src; } }
    else if (key === 'jumi+soon') { this.hit(e, dmg * 1.5, src, { react: true }); this.slow(e, 0.45, 2); }
    else if (key === 'rua+ruri') this.hit(e, dmg * 1.6, src, { react: true });
    else if (key === 'kaun+ruri') this.hit(e, dmg * 1.3, src, { react: true });
    else if (key === 'geon+ruri') this.slow(e, 0.6, 2);
    else if (key === 'jumi+kaun' || key === 'mira+rua' || key === 'geon+soon' || key === 'ria+ruri') e.vuln = Math.max(e.vuln, 3);
    else if (key === 'geon+ria') { for (const q of this.enemies) if (q.hp > 0 && Math.hypot(q.x - e.x, q.z - e.z) < 0.9) this.hit(q, dmg * 0.8, src, { react: true }); }
    else if (key === 'geon+jumi') this.hit(e, dmg * 1.6, src, { react: true });
    else if (key === 'kaun+mira') this.push(e, 0.8, true);
    else if (e.big) this.slow(e, 0.5, 1.5); else e.stun = Math.max(e.stun, 0.7);
  }
  kill(e, src) {
    const E = ENEMIES[e.type]; e.dead = true; this.kills++; this.each(() => { if (this.charge < this.skillNeed) this.charge = Math.min(this.skillNeed, this.charge + (this.rush && E.boss ? 7 : 1)); });
    let g = (E.gold || 0) * this.goldEach * (e.elite ? 6 : 1); if (e.child) g = 0.3 * this.goldEach; if (e.sent) g = 0; let w = 0; this.each(() => { this.goldF = (this.goldF || 0) + g * (1 + this.rel(13) / 100 + this.gv('gold') + this.sum.gold / 100) * (this.W.gold || 1); w = Math.floor(this.goldF); this.goldF -= w; this.gold += w; }); if (g > 0 && src && this.has(src, 8)) this.by(src, () => { this.goldF = (this.goldF || 0) + g; const x = Math.floor(this.goldF); this.goldF -= x; this.gold += x; });
    if (e.type === 'spirit') { this.each(() => { this.shards += 2; }); this.ev('shard', { n: 2, x: e.x, z: e.z }); } else if (E.boss) { const n = this.rush ? 1 : 2; this.each(() => { this.shards += n; }); this.ev('shard', { n, x: e.x, z: e.z }); } else if (e.elite && !e.sent) { this.each(() => { this.shards += 1; }); this.ev('shard', { n: 1, x: e.x, z: e.z }); }
    if (e.big && !e.sent && e.type !== 'spirit') this.each(() => { this.gold += this.rel(20); });
    this.ev('die', { id: e.id, x: e.x, z: e.z, g: w, big: e.big, type: e.type });
    if (E.split && !e.child) for (let i = 0; i < E.split; i++) this.spawn('splitter', { child: true, d: Math.max(0, e.d - 0.25 * i), path: e.pi });
    if (this.n('ember') && src && this.els(src).includes('ria') && !e.ember) { this.ev('boom', { x: e.x, z: e.z, r: 0.8 }); for (const q of this.enemies) if (q.hp > 0 && Math.hypot(q.x - e.x, q.z - e.z) < 0.8) { q.ember = true; this.hit(q, e.max * 0.12, src, { dot: true }); q.ember = false; } }
  }
  // 왔던 길로 밀어낸다. 같은 적은 잠깐 쉬었다가 다시 밀리고, 큰 적은 조금만 밀린다
  push(e, l, far) { if (e.shield > 0 || e.under || (e.pcd > 0 && !far)) return; e.pcd = 1.1; e.d = Math.max(0, e.d - l * (e.big ? 0.22 : 1)); this.ev('push', { x: e.x, z: e.z }); }
  // 물방울에 가둔다. 큰 적은 느려지기만 하고, 한 번 갇혔던 적은 잠깐 다시 갇히지 않는다
  trap(e, t, d, h) { if (e.hp <= 0 || e.shield > 0 || e.under) return; if (e.big) return this.slow(e, 0.35, 1.5); if (e.bcd > 0) return; e.bcd = 3.6; e.bub = t; e.bubD = d; e.bubS = h; e.stun = Math.max(e.stun, t); }
  pop(e) { const h = e.bubS, r = h.spec === 1 ? 1.05 : 0.75, d = e.bubD; e.bub = 0; e.bubS = null; this.ev('pop', { x: e.x, z: e.z, r }); for (const q of this.enemies) if (q.hp > 0 && !q.under && Math.hypot(q.x - e.x, q.z - e.z) <= r + q.size * 0.25) this.hit(q, d, h, { react: true }); }
  slow(e, a, t) { if (e.shield > 0) return; if (e.big) a *= 0.6; if (a >= e.slow || e.slowT <= 0) e.slow = a; e.slowT = Math.max(e.slowT, t); }
  splash(x, z, r, dmg, h, o = {}) { this.ev('boom', { x, z, r, k: DUOS[h.kind] ? h.kind : this.el(h) }); for (const e of this.enemies) if (e.hp > 0 && Math.hypot(e.x - x, e.z - z) <= r + e.size * 0.3) { this.hit(e, dmg, h); if (o.burn) { e.burn = Math.min(e.burn + dmg * o.burn, dmg * o.burn * 4); e.burnT = 4; e.burnSrc = h; } } }
  near(h, rg) { return this.enemies.filter(e => e.hp > 0 && !e.under && Math.hypot(e.x - h.x, e.z - h.z) <= rg); }
  left(e) { return (e.fly ? this.air : this.paths)[e.pi].len - e.d; }
  attack(h) {
    const U = this.base(h), D = DUOS[h.kind], H = D ? null : U, rg = this.range(h); let t = null, best = 1e9;
    for (const e of this.enemies) { if (e.hp <= 0 || e.under) continue; const di = Math.hypot(e.x - h.x, e.z - h.z); if (di > rg + e.size * 0.2) continue; let s = h.aim === 1 ? -e.hp : h.aim === 2 ? e.hp : h.aim === 3 ? di : this.left(e); if (h.aim) { if (s < best) { best = s; t = e; } continue; } if (h.kind === 'kaun' && h.spec === 1 && e.big) s -= 100; if (h.kind === 'jumi' && e.slowT > 0.5) s += 4; if (s < best) { best = s; t = e; } }
    if (!t) return false;
    let dmg = this.dmgOf(h); h.shots++; const ult = h.kind === 'me' && h.sp === 5 && h.shots % 8 === 0; if (ult) { dmg *= 5; this.ev('ult', { id: h.id, x: h.x, z: h.z }); } h.tx = t.x; h.tz = t.z; this.ev('fire', { id: h.id, k: this.el(h), x: t.x, z: t.z });
    const shot = o => this.shots.push({ id: this.nid++, x: h.x, z: h.z, tx: t.x, tz: t.z, e: t, h, dmg, v: U.speed, kind: U.proj, ...o });
    switch (U.proj) {
      case 'bean': if (h.spec === 1 && h.shots % 4 === 0) shot({ dmg: dmg * 5, big: true, stun: 0.5 }); else shot(); if (H && h.kind === 'kong') { const c = this.hv(h, 'multi') / 100; if (c > 0 && this.r() < c) shot({ x: h.x + 0.16, z: h.z + 0.1 }); } break;
      case 'fire': case 'duofire': case 'frost': case 'charm': case 'whirl': case 'bubble': shot(); break;
      case 'roll': if (t.fly) { this.ev('roll', { x: h.x, z: h.z }); this.splash(t.x, t.z, 0.4, dmg, h); } else { this.rolls.push({ id: this.nid++, pi: t.pi, d: t.d + 0.5, left: 3.4, dmg, h, x: t.x, z: t.z, seg: 1, hit: [] }); this.ev('roll', { x: h.x, z: h.z }); } break;
      case 'nova': { this.ev('nova', { x: h.x, z: h.z, r: rg }); for (const e of this.near(h, rg)) { this.hit(e, dmg, h); this.slow(e, U.slow + 0.03 * Math.min(5, h.tier), 1.6); if (U.push) this.push(e, U.push); } break; }
      case 'pierce': { const a = Math.atan2(t.z - h.z, t.x - h.x), c = Math.cos(a), q = Math.sin(a), L = rg + 0.8; this.ev('line', { x: h.x, z: h.z, X: h.x + c * L, Z: h.z + q * L, thin: 1 }); for (const e of this.enemies) { if (e.hp <= 0 || e.under) continue; const px = e.x - h.x, pz = e.z - h.z, al = px * c + pz * q; if (al > -0.2 && al < L && Math.abs(-px * q + pz * c) < 0.3 + e.size * 0.3) this.hit(e, dmg, h); } break; }
      case 'quake': case 'duoquake': { const w = rg * 0.92, big = h.kind === 'geon' && h.spec === 1; this.ev('quake', { x: h.x, z: h.z, r: w, k: D ? h.kind : 'geon', o: h.o }); for (const e of this.near(h, w + 0.2)) { this.hit(e, dmg * (big && e === t ? 3 : 1), h, { pierce: big && e === t }); if (D) { e.burn = Math.max(e.burn, dmg * 0.1); e.burnT = 3; e.burnSrc = h; } if (!e.big && this.r() < (D ? 0.25 : (U.stun + this.hv(h, 'stun') / 100) * (h.spec === 0 ? 2 : 1))) e.stun = Math.max(e.stun, 0.55); } break; }
      case 'ice': if (h.spec === 0) { this.ev('nova', { x: h.x, z: h.z, r: rg }); for (const e of this.near(h, rg)) { this.hit(e, dmg * 0.75, h); this.slow(e, 0.42 + 0.03 * h.tier + this.hv(h, 'slow') / 100, 1.6); } } else shot(); break;
      case 'beam': { if (h.focusId === t.id) h.focus = Math.min(2.4, h.focus + 0.2); else { h.focus = 0; h.focusId = t.id; } const m = h.spec === 1 ? (1 + h.focus) * (t.big ? 1.5 : 1) : 1; this.ev('beam', { x: h.x, z: h.z, X: t.x, Z: t.z, k: h.kind, p: h.focus }); this.hit(t, dmg * m, h); break; }
      case 'chain': case 'duochain': case 'duodream': case 'duozap': {
        let n = U.chain + 2 * this.n('chain') + (h.spec === 0 ? 4 : 0) + (H ? (h.tier >= 3 ? 1 : 0) : 0) + (H ? Math.floor(this.hv(h, 'chain')) : 0), cur = t, dm = dmg; const seen = new Set(), pts = [[h.x, h.z]];
        while (cur && n-- > 0) { seen.add(cur.id); pts.push([cur.x, cur.z]); const cx = cur.x, cz = cur.z;
          if (U.proj === 'duodream') { this.hit(cur, dm, h); this.push(cur, 0.55); } else if (U.proj === 'duozap') { this.hit(cur, dm, h); if (!cur.big && this.r() < 0.35) cur.stun = Math.max(cur.stun, 0.7); } else if (D) this.splash(cx, cz, D.splash, dm, h, { burn: 0.12 }); else { this.hit(cur, dm, h); if (h.spec === 1) { cur.poison = Math.max(cur.poison, cur.big ? 0.004 : 0.035); cur.poisonT = 5; cur.poisonSrc = h; } }
          if (h.spec !== 0 && !D) dm *= 0.8; let b = null, bd = 1.7; for (const e of this.enemies) { if (e.hp <= 0 || e.under || seen.has(e.id)) continue; const q = Math.hypot(e.x - cx, e.z - cz); if (q < bd) { bd = q; b = e; } } cur = b; }
        this.ev('chain', { pts, k: D ? h.kind : 'rua' }); break; }
      case 'star': { const L = this.enemies.filter(e => e.hp > 0 && !e.under); for (let i = 0; i < U.stars && L.length; i++) { const e = i ? L.splice(Math.floor(this.r() * L.length), 1)[0] : t; this.shots.push({ id: this.nid++, x: e.x, z: e.z, tx: e.x, tz: e.z, e, h, dmg, fall: 0.35, kind: 'star' }); } break; }
      case 'line': { const a = Math.atan2(t.z - h.z, t.x - h.x), c = Math.cos(a), s = Math.sin(a), L = 6; this.ev('line', { x: h.x, z: h.z, X: h.x + c * L, Z: h.z + s * L, k: h.kind }); for (const e of this.enemies) { if (e.hp <= 0) continue; const px = e.x - h.x, pz = e.z - h.z, al = px * c + pz * s; if (al > -0.2 && al < L && Math.abs(-px * s + pz * c) < 0.42 + e.size * 0.3) { this.hit(e, dmg, h); this.slow(e, 0.5, 1.5); if (!e.big) e.stun = Math.max(e.stun, 0.6); } } break; }
    }
    return true;
  }
  land(s) {
    const e = s.e, h = s.h, x = s.tx, z = s.tz;
    if (s.kind === 'fire') this.splash(x, z, HEROES.ria.splash * (1 + 0.05 * (h.tier - 1)) * (h.spec === 0 ? 1.6 : 1) * (1 + this.hv(h, 'area') / 100), s.dmg, h, { burn: h.spec === 1 ? 0.22 : 0 });
    else if (s.kind === 'whirl') { const U = this.base(h), D = DUOS[h.kind]; this.fields.push({ id: this.nid++, x, z, r: U.zone * (h.spec === 0 && !D ? 1.45 : 1) * (1 + 0.03 * Math.min(5, h.tier)) * (1 + this.hv(h, 'area') / 100), t: U.life + (h.spec === 0 && !D ? 1 : 0) + this.hv(h, 'life'), n: 0, c: 0, ev: h.spec === 1 && !D ? 0.2 : 0.4, dmg: s.dmg, h, hot: D ? 1 : 0, pi: D && !e.fly ? e.pi : null, d: e.d, seg: 1 }); }
    else if (s.kind === 'duofire') this.splash(x, z, DUOS['kong+ria'].splash, s.dmg, h, { burn: 0.08 });
    else if (s.kind === 'star') { this.splash(x, z, 0.7, s.dmg, h); if (h.kind === 'geon+mira') for (const q of this.enemies) if (q.hp > 0 && !q.big && Math.hypot(q.x - x, q.z - z) < 0.8) q.stun = Math.max(q.stun, 0.5); }
    else if (s.kind === 'bubble') { const t = this.base(h).trap + 0.1 * (h.tier - 1) + this.hv(h, 'trap'), big = h.spec === 0, w = (h.spec === 1 ? 1.8 : 0.6) * (1 + this.hv(h, 'pop') / 100); for (const q of big ? this.enemies.filter(q => q.hp > 0 && Math.hypot(q.x - x, q.z - z) < 0.95) : [e]) if (q.hp > 0) { this.hit(q, s.dmg * (q === e ? 1 : 0.7), h); this.trap(q, t, s.dmg * w, h); } }
    else if (s.kind === 'charm') { const p = (h.kind === 'me' ? ABILS[h.ab].push : HEROES.mira.push * (1 + this.hv(h, 'push') / 100)) + 0.04 * (h.tier - 1); for (const q of h.spec === 0 ? this.enemies.filter(q => q.hp > 0 && Math.hypot(q.x - x, q.z - z) < 0.85) : [e]) if (q.hp > 0) { this.hit(q, s.dmg * (q === e ? 1 : 0.6), h); this.push(q, p); if (h.spec === 1) { q.vuln = Math.max(q.vuln, 3); this.slow(q, 0.25, 3); } } }
    else if (e.hp > 0) {
      if (s.kind === 'ice') { const m = h.spec === 1 && e.slowT > 0 ? 2.4 : 1; this.hit(e, s.dmg * m, h); this.slow(e, HEROES.jumi.slow + 0.04 * (h.tier - 1) + this.hv(h, 'slow') / 100, 1.8); }
      else if (s.kind === 'frost') { this.hit(e, s.dmg + e.hp * (e.big ? 0.004 : 0.04), h); this.slow(e, 0.5, 1.6); }
      else { this.hit(e, s.dmg, h); if (s.stun && !e.big) e.stun = Math.max(e.stun, s.stun); }
    }
  }
  skill(x, z) {
    if (this.over || this.charge < this.skillNeed) return this.fail('skill'); this.charge = 0;
    const d = waveHp(this.stage, Math.max(1, this.wave), this.diff) * 2.6 * (this.n('meteor') ? 2 : 1); this.ev('meteor', { x, z }); this.meteors = [...(this.meteors || []), { t: 0.55, x, z, d, o: this.cur.i }]; return true;
  }
  // 내 캐릭터의 필살기. 무엇인지는 미리 골라 둔다
  get ultNeed() { return this.me ? ULTS[this.me.ul || 0].cd * (1 - this.tv_(4)) * (1 - this.rel(15) / 100) * (1 - this.gv('ult')) * (1 - this.rc('ult')) : 0; }
  special() {
    if (this.over || !this.me || !this.started || this.ultCd > 0) return this.fail('ult'); this.ultCd = this.ultNeed; const i = this.me.ul || 0, me = this.mine().find(h => h.kind === 'me') || { kind: 'star', o: this.cur.i }, L = this.enemies.filter(e => e.hp > 0); this.ev('special', { i, x: me.x ?? 3, z: me.z ?? 4 });
    if (i === 0) { const d = waveHp(this.stage, Math.max(1, this.wave), this.diff) * 0.5; for (const e of L) { e.under = false; this.hit(e, d * (e.big ? 2 : 1), { kind: 'star', o: this.cur.i }, { pierce: true }); } }
    else if (i === 1) for (const e of L) e.stun = Math.max(e.stun, e.big ? 1 : 2.5);
    else if (i === 2) this.songT = 8;
    else if (i === 3) { const g = 30 + 6 * Math.min(40, this.wave); this.gold += g; this.ev('perk', { g }); }
    else if (i === 4) for (const e of L) if (!e.under) { e.d = Math.max(0, e.d - (e.big ? 0.6 : 2)); (e.fly ? this.air : this.paths)[e.pi].at(e.d, e); this.ev('push', { x: e.x, z: e.z }); }
    else if (i === 5) { this.lives = Math.min(this.maxLives, this.lives + 2); this.ev('heal', {}); for (const e of L) e.vuln = Math.max(e.vuln, 5); }
    this.enemies = this.enemies.filter(e => !e.dead); return true;
  }
  // 산 탑이 하는 일. 세기는 웨이브의 적 체력을 따라 자라고, 끝없는 밤에서는 30웨이브 뒤로 조금씩 약해진다. 별등대 자리의 탑은 길 끝을, 옮겨 세운 탑은 제자리를 가운데로 삼는다
  towerStep(T, dt) {
    const D = TOWERS[T.k], i = this.tws.indexOf(T), p = this.pow(T), far = 1 + 0.04 * (T.lv - 1), src = { kind: 'tw', o: 0 }, ends = T.cell ? [[T.x, T.z]] : this.paths.map(p => p.pts[p.pts.length - 1]), L = this.enemies.filter(e => e.hp > 0 && !e.under), near = e => { let b = 99, k = 0; ends.forEach((q, i) => { const d = Math.hypot(q[0] - e.x, q[1] - e.z); if (d < b) { b = d; k = i; } }); return [b, k]; };
    if (D.slow || D.weak) { for (const e of L) if (near(e)[0] <= D.range * far * (T.cell ? 0.8 : 1)) { if (D.slow) this.slow(e, Math.min(0.6, D.slow * (T.cell ? 0.75 : 1) * TOWER_POW[T.lv - 1]), 0.3); else { e.vuln = Math.max(e.vuln, 0.3); e.soft = Math.max(e.soft || 0, D.weak * p, 0.2); } } return; }
    if (!D.every) return; T.t += dt; if (T.t < D.every || !L.length) return; const d = waveHp(this.stage, Math.max(1, this.wave), this.diff) * R.towerDmg * (D.hp || 0) * p * Math.min(1, (30 / Math.max(1, this.wave)) ** 1.5) * (this.rush ? 2.2 : 1) * (this.mode === 'coop' ? R.coopHp : 1), say = (e, o) => { const q = ends[e ? near(e)[1] : 0]; this.ev('tower', { k: T.k, i, x: q[0], z: q[1], ...(e ? { X: e.x, Z: e.z } : {}), ...o }); };
    // 둘레를 태우거나 시간을 멈춘다
    if (D.ring) { const R_ = D.ring * far * (T.cell ? 0.85 : 1), Q = L.filter(e => near(e)[0] <= R_); if (!Q.length) return; T.t = 0; ends.forEach((q, j) => { if (Q.some(e => near(e)[1] === j)) this.ev('tower', { k: T.k, i, x: q[0], z: q[1], r: R_ }); }); for (const e of Q) this.hit(e, d, src, { pierce: true }); return; }
    if (D.stop) { T.t = 0; say(null, { r: 7 }); for (const e of L) if (e.big) this.slow(e, 0.5, D.stop * p * 1.5); else e.stun = Math.max(e.stun, D.stop * p); return; }
    // 여럿을 고른다: 등대에 가까운 순서, 하늘 적만, 가장 튼튼한 적
    if (D.n) { let Q = D.air ? L.filter(e => ENEMIES[e.type].fly) : D.push ? L.filter(e => near(e)[0] <= D.range * far) : L; if (!Q.length) return; T.t = 0; Q = Q.sort(D.top ? (a, b) => b.hp - a.hp || a.id - b.id : (a, b) => this.left(a) - this.left(b) || a.id - b.id).slice(0, D.n); for (const e of Q) { say(e); if (D.push) this.push(e, D.push * p, true); else this.hit(e, d * (e.big ? 2 : 1), src, { pierce: true }); } return; }
    let t = null, b = 1e9; for (const e of L) if (near(e)[0] <= D.range * far && this.left(e) < b) { b = this.left(e); t = e; } if (!t) return; T.t = 0; say(t); this.splash(t.x, t.z, 0.9, d, src);
  }
  // 길 위에 남은 회오리와 굴러가는 왕콩
  roam(dt) {
    for (const f of this.fields) { f.t -= dt; f.n -= dt; if (f.pi != null) { f.d = Math.max(0, f.d - 0.7 * dt); const o = { seg: f.seg }; this.paths[f.pi].at(f.d, o); f.seg = o.seg; f.x = o.x; f.z = o.z; }
      if (f.n <= 0) { f.n += f.ev; const c = f.c++; this.by(f.h, () => { for (const e of this.enemies) if (e.hp > 0 && !e.under && Math.hypot(e.x - f.x, e.z - f.z) <= f.r + e.size * 0.25) { this.hit(e, f.dmg * (e.fly ? 2 : 1), f.h, { react: c % 3 > 0, strip: f.h.spec === 1 ? 2 : 1 }); this.slow(e, 0.12, 0.6); if (f.hot && e.hp > 0) { e.burn = Math.max(e.burn, f.dmg * 0.2); e.burnT = 2; e.burnSrc = f.h; } } }); } }
    for (const q of this.rolls) { const m = 5.5 * dt; q.d -= m; q.left -= m; if (q.d < 0 || q.left <= 0) { q.left = 0; continue; } const o = { seg: q.seg }; this.paths[q.pi].at(q.d, o); q.seg = o.seg; q.x = o.x; q.z = o.z; this.by(q.h, () => { for (const e of this.enemies) if (e.hp > 0 && !e.under && !q.hit.includes(e.id) && Math.hypot(e.x - q.x, e.z - q.z) < 0.42 + e.size * 0.3) { q.hit.push(e.id); this.hit(e, q.dmg, q.h); } }); }
    this.fields = this.fields.filter(f => f.t > 0); this.rolls = this.rolls.filter(q => q.left > 0);
  }
  boss(e, dt) {
    const p = ENEMIES[e.type].power; if (!p) return; e.power -= dt; if (e.power > 0) return; e.power = DIFFS[this.diff]?.power || 6.5;
    const list = ['summon', 'dash', 'ink', 'freeze', 'guard', 'haunt', 'crystal'], moon = ['eclipse', 'mud', 'rush', 'blink'], q = p === 'king' ? list[e.phase++ % 7] : p === 'moon' ? moon[e.phase++ % 4] : p === 'hole' ? ['eclipse', 'feast', 'roar', 'trick'][e.phase++ % 4] : p === 'storm' ? ['thunder', 'march', 'spell', 'buzz'][e.phase++ % 4] : p === 'fade' ? ['eclipse', 'pound', 'blizzard', 'spore', 'rewind', 'curse'][e.phase++ % 6] : p, less = h => { let v = 0; this.by(h, () => { v = 1 - this.rel(8) / 100; }); return v; }, some = (n, f) => { const L = this.heroes.filter(f), o = []; for (let i = 0; i < n && L.length; i++) o.push(L.splice(Math.floor(this.r() * L.length), 1)[0]); return o; }; this.ev('power', { id: e.id, p: q });
    if (q === 'summon') for (let i = 0; i < 3; i++) this.spawn('swarm', { d: Math.max(0, e.d - 0.4 * (i + 1)), path: e.pi });
    if (q === 'dash') e.dash = 1.3;
    if (q === 'freeze') for (const h of some(2, h => h.frozen <= 0)) h.frozen = 3 * less(h);
    if (q === 'guard') e.guard = 2.2;
    if (q === 'ink') for (const h of some(3, h => !(h.ink > 0))) h.ink = 4 * less(h);
    if (q === 'feast') for (const o of this.enemies) if (o.hp > 0) o.hp = Math.min(o.max, o.hp + o.max * (o === e ? 0.03 : 0.15));
    if (q === 'roar') { for (const h of some(4, h => h.frozen <= 0)) h.frozen = 1.6 * less(h); e.dash = 0.8; }
    if (q === 'trick') { for (const [i, t] of ['ghost', 'bat', 'splitter'].entries()) this.spawn(t, { d: Math.max(0, e.d - 0.5 * (i + 1)), path: e.pi }); e.shield = Math.min(12, e.shield + 5); }
    if (q === 'march') { for (let i = 0; i < 3; i++) this.spawn('runner', { d: Math.max(0, e.d - 0.45 * (i + 1)), path: e.pi }); for (const o of this.enemies) o.rush = Math.max(o.rush || 0, 2); }
    if (q === 'spell') { for (const h of some(3, h => !(h.ink > 0))) h.ink = 3.2 * less(h); for (const h of some(2, h => !(h.mud > 0))) h.mud = 3.2 * less(h); }
    if (q === 'buzz') { for (let i = 0; i < 3; i++) this.spawn('bat', { d: 0, path: e.pi }); for (const h of some(2, h => !(h.mud > 0))) h.mud = 3.5 * less(h); }
    if (q === 'thunder') for (const h of some(3, h => h.frozen <= 0)) h.frozen = 2 * less(h);
    if (q === 'loot') { this.each(() => { this.gold -= Math.min(this.gold, 15 + this.wave); }); e.dash = 1.1; }
    if (q === 'illusion') { for (let i = 0; i < 3; i++) this.spawn('mirror', { d: Math.max(0, e.d - 0.5 * (i + 1)), path: e.pi }); e.guard = 1.5; }
    if (q === 'pound') { for (const h of some(5, h => h.frozen <= 0)) h.frozen = 1.4 * less(h); for (let i = 0; i < 2; i++) this.spawn('rock', { d: Math.max(0, e.d - 0.6 * (i + 1)), path: e.pi }); }
    if (q === 'blizzard') { for (const h of some(3, h => h.frozen <= 0)) h.frozen = 2.5 * less(h); for (const o of this.enemies) if (o.hp > 0) o.shield = Math.min(12, o.shield + 2); }
    if (q === 'beat') for (const o of this.enemies) { o.rush = Math.max(o.rush || 0, 2.5); if (o.hp > 0) o.hp = Math.min(o.max, o.hp + o.max * (o === e ? 0.02 : 0.08)); }
    if (q === 'spice') { for (const h of some(4, h => !(h.ink > 0))) h.ink = 3 * less(h); for (let i = 0; i < 2; i++) this.spawn('runner', { d: Math.max(0, e.d - 0.45 * (i + 1)), path: e.pi }); }
    if (q === 'spore') { for (const h of some(4, h => !(h.mud > 0))) h.mud = 3.5 * less(h); for (let i = 0; i < 4; i++) this.spawn('swarm', { d: Math.max(0, e.d - 0.35 * (i + 1)), path: e.pi }); }
    if (q === 'curse') { for (const h of some(3, h => !(h.mud > 0))) h.mud = 3.2 * less(h); for (const h of some(2, h => h.frozen <= 0)) h.frozen = 1.8 * less(h); e.hp = Math.min(e.max, e.hp + e.max * 0.03); }
    if (q === 'rewind') { for (const o of this.enemies) if (o.hp > 0 && o !== e) o.hp = Math.min(o.max, o.hp + o.max * 0.15); const x = e.x, z = e.z; e.d = Math.min(e.d + 1.2, Math.max(e.d, this.paths[e.pi].len - 1.2)); this.paths[e.pi].at(e.d, e); this.ev('warp', { x, z, X: e.x, Z: e.z }); }
    if (q === 'mud') for (const h of some(3, h => !(h.mud > 0))) h.mud = 4 * less(h);
    if (q === 'eclipse') for (const h of this.heroes) h.ink = 2.6 * less(h);
    if (q === 'rush') for (const o of this.enemies) o.rush = 3;
    if (q === 'blink') { const x = e.x, z = e.z; e.d = Math.min(e.d + 1.5, Math.max(e.d, this.paths[e.pi].len - 1.2)); this.paths[e.pi].at(e.d, e); this.ev('warp', { x, z, X: e.x, Z: e.z }); for (let i = 0; i < 2; i++) this.spawn('mirror', { d: Math.max(0, e.d - 1.2 - 0.5 * i), path: e.pi }); }
    if (q === 'crystal') e.shield = Math.min(24, e.shield + 8 + (this.wave >> 1));
    if (q === 'haunt') { e.hp = Math.min(e.max, e.hp + e.max * 0.04); this.spawn('ghost', { d: Math.max(0, e.d - 0.5), path: e.pi }); }
  }
  step(dt) {
    if (this.over) return; this.cur = this.P[0]; if (!this.live && (this.offer || this.specAsk.length)) return;
    this.time += dt; if (this.stale) this.refresh();
    for (const p of this.P) { if (p.trialCd > 0 && this.started) p.trialCd -= dt; if (p.sendCd > 0) p.sendCd -= dt; if (p.ultCd > 0 && this.started) p.ultCd -= dt; } if (this.songT > 0) this.songT -= dt;
    // 둘이 할 때는 카드를 고르는 동안에도 판이 멈추지 않는다. 오래 비우면 첫 장을 대신 고른다
    if (this.live) { this.each(p => { if (p.offer) { p.offT += dt; if (p.offT > R.offerMax) { this.chooseCard(p.offer[0]); this.ev('autocard', {}); } } }); if (this.mode === 'vs' && !this.started && this.time >= VERSUS.ready) { this.started = true; this.nextWave(); } }
    if (this.started) {
      this.waveT += dt; if (this.mode === 'vs' && this.waveT > this.waveMax) { const L = this.queue, w = this.waveT; this.queue = []; this.offers(); this.nextWave(); this.queue.push(...L.map(q => ({ ...q, at: Math.max(0.2, q.at - w) }))); this.queue.sort((a, b) => a.at - b.at); } while (this.queue.length && this.queue[0].at <= this.waveT) { const q = this.queue.shift(); this.spawn(q.type, q); }
      if (!this.queue.length) {
        if (this.endWave()) { if (!this.enemies.length) return this.finish(true); }
        else if (this.mode === 'vs') { /* 때가 되면 위에서 넘어간다 */ }
        else if ((!this.enemies.length && (this.idle = (this.idle || 0) + dt) > R.waveGap) || this.waveT > this.waveMax) { this.idle = 0; if (this.live) this.offers(); else if (this.cardDue()) return this.makeOffer(); this.nextWave(); }
      }
    }
    if (this.mod === 'hop' && this.started && Math.floor(this.time / 9) > Math.floor((this.time - dt) / 9)) { const L = this.enemies.filter(e => e.hp > 0 && !e.under && !e.fly && !ENEMIES[e.type].boss && e.stun <= 0 && this.left(e) > 3).sort((a, b) => this.left(a) - this.left(b) || a.id - b.id).slice(0, 3); for (const e of L) { const x = e.x, z = e.z; e.d += 1; this.paths[e.pi].at(e.d, e); this.ev('warp', { x, z, X: e.x, Z: e.z }); } }
    const gust = this.mod === 'gust' && this.started && this.time % 12 > 9; if (gust !== !!this.gusty) { this.gusty = gust; if (gust) this.ev('gust', {}); }
    for (const e of this.enemies) {
      if (e.hp <= 0) continue; const E = ENEMIES[e.type];
      if (e.burnT > 0) { e.burnT -= dt; this.hit(e, e.burn * dt, e.burnSrc, { dot: true }); if (e.burnT <= 0) e.burn = 0; }
      if (e.hp > 0 && e.poisonT > 0) { e.poisonT -= dt; this.hit(e, e.max * e.poison * dt, e.poisonSrc, { dot: true }); }
      if (e.hp <= 0) continue;
      if (e.markT > 0) e.markT -= dt; if (e.rcd > 0) e.rcd -= dt; if (e.bcd > 0) e.bcd -= dt; if (e.bub > 0) { e.bub -= dt; if (e.bub <= 0) { this.pop(e); if (e.hp <= 0) continue; } } if (e.vuln > 0) { e.vuln -= dt; if (e.vuln <= 0) e.soft = 0; } if (this.mod === 'heal') e.hp = Math.min(e.max, e.hp + e.max * (e.big ? 0.002 : 0.008) * dt);
      if (E.heal && !e.child) for (const q of this.enemies) if (q !== e && q.hp > 0 && !q.big && Math.hypot(q.x - e.x, q.z - e.z) < 1.4) q.hp = Math.min(q.max, q.hp + q.max * E.heal * dt);
      if (E.boss) this.boss(e, dt); if (e.guard > 0) e.guard -= dt;
      if (e.pcd > 0) e.pcd -= dt; if (e.rush > 0) e.rush -= dt; if (e.hot > 0) e.hot -= dt;
      if (E.drum) for (const q of this.enemies) if (q !== e && q.hp > 0 && !q.big && Math.hypot(q.x - e.x, q.z - e.z) < 1.5) q.hot = 0.25;
      if (E.dig) { e.digT = (e.digT || 0) + dt; const u = e.digT % 4.4 > 2.9 && e.stun <= 0 && this.left(e) > 1.6; if (u !== !!e.under) { e.under = u; this.ev('dig', { x: e.x, z: e.z, u }); } }
      let v = e.spd; if (e.rush > 0) v *= 1.5; if (e.hot > 0) v *= 1.35; if (gust) v *= 1.6; if (this.W.foe) v *= this.W.foe; let on = null; if (!e.fly) for (const w of this.zones[e.pi]) if (e.d >= w.a && e.d < w.b) { on = w.k; if (w.k === 'm') v *= e.big ? 0.7 : 0.55; else if (w.k === 'b') v *= e.big ? 1.45 : 1.85; else if (w.k === 'h') e.hp = Math.min(e.max, e.hp + e.max * (e.big ? 0.012 : 0.07) * dt); else if (w.k === 'g' && !(e.gates & (1 << w.i))) { e.gates |= 1 << w.i; e.shield += 3 + (this.wave >> 2); this.ev('gate', { x: e.x, z: e.z }); } else if (w.k === 'p') { const x = e.x, z = e.z; e.d = w.to + (e.d - w.a); this.paths[e.pi].at(e.d, e); this.ev('warp', { x, z, X: e.x, Z: e.z }); break; } } e.on = on;
      if (e.slowT > 0) { e.slowT -= dt; v *= 1 - e.slow; } if (e.dash > 0) { e.dash -= dt; v *= 3; } if (e.stun > 0) { e.stun -= dt; v = 0; } if (e.guard > 0) v *= 0.4;
      e.v = v; e.d += v * dt; const P = (e.fly ? this.air : this.paths)[e.pi]; P.at(e.d, e); const l = Math.hypot(e.dx, e.dz) || 1; e.x += -e.dz / l * e.off; e.z += e.dx / l * e.off;
      if (e.d >= P.len) { e.hp = 0; e.dead = true; const c = E.boss ? (e.mini ? 7 : 10) : e.type === 'spirit' ? 3 : e.elite ? 4 : 1; this.lives = Math.max(0, this.lives - c); this.stats.leaks += c; this.ev('leak', { id: e.id, n: c, x: e.x, z: e.z }); if (this.lives <= 0) { this.finish(false); break; } }
    }
    if (this.tws.length && this.started && !this.over) for (const T of this.tws) this.towerStep(T, dt);
    for (const h of this.heroes) { if (h.ink > 0) h.ink -= dt; if (h.mud > 0) h.mud -= dt; if (h.frozen > 0) { h.frozen -= dt; continue; } h.cd -= dt; if (h.cd <= 0) this.by(h, () => { h.cd = this.attack(h) ? (this.has(h, 11) && this.r() < 0.22 ? 0.12 : 1 / this.rateOf(h)) : 0.08; }); }
    for (const s of this.shots) { if (s.kind === 'star') { s.fall -= dt; if (s.fall <= 0) { s.done = true; this.by(s.h, () => this.land(s)); } continue; } if (s.e.hp > 0) { s.tx = s.e.x; s.tz = s.e.z; } const dx = s.tx - s.x, dz = s.tz - s.z, l = Math.hypot(dx, dz), m = s.v * dt; if (l <= m) { s.done = true; s.x = s.tx; s.z = s.tz; this.by(s.h, () => this.land(s)); } else { s.x += dx / l * m; s.z += dz / l * m; } }
    if (this.fields.length || this.rolls.length) this.roam(dt);
    if (this.meteors?.length) { for (const m of this.meteors) { m.t -= dt; if (m.t <= 0) { this.ev('impact', { x: m.x, z: m.z }); for (const e of this.enemies) if (e.hp > 0 && Math.hypot(e.x - m.x, e.z - m.z) < 1.35) { e.under = false; this.hit(e, m.d, { kind: 'star', o: m.o }, {}); if (!e.big) e.stun = 1; } } } this.meteors = this.meteors.filter(m => m.t > 0); }
    this.enemies = this.enemies.filter(e => !e.dead); this.shots = this.shots.filter(s => !s.done);
  }
  makeOffer() {
    this.cardFor = this.wave;
    const pool = CARDS.filter(c => this.n(c.id) < c.max && (!c.hero || (c.hero === 'me' ? !!this.me : this.keys.includes(c.hero) && (this.mine().some(h => this.els(h).includes(c.hero)) || this.r() < 0.4)))), out = [];
    while (out.length < 3 && pool.length) { const q = this.r(), rar = q < 0.1 + this.wave * 0.006 ? 2 : q < 0.45 ? 1 : 0; const L = pool.filter(c => c.rar === rar), c = (L.length ? L : pool)[Math.floor(this.r() * (L.length || pool.length))]; pool.splice(pool.indexOf(c), 1); out.push(c.id); }
    this.offer = out; this.offT = 0; this.ev('offer', {});
  }
  chooseCard(id) { if (!this.offer?.includes(id)) return; this.offer = null; this.cards[id] = this.n(id) + 1; if (id === 'gate') { this.lives += 6; this.maxLives += 6; } if (id === 'shard') this.shards += 3; this.dirty(); this.ev('card', { id }); if (this.live) return; this.idle = R.waveGap; if (this.callNext) { this.callNext = false; this.nextWave(); } }
  finish(win) { this.over = { win, stars: win ? (this.lives >= this.maxLives * 0.85 ? 3 : this.lives >= this.maxLives * 0.45 ? 2 : 1) : 0, wave: this.wave }; this.ev(win ? 'win' : 'lose', {}); }
  reward() { if (!this.over) return 0; const full = 120 + 22 * this.stageIndex, b = this.endless ? this.wave * (this.rush ? 40 : 22) : this.over.win ? full * (0.7 + 0.1 * this.over.stars) : full * 0.45 * Math.max(0, this.wave - 1) / this.waves; return Math.round(b * DIFFS[this.diff].reward); }
  // 웨이브가 시작될 때 이어하기용으로 저장
  snapshot() { this.saved = { v: 2, dv: 2, stage: this.stageIndex, endless: this.endless, rush: this.rush, wx: this.wx, daily: this.daily, me: this.me, diff: this.diff, seed: this.seed, rs: this.r.state(), wave: this.wave, gold: this.gold, shards: this.shards, lives: this.lives, maxLives: this.maxLives, train: { ...this.train }, cards: { ...this.cards }, summons: this.summons, trials: this.trials, kills: this.kills, charge: this.charge, cardFor: this.cardFor || 0, trialCd: this.trialCd, ultCd: this.ultCd, relics: { ...this.relics }, kit: { tws: this.tws.map(T => [T.k, T.lv, T.cell]), tt: { ...this.tt }, tm: [...this.tm] }, heroes: this.heroes.map(h => [h.kind, h.tier, h.cell, h.spec, h.aim]) }; this.ev('snap', {}); }
  static load(s, meta, me) {
    if (s.v !== 2) s = { ...s, stage: [4, 9, 19, 24, 29, 39][s.stage] ?? 0 }; // 여섯 맵이던 때의 저장
    if (!s.dv) s = { ...s, diff: s.diff === 'hard' ? 'normal' : 'easy' }; // 난이도가 셋으로 바뀌기 전의 저장
    const g = new Sim({ stage: s.stage, endless: s.endless, diff: s.diff, meta, relics: s.relics, seed: s.seed, me: s.me || me, daily: s.daily, rush: s.rush, wx: s.wx, kit: { ...s.kit, tws: (s.kit?.tws || (s.kit?.tw ? [s.kit.tw] : [])).map(q => (Array.isArray(q) ? q[0] : q)), tm: s.kit?.tm || (s.kit?.sx ? [...HERO_KEYS, s.kit.sx] : null) } }); g.heroes = []; if (s.kit?.tws) g.setTowers(s.kit.tws.filter(q => TOWERS[q[0]])); g.nid = 1; g.r.set(s.rs);
    for (const k of ['shards', 'lives', 'maxLives', 'summons', 'trials', 'kills', 'charge', 'cardFor', 'trialCd']) g[k] = +s[k] || 0; g.ultCd = s.ultCd ?? 15; g.train = { ...g.train, ...s.train }; g.cards = { ...s.cards };
    for (const [k, t, c, sp, aim] of s.heroes) if ((k !== 'me' && HEROES[k]) || DUOS[k] || (k === 'me' && g.me)) { const h = g.add(k, t, g.cellSet.has(c) && !g.heroAt(c) && !g.towerAt(c) ? c : null, 'load'); if (!h) continue; h.spec = sp; h.aim = aim || 0; } g.r.set(s.rs); if (g.me && !g.heroes.some(h => h.kind === 'me')) { g.wave = s.wave; g.addMe(); } g.specAsk = g.heroes.filter(h => HEROES[h.kind] && h.kind !== 'me' && h.tier >= 4 && h.spec == null).map(h => h.id);
    g.wave = s.wave - 1; g.started = true; g.events = []; const w = g.wave; g.wave = 0; const gold = s.gold; g.gold = gold; g.wave = 0; g.resume(w, gold); return g;
  }
  resume(w, gold) { this.wave = 0; const ev = this.events; this.wave = w; const save = this.nextWave; this.gold = 0; this.lives = this.lives; const l = this.lives; this.nextWave(); this.gold = gold; this.lives = l; this.events = []; this.saved.gold = gold; this.saved.lives = l; }
  // ── 둘이 하기 ──
  gift() { if (this.over || this.P.length < 2) return; if (this.gold < R.gift) return this.fail('gold'); this.gold -= R.gift; const q = this.P[1 - this.cur.i]; q.gold += R.gift; this.ev('gift', { to: q.i, g: R.gift }); return true; }
  sendCost(k) { return Math.round(SENDS[k].cost * (1 + 0.08 * this.sends)); }
  // 겨루기: 금화를 내고 상대 판에 적을 보낸다
  send(k) { if (this.over || this.mode !== 'vs' || !SENDS[k] || !this.started || this.sendCd > 0) return this.fail('send'); const c = this.sendCost(k); if (this.gold < c) return this.fail('gold'); this.gold -= c; this.sends++; this.sendCd = R.sendCd; this.ev('send', { k }); return true; }
  // 상대가 보낸 적이 들어온다
  recv(k) { const S = SENDS[k]; if (!S || this.over) return; const t0 = this.waveT + 0.6; for (let i = 0; i < S.n; i++) this.queue.push({ at: t0 + i * S.gap, type: S.t, elite: S.elite, sent: true, path: i % this.paths.length }); this.queue.sort((a, b) => a.at - b.at); this.ev('recv', { k }); }
  // 친구가 나가면 남은 사람이 친구의 캐릭터와 금화를 이어받아 끝까지 한다
  takeover(i) { const a = this.P[i], b = this.P[1 - i]; if (!b || this.alone) return; this.alone = true; for (const h of this.heroes) h.o = i; a.gold += b.gold; a.shards += b.shards; b.gold = b.shards = 0; b.offer = null; a.specAsk.push(...b.specAsk.filter(q => !a.specAsk.includes(q))); b.specAsk = []; for (const k of ALL_KEYS) a.train[k] = Math.max(a.train[k], b.train[k]); for (const k in b.cards) a.cards[k] = Math.max(a.cards[k] || 0, b.cards[k]); this.cur = a; this.dirty(); }
  // 두 폰이 같은 판을 보고 있는지 견주는 값
  sign() { let h = 0; for (const e of this.enemies) h = (h + Math.round(e.hp * 16) + Math.round(e.d * 4096)) | 0; return [this.r.state(), this.nid, this.kills, this.lives, this.wave, h, ...this.P.map(p => p.gold)].join(); }
  // 판 전체를 글로 옮기고 되살린다. 서로 가리키는 것은 번호로 적는다
  dump() {
    const ref = (o, L) => (o == null ? null : L.includes(o) ? o.id : { ...o, burnSrc: undefined, poisonSrc: undefined, bubS: undefined }), base = { ...this }; for (const k of ['stage', 'paths', 'air', 'pathSet', 'cells', 'cellSet', 'zones', 'pads', 'cols', 'rows', 'r', 'cur', 'P', 'events', 'heroes', 'enemies', 'shots', 'fields', 'rolls', 'info', 'saved', 'stale']) delete base[k];
    return JSON.stringify({ base, rs: this.r.state(), P: this.P, heroes: this.heroes, enemies: this.enemies.map(e => ({ ...e, burnSrc: ref(e.burnSrc, this.heroes), poisonSrc: ref(e.poisonSrc, this.heroes), bubS: ref(e.bubS, this.heroes) })), shots: this.shots.map(q => ({ ...q, e: ref(q.e, this.enemies), h: ref(q.h, this.heroes) })), fields: this.fields.map(q => ({ ...q, h: ref(q.h, this.heroes) })), rolls: this.rolls.map(q => ({ ...q, h: ref(q.h, this.heroes) })), hasInfo: !!this.info });
  }
  static restore(t) {
    const j = JSON.parse(t), b = j.base, g = new Sim({ stage: b.stageIndex, endless: b.endless, diff: b.diff, seed: b.seed, mode: b.mode, daily: b.daily, players: j.P, rush: b.rush, wx: b.wx }); Object.assign(g, b); g.r.set(j.rs); g.P = j.P; g.cur = g.P[0]; g.heroes = j.heroes; const un = (o, L) => (o == null ? undefined : typeof o === 'number' ? L.find(q => q.id === o) : o);
    g.enemies = j.enemies; for (const e of g.enemies) { e.burnSrc = un(e.burnSrc, g.heroes); e.poisonSrc = un(e.poisonSrc, g.heroes); e.bubS = un(e.bubS, g.heroes); } g.fields = j.fields || []; g.rolls = j.rolls || []; for (const q of [...g.fields, ...g.rolls]) q.h = un(q.h, g.heroes); g.shots = j.shots; for (const q of g.shots) { q.e = un(q.e, g.enemies); q.h = un(q.h, g.heroes); } if (j.hasInfo) g.info = waveInfo(g.stage, g.wave, g.wk); g.events = []; g.stale = true; return g;
  }
}
for (const k of OWN) Object.defineProperty(Sim.prototype, k, { get() { return this.cur[k]; }, set(v) { this.cur[k] = v; } });
