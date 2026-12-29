// 나만의 캐릭터: 고를 수 있는 모습과 능력, 여는 조건, 저장된 값을 확인하는 일
import { _t } from './i18n.js';
import { ABILS, PERKS, ULTS } from './data.js'; import { RACES, GEAR } from './shop.js';
export const EYES = ['kong', 'ria', 'jumi', 'kaun', 'rua', 'geon', 'mira', 'soon', 'ruri'];
export const SKINS = ['#ffe6d4', '#ffd8bc', '#f2bf98', '#d99a6c', '#b07a54', '#80543a', '#93c768', '#6cab4e', '#4d8a62', '#fff3ec', '#e6dcff', '#cfe8f4']; // 6부터는 오크, 9부터는 요정
export const HAIRC = ['#6a4632', '#2a2230', '#e8b04a', '#f0dca8', '#d8583a', '#f3a4d6', '#8a6ae0', '#5a9cf0', '#4fc0a0', '#d0d2e0'];
export const DYES = ['#ffffff', '#fff0d0', '#ffd84a', '#ff9a3a', '#e85a5a', '#ff8ac0', '#b07aff', '#4f8ae8', '#4fd0c8', '#5fc97a', '#8a5a3a', '#3a3a5a'];
// [부품, 이름, 여는 데 필요한 별, 별가루 값, 필요한 내 레벨]. 값이 있으면 별가루로 사서 연다
export const HAIRS = [['h_bob', _t('단발머리'), 0], ['h_geon', _t('뾰족머리'), 0], ['h_pony', _t('묶은 머리'), 0], ['h_kaun', _t('짧은 머리'), 0], ['h_curl', _t('뽀글머리'), 0, 400], ['h_ria', _t('양갈래 머리'), 0, 600], ['h_jumi', _t('찰랑 머리'), 0, 800], ['h_mira', _t('긴 똥머리'), 0, 1200], ['h_soon', _t('구름 머리'), 0, 900]];
export const WEARS = [['o_hoodie', _t('후드티'), 0], ['o_kong', _t('숲지기 옷'), 0], ['o_kaun', _t('햇살 로브'), 0], ['o_ria', _t('불꽃 드레스'), 0, 400], ['o_jumi', _t('눈꽃 코트'), 0, 700], ['o_geon', _t('대장장이 옷'), 0, 1000], ['o_mira', _t('달빛 드레스'), 0, 1400], ['o_knight', _t('별빛 갑옷'), 0, 2000], ['o_soon', _t('바람 두루마기'), 0, 1200]];
export const HATS = [['', _t('없음'), 0], ['t_ribbon', _t('리본'), 0], ['t_sprout', _t('새싹'), 0], ['t_ear', _t('고양이 귀'), 0, 500], ['t_flower', _t('꽃 왕관'), 0, 700], ['t_phone', _t('헤드폰'), 0, 900], ['t_hood', _t('콩 모자'), 0, 1100], ['t_wizard', _t('마법사 모자'), 0, 1600], ['t_crown', _t('왕관'), 0, 2400], ['t_halo', _t('해님 고리'), 0, 3000], ['t_bunny', _t('토끼 귀'), 0, 700]];
export const ARMS = [['w_sling', _t('새총'), 0], ['w_fire', _t('불꽃 지팡이'), 0], ['w_snow', _t('눈꽃 지팡이'), 0], ['w_sun', _t('해님 지팡이'), 0, 500], ['w_bolt', _t('번개 지팡이'), 0, 700], ['w_hammer', _t('큰 망치'), 0, 1000], ['w_moon', _t('달님 지팡이'), 0, 1400], ['w_sword', _t('별빛 검'), 0, 2200], ['w_lolly', _t('왕사탕'), 0, 600], ['w_pin', _t('바람개비'), 0, 1000]];
export const BACKS = [['', _t('없음'), 0], ['b_cape', _t('망토'), 0], ['b_pack', _t('책가방'), 0, 400], ['b_balloon', _t('풍선'), 0, 800], ['b_fly', _t('나비 날개'), 0, 1300], ['b_angel', _t('천사 날개'), 0, 2600], ['b_wind', _t('바람 날개띠'), 0, 1500], ['b_dragon', _t('꼬마 용 날개'), 0, 2500]];
// 능력은 별이 모이면 하나씩 열린다. 뒤의 것들은 별가루로 배운다
export const ABNEED = [0, 0, 0, 10, 20, 40, 60, 90, 0, 0, 0, 0, 0], ABCOST = [0, 0, 0, 0, 0, 0, 0, 0, 600, 1000, 1600, 2400, 2800], PKNEED = [0, 0, 15, 30, 50, 80, 0, 0, 0, 0, 0, 0], PKCOST = [0, 0, 0, 0, 0, 0, 500, 800, 1200, 1600, 2200, 3000];
export const PK2LV = 10; // 두 번째 특기가 열리는 내 캐릭터 레벨
// 꾸미기 차림표: 저장되는 순서와 같다
export const SLOTS = [
  { id: 'skin', tab: 'body', name: _t('피부색'), color: SKINS }, { id: 'eye', tab: 'body', name: _t('눈'), list: EYES.map(k => [k, '', 0]) }, { id: 'hair', tab: 'hair', name: _t('머리 모양'), list: HAIRS }, { id: 'hairc', tab: 'hair', name: _t('머리색'), color: HAIRC },
  { id: 'wear', tab: 'wear', name: _t('옷'), list: WEARS }, { id: 'c1', tab: 'wear', name: _t('옷 색'), color: DYES }, { id: 'c2', tab: 'wear', name: _t('장식 색'), color: DYES }, { id: 'hat', tab: 'deco', name: _t('머리 장식'), list: HATS }, { id: 'arm', tab: 'deco', name: _t('무기'), list: ARMS }, { id: 'back', tab: 'deco', name: _t('등'), list: BACKS },
  { id: 'ab', tab: 'power', name: _t('공격'), list: ABILS.map((a, i) => [a.k, a.name, ABNEED[i], ABCOST[i]]) }, { id: 'pk', tab: 'power', name: _t('특기'), list: PERKS.map((p, i) => ['', p.name, PKNEED[i], PKCOST[i]]) },
  { id: 'pk2', tab: 'power', name: _t('두 번째 특기'), of: 'pk', list: [['', _t('없음'), 0], ...PERKS.map((p, i) => ['', p.name, PKNEED[i], PKCOST[i], PK2LV])] }, { id: 'ul', tab: 'power', name: _t('필살기'), list: ULTS.map(u => ['', u.name, 0, 0, u.lv]) }, { id: 'race', tab: 'body', name: _t('종족'), list: RACES.map(r => ['', r.name, 0]) },
];
export const DEFAULT = [1, 0, 0, 0, 0, 7, 2, 0, 0, 0, 0, 0, 0, 0, 0];
const size = s => (s.color || s.list).length;
// 산 것을 적어 두는 이름. 두 번째 특기는 첫 번째 특기와 함께 쓴다
export const ownKey = (i, j) => (SLOTS[i].of ? SLOTS[i].of + (j - 1) : SLOTS[i].id + j);
// 아직 못 쓰는 까닭: { star } 별이 모자람, { lv } 레벨이 모자람, { cost } 사야 함. 쓸 수 있으면 null. who: { star, lv, own }
export function lockOf(i, j, who) { const v = SLOTS[i].list?.[j]; if (!v || !who) return null; if (v[4] > who.lv) return { lv: v[4] }; if (v[2] > who.star) return { star: v[2] }; return v[3] && !who.own[ownKey(i, j)] ? { cost: v[3] } : null; }
export const PRICES = Object.fromEntries(SLOTS.flatMap((s, i) => (s.list && !s.of ? s.list.map((v, j) => [ownKey(i, j), v[3] || 0]).filter(q => q[1]) : [])));
// 남이 보낸 값이나 망가진 저장도 안전한 값으로 바꾼다. who를 주면 아직 못 여는 것도 뺀다
export function cleanLook(a, who) { const l = SLOTS.map((s, i) => { const v = Array.isArray(a) ? +a[i] : DEFAULT[i]; return Number.isInteger(v) && v >= 0 && v < size(s) && !lockOf(i, v, who) ? v : DEFAULT[i]; }), K = RACES[l[14]].skins; if (!K.includes(l[0])) l[0] = K[Math.min(1, K.length - 1)]; return l; }
// 판에서 쓰는 값으로: 공격, 특기 둘, 필살기
export const power = l => ({ ab: l[10], sp: l[11], sp2: l[12] && l[12] - 1 !== l[11] ? l[12] - 1 : null, ul: l[13], rc: l[14] });
const BACK = ['g_c8', 'g_c9']; // 날개나 배낭 모양이라 다른 등 장식과 함께 쓸 수 없는 망토
// g는 보이는 장비. 장비 모자와 망토가 있으면 장식 모자와 등짐은 벗는다
export function build(L, g) {
  const it = i => (g?.[i] ? GEAR[i].items[g[i] - 1].part : ''), hat = it(0) || HATS[L[7]][0], bk = BACKS[L[9]][0], back = it(3) && (['b_cape', 'b_pack'].includes(bk) || BACK.includes(it(3))) ? '' : bk, parts = ['base', WEARS[L[4]][0], it(6) || ARMS[L[8]][0], ...[hat, back, RACES[L[14]].part, ...[1, 2, 3, 4, 5, 7, 8].map(it)].filter(Boolean)]; if (hat !== 't_hood') parts.push(HAIRS[L[2]][0]);
  return { parts, pal: { 1: SKINS[L[0]], 2: HAIRC[L[3]], 3: DYES[L[5]], 4: DYES[L[6]] }, cap: !!it(0), float: back === 'b_fly' || back === 'b_angel', sc: RACES[L[14]].sc };
}
// 경험치는 지금까지 모은 별가루 전부. 레벨이 오를수록 조금씩 더 든다
export const levelOf = e => 1 + Math.floor(Math.sqrt(Math.max(0, e) / 100)), levelAt = l => 100 * (l - 1) * (l - 1);
