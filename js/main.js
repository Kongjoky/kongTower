// 시작점: 화면, 규칙, 입력, 저장을 이어 붙이고 매 순간 돌립니다.
import { _t, page, lang } from './i18n.js';
import { Sim } from './sim.js'; import { View, wx, wz } from './view.js'; import { UI, $ } from './ui.js'; import { Friend } from './friend.js'; import { Home } from './home.js'; import { Forge } from './forge.js'; import * as snd from './audio.js';
import { Cloud } from './cloud.js'; import { Pals } from './pals.js'; import { data, save, run, connect, relics, relicLv, count, reach, level, meConf, dailyDone, allStars, allLv, kit, uname } from './save.js'; import { gearSum } from './shop.js'; import * as sale from './sale.js'; import { ENEMIES, EPISODES, ULTS, MISSIONS, MODS, SENDS, HEROES, DUOS, BOSSRUSH, WEATHER, epLabel } from './data.js'; import { isEnd, wxNow } from './ui.js'; import { TOWERS } from './shop.js';
const G = { sim: null, view: null, ui: { sel: 0, selT: null, drag: null, aiming: false, aim: null } }; let U; const STEP = 1 / 60; let acc = 0, last = 0, ended = false;
// 뒤로 가기: 폰의 뒤로 단추가 앱을 끄지 않고 앞 화면으로 가게 한다
const CUT = { 3: '#5ab4ff', 4: '#c060ff', 5: '#ffb52e' };
const FAIL = { gold: _t('금화가 모자라요'), cap: _t('자리가 꽉 찼어요. 합치거나 단련해 보세요'), shard: _t('별조각이 모자라요'), trial: _t('정령은 조금 뒤에 부를 수 있어요'), skill: _t('적을 더 잡으면 별비가 차요'), send: _t('적은 조금 뒤에 다시 보낼 수 있어요'), ult: _t('필살기는 조금 더 기다려야 해요') };
// 규칙에 시키는 일은 모두 여기를 지난다. 둘이 할 때는 friend.js가 두 폰에 똑같이 전한다
G.do = (f, ...a) => (G.F?.busy ? G.F.do(f, a.length > 1 ? a : a[0]) : G.sim[f](...a));

