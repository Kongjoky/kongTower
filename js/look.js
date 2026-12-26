// 나만의 캐릭터: 고를 수 있는 모습과 능력, 여는 조건, 저장된 값을 확인하는 일
import { _t } from './i18n.js';
import { ABILS, PERKS } from './data.js';
export const EYES = ['kong', 'ria', 'jumi', 'kaun', 'rua', 'geon', 'mira'];
export const SKINS = ['#ffe6d4', '#ffd8bc', '#f2bf98', '#d99a6c', '#b07a54', '#80543a'];
export const HAIRC = ['#6a4632', '#2a2230', '#e8b04a', '#f0dca8', '#d8583a', '#f3a4d6', '#8a6ae0', '#5a9cf0', '#4fc0a0', '#d0d2e0'];
export const DYES = ['#ffffff', '#fff0d0', '#ffd84a', '#ff9a3a', '#e85a5a', '#ff8ac0', '#b07aff', '#4f8ae8', '#4fd0c8', '#5fc97a', '#8a5a3a', '#3a3a5a'];
// [부품, 이름, 여는 데 필요한 별]
export const HAIRS = [['h_bob', _t('단발머리'), 0], ['h_geon', _t('뾰족머리'), 0], ['h_pony', _t('묶은 머리'), 0], ['h_kaun', _t('짧은 머리'), 0], ['h_curl', _t('뽀글머리'), 10], ['h_ria', _t('양갈래 머리'), 20], ['h_jumi', _t('찰랑 머리'), 35], ['h_mira', _t('긴 똥머리'), 60]];
export const WEARS = [['o_hoodie', _t('후드티'), 0], ['o_kong', _t('숲지기 옷'), 0], ['o_kaun', _t('햇살 로브'), 0], ['o_ria', _t('불꽃 드레스'), 10], ['o_jumi', _t('눈꽃 코트'), 25], ['o_geon', _t('대장장이 옷'), 45], ['o_mira', _t('달빛 드레스'), 70], ['o_knight', _t('별빛 갑옷'), 100]];
export const HATS = [['', _t('없음'), 0], ['t_ribbon', _t('리본'), 0], ['t_sprout', _t('새싹'), 0], ['t_ear', _t('고양이 귀'), 15], ['t_flower', _t('꽃 왕관'), 30], ['t_phone', _t('헤드폰'), 40], ['t_hood', _t('콩 모자'), 55], ['t_wizard', _t('마법사 모자'), 80], ['t_crown', _t('왕관'), 120], ['t_halo', _t('해님 고리'), 150]];
export const ARMS = [['w_sling', _t('새총'), 0], ['w_fire', _t('불꽃 지팡이'), 0], ['w_snow', _t('눈꽃 지팡이'), 0], ['w_sun', _t('해님 지팡이'), 15], ['w_bolt', _t('번개 지팡이'), 30], ['w_hammer', _t('큰 망치'), 50], ['w_moon', _t('달님 지팡이'), 75], ['w_sword', _t('별빛 검'), 110]];
export const BACKS = [['', _t('없음'), 0], ['b_cape', _t('망토'), 0], ['b_pack', _t('책가방'), 10], ['b_balloon', _t('풍선'), 35], ['b_fly', _t('나비 날개'), 65], ['b_angel', _t('천사 날개'), 130]];
// 능력은 별이 모이면 하나씩 열린다
export const ABNEED = [0, 0, 0, 10, 20, 40, 60, 90], PKNEED = [0, 0, 15, 30, 50, 80];
// 꾸미기 차림표: 저장되는 순서와 같다
export const SLOTS = [
  { id: 'skin', tab: 'body', name: _t('피부색'), color: SKINS }, { id: 'eye', tab: 'body', name: _t('눈'), list: EYES.map(k => [k, '', 0]) }, { id: 'hair', tab: 'hair', name: _t('머리 모양'), list: HAIRS }, { id: 'hairc', tab: 'hair', name: _t('머리색'), color: HAIRC },
  { id: 'wear', tab: 'wear', name: _t('옷'), list: WEARS }, { id: 'c1', tab: 'wear', name: _t('옷 색'), color: DYES }, { id: 'c2', tab: 'wear', name: _t('장식 색'), color: DYES }, { id: 'hat', tab: 'deco', name: _t('머리 장식'), list: HATS }, { id: 'arm', tab: 'deco', name: _t('무기'), list: ARMS }, { id: 'back', tab: 'deco', name: _t('등'), list: BACKS },
  { id: 'ab', tab: 'power', name: _t('공격'), list: ABILS.map((a, i) => [a.k, a.name, ABNEED[i]]) }, { id: 'pk', tab: 'power', name: _t('특기'), list: PERKS.map((p, i) => ['', p.name, PKNEED[i]]) },
];
export const DEFAULT = [1, 0, 0, 0, 0, 7, 2, 0, 0, 0, 0, 0];
const size = s => (s.color || s.list).length;
// 남이 보낸 값이나 망가진 저장도 안전한 값으로 바꾼다. star를 주면 아직 못 여는 것도 뺀다
export function cleanLook(a, star = 1e9) { return SLOTS.map((s, i) => { const v = Array.isArray(a) ? +a[i] : DEFAULT[i]; return Number.isInteger(v) && v >= 0 && v < size(s) && !(s.list && s.list[v][2] > star) ? v : DEFAULT[i]; }); }
export function build(L) {
  const hat = HATS[L[7]][0], back = BACKS[L[9]][0], parts = ['base', WEARS[L[4]][0], ARMS[L[8]][0], ...(hat ? [hat] : []), ...(back ? [back] : [])]; if (hat !== 't_hood') parts.push(HAIRS[L[2]][0]);
  return { parts, pal: { 1: SKINS[L[0]], 2: HAIRC[L[3]], 3: DYES[L[5]], 4: DYES[L[6]] }, float: back === 'b_fly' || back === 'b_angel' };
}
// 경험치는 지금까지 모은 별가루 전부. 레벨이 오를수록 조금씩 더 든다
export const levelOf = e => 1 + Math.floor(Math.sqrt(Math.max(0, e) / 100)), levelAt = l => 100 * (l - 1) * (l - 1);
