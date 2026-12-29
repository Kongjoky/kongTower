// 첫 화면: 여는 그림, 내 캐릭터가 서 있는 언덕, 꾸미기 방, 아이디 바꾸기
import { _t } from './i18n.js';
import { data, save, run, look, level, allStars, STARS_MAX, dust, daily, who, title, titleOk, featNow, meConf } from './save.js';
import { SLOTS, cleanLook, levelAt, lockOf, ownKey, PK2LV } from './look.js';
import { ABILS, PERKS, ULTS, TRAIN, TITLES, trainPrice, trainVal, ME_LV, ME_LVMAX, HEROES, EPISODES, ENDLESS, epLabel, thumb } from './data.js';
import { NICK, nickName, tidyId } from './net.js'; import { mask, guard } from './chat.js';
import * as snd from './audio.js'; import { $, icon, I3, EL_ICON } from './ui.js';
const rnd = n => Math.floor(Math.random() * n), TABS = [['body', _t('몸'), 'spirit'], ['hair', _t('머리'), 'twin'], ['wear', _t('옷'), 'shirt'], ['deco', _t('장식'), 'crown'], ['power', _t('능력'), 'bolt']], PERK_I = ['heart', 'bolt', 'leaf', 'flag', 'coin', 'sword', 'target', 'up', 'gift', 'meteor', 'snow', 'twin'];
const EMO = [['hi', _t('인사')], ['jump', _t('점프')], ['hit', _t('공격')], ['spin', _t('빙글')]], TI_I = { lv: 'crown', star: 'star', merge: 'merge', fuse: 'twin', boss: 'crown', kill: 'sword', daily: 'flag', night: 'meteor' };
const why = q => (q.lv ? _t`Lv.${q.lv}이 되면 열려요` : q.star ? _t`별 ${q.star}개를 모으면 열려요` : _t`별가루 ${q.cost}개로 배워요`);
// 부품 그림을 찍는 자리: [확대, 높이, 몸 방향]
const SHOT = { eye: [2.5, 0.72, 0.1], hair: [1.75, 0.76, 0.5], hat: [1.5, 0.84, 0.35], wear: [1.7, 0.34, 0.3], arm: [1.25, 0.5, 0.45], back: [1.15, 0.55, 2.5] };
const SAY = [_t('오늘도 별을 지키러 가자!'), _t('나를 꾸며 줘!'), _t('늪에서는 적이 느려진대.'), _t('친구들이 기다리고 있어!'), _t('빛나는 칸에 서면 더 세져!'), _t('준비됐어? 출전!')];

