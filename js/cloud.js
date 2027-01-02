// 기록 지키기. 게임 기록은 세 곳에 둔다: 이 폰의 저장소(save.js), 이 폰의 다른 보관함(IndexedDB), 그리고 서버.
// 서버의 자리는 열두 글자 저장 번호로 정해진다(rooms/KT-S-<번호>). 번호를 아는 폰만 읽고 이어 쓸 수 있고, 이름이나 연락처는 담지 않는다.
// 폰의 저장 공간이 통째로 지워져도 번호를 넣으면 돌아온다. 두 폰에 같은 번호를 넣으면 기록이 서로 이어진다.
import { _t } from './i18n.js';
import { data, clean, save, join, peek, isNew, stale, allStars, level, VER, on } from './save.js'; import { levelOf } from './look.js'; import * as snd from './audio.js'; import { $ } from './ui.js';
const AB = 'ABCDEFGHJKMNPQRSTUVWXYZ23456789', KEY = 'kong-cloud', AT = c => 'rooms/KT-S-' + c, MIN = 20000, DAY = 864e5;
const wait = ms => new Promise(r => setTimeout(r, ms)), sha = async t => [...new Uint8Array(await crypto.subtle.digest('SHA-256', new TextEncoder().encode(t)))].map(x => x.toString(16).padStart(2, '0')).join('');
export const tidy = t => String(t || '').toUpperCase().replace(/[^A-Z0-9]/g, ''), okCode = c => c.length === 12 && [...c].every(x => AB.includes(x)), pretty = c => c.match(/.{1,4}/g)?.join('-') || '';
const fresh = () => [...crypto.getRandomValues(new Uint32Array(12))].map(v => AB[v % AB.length]).join('');
// 폰 안의 두 번째 보관함. 저장소만 비워졌을 때 여기서 되살린다
const vault = {
  db: null, open() { return this.db ||= new Promise((y, n) => { const r = indexedDB.open('kong-tower-safe', 1); r.onupgradeneeded = () => r.result.createObjectStore('s'); r.onsuccess = () => y(r.result); r.onerror = r.onblocked = () => n(r.error); }); },
  async get(k) { const d = await this.open(); return new Promise((y, n) => { const r = d.transaction('s').objectStore('s').get(k); r.onsuccess = () => y(r.result ?? null); r.onerror = () => n(r.error); }); },
  async put(k, v) { const d = await this.open(); return new Promise((y, n) => { const t = d.transaction('s', 'readwrite'); t.objectStore('s').put(v, k); t.oncomplete = y; t.onerror = t.onabort = () => n(t.error); }); },
};
const readSt = () => { try { const o = JSON.parse(localStorage.getItem(KEY)); return o && typeof o === 'object' ? o : {}; } catch { return {}; } };

export class Cloud {
  // st: code 저장 번호, n 서버 기록의 차례, w 마지막으로 올린 내 기록의 차례, at 올린 때, off 끔
  constructor(G) { this.G = G; this.st = readSt(); this.last = 0; on.save = () => this.soon(); }
  get U() { return this.G.U; }
  get code() { return okCode(this.st.code || '') ? this.st.code : ''; }
  get safe() { return !!this.code && !!this.st.at && !this.st.off; }
  keep(o) { Object.assign(this.st, o); try { localStorage.setItem(KEY, JSON.stringify(this.st)); } catch { /* 저장이 막힌 곳 */ } vault.put('st', { ...this.st }).catch(() => {}); }

