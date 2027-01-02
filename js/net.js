// 둘이 하기의 연결. 방은 rooms/KT-R-<여섯 자리>, 누구나 보는 목록은 rooms/KT-P<번호> 스물네 칸에만 씁니다.
import { _t } from './i18n.js';
import { mask, guard } from './chat.js';
// 같은 서버를 쓰는 다른 게임의 자료는 읽지도 쓰지도 않습니다.
export const NETV = 16; // 규칙이나 주고받는 말이 바뀌면 올린다. 다르면 같은 방에 못 들어간다
const CFG = { apiKey: 'AIzaSyDFsnHX4B9OQ_sKTJHX1M2iKPt48dRlw4Y', authDomain: 'kongkong-party.firebaseapp.com', databaseURL: 'https://kongkong-party-default-rtdb.asia-southeast1.firebasedatabase.app', projectId: 'kongkong-party', appId: '1:928678207797:web:9cb4192ba973fe6c88ac7c' };
const SLOTS = 24, OLD = 3 * 36e5, KEY = 'kong-room';
const slot = i => 'rooms/KT-P' + String(i).padStart(2, '0'), path = c => 'rooms/KT-R-' + c;
const late = (p, ms, why) => Promise.race([p, new Promise((_, no) => setTimeout(() => no(new Error(why)), ms))]);
const keep = { get() { try { return localStorage.getItem(KEY); } catch { return null; } }, set(v) { try { v ? localStorage.setItem(KEY, v) : localStorage.removeItem(KEY); } catch { /* 저장이 막힌 곳 */ } } };

// 별명은 낱말 둘의 번호로 만든다. 직접 쓴 아이디도 있으면 함께 보낸다
export const NICK = [[_t('용감한'), _t('반짝이는'), _t('씩씩한'), _t('졸린'), _t('날쌘'), _t('웃는'), _t('든든한'), _t('통통한'), _t('노래하는'), _t('춤추는'), _t('꿈꾸는'), _t('똑똑한'), _t('따뜻한'), _t('신나는'), _t('조용한'), _t('배고픈'), _t('하늘을 나는'), _t('숨은'), _t('빛나는'), _t('느긋한')], [_t('콩알'), _t('별똥별'), _t('고래'), _t('토끼'), _t('펭귄'), _t('여우'), _t('고양이'), _t('강아지'), _t('판다'), _t('다람쥐'), _t('부엉이'), _t('거북이'), _t('구름'), _t('달님'), _t('도토리'), _t('당근'), _t('만두'), _t('호빵'), _t('로켓'), _t('눈사람')]];
const idx = i => ((Math.floor(+i) || 0) % 20 + 20) % 20;
const at = (L, i) => L[((Math.floor(+i) || 0) % L.length + L.length) % L.length];
// 아이디에 쓸 수 있는 글자만 남긴다
export const tidyId = t => [...String(t || '').normalize('NFC').replace(/[^\p{L}\p{N} _.!?~-]/gu, '').replace(/\s+/g, ' ').trim()].slice(0, 10).join('');
// 직접 쓴 아이디는 셋째 값. 받은 것은 다시 가려 보고, 보호자 확인을 안 한 폰에서는 낱말 별명으로 보여 준다
export const nickName = n => { const t = typeof n?.[2] === 'string' ? mask(tidyId(n[2])) : ''; return t && !t.includes('*') && guard.ok ? t : at(NICK[0], n?.[0]) + ' ' + at(NICK[1], n?.[1]); };

