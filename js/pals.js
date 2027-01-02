// 친구: 친구 코드로 맺고, 서로의 레벨과 모습을 보고, 같이 하자고 부르고, 하루 한 번 별가루를 보냅니다.
// 서버에 줄을 이어 두지 않고 몇 초마다 한 번씩 묻습니다(net.once). 내 카드는 friends/나/친구 에 적어서 그 친구만 읽습니다.
// 사람은 pid로 알아봅니다. 폰을 바꾸거나 기록을 되찾으면 익명 번호(uid)가 달라지지만, 둘만 아는 열쇠(k)로 저절로 다시 이어집니다.
import { _t } from './i18n.js';
import { NETV, nickName, tidyId } from './net.js'; import { blocked, guard, links } from './chat.js'; import { gearOf, lookOf } from './duo.js';
import { data, save, level, allStars, look, titleOk } from './save.js'; import { EPISODES, HERO_KEYS, TITLES, epLabel } from './data.js'; import * as snd from './audio.js'; import { $, icon, I3 } from './ui.js';
const AB = 'ABCDEFGHJKLMNPQRSTUVWXYZ23456789', CODE = /^[A-HJ-NP-Z2-9]{6}$/, PID = /^[A-Za-z0-9]{12}$/, KEY = /^[A-Za-z0-9]{16}$/, UID = /^[\w-]{2,64}$/, LS = 'kong-pals';
export const GIFT = 30, GIFT_MAX = 10, MAX = 50; const ON = 16e4, TS = { '.sv': 'timestamp' };
const rs = (n, A = AB + 'abcdefghijkmnopqrstuvwxyz') => [...crypto.getRandomValues(new Uint32Array(n))].map(v => A[v % A.length]).join('');
const num = (v, m = 1e6) => Math.max(0, Math.min(m, Math.floor(+v) || 0)), ymd = (d = new Date()) => `${d.getFullYear()}${String(d.getMonth() + 1).padStart(2, '0')}${String(d.getDate()).padStart(2, '0')}`;
const nickOf = n => { const a = [num(n?.[0], 99), num(n?.[1], 99)], t = typeof n?.[2] === 'string' ? tidyId(n[2]) : ''; return t ? [...a, t] : a; };
// 서버에서 온 카드는 아는 칸만, 아는 모양으로만 받는다
export const tidyCard = c => (c && typeof c === 'object' && PID.test(c.p || '') ? { p: c.p, k: KEY.test(c.k || '') ? c.k : '', n: nickOf(c.n), lv: num(c.lv, 9999) || 1, st: num(c.st, 9999), b: num(c.b, 9999), br: num(c.br, 9999), ti: TITLES[c.ti] ? +c.ti : 0, l: lookOf(c), g: gearOf(c), s: num(c.s, 2), at: num(c.at, 1e14) } : null);

export class Pals {
  constructor(G) { let o = null; try { o = JSON.parse(localStorage.getItem(LS)); } catch { /* 저장이 막힌 곳 */ } this.G = G; this.me = o?.me || ''; this.code = o?.code || ''; this.link = o?.link || {}; this.cards = o?.cards || {}; this.req = {}; this.gift = []; this.called = {}; this.mode = 'list'; this.by = 'st'; this.pics = new Map(); this.jobs = []; this.t = { in: 0, card: 0, beat: 0, gift: 0 }; this.rest = 0; this.bad = 0; this.typed = ''; }
  get U() { return this.G.U; }
  get net() { return this.G.F.net; }
  get can() { return !window.claude && /^http/.test(location.protocol); }
  get on() { return this.can && !!data.pal.on; }
  get busyTab() { return !this.G.sim && (this.U.tab === 'pal' || !!this.net.code); }
  keep() { try { localStorage.setItem(LS, JSON.stringify({ me: this.me, code: this.code, link: this.link, cards: this.cards })); } catch { /* 저장이 막힌 곳 */ } }
  api(m, p, b, fast) { return this.net.once(m, p, b, fast); }
  // 친구 한 사람에 폰이 여럿이면 가장 최근에 켠 폰의 카드를 쓴다
  get list() { return Object.entries(data.fr).filter(([, f]) => !f.x).map(([p, f]) => { const c = f.u.filter(u => this.cards[u]).map(u => ({ u, ...this.cards[u] })).sort((a, b) => b.at - a.at)[0]; return { p, f, c, u: c?.u || f.u.at(-1), n: c?.n || f.n, on: !!c && c.s > 0 && Date.now() - c.at < ON, ok: !!c && this.link[c.u] === 2 }; }).sort((a, b) => b.on - a.on || (b.c?.at || 0) - (a.c?.at || 0)); }
  // 아직 내 쪽에서 잇지 않은 친구 폰이 있는지(기록을 막 되찾았을 때), 답을 기다리는 친구가 있는지
  get newUid() { return Object.values(data.fr).some(f => !f.x && f.u.some(u => !this.link[u])) || Object.keys(data.fo).some(u => !this.link[u]); }
  get waiting() { return Object.values(this.link).includes(1); }
  find(p) { return this.list.find(q => q.p === p); }
  of(u) { return Object.keys(data.fr).find(p => !data.fr[p].x && data.fr[p].u.includes(u)); }
  get reqs() { const s = new Set(); return Object.entries(this.req).filter(([, c]) => !s.has(c.p) && s.add(c.p)).slice(0, 30); }
  get badge() { return this.on ? this.reqs.length + (this.gift.length && this.left > 0 ? 1 : 0) : 0; }
  get today() { const d = ymd(); if (data.fg.d !== d) data.fg = { d, s: {}, g: 0 }; return data.fg; }
  get left() { return GIFT_MAX - this.today.g; }
  card(k, s = this.G.sim ? 2 : 1) { return { p: data.pid, k, n: this.G.F.mine, lv: level(), st: allStars(), b: data.best, br: data.bestR, ti: titleOk(data.me.ti) ? data.me.ti : 0, me: { l: look(), g: data.me.g, sg: data.me.sg }, s, at: TS }; }