  // ── 켤 때 ── 저장소가 비었는데 다른 보관함에 기록이 있으면 첫 화면이 뜨기 전에 되살린다
// 느린 폰에서는 첫 화면이 먼저 뜰 수 있다. 그때는 다 읽는 대로 되살리고, 다 읽기 전에는 어디에도 새로 적지 않는다
  async wake() {
    const read = Promise.all([vault.get('now'), vault.get('st')]).then(([v, s]) => this.revive(v, s)).catch(e => console.warn('vault', e?.message));
    const done = Promise.race([read, wait(15000)]).then(() => { this.ready = true; if (!isNew()) this.soon(); if (this.begun) this.sync(); }); await Promise.race([done, wait(2500)]);
  }
  revive(v, s) {
    if (!this.code && s?.code) { this.st = { ...s }; this.keep({}); }
    const d = v && num(v.ver) <= VER ? clean(JSON.parse(v.j)) : null; if (!d || stale() || !(d.earned > data.earned || (d.earned === data.earned && d.w > data.w))) return;
    const lost = isNew(); join(d); save(); this.mirror(); if (!this.begun) this.back = lost; else { this.show(); if (lost) this.U.toast(_t('지워진 기록을 되살렸어요!'), 3200); }
  }
  start() { // 첫 화면이 뜬 뒤
    this.begun = 1;
    try { if (!isNew()) navigator.storage?.persist?.().catch(() => {}); } catch { /* 없는 브라우저 */ }
    if (this.back) setTimeout(() => this.U.toast(_t('지워진 기록을 되살렸어요!'), 3200), 1900);
    const q = /^#save=([\w-]+)$/.exec(location.hash); if (q) { try { history.replaceState(null, '', location.pathname); } catch { /* 주소를 못 바꾸는 곳 */ } setTimeout(() => this.askLoad(q[1]), 900); }
    addEventListener('visibilitychange', () => { if (document.hidden) { this.mirror(); this.sync(true); } else { if (peek()) this.show(); this.sync(); } }); addEventListener('pagehide', () => this.mirror()); addEventListener('storage', e => { if (e.key === 'kaun-td-v1' && e.newValue && peek()) this.show(); else if (e.key === KEY) this.st = readSt(); }); addEventListener('online', () => this.sync());
    setTimeout(() => this.sync(), 2500);
  }
  show() { const G = this.G; if (G.sim || !this.U) return; G.H.dress(); G.B.team(); if (!this.U.open) this.U.home(true); if (!$('#prof').hidden) G.H.drawProf(); }

  // ── 저장할 때마다 ── 다른 보관함에는 곧바로, 서버에는 조금 모아서
  soon() { if (!this.ready || isNew() || stale()) return; clearTimeout(this.vt); this.vt = setTimeout(() => this.mirror(), 800); if (this.st.off) return; clearTimeout(this.ct); this.ct = setTimeout(() => this.sync(), Math.max(4000, MIN - (Date.now() - this.last))); }
  mirror() { if (!this.ready || isNew() || stale()) return; clearTimeout(this.vt); vault.put('now', { ver: VER, j: JSON.stringify(data) }).catch(e => console.warn('vault', e?.message)); }
  sync(fast) { if (!this.ready || !this.G.F || this.st.off || stale() || (isNew() && !this.code) || (fast && data.w === this.st.w)) return this.going || Promise.resolve(false); return this.going ||= this.turn(fast).then(() => { this.err = ''; return true; }, e => { this.err = e.message; console.warn('cloud', e.message); return false; }).finally(() => { this.going = null; this.last = Date.now(); if (this.code && this.err && !document.hidden) { clearTimeout(this.ct); this.ct = setTimeout(() => this.sync(), 60000); } this.paint(); }); }
  pack(n) { return { n, at: Date.now(), ver: VER, e: data.earned, s: allStars(), j: JSON.stringify(data) }; }
  // 서버의 기록을 먼저 읽고, 다른 폰이 더 적어 둔 것이 있으면 합친 다음에 올린다. 그래서 서버의 기록은 뒤로 가지 않는다
  async turn(fast) {
    const net = this.G.F.net; if (!this.code) return this.born(net);
    const d = await net.once('GET', AT(this.code) + '/d', undefined, fast); if (!d) return this.born(net, this.code); if (num(d.ver) > VER) { window.kongUp?.().catch(() => {}); throw new Error('newer'); }
    if (d.n !== this.st.n) { const q = clean(JSON.parse(d.j)), mine = data.w !== this.st.w || data.earned > q.earned; join(q, q.earned > data.earned || !mine); save(); this.mirror(); this.show(); if (!mine) return this.keep({ n: d.n, w: data.w, at: d.at }); }
    else if (data.w === this.st.w) return;
    const day = Math.floor(d.at / DAY); if (day !== Math.floor(Date.now() / DAY)) await this.put(net, '/b/' + day % 7, d).catch(() => {}); // 날이 바뀌면 어제의 기록을 따로 남긴다. 이레치를 둔다
    const w = data.w, o = this.pack((d.n || 0) + 1); await this.put(net, '/d', o, fast); this.keep({ n: o.n, w, at: o.at });
  }
  async born(net, code = fresh()) { const uid = await net.login(), w = data.w, o = this.pack(1); await net.once('PUT', AT(code), { h: uid, d: o }); const first = !this.st.at; this.keep({ code, n: 1, w, at: o.at }); if (first) setTimeout(() => this.U?.tab === 'home' && !this.G.sim && this.U.news(), 400); }
  // 다른 폰이 쓰던 자리면 내 번호로 바꾼 다음 적는다. 그래도 안 되면 새 자리를 만든다
  async put(net, p, o, fast) {
    const A = AT(this.code); try { return await net.once('PUT', A + p, o, fast); } catch (e) { if (e.message !== 'deny') throw e; }
    try { const uid = await net.login(); await net.once('PATCH', A, { h: uid, gu: uid }); await net.once('PATCH', A, { gu: null }); return await net.once('PUT', A + p, o); } catch (e) { if (e.message !== 'deny' || p !== '/d') throw e; }
    await this.born(net); delete data.seen.n_cloud; throw new Error('moved');
  }
  // 서버의 사본을 지우고 끈다. 폰의 기록은 그대로 둔다
  async drop() { const net = this.G.F.net; if (this.code) { await this.going; const A = AT(this.code), uid = await net.login(); try { await net.once('DELETE', A); } catch (e) { if (e.message !== 'deny') throw e; await net.once('PATCH', A, { h: uid, gu: uid }); await net.once('DELETE', A); } } clearTimeout(this.ct); this.keep({ code: '', n: 0, w: -1, at: 0, off: 1 }); }