export class Net {
  constructor(name = 'kongtower', mem = false) { this.name = name; this.mem = mem; this.uid = null; this.online = false; this.room = null; this.code = null; this.me = 0; this.list = {}; this.off = []; this.acked = 0; this.skew = 0; this.on = { room: null, list: null, net: null }; }
  now() { return Date.now() + this.skew; }
  // 방금까지 서버와 말이 통했는지. 끊긴 것을 가장 빨리 아는 방법은 보낸 말에 답이 오는지 보는 것이다
  get fresh() { return this.online && performance.now() - this.acked < 6000; }
  open() { if (this.ready) { if (this.uid) { this.F.goOnline(this.db); if (!this.online) return this.line(); } return this.ready; } this.ready = late(this.start(), 15000, 'slow').catch(e => { this.ready = null; throw e; }); return this.ready; }
  // 익명 번호만 받는다. 서버 저장은 이것만 쓰고, 방을 쓸 때처럼 계속 이어 두지 않는다
  login() { if (this.uid) return Promise.resolve(this.uid); return this.lg ||= late((async () => {
    const F = this.F = this.F || await import('../lib/fb.js'), E = window.kongEmu; // kongEmu: 시험할 때 내 컴퓨터의 연습 서버로 잇는다
    if (!this.app) { this.app = F.initializeApp(CFG, this.name); this.auth = F.initializeAuth(this.app, { persistence: this.mem ? F.inMemoryPersistence : F.browserLocalPersistence }); if (E) F.connectAuthEmulator(this.auth, 'http://' + E.auth, { disableWarnings: true }); }
    await this.auth.authStateReady(); if (!this.auth.currentUser) await F.signInAnonymously(this.auth); return this.uid = this.auth.currentUser.uid;
  })(), 12000, 'slow').finally(() => { this.lg = null; }); }
  // 이어 두지 않고 한 번만 읽고 쓴다
  async once(method, p, body, keepalive) {
    await this.login(); const t = await this.auth.currentUser.getIdToken(), q = { method, cache: 'no-store', keepalive: !!keepalive }; if (body !== undefined) q.body = JSON.stringify(body);
    const r = await late(fetch(CFG.databaseURL + '/' + p + '.json?auth=' + t + (method === 'GET' ? '' : '&print=silent'), q), 12000, 'slow'); if (r.status === 401 || r.status === 403) throw new Error('deny'); if (!r.ok) throw new Error('http ' + r.status); return method === 'GET' ? r.json() : null;
  }
  async start() {
    await this.login(); const F = this.F, E = window.kongEmu; if (!this.db) { this.db = F.getDatabase(this.app); if (E) { F.forceWebSockets(); F.connectDatabaseEmulator(this.db, ...E.db); } }
    F.goOnline(this.db);
    if (!this.watching) { this.watching = 1; F.onValue(this.ref('.info/serverTimeOffset'), s => { this.skew = s.val() || 0; }); F.onValue(this.ref('.info/connected'), s => { this.online = !!s.val(); if (this.online) { this.acked = performance.now(); this.back(); } this.on.net?.(this.online); });
      // 방에 있는데 끊겼으면 오래 쉬지 말고 몇 초마다 다시 이어 본다
      setInterval(() => { if (this.code && !this.online && !document.hidden && navigator.onLine !== false) { F.goOffline(this.db); F.goOnline(this.db); } }, 4000); }
    if (!this.online) await this.line();
  }
  // 이어질 때까지 기다린다
  line() { return late(new Promise(ok => { const t = setInterval(() => { if (this.online) { clearInterval(t); ok(); } }, 60); setTimeout(() => clearInterval(t), 13000); }), 12000, 'slow'); }
  close() { if (this.code || !this.db) return; this.unlist(); this.F.goOffline(this.db); this.online = false; }
  ref(p) { return this.F.ref(this.db, p); }
  read(p) { return late(this.F.get(this.ref(p)), 9000, 'slow').then(s => s.val()); }
  // 방 아래 여러 곳에 한 번에 쓴다
  write(o) { if (!this.code) return Promise.resolve(false); return this.F.update(this.ref(path(this.code)), o).then(() => { this.acked = performance.now(); return true; }, e => { console.warn('write', e.message); return false; }); }