  // ── 시간표 ──
  boot() {
    const q = (new URLSearchParams(location.search).get('f') || '').toUpperCase(); if (q) try { history.replaceState(null, '', location.pathname); } catch { /* 주소를 못 바꾸는 곳 */ }
    if (!this.can) return; if (CODE.test(q)) { this.want = q; this.U.tab = 'pal'; this.U.home(); if (this.on) setTimeout(() => this.ask1(), 1700); }
    setInterval(() => this.tick(), 3000); setTimeout(() => this.tick(), 4500); document.addEventListener('visibilitychange', () => { if (document.hidden) { if (this.on && this.me) this.beat(0, true).catch(() => {}); } else { this.t.in = this.t.beat = 0; this.tick(); } }); addEventListener('online', () => { this.rest = 0; this.tick(); });
  }
  async tick() {
    const now = Date.now(), t = this.t; if (!this.on || document.hidden || this.busy || now < this.rest) return; const sim = !!this.G.sim, near = this.busyTab; this.busy = 1;
    try {
      if (!this.code || !this.net.uid || this.me !== this.net.uid) await this.setup(); if (now - t.in > (near ? 6000 : sim ? 45000 : 20000)) { t.in = now; await this.inbox(); } if (now - t.card > (near ? 15000 : sim ? 6e5 : this.newUid ? 5000 : now - (this.sentAt || 0) < 6e5 && this.waiting ? 12000 : 3e5)) { t.card = now; await this.people(); }
      if (now - t.beat > 60000) { t.beat = now; await this.beat(); } if (!sim && now - t.gift > 60000) { t.gift = now; await this.gifts(); } await this.uncall(); this.bad = 0; this.err = '';
    } catch (e) { this.bad++; this.err = e.message; console.warn('pals', e.message); this.rest = Date.now() + Math.min(3e5, 4000 * 2 ** this.bad); } finally { this.busy = 0; } this.paint();
  }
  soon() { if (!this.on) return; this.t.beat = 0; clearTimeout(this.sn); this.sn = setTimeout(() => this.tick(), 1500); }

  // ── 내 코드 ──
  async setup() {
    const me = await this.net.login(); if (this.me !== me) { this.me = me; this.code = ''; this.link = {}; this.t.card = 0; } if (!data.pid) { data.pid = rs(12); save(); } if (this.code) return;
    const p = await this.api('GET', 'profiles/' + me); if (p?.kt && CODE.test(p.c || '') && (await this.api('GET', 'codes/' + p.c)) === me) this.code = p.c;
    for (let i = 0; i < 6 && !this.code; i++) { const c = rs(6, AB); if (await this.api('GET', 'codes/' + c)) continue; try { await this.api('PUT', 'codes/' + c, me); } catch (e) { if (e.message !== 'deny') throw e; continue; } await this.api('PUT', 'profiles/' + me, { n: '-', off: 1, nf: 1, kt: 1, c }); this.code = c; } if (!this.code) throw new Error('code'); this.keep();
  }