export class Home {
  constructor(G) { this.G = G; this.t = 0; this.yaw = 0.25; this.kick = 0; this.cheer = 0; this.thumbs = new Map(); this.queue = []; this.tab = 'body'; $('#maker').addEventListener('click', e => this.makerClick(e)); this.spin($('#mkcv')); this.spin($('#pfcv')); $('#prof').addEventListener('click', e => this.profClick(e)); }
  get U() { return this.G.U; }
  dress() { const v = this.G.view; v.dress(0, look()); v.shoot(0); }
  html() {
    const l = level(), a = levelAt(l), b = levelAt(l + 1), r = run.get(), p = this.U.pick, end = p === 'endless', E = end ? ENDLESS : EPISODES[p] || EPISODES[0], d = daily();
    return _t`<div class="hbar"><button class="idc" data-h="prof" aria-label="내 정보 보기"><img alt="" src="${this.G.view.heroIcon('me', 1, 1)}"><span><b class="nk"></b><small><em>Lv.${l}</em><i><u style="width:${Math.min(100, (data.earned - a) / (b - a) * 100)}%"></u></i></small></span>${icon('right')}</button><span class="hnum" aria-label="모은 별">${I3('star', '')}${allStars()}</span><span class="hnum" aria-label="별가루">${I3('dust', '')}${dust()}</span></div>
<div class="hside l"><button data-h="book">${I3('book', '')}<b>도감</b></button><button data-h="set">${I3('gear', '')}<b>설정</b></button></div>
<div class="hside r"><button data-h="daily">${I3('cal', '')}<b>오늘의 도전</b>${d.ok ? '' : '<em>!</em>'}</button><button data-h="night" class="${this.U.open_('endless') ? '' : 'lock'}">${I3('meteor', '')}<b>끝없는 밤</b></button></div>
<canvas id="mecv" aria-label="내 캐릭터"></canvas><div id="mesay" hidden></div>
<div class="hbot"><button class="btn violet deco ${data.me.on ? '' : 'ready'}" data-h="maker">${I3('shirt', '')}<b>꾸미기</b></button><button class="btn big go sheen" data-h="${r ? 'resume' : 'play'}"><b>${r ? _t('이어하기') : _t('출전')}</b><small>${r ? (r.endless ? ENDLESS : EPISODES[r.v === 2 ? r.stage : 0]).name + _t` 웨이브 ${r.wave}` : end ? E.name : `${epLabel(p)} ${E.name}`}</small></button></div>`;
  }
  bind(b) { b.querySelector('.nk').textContent = nickName(this.G.F.nick); this.cv = $('#mecv'); this.place(); this.cv.onclick = () => { snd.unlock(); snd.play('summon'); this.cheer = 1.4; this.prof(); }; if (this.U.lastTab !== 'home') this.say(); }
  say() { const s = $('#mesay'); if (!s) return; s.textContent = SAY[rnd(SAY.length)]; s.hidden = false; clearTimeout(this.st); this.st = setTimeout(() => { s.hidden = true; }, 2600); }
  // 배경 그림의 받침대 위에 캐릭터를 맞춘다 (그림은 1080x1920, 받침대는 가운데 위에서 69%)
  place() {
    const e = this.cv; if (!e?.isConnected) return; const p = $('#tabbody').getBoundingClientRect(), w = p.width, h = p.height, bg = $('#hill'), wide = w > h, s = Math.max(innerWidth / 1080 * (1), h / 1500), y0 = h * 0.70 - 1325 * s; bg.style.backgroundSize = `${1080 * s}px ${1920 * s}px`; bg.style.backgroundPosition = `50% ${y0}px`; bg.style.height = h + p.top + 'px';
    const H = Math.min(h * (wide ? 0.66 : 0.52), w * 1.02), W = H * 0.95, D = Math.min(2, devicePixelRatio || 1); e.width = Math.round(W * D); e.height = Math.round(H * D); Object.assign(e.style, { width: W + 'px', height: H + 'px', left: (w - W) / 2 + 'px', top: h * 0.70 - H * 0.905 + 'px' }); const q = $('#mesay'); q.style.top = Math.max(76, h * 0.70 - H * 0.98) + 'px';
  }
  // 날마다 바뀌는 도전
  daily() {
    const c = daily(), E = EPISODES[c.e], v = this.G.view; snd.play('tap'); this.U.modal(_t`<h2>오늘의 도전</h2><div class="dayc" style="background-image:url(${thumb(E.ch)})"><b>${epLabel(c.e)} ${E.name}</b><img alt="" src="${v.foeIcon(E.boss || E.chief)}"></div>${this.U.modLine(c.m)}<p>적이 조금 더 단단해요. 오늘 처음 이기면 별가루 250개를 더 받아요.</p><p class="note">지금까지 ${c.n}번 이겼어요. 도전은 자정에 바뀌어요.</p><button class="btn big sheen go" data-a="go"><b>${c.ok ? _t('한 번 더') : _t('도전하기')}</b></button><button class="btn plain" data-a="x">닫기</button>`, m => this.U.click(m, a => { this.U.modal(); if (a === 'go') this.G.start(c.e, 'normal', c.m); }));
  }
  night() {
    if (!this.U.open_('endless')) { snd.play('fail'); return this.U.toast(_t('2장을 깨면 열려요')); } snd.play('tap');
    this.U.modal(_t`<h2>끝없는 밤</h2><div class="dayc" style="background-image:url(img/t8.webp)"><b>최고 기록 웨이브 ${data.best}</b><img alt="" src="${this.G.view.foeIcon('boss6')}"></div><h3 class="t3h">${I3('crown', '')}${_t('지금 1, 2, 3등')}</h3><div class="top3"><div class="none">순위를 불러오고 있어요</div></div><div class="t3me"></div><button class="btn big sheen go" data-a="go"><b>출전</b></button><button class="btn plain" data-a="x">닫기</button>`, m => { this.rank(m); this.U.click(m, a => { this.U.modal(); if (a === 'go') this.G.start('endless'); }); });
  }
  // 끝없는 밤 상위 세 명. 내 기록은 '올리기'를 누른 사람 것만 올린다
  async rank(m) {
    const F = this.G.F, box = m.querySelector('.top3'), foot = m.querySelector('.t3me'), on = data.opt.rank; let r = null; try { r = await F.net.night(on ? data.best : 0, F.nick); } catch (e) { console.warn('rank', e.message); } finally { if (this.U.tab !== 'duo') F.net.close(); }
    if (!box.isConnected) return; if (!r) { box.innerHTML = _t`<div class="none">지금은 순위를 볼 수 없어요. 인터넷을 확인해 주세요.</div>`; return; }
    const line = q => `<div class="${q.me ? 'me' : ''}"><i>${q.no}</i><b>${q.me ? nickName(F.nick) : nickName(q.n)}</b><span>${_t`웨이브 ${q.w}`}</span></div>`; box.innerHTML = r.top.length ? r.top.map(line).join('') : _t`<div class="none">아직 기록이 없어요. 첫 번째 주인공이 되어 보세요!</div>`;
    if (r.mine && r.mine.no > 3) foot.innerHTML = `<div class="top3">${line(r.mine)}</div>`; else if (!on && data.best) { foot.innerHTML = _t`<button class="btn blue" data-up1><b>내 기록 올리기</b></button><p class="note">웨이브 숫자와 낱말 별명만 올라가요. 직접 쓴 아이디는 올라가지 않아요.</p>`; foot.querySelector('[data-up1]').onclick = () => { data.opt.rank = true; save(); snd.play('merge', 3); foot.innerHTML = ''; this.rank(m); }; } else if (on) { foot.innerHTML = _t`<button class="lnk" data-dn1>내 기록 내리기</button>`; foot.querySelector('[data-dn1]').onclick = async () => { data.opt.rank = false; save(); snd.play('tap'); foot.innerHTML = ''; try { await F.net.nightOff(); } catch { /* 다음에 다시 */ } this.rank(m); }; }
  }
  click(k) {
    if (k === 'id') this.askId(); else if (k === 'prof') this.prof(); else if (k === 'train') this.prof('train'); else if (k === 'maker') this.maker(); else if (k === 'daily') this.daily(); else if (k === 'night') this.night(); else if (k === 'resume') this.G.resume(); else { snd.play('tap'); this.U.tab = k === 'play' ? 'go' : k; this.U.home(); }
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
      if (typed) read(); U.click(m, a => { if (a === 'x') return U.modal(); if (!inp.value.trim()) n = n.slice(0, 2); else if (tidyId(inp.value) !== n[2] && !read()) return; F.setNick(n); U.modal(); snd.play('merge', 3); U.toast(_t('아이디를 바꿨어요')); if (!this.G.sim) U.home(true); if (!$('#prof').hidden) this.drawProf(); });
    });
  }

  // ── 내 캐릭터 방: 레벨, 힘, 훈련, 칭호 ──
  prof(tab = 'info') { snd.play('tap'); this.yaw = 0.25; this.pt = tab; $('#prof').hidden = false; data.seen.prof = 1; save(); this.drawProf(); $('#prof .mbody').scrollTop = 0; }
  // 능력과 훈련을 모두 더한 값
  power() { const c = meConf(), A = ABILS[c.ab], has = i => c.sp === i || c.sp2 === i, v = TRAIN.map((t, i) => trainVal(i, c.tr[i])), lv = ME_LV * Math.min(ME_LVMAX, c.lv) * 100; return { c, A, v, atk: Math.round(((1 + lv / 100) * (1 + v[0] / 100) - 1) * 100), dmg: A.dmg * (1 + lv / 100) * (1 + v[0] / 100), rate: A.rate * (1 + v[1] / 100) * (has(7) ? 1.25 : 1), range: A.range > 90 ? 0 : A.range * (1 + v[2] / 100), crit: v[3], ult: Math.round(ULTS[c.ul].cd * (1 - v[4] / 100)) }; }
  drawProf() {
    const m = $('#prof'), l = level(), a = levelAt(l), b = levelAt(l + 1), w = who(), L = look(), P = this.power(); m.querySelector('.hnum').innerHTML = I3('dust', '') + dust();
    m.querySelector('.pfn').innerHTML = _t`<em>${title()}</em><button data-p="id"><b class="nk"></b>${I3('pencil', '')}</button><div class="xp"><b>Lv.${l}</b><i><u style="width:${Math.min(100, (data.earned - a) / (b - a) * 100)}%"></u><s>${data.earned - a}/${b - a}</s></i></div>`; m.querySelector('.nk').textContent = nickName(this.G.F.nick);
    m.querySelector('.emo').innerHTML = EMO.map(([k, n]) => `<button data-m="${k}">${n}</button>`).join('');
    m.querySelector('.mtabs').innerHTML = [['info', _t('정보'), 'book'], ['train', _t('훈련'), 'up'], ['title', _t('칭호'), 'medal']].map(([k, n, i]) => `<button data-pt="${k}" class="${k === this.pt ? 'on' : ''}">${I3(i, '')}${n}</button>`).join('');
    const row = (i, n, name, desc, lock) => `<button data-p="power" class="${lock ? 'lock' : ''}">${I3(i, '')}<span><b>${n ? `<em>${n}</em>` : ''}${name}</b>${desc}</span></button>`, next = [...ULTS.map(u => [u.lv, u.name, u.icon]), [PK2LV, _t('두 번째 특기'), 'bolt'], ...TITLES.filter(t => t[1] === 'lv').map(t => [t[2], _t`칭호 ${t[0]}`, 'medal'])].filter(q => q[0] > l).sort((x, y) => x[0] - y[0]).slice(0, 3), st = data.stars;
    m.querySelector('.mbody').innerHTML = this.pt === 'info' ? _t`<div class="two acts"><button class="btn violet" data-p="maker">${I3('shirt', '')}<b>꾸미기</b></button><button class="btn pink" data-p="power">${I3('bolt', '')}<b>능력 바꾸기</b></button></div>
<h3>지금 힘</h3><div class="stat"><div>${I3('sword', '')}<span>공격력</span><b>${Math.round(P.dmg)}</b><small>+${P.atk}%</small></div><div>${I3('bolt', '')}<span>1초 공격</span><b>${P.rate.toFixed(2)}</b><small>번</small></div><div>${I3('eye', '')}<span>사거리</span><b>${P.range ? P.range.toFixed(1) : _t('맵 전체')}</b><small>${P.range ? _t('칸') : ''}</small></div><div>${I3('target', '')}<span>급소</span><b>${P.crit}%</b><small></small></div></div>
<h3>쓰는 능력</h3><div class="pw">${row(P.A.k === 'soon' ? 'wind' : EL_ICON[P.A.k] || 'star', _t('공격'), P.A.name, P.A.desc)}${row(PERK_I[L[11]], _t('특기'), PERKS[L[11]].name, PERKS[L[11]].desc)}${l < PK2LV ? row('lock', _t('특기 둘'), _t('두 번째 특기'), _t`Lv.${PK2LV}이 되면 열려요`, 1) : P.c.sp2 == null ? row('star', _t('특기 둘'), _t('비어 있어요'), _t('눌러서 특기를 하나 더 골라요.')) : row(PERK_I[P.c.sp2], _t('특기 둘'), PERKS[P.c.sp2].name, PERKS[P.c.sp2].desc)}${row(ULTS[P.c.ul].icon, _t('필살기'), ULTS[P.c.ul].name, ULTS[P.c.ul].desc + ` ${P.ult}` + _t('초마다 써요.'))}</div>
${next.length ? _t`<h3>레벨이 오르면</h3><div class="nx">${next.map(q => `<div>${I3(q[2], '')}<b>Lv.${q[0]}</b><span>${q[1]}</span></div>`).join('')}</div><p class="note">레벨은 지금까지 받은 별가루를 모두 더해서 올라요. 별가루를 써도 레벨은 내려가지 않아요.</p>` : ''}
<h3>내 기록</h3><div class="recs">${[[_t('모은 별'), `${allStars()}/${STARS_MAX}`], [_t('깬 편'), `${st.normal.filter(Boolean).length}/${EPISODES.length}`], [_t('어려움에서 깬 편'), `${st.hard.filter(Boolean).length}/${EPISODES.length}`], [_t('끝없는 밤'), _t`웨이브 ${data.best}`], [_t('물리친 적'), featNow('kill')], [_t('이긴 두목'), featNow('boss')], [_t('합친 횟수'), featNow('merge')], [_t('만든 콤비'), featNow('fuse')], [_t('오늘의 도전'), _t`${data.dc.n}번 성공`], [_t('받은 별가루'), data.earned]].map(([n, q]) => `<div><span>${n}</span><b>${q}</b></div>`).join('')}</div>`
      : this.pt === 'train' ? _t`<p class="note">별가루로 내 캐릭터를 훈련해요. 훈련한 힘은 모든 판에 이어지고, 겨루기에서는 서로 똑같이 맞추려고 빼요.</p>` + TRAIN.map((t, i) => { const q = data.me.tr[i], mx = q >= t.max, c = trainPrice(i, q); return `<div class="card trn" style="--c:${['#d8486a', '#d8860f', '#3a8ad0', '#c84ab8', '#6a56f0', '#c8901a'][i]}">${I3(t.icon, 'p s')}<div><b>${t.name} <em class="lvn">${q}/${t.max}</em></b><p>${q ? t.desc(trainVal(i, q)) : _t('아직 훈련하지 않았어요')}${mx ? '' : _t`<br>다음: ${t.desc(trainVal(i, q + 1))}`}</p><span class="lvl"><i style="width:${q / t.max * 100}%"></i></span></div><button class="btn violet ${mx || dust() < c ? 'off' : ''}" data-tr="${i}"><b>${mx ? _t('최고') : _t('훈련')}</b><small>${mx ? '' : I3('dust', '') + c}</small></button></div>`; }).join('')
        : _t`<p class="note">마음에 드는 칭호를 달아요. 이름 위에 보여요.</p><div class="pw">` + TITLES.map(([n, k, q], i) => { const ok = titleOk(i), now = k === 'lv' ? l : featNow(k), un = k === 'lv' ? _t('내 레벨') : { star: _t('모은 별'), merge: _t('합친 횟수'), fuse: _t('만든 콤비'), boss: _t('이긴 두목'), kill: _t('물리친 적'), daily: _t('오늘의 도전'), night: _t('끝없는 밤 웨이브') }[k]; return `<button data-ti="${i}" class="${title() === n ? 'on' : ''} ${ok ? '' : 'lock'}">${I3(ok ? TI_I[k] : 'lock', '')}<span><b>${n}</b>${un} ${Math.min(now, q)}/${q}</span></button>`; }).join('') + '</div>';
  }
  closeProf() { if ($('#prof').hidden) return; $('#prof').hidden = true; this.U.home(true); }
  profClick(e) {
    const b = e.target.closest('button'); if (!b) return; snd.unlock(); const d = b.dataset, top = $('#prof .mbody').scrollTop, again = () => { this.drawProf(); $('#prof .mbody').scrollTop = top; };
    if ('done' in d) { snd.play('tap'); return this.closeProf(); } if (d.pt) { this.pt = d.pt; snd.play('tap'); this.drawProf(); $('#prof .mbody').scrollTop = 0; return; }
    if (d.m) { snd.play({ hi: 'summon', jump: 'merge', hit: 'train', spin: 'card' }[d.m]); if (d.m === 'hi') this.cheer = 1.6; else if (d.m === 'jump') this.jump = 1; else if (d.m === 'hit') this.kick = 1; else this.turn = 1; return; }
    if (d.p === 'id') return this.askId(); if (d.p === 'maker' || d.p === 'power') return this.maker(d.p === 'power' ? 'power' : 'body');
    if (d.ti) { const i = +d.ti; if (!titleOk(i)) { snd.play('fail'); return this.U.toast(_t('아직 열지 못한 칭호예요')); } data.me.ti = i; save(); snd.play('train'); this.cheer = 1; return again(); }
    if (d.tr) { const i = +d.tr, t = TRAIN[i], q = data.me.tr[i]; if (q >= t.max) return this.U.toast(_t('끝까지 훈련했어요!')); if (dust() < trainPrice(i, q)) { snd.play('fail'); return this.U.toast(_t('별가루가 모자라요.')); } data.me.tr[i]++; save(); snd.play('merge', 3); this.kick = 1; again(); }
  }

  // ── 꾸미기 방 ──
  maker(tab = 'body') { snd.play('tap'); this.yaw = 0.25; $('#maker').hidden = false; this.draft = [...look()]; this.tab = tab; this.draw(); $('#maker .mbody').scrollTop = 0; }
  close() { if ($('#maker').hidden) return; $('#maker').hidden = true; this.queue = []; this.G.view.undress?.('T'); data.me.on = 1; save(); this.dress(); this.U.home(true); if (!$('#prof').hidden) this.drawProf(); }
  get shown() { return !$('#maker').hidden; }
  draw() {
    const m = $('#maker'), L = this.draft, w = who(), S = SLOTS.map((s, i) => [s, i]).filter(([s]) => s.tab === this.tab); this.queue = [];
    m.querySelector('.mtabs').innerHTML = TABS.map(([k, n, i]) => `<button data-tab="${k}" class="${k === this.tab ? 'on' : ''}">${I3(i, '')}${n}</button>`).join('');
    m.querySelector('.mbody').innerHTML = S.map(([s, i]) => `<h3>${s.name}</h3>` + (s.color ? `<div class="sw_">${s.color.map((c, j) => `<button data-o="${i},${j}" class="${L[i] === j ? 'on' : ''}" style="--c:${c}" aria-label="${s.name} ${j + 1}"></button>`).join('')}</div>`
      : s.tab === 'power' ? (s.of && w.lv < PK2LV ? _t`<p class="note">내 캐릭터가 Lv.${PK2LV}이 되면 특기를 하나 더 쓸 수 있어요. 지금은 Lv.${w.lv}이에요.</p>` : `<div class="pw">${s.list.map(([k, n], j) => { if (s.of && j - 1 === L[11]) return ''; const A = i === 10 ? ABILS[j] : i === 13 ? ULTS[j] : s.of ? PERKS[j - 1] : PERKS[j], q = lockOf(i, j, w); return `<button data-o="${i},${j}" class="${L[i] === j ? 'on' : ''} ${q ? (q.cost ? 'buy' : 'lock') : ''}">${!A ? `<i class="no">${icon('x')}</i>` : I3(i === 10 ? EL_ICON[k] || 'star' : i === 13 ? A.icon : PERK_I[PERKS.indexOf(A)], '')}<span><b>${n}${i === 10 && HEROES[k] ? `<em>${HEROES[k].el}</em>` : ''}${q?.cost ? `<i>${I3('dust', '')}${q.cost}</i>` : ''}</b>${q && !q.cost ? why(q) : A?.desc || _t('특기를 하나만 써요.')}</span></button>`; }).join('')}</div>`)
        : `<div class="op">${s.list.map(([k, n], j) => { const q = lockOf(i, j, w); return `<button data-o="${i},${j}" class="${L[i] === j ? 'on' : ''} ${q ? (q.cost ? 'buy' : 'lock') : ''}">${s.id !== 'eye' && !k ? `<i>${icon('x')}</i>` : `<img alt="" data-th="${i},${j}">`}<span>${q ? `${I3(q.cost ? 'dust' : 'star', '')}${q.cost || q.star}` : n}</span></button>`; }).join('')}</div>`)).join('');
    m.querySelectorAll('[data-th]').forEach(e => { const [i, j] = e.dataset.th.split(',').map(Number), v = [...L]; v[i] = j; if (i !== 7 && i < 4 && i !== 1) v[7] = 0; const key = i + ':' + v.slice(0, 10).join(); const c = this.thumbs.get(key); if (c) e.src = c; else this.queue.push([e, v, SLOTS[i].id, key]); }); this.G.view.dress(0, L); this.bar();
  }
  bar() { $('#maker .hnum').innerHTML = `${I3('star', '')}${allStars()}&nbsp;${I3('dust', '')}${dust()}`; }
  makerClick(e) {
    const b = e.target.closest('button'); if (!b) return; snd.unlock(); if ('done' in b.dataset) { snd.play('merge', 3); return this.close(); } if ('dice' in b.dataset) { const w = who(); this.draft = SLOTS.map((s, i) => { if (s.color) return rnd(s.color.length); const ok = s.list.map((q, j) => j).filter(j => !lockOf(i, j, w)); return i > 9 ? this.draft[i] : ok[rnd(ok.length)]; }); snd.play('card'); this.cheer = 1; return this.keep(); }
    if (b.dataset.tab) { this.tab = b.dataset.tab; snd.play('tap'); this.draw(); $('#maker .mbody').scrollTop = 0; return; } if (!b.dataset.o) return; const [i, j] = b.dataset.o.split(',').map(Number), s = SLOTS[i]; const q = lockOf(i, j, who()); if (q && !q.cost) { snd.play('fail'); return this.U.toast(why(q)); } if (q) return this.buy(i, j, q.cost);
    this.draft[i] = j; snd.play(i > 9 ? 'train' : 'tap'); if (s.id === 'arm' || i === 10 || i === 13) { this.kick = 1; } else if (s.id === 'back') this.yaw = 2.6; else this.cheer = Math.max(this.cheer, 0.5); if (s.id !== 'back' && Math.abs(this.yaw) > 1.6) this.yaw = 0.25; this.keep();
  }
  // 별가루로 사서 바로 입어 본다
  buy(i, j, cost) {
    const s = SLOTS[i], v = s.list[j], A = i === 10 ? ABILS[j] : s.of ? PERKS[j - 1] : i === 11 ? PERKS[j] : null, no = dust() < cost, pic = $('#maker').querySelector(`[data-o="${i},${j}"] img`)?.src || ''; snd.play('tap');
    this.U.modal(_t`<h2>${v[1]}</h2><img class="buyi" alt="" src="${pic}">${A ? `<p>${A.desc}</p>` : ''}<p>${no ? _t`별가루가 ${cost - dust()}개 더 있으면 살 수 있어요.` : _t`가진 별가루 ${dust()}개`}</p><button class="btn big ${no ? 'off' : 'sheen'}" data-a="b"><b>${A ? _t('배우기') : _t('사기')}</b><small>${I3('dust', '')}${cost}</small></button><button class="btn plain" data-a="x">닫기</button>`, m => this.U.click(m, a => { if (a === 'b' && dust() < cost) { snd.play('fail'); return this.U.toast(_t('별가루가 모자라요.')); } this.U.modal(); if (a !== 'b' || !lockOf(i, j, who())) return; data.me.own[ownKey(i, j)] = 1; this.draft[i] = j; this.cheer = 1.4; snd.play('fuse'); this.keep(); this.U.toast(_t`${v[1]} 준비 완료!`); }));
  }
  keep() { const y = $('#maker .mbody').scrollTop; if (this.draft[12] - 1 === this.draft[11]) this.draft[12] = 0; data.me.l = cleanLook(this.draft, who()); data.me.on = 1; save(); this.draw(); $('#maker .mbody').scrollTop = y; }
  // 손가락으로 돌려 보기
  spin(c) { let p = null; c.addEventListener('pointerdown', e => { p = [e.pointerId, e.clientX, this.yaw]; try { c.setPointerCapture(e.pointerId); } catch { /* 자동 입력 */ } }); c.addEventListener('pointermove', e => { if (p?.[0] === e.pointerId) this.yaw = p[2] + (e.clientX - p[1]) * 0.012; }); const up = () => { p = null; }; c.addEventListener('pointerup', up); c.addEventListener('pointercancel', up); }
  // 매 순간: 숨 쉬는 내 캐릭터를 그린다
  frame(dt) {
    const v = this.G.view; this.t += dt; if (dt < 0.025 && (this.odd = !this.odd)) { this.owe = dt; return; } dt += this.owe || 0; this.owe = 0; this.kick = Math.max(0, this.kick - dt * 2.6); this.cheer = Math.max(0, this.cheer - dt * 1.1); this.jump = Math.max(0, (this.jump || 0) - dt * 1.7); this.turn = Math.max(0, (this.turn || 0) - dt * 1.3); this.bl = (this.bl ?? 2) - dt; if (this.bl < -0.13) this.bl = 1.6 + Math.random() * 3; const ex = this.cheer > 0.2 ? 3 : this.kick > 0.2 ? 2 : this.bl < 0 ? 1 : 0, o = { t: this.t, kick: this.kick, cheer: Math.min(1, this.cheer * 1.6), ex, style: ABILS[look()[10]].k };
    if (this.shown) { const c = $('#mkcv'), r = c.getBoundingClientRect(), D = Math.min(2, devicePixelRatio || 1), w = Math.round(r.width * D), h = Math.round(r.height * D); if (!w) return; if (c.width !== w || c.height !== h) { c.width = w; c.height = h; } v.portrait(c, { ...o, yaw: this.yaw, zoom: 1.22, y: 0.60 });
      const q = this.queue.shift(); if (q) { const [e, l, id, key] = q, S = SHOT[id], k = this.tc ||= Object.assign(document.createElement('canvas'), { width: 150, height: 150 }); v.dress('T', l); v.portrait(k, { slot: 'T', still: 1, flat: 1, zoom: S[0], y: S[1], yaw: S[2] }); const u = k.toDataURL('image/webp', 0.85); if (this.thumbs.size > 160) this.thumbs.clear(); this.thumbs.set(key, u); e.src = u; } return; }
    if (!$('#prof').hidden) { const c = $('#pfcv'), r = c.getBoundingClientRect(), D = Math.min(2, devicePixelRatio || 1), w = Math.round(r.width * D), h = Math.round(r.height * D), j = this.jump || 0, u = this.turn || 0; if (!w) return; if (c.width !== w || c.height !== h) { c.width = w; c.height = h; } return v.portrait(c, { ...o, ex: j > 0 || u > 0 ? 3 : ex, yaw: this.yaw + u * u * (3 - 2 * u) * 6.283, zoom: 1.12, y: 0.6, lift: Math.sin(j * 3.1416) * 0.34, air: j > 0.05 && j < 0.95 ? 1 : 0, sq: j > 0.95 || j > 0 && j < 0.06 ? 0.3 : 0 }); }
    if (this.U.tab !== 'home' || !this.cv?.isConnected) return; v.portrait(this.cv, { ...o, yaw: 0.22 + Math.sin(this.t * 0.5) * 0.16, zoom: 1.12, y: 0.655 });
  }
}