  // ── 번호로 불러오기 ──
  async find(c) { const d = await this.G.F.net.once('GET', AT(c) + '/d'); if (d?.j) { if (num(d.ver) > VER) throw new Error('newer'); return { q: clean(JSON.parse(d.j)), n: d.n, at: d.at }; }
    const r = await fetch('gift.json?t=' + Date.now(), { cache: 'no-store' }), h = r.ok && await sha('kong-gift|' + c), g = h && (await r.json())[h]; return g ? { q: clean({ v: 2, dv: 2, ...g }), gift: 'g' + h.slice(0, 10), one: h.slice(0, 24) } : null; }
  // 선물 번호는 가장 먼저 받은 한 사람만 쓸 수 있다. 서버에 받은 사람을 적어 두고, 이미 적혀 있으면 주지 않는다
  async take(c, f) { await this.going; if (f.gift) { const net = this.G.F.net; await net.once('PUT', 'rooms/KT-G-' + f.one, { h: await net.login(), at: { '.sv': 'timestamp' } }); data.seen[f.gift] = 1; f.q.earned += data.earned; f.q.bon += data.bon; join(f.q, false); save(); } else { const old = this.code; join(f.q, f.q.earned > data.earned); this.keep({ code: c, n: f.n, w: -1, at: f.at, off: 0 }); save(); data.seen.n_cloud = 1; if (old && old !== c) this.G.F.net.once('DELETE', AT(old)).catch(() => {}); }
    data.tut = Math.max(data.tut, 1); data.seen.had = 1; save(); this.mirror(); this.G.U.lastPick = 0; this.show(); this.last = 0; await this.sync(); }