G.layout = () => { if (!G.view) return; G.view.resize(innerWidth, innerHeight, U.rect()); };
G.act = (f, a) => { const s = G.sim; if (!s || s.over) return; if (f === 'autoMerge' && G.F.busy && !s.pairs()) { snd.play('fail'); return U.toast(_t('합칠 짝이 없어요')); } const r = G.do(f, ...(Array.isArray(a) ? a : [a])); if (f === 'autoMerge' && !r && !G.F.busy) { snd.play('fail'); U.toast(_t('합칠 짝이 없어요')); } flush(); U.hud(); };
G.aimToggle = () => { const s = G.sim; if (s.charge < s.skillNeed) return U.toast(FAIL.skill + ` (${s.charge}/${s.skillNeed})`); G.ui.aiming = !G.ui.aiming; G.ui.aim = null; G.ui.sel = 0; if (G.ui.aiming) U.toast(_t('별비를 떨어뜨릴 곳을 눌러요')); U.hud(); };
G.begin = begin;
function begin(sim) { G.H.close(); $('#prof').hidden = true; if (!G.F.busy) G.H.dress(); G.sim = sim; ended = false; acc = 0; Object.assign(G.ui, { sel: 0, selT: null, drag: null, aiming: false, aim: null }); U.modal(); U.cache.ni = null; U.cache.nx = null; U.cache.sel = null; U.cache.keys = 0; U.mode('play'); G.view.stage(sim.stage, sim); G.layout(); sim.events.length = 0; snd.setMood('play'); U.hud(); }
G.start = (st, diff, day = null) => {
  const end = isEnd(st), rush = st === 'rush', E = EPISODES[st], wx = data.tut ? wxNow() : 0; run.set(null); begin(new Sim({ stage: end ? 0 : st, endless: end, rush, wx, diff: end ? 'easy' : diff, meta: allLv(), relics: relics(), me: meConf(), kit: kit(), daily: day, seed: (Math.random() * 1e9) | 0 })); if (!end && !day) U.pick = st;
  const intro = () => { if (data.tut) U.banner(end ? (rush ? BOSSRUSH.name : _t('끝없는 밤')) : day ? _t('오늘의 도전') : `${epLabel(st)} ${E.name}`, day || E?.mod ? MODS[day || E.mod].name : _t('콩 수비대, 준비!')); if (data.tut) setTimeout(() => G.sim && !G.sim.started && U.toast(`${WEATHER[G.sim.wx].name}! ${WEATHER[G.sim.wx].desc}`, 3200), 1500); };
  const ready = () => U.newDevs(G.sim.stage, () => G.sim && intro()); if (!end && !day && data.opt.story && E.talk.length && !data.seen['t' + st]) U.talk(E.talk, () => { data.seen['t' + st] = 1; save(); if (G.sim) ready(); }); else ready();
};
G.resume = () => { const r = run.get(); if (!r) return; try { begin(Sim.load(r, allLv(), meConf())); U.banner(G.sim.stage.name, _t('웨이브 ') + G.sim.wave + _t('부터')); if (!G.sim.endless) U.pick = G.sim.stageIndex; } catch (e) { console.warn(e); run.set(null); G.goHome(); } };
G.goHome = () => { if (G.F.busy) G.F.quit(); delete $('#app').dataset.duo; $('#wait').hidden = true; G.sim = null; if (!['duo', 'up'].includes(U.tab)) U.tab = 'home'; U.hint(); U.mode('home'); G.view.home(); snd.setMood('home'); if (!U.lastPick) { U.lastPick = 1; U.pick = reach(); } U.home(); G.layout(); setTimeout(() => { if (!G.sim && U.tab === 'home' && !$('#load')) U.news(); }, 700); };
// 첫 화면에 반짝이는 별가루
const motes = Array.from({ length: 26 }, () => ({ x: Math.random(), y: Math.random(), s: Math.random(), p: Math.random() * 6 }));
function twinkle(t) { const v = G.view, g = v.g2, w = v.w, h = v.h; g.clearRect(0, 0, w, h); for (const m of motes) { m.y -= 0.0004 + m.s * 0.0006; if (m.y < -0.05) { m.y = 1.02; m.x = Math.random(); } const a = 0.35 + 0.65 * Math.sin(t / 700 + m.p) ** 2, r = 2 + m.s * 4, x = (m.x + Math.sin(t / 2600 + m.p) * 0.02) * w, y = m.y * h; const G_ = g.createRadialGradient(x, y, 0, x, y, r * 2.4); G_.addColorStop(0, `rgba(255,246,200,${a})`); G_.addColorStop(0.3, `rgba(255,214,120,${a * 0.45})`); G_.addColorStop(1, 'rgba(255,200,120,0)'); g.fillStyle = G_; g.fillRect(x - r * 2.4, y - r * 2.4, r * 4.8, r * 4.8); } }