  // ── 맺고 끊기 ──
  async send(u, k) { await this.api('PUT', `friends/${this.me}/${u}`, this.card(k)); try { await this.api('PUT', `requests/${u}/${this.me}`, this.card(k)); } catch (e) { await this.api('DELETE', `friends/${this.me}/${u}`).catch(() => {}); throw e; } this.link[u] = 1; this.sentAt = Date.now(); this.keep(); }
  async cut(u) { const me = this.me; for (const p of [`friends/${me}/${u}`, `friends/${u}/${me}`, `requests/${u}/${me}`, `invites/${u}/${me}`]) await this.api('DELETE', p).catch(e => { if (e.message !== 'deny') throw e; }); delete this.link[u]; delete this.cards[u]; this.keep(); }
  tie(u, c) { // 이어진 친구를 적는다. 두 사람의 열쇠가 다르면 둘 다 앞선 글자 쪽을 쓴다
    const k0 = data.fo[u]?.k; delete data.fo[u]; let f = data.fr[c.p]; if (!f || f.x) f = data.fr[c.p] = { k: k0 || c.k, u: [], n: c.n.slice(0, 2), at: Date.now() }; if (c.k && c.k !== f.k) f.k = [c.k, f.k].sort()[0]; if (!f.u.includes(u)) f.u = [...f.u, u].slice(-4); f.n = c.n.slice(0, 2); this.cards[u] = c; this.link[u] = 2; this.keep(); return f;
  }
  async yes(u, c) { const f = this.tie(u, c); delete this.req[u]; save(); await this.api('PUT', `friends/${this.me}/${u}`, this.card(f.k)); await this.api('DELETE', `requests/${this.me}/${u}`); }
  async add(text) {
    const c = String(text || '').toUpperCase().replace(/[^A-Z0-9]/g, ''), no = m => { snd.play('fail'); this.U.toast(m, 2800); return false; }; if (!CODE.test(c)) return no(_t('친구 코드는 여섯 글자예요. 다시 봐 주세요.')); if (c === this.code) return no(_t('이건 내 코드예요. 친구의 코드를 적어 주세요.')); if (this.list.length + Object.keys(data.fo).length >= MAX) return no(_t`친구는 ${MAX}명까지 맺을 수 있어요.`);
    try {
      if (!this.code) await this.setup(); const u = await this.api('GET', 'codes/' + c), p = u && UID.test(u) ? await this.api('GET', 'profiles/' + u) : null; if (!p) return no(_t('그 코드를 쓰는 친구가 없어요.')); if (!p.kt) return no(_t('콩타워 코드가 아니에요. 친구의 콩타워 친구 화면에 있는 코드를 적어 주세요.')); if (this.of(u)) return no(_t('이미 친구예요.')); if (blocked.has(u)) return no(_t('차단한 친구예요. 설정에서 차단을 풀고 다시 해 주세요.'));
      if (this.req[u]) { const n = nickName(this.req[u].n); await this.yes(u, this.req[u]); snd.play('merge', 4); this.U.toast(_t`${n} 친구와 이어졌어요!`, 2600); this.paint(); return true; }
      if (!data.fo[u]) data.fo[u] = { k: rs(16), c, at: Date.now() }; save(); try { await this.send(u, data.fo[u].k); } catch (e) { delete data.fo[u]; save(); throw e; } snd.play('merge', 3); this.U.toast(_t('친구 신청을 보냈어요! 친구가 수락하면 이어져요.'), 2800); this.t.card = Date.now() - 9000; this.paint(); return true;
    } catch (e) { console.warn('add', e.message); return no(e.message === 'deny' ? _t('이 친구에게는 신청할 수 없어요.') : _t('인터넷을 확인하고 다시 해 주세요.')); }
  }
  async accept(u) { const c = this.req[u]; if (!c) return; if (this.list.length >= MAX) return this.U.toast(_t`친구는 ${MAX}명까지 맺을 수 있어요.`, 2600); try { await this.yes(u, c); snd.play('merge', 4); this.U.toast(_t`${nickName(c.n)} 친구와 이어졌어요!`, 2600); } catch (e) { console.warn('accept', e.message); this.U.toast(_t('인터넷을 확인하고 다시 해 주세요.'), 2600); } this.paint(); }
  async decline(u) { const p = this.req[u]?.p; for (const [q, c] of Object.entries(this.req)) if (c.p === p) { delete this.req[q]; await this.cut(q).catch(() => {}); await this.api('DELETE', `requests/${this.me}/${q}`).catch(() => {}); } this.paint(); }
  async drop(p) { const f = data.fr[p]; if (!f || f.x) return; f.x = 1; f.at = Date.now(); save(); this.paint(); for (const u of f.u) await this.cut(u).catch(() => {}); }
  async cancel(u) { delete data.fo[u]; save(); this.paint(); await this.cut(u).catch(() => {}); }
  onBlock(u) { if (!this.on || !this.me) return; this.api('PUT', `blocks/${this.me}/${u}`, true).catch(() => {}); const p = this.of(u); if (p) this.drop(p); else { delete this.req[u]; this.cut(u).catch(() => {}); this.api('DELETE', `requests/${this.me}/${u}`).catch(() => {}); } this.paint(); }
  unblock() { if (this.on && this.me) this.api('DELETE', 'blocks/' + this.me).catch(() => {}); }

  // ── 받은 것 ── 신청과 초대
  async inbox() {
    const me = this.me, R = await this.api('GET', 'requests/' + me) || {}, I = await this.api('GET', 'invites/' + me) || {}, req = {};
    for (const [u, v] of Object.entries(R).slice(0, 60)) { const c = UID.test(u) ? tidyCard(v) : null; if (!c?.k || blocked.has(u) || c.p === data.pid) { await this.api('DELETE', `requests/${me}/${u}`); continue; } const f = data.fr[c.p], again = f && !f.x && f.k === c.k; if (again || data.fo[u]) { await this.yes(u, c); if (!again) this.hi(c.n); } else req[u] = c; }
    if (Object.keys(req).some(u => !this.req[u]) && !this.G.sim) snd.play('card'); this.req = req; let inv = null;
    for (const [u, v] of Object.entries(I).slice(0, 20)) { const p = this.of(u), c = String(v?.c || ''), r = p && !blocked.has(u) && /^\d{6}$/.test(c) ? await this.api('GET', 'rooms/KT-R-' + c) : null; if (!r || r.h !== u || r.gu || r.st !== 'wait') { await this.api('DELETE', `invites/${me}/${u}`); continue; } inv = { u, p, c, m: r.m === 'vs' ? 'vs' : 'coop', e: EPISODES[r.e] ? r.e : 0 }; }
    this.inv = inv; if (inv) this.ring();
  }
  hi(n) { snd.play('merge', 4); this.U.toast(_t`${nickName(n)} 친구와 이어졌어요!`, 2800); }
  ring() { // 같이 하자는 초대. 판을 하는 중이면 알리기만 하고, 첫 화면에 오면 묻는다
    const v = this.inv, id = v.u + v.c, n = nickName(this.find(v.p)?.n); if (this.rang === id) return; if (this.G.sim) { if (this.told !== id) { this.told = id; snd.play('card'); this.U.toast(_t`${n} 친구가 같이 하재요! 판을 마치면 들어갈 수 있어요.`, 3600); } return; } if (this.U.open || this.net.code || this.G.F.moving || !$('#maker').hidden || !$('#prof').hidden || $('#load')) return; this.rang = id; snd.play('lucky');
    this.U.modal(_t`<h2>${n} 친구가 불러요!</h2><div class="palw"><img alt="" src="${this.pic(this.find(v.p), 0)}"></div><p>${v.m === 'vs' ? _t('겨루기 한 판 하재요.') : _t`${epLabel(v.e)} ${EPISODES[v.e].name}에서 같이 등대를 지키재요.`}</p><button class="btn big sheen" data-a="y"><b>같이 하기</b></button><button class="btn plain" data-a="n">나중에</button>`, m => this.U.click(m, a => { this.U.modal(); this.api('DELETE', `invites/${this.me}/${v.u}`).catch(() => {}); if (a !== 'y') return; this.U.tab = 'duo'; this.U.home(); this.G.F.join(v.c); }));
  }

