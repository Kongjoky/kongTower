// 첫 화면: 여는 그림, 내 캐릭터가 서 있는 언덕, 꾸미기 방, 아이디 바꾸기
import { _t } from './i18n.js';
import { data, save, run, look, level, allStars, STARS_MAX, dust, daily } from './save.js';
import { SLOTS, cleanLook, levelAt } from './look.js';
import { ABILS, PERKS, HEROES, EPISODES, ENDLESS, epLabel, thumb } from './data.js';
import { NICK, nickName, tidyId } from './net.js'; import { mask, guard } from './chat.js';
import * as snd from './audio.js'; import { $, icon, I3, EL_ICON } from './ui.js';
const rnd = n => Math.floor(Math.random() * n), TABS = [['body', _t('몸'), 'spirit'], ['hair', _t('머리'), 'twin'], ['wear', _t('옷'), 'shirt'], ['deco', _t('장식'), 'crown'], ['power', _t('능력'), 'bolt']], PERK_I = ['heart', 'bolt', 'leaf', 'flag', 'coin', 'sword'];
// 부품 그림을 찍는 자리: [확대, 높이, 몸 방향]
const SHOT = { eye: [2.5, 0.72, 0.1], hair: [1.75, 0.76, 0.5], hat: [1.5, 0.84, 0.35], wear: [1.7, 0.34, 0.3], arm: [1.25, 0.5, 0.45], back: [1.15, 0.55, 2.5] };
const SAY = [_t('오늘도 별을 지키러 가자!'), _t('나를 꾸며 줘!'), _t('늪에서는 적이 느려진대.'), _t('친구들이 기다리고 있어!'), _t('빛나는 칸에 서면 더 세져!'), _t('준비됐어? 출전!')];