const tally = (k, n) => { if (count(k, n)) { save(); U.toast(_t`임무 완료: ${MISSIONS[k].name}`); } };
function flush() {
  const s = G.sim; if (!s || !s.events.length) return; G.view.events(s);
  const F = G.F, me = F.busy ? F.who : 0, MINE = new Set(['summon', 'lucky', 'merge', 'fuse', 'train', 'sell', 'early', 'fail', 'income', 'meteor', 'react', 'perk']);
  for (const e of s.events) if (e.who === me || !MINE.has(e.t)) switch (e.t) {
    case 'fire': snd.play({ ruri: 'bubble', 'rua+ruri': 'zap', 'kaun+ruri': 'beam', kong: 'bean', ria: 'fire', jumi: 'ice', kaun: 'beam', rua: 'zap', geon: 'boom', mira: 'ice', star: 'ice', 'geon+ria': 'boom', 'mira+rua': 'zap', 'geon+mira': 'boom', 'kong+ria': 'bean', 'jumi+kong': 'ice', 'ria+rua': 'zap', 'kaun+rua': 'ice', 'jumi+kaun': 'beam', soon: 'wind', 'ria+soon': 'wind', 'jumi+soon': 'ice' }[e.k]); break;
    case 'boom': snd.play('boom'); break; case 'react': snd.play('react'); tally('react'); break; case 'die': snd.play(e.big ? 'big' : 'die'); if (e.who === me) { tally('kill'); if (ENEMIES[e.type].boss) tally('boss'); if (e.type === 'spirit') tally('trial'); } if (!data.seen[e.type]) { data.seen[e.type] = 1; save(); } break; case 'summon': if (e.how !== 'load') { snd.play('summon'); const h = s.hero(e.id); if (e.how === 'summon' && h?.tier === 3) U.cut(G.view.heroIcon(h.kind, 3), '★★★', uname(h.kind) + _t(' 깜짝 소환!'), CUT[3], 1.2); } break;
    case 'lucky': { tally('lucky'); snd.play(e.res ? 'lucky' : 'coin'); const h = s.hero(e.id); if (h && e.res >= 3) U.cut(G.view.heroIcon(h.kind, h.tier), '★'.repeat(e.res), uname(h.kind) + (e.res > 3 ? _t(' 전설 소환!') : _t(' 멋진 소환!')), CUT[e.res]); else U.toast(e.res ? _t`별 ${e.res}개 ${h ? uname(h.kind) : ''} 소환!` : _t('꽝! 금화 25를 받았어요')); break; }
    case 'merge': { tally('merge'); if (e.tier === 4) tally('awake'); snd.play('merge', e.tier); const h = s.hero(e.id); if (e.tier === 5 && h) U.cut(G.view.heroIcon(h.kind, 5), '★★★★★', uname(h.kind) + _t(' 최고 별!'), CUT[5]); break; } case 'fuse': tally('fuse'); snd.play('fuse'); U.cut(G.view.heroIcon(e.key, 6), DUOS[e.key].name, _t('콤비 탄생!'), '#ff5fc8', 2); break; case 'train': snd.play('train'); break; case 'sell': case 'early': snd.play('coin'); break;
    case 'fail': snd.play('fail'); U.toast(FAIL[e.why]); break; case 'leak': snd.play('leak'); break; case 'meteor': tally('meteor'); snd.play('meteor'); break; case 'impact': snd.play('big'); break; case 'trial': snd.play('boss'); U.toast(_t('시험의 정령이 나타났어요!')); break;
    case 'wave': { const b = e.title === _t('두목'), w = s.info; snd.play(b ? 'boss' : 'wave'); snd.setMood(b ? 'boss' : 'play'); const boss = w.groups.find(g => ENEMIES[g.t].boss); U.banner(b ? ENEMIES[boss.t].name : _t('웨이브 ') + e.w, b ? (boss.mini ? _t('작아져서 다시 왔어요!') : _t('두목이 와요!')) : e.title === _t('대장') ? _t('대장이 섞여 있어요') : '', b ? G.view.foeIcon(boss.t) : ''); break; }
    case 'grow': snd.play('merge', e.tier); if (e.tier === 5 && s.hero(e.id)?.who === s.cur.i) U.cut(G.view.heroIcon('me', 5), '★★★★★', _t('내 캐릭터가 다 자랐어요!'), '#7fb0ff'); break; case 'gust': snd.play('wave'); break; case 'warp': case 'gate': snd.play('ice'); break; case 'ult': snd.play('lucky'); break; case 'special': { snd.play('special'); const w = F.busy ? s.P.find(p => p.i === e.who)?.i ?? e.who : 0, mine = w === me; U.cut(G.view.heroIcon('me', 3, 0, mine ? 0 : 1), ULTS[e.i].name, mine ? _t('내 필살기!') : _t('친구의 필살기!'), ['#ffc21c', '#4ab4ff', '#ff6ab8', '#ffb01c', '#2fc8a8', '#ffcf3f'][e.i], 1.1); break; } case 'roll': snd.play('boom'); break; case 'pop': snd.play('bubble'); break; case 'twup': { const T = TOWERS[s.tws[e.i].k]; snd.play('fuse'); U.cache.sel = null; U.cut(`img/i_tw${s.tws[e.i].k}.webp`, '★'.repeat(e.lv), T.name + (e.lv > 4 ? _t(' 최고 모습!') : _t(' 진화!')), T.color, 1.1); break; } case 'twmove': snd.play('tap'); U.cache.sel = null; break; case 'aim': U.cache.sel = null; break;
    case 'gift': snd.play('coin'); U.toast(e.to === me ? _t`친구가 금화 ${e.g}을 보냈어요!` : _t`금화 ${e.g}을 보냈어요`); break; case 'autocard': if (e.who === me) U.toast(_t('시간이 다 돼서 첫 번째 카드를 골랐어요')); break;
    case 'send': snd.play('boss'); U.toast(_t`${SENDS[e.k].name} 출발!`); break; case 'recv': snd.play('boss'); U.banner(_t('조심해요!'), _t`친구가 ${SENDS[e.k].name}를 보냈어요`); break;
    case 'income': if (e.it) U.toast(_t`웨이브 보너스 +${e.clear}, 이자 +${e.it}`); break; case 'snap': run.set(s.saved); save(); break;
  }
  s.events.length = 0;
}
function finish() {
  ended = true; const s = G.sim, o = s.over, id = s.stageIndex, day = s.daily, lv0 = level(), first = o.win && !s.endless && !day && !data.stars[s.diff][id], ch = Math.floor(id / 5), was = s.endless ? 0 : relicLv(ch); let r = Math.round(s.reward() * (1 + gearSum(data.me.g).dust / 100)); if (first) r *= 2; if (day && o.win) r += dailyDone(); data.earned += r;
  if (s.endless) { const k = s.rush ? 'bestR' : 'best'; data[k] = Math.max(data[k], o.wave); if (data.opt.rank) G.F.net.night(data[k], G.F.nick, s.rush).catch(() => {}).finally(() => { if (U.tab !== 'duo') G.F.net.close(); }); } else if (o.win && day) tally('clear'); else if (o.win) { data.stars[s.diff][id] = Math.max(data.stars[s.diff][id], o.stars); tally('clear'); } data.tut = 1; const got = !s.endless && !day && relicLv(ch) > was ? ch : -1; if (got >= 0 && !data.eq.includes(ch) && data.eq.length < 3) data.eq.push(ch);
  save(); run.set(null); Object.assign(G.ui, { sel: 0, selT: null, drag: null, aiming: false, aim: null }); U.hint(); snd.setMood('home'); snd.play(o.win ? 'win' : 'lose'); if (o.win) for (let i = 0; i < 6; i++) setTimeout(() => G.sim === s && G.view.burst((Math.random() - 0.5) * 5, 2, (Math.random() - 0.5) * 6, ['#ffd23f', '#ff7fb8', '#7fe0ff', '#9cf04a'], 40, { v: 3, up: 4, l: 1.3, s: 0.3, k: [12, 2, 0] }), i * 160);
  setTimeout(() => { if (G.sim !== s) return; if (level() > lv0) U.toast(_t`레벨 업! 이제 Lv.${level()}, 내 캐릭터가 더 세졌어요.`, 2600); if (!s.endless && !day && o.win && id < EPISODES.length - 1 && !data.stars.normal[id + 1]) U.pick = id + 1; const E = s.stage, show = () => { if (G.sim !== s) return; try { U.result(r, got, was); } catch (e) { console.warn('result', e); U.modal(`<h2>${o.win ? _t('승리!') : _t('아쉬워요')}</h2><button class="btn big" data-a="h"><b>${_t('첫 화면')}</b></button>`, m => U.click(m, () => { U.modal(); G.goHome(); })); } }; if (o.win && !day && E.end && data.opt.story && !data.seen['z' + id]) U.talk(E.end, () => { data.seen['z' + id] = 1; save(); show(); }); else show(); }, o.win ? 1200 : 700);
}

