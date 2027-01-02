// 저장: 이 기기(localStorage)에 두고, cloud.js가 폰의 다른 보관함과 서버에도 한 벌씩 더 둡니다.
import { HERO_KEYS, metaCost, EPISODES, RELICS, RELIC_MAX, MISSIONS, MISSION_DUST, MISSION_ALL, FEATS, FEAT_DUST, DAILY, TRAIN, TITLES, trainPrice, RULES, HARD_KEYS, HEROES, HT, cleanHt, skillPrice, cleanTeam } from './data.js';
import { DEFAULT, SLOTS, cleanLook, levelOf, ownKey, power, PRICES as LOOK_PRICES } from './look.js'; import { cleanGear, GEAR, MADE_COST, MADE_MAX, RACES, RELIC_SLOTS, SHOP_PRICES, TRAITS, cleanTowers } from './shop.js';
const PRICES = { ...LOOK_PRICES, ...SHOP_PRICES };
const KEY = 'kaun-td-v1', RUN = 'kaun-td-run-v1', mem = {}, N = EPISODES.length; // 이름을 바꿔도 예전 기록이 이어지게 열쇠는 그대로 둔다
const get = k => { try { return JSON.parse(localStorage.getItem(k)) ?? mem[k] ?? null; } catch { return mem[k] || null; } }, put = (k, v) => { mem[k] = v; try { v == null ? localStorage.removeItem(k) : localStorage.setItem(k, JSON.stringify(v)); } catch { /* 저장이 막힌 환경 */ } };
export const VER = 2; // 저장하는 모양이 바뀌면 올린다. 옛 버전 화면은 더 새로운 기록을 건드리지 않는다
const num = v => (Number.isFinite(+v) && +v > 0 ? Math.floor(+v) : 0), obj = v => (v && typeof v === 'object' ? v : {});
const zeros = () => Array(N).fill(0), DK = ['easy', 'normal', 'hard'];
// 우리 팀의 첫 순서. 건과 루리가 여섯째와 일곱째에 서고, 맨 끝 한 명은 쉰다
const TM0 = [...HERO_KEYS, 'geon', 'ruri', 'mira', 'soon'];
const blank = () => ({ v: 2, dv: 2, ver: VER, w: 0, earned: 0, lv: Object.fromEntries(HERO_KEYS.map(k => [k, 0])), hl: Object.fromEntries(HARD_KEYS.map(k => [k, 0])), hp: 0, me: { l: [...DEFAULT], on: 0, own: {}, tr: TRAIN.map(() => 0), ti: 0, g: GEAR.map(() => 0), sg: 1 }, tws: [], tm: [...TM0], rs: 0, mk: [], team: {}, mkn: 0, sh: 1, cum: {}, fe: {}, dc: { d: '', e: 0, m: '', n: 0, ok: 0 }, ht: cleanHt(null), stars: { easy: zeros(), normal: zeros(), hard: zeros() }, best: 0, bestR: 0, seen: {}, tut: 0, eq: [], day: { d: '', p: {}, got: {} }, idle: 0, bon: 0, pid: '', pal: { on: 0, at: 0 }, fr: {}, fo: {}, fg: { d: '', s: {}, g: 0 }, opt: { s: true, m: true, dmg: true, story: true, chat: true, speed: 1, diff: 'easy' } });
const PID = /^[A-Za-z0-9]{12}$/, FK = /^[A-Za-z0-9]{16}$/, UID = /^[\w-]{2,64}$/;
const OLD = [4, 9, 19, 24, 29, 39]; // 여섯 맵이던 때의 맵이 지금 몇 번째 편인지
export function clean(d) {
  const b = blank(); if (!d || typeof d !== 'object') return b; b.w = num(d.w); b.earned = num(d.earned); b.best = num(d.best); b.bestR = num(d.bestR); b.tut = num(d.tut); b.idle = num(d.idle);
  for (const k of HERO_KEYS) b.lv[k] = Math.min(RULES.metaMax, num(d.lv?.[k])); { const avg = Math.floor(HERO_KEYS.reduce((s, k) => s + b.lv[k], 0) / HERO_KEYS.length); for (const k of HARD_KEYS) b.hl[k] = Math.min(RULES.metaMax, d.hl && k in d.hl ? num(d.hl[k]) : avg + num(d.hx?.[k])); } b.hp = num(d.hp);
  b.ht = cleanHt(d.ht); for (const m of DK) { const a = Array.isArray(d.stars?.[m]) ? d.stars[m] : []; if (d.v === 2) b.stars[m] = b.stars[m].map((_, i) => Math.min(3, num(a[i]))); else OLD.forEach((e, i) => { b.stars[m][e] = Math.min(3, num(a[i])); }); }
  if (d.dv !== 2) { const { easy, normal, hard } = b.stars; b.stars = { easy: normal.map((v, i) => Math.max(v, easy[i])), normal: hard, hard: zeros() }; } // 2026년 끝날, 보통이 쉬움으로, 어려움이 보통으로 바뀌었다. 모은 별도 그대로 옮긴다
  b.me = { l: cleanLook(d.me?.l), on: d.me?.on ? 1 : 0, own: Object.fromEntries(Object.keys(obj(d.me?.own)).filter(k => PRICES[k]).map(k => [k, d.me.own[k] === 2 ? 2 : d.me.own[k] < 0 ? Math.floor(d.me.own[k]) : 1])), tr: TRAIN.map((t, i) => Math.min(t.max, num(d.me?.tr?.[i]))), ti: num(d.me?.ti), g: cleanGear(d.me?.g), sg: d.me?.sg === 0 ? 0 : 1 }; if (!d.sh && d.me?.on) for (const i of [2, 4, 7, 8, 9]) { const k = ownKey(i, b.me.l[i]); if (PRICES[k] && !b.me.own[k]) b.me.own[k] = 2; } // 별로 열던 꾸미기를 사는 것으로 바꿀 때, 입고 있던 것은 선물로 준다(2)
  b.me.g = b.me.g.map((v, i) => (v && b.me.own['g_' + GEAR[i].items[v - 1].id] ? v : 0)); b.tws = cleanTowers(d.tws ?? d.tw).filter(i => b.me.own['tw' + i]); b.rs = Math.min(RELIC_SLOTS, num(d.rs)); b.tm = cleanTeam(Array.isArray(d.tm) ? d.tm : HARD_KEYS.includes(d.sx) ? [...HERO_KEYS, d.sx, ...TM0.slice(5)] : TM0);
  b.mk = (Array.isArray(d.mk) ? d.mk : []).slice(0, MADE_MAX).map(q => ({ n: String(q?.n ?? '').replace(/[^\p{L}\p{N} _.!?~-]/gu, '').slice(0, 10), l: cleanLook(q?.l), t: TRAITS[q?.t] ? +q.t : 0 })); b.mkn = Math.max(b.mk.length, Math.min(MADE_MAX, num(d.mkn))); for (const k of [...HERO_KEYS, ...HARD_KEYS]) { const i = d.team?.[k]; if (Number.isInteger(i) && b.mk[i] && !Object.values(b.team).includes(i)) b.team[k] = i; } for (const k in FEATS) { b.cum[k] = num(d.cum?.[k]); b.fe[k] = Math.min(4, num(d.fe?.[k])); }
  const c = obj(d.dc); if (/^\d{4}-\d{2}-\d{2}$/.test(c.d) && EPISODES[c.e] && DAILY.mods.includes(c.m)) b.dc = { d: c.d, e: +c.e, m: c.m, n: num(c.n), ok: c.ok ? 1 : 0 }; else b.dc.n = num(c.n);
  for (const k of Object.keys(obj(d.seen))) if (/^[\w+]{1,20}$/.test(k)) b.seen[k] = 1;
  if (Array.isArray(d.eq)) b.eq = [...new Set(d.eq.map(Number))].filter(i => RELICS[i]).slice(0, RELIC_MAX + b.rs);
  const y = obj(d.day); if (/^\d{4}-\d{2}-\d{2}$/.test(y.d)) { b.day.d = y.d; for (const k in MISSIONS) { b.day.p[k] = num(y.p?.[k]); if (y.got?.[k]) b.day.got[k] = 1; } if (y.got?.all) b.day.got.all = 1; }
  // 선물로 받은 별가루(bon)는 레벨에 들어가지 않는다. fr 친구, fo 보낸 신청, fg 오늘 주고받은 선물 (pals.js)
  b.bon = Math.min(1e8, num(d.bon)); b.pid = PID.test(d.pid || '') ? d.pid : ''; b.pal = { on: d.pal?.on ? 1 : 0, at: num(d.pal?.at) }; for (const [p, f] of Object.entries(obj(d.fr)).slice(0, 300)) if (PID.test(p) && FK.test(f?.k || '') && !(f.x && Date.now() - num(f.at) > 90 * 864e5)) b.fr[p] = { k: f.k, u: (Array.isArray(f.u) ? f.u : []).filter(u => UID.test(u)).slice(-4), n: [num(f.n?.[0]) % 100, num(f.n?.[1]) % 100], at: num(f.at), ...(num(f.gd) ? { gd: num(f.gd) } : {}), ...(f.x ? { x: 1 } : {}) };
  for (const [u, f] of Object.entries(obj(d.fo)).slice(0, 60)) if (UID.test(u) && FK.test(f?.k || '')) b.fo[u] = { k: f.k, c: /^[A-Z2-9]{6}$/.test(f.c || '') ? f.c : '', at: num(f.at) }; if (/^\d{8}$/.test(d.fg?.d || '')) { b.fg = { d: d.fg.d, s: {}, g: Math.min(99, num(d.fg.g)) }; for (const p of Object.keys(obj(d.fg.s)).slice(0, 100)) if (PID.test(p)) b.fg.s[p] = 1; }
  b.opt = { s: d.opt?.s !== false, m: d.opt?.m !== false, dmg: d.opt?.dmg !== false, story: d.opt?.story !== false, chat: d.opt?.chat !== false, rank: d.opt?.rank === true, speed: [1, 2, 3].includes(d.opt?.speed) ? d.opt.speed : 1, diff: d.dv !== 2 ? (d.opt?.diff === 'hard' ? 'normal' : 'easy') : DK.includes(d.opt?.diff) ? d.opt.diff : 'easy' }; return b;
}
// 읽을 수 없게 깨진 기록은 지우지 않고 따로 둔다. 빈 기록은 적지 않는다
const raw = () => { try { return localStorage.getItem(KEY); } catch { return null; } }, read = t => { try { return JSON.parse(t); } catch { return null; } };
let last = raw(), src = read(last), newer = num(src?.ver) > VER; if (last && !src) try { localStorage.setItem(KEY + '-bad', last); } catch { /* 저장이 막힌 곳 */ }
const write = () => { if (newer) return; const t = JSON.stringify(data); try { localStorage.setItem(KEY, t); last = t; } catch { /* 저장이 막혔거나 꽉 찬 곳: 다른 보관함과 서버에는 남는다 */ } };
export const data = clean(src); if (src) write();
export const isNew = () => !data.earned, stale = () => newer;
export const spent = () => { let s = data.hp; for (const k of HERO_KEYS) for (let i = 0; i < data.lv[k]; i++) s += metaCost(i); TRAIN.forEach((t, i) => { for (let l = 0; l < data.me.tr[i]; l++) s += trainPrice(i, l); }); for (const k in data.me.own) { const v = data.me.own[k]; if (v !== 2) s += v < 0 ? -v : PRICES[k] || 0; } for (let i = 0; i < data.mkn; i++) s += MADE_COST[i]; for (const k in HT) HT[k].forEach(([q], i) => { for (let l = 0; l < data.ht[k][i]; l++) s += skillPrice(q, l); }); return s; };
// 건, 미라, 순, 루리는 저마다 따로 키운다(hl). 예전에 함께 오르던 레벨은 그대로 두고, 여기에 쓴 별가루는 hp에 모아 둔다
export const heroLv = k => (k in data.hl ? data.hl[k] : data.lv[k]);
// 판에 넘기는 친구들의 레벨. ht는 친구마다 따로 훈련한 능력
export const allLv = () => ({ ...Object.fromEntries([...HERO_KEYS, ...HARD_KEYS].map(k => [k, heroLv(k)])), ht: cleanHt(data.ht) });
export const canSkill = (k, i) => data.ht[k][i] < HT[k][i][2] && dust() >= skillPrice(HT[k][i][0], data.ht[k][i]);
export function skillUp(k, i) { if (!canSkill(k, i)) return false; data.ht[k][i]++; save(); return true; }
export const canRaise = k => heroLv(k) < RULES.metaMax && dust() >= metaCost(heroLv(k));
export function raise(k) { if (!canRaise(k)) return false; if (k in data.hl) { data.hp += metaCost(heroLv(k)); data.hl[k]++; } else data.lv[k]++; save(); return true; }
export const dust = () => Math.max(0, data.earned + data.bon - spent());
// 어느 난이도로든 깬 편 바로 다음까지 열린다. 열린 편은 세 난이도를 모두 고를 수 있다
export const won = i => Math.max(data.stars.easy[i], data.stars.normal[i], data.stars.hard[i]);
export const reach = () => { for (let i = N - 1; i >= 0; i--) if (won(i)) return Math.min(N - 1, i + 1); return 0; };
export const canPlay = i => i <= reach();
export const allStars = () => DK.reduce((s, m) => s + data.stars[m].reduce((a, b) => a + b, 0), 0), STARS_MAX = N * 9;
export const level = () => levelOf(data.earned);
// 내 캐릭터가 판에서 쓰는 값: 공격, 특기, 레벨
export const who = () => ({ star: allStars(), lv: level(), own: data.me.own }), look = () => cleanLook(data.me.l, who()), meConf = () => ({ ...power(look()), lv: level(), tr: [...data.me.tr], g: [...data.me.g] });
// 그 자리에 선 친구의 이름. 직접 만든 친구가 서 있으면 그 이름
export const uname = k => (data.team[k] != null && data.mk[data.team[k]].n) || HEROES[k].name;
// 보이는 장비. 끄면 능력은 그대로 두고 모습만 감춘다
export const gearOn = () => (data.me.sg ? data.me.g : null), relicMax = () => RELIC_MAX + data.rs;
// 판에 함께 가는 것: 탑들, 우리 팀의 순서, 직접 만든 친구의 성격
export const kit = () => ({ tws: [...data.tws], tm: [...data.tm], tt: Object.fromEntries(Object.entries(data.team).map(([k, i]) => [k, data.mk[i].t])) });
export const chapterStars = (c, m) => data.stars[m].slice(c * 5, c * 5 + 5).reduce((a, b) => a + b, 0);
// 유물 단계: 두목을 이기면 1, 다섯 편을 모두 별 셋으로 깨면(난이도는 아무거나) 2, 보통으로 다 깨면 3
export const relicLv = c => { const L = [0, 1, 2, 3, 4].map(k => c * 5 + k); if (!won(L[4])) return 0; return 1 + L.every(i => won(i) > 2) + L.every(i => data.stars.normal[i] > 0 || data.stars.hard[i] > 0); };
export const relics = () => Object.fromEntries(data.eq.filter(i => relicLv(i)).map(i => [i, relicLv(i)]));

