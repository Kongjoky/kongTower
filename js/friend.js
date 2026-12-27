// 함께 하기 화면: 열린 방 목록, 방 만들기, 대기방, 판 위의 친구 소식과 이모티콘, 결과
import { _t, lang } from './i18n.js';
import { Net, NETV, NICK, nickName } from './net.js'; import { Chat, blocked, guard, links, mask } from './chat.js'; import { Coop, Versus, GONE, emote, lookOf } from './duo.js';
import { HEROES, HERO_KEYS, ENEMIES, EPISODES, EMOTES, SENDS, RULES, DIFFS, epLabel, thumb } from './data.js';
import { data, save, relics, reach, count, look, level } from './save.js'; import * as snd from './audio.js'; import { $, icon, I3 } from './ui.js';
const ls = { get(k) { try { return JSON.parse(localStorage.getItem(k)); } catch { return null; } }, set(k, v) { try { v == null ? localStorage.removeItem(k) : localStorage.setItem(k, JSON.stringify(v)); } catch { /* 저장이 막힌 곳 */ } } };
const rnd = n => Math.floor(Math.random() * n), MODE = { coop: [_t('협동'), '#18a8a4', 'star', _t('한 등대를 둘이 함께 지켜요')], vs: [_t('겨루기'), '#ee3f7a', 'sword', _t('같은 조건에서 누가 오래 버티나')] };
const ERR = { none: _t('그 번호의 방이 없어요. 번호를 다시 확인해 주세요.'), full: _t('이미 둘이 찬 방이에요.'), old: _t('새 버전이 나왔어요. 앱을 껐다 켠 뒤 다시 해 주세요.'), older: _t('친구 앱이 옛 버전이에요. 친구에게 앱을 껐다 켜 달라고 해 주세요.'), slow: _t('연결이 느려요. 잠시 뒤 다시 해 주세요.'), busy: _t('방을 만들지 못했어요. 잠시 뒤 다시 해 주세요.') };
// 신고 까닭. 서버에는 운영자가 읽을 한국어 그대로 적는다
const WHY = ['욕이나 나쁜 말', '괴롭히거나 놀려요', '개인정보를 물어봐요', '만나자고 해요', '어린이에게 맞지 않는 말', '그 밖의 이유'];
const face = n => HERO_KEYS[((+n?.[1] || 0) % 5 + 5) % 5];

export class Friend {
  constructor(G) {
    this.G = G; this.net = new Net(); this.core = null; this.rd = ''; this.state = 'off'; this.em = {}; this.mode = 'coop'; this.pub = true; this.nick = ls.get('kong-nick'); if (!Array.isArray(this.nick)) this.roll();
    this.chat = new Chat(t => this.talk(t), k => { snd.play('tap'); if (k === 'gate') this.gate(); else if (k === 'report') this.askReport(); else this.askBlock(); }); this.mate = null; this.net.on.room = v => this.room(v); this.net.on.list = () => this.paint(); this.net.on.net = () => this.paint();
    $('#duo').addEventListener('click', e => { const b = e.target.closest('[data-f]'); if (!b) return; snd.unlock(); if (b.dataset.f === 'emo') this.tray('emo'); else if (b.dataset.f === 'gift') this.G.act('gift'); else if (b.dataset.f === 'peek') this.peek(); else if (b.dataset.f === 'chat') this.openChat(); });
    $('#tray').addEventListener('click', e => { const b = e.target.closest('button'); if (!b) return; snd.unlock(); if (b.dataset.e != null) this.say(+b.dataset.e); else if (b.dataset.s != null) this.G.act('send', +b.dataset.s); else this.tray(); });
    $('#sendb').addEventListener('click', () => { snd.unlock(); this.tray('send'); });
  }
  get U() { return this.G.U; }
  get busy() { return !!this.core; }
  setNick(n) { this.nick = n[2] ? n.slice(0, 3) : n.slice(0, 2); ls.set('kong-nick', this.nick); if (this.net.code && this.net.room) this.net.write({ [this.net.me ? 'gn' : 'hn']: this.mine }); if (this.U?.tab === 'duo') this.paint(); }
  // 보호자 확인이 꺼져 있으면 직접 쓴 아이디는 보내지 않는다
  get mine() { return guard.ok ? this.nick : this.nick.slice(0, 2); }
  roll() { this.nick = [rnd(NICK[0].length), rnd(NICK[1].length)]; ls.set('kong-nick', this.nick); }
  meta() { return { lv: { ...data.lv }, rl: relics(), me: { l: look(), v: level(), tr: data.me.tr } }; }
  // 친구가 꾸민 캐릭터를 옷장에 걸어 둔다
  dressMate(r = this.net.room) { const m = r && (this.net.me ? r.hm : r.gm); if (!m || this.G.sim) return; const l = lookOf(m), k = l.join(); if (this.mk === k) return; this.mk = k; this.G.view.dress(1, l); this.G.view.shoot(1); }
  him() { const r = this.net.room; return r ? (this.net.me ? r.hn : r.gn) : null; }
  hisName() { return nickName(this.him()); }