// 처음 하는 사람을 위한 네 단계 안내
function tutor() {
  const s = G.sim; if (data.tut || G.F.busy || !s || s.over || U.open || s.stageIndex !== 0) return U.cache.hint && U.hint(); if (G.ui.drag) return U.hint();
  if (s.summons < 1) return U.hint(_t('소환을 눌러 친구를 불러요'), '#summon'); if (s.summons < 2) return U.hint(_t('한 명 더 불러 볼까요?'), '#summon');
  if (!s.stats.merges && s.pairs()) { const a = s.crew()[0], p = G.view.toScreen(wx(a.x), 1.35, wz(a.z)); return U.hint(_t('같은 친구를 끌어다 겹치면 합쳐져요'), p); }
  if (!s.started) return s.gold >= s.summonCost && s.summons < 5 ? U.hint(_t('금화만큼 더 불러 두세요'), '#summon') : U.hint(_t('준비됐으면 시작!'), '#call'); if (s.wave === 3 && s.waveT < 7) { const b = $('#wavebar').getBoundingClientRect(); return U.hint(_t('약점 속성 친구는 1.5배로 때려요'), [b.left + b.width / 2, b.bottom + 74]); } if (s.wave > 3) { data.tut = 1; save(); } U.hint();
}

function input() {
  const c = $('#gl'); let p = null; const cell = (x, y) => { const g = G.view.toGround(x, y); if (!g) return null; const X = Math.round(g[0]), Z = Math.round(g[1]); return X >= 0 && X < G.sim.cols && Z >= 0 && Z < G.sim.rows ? X + ',' + Z : null; };
  // 손가락이 캐릭터 머리를 눌러도 잡히게, 화면에서 가장 가까운 친구를 찾는다
  const grab = (x, y) => { let b = null, bd = 1e9; const s = G.sim, [a] = G.view.toScreen(0, 0, 0), [e] = G.view.toScreen(1, 0, 0), R = Math.max(26, (e - a) * 0.62); for (const h of s.heroes) { const [hx, hy] = G.view.toScreen(wx(h.x), 0.42, wz(h.z)), d = Math.hypot(hx - x, (hy - y) * 0.85); if (d < R && d < bd) { bd = d; b = { h }; } } s.tws.forEach((T, i) => { for (const [tx, tz] of G.view.twAt(T)) { const [hx, hy] = G.view.toScreen(tx, T.cell ? 0.5 : 1.1, tz), d = Math.hypot(hx - x, (hy - y) * (T.cell ? 0.85 : 0.6)) / (T.cell ? 1 : 1.4); if (d < R && d < bd) { bd = d; b = { t: i }; } } }); return b; };
  c.addEventListener('pointerdown', e => { snd.unlock(); const s = G.sim; if (!s || s.over || U.open || p) return; e.preventDefault(); try { c.setPointerCapture(e.pointerId); } catch { /* 자동 입력 */ } if (G.ui.aiming) { p = { id: e.pointerId, aim: true }; G.ui.aim = G.view.toGround(e.clientX, e.clientY); return; } const g = grab(e.clientX, e.clientY), h = g?.h; p = { id: e.pointerId, x: e.clientX, y: e.clientY, h: h?.id, tw: g?.t, mine: g?.t != null ? !!s.tws[g.t].cell : h?.o === s.cur.i, touch: e.pointerType === 'touch' }; });
  c.addEventListener('pointermove', e => { if (G.ui.aiming && !p) G.ui.aim = G.view.toGround(e.clientX, e.clientY); if (!p || p.id !== e.pointerId) return; if (p.aim) { G.ui.aim = G.view.toGround(e.clientX, e.clientY); return; } if ((!p.h && p.tw == null) || !p.mine) return; if (!G.ui.drag && Math.hypot(e.clientX - p.x, e.clientY - p.y) < 9) return; const y = e.clientY - (p.touch ? 26 : 0), g = G.view.toGround(e.clientX, y); if (g) { if (!G.ui.drag) { snd.play('tap'); G.ui.sel = 0; G.ui.selT = null; } G.ui.drag = { id: p.h, tw: p.tw, x: wx(g[0]), z: wz(g[1]), cell: cell(e.clientX, y) }; } });
  const up = e => { if (!p || p.id !== e.pointerId) return; const q = p, d = G.ui.drag, s = G.sim; p = null; G.ui.drag = null; if (!s || s.over) return;
    if (q.aim) { const a = G.ui.aim; G.ui.aiming = false; G.ui.aim = null; if (a && e.type === 'pointerup') G.do('skill', a[0], a[1]); } else if (d) { if (e.type === 'pointerup' && d.cell) d.tw != null ? G.do('moveTower', d.tw, d.cell) : G.do('drop', d.id, d.cell); } else if (e.type === 'pointerup') { const h = q.h && s.hero(q.h); G.ui.sel = h && G.ui.sel !== h.id ? h.id : 0; G.ui.selT = q.tw != null && G.ui.selT !== q.tw ? q.tw : null; if (h || q.tw != null) snd.play('tap'); } flush(); U.hud(); };
  c.addEventListener('pointerup', up); c.addEventListener('pointercancel', up); c.addEventListener('contextmenu', e => e.preventDefault());
  addEventListener('keydown', e => { if (!G.sim || e.repeat || e.ctrlKey || e.metaKey || e.target.tagName === 'INPUT') return; if (!$('#talk').hidden) { if (['Space', 'Enter', 'Escape'].includes(e.code)) { e.preventDefault(); (e.code === 'Escape' ? $('#talk .skip') : $('#talk')).click(); } return; } if (e.code === 'KeyP' || e.code === 'Escape') { if (U.open && $('[data-a=c]')) $('[data-a=c]').click(); else if (G.ui.aiming) G.aimToggle(); else U.pause(); return; } if (U.open) return; const k = { Space: 'summon', KeyM: 'autoMerge', KeyN: 'call' }[e.code]; if (k) { e.preventDefault(); document.activeElement?.blur?.(); G.act(k); } else if (e.code === 'KeyQ') G.aimToggle(); else if (e.code === 'KeyE') G.act('special'); else if (/^Digit[1-8]$/.test(e.code)) { const h = G.sim.keys[+e.code[5] - 1]; if (h) G.act('trainUp', h); } });
  addEventListener('resize', G.layout); addEventListener('orientationchange', () => setTimeout(G.layout, 250)); document.addEventListener('visibilitychange', () => { snd.hush(document.hidden); if (document.hidden) save(); if (G.F?.busy) { if (document.hidden) G.F.hidden(); } else if (document.hidden && G.sim?.started && !G.sim.over) U.pause(); last = 0; });
  c.addEventListener('webglcontextlost', e => { e.preventDefault(); U.toast(_t('화면을 다시 그리는 중이에요')); }); c.addEventListener('webglcontextrestored', () => location.reload());
}
// 뒤로 갈 곳이 있으면 거기로 가고 true. 첫 화면에서 더 갈 곳이 없으면 false
function goBack() {
  const click = q => { const e = $(q); if (e) e.click(); return !!e; };
  if (!$('#talk').hidden) { $('#talk .skip')?.click(); return true; } if (!$('#chat').hidden) { G.F.openChat(false); return true; }
  if (U.open) { const s = G.sim; if (s && !s.over && (s.offer || s.specAsk.length)) return true; if (s?.over) return click('#modal [data-a=h]') || click('#modal [data-a=x]') || true; return click('#modal [data-a=x]') || click('#modal [data-a=n]') || click('#modal [data-a=c]') || click('#modal [data-a=h]') || true; }
  if (G.H.shown) { G.H.close(); return true; } if (!$('#prof').hidden) { G.H.closeProf(); return true; } if (G.sim) { if (G.ui.aiming) G.aimToggle(); else if (G.ui.sel || G.ui.selT != null) { G.ui.sel = 0; G.ui.selT = null; U.hud(); } else if (G.sim.over) return true; else U.pause(); return true; }
  if (U.tab !== 'home') { snd.play('tap'); U.tab = 'home'; U.home(); return true; } return false;
}
function back() {
  // 손가락이 닿을 때마다 기록을 몇 칸 쌓아 두고, 뒤로 단추가 눌리면 한 칸씩 쓰면서 앞 화면으로 간다
  const DEEP = 6; let k = history.state?.kt || 0, quiet = 0; try { history.replaceState({ kt: k }, ''); } catch { return; }
  addEventListener('pointerup', () => { try { while (k < DEEP) history.pushState({ kt: ++k }, ''); } catch { /* 기록을 못 쌓는 곳 */ } });
  addEventListener('popstate', e => { const n = e.state?.kt; if (n == null) return; const down = n < k; k = n; if (quiet) { quiet = 0; return; } if (!down || goBack()) return; snd.play('tap'); U.toast(_t('한 번 더 누르면 나가요'), 2200); if (k) { quiet = 1; history.go(-k); } });
}
let hudT = 0;
G.idle = true;
function frame(t) {
  requestAnimationFrame(frame); const raw = last ? t - last : 16; last = t; const dt = Math.min(0.05, raw / 1000), V = G.view; let sp = 1, s = G.sim;
  if (G.F.busy && !document.hidden) { sp = G.F.frame(Math.min(0.25, raw / 1000)); s = G.sim; if (s) { flush(); if (!s.over) { const k = G.F.busy && G.F.offer(); if (U.live && k !== U.live) U.modal(); if (k && !U.open) { k === 'spec' ? U.spec() : U.offer(); U.live = k; } } } } else
  if (s && !s.over && !U.open && !document.hidden) { sp = data.opt.speed; acc = Math.min(acc + dt * sp, 0.2); while (acc >= STEP) { s.step(STEP); acc -= STEP; if (s.offer || s.specAsk.length || s.over) { acc = 0; break; } } flush(); if (s.over) acc = 0; else if (s.specAsk.length) U.spec(); else if (s.offer) U.offer(); }
  if (s?.over && G.F.busy) { if (!ended) { ended = true; Object.assign(G.ui, { sel: 0, selT: null, drag: null, aiming: false, aim: null }); U.modal(); } G.F.result(); } else if (s?.over && !ended) finish();
  if (s && (hudT += dt) > 0.08) { hudT = 0; U.hud(); tutor(); }
  if (!s && !document.hidden && U.tab === 'home' && !U.open && G.H.wxH !== Math.floor(Date.now() / 36e5) && G.H.wxH) U.home(true); // 정각에 날씨 그림을 바꾼다
  if (!document.hidden && raw < 200) V.tuneQuality(raw); // 크기를 바꾸면 화면이 비므로 그리기 바로 앞에서 한다
  V.sync(s, (G.F.busy ? !sp : U.open) && s && !s.over ? 0.0001 : dt * (s && !s.over ? (G.F.busy ? sp : Math.sqrt(sp)) : 1), G.ui); V.render(); if (s) V.overlay(s, dt, G.ui); else { twinkle(t); if (!document.hidden) G.H.frame(dt); }
}
async function boot() {
  page(document.body); if (lang === 'en') document.querySelectorAll('img[src$="logo.webp"]').forEach(i => { i.src = 'img/logo_en.webp'; });
  G.C = new Cloud(G); const woke = G.C.wake(); const bar = $('#load .bar i'), wait = () => new Promise(r => setTimeout(r, 0)); snd.init(data.opt); try { G.view = new View($('#gl'), $('#ov')); await G.view.load(u => { bar.style.width = u * 100 + '%'; }); } catch (e) { $('#load p').textContent = _t('이 브라우저에서는 3D 화면을 열 수 없어요. 크롬이나 삼성 인터넷 최신 버전으로 열어 주세요.'); console.warn(e); return; }
  await woke; G.view.dmgOn = data.opt.dmg; U = new UI(G); G.U = U; G.F = new Friend(G); G.P = new Pals(G); G.H = new Home(G); G.B = new Forge(G); G.H.dress(); G.B.team(); input(); try { await Promise.race([document.fonts.load('20px Jua'), new Promise(r => setTimeout(r, 1500))]); } catch { /* 글꼴 없이도 시작 */ } G.goHome(); back(); requestAnimationFrame(frame); /* 여는 그림은 적어도 1.2초 보여 주고, 누르지 않아도 첫 화면으로 넘어간다 */ setTimeout(() => { $('#load').classList.add('bye'); G.H.cheer = 1.2; setTimeout(() => { $('#load').remove(); if (!G.sim && U.tab === 'home') U.news(); }, 480); }, Math.max(0, 1200 - performance.now())); new ResizeObserver(G.layout).observe($('#app')); $('#app').addEventListener('scroll', e => { e.currentTarget.scrollLeft = 0; }); /* 입력칸에 초점이 갈 때 화면이 옆으로 밀리지 않게 */ connect(() => { if (!G.sim) { if (!G.H.shown) G.H.dress(); U.home(true); if (!$('#prof').hidden) G.H.drawProf(); } }); G.F.boot(); G.P.boot(); G.C.start(); sales();
}
// 할인이 열리고 닫히는 것을 지켜본다. 켤 때, 다시 돌아왔을 때, 그리고 첫 화면에서는 2분마다 확인한다
function sales() {
  let on = false; const look = () => { if (!document.hidden && !G.sim) sale.check().then(tick); }, tick = () => { const l = sale.left(); document.querySelectorAll('[data-left]').forEach(e => { e.textContent = sale.clock(); }); if (G.sim || !!l === on) return; on = !!l; if (G.H.shown) { const b = $('#maker .mbody'), y = b.scrollTop; G.H.draw(); b.scrollTop = y; } U.home(true); if (on) snd.play('lucky'); U.toast(on ? _t('깜짝 할인이 열렸어요!') : _t('깜짝 할인이 끝났어요'), 2600); };
  setInterval(tick, 500); setInterval(look, 12e4); document.addEventListener('visibilitychange', look); look();
}
window.kaun = G; G.EPS = EPISODES; boot();