  // ── 친구 카드 ──
  async people() {
    const me = this.me, get = p => this.api('GET', p); let ch = false;
    for (const u of Object.keys(this.link)) if (!this.of(u) && !data.fo[u]) await this.cut(u); // 끊은 친구의 자리를 치운다
    for (const u of Object.keys(data.fo)) { // 보낸 신청: 신청이 먼저 지워지므로, 신청을 본 다음에 카드를 본다
      if (!this.link[u]) { try { await this.send(u, data.fo[u].k); } catch (e) { if (e.message !== 'deny') throw e; delete data.fo[u]; ch = true; } continue; }
      const wait = await get(`requests/${u}/${me}`), c = tidyCard(await get(`friends/${u}/${me}`)); if (!data.fo[u]) continue; if (c) { this.tie(u, c); ch = true; this.hi(c.n); } else if (!wait) { delete data.fo[u]; ch = true; await this.cut(u); }
    }
    for (const p of Object.keys(data.fr)) for (const u of [...(data.fr[p]?.x ? [] : data.fr[p]?.u || [])]) {
      let wait = true, c = null; if (!this.link[u]) { try { await this.send(u, data.fr[p].k); continue; } catch (e) { if (e.message !== 'deny') throw e; wait = false; } } else { if (this.link[u] === 1) wait = !!(await get(`requests/${u}/${me}`)); else wait = false; c = tidyCard(await get(`friends/${u}/${me}`)); }
      const f = data.fr[p]; if (!f || f.x || !f.u.includes(u)) continue;
      if (c) { this.cards[u] = c; this.link[u] = 2; if (c.k && c.k !== f.k) { f.k = [c.k, f.k].sort()[0]; ch = true; } if (f.n.join() !== c.n.slice(0, 2).join()) { f.n = c.n.slice(0, 2); ch = true; } if (c.p !== p) { const o = data.fr[c.p]; data.fr[c.p] = o && !o.x ? { ...o, u: [...new Set([...o.u, ...f.u])].slice(-4) } : { ...f, at: Date.now() }; data.fr[p] = { ...f, u: [], x: 1, at: Date.now() }; ch = true; break; } } // 친구가 다른 기록을 불러왔다
      else if (!wait) { f.u = f.u.filter(q => q !== u); if (!f.u.length) { f.x = 1; f.at = Date.now(); } ch = true; await this.cut(u); } // 친구가 끊었다
    }
    for (const u of Object.keys(this.cards)) if (!this.of(u)) delete this.cards[u]; this.keep(); if (ch) save();
  }
  // 내 카드를 새로 적는다. 이것이 '나 지금 있어요' 표시도 된다
  async beat(s, fast) { const o = {}; for (const f of Object.values(data.fr)) if (!f.x) for (const u of f.u) if (this.link[u]) o[u] = this.card(f.k, s); for (const u in data.fo) if (this.link[u]) o[u] = this.card(data.fo[u].k, s); if (Object.keys(o).length) await this.api('PATCH', 'friends/' + this.me, o, fast); }