  // ── 연결 ──
  async open() { // '함께' 탭을 열 때만 서버에 잇는다
    if (this.state === 'on') { this.net.watch(); return; } if (this.state === 'fail') return; if (this.state === 'wait') return this.opening; this.state = 'wait';
    return this.opening = (async () => { try { await this.net.open(); this.state = 'on'; this.resend(); if (this.U.tab === 'duo' && !this.G.sim) this.net.watch(); else if (!this.net.code && !this.moving) this.shut(); } catch (e) { console.warn('net', e.message); this.state = 'fail'; } this.paint(); })();
  }
  shut() { if (this.net.code || this.core) return; this.net.close(); if (this.state === 'on') this.state = 'off'; }
  async need() { if (this.state !== 'on') { if (this.state === 'fail') this.state = 'off'; await this.open(); } if (this.state !== 'on') { this.fail({ message: 'slow' }); return false; } return true; }
  fail(e) { snd.play('fail'); this.U.modal(_t`<h2>들어가지 못했어요</h2><p>${ERR[e.message] || ERR.slow}</p><button class="btn green" data-a="x"><b>알겠어요</b></button>`, m => this.U.click(m, () => this.U.modal())); }
  async boot() {
    const q = new URLSearchParams(location.search).get('room'); if (q) try { history.replaceState(null, '', location.pathname); } catch { /* 주소를 못 바꾸는 곳 */ }
    if (/^\d{6}$/.test(q || '')) { this.U.tab = 'duo'; this.U.home(); return this.join(q); }
    let had = null; try { had = localStorage.getItem('kong-room'); } catch { /* 저장이 막힌 곳 */ } if (!had) return;
    try { await this.net.open(); this.state = 'on'; const l = await this.net.last(); if (!l || this.G.sim) return this.U.tab !== 'duo' && this.shut(); const play = l.room.st === 'play';
      this.U.modal(_t`<h2>${play ? _t('하던 판이 남아 있어요') : _t('열어 둔 방이 있어요')}</h2><p>${MODE[l.room.m]?.[0] || ''} · ${l.code}</p><button class="btn green" data-a="y"><b>다시 들어가기</b></button><button class="btn plain" data-a="n">그만두기</button>`, m => this.U.click(m, a => { this.U.modal(); this.net.enter(l.code, l.room.h === this.net.uid ? 0 : 1); if (a === 'n') { this.net.room = l.room; return this.net.leave().then(() => this.U.tab !== 'duo' && this.shut()); } this.back = play; this.U.tab = 'duo'; this.U.home(); }));
    } catch (e) { console.warn('net', e.message); this.state = 'off'; }
  }