  // ── 열린 방 목록 ──
  watch() { if (this.lw) return; this.lw = Array.from({ length: SLOTS }, (_, i) => this.F.onValue(this.ref(slot(i)), s => { const v = s.val(); if (v && v.h !== this.uid && /^\d{6}$/.test(v.c) && this.now() - v.at < OLD) this.list[i] = v; else delete this.list[i]; clearTimeout(this.lt); this.lt = setTimeout(() => this.on.list?.(this.rooms()), 40); }, () => {})); }
  unlist() { this.lw?.forEach(f => f()); this.lw = null; this.list = {}; }
  rooms() { return Object.values(this.list).sort((a, b) => b.at - a.at); }
  async show() { // 내 방을 빈 칸에 올린다
    if (this.sl != null || this.showing) return; this.showing = true; const r = this.room;
    try { for (const i of [...Array(SLOTS).keys()].sort(() => Math.random() - 0.5)) { if (this.list[i]) continue; const p = this.ref(slot(i)); try { await this.F.set(p, { h: this.uid, c: this.code, n: r.hn, m: r.m, e: r.e, d: r.d, v: NETV, at: this.F.serverTimestamp() }); } catch { continue; } this.sl = i; this.F.onDisconnect(p).remove(); break; } } finally { this.showing = false; } this.tidy();
  }
  hide() { if (this.sl == null) return; const p = this.ref(slot(this.sl)); this.sl = null; this.F.onDisconnect(p).cancel(); this.F.remove(p).catch(() => {}); }
  tidy() { const r = this.room; if (this.me !== 0) return; const want = !!(r && r.pub && r.st === 'wait' && !r.gu && this.online); if (want) { if (this.sl == null) this.show(); } else this.hide(); }

  // ── 방 ──
  async create(o) {
    await this.leave(); await this.sweep();
    for (let k = 0; k < 6; k++) {
      const c = String(100000 + Math.floor(Math.random() * 900000)), v = { h: this.uid, hn: o.nick, hm: o.meta, v: NETV, m: o.mode, e: o.ep, d: o.diff, pub: o.pub ? 1 : 0, st: 'wait', rd: 0, at: this.F.serverTimestamp() };
      if (await this.read(path(c))) continue; try { await late(this.F.set(this.ref(path(c)), v), 9000, 'slow'); } catch (e) { if (e.message === 'slow') throw e; continue; } this.enter(c, 0); return c;
    } throw new Error('busy');
  }
  async join(c, o) {
    if (this.code === c) return c; await this.leave(); const r = await this.read(path(c)); if (!r || this.now() - r.at > OLD * 4) throw new Error('none'); if (r.v !== NETV) throw new Error(r.v > NETV ? 'old' : 'older');
    if (r.h === this.uid) { this.enter(c, 0); return c; } if (r.gu === this.uid) { this.enter(c, 1); return c; } if (r.gu || r.st !== 'wait') throw new Error('full');
    try { await late(this.F.update(this.ref(path(c)), { gu: this.uid, gn: o.nick, gm: o.meta, gl: r.rd }), 9000, 'slow'); } catch (e) { throw new Error(e.message === 'slow' ? 'slow' : 'full'); } this.enter(c, 1); return c;
  }
  // 앱이 꺼졌다 켜졌을 때 하던 방이 아직 있는지
  async last() { const c = keep.get(); if (!c || this.code) return null; const r = await this.read(path(c)).catch(() => null); if (!r || (r.h !== this.uid && r.gu !== this.uid) || r.lf || r.solo || r.v !== NETV || this.now() - (r.t0 || r.at) > OLD) { this.sweep(); return null; } return { code: c, room: r }; }
  async sweep() { const c = keep.get(); keep.set(null); if (!c || c === this.code) return; const r = await this.read(path(c)).catch(() => null); if (r && (r.h === this.uid || r.gu === this.uid)) await this.F.remove(this.ref(path(c))).catch(() => {}); }
  enter(c, me) { this.code = c; this.me = me; keep.set(c); this.back(); let first = true; this.un = this.F.onValue(this.ref(path(c)), s => { if (this.code !== c) return; const v = s.val(); if (!v && first) return; first = false; this.room = v; if (v) this.tidy(); this.on.room?.(v); if (!v && this.code === c) this.drop(); }, () => {}); }
  // 내가 쓴 채팅이 있는 곳. 연결이 끊기면 서버가 바로 지운다
  talk() { return this.ref(path(this.code) + '/' + (this.me ? 'cg' : 'ch')); }
  // 이어질 때마다 '나 여기 있어요'를 다시 적는다
  back() { if (!this.code) return; const k = this.me ? 'og' : 'oh', p = this.ref(path(this.code) + '/' + k); this.F.onDisconnect(p).set(0); this.F.onDisconnect(this.talk()).remove(); this.write({ [k]: 1 }); if (this.sl != null) { this.sl = null; this.tidy(); } }
  drop() { this.un?.(); this.un = null; if (this.code) this.F.onDisconnect(this.ref(path(this.code) + '/' + (this.me ? 'og' : 'oh'))).cancel().catch(() => {}); if (this.code) this.F.onDisconnect(this.talk()).cancel().catch(() => {}); this.hide(); this.code = null; this.room = null; keep.set(null); }
  // 혼자 이어서 할 때: 친구가 돌아오면 볼 수 있게 방은 두고, 다음에 켤 때 치운다
  part() { const c = this.code; this.drop(); keep.set(c); }
  // 나가기: 시작 전이면 자리만 비우고, 판 중이면 나갔다고 알린다. 마지막에 나가는 사람이 방을 지운다
  async leave() { const c = this.code, r = this.room, me = this.me; if (!c) return; this.drop(); const p = this.ref(path(c)); try { if (!r || r.lf || (me === 0 && !r.gu)) await this.F.remove(p); else if (me === 1 && r.st === 'wait') await this.F.update(p, { gu: null, gn: null, gm: null, gl: null, og: null, ch: null, cg: null }); else await this.F.update(p, { lf: this.uid, ch: null, cg: null }); } catch { /* 이미 없어진 방 */ } }