  // ── 별가루 선물 ── 하루에 한 번, 친구마다
  async gifts() {
    // 친구마다 하루에 하나만 받는다. 받은 날(gd)보다 앞선 것은 버린다
    const V = await this.api('GET', 'visits/' + this.me) || {}, seen = new Set(), L = []; for (const [id, v] of Object.entries(V).slice(0, 200)) { const m = /^(\d{8})_([\w-]+)$/.exec(id), p = m && v?.f === m[2] ? this.of(m[2]) : null; if (!p || seen.has(p + m[1]) || +m[1] <= (data.fr[p].gd || 0) || +m[1] > +ymd(new Date(Date.now() + 864e5))) { await this.api('DELETE', `visits/${this.me}/${id}`); continue; } seen.add(p + m[1]); if (L.length < GIFT_MAX) L.push({ id, p, d: +m[1] }); } this.gift = L;
  }
  async take() { if (this.taking) return; const L = this.gift.slice(0, Math.max(0, this.left)); if (!L.length) return this.U.toast(_t('오늘 받을 수 있는 선물은 다 받았어요. 내일 또 받아요!'), 2600); this.taking = 1; let n = 0; for (const q of L) try { await this.api('DELETE', `visits/${this.me}/${q.id}`); this.gift = this.gift.filter(g => g !== q); this.today.g++; n++; const f = data.fr[q.p]; if (f) f.gd = Math.max(f.gd || 0, q.d); } catch (e) { console.warn('gift', e.message); break; } this.taking = 0; if (!n) return this.U.toast(_t('인터넷을 확인하고 다시 해 주세요.'), 2600); data.earned += n * GIFT; save(); snd.play('lucky'); this.U.toast(_t`친구 선물로 별가루 ${n * GIFT}개를 받았어요!`, 2600); this.paint(1); }
  async give(L) { const T = this.today; let n = 0, bad = 0; for (const q of L) { if (T.s[q.p] || !q.ok) continue; try { await this.api('PUT', `visits/${q.u}/${ymd()}_${this.me}`, { f: this.me, at: TS }); n++; T.s[q.p] = 1; } catch (e) { if (e.message === 'deny') T.s[q.p] = 1; else { bad = 1; break; } } } save(); if (n) { snd.play('coin'); this.U.toast(n > 1 ? _t`친구 ${n}명에게 별가루를 보냈어요!` : _t('별가루를 보냈어요!')); } else this.U.toast(bad ? _t('인터넷을 확인하고 다시 해 주세요.') : _t('오늘은 이미 보냈어요. 내일 또 보낼 수 있어요.'), 2600); this.paint(1); }

  // ── 같이 하기 ──
  async call(p) { const q = this.find(p), n = this.net; if (!q || !n.code) return; if (!q.ok) return this.U.toast(_t('아직 친구 폰과 이어지지 않았어요. 잠시 뒤 다시 해 주세요.'), 2800); try { await this.api('PUT', `invites/${q.u}/${this.me}`, { c: n.code, at: TS }); this.called[q.u] = n.code; snd.play('tap'); this.U.toast(q.on ? _t`${nickName(q.n)} 친구를 불렀어요!` : _t`${nickName(q.n)} 친구가 콩타워를 켜면 초대가 보여요.`, 2600); } catch (e) { console.warn('call', e.message); this.U.toast(_t('초대를 보내지 못했어요. 잠시 뒤 다시 해 주세요.'), 2600); } this.G.F.paint(); }
  async uncall() { for (const [u, c] of Object.entries(this.called)) if (this.net.code !== c || this.net.room?.gu) { delete this.called[u]; await this.api('DELETE', `invites/${u}/${this.me}`).catch(() => {}); } }
  play(p) { const q = this.find(p); if (!q) return; this.U.modal(_t`<h2>${nickName(q.n)} 친구와 함께</h2><button class="btn mk teal" data-a="coop"><img alt="" src="img/i_star.webp"><span><b>협동</b><small>한 등대를 둘이 함께 지켜요</small></span></button><button class="btn mk pink" data-a="vs"><img alt="" src="img/i_sword.webp"><span><b>겨루기</b><small>같은 조건에서 누가 오래 버티나</small></span></button><button class="btn plain" data-a="x">닫기</button>`, m => this.U.click(m, a => { if (a === 'x') return this.U.modal(); const F = this.G.F; F.mode = a; F.pub = false; F.ask = p; F.sheet(); })); }
  lobby() { // 대기방에서 바로 부르기
    if (!this.on) return ''; const L = this.list.slice(0, 8); if (!L.length) return ''; return _t`<h3 class="sec">친구 부르기</h3><div class="calls">${L.map(q => `<button data-pl="call" data-p="${q.p}" class="${q.on ? 'on' : ''}"><img alt="" src="${this.pic(q)}"><b>${nickName(q.n)}</b><small>${this.called[q.u] === this.net.code ? _t('불렀어요') : q.on ? _t('부르기') : this.ago(q.c)}</small></button>`).join('')}</div>`;
  }