export class Home {
  constructor(G) { this.G = G; this.t = 0; this.yaw = 0.25; this.kick = 0; this.cheer = 0; this.thumbs = new Map(); this.queue = []; this.tab = 'body'; $('#maker').addEventListener('click', e => this.makerClick(e)); this.spin($('#mkcv')); }
  get U() { return this.G.U; }
  // 앱을 켜면 처음 보이는 그림. 누르면 첫 화면으로
  opening() {
    const e = $('#open'); e.hidden = false; const go = () => { if (e.hidden || e.classList.contains('bye')) return; snd.unlock(); snd.play('merge', 3); e.classList.add('bye'); setTimeout(() => { e.hidden = true; }, 480); this.cheer = 1.2; }; e.onclick = go; this.start = go;
  }
  dress() { const v = this.G.view; v.dress(0, look()); v.shoot(0); }
  html() {
    const l = level(), a = levelAt(l), b = levelAt(l + 1), r = run.get(), p = this.U.pick, end = p === 'endless', E = end ? ENDLESS : EPISODES[p] || EPISODES[0], d = daily();
    return _t`<div class="hbar"><button class="idc" data-h="id" aria-label="아이디 바꾸기"><img alt="" src="${this.G.view.heroIcon('me', 1, 1)}"><span><b class="nk"></b><small><em>Lv.${l}</em><i><u style="width:${Math.min(100, (data.earned - a) / (b - a) * 100)}%"></u></i></small></span>${I3('pencil', 'pen')}</button><span class="hnum" aria-label="모은 별">${I3('star', '')}${allStars()}</span><span class="hnum" aria-label="별가루">${I3('dust', '')}${dust()}</span></div>
<div class="hside l"><button data-h="book">${I3('book', '')}<b>도감</b></button><button data-h="set">${I3('gear', '')}<b>설정</b></button></div>
<div class="hside r"><button data-h="daily">${I3('cal', '')}<b>오늘의 도전</b>${d.ok ? '' : '<em>!</em>'}</button><button data-h="night" class="${this.U.open_('endless') ? '' : 'lock'}">${I3('meteor', '')}<b>끝없는 밤</b></button></div>
<canvas id="mecv" aria-label="내 캐릭터"></canvas><div id="mesay" hidden></div>
<div class="hbot"><button class="btn violet deco ${data.me.on ? '' : 'ready'}" data-h="maker">${I3('shirt', '')}<b>꾸미기</b></button><button class="btn big go sheen" data-h="${r ? 'resume' : 'play'}"><b>${r ? _t('이어하기') : _t('출전')}</b><small>${r ? (r.endless ? ENDLESS : EPISODES[r.v === 2 ? r.stage : 0]).name + _t` 웨이브 ${r.wave}` : end ? E.name : `${epLabel(p)} ${E.name}`}</small></button></div>`;
  }
  bind(b) { b.querySelector('.nk').textContent = nickName(this.G.F.nick); this.cv = $('#mecv'); this.place(); this.cv.onclick = () => { snd.unlock(); snd.play('summon'); this.cheer = 1.4; const s = $('#mesay'); s.textContent = SAY[rnd(SAY.length)]; s.hidden = false; clearTimeout(this.st); this.st = setTimeout(() => { s.hidden = true; }, 2200); }; }
  // 배경 그림의 받침대 위에 캐릭터를 맞춘다 (그림은 1080x1920, 받침대는 가운데 위에서 69%)
  place() {
    const e = this.cv; if (!e?.isConnected) return; const p = $('#tabbody').getBoundingClientRect(), w = p.width, h = p.height, bg = $('#hill'), wide = w > h, s = Math.max(innerWidth / 1080 * (1), h / 1500), y0 = h * 0.70 - 1325 * s; bg.style.backgroundSize = `${1080 * s}px ${1920 * s}px`; bg.style.backgroundPosition = `50% ${y0}px`; bg.style.height = h + p.top + 'px';
    const H = Math.min(h * (wide ? 0.66 : 0.52), w * 1.02), W = H * 0.95, D = Math.min(2, devicePixelRatio || 1); e.width = Math.round(W * D); e.height = Math.round(H * D); Object.assign(e.style, { width: W + 'px', height: H + 'px', left: (w - W) / 2 + 'px', top: h * 0.70 - H * 0.905 + 'px' }); const q = $('#mesay'); q.style.top = Math.max(76, h * 0.70 - H * 0.98) + 'px';
  }
  // 날마다 바뀌는 도전
  daily() {
    const c = daily(), E = EPISODES[c.e], v = this.G.view; snd.play('tap'); this.U.modal(_t`<h2>오늘의 도전</h2><div class="dayc" style="background-image:url(${thumb(E.ch)})"><b>${epLabel(c.e)} ${E.name}</b><img alt="" src="${v.foeIcon(E.boss || E.chief)}"></div>${this.U.modLine(c.m)}<p>적이 조금 더 단단해요. 오늘 처음 이기면 별가루 250개를 더 받아요.</p><p class="note">지금까지 ${c.n}번 이겼어요. 도전은 자정에 바뀌어요.</p><button class="btn big sheen go" data-a="go"><b>${c.ok ? _t('한 번 더') : _t('도전하기')}</b></button><button class="btn plain" data-a="x">닫기</button>`, m => this.U.click(m, a => { this.U.modal(); if (a === 'go') this.G.start(c.e, 'normal', c.m); }));
  }
  night() { if (!this.U.open_('endless')) { snd.play('fail'); return this.U.toast(_t('2장을 깨면 열려요')); } snd.play('tap'); this.U.modal(_t`<h2>끝없는 밤</h2><div class="dayc" style="background-image:url(img/t8.webp)"><b>최고 기록 웨이브 ${data.best}</b><img alt="" src="${this.G.view.foeIcon('boss6')}"></div><p>끝이 없는 밤이에요. 열 웨이브마다 두목이 바뀌어요. 어디까지 버틸까요?</p><button class="btn big sheen go" data-a="go"><b>출전</b></button><button class="btn plain" data-a="x">닫기</button>`, m => this.U.click(m, a => { this.U.modal(); if (a === 'go') this.G.start('endless'); })); }
  click(k) {
    if (k === 'id') this.askId(); else if (k === 'maker') this.maker(); else if (k === 'daily') this.daily(); else if (k === 'night') this.night(); else if (k === 'resume') this.G.resume(); else { snd.play('tap'); this.U.tab = k === 'play' ? 'go' : k; this.U.home(); }
  }

