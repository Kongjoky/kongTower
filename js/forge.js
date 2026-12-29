// 키우기 화면의 세 곳: 친구 만들기, 별등대 탑, 유물. 능력치 육각형도 여기서 그린다
import { _t } from './i18n.js';
import { data, save, dust, relicLv, relicMax, uname } from './save.js';
import { ABILS, ALL_KEYS, HEROES, HARD_KEYS, ME_LV, ME_LVMAX, RELICS, TRAIN, ULTS } from './data.js';
import { cleanLook, lockOf, SLOTS } from './look.js';
import { CASH, forSale, gearSum, MADE_COST, MADE_MAX, RACES, RELIC_SLOT_CASH, TOWER_MAX, TOWERS, TRAITS } from './shop.js';
import { clock, left, paid, price, priceOf, tag } from './sale.js'; import * as snd from './audio.js'; import { icon, I3 } from './ui.js';
// 할인하는 동안 가게 위에 붙는 띠, 사는 사이에 할인이 끝났을 때
export const saleBar = () => (left() ? _t`<div class="salebar">${I3('gift', '')}<span>깜짝 할인! 모든 아이템 별가루 ${price()}개</span><b data-left>${clock()}</b></div>` : ''), over = U => { snd.play('fail'); U.modal(); U.toast(_t('할인이 끝났어요. 값을 다시 확인해 주세요.'), 2600); };
const rnd = n => Math.floor(Math.random() * n), cl = v => Math.max(0.1, Math.min(1, v));
// ── 능력치 육각형 ── c: 판에서 쓰는 내 캐릭터 값(meConf). 0부터 1까지 여섯 개
export function hexOf(c) {
  const A = ABILS[c.ab], has = i => c.sp === i || c.sp2 === i, G = gearSum(c.g), g = k => G[k] / 100, rc = k => (RACES[c.rc]?.[k] || 0) / 100, t = i => TRAIN[i].up * (c.tr[i] || 0) / 100;
  const atk = (1 + ME_LV * Math.min(ME_LVMAX, c.lv)) * (1 + t(0)) * (1 + g('atk')) * (1 + rc('atk')), spd = (1 + t(1)) * (has(7) ? 1.25 : 1) * (1 + g('spd')), rng = (1 + t(2)) * (1 + g('rng')) * (1 + rc('rng')), cd = (1 - t(4)) * (1 - g('ult')) * (1 - rc('ult'));
  return [[_t('힘'), cl(0.24 * A.dmg / 21 + 0.76 * (atk - 1) / 4.9)], [_t('스피드'), cl(0.35 * A.rate / 1.6 + 0.65 * (spd - 1) / 1.25)], [_t('사정거리'), A.range > 90 ? 1 : cl(0.35 * A.range / 2.7 + 0.65 * (rng - 1) / 0.7)], [_t('필살기'), cl(0.2 + 0.8 * (1 - cd) / 0.58)], [_t('도움'), cl(0.12 + 0.88 * (G.help + 2 * G.team + 20 * has(0) + 20 * has(1) + 12 * has(2) + 12 * has(3) + 6 * has(9) + 4 * G.life) / 90)], [_t('금화'), cl(0.12 + 0.88 * (G.gold * 2 + G.dust + TRAIN[5].up * (c.tr[5] || 0) * 0.5 + 30 * has(4) + 30 * has(8)) / 135)]];
}
// was를 주면 바꾸기 전 모습을 흰 선으로 함께 보인다
export function hexa(H, was) {
  const P = (i, r) => { const a = -Math.PI / 2 + i * Math.PI / 3; return [110 + Math.cos(a) * r, 100 + Math.sin(a) * r]; }, poly = f => H.map((_, i) => P(i, f(i)).map(v => v.toFixed(1)).join()).join(' ');
  return `<svg class="hexa" viewBox="-16 -2 252 212" role="img" aria-label="${H.map(([n, v]) => n + ' ' + Math.round(v * 100)).join(', ')}">${[70, 47, 24].map((r, i) => `<polygon points="${poly(() => r)}" fill="${i ? 'none' : '#1a0a3e99'}" stroke="#ffffff${i ? '30' : '80'}" stroke-width="${i ? 1 : 2}"/>`).join('')}${H.map((_, i) => { const [x, y] = P(i, 70); return `<path d="M110 100L${x} ${y}" stroke="#ffffff2c"/>`; }).join('')}<polygon points="${poly(i => H[i][1] * 70)}" fill="#ffcf3fb0" stroke="#fff3b0" stroke-width="3" stroke-linejoin="round"/>${was ? `<polygon points="${was.map((q, i) => P(i, q[1] * 70).map(v => v.toFixed(1)).join()).join(' ')}" fill="none" stroke="#fff" stroke-width="1.6" stroke-dasharray="4 3"/>` : ''}${H.map(([n, v], i) => { const [x, y] = P(i, 84), a = i === 0 || i === 3 ? 'middle' : i < 3 ? 'start' : 'end', d = i === 0 ? -8 : i === 3 ? 11 : 1; return `<text x="${a === 'middle' ? x : x + (i < 3 ? -7 : 7)}" y="${y + d}" text-anchor="${a}">${n}</text><text class="v" x="${a === 'middle' ? x + (i === 0 ? 0 : 0) : x + (i < 3 ? -7 : 7)}" y="${y + d + (a === 'middle' ? (i ? 14 : 13) : 15)}" text-anchor="${a}">${Math.round(v * 100)}</text>`; }).join('')}</svg>`;
}
export class Forge {
  constructor(G) { this.G = G; }
  get U() { return this.G.U; }
  // 만든 친구들의 모습을 화면에 알린다
  team() { this.G.view.team(0, Object.fromEntries(Object.entries(data.team).map(([k, i]) => [k, data.mk[i].l]))); this.U?.icons(); }
  pic(i) { const v = this.G.view, s = 'k' + i; v.dress(s, data.mk[i].l); const key = v.looks['me' + s].key; this.pics ||= {}; if (this.pics[i]?.[0] !== key) { v.shoot(s); this.pics[i] = [key, v.meIcons[s]]; } v.undress(s); return this.pics[i][1]; }
  make() {
    const v = this.G.view, n = data.mk.length, cost = n < data.mkn ? 0 : MADE_COST[n], at = i => ALL_KEYS.find(k => data.team[k] === i);
    return _t`<p class="note">나만의 친구를 만들어 원래 친구 자리에 세워요. 그 자리의 공격과 레벨을 그대로 물려받아요.</p><h3 class="sec">우리 팀</h3><div class="team">${ALL_KEYS.map(k => `<button data-slot="${k}" style="--c:${HEROES[k].dark}"><img alt="" src="${v.heroIcon(k, 3)}"><b>${uname(k)}</b><small>${HEROES[k].el}${HARD_KEYS.includes(k) ? '' : ''}</small></button>`).join('')}</div><p class="note">자리를 누르면 누구를 세울지 고를 수 있어요.</p><div class="head"><h3>내가 만든 친구</h3><span class="dust">${n}/${MADE_MAX}</span></div>${data.mk.map((q, i) => { const k = at(i), T = TRAITS[q.t]; return _t`<div class="card" style="--c:#c05ad8"><img class="p" alt="" src="${this.pic(i)[0]}"><div><b>${q.n || _t('새 친구')}</b><p>${T.name}: ${T.desc}<br>${k ? _t`${HEROES[k].name} 자리에 있어요` : _t('아직 쉬고 있어요')}</p></div><button class="btn violet" data-edit="${i}"><b>고치기</b></button></div>`; }).join('')}${n < MADE_MAX ? _t`<button class="btn big ${dust() < cost ? 'off' : 'sheen'}" data-make><b>새 친구 만들기</b><small>${cost ? I3('dust', '') + cost : _t('무료')}</small></button>` : _t('<p class="note">다섯까지 만들 수 있어요. 마음에 안 드는 친구는 고쳐 보세요.</p>')}`;
  }
  // 탑: 다섯까지 골라 세운다. 첫째는 별등대 자리, 나머지는 작은 탑
  towers() {
    const L = data.tws;
    return _t`<div class="tslots">${Array.from({ length: TOWER_MAX }, (_, i) => { const k = L[i]; return `<button data-ts="${i}" class="${k ? '' : 'none'} ${i ? '' : 'big'}" ${k ? '' : 'disabled'} style="--c:${k ? TOWERS[k].color : '#5a4aa0'}">${k ? `<img alt="${TOWERS[k].name}" src="img/i_tw${k}.webp">` : i ? '<i>+</i>' : I3('star', '')}<small>${i ? _t('작은 탑') : _t('별등대')}</small></button>`; }).join('')}</div><p class="note">탑을 다섯까지 세워요. 첫 탑은 별등대 자리에서 온 힘을 내고, 작은 탑은 길가에서 30%의 힘을 내요. 위의 작은 탑을 누르면 별등대 자리로 옮겨요.</p><p class="note">판에서 탑을 누르면 금화로 별 다섯까지 올려요. 작은 탑은 끌어서 옮겨요. 겨루기에서는 쓰지 않아요.</p>${saleBar()}<div class="tws">${TOWERS.filter(T => T !== TOWERS[0] && forSale(T)).sort((a, b) => a.cost - b.cost).map(T => { const i = TOWERS.indexOf(T), own = data.me.own['tw' + i], at = L.indexOf(i); return `<button data-tw="${i}" class="${at >= 0 ? 'on' : ''} ${own ? '' : 'buy'}"><img alt="" src="img/i_tw${i}.webp"><span><b>${T.name}</b>${T.desc}</span><em>${at >= 0 ? _t('내리기') : own ? _t('세우기') : I3('dust', '') + tag(T.cost)}</em></button>`; }).join('')}</div>`;
  }
  relics() {
    const M = relicMax();
    return _t`<div class="head"><h3>유물</h3><span class="dust">${data.eq.filter(i => relicLv(i)).length}/${M}</span></div><p class="note">장의 두목을 이기면 얻어요. 눌러서 ${M}개까지 지녀요. 그 장의 별 15개를 모으면, 또 어려움까지 다 깨면 한 단계씩 올라요.</p>${CASH.on && RELIC_SLOT_CASH ? '<div data-relicslot></div>' : ''}<div class="rel">${RELICS.map((R, i) => { const l = relicLv(i), on = data.eq.includes(i) && l; return `<button data-r="${i}" class="${on ? 'on' : ''}" ${l ? '' : 'disabled'} aria-pressed="${!!on}"><img alt="" src="img/r_${i}.webp"><b>${l ? R.name : '???'}</b><em>${l ? '★'.repeat(l) : _t`${i + 1}장 두목`}</em><span>${l ? R.desc(R.v[l - 1]) : ''}</span></button>`; }).join('')}</div>`;
  }
  // 사는 창. ok는 산 뒤에 할 일
  buy(name, full, pic, desc, key, ok) {
    const cost = priceOf(full), no = dust() < cost; snd.play('tap');
    this.U.modal(_t`<h2>${name}</h2>${pic ? `<img class="buyi" alt="" src="${pic}">` : ''}${desc ? `<p>${desc}</p>` : ''}<p>${no ? _t`별가루가 ${cost - dust()}개 더 있으면 살 수 있어요.` : _t`가진 별가루 ${dust()}개`}</p><button class="btn big ${no ? 'off' : 'sheen'}" data-a="b"><b>사기</b><small>${I3('dust', '')}${tag(full)}</small></button><button class="btn plain" data-a="x">닫기</button>`, m => this.U.click(m, a => { if (a === 'b' && priceOf(full) > cost) return over(this.U); if (a === 'b' && dust() < cost) { snd.play('fail'); return this.U.toast(_t('별가루가 모자라요.')); } this.U.modal(); if (a !== 'b' || data.me.own[key]) return; data.me.own[key] = paid(full); ok(); save(); snd.play('fuse'); this.U.toast(_t`${name} 준비 완료!`); }));
  }
  slot(k) {
    const v = this.G.view, U = this.U, now = data.team[k]; snd.play('tap');
    U.modal(_t`<h2>${HEROES[k].name} 자리</h2><p>${HEROES[k].role}. ${HEROES[k].desc}</p><button class="pick" data-a="o" style="--c:${HEROES[k].dark}"><span class="pic"><img alt="" src="${v.origIcon(k, 3)}"></span><span><b>${HEROES[k].name}${now == null ? _t('<em>지금</em>') : ''}</b><span>원래 친구</span></span></button>${data.mk.map((q, i) => { const w = ALL_KEYS.find(x => data.team[x] === i); return `<button class="pick" data-a="${i}" style="--c:#8a3ab0"><span class="pic"><img alt="" src="${this.pic(i)[0]}"></span><span><b>${q.n || _t('새 친구')}${now === i ? _t('<em>지금</em>') : w ? `<em>${HEROES[w].name}</em>` : ''}</b><span>${TRAITS[q.t].name}: ${TRAITS[q.t].desc}</span></span></button>`; }).join('')}${data.mk.length ? '' : _t('<p class="note">아직 만든 친구가 없어요. 먼저 새 친구를 만들어 보세요.</p>')}<button class="btn plain" data-a="x">닫기</button>`, m => U.click(m, a => { U.modal(); if (a === 'x') return; if (a === 'o') delete data.team[k]; else { const i = +a, w = ALL_KEYS.find(x => data.team[x] === i); if (w) delete data.team[w]; data.team[k] = i; } save(); this.team(); snd.play('fuse'); U.home(true); }));
  }
  create() {
    const n = data.mk.length, cost = n < data.mkn ? 0 : MADE_COST[n], who = this.G.H.who, U = this.U; if (n >= MADE_MAX) return; if (dust() < cost) { snd.play('fail'); return U.toast(_t`별가루가 ${cost - dust()}개 더 필요해요.`); }
    const go = () => { const r = rnd(RACES.length), l = SLOTS.map((s, i) => { if (i === 0) return RACES[r].skins[rnd(RACES[r].skins.length)]; if (i === 14) return r; if (i > 9) return 0; if (s.color) return rnd(s.color.length); const ok = s.list.map((q, j) => j).filter(j => !lockOf(i, j, who)); return ok[rnd(ok.length)]; }); data.mk.push({ n: '', l: cleanLook(l), t: 0 }); data.mkn = Math.max(data.mkn, data.mk.length); const free = ALL_KEYS.find(k => data.team[k] == null); if (n === 0 && free) data.team[free] = 0; save(); this.team(); snd.play('lucky'); this.G.H.maker('body', n); };
    if (!cost) return go(); snd.play('tap'); U.modal(_t`<h2>새 친구 만들기</h2><p>모습, 이름, 성격을 마음대로 정해요. 옷과 장식은 내 옷장에 있는 것을 함께 써요.</p><p>가진 별가루 ${dust()}개</p><button class="btn big sheen" data-a="b"><b>만들기</b><small>${I3('dust', '')}${cost}</small></button><button class="btn plain" data-a="x">닫기</button>`, m => U.click(m, a => { U.modal(); if (a === 'b') go(); }));
  }
  click(d) {
    if (d.sub) { this.U.sub = d.sub; snd.play('tap'); return this.U.home(); } if (d.slot) return this.slot(d.slot); if ('make' in d) return this.create(); if (d.edit) return this.G.H.maker('body', +d.edit);
    if (d.ts != null) { const L = data.tws, i = +d.ts; if (!i || !L[i]) return snd.play('tap'); [L[0], L[i]] = [L[i], L[0]]; save(); snd.play('train'); return this.U.home(true); }
    if (d.tw != null) { const i = +d.tw, T = TOWERS[i], L = data.tws, at = L.indexOf(i), set = () => { if (L.length < TOWER_MAX) L.push(i); else this.U.toast(_t('탑은 다섯까지 세워요. 하나를 내리고 세워 주세요.'), 2400); save(); this.U.home(true); }; if (at >= 0) { L.splice(at, 1); save(); snd.play('tap'); return this.U.home(true); } if (data.me.own['tw' + i]) { snd.play(L.length < TOWER_MAX ? 'train' : 'fail'); return set(); } return this.buy(T.name, T.cost, `img/i_tw${i}.webp`, T.desc, 'tw' + i, set); }
  }
}
export { icon };