  // ── 켜고 끄기 ──
  turnOn() {
    const U = this.U, go = () => { data.pal = { on: 1, at: Date.now() }; data.seen.n_pal = 1; save(); U.modal(); snd.play('merge', 3); this.t = { in: 0, card: 0, beat: 0, gift: 0 }; this.rest = 0; U.home(); this.tick().then(() => this.ask1()); }; if (guard.ok) return go(); const a = 12 + Math.floor(Math.random() * 8), b = 3 + Math.floor(Math.random() * 7);
    U.modal(_t`<h2>보호자 확인</h2><p>친구 기능을 켜기 전에 보호자가 읽어 주세요.</p><ul class="rule"><li>친구 코드를 아는 사람만 신청할 수 있고, 수락해야 이어져요.</li><li>친구에게는 아이디, 레벨, 별, 꾸민 모습, 접속 시각이 보여요.</li><li>코드는 아는 친구에게만 알려 주세요.</li></ul><form class="ask"><span>어른 확인: ${a} × ${b} = ?</span><input inputmode="numeric" pattern="[0-9]*" maxlength="4" autocomplete="off" aria-label="답"><button class="btn green"><b>동의하고 켜기</b></button></form><p class="note">누르면 아래 이용 규칙과 개인정보처리방침에 동의하게 돼요.</p>${links()}<button class="btn plain" data-a="x">나중에 하기</button>`, m => { U.click(m, () => U.modal()); const i = m.querySelector('input'); m.querySelector('form').onsubmit = e => { e.preventDefault(); snd.unlock(); if (!i.value || +i.value !== a * b) { snd.play('fail'); U.toast(_t('답이 달라요. 보호자에게 부탁해 주세요.')); return this.turnOn(); } i.blur(); go(); }; });
  }
  ask1() { const c = this.want; if (!c || !this.on) return; this.want = ''; if (c === this.code) return; this.U.modal(_t`<h2>친구를 맺을까요?</h2><div class="idv code"><b>${c}</b><small>이 코드의 친구에게 신청을 보내요</small></div><button class="btn green" data-a="y"><b>친구 신청</b></button><button class="btn plain" data-a="n">닫기</button>`, m => this.U.click(m, a => { this.U.modal(); if (a === 'y') this.add(c); })); }
  askOff() { this.U.modal(_t`<h2>친구 기능을 끌까요?</h2><p>친구 목록과 내 친구 코드를 서버에서 지워요. 다시 켜면 새 코드로 처음부터 맺어야 해요.</p><button class="btn pink" data-a="y"><b>끄기</b></button><button class="btn plain" data-a="n">돌아가기</button>`, m => this.U.click(m, async a => { this.U.modal(); if (a !== 'y') return; try { await this.erase(); this.U.toast(_t('친구 기능을 껐어요'), 2400); } catch (e) { console.warn('off', e.message); this.U.toast(_t('인터넷을 확인하고 다시 해 주세요.'), 2600); } this.U.home(true); })); }
  async erase() { // 서버에서 내 친구 자리를 모두 치운다
    if (!this.on && !this.code) return; const me = this.me = await this.net.login(); for (const u of new Set([...Object.keys(this.link), ...Object.values(data.fr).flatMap(f => (f.x ? [] : f.u)), ...Object.keys(data.fo), ...Object.keys(this.req)])) await this.cut(u); for (const p of ['friends/', 'requests/', 'invites/', 'visits/', 'blocks/']) await this.api('DELETE', p + me); if (this.code) await this.api('DELETE', 'codes/' + this.code).catch(() => {}); await this.api('DELETE', 'profiles/' + me);
    const at = Date.now(); for (const f of Object.values(data.fr)) if (!f.x) Object.assign(f, { x: 1, at }); data.fo = {}; data.pal = { on: 0, at }; save(); this.code = ''; this.link = {}; this.cards = {}; this.req = {}; this.gift = []; this.keep();
  }

  // ── 그림 ── 친구가 꾸민 캐릭터를 한 명씩 그려서 모아 둔다
  pic(q, bust = 1) { const c = q?.c, n = q?.n, alt = this.G.view.heroIcon(HERO_KEYS[num(n?.[1], 99) % 5], 1, bust); if (!c) return alt; const k = JSON.stringify([c.l, c.g]), p = this.pics.get(k); if (p) return p[bust]; if (!this.jobs.some(j => j[0] === k)) { this.jobs.push([k, c.l, c.g]); this.draw(); } return alt; }
  draw() { if (this.drawing) return; this.drawing = 1; setTimeout(() => { this.drawing = 0; const j = this.jobs[0], v = this.G.view; if (!j) return; if (this.G.sim || v.mode === 'play') return; this.jobs.shift(); try { v.dress('p', j[1], j[2]); v.shoot('p'); this.pics.set(j[0], v.meIcons.p); } catch (e) { console.warn('pic', e.message); this.pics.set(j[0], [v.heroIcon('kong', 1), v.heroIcon('kong', 1, 1)]); } finally { v.undress('p'); delete v.meIcons.p; } if (this.pics.size > 80) this.pics.delete(this.pics.keys().next().value); if (this.jobs.length) this.draw(); else { this.paint(1); if (this.net.code) this.G.F.paint(); } }, 60); }