  // ── 아이디 ──
  askId(typed) {
    const F = this.G.F, U = this.U; let n = typed ? typed.slice(0, 2) : [...F.nick]; snd.play('tap');
    U.modal(_t`<h2>아이디 바꾸기</h2><div class="idv"><b></b></div><div class="idw"><button data-s="0,-1" aria-label="앞">${icon('left')}</button><span></span><button data-s="0,1" aria-label="뒤">${icon('right')}</button></div><div class="idw"><button data-s="1,-1" aria-label="앞">${icon('left')}</button><span></span><button data-s="1,1" aria-label="뒤">${icon('right')}</button></div><button class="btn blue" data-dice><b>아무거나 뽑기</b></button><form class="ask idf"><input maxlength="10" autocomplete="off" enterkeyhint="done" placeholder="직접 쓰기 (10글자까지)" aria-label="아이디 직접 쓰기"><button class="btn violet"><b>이걸로</b></button></form><p class="note">직접 쓴 아이디는 함께 하는 친구에게도 보여요. 진짜 이름, 전화번호, 학교는 쓰지 마세요.</p><button class="btn green" data-a="ok"><b>이 아이디로 하기</b></button><button class="btn plain" data-a="x">닫기</button>`, m => {
      const show = () => { m.querySelector('.idv b').textContent = nickName(n); m.querySelectorAll('.idw span').forEach((e, i) => { e.textContent = NICK[i][n[i] % NICK[i].length]; }); m.querySelectorAll('.idw').forEach(e => e.classList.toggle('dim', !!n[2])); }, inp = m.querySelector('input'); inp.value = typed?.[2] || n[2] || ''; show();
      m.querySelectorAll('[data-s]').forEach(b => { b.onclick = () => { const [i, d] = b.dataset.s.split(',').map(Number), L = NICK[i].length; n = [n[0], n[1]]; n[i] = (n[i] + d + L) % L; inp.value = ''; snd.play('tap'); show(); }; });
      m.querySelector('[data-dice]').onclick = () => { n = [rnd(NICK[0].length), rnd(NICK[1].length)]; inp.value = ''; snd.play('card'); show(); };
      const read = () => { const t = tidyId(inp.value); if (!t) return true; if (!guard.ok) { inp.blur(); F.gate(() => this.askId([n[0], n[1], t])); return false; } if (mask(t) !== t || t.includes('*')) { snd.play('fail'); U.toast(_t('쓸 수 없는 말이 들어 있어요')); return false; } n = [n[0], n[1], t]; show(); return true; };
      m.querySelector('form').onsubmit = e => { e.preventDefault(); if (inp.value.trim() && read()) { inp.blur(); snd.play('train'); } };
      if (typed) read(); U.click(m, a => { if (a === 'x') return U.modal(); if (!inp.value.trim()) n = n.slice(0, 2); else if (tidyId(inp.value) !== n[2] && !read()) return; F.setNick(n); U.modal(); snd.play('merge', 3); U.toast(_t('아이디를 바꿨어요')); if (!this.G.sim) U.home(true); });
    });
  }