// ── 오늘의 임무와 별등대 창고 ──
const day = () => { const d = new Date(); return `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, '0')}-${String(d.getDate()).padStart(2, '0')}`; };
export function today() { const d = day(); if (data.day.d !== d) data.day = { d, p: {}, got: {} }; let s = [...d].reduce((a, c) => (a * 31 + c.charCodeAt(0)) >>> 0, 7); const L = Object.keys(MISSIONS), out = []; while (out.length < 3) { s = (Math.imul(s, 1103515245) + 12345) >>> 0; out.push(L.splice((s >>> 8) % L.length, 1)[0]); } return out; }
export function count(k, n = 1) { if (FEATS[k]) data.cum[k] = (data.cum[k] || 0) + n; if (!today().includes(k)) return false; const M = MISSIONS[k], o = data.day.p[k] || 0; if (o >= M.n) return false; data.day.p[k] = Math.min(M.n, o + n); return data.day.p[k] >= M.n; }
export const ready = k => (k === 'all' ? today().every(m => data.day.got[m]) : (data.day.p[k] || 0) >= MISSIONS[k].n) && !data.day.got[k];
export function claim(k) { today(); if (!ready(k)) return 0; data.day.got[k] = 1; const r = k === 'all' ? MISSION_ALL : MISSION_DUST; data.earned += r; save(); return r; }
export const IDLE_MAX = 8; export const idleRate = () => 12 + 3 * data.stars.normal.filter((_, i) => won(i)).length;
export function idleDust() { const now = Date.now(); if (!data.idle || data.idle > now) { data.idle = now; write(); } return Math.floor(Math.min(IDLE_MAX, (now - data.idle) / 36e5) * idleRate()); }
export function claimIdle() { const r = idleDust(); if (r < 1) return 0; data.idle = Date.now(); data.earned += r; save(); return r; }
// ── 업적과 오늘의 도전 ──
export const featNow = k => (k === 'star' ? allStars() : k === 'night' ? data.best : k === 'daily' ? data.dc.n : data.cum[k] || 0), featReady = k => (data.fe[k] || 0) < 4 && featNow(k) >= FEATS[k].n[data.fe[k] || 0];
export const titleOk = i => !!TITLES[i] && (TITLES[i][1] === 'lv' ? level() : featNow(TITLES[i][1])) >= TITLES[i][2], title = () => TITLES[titleOk(data.me.ti) ? data.me.ti : 0][0];
export function claimFeat(k) { if (!FEATS[k] || !featReady(k)) return 0; const r = FEAT_DUST[data.fe[k] || 0]; data.fe[k] = (data.fe[k] || 0) + 1; data.earned += r; save(); return r; }
export function daily() { const d = day(); if (data.dc.d !== d) { let s = [...d].reduce((a, c) => (a * 33 + c.charCodeAt(0)) >>> 0, 11); const r = n => { s = (Math.imul(s, 1103515245) + 12345) >>> 0; return (s >>> 8) % n; }, e = r(Math.max(3, Math.min(N, reach()))), L = DAILY.mods.filter(m => m !== EPISODES[e].mod); data.dc = { ...data.dc, d, e, m: L[r(L.length)], ok: 0 }; } return data.dc; }
export function dailyDone() { const c = daily(); if (c.ok) return 0; c.ok = 1; c.n++; return DAILY.dust; }
export const gifts = () => today().filter(ready).length + Object.keys(FEATS).filter(featReady).length + (ready('all') ? 1 : 0) + (idleDust() >= idleRate() ? 1 : 0);