  // ── 화면 ──
  ago(c) { if (!c) return _t('잇는 중'); const m = Math.floor((Date.now() - c.at) / 6e4); return m < 3 ? _t('방금까지 있었어요') : m < 60 ? _t`${m}분 전` : m < 1440 ? _t`${Math.floor(m / 60)}시간 전` : _t`${Math.min(999, Math.floor(m / 1440))}일 전`; }
  state(q) { return q.on ? `<p class="pst on">${q.c.s === 2 ? _t('지금 놀이 중') : _t('지금 있어요')}</p>` : `<p class="pst">${this.ago(q.c)}</p>`; }
  seg(k) { const n = this.badge; return _t`<div class="seg fseg"><button data-pl="duo" class="${k === 'duo' ? 'on' : ''}">같이 하기</button><button data-pl="pal" class="${k === 'pal' ? 'on' : ''}"><span>내 친구</span>${n ? `<em>${n}</em>` : ''}</button></div>`; }
  html() {
    const head = _t`<div class="head"><h3>함께 하기</h3></div>` + this.seg('pal'); if (!this.can) return head + _t('<p class="note">친구 기능은 설치한 콩타워 앱이나 콩타워 주소에서 열려요.</p>');
    if (!this.on) return head + _t`<div class="palon">${I3('twin', '')}<b>친구를 맺어 보세요!</b><ul class="rule"><li>친구 코드를 주고받아 친구가 돼요.</li><li>친구의 레벨과 꾸민 모습을 보고 순위를 겨뤄요.</li><li>같이 하자고 바로 부르고, 날마다 별가루를 선물해요.</li></ul><button class="btn big sheen" data-pl="on"><b>친구 기능 켜기</b></button></div>`;
    return head + `<div id="palA" class="part">${this.top()}</div>` + _t('<form class="code" id="palf"><input id="pali" maxlength="200" autocomplete="off" autocapitalize="characters" spellcheck="false" enterkeyhint="send" placeholder="친구의 코드 여섯 글자" aria-label="친구의 코드"><button class="btn green"><b>친구 신청</b></button></form>') + `<div id="palB" class="part">${this.body()}</div>`;
  }
  top() { return _t`<div class="codebig"><small>내 친구 코드</small><b>${this.code || '······'}</b><button class="btn violet ${this.code ? '' : 'off'}" data-pl="share"><b>코드 보내기</b></button></div>`; }
  body() {
    const R = this.reqs, L = this.list, W = Object.entries(data.fo), g = Math.min(this.gift.length, Math.max(0, this.left)), T = this.today, rest = L.filter(q => q.ok && !T.s[q.p]);
    return (R.length ? _t`<h3 class="sec">친구 신청 <em>${R.length}</em></h3>` + R.map(([u, c]) => _t`<div class="card pal" style="--c:#2f9e6a"><img class="p s" alt="" src="${this.pic({ c, n: c.n })}"><div><b>${nickName(c.n)}</b><p>Lv.${c.lv} · 별 ${c.st}개</p><p>친구가 되고 싶대요!</p></div><span class="yn"><button class="btn green" data-pl="yes" data-u="${u}"><b>수락</b></button><button class="btn plain" data-pl="no" data-u="${u}"><b>거절</b></button></span></div>`).join('') : '') +
      (g ? _t`<button class="btn green big sheen takeall" data-pl="take"><b>친구가 보낸 선물 받기</b><small>${I3('dust', '')}+${g * GIFT}</small></button>` : '') +
      _t`<div class="head ph"><h3>내 친구 <em class="lvn">${L.length}</em></h3>${L.length ? _t`<div class="seg"><button data-pl="m-list" class="${this.mode === 'list' ? 'on' : ''}">목록</button><button data-pl="m-rank" class="${this.mode === 'rank' ? 'on' : ''}">순위</button></div>` : ''}</div>` +
      (this.mode === 'rank' && L.length ? this.ranks(L) : (rest.length ? _t`<button class="btn violet giveall" data-pl="give"><b>모두에게 별가루 보내기</b><small>나는 그대로, 친구는 ${GIFT}개씩 받아요</small></button>` : '') + L.map(q => this.row(q, T)).join('') + (L.length ? '' : _t('<p class="note">아직 친구가 없어요. 내 코드를 보내거나 친구의 코드를 적어 보세요.</p>'))) +
      (W.length ? _t`<h3 class="sec">수락을 기다려요</h3>` + W.map(([u, o]) => _t`<div class="opt"><span>${o.c || _t('친구')}</span><button class="btn violet" data-pl="cancel" data-u="${u}"><b>취소</b></button></div>`).join('') : '') + (this.err && this.bad > 1 ? _t('<p class="note">지금은 서버와 이을 수 없어요. 인터넷을 확인해 주세요.</p>') : '') + _t`<button class="lnk" data-pl="off">친구 기능 끄기</button>`;
  }
  row(q, T) { const c = q.c; return `<div class="card pal ${q.on ? 'live' : ''}" data-pal="${q.p}" style="--c:${q.on ? '#3f7ae0' : '#5a4aa0'}"><img class="p s" alt="" src="${this.pic(q)}"><div><b>${nickName(q.n)}</b><p>${c ? _t`Lv.${c.lv} · 별 ${c.st}개` : ''}</p>${this.state(q)}</div>${q.on || T.s[q.p] || !q.ok ? _t`<button class="btn ${q.on ? 'green' : 'plain'}" data-pl="play" data-p="${q.p}"><b>같이 하기</b></button>` : _t`<button class="btn violet" data-pl="give1" data-p="${q.p}"><b>선물</b><small>${I3('dust', '')}${GIFT}</small></button>`}</div>`; }
  ranks(L) { const K = { st: [_t('별'), v => _t`${v}개`], b: [_t('끝없는 밤'), v => (v ? _t`웨이브 ${v}` : '-')], br: [_t('보스 러시'), v => (v ? _t`웨이브 ${v}` : '-')] }, k = this.by, me = { me: 1, n: this.G.F.nick, c: { st: allStars(), b: data.best, br: data.bestR } }, A = [...L.filter(q => q.c), me].sort((a, b) => b.c[k] - a.c[k] || (b.me || 0) - (a.me || 0)); return `<div class="seg three3">${Object.entries(K).map(([q, [n]]) => `<button data-pl="b-${q}" class="${k === q ? 'on' : ''}">${n}</button>`).join('')}</div><div class="top3">${A.map((q, i) => `<div class="${q.me ? 'me' : ''}" ${q.p ? `data-pal="${q.p}"` : ''}><i>${A.findIndex(z => z.c[k] === q.c[k]) + 1}</i><b>${nickName(q.n)}</b><span>${K[k][1](q.c[k])}</span></div>`).join('')}</div>`; }
  paint(all) { // 코드를 적는 중에는 입력칸을 그대로 두고 둘레만 바꾼다
    this.U.dots(); if (this.G.sim || this.U.tab !== 'pal') { if (!this.G.sim && this.U.tab === 'duo') { const k = this.net.code ? this.net.room && !this.net.room.gu && !this.net.me ? this.lobby() : '' : this.seg('duo'); if (this.lb !== k) { this.lb = k; if (k) this.G.F.paint(); } } return; } const A = $('#palA'), B = $('#palB'); if (!A || !B || !this.on) { if (all || this.on !== !!A) this.U.home(true); return; } const a = this.top(), b = this.body(), s = this.seg('pal'); if (this.pa !== a) { this.pa = a; A.innerHTML = a; } if (this.pb !== b) { this.pb = b; B.innerHTML = b; } const e = $('#tabbody .fseg'); if (e && this.ps !== s) { this.ps = s; e.outerHTML = s; }
  }
  bind(b) { this.pa = this.pb = this.ps = null; const f = b.querySelector('#palf'); if (!f) return; const i = f.querySelector('input'); i.value = this.typed; i.oninput = () => { const q = /[?&]f=([A-Za-z0-9]{6})/.exec(i.value); this.typed = i.value = (q ? q[1] : i.value).toUpperCase().replace(/[^A-Z0-9]/g, '').slice(0, 6); }; f.onsubmit = async e => { e.preventDefault(); snd.unlock(); const q = f.querySelector('button'); if (q.disabled) return; i.blur(); q.disabled = true; const ok = await this.add(i.value); q.disabled = false; if (ok) this.typed = i.value = ''; }; this.t.in = Math.min(this.t.in, Date.now() - 5000); this.tick(); }
  click(d) {
    const k = d.pl, q = d.p && this.find(d.p); snd.play('tap'); if (k === 'duo' || k === 'pal') { this.U.tab = k; this.U.home(); } else if (k === 'on') this.turnOn(); else if (k === 'off') this.askOff(); else if (k === 'share') this.share(); else if (k === 'yes') this.accept(d.u); else if (k === 'no') this.decline(d.u); else if (k === 'cancel') this.cancel(d.u); else if (k === 'take') this.take(); else if (k === 'give') this.give(this.list); else if (k === 'give1') { if (q) this.give([q]); } else if (k === 'play') this.play(d.p); else if (k === 'call') this.call(d.p); else if (k.startsWith('m-')) { this.mode = k.slice(2); this.paint(); } else if (k.startsWith('b-')) { this.by = k.slice(2); this.paint(); }
  }
  // 친구 카드를 누르면: 크게 보고, 부르고, 선물하고, 끊고, 신고한다
  who(p) {
    const q = this.find(p), c = q?.c, U = this.U; if (!q) return; snd.play('tap'); const sent = this.today.s[p]; U.modal(_t`<h2>${nickName(q.n)}</h2><div class="palw"><img alt="" src="${this.pic(q, 0)}">${c ? `<em>${TITLES[c.ti][0]}</em>` : ''}</div>${this.state(q)}${c ? _t`<div class="pals4"><div><small>레벨</small><b>${c.lv}</b></div><div><small>별</small><b>${c.st}</b></div><div><small>끝없는 밤</small><b>${c.b || '-'}</b></div><div><small>보스 러시</small><b>${c.br || '-'}</b></div></div>` : ''}<button class="btn green" data-a="play"><b>같이 하기</b></button><button class="btn violet ${sent || !q.ok ? 'off' : ''}" data-a="give"><b>${sent ? _t('오늘 선물을 보냈어요') : _t`별가루 ${GIFT}개 선물하기`}</b></button><div class="two"><button class="btn plain" data-a="cut">친구 끊기</button><button class="btn plain" data-a="rep">신고, 차단</button></div><button class="btn plain" data-a="x">닫기</button>`, m => U.click(m, a => {
      if (a === 'play') return this.play(p); if (a === 'rep') return this.G.F.askReport({ id: q.u, n: q.n, c: '', log: [] }); if (a === 'cut') return U.modal(_t`<h2>친구를 끊을까요?</h2><p>${nickName(q.n)} 친구와 서로의 목록에서 사라져요. 친구에게 알림은 가지 않아요.</p><button class="btn pink" data-a="y"><b>친구 끊기</b></button><button class="btn plain" data-a="n">돌아가기</button>`, z => U.click(z, b => { U.modal(); if (b === 'y') { this.drop(p); U.toast(_t('친구를 끊었어요')); } })); U.modal(); if (a === 'give') this.give([q]);
    }));
  }
  async share() { if (!this.code) return; const u = location.origin + location.pathname.replace(/index\.html$/, '') + '?f=' + this.code, t = _t`콩타워에서 친구 하자! 내 친구 코드는 ${this.code}`; try { if (navigator.share) return await navigator.share({ title: _t('콩타워'), text: t, url: u }); await navigator.clipboard.writeText(t + '\n' + u); this.U.toast(_t('코드를 복사했어요. 친구에게 붙여 넣어 보내세요.'), 2600); } catch (e) { if (e.name !== 'AbortError') this.U.toast(_t('내 친구 코드: ') + this.code, 4000); } }
}