  // ── 방 ──
  async join(c) { if (this.moving) return; this.moving = 1; this.paint(); if (await this.need()) try { await this.net.join(c, { nick: this.mine, meta: this.meta() }); snd.play('merge', 3); } catch (e) { console.warn('join', e.message); this.fail(e); } this.moving = 0; this.paint(); }
  async make() { if (this.moving) return; this.moving = 1; this.U.modal(); this.paint(); if (await this.need()) try { await this.net.create({ mode: this.mode, ep: this.ep, diff: this.mode === 'coop' && this.hard && data.stars.normal[this.ep] ? 'hard' : 'normal', pub: this.pub, nick: this.mine, meta: this.meta() }); snd.play('merge', 3); } catch (e) { console.warn('make', e.message); this.fail(e); } this.moving = 0; this.paint(); }
  start() { const r = this.net.room; if (!r?.gu || r.gl !== r.rd || r.st !== 'wait') return; const z = {}; for (const k of ['t', 'q', 'a', 's', 'rq', 'xh', 'xg', 'bh', 'bg', 'end', 'solo']) z[k] = null; this.net.write({ ...z, st: 'play', rd: r.rd + 1, seed: 1 + rnd(1.9e9), t0: Math.round(this.net.now() + 4000), hm: this.meta() }); }
  // ── 채팅 ──
  talk(t) { const now = performance.now(); if (now - (this.talkT || -9e9) < 900) { this.U.toast(_t('조금 천천히 보내요')); return false; } this.talkT = now; this.cn = Math.max(this.cn || 0, Date.now() - 1) + 1; this.net.write({ [`c${this.net.me ? 'g' : 'h'}/k${this.cn % 12}`]: { n: this.cn, x: t } }); return true; }
  hear(v) { // 새로 온 말만 골라 읽는다. 받은 글도 다시 가린다
    const L = Object.values(v['c' + (this.net.me ? 'h' : 'g')] || {}).filter(q => q && q.n > (this.ch || 0) && typeof q.x === 'string').sort((a, b) => a.n - b.n); if (!L.length) return; if (this.chat.on && !guard.ok && !blocked.has(this.hisId())) { if (!this.chat.knock) { this.chat.knock = true; this.chat.draw(); if (this.core && $('#chat').hidden) this.dot(1); } return; } this.ch = L.at(-1).n; if (!this.chat.on || this.chat.muted || blocked.has(this.hisId())) return;
    for (const q of L.slice(-12)) { const t = mask(q.x); if (!t) continue; this.chat.add(t, false); if (this.mate) this.mate.log = [...this.mate.log, t].slice(-12); if (this.core && $('#chat').hidden) { this.bubble(null, 0, t); this.dot(this.chat.unread + 1); } snd.play('coin'); }
  }
  hisId() { const r = this.net.room; return r ? (this.net.me ? r.h : r.gu) : null; }
  dot(n) { this.chat.unread = n; const e = $('#duo [data-f=chat] em'); if (e) { e.hidden = !n; e.textContent = n > 9 ? '9+' : n; } }
  openChat(on = $('#chat').hidden) { const e = $('#chat'); e.hidden = !on; if (on) { e.append(this.chat.el); this.dot(0); this.chat.draw(); snd.play('tap'); } else document.activeElement?.blur?.(); }
  // ── 보호자 확인, 신고, 차단 ──
  gate(then) {
    const U = this.U, a = 12 + rnd(8), b = 3 + rnd(7); U.modal(_t`<h2>보호자 확인</h2><p>채팅을 하거나 아이디를 직접 쓰기 전에 보호자가 읽어 주세요.</p><ul class="rule"><li>열린 방에서는 모르는 사람과 이야기하게 될 수 있어요.</li><li>이름, 전화번호, 주소, 학교는 알려 주지 않아요.</li><li>만나자고 하거나 기분 나쁜 말을 하면 신고하고 차단해요. 보호자에게도 바로 알려요.</li></ul><form class="ask"><span>어른 확인: ${a} × ${b} = ?</span><input inputmode="numeric" pattern="[0-9]*" maxlength="4" autocomplete="off" aria-label="답"><button class="btn green"><b>동의하고 켜기</b></button></form><p class="note">누르면 아래 이용 규칙과 개인정보처리방침에 동의하게 돼요.</p>${links()}<button class="btn plain" data-a="x">나중에 하기</button>`, m => {
      U.click(m, () => U.modal()); const i = m.querySelector('input'); m.querySelector('form').onsubmit = e => { e.preventDefault(); snd.unlock(); if (+i.value !== a * b || !i.value) { snd.play('fail'); U.toast(_t('답이 달라요. 보호자에게 부탁해 주세요.')); return this.gate(then); } i.blur(); guard.set(true); U.modal(); snd.play('merge', 3); this.chat.knock = false; this.chat.draw(); this.dot(0); if (this.net.room) this.hear(this.net.room); if (then) return then(); U.toast(_t('채팅을 켰어요')); };
    });
  }
  askReport(w = this.mate) {
    if (!w) return; const U = this.U; let why = -1; U.modal(_t`<h2>신고하기</h2><p>${nickName(w.n)} 친구의 무엇이 문제였나요?</p><div class="why">${WHY.map((t, i) => `<button data-w="${i}">${_t(t)}</button>`).join('')}</div><p class="note">이 친구가 보낸 마지막 채팅과 함께 운영자에게 보내요. 친구에게는 알리지 않아요.</p><button class="btn pink off" data-a="both"><b>신고하고 차단하기</b></button><div class="two"><button class="btn plain" data-a="only">신고만 하기</button><button class="btn plain" data-a="x">돌아가기</button></div>`, m => {
      m.querySelectorAll('[data-w]').forEach(b => { b.onclick = () => { why = +b.dataset.w; snd.play('tap'); m.querySelectorAll('[data-w]').forEach(q => q.classList.toggle('on', q === b)); m.querySelector('[data-a=both]').classList.remove('off'); }; });
      U.click(m, k => { if (k === 'x') return U.modal(); if (why < 0) { snd.play('fail'); return U.toast(_t('까닭을 먼저 골라 주세요')); } U.modal(); this.report(w, WHY[why]); if (k === 'both') this.block(w); });
    });
  }
  async report(w, why) { const o = { g: 'kongtower', who: w.id, nick: nickName(w.n), why, x: w.log.join('\n').slice(0, 900), room: w.c, v: NETV, lang }, id = 'KT' + Date.now().toString(36) + rnd(1e9).toString(36); if (this.state === 'on' && await this.net.report(id, o)) return this.U.toast(_t('신고를 보냈어요. 알려 줘서 고마워요.'), 2600); ls.set('kong-report', [...(ls.get('kong-report') || []), [id, o, 0]].slice(-10)); this.U.toast(_t('지금은 신고를 보내지 못했어요. 다음에 이어지면 다시 보낼게요.'), 3400); }
  // 못 보낸 신고를 다시 보낸다
  async resend() { const L = ls.get('kong-report'); if (!Array.isArray(L) || !L.length || this.sending) return; this.sending = 1; const left = []; for (const [id, o, n] of L) if (!(await this.net.report(id, o)) && n < 20) left.push([id, o, n + 1]); ls.set('kong-report', left.length ? left : null); this.sending = 0; }
  askBlock(w = this.mate) { if (!w) return; const play = !!this.core && w.id === this.hisId(); this.U.modal(_t`<h2>이 친구를 차단할까요?</h2><p>${nickName(w.n)} 친구와 다시 만나지 않게 돼요. 설정에서 풀 수 있어요.${play ? _t(' 하던 판에서도 나가요.') : ''}</p><button class="btn pink" data-a="y"><b>차단하기</b></button><button class="btn plain" data-a="n">돌아가기</button>`, m => this.U.click(m, a => { this.U.modal(); if (a !== 'y') return; this.block(w); this.U.toast(_t('차단했어요')); })); }
  block(w) { const here = this.net.code && w.id === this.hisId(), host = !this.net.me; blocked.add(w.id); if (this.mate === w) this.mate = null; if (!here) return this.paint(); this.chat.reset(); if (this.core) this.G.goHome(); else if (host) this.free(); else this.net.leave().then(() => { this.net.watch(); this.paint(); }); }
  // 서버에 있는 내 정보 지우기
  askErase() { if (!this.net.known) return this.U.toast(_t('서버에 저장된 내 정보가 없어요')); this.U.modal(_t('<h2>온라인 정보를 지울까요?</h2><p>서버에 있는 내 익명 번호와 방 정보를 지워요. 이 폰에 저장된 별과 키우기 기록은 그대로 남아요.</p><button class="btn pink" data-a="y"><b>지우기</b></button><button class="btn plain" data-a="n">돌아가기</button>'), m => this.U.click(m, async a => { this.U.modal(); if (a !== 'y') return; try { await this.net.erase(); this.state = 'off'; this.mate = null; guard.set(false); this.chat.reset(); ls.set('kong-report'); this.U.toast(_t('온라인 정보를 모두 지웠어요'), 2600); } catch (e) { console.warn('erase', e.message); this.U.toast(_t('지금은 지우지 못했어요. 인터넷을 확인하고 다시 해 주세요.'), 3000); } })); }
  // 손님 자리를 비운다
  free() { return this.net.write({ gu: null, gn: null, gm: null, gl: null, og: null, cg: null, ch: null, eg: null }); }
  // 판이 끝나고 대기방으로
  lobby() { this.openChat(false); const r = this.net.room, me = this.net.me; this.core = null; ls.set('kong-vs'); if (r && !r.lf) this.net.write(me ? { gl: r.rd, gm: this.meta() } : { st: 'wait' }); this.U.tab = 'duo'; this.G.goHome(); if (r?.lf) this.gone(); }
  gone() { this.U.toast(_t('친구가 방을 나갔어요')); this.net.leave().then(() => this.paint()); }
  async quit() { this.core = null; this.openChat(false); this.back = 0; ls.set('kong-vs'); await this.net.leave(); if (this.U.tab !== 'duo') this.shut(); this.paint(); }
  // 방이 바뀔 때마다
  room(v) {
    const n = this.net; if (v && n.me && v.gu !== n.uid) { this.U.toast(_t('방에서 나왔어요')); n.drop(); if (this.core) this.core.left = 'left'; n.watch(); return this.paint(); }
    if (v && this.talkIn !== n.code) { this.talkIn = n.code; this.ch = 0; this.chat.reset(); } if (v) { const h = this.hisId(); if (h && this.mate?.id !== h) this.mate = { id: h, n: this.him(), c: n.code, log: [] }; if (h !== this.hisWas) { if (this.hisWas && !n.me) this.chat.reset(); this.hisWas = h; this.ch = 0; } if (h && v.st === 'wait' && blocked.has(h)) { if (!n.me) return this.free(); this.U.toast(_t('차단한 친구의 방이에요')); return n.leave().then(() => { n.watch(); this.paint(); }); } this.hear(v); }
    if (!v) { if (this.core && !this.core.solo) this.core.left = 'left'; else if (!this.core && !this.moving) this.U.toast(_t('방이 닫혔어요')); return this.paint(); }
    const rd = n.code + '/' + v.rd; if (v.st === 'play' && rd !== this.rd && v.gu) { this.rd = rd; this.begin(v); } // 방 번호까지 견주어야 새 방의 첫 판도 시작된다
    this.core?.see(v);
    const o = v['e' + (n.me ? 'h' : 'g')]; if (o && o.n !== this.em.seen) { const first = this.em.seen === undefined && this.em.code !== n.code; this.em.seen = o.n; this.em.code = n.code; if (!first || o.n <= 1) this.bubble(o.i, 0); }
    if (!this.core && v.lf && v.lf !== n.uid) return this.gone(); if (!n.me && v.gu && v.st === 'wait' && v.og === 0) { this.awayT ??= setTimeout(() => { this.awayT = null; const r = n.room; if (r?.gu && r.og === 0 && r.st === 'wait') { this.free(); this.U.toast(_t('친구 연결이 끊겨서 자리를 비웠어요')); } }, 20000); } else if (v.og) { clearTimeout(this.awayT); this.awayT = null; }
    if (!this.core) { this.dressMate(v); this.paint(); }
  }
  begin(v) {
    const n = this.net, re = this.back; this.back = 0; this.em.seen ??= v['e' + (n.me ? 'h' : 'g')]?.n ?? 0; this.sent = {}; this.saveT = 0; this.asked = 0; this.done = 0; n.unlist(); this.G.H.close(); this.G.H.dress(); this.dressMate(v);
    if (v.m === 'vs') { this.core = new Versus(n, v, n.me, re ? ls.get('kong-vs') : null); this.core.swap = false; } else this.core = new Coop(n, v, n.me, !re);
    $('#app').dataset.duo = this.core.kind; $('#duo').innerHTML = _t`<button class="who" data-f="peek"><img alt="" src="${this.G.view.heroIcon('me', 1, 1, 1)}"><span><b>${this.hisName()}</b><small></small></span></button>${v.m === 'coop' ? _t`<button class="mini" data-f="gift">${I3('coin')}<span>${RULES.gift} 보내기</span></button>` : ''}${this.chat.on ? _t`<button class="mini em" data-f="chat" aria-label="채팅">${icon('talk')}<em hidden></em></button>` : ''}<button class="mini em" data-f="emo" aria-label="이모티콘">${icon('smile')}</button>`; this.tray(); this.openChat(false); if (this.chat.unread) this.dot(0);
    if (this.core.sim) this.show(); else this.U.modal(_t('<h2>판을 다시 불러오는 중</h2><p>친구 폰에서 받아 오고 있어요.</p><button class="btn plain" data-a="x">그만두기</button>'), m => this.U.click(m, () => { this.U.modal(); this.quit(); }));
  }
  show() { const c = this.core; this.G.begin(c.sim); c.swap = false; this.fix(); this.U.banner(c.kind === 'vs' ? _t('겨루기') : `${epLabel(c.sim.stageIndex)} ${EPISODES[c.sim.stageIndex].name}`, c.kind === 'vs' ? _t('끝까지 버티는 쪽이 이겨요!') : _t('둘이서 별등대를 지켜요!')); }
  fix() { const s = this.G.sim; if (s) s.cur = s.P[this.who]; }
  get who() { return this.core?.kind === 'coop' ? this.core.me : 0; }