  // ── 화면 ──
  ago() { const m = Math.floor((Date.now() - this.st.at) / 6e4); return m < 1 ? _t('방금') : m < 60 ? _t`${m}분 전` : m < 1440 ? _t`${Math.floor(m / 60)}시간 전` : _t`${Math.floor(m / 1440)}일 전`; }
  get line() { return this.st.off ? _t('꺼져 있어요') : this.safe ? _t`마지막 저장: ${this.ago()}` : isNew() ? _t('한 판 하면 저장돼요') : this.err ? _t('인터넷이 이어지면 저장해요') : _t('저장하는 중이에요'); }
  rows() { return _t`<div class="opt cl"><span>서버 저장<small class="clv">${this.line}</small></span><button class="btn violet" data-cl="code"><b>저장 번호</b></button></div><div class="opt"><span>예전 기록</span><button class="btn violet" data-cl="load"><b>불러오기</b></button></div>`; }
  paint() { document.querySelectorAll('.clv').forEach(e => { e.textContent = this.line; }); }
  get hint() { return !data.seen.had && level() < 4; } // 처음이거나 기록이 지워진 폰이면 첫 화면에도 불러오기 단추를 둔다
  click(k) { snd.play('tap'); if (k === 'load') this.askLoad(); else this.card(); }
  card(first) {
    const U = this.U; if (this.st.off) return U.modal(_t`<h2>서버 저장이 꺼져 있어요</h2><p>폰의 저장 공간이 지워지면 기록을 되찾을 수 없어요.</p><button class="btn green" data-a="y"><b>서버 저장 켜기</b></button><button class="btn plain" data-a="x">닫기</button>`, m => U.click(m, a => { U.modal(); if (a !== 'y') return; this.keep({ off: 0 }); this.last = 0; this.sync().then(ok => { U.toast(ok ? _t('서버에 저장했어요') : _t('인터넷이 이어지면 저장해요'), 2600); if (U.tab === 'set') U.home(true); }); }));
    if (!this.code) { U.toast(isNew() ? _t('한 판 하면 저장 번호가 생겨요') : _t('서버에 저장하는 중이에요. 잠시 뒤 다시 눌러 주세요.'), 2800); this.last = 0; return this.sync(); }
    const c = pretty(this.code), pw = !!window.PasswordCredential, link = location.origin + location.pathname + '#save=' + this.code;
    U.modal(_t`<h2>${first ? _t('이제 기록이 서버에도 저장돼요!') : _t('내 저장 번호')}</h2><div class="idv code"><b>${c}</b><small class="clv">${this.line}</small></div><p>폰을 바꾸거나 기록이 지워지면 이 번호로 되찾아요. 화면을 캡처하거나 나에게 보내 두세요.</p><button class="btn green" data-c="send"><b>나에게 보내기</b></button>${pw ? _t`<button class="btn blue" data-c="pw"><b>구글 비밀번호에 보관하기</b></button>` : ''}<button class="btn violet" data-c="copy"><b>번호 복사하기</b></button><p class="note">번호를 아는 사람은 이 기록을 불러올 수 있어요. 가족에게만 알려 주세요.</p><button class="btn plain" data-a="x">닫기</button>`, m => {
      U.click(m, () => U.modal()); const copy = async () => { try { await navigator.clipboard.writeText(c); U.toast(_t('번호를 복사했어요')); } catch { U.toast(_t('복사하지 못했어요. 화면을 캡처해 주세요.'), 2800); } };
      m.querySelectorAll('[data-c]').forEach(b => { b.onclick = async () => { snd.unlock(); snd.play('tap'); const k = b.dataset.c; if (k === 'copy') return copy();
        if (k === 'pw') { try { await navigator.credentials.store(new window.PasswordCredential({ id: _t('콩타워 저장 번호'), password: c })); U.toast(_t("구글이 물어보면 '저장'을 눌러 주세요"), 3600); } catch (e) { console.warn('pw', e.message); U.toast(_t('이 폰에서는 보관하지 못했어요. 화면을 캡처해 주세요.'), 3000); } return; }
        try { if (!navigator.share) return copy(); await navigator.share({ title: _t('콩타워 저장 번호'), text: _t('콩타워 저장 번호') + ' ' + c, url: link }); } catch (e) { if (e.name !== 'AbortError') copy(); } }; });
    });
  }
  askLoad(typed = '') {
    const U = this.U, pw = !!window.PasswordCredential; U.modal(_t`<h2>예전 기록 불러오기</h2><p>열두 글자 저장 번호를 적어 주세요.</p><form class="ask codef"><input maxlength="16" autocomplete="off" autocapitalize="characters" spellcheck="false" enterkeyhint="go" placeholder="ABCD-EFGH-JKMN" aria-label="저장 번호"><button class="btn green"><b>찾기</b></button></form><p class="note" role="status"></p>${pw ? _t`<button class="btn blue" data-pw><b>구글에 보관한 번호 찾기</b></button>` : ''}<button class="btn plain" data-a="x">닫기</button>`, m => {
      const i = m.querySelector('input'), say = t => { m.querySelector('[role=status]').textContent = t; }, go = m.querySelector('form button'); let busy = 0; U.click(m, () => U.modal()); i.value = pretty(tidy(typed)); i.oninput = () => { const at = i.selectionStart === i.value.length, v = pretty(tidy(i.value).slice(0, 12)); if (at) i.value = v; };
      const look = async () => { const c = tidy(i.value); if (busy) return; if (!okCode(c)) { snd.play('fail'); return say(_t('번호가 달라요. 열두 글자를 다시 봐 주세요. 숫자 0과 1, 글자 I, L, O는 쓰지 않아요.')); } if (c === this.code) return say(_t('지금 이 폰에서 쓰고 있는 번호예요.')); busy = 1; i.blur(); go.classList.add('off'); say(_t('찾는 중이에요')); let f, er; try { f = await this.find(c); } catch (e) { er = e.message; console.warn('load', er); } busy = 0; if (!m.contains(i)) return; go.classList.remove('off');
        if (!f) { snd.play('fail'); return say(er === 'newer' ? _t('새 버전이 나왔어요. 앱을 껐다 켠 뒤 다시 해 주세요.') : er ? _t('인터넷을 확인하고 다시 해 주세요.') : _t('이 번호로 저장된 기록이 없어요.')); } if (f.gift && data.seen[f.gift]) return say(_t('이미 받은 번호예요.')); this.confirm(c, f); };
      m.querySelector('form').onsubmit = e => { e.preventDefault(); snd.unlock(); look(); }; if (typed) look();
      const g = m.querySelector('[data-pw]'); if (g) g.onclick = async () => { snd.unlock(); try { const r = await navigator.credentials.get({ password: true, mediation: 'required' }); if (!r?.password || !okCode(tidy(r.password))) return say(_t('구글에 보관한 번호가 없어요.')); i.value = pretty(tidy(r.password)); look(); } catch (e) { console.warn('pw', e.message); say(_t('구글에 보관한 번호가 없어요.')); } };
    });
  }
  confirm(c, f) {
    const U = this.U, q = f.q, st = ['easy', 'normal', 'hard'].reduce((s, k) => s + q.stars[k].reduce((a, b) => a + b, 0), 0), far = Math.max(0, ...['easy', 'normal', 'hard'].map(k => q.stars[k].findLastIndex(v => v > 0) + 1)); snd.play('card');
    if (f.gift && q.bon && !q.earned) return U.modal(_t`<h2>선물을 찾았어요!</h2><div class="idv code"><b>${q.bon.toLocaleString()}</b><small>별가루</small></div><p>받으면 바로 쓸 수 있어요. 레벨은 그대로예요.</p><button class="btn green" data-a="y"><b>선물 받기</b></button><button class="btn plain" data-a="x">닫기</button>`, m => U.click(m, async a => { U.modal(); if (a !== 'y') return; try { await this.take(c, f); } catch (e) { console.warn('gift', e.message); snd.play('fail'); return U.toast(e.message === 'deny' ? _t('이미 다른 폰에서 받은 번호예요.') : _t('인터넷을 확인하고 다시 해 주세요.'), 3200); } snd.play('lucky'); this.G.H.cheer = 1.4; if (!this.G.sim) { U.tab = 'home'; U.home(); } U.toast(_t`별가루 ${q.bon.toLocaleString()}개를 받았어요!`, 3200); }));
    U.modal(_t`<h2>기록을 찾았어요!</h2><div class="idv code"><b>Lv.${levelOf(q.earned)}</b><small>${far ? _t`${Math.ceil(far / 5)}장까지, 별 ${st}개` : _t`별 ${st}개`}${f.at ? ', ' + new Date(f.at).toLocaleDateString() : ''}</small></div><p>${isNew() ? _t('이 기록으로 이어서 할까요?') : _t('지금 이 폰의 기록과 합쳐요. 레벨, 별, 산 물건은 더 많은 쪽이 남아요.')}</p><button class="btn green" data-a="y"><b>불러오기</b></button><button class="btn plain" data-a="x">닫기</button>`, m => U.click(m, async a => { U.modal(); if (a !== 'y') return; await this.take(c, f); snd.play('lucky'); this.G.H.cheer = 1.4; if (!this.G.sim) { U.tab = 'home'; U.home(); } U.toast(_t`기록을 되찾았어요! Lv.${level()}`, 3200); }));
  }
}
function num(v) { return Number.isFinite(+v) && +v > 0 ? Math.floor(+v) : 0; }