  // ── 꾸미기 방 ──
  maker() { snd.play('tap'); this.yaw = 0.25; $('#maker').hidden = false; this.draft = [...look()]; this.tab = 'body'; this.draw(); }
  close() { if ($('#maker').hidden) return; $('#maker').hidden = true; this.queue = []; this.G.view.undress?.('T'); data.me.on = 1; save(); this.dress(); this.U.home(true); }
  get shown() { return !$('#maker').hidden; }
  draw() {
    const m = $('#maker'), L = this.draft, stars = allStars(), S = SLOTS.map((s, i) => [s, i]).filter(([s]) => s.tab === this.tab); this.queue = [];
    m.querySelector('.mtabs').innerHTML = TABS.map(([k, n, i]) => `<button data-tab="${k}" class="${k === this.tab ? 'on' : ''}">${I3(i, '')}${n}</button>`).join('');
    m.querySelector('.mbody').innerHTML = S.map(([s, i]) => `<h3>${s.name}</h3>` + (s.color ? `<div class="sw_">${s.color.map((c, j) => `<button data-o="${i},${j}" class="${L[i] === j ? 'on' : ''}" style="--c:${c}" aria-label="${s.name} ${j + 1}"></button>`).join('')}</div>`
      : s.tab === 'power' ? `<div class="pw">${s.list.map(([k, n, st], j) => { const A = i === 10 ? ABILS[j] : PERKS[j], lock = st > stars; return `<button data-o="${i},${j}" class="${L[i] === j ? 'on' : ''} ${lock ? 'lock' : ''}">${I3(i === 10 ? EL_ICON[k] || 'star' : PERK_I[j], '')}<span><b>${n}${i === 10 && HEROES[k] ? `<em>${HEROES[k].el}</em>` : ''}</b>${lock ? _t`별 ${st}개를 모으면 열려요` : A.desc}</span></button>`; }).join('')}</div>`
        : `<div class="op">${s.list.map(([k, n, st], j) => { const lock = st > stars; return `<button data-o="${i},${j}" class="${L[i] === j ? 'on' : ''} ${lock ? 'lock' : ''}">${s.id !== 'eye' && !k ? `<i>${icon('x')}</i>` : `<img alt="" data-th="${i},${j}">`}<span>${lock ? `${I3('star', '')}${st}` : n}</span></button>`; }).join('')}</div>`)).join('');
    m.querySelectorAll('[data-th]').forEach(e => { const [i, j] = e.dataset.th.split(',').map(Number), v = [...L]; v[i] = j; if (i !== 7 && i < 4 && i !== 1) v[7] = 0; const key = i + ':' + v.slice(0, 10).join(); const c = this.thumbs.get(key); if (c) e.src = c; else this.queue.push([e, v, SLOTS[i].id, key]); }); this.G.view.dress(0, L); this.bar();
  }
  bar() { $('#maker .hnum').innerHTML = `${I3('star', '')}${allStars()}/${STARS_MAX}`; }
  makerClick(e) {
    const b = e.target.closest('button'); if (!b) return; snd.unlock(); if ('done' in b.dataset) { snd.play('merge', 3); return this.close(); } if ('dice' in b.dataset) { const st = allStars(); this.draft = SLOTS.map((s, i) => { if (s.color) return rnd(s.color.length); const ok = s.list.map((q, j) => j).filter(j => s.list[j][2] <= st); return i > 9 ? this.draft[i] : ok[rnd(ok.length)]; }); snd.play('card'); this.cheer = 1; return this.keep(); }
    if (b.dataset.tab) { this.tab = b.dataset.tab; snd.play('tap'); this.draw(); $('#maker .mbody').scrollTop = 0; return; } if (!b.dataset.o) return; const [i, j] = b.dataset.o.split(',').map(Number), s = SLOTS[i]; if (s.list && s.list[j][2] > allStars()) { snd.play('fail'); return this.U.toast(_t`별 ${s.list[j][2]}개를 모으면 열려요`); }
    this.draft[i] = j; snd.play(i > 9 ? 'train' : 'tap'); if (s.id === 'arm' || i === 10) { this.kick = 1; } else if (s.id === 'back') this.yaw = 2.6; else this.cheer = Math.max(this.cheer, 0.5); if (s.id !== 'back' && Math.abs(this.yaw) > 1.6) this.yaw = 0.25; this.keep();
  }
  keep() { const y = $('#maker .mbody').scrollTop; data.me = { l: cleanLook(this.draft, allStars()), on: 1 }; save(); this.draw(); $('#maker .mbody').scrollTop = y; }
  // 손가락으로 돌려 보기
  spin(c) { let p = null; c.addEventListener('pointerdown', e => { p = [e.pointerId, e.clientX, this.yaw]; try { c.setPointerCapture(e.pointerId); } catch { /* 자동 입력 */ } }); c.addEventListener('pointermove', e => { if (p?.[0] === e.pointerId) this.yaw = p[2] + (e.clientX - p[1]) * 0.012; }); const up = () => { p = null; }; c.addEventListener('pointerup', up); c.addEventListener('pointercancel', up); }
  // 매 순간: 숨 쉬는 내 캐릭터를 그린다
  frame(dt) {
    const v = this.G.view; this.t += dt; if (dt < 0.025 && (this.odd = !this.odd)) { this.owe = dt; return; } dt += this.owe || 0; this.owe = 0; this.kick = Math.max(0, this.kick - dt * 2.6); this.cheer = Math.max(0, this.cheer - dt * 1.1); this.bl = (this.bl ?? 2) - dt; if (this.bl < -0.13) this.bl = 1.6 + Math.random() * 3; const ex = this.cheer > 0.2 ? 3 : this.kick > 0.2 ? 2 : this.bl < 0 ? 1 : 0, o = { t: this.t, kick: this.kick, cheer: Math.min(1, this.cheer * 1.6), ex, style: ABILS[look()[10]].k };
    if (this.shown) { const c = $('#mkcv'), r = c.getBoundingClientRect(), D = Math.min(2, devicePixelRatio || 1), w = Math.round(r.width * D), h = Math.round(r.height * D); if (!w) return; if (c.width !== w || c.height !== h) { c.width = w; c.height = h; } v.portrait(c, { ...o, yaw: this.yaw, zoom: 1.22, y: 0.60 });
      const q = this.queue.shift(); if (q) { const [e, l, id, key] = q, S = SHOT[id], k = this.tc ||= Object.assign(document.createElement('canvas'), { width: 150, height: 150 }); v.dress('T', l); v.portrait(k, { slot: 'T', still: 1, flat: 1, zoom: S[0], y: S[1], yaw: S[2] }); const u = k.toDataURL('image/webp', 0.85); if (this.thumbs.size > 160) this.thumbs.clear(); this.thumbs.set(key, u); e.src = u; } return; }
    if (this.U.tab !== 'home' || !this.cv?.isConnected || !$('#open').hidden && !$('#open').classList.contains('bye')) return; v.portrait(this.cv, { ...o, yaw: 0.22 + Math.sin(this.t * 0.5) * 0.16, zoom: 1.12, y: 0.655 });
  }
}