  // ── 판을 하는 동안 ──
  do(f, a) {
    const c = this.core, s = this.G.sim; if (!s || s.over) return; if (f === 'chooseCard') { f = 'card'; this.sent.card = s.cardFor; } else if (f === 'chooseSpec') { f = 'spec'; a = [a, s.specAsk.find(q => !this.sent['s' + q])]; this.sent['s' + a[1]] = 1; }
    if (c.kind === 'coop' && !c.solo) snd.play('tap'); const v = c.cmd(f, a); this.fix(); return v;
  }
  offer() { const s = this.G.sim; if (s.specAsk.some(q => !this.sent['s' + q] && s.hero(q))) return 'spec'; return s.offer && this.sent.card !== s.cardFor ? 'offer' : null; }
  frame(dt) { // 돌려준 값이 0이면 화면도 멈춘다
    const c = this.core, U = this.U, G = this.G; c.frame(dt); if (c.swap) { c.swap = false; if (!G.sim) { U.modal(); this.show(); } else { G.sim = c.sim; G.view.reset(); } } if (!G.sim) { if (c.left) { U.modal(); this.quit(); U.toast(_t('친구가 이미 나갔어요')); } return 0; } this.fix(); const s = G.sim;
    if (c.kind === 'vs') { if (!c.end && !s.over && (this.saveT += dt) > 3) { this.saveT = 0; ls.set('kong-vs', c.save()); } this.strip(); const l = c.lead; if (l > 0 && l < 3.4) { const k = Math.ceil(l); if (this.cnt !== k) { this.cnt = k; U.banner(String(k), _t('곧 시작해요')); snd.play('tap'); } } this.wait(!this.net.online && !c.end ? [_t('연결이 끊겼어요'), _t('다시 잇고 있어요. 오래 끊기면 져요.')] : null); return 1; }
    // 협동: 멈춤, 기다림, 혼자 남았을 때
    if (c.left && !c.solo && !s.over) { c.goSolo(); this.fix(); this.net.leave(); U.toast(_t('친구가 나갔어요. 남은 친구들을 이어받아요!')); }
    if (c.lost && !c.solo && !this.asked && !s.over) { this.asked = 1; U.modal(_t('<h2>친구가 먼저 이어 갔어요</h2><p>연결이 끊긴 동안 친구가 혼자 이어서 하고 있어요.</p><button class="btn green" data-a="y"><b>나도 혼자 이어서 하기</b></button><button class="btn plain" data-a="n">나가기</button>'), m => U.click(m, a => { U.modal(); if (a === 'n') return G.goHome(); c.goSolo(); this.fix(); this.net.leave(); })); }
    if (c.paused != null && !this.pz && !this.asked && !s.over) { this.pz = 1; const mine = c.paused === c.me; U.modal(_t`<h2>잠깐 쉬는 중</h2><p>${mine || c.solo ? _t('내가 멈췄어요.') : this.hisName() + _t(' 친구가 멈췄어요.')} 누구나 다시 시작할 수 있어요.</p>${U.toggles()}<button class="btn green go" data-a="c"><b>계속하기</b></button><button class="btn plain" data-a="h">나가기</button><p class="note">나가면 남은 친구가 이어서 해요.</p>`, m => { U.bindToggles(m); U.click(m, a => { if (a === 'h') { U.modal(); this.pz = 0; return G.goHome(); } c.cmd('play'); }); }); } else if (c.paused == null && this.pz) { this.pz = 0; U.modal(); }
    if (c.wait > 45 && !c.solo && !s.over) this.alone(); const bad = c.wait > 2.5 && !c.solo && !s.over && !this.asked; this.wait(bad ? [this.net.fresh ? _t('친구를 기다리는 중') : _t('연결이 끊겼어요'), this.net.fresh ? _t('친구 연결이 느리거나 끊겼어요.') : _t('다시 잇고 있어요.'), c.wait > 7] : null); this.strip(); return c.wait > 0.6 || c.paused != null || c.asking ? 0 : Math.sqrt(c.speed);
  }
  alone() { const c = this.core; this.net.write({ solo: this.net.uid }); c.goSolo(); this.fix(); this.net.part(); this.wait(); this.U.toast(_t('친구들을 이어받아 혼자 계속해요!')); }
  wait(t) { const e = $('#wait'), k = t ? t.join('|') : ''; if (this.wk === k) return; this.wk = k; e.hidden = !t; if (!t) return; e.innerHTML = `<i class="spin"></i><b>${t[0]}</b><p>${t[1]}</p>${t[2] ? _t('<button class="btn green"><b>혼자 이어서 하기</b></button>') : ''}`; const b = e.querySelector('button'); if (b) b.onclick = () => { snd.unlock(); this.alone(); }; }
  strip() {
    const c = this.core, s = this.G.sim, e = $('#duo small'); if (!e) return; let t;
    if (c.kind === 'vs') { const o = c.other; t = !o ? _t('준비 중') : c.still > 5 && !c.end ? _t`연결 끊김 ${Math.max(0, Math.ceil(GONE - c.still))}초` : _t`<img alt="목숨" src="img/i_heart.webp">${Math.max(0, +o.l || 0)} · 웨이브 ${+o.w || 0}`; const L = s.started && !s.over; document.querySelectorAll('#tray [data-s]').forEach(b => { const k = +b.dataset.s, q = s.sendCost(k); b.querySelector('small span').textContent = q; b.classList.toggle('off', !L || s.gold < q || s.sendCd > 0); }); $('#sendb').classList.toggle('off', !L); $('#sendb small').textContent = s.sendCd > 0 ? Math.ceil(s.sendCd) + _t('초') : ''; }
    else { const o = s.P[1 - c.me]; t = c.solo ? _t('나갔어요') : _t`<img alt="금화" src="img/i_coin.webp">${o.gold} · 친구 ${s.heroes.filter(h => h.o === o.i).length}`; $('#duo').classList.toggle('solo', !!c.solo); } if (this.st !== t) { this.st = t; e.innerHTML = t; }
    if (this.pk && c.kind === 'vs') this.board();
  }
  tray(k) { const e = $('#tray'), r = $('#row0'); if (!k || r.dataset.tray === k) { delete r.dataset.tray; return; } r.dataset.tray = k; snd.play('tap'); const v = this.G.view; e.className = k; e.innerHTML = (k === 'emo' ? EMOTES.map(([h, t], i) => `<button data-e="${i}" style="--c:${HEROES[h].dark}"><img alt="" src="${v.heroIcon(h, 1, 1)}"><span>${t}</span></button>`) : SENDS.map((q, i) => `<button data-s="${i}" style="--c:#8a2050"><img alt="" src="${v.foeIcon(q.t)}"><b>${q.name}</b><small>${I3('coin', '')}<span>${q.cost}</span></small></button>`)).join('') + _t`<button class="x" aria-label="닫기">${icon('x')}</button>`; }
  say(i) { const t = performance.now(); if (t - (this.sayT || -9e9) < 1500) return; this.sayT = t; this.em.n = Math.max(this.em.n || 0, Date.now() % 1e9) + 1; this.net.write({ ['e' + (this.net.me ? 'g' : 'h')]: { n: this.em.n, i } }); this.bubble(i, 1); this.tray(); }
  bubble(i, mine, say) { const [h, t] = say ? ['me', ''] : emote(i), e = document.createElement('div'); e.className = 'bub ' + (mine ? 'me' : ''); e.innerHTML = `<img alt="" src="${this.G.view.heroIcon(h, 3, 0, mine ? 0 : 1)}"><span><small>${mine ? _t('나') : this.hisName()}</small>${t}</span>`; if (say) { e.classList.add('say2'); e.querySelector('span').append(say); } $('#bubs').append(e); snd.play('coin'); setTimeout(() => e.remove(), say ? 5000 : 2600); while ($('#bubs').children.length > 3) $('#bubs').firstChild.remove(); }
  // 상대 판 구경하기
  peek() { if (this.core.kind !== 'vs' || this.U.open) return; snd.play('tap'); this.pk = 1; this.U.modal(_t`<h2>${this.hisName()}의 판</h2><canvas id="pkc" width="420" height="600"></canvas><p id="pkt"></p><button class="btn green" data-a="x"><b>내 판으로</b></button>`, m => this.U.click(m, () => { this.pk = 0; this.U.modal(); })); this.pkn = null; this.board(); }
  board() {
    const c = $('#pkc'), o = this.core.other; if (!c) { this.pk = 0; return; } if (!o || this.pkn === o.n) return; this.pkn = o.n; const g = c.getContext('2d'), s = this.G.sim, u = Math.floor(420 / s.cols), K = u / 60; if (c.height !== u * s.rows) c.height = u * s.rows; g.clearRect(0, 0, 420, 700); for (let z = 0; z < s.rows; z++) for (let x = 0; x < s.cols; x++) { const k = x + ',' + z; g.fillStyle = s.pathSet.has(k) ? '#d9b98a' : s.cellSet.has(k) ? ((x + z) % 2 ? '#5a49a8' : '#5342a0') : '#2c2066'; g.beginPath(); g.roundRect(x * u + 2, z * u + 2, u - 4, u - 4, 12); g.fill(); }
    this.pi ||= {}; for (const q of String(o.p || '').split('|').slice(0, 30)) { const m = /^([a-z+]+)(\d)@(\d+),(\d+)$/.exec(q); if (!m || m[1].split('+').some(k => !HEROES[k])) continue; const [, k, t, x, z] = m, src = this.G.view.heroIcon(k, +t, 0, 1), im = this.pi[src] ||= Object.assign(new Image(), { src, onload: () => { this.pkn = null; } }); if (im.complete && im.naturalWidth) g.drawImage(im, x * u - 4, z * u - 10, 68 * K, 68 * K); g.fillStyle = '#ffd84a'; g.strokeStyle = '#2a1250'; g.lineWidth = 4; g.font = '17px Jua'; g.textAlign = 'center'; const S = +t > 5 ? _t('콤비') : '★'.repeat(+t); g.strokeText(S, x * u + u / 2, z * u + u - 3); g.fillText(S, x * u + u / 2, z * u + u - 3); }
    $('#pkt').textContent = _t`웨이브 ${+o.w || 0} · 목숨 ${+o.l || 0} · 적 ${+o.e || 0}`;
  }
  pause() { const c = this.core, U = this.U; if (c.kind === 'coop') return c.cmd('pause'); if (U.open) return; U.modal(_t`<h2>겨루기는 멈출 수 없어요</h2><p>이 창을 보는 동안에도 판은 계속돼요.</p>${U.toggles()}<button class="btn green go" data-a="c"><b>계속하기</b></button><button class="btn plain" data-a="h">그만두기</button><p class="note">그만두면 친구가 이겨요.</p>`, m => { U.bindToggles(m); U.click(m, a => { U.modal(); if (a === 'h') this.G.goHome(); }); }); }
  hidden() { const c = this.core; if (c?.kind === 'coop' && !this.G.sim?.over) { c.cmd('pause'); if (!c.solo && c.host) { c.clock = 1; c.produce(0); } } else if (c?.kind === 'vs' && !c.end) ls.set('kong-vs', c.save()); }
  result() {
    if (this.done) return; const c = this.core, s = this.G.sim, U = this.U, o = s.over, vs = c.kind === 'vs'; if (vs && !c.end) { this.wait([_t('끝! 결과를 확인하는 중'), _t('친구 판을 기다리고 있어요.')]); return; } this.done = 1; this.wait(); this.tray(); ls.set('kong-vs');
    const res = vs ? c.end.res : o.win ? 'win' : 'lose', quick = vs && s.wave < 4, r = vs ? (quick ? 5 : { win: 60, draw: 40, lose: 25 }[res]) + Math.min(20, s.wave) * 2 : s.reward(); data.earned += r; if (!vs && o.win && count('clear')) U.toast(_t('임무 완료')); save(); snd.setMood('home'); snd.play(res === 'lose' ? 'lose' : 'win'); if (res === 'win') for (let i = 0; i < 6; i++) setTimeout(() => this.G.sim === s && this.G.view.burst((Math.random() - 0.5) * 5, 2, (Math.random() - 0.5) * 6, ['#ffd23f', '#ff7fb8', '#7fe0ff', '#9cf04a'], 40, { v: 3, up: 4, l: 1.3, s: 0.3, k: [12, 2, 0] }), i * 160);
    const why = vs ? { left: _t('친구가 나가서 이겼어요.'), gone: res === 'win' ? _t('친구 연결이 끊겨서 이겼어요.') : _t('연결이 오래 끊겨서 졌어요.'), end: res === 'draw' ? _t('똑같이 버텼어요!') : _t`웨이브 ${s.wave}까지 버텼어요.` }[c.end.why] || '' : o.win ? _t('둘이서 별등대를 지켰어요!') : _t`웨이브 ${o.wave}까지 갔어요. 한 번 더 해 볼까요?`, more = !c.solo && !c.left && this.net.code && this.net.room && !this.net.room.lf;
    const dmg = [0, 0]; if (!vs) for (const [k, v] of Object.entries(s.stats.own || {})) dmg[k] += v; const tot = dmg[0] + dmg[1] || 1, nm = [this.net.room?.hn, this.net.room?.gn];
    const top = [...s.heroes].filter(h => h.o === this.who).sort((a, b) => b.tier - a.tier).slice(0, 3).map(h => this.G.view.heroIcon(h.kind, h.tier)), tri = [top[1], top[0], top[2]].filter(Boolean);
    setTimeout(() => { if (this.G.sim !== s) return; U.modal(_t`<div class="ribbon ${res === 'lose' ? 'lost' : ''}">${{ win: _t('승리!'), lose: vs ? _t('아쉽게 졌어요') : _t('아쉬워요'), draw: _t('비겼어요!') }[res]}</div><div class="win ${res === 'lose' ? 'lost' : ''}" style="--c:#ffcf3f">${res === 'lose' ? '' : '<div class="rays"></div>'}${tri.map(q => `<img alt="" src="${q}">`).join('')}</div>${!vs && o.win ? `<div class="stars">${[1, 2, 3].map(i => `<i class="${i <= o.stars ? 'on' : ''}"></i>`).join('')}</div>` : ''}<p>${why}</p>${!vs && nm[0] && nm[1] ? `<div class="bars">${[0, 1].map(i => `<div style="--c:${i === c.me ? '#58e6ff' : '#ff9a3a'}"><span>${i === c.me ? _t('나') : _t('친구')}</span><u style="width:${dmg[i] / Math.max(...dmg, 1) * 100}%"></u><s>${Math.round(dmg[i] / tot * 100)}%</s></div>`).join('')}</div>` : ''}<div class="reward">${I3('dust', '')}별가루 +${r}</div>${more ? _t('<button class="btn big sheen" data-a="m"><b>한 판 더</b></button>') : ''}<button class="btn plain" data-a="h">나가기</button>`, m => U.click(m, a => { U.modal(); if (a === 'm') this.lobby(); else this.G.goHome(); })); }, res === 'lose' ? 700 : 1200);
  }