// 두 기록을 합친다. 레벨, 별, 산 물건은 늘 더 많이 간 쪽을 남기고, 팀과 옷차림은 밑바탕이 되는 쪽을 따른다
function merge(d) {
  data.bon = Math.max(data.bon, d.bon); data.pid = data.pid || d.pid; if (d.pal.at > data.pal.at) data.pal = d.pal;
  for (const p in d.fr) { const a = data.fr[p], b = d.fr[p]; if (!a) data.fr[p] = b; else if (a.x || b.x) { if (b.at > a.at) data.fr[p] = b; } else { a.u = [...new Set([...a.u, ...b.u])].slice(-4); a.at = Math.max(a.at, b.at); if (b.gd > (a.gd || 0)) a.gd = b.gd; if (b.k < a.k) a.k = b.k; } } const tied = new Set(Object.values(data.fr).flatMap(f => (f.x ? [] : f.u))); for (const u in d.fo) data.fo[u] ||= d.fo[u]; for (const u in data.fo) if (tied.has(u)) delete data.fo[u]; if (d.fg.d > data.fg.d) data.fg = d.fg; else if (d.fg.d === data.fg.d) { Object.assign(data.fg.s, d.fg.s); data.fg.g = Math.max(data.fg.g, d.fg.g); }
  data.earned = Math.max(data.earned, d.earned); data.best = Math.max(data.best, d.best); data.tut = Math.max(data.tut, d.tut); { const { own, tr } = data.me; if (d.me.on && !data.me.on) data.me = { ...d.me }; data.me.own = { ...d.me.own, ...own }; data.me.tr = tr.map((v, i) => Math.max(v, d.me.tr[i])); data.me.ti = data.me.ti || d.me.ti; if (!data.me.g.some(Boolean)) data.me.g = d.me.g; } if (!data.tws.length) data.tws = d.tws; if (data.tm.join() === TM0.join()) data.tm = d.tm; data.bestR = Math.max(data.bestR, d.bestR); data.rs = Math.max(data.rs, d.rs); if (!data.mk.length && d.mk.length) { data.mk = d.mk; data.team = d.team; } data.mkn = Math.max(data.mkn, d.mkn); for (const k in FEATS) { data.cum[k] = Math.max(data.cum[k] || 0, d.cum[k] || 0); data.fe[k] = Math.max(data.fe[k] || 0, d.fe[k] || 0); } if (d.dc.d > data.dc.d || (d.dc.d === data.dc.d && d.dc.n > data.dc.n)) data.dc = d.dc; data.idle = Math.max(data.idle, d.idle); for (const k of HERO_KEYS) data.lv[k] = Math.max(data.lv[k], d.lv[k]); for (const k of HARD_KEYS) data.hl[k] = Math.max(data.hl[k], d.hl[k]); data.hp = Math.max(data.hp, d.hp); for (const k in HT) data.ht[k] = data.ht[k].map((v, i) => Math.max(v, d.ht[k][i])); for (const m of DK) data.stars[m] = data.stars[m].map((v, i) => Math.max(v, d.stars[m][i])); Object.assign(data.seen, d.seen); if (!data.eq.length) data.eq = d.eq; if (d.day.d > data.day.d) data.day = d.day; else if (d.day.d === data.day.d) { for (const k in MISSIONS) data.day.p[k] = Math.max(data.day.p[k] || 0, d.day.p[k] || 0); Object.assign(data.day.got, d.day.got); }
}
export function join(d, base) { // base가 참이면 d를 밑바탕으로 삼는다
  const w = Math.max(data.w, d.w); if (base ?? d.earned > data.earned) { const mine = clean(JSON.parse(JSON.stringify(data))), opt = isNew() ? d.opt : data.opt; Object.assign(data, d, { opt }); d = mine; } merge(d); data.w = w;
}
// 같은 게임을 두 곳에서 열어 두었을 때, 다른 쪽이 적은 것을 먼저 합친다
export function peek() { const t = raw(); if (!t || t === last) return false; const o = read(t); last = t; if (!o) return false; if (num(o.ver) > VER) { newer = true; return false; } join(clean(o)); return true; }
let cloud = null, timer = 0; export let synced = false; export const on = { save: null };
export function save() { peek(); data.w++; write(); on.save?.(); if (cloud) { clearTimeout(timer); timer = setTimeout(() => cloud.set(JSON.parse(JSON.stringify(data))).catch(() => {}), 1500); } }
export const run = { get: () => get(RUN), set: v => put(RUN, v) };
export async function connect(changed) { // 두 기기의 기록을 합칠 때는 늘 더 멀리 간 쪽을 남긴다
  try { const [db, user] = await Promise.all([window.claude?.use?.('db'), window.claude?.use?.('user')]); if (!db || !user) return; const id = await user.id(); if (!id) return; const doc = db.doc('data/users/' + id + '/save'); const snap = await doc.get(); if (!snap.exists && snap.metadata?.fromCache) return;
    if (snap.exists) join(clean(snap.data()));
    cloud = doc; synced = true; save(); changed?.(); } catch { /* 계정 저장이 안 되면 이 기기에만 둔다 */ } }