  // ── 신고와 내 정보 지우기 ──
  // 신고는 쓸 수만 있고 이용자는 아무도 읽을 수 없는 곳(reports)에 한 번 적는다. 운영자만 서버 관리 화면에서 본다
  async report(id, o) { try { await late(this.F.set(this.ref('reports/' + id), { ...o, by: this.uid, at: this.F.serverTimestamp() }), 9000, 'slow'); return true; } catch (e) { console.warn('report', e.message); return false; } }
  // 이 폰에서 온라인으로 들어간 적이 있는지
  get known() { try { return !!this.uid || Object.keys(localStorage).some(k => k.startsWith('firebase:authUser:') && k.endsWith(':' + this.name)); } catch { return !!this.uid; } }
  // 방과 익명 번호를 서버에서 지운다. 다음에 들어가면 새 번호를 받는다
  // ── 끝없는 밤 순위 ── 서버에는 숫자 하나만 둔다: 웨이브 x 400 + 낱말 별명의 번호. 직접 쓴 아이디는 올리지 않는다
  async night(wave, n, rush) { await this.open(); const p = rush ? 'stats/kt-rush' : 'stats/kt-night'; if (wave > 0) { const v = Math.min(249, wave) * 400 + idx(n?.[0]) * 20 + idx(n?.[1]); await late(this.F.set(this.ref(p + '/' + this.uid), v), 9000, 'slow').catch(e => console.warn('night', e.message)); } const L = Object.entries(await this.read(p) || {}).filter(([, v]) => Number.isInteger(v) && v >= 400 && v < 1e5).sort((a, b) => Math.floor(b[1] / 400) - Math.floor(a[1] / 400)).map(([u, v], i) => ({ no: i + 1, me: u === this.uid, w: Math.floor(v / 400), n: [Math.floor(v % 400 / 20), v % 20] })); return { top: L.slice(0, 3), mine: L.find(q => q.me) || null }; }
  async nightOff() { await this.open(); for (const k of ['kt-night', 'kt-rush']) await this.F.remove(this.ref(`stats/${k}/` + this.uid)); }
  async erase() { await this.open(); await this.nightOff().catch(() => {}); await this.leave(); await this.sweep(); const u = this.auth.currentUser; try { await late(u.delete(), 9000, 'slow'); } catch (e) { console.warn('erase', e.message); await this.auth.signOut(); } this.close(); this.ready = null; this.uid = null; }
}