  // ── '함께' 탭 ──
  // 글을 쓰는 중에 화면이 바뀌어도 입력칸은 그대로 두고 둘레만 다시 그린다
  paint() { if (this.U?.tab !== 'duo' || this.G.sim) return; const n = this.net, k = this.key(); if (this.pkey === k && $('#duoA')) { const [a, b] = n.code && n.room ? this.lobbyHtml(n.room) : this.listHtml(); $('#duoA').innerHTML = a; $('#duoB').innerHTML = b; } else this.U.home(true); }
  key() { const n = this.net; return n.code && n.room ? 'r' + n.code + (n.room.gu && this.chat.on ? 'c' : '') : this.state === 'on' && !this.moving ? 'list' : ''; }
  html() {
    const n = this.net, r = n.room, v = this.G.view, two = (L, mid) => `<div id="duoA" class="part">${L[0]}</div>${mid}<div id="duoB" class="part">${L[1]}</div>`; this.pkey = this.key(); if (n.code && r) return two(this.lobbyHtml(r), this.pkey.endsWith('c') ? '<div id="lchat"></div>' : ''); const who = this.nickCard();
    if (this.state !== 'on' || this.moving) return _t`<div class="head"><h3>함께 하기</h3></div>${who}<div class="wait">${this.state === 'fail' ? _t`<b>지금은 이을 수 없어요</b><p>인터넷을 확인해 주세요. 함께 하기는 설치한 콩타워 앱이나 콩타워 주소에서 열려요.</p><button class="btn green" data-x="retry"><b>다시 해 보기</b></button>` : _t('<i class="spin"></i><b>친구들과 잇는 중</b>')}</div>`;
    return two(this.listHtml(who), _t('<form class="code" id="codef"><input id="codei" inputmode="numeric" pattern="[0-9]*" maxlength="6" autocomplete="off" placeholder="방 번호 여섯 자리" aria-label="방 번호"><button class="btn green"><b>들어가기</b></button></form>'));
  }
  nickCard() { return _t`<div class="card nick" style="--c:#6a56f0"><img class="p s" alt="" src="${this.G.view.heroIcon('me', 1, 1)}"><div><b>${nickName(this.nick)}</b><p>친구에게 보이는 내 아이디예요</p></div><button class="btn violet" data-h="id"><b>바꾸기</b></button></div>`; }
  listHtml(who = this.nickCard()) {
    const v = this.G.view, L = this.net.rooms().filter(q => !blocked.has(q.h)); return [_t`<div class="head"><h3>함께 하기</h3></div>${who}<div class="two">${Object.entries(MODE).map(([k, M]) => _t`<button class="btn mk ${k === 'vs' ? 'pink' : 'teal'}" data-x="make" data-m="${k}"><img alt="" src="img/i_${M[2]}.webp"><span><b>${M[0]} 방 만들기</b><small>${M[3]}</small></span></button>`).join('')}</div>`, _t`<h3 class="sec">열린 방 ${L.length ? `<em>${L.length}</em>` : ''}</h3>` +
      (L.length ? L.map(q => { const M = MODE[q.m] || MODE.coop, ok = q.v === NETV, e = EPISODES[q.e] || EPISODES[0]; return `<div class="card" style="--c:${M[1]}"><img class="p s" alt="" src="${v.heroIcon(face(q.n), 1, 1)}"><div><b>${nickName(q.n)}</b><p><span class="tag" style="background:${M[1]}">&nbsp;${M[0]}</span> ${q.m === 'vs' ? '' : epLabel(e.id) + ' '}${e.name}</p></div><button class="btn ${ok ? 'green' : 'plain off'}" data-x="join" data-c="${q.c}" ${ok ? '' : 'disabled'}><b>${ok ? _t('들어가기') : _t('버전이 달라요')}</b></button></div>`; }).join('') : _t('<p class="note">아직 열린 방이 없어요. 방을 만들면 모두에게 보여요.</p>')) + this.mateRow()];
  }
  // 방을 나간 뒤에도 방금 만난 친구를 신고하거나 차단할 수 있게
  mateRow() { const w = this.mate; return w && !blocked.has(w.id) ? _t`<div class="opt mate"><span><small>방금 함께한 친구</small>${nickName(w.n)}</span><button class="btn violet" data-x="report"><b>신고</b></button><button class="btn violet" data-x="block"><b>차단</b></button></div>` : ''; }
  lobbyHtml(r) {
    const n = this.net, v = this.G.view, M = MODE[r.m] || MODE.coop, e = EPISODES[r.e] || EPISODES[0], full = !!r.gu, okG = full && r.gl === r.rd && r.og !== 0, seat = (i, nk, on, t) => `<div class="seat ${nk ? '' : 'empty'}" style="--c:${i ? '#ff9a3a' : '#58e6ff'}">${nk ? `<img alt="" src="${v.heroIcon('me', 3, 0, i === n.me ? 0 : 1)}"><b>${nickName(nk)}</b><small>${i === n.me ? _t('나') : on ? t : _t('잠깐 자리를 비웠어요')}</small>` : _t('<i class="spin"></i><b>친구를 기다려요</b>')}</div>`;
    return [`<div class="head"><h3>${M[0]}</h3><span class="tag" style="background:${M[1]}">&nbsp;${r.m === 'vs' ? '' : epLabel(e.id) + ' '}${e.name}${r.d === 'hard' ? ' ' + DIFFS.hard.name : ''}</span></div><div class="seats">${seat(0, r.hn, r.oh !== 0, _t('방장'))}<em>${r.m === 'vs' ? _t('대') : '+'}</em>${seat(1, full && r.gn, r.og !== 0, okG ? _t('준비됐어요') : _t('아직 결과를 보고 있어요'))}</div>` +
      (full ? '' : _t`<div class="codebig"><small>방 번호</small><b>${n.code.slice(0, 3)} ${n.code.slice(3)}</b><button class="btn violet" data-x="share"><b>초대 보내기</b></button></div><p class="note">${r.pub ? _t('열린 방 목록에서 누구나 들어올 수 있어요.') : _t('번호나 초대를 받은 친구만 들어올 수 있어요.')}</p>` + this.mateRow()) + (full ? `<div class="emos">${EMOTES.map(([h, t], i) => `<button data-x="emo" data-i="${i}">${t}</button>`).join('')}</div>` : ''), (n.me ? `<div class="wait"><i class="spin"></i><b>${r.oh === 0 ? _t('방장이 잠깐 자리를 비웠어요') : r.st === 'play' ? _t('방장이 아직 결과를 보고 있어요') : _t('방장이 시작하면 바로 시작해요')}</b></div>` : _t`<button class="btn big ${okG ? 'sheen' : 'off'}" data-x="start" ${okG ? '' : 'disabled'}><b>시작</b></button>`) + _t('<button class="btn plain" data-x="leave">방 나가기</button>') + (r.m === 'vs' ? _t('<p class="note">겨루기는 둘 다 키우기와 유물 없이 똑같이 시작해요. 금화로 상대에게 적을 보낼 수 있어요.</p>') : _t`<p class="note">자리는 한 사람에 ${RULES.coopCap}명씩, 금화는 따로 써요. 각자 키운 힘과 유물이 그대로 들어가요.</p>`)];
  }
  bind(b) { b.querySelector('#lchat')?.append(this.chat.el); this.chat.draw(); const f = b.querySelector('#codef'); if (!f) return; const i = f.querySelector('input'); i.value = this.typed || ''; i.oninput = () => { i.value = this.typed = i.value.replace(/\D/g, '').slice(0, 6); }; f.onsubmit = e => { e.preventDefault(); snd.unlock(); i.blur(); if (!/^\d{6}$/.test(i.value)) { snd.play('fail'); return this.U.toast(_t('방 번호는 숫자 여섯 자리예요')); } const c = i.value; this.typed = ''; this.join(c); }; if (this.focus) { i.focus(); } }
  click(b) {
    const x = b.dataset.x, n = this.net; snd.play('tap'); if (x === 'roll') { this.roll(); this.paint(); } else if (x === 'retry') { this.state = 'off'; this.open(); } else if (x === 'join') this.join(b.dataset.c); else if (x === 'make') { this.mode = b.dataset.m; this.sheet(); } else if (x === 'start') this.start(); else if (x === 'leave') { this.net.leave().then(() => { this.net.watch(); this.paint(); }); this.paint(); } else if (x === 'emo') this.say(+b.dataset.i); else if (x === 'share') this.share(); else if (x === 'report') this.askReport(); else if (x === 'block') this.askBlock();
  }
  sheet() {
    const U = this.U, top = reach(); if (this.ep == null || this.ep > top) this.ep = Math.min(top, U.pick === 'endless' ? 0 : U.pick); const M = MODE[this.mode], draw = () => { const E = EPISODES[this.ep], hd = this.hard && data.stars.normal[this.ep]; U.modal(_t`<h2>${M[0]} 방 만들기</h2><p>${M[3]}</p><div class="stepper"><button data-a="-" aria-label="이전" ${this.ep ? '' : 'disabled'}>${icon('left')}</button><div style="background-image:url(${thumb(E.ch)})"><small>${this.mode === 'vs' ? _t('맵') : epLabel(this.ep)}</small><b>${E.name}</b></div><button data-a="+" aria-label="다음" ${this.ep < top ? '' : 'disabled'}>${icon('right')}</button></div><div class="two"><button class="btn plain" data-a="<" ${this.ep > 4 ? '' : 'disabled'}><b>앞 장</b></button><button class="btn plain" data-a=">" ${this.ep + 5 <= top ? '' : 'disabled'}><b>다음 장</b></button></div>${this.mode === 'coop' ? _t`<div class="seg"><button data-a="e" class="${hd ? '' : 'on'}">보통</button><button data-a="h" class="${hd ? 'on' : ''}" ${data.stars.normal[this.ep] ? '' : 'disabled'}>어려움</button></div>` : ''}<div class="seg"><button data-a="p" class="${this.pub ? 'on' : ''}">모두에게 보이기</button><button data-a="q" class="${this.pub ? '' : 'on'}">번호로만</button></div><button class="btn big" data-a="go"><b>방 만들기</b></button><button class="btn plain" data-a="x">닫기</button>`, m => { if (this.drawn) m.firstChild.style.animation = 'none'; this.drawn = 1; m.querySelectorAll('[data-a]').forEach(b => { b.onclick = () => { snd.unlock(); snd.play('tap'); const a = b.dataset.a; if (a === '-') this.ep--; else if (a === '+') this.ep++; else if (a === '<') this.ep = Math.max(0, this.ep - 5); else if (a === '>') this.ep = Math.min(top, this.ep + 5); else if (a === 'e') this.hard = 0; else if (a === 'h') this.hard = 1; else if (a === 'p') this.pub = true; else if (a === 'q') this.pub = false; else { this.drawn = 0; return a === 'go' ? this.make() : U.modal(); } draw(); }; }); }); }; draw();
  }
  async share() { const u = location.origin + location.pathname.replace(/index\.html$/, '') + '?room=' + this.net.code, t = _t`콩타워에서 같이 하자! 방 번호 ${this.net.code}`; try { if (navigator.share) return await navigator.share({ title: _t('콩타워'), text: t, url: u }); await navigator.clipboard.writeText(t + '\n' + u); this.U.toast(_t('초대 글을 복사했어요. 친구에게 붙여 넣어 보내세요.')); } catch (e) { if (e.name !== 'AbortError') this.U.toast(_t('방 번호를 알려 주세요: ') + this.net.code); } }
}
