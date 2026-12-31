// 사는 것들: 종족, 장비 아홉 자리, 별등대 탑, 직접 만든 친구의 성격. 값과 효능이 모두 여기에 있다
// 나중에 돈으로 파는 물건은 cash에 상품 번호를 적고 CASH.on을 켠다. 그 전에는 목록에 나오지 않는다.
// 돈을 받는 일은 앱 장터의 결제와 서버 확인이 있어야 하므로 여기서는 자리만 비워 둔다.
import { _t } from './i18n.js';
export const CASH = { on: false, owned: () => false };
export const RELIC_SLOT_CASH = null; // 나중에 유물 칸을 돈으로 늘릴 때 쓸 상품 번호. 늘어난 칸 수는 저장의 rs
export const RELIC_SLOTS = 3; // 늘릴 수 있는 칸의 끝
// 종족: skins는 고를 수 있는 피부색 번호, v는 내 캐릭터에게 붙는 힘
export const RACES = [
  { name: _t('남자'), part: '', sc: 1, skins: [0, 1, 2, 3, 4, 5], hair: 3, ult: 8, desc: _t('필살기가 8% 빨리 차요.') },
  { name: _t('여자'), part: 'r_girl', sc: 0.985, skins: [0, 1, 2, 3, 4, 5], hair: 2, ult: 8, desc: _t('필살기가 8% 빨리 차요.') },
  { name: _t('오크'), part: 'r_orc', sc: 1.08, skins: [6, 7, 8], hair: 1, atk: 8, desc: _t('내 공격력이 8% 늘어요.') },
  { name: _t('요정'), part: 'r_elf', sc: 1.01, skins: [9, 0, 1, 2, 10, 11], hair: 2, rng: 8, desc: _t('내 사거리가 8% 늘어요.') },
];
// 세트: 같은 무늬 장비를 3, 6, 9개 입으면 stat이 v만큼 늘어난다
export const SETS = [
  { name: _t('숲'), color: '#4fae3c', stat: ['help'], v: [5, 10, 18] },
  { name: _t('사탕'), color: '#f0609c', stat: ['ult'], v: [4, 8, 14] },
  { name: _t('해적'), color: '#c8364a', stat: ['gold'], v: [5, 10, 18] },
  { name: _t('얼음'), color: '#3aa0e0', stat: ['rng'], v: [3, 6, 10] },
  { name: _t('로봇'), color: '#5a7a9a', stat: ['spd'], v: [4, 8, 14] },
  { name: _t('용'), color: '#d8501e', stat: ['atk'], v: [5, 9, 16] },
  { name: _t('은하'), color: '#7a4ae0', stat: ['atk', 'spd', 'rng'], v: [3, 6, 10] },
]; export const SETN = [3, 6, 9];
export const STATS = { atk: _t('내 공격력'), spd: _t('내 공격 속도'), rng: _t('내 사거리'), ult: _t('필살기 충전'), crit: _t('크리티컬 확률'), help: _t('옆 친구 공격력'), team: _t('모두의 공격력'), gold: _t('금화'), dust: _t('별가루 보상') };
// 장비: 저장되는 순서와 같다. 새 물건과 새 자리는 늘 맨 뒤에 붙인다. it(이름, 값, 힘, 세트, 갑옷이 더해 주는 목숨)
const it = (name, cost, v, set = -1, life = 0) => ({ name, cost, v, set, life });
export const GEAR = [
  { id: 'h', name: _t('모자'), stat: 'ult', desc: v => _t`필살기가 ${v}% 빨리 차요.`, items: [it(_t('탐험가 모자'), 800, 6), it(_t('기사 투구'), 2800, 10), it(_t('황금 날개 투구'), 7500, 18), it(_t('해적 선장 모자'), 4200, 13, 2), it(_t('얼음 왕관'), 5600, 15, 3), it(_t('버섯 모자'), 1600, 8, 0), it(_t('컵케이크 모자'), 3400, 11, 1), it(_t('로봇 헬멧'), 10500, 20, 4), it(_t('용뿔 투구'), 16000, 23, 5), it(_t('은하 왕관'), 28000, 28, 6)] },
  { id: 'n', name: _t('목걸이'), stat: 'help', desc: v => _t`바로 옆 친구의 공격력이 ${v}% 늘어요.`, items: [it(_t('나무 구슬 목걸이'), 800, 5), it(_t('달빛 목걸이'), 2800, 9), it(_t('태양의 심장'), 7500, 16), it(_t('금화 목걸이'), 4000, 11, 2), it(_t('눈꽃 목걸이'), 5400, 13, 3), it(_t('도토리 목걸이'), 1500, 7, 0), it(_t('사탕 목걸이'), 3200, 10, 1), it(_t('로봇 심장 목걸이'), 10000, 18, 4), it(_t('용 이빨 목걸이'), 15000, 21, 5), it(_t('행성 목걸이'), 26000, 26, 6)] },
  { id: 'a', name: _t('갑옷'), stat: 'atk', desc: (v, q) => _t`내 공격력이 ${v}% 늘어요.` + (q?.life ? ' ' + _t`목숨도 ${q.life} 늘어요.` : ''), items: [it(_t('가죽 갑옷'), 900, 8), it(_t('강철 갑옷'), 3000, 14, -1, 1), it(_t('용비늘 갑옷'), 8000, 24, 5, 2), it(_t('해적 선장 코트'), 4500, 17, 2, 1), it(_t('얼음 갑옷'), 6000, 20, 3, 1), it(_t('나뭇잎 갑옷'), 1700, 11, 0), it(_t('쿠키 갑옷'), 3600, 15, 1, 1), it(_t('로봇 갑옷'), 14000, 29, 4, 2), it(_t('은하 갑옷'), 30000, 38, 6, 4)] },
  { id: 'c', name: _t('망토'), stat: 'rng', desc: v => _t`내 사거리가 ${v}% 늘어요.`, items: [it(_t('여행자 망토'), 700, 4), it(_t('별밤 망토'), 2600, 8), it(_t('임금님 망토'), 7000, 14), it(_t('해적 망토'), 3800, 10, 2), it(_t('눈꽃 망토'), 5200, 12, 3), it(_t('나뭇잎 망토'), 1400, 6, 0), it(_t('사탕 줄무늬 망토'), 3100, 9, 1), it(_t('로켓 배낭'), 9500, 16, 4), it(_t('용 날개'), 14500, 18, 5), it(_t('은하수 망토'), 25000, 22, 6)] },
  { id: 'r', name: _t('반지'), stat: 'gold', desc: v => _t`적이 주는 금화가 ${v}% 늘어요.`, items: [it(_t('은반지'), 700, 4), it(_t('에메랄드 반지'), 2600, 8), it(_t('용의 눈 반지'), 7000, 14, 5), it(_t('해적 루비 반지'), 3800, 10, 2), it(_t('얼음 수정 반지'), 5200, 12, 3), it(_t('꽃반지'), 1400, 6, 0), it(_t('도넛 반지'), 3100, 9, 1), it(_t('톱니바퀴 반지'), 12000, 17, 4), it(_t('토성 반지'), 25000, 22, 6)] },
  { id: 's', name: _t('신발'), stat: 'spd', desc: v => _t`내 공격 속도가 ${v}% 빨라져요.`, items: [it(_t('가죽 장화'), 800, 5), it(_t('바람 신발'), 2800, 10), it(_t('별똥별 장화'), 7500, 18), it(_t('해적 장화'), 4000, 13, 2), it(_t('얼음 스케이트'), 5400, 15, 3), it(_t('새싹 신발'), 1500, 7, 0), it(_t('젤리 신발'), 3200, 11, 1), it(_t('로켓 부츠'), 10000, 20, 4), it(_t('용 발톱 장화'), 15000, 23, 5), it(_t('구름 별 장화'), 26000, 28, 6)] },
  { id: 'w', name: _t('무기'), stat: 'crit', desc: v => _t`내 공격이 ${v}% 확률로 2.5배 세게 들어가요.`, items: [it(_t('나무 방망이'), 600, 3), it(_t('강철 검'), 2200, 5), it(_t('해적 칼'), 4200, 7, 2), it(_t('얼음 창'), 5600, 8, 3), it(_t('꽃 지팡이'), 1400, 4, 0), it(_t('지팡이 사탕'), 3200, 6, 1), it(_t('번쩍 광선 검'), 10500, 11, 4), it(_t('용의 불검'), 15500, 13, 5), it(_t('은하 초승달'), 27000, 17, 6), it(_t('황금 도끼'), 8000, 10), it(_t('천둥 망치'), 20000, 15), it(_t('무지개 붓'), 38000, 20)] },
  { id: 'e', name: _t('귀걸이'), stat: 'dust', desc: v => _t`판이 끝나면 별가루를 ${v}% 더 받아요.`, items: [it(_t('진주 귀걸이'), 500, 3), it(_t('루비 귀걸이'), 2400, 6), it(_t('해적 금귀걸이'), 3800, 8, 2), it(_t('눈꽃 귀걸이'), 5200, 10, 3), it(_t('딸기 귀걸이'), 1300, 4, 0), it(_t('사탕 귀걸이'), 3000, 7, 1), it(_t('전구 귀걸이'), 9500, 13, 4), it(_t('용 송곳니 귀걸이'), 14500, 16, 5), it(_t('별과 달 귀걸이'), 25000, 22, 6)] },
  { id: 'b', name: _t('팔찌'), stat: 'team', desc: v => _t`우리 편 모두의 공격력이 ${v}% 늘어요.`, items: [it(_t('가죽 팔찌'), 800, 1), it(_t('은팔찌'), 2800, 3), it(_t('해적 밧줄 팔찌'), 5000, 5, 2), it(_t('얼음 팔찌'), 6400, 6, 3), it(_t('꽃 팔찌'), 1800, 2, 0), it(_t('알사탕 팔찌'), 3800, 4, 1), it(_t('똑똑 시계 팔찌'), 11000, 8, 4), it(_t('용 가시 팔찌'), 17000, 10, 5), it(_t('은하 별 팔찌'), 30000, 13, 6)] },
];
const SOFT = { atk: 0.75, spd: 0.75, rng: 0.75, crit: 0.7, ult: 0.75, help: 0.75 }; // 내 캐릭터를 세게 하는 장비는 적어 둔 힘의 4분의 3쯤만 낸다
for (const G of GEAR) G.items.forEach((q, i) => { q.v = Math.max(1, Math.round(q.v * (SOFT[G.stat] || 1))); q.id = G.id + (i + 1); q.part = 'g_' + q.id; q.cash ??= null; });
// 입은 장비의 힘을 모두 더한다. sets: 세트마다 몇 개를 입었는지
export function gearSum(g) {
  const o = { life: 0, sets: SETS.map(() => 0) }; for (const k in STATS) o[k] = 0; if (!Array.isArray(g)) return o;
  GEAR.forEach((G, i) => { const q = G.items[(g[i] || 0) - 1]; if (!q) return; o[G.stat] += q.v; o.life += q.life; if (q.set >= 0) o.sets[q.set]++; });
  SETS.forEach((S, i) => { const v = S.v[SETN.filter(n => o.sets[i] >= n).length - 1] || 0; for (const k of S.stat) o[k] += v; }); return o;
}
// 별등대 자리에 서는 탑. 아주 비싸다
export const TOWERS = [
  { name: _t('별등대'), cost: 0, desc: _t('처음부터 있던 우리 등대예요.') },
  { name: _t('콩 대포 탑'), cost: 20000, icon: 'tw1', every: 3.2, hp: 0.55, range: 4.4, color: '#a4f04a', desc: _t('등대 가까이 온 적에게 3초마다 왕콩을 쏴요.') },
  { name: _t('얼음 수정 탑'), cost: 28000, icon: 'tw2', slow: 0.25, range: 3, color: '#8fe0ff', desc: _t('등대 둘레 세 칸의 적이 25% 느려져요.') },
  { name: _t('번개 탑'), cost: 40000, icon: 'tw3', every: 4, hp: 0.45, n: 5, color: '#c08aff', desc: _t('4초마다 가장 앞선 적 다섯에게 번개가 떨어져요.') },
  { name: _t('수호 탑'), cost: 55000, icon: 'tw4', life: 4, heal: 3, color: '#ffe27a', desc: _t('목숨이 4 늘고, 세 웨이브마다 목숨 1을 되살려요.') },
  { name: _t('황금 탑'), cost: 75000, icon: 'tw5', gold: 8, color: '#ffd23a', desc: _t('적이 주는 금화가 8% 늘고, 웨이브마다 금화를 더 받아요.') },
  { name: _t('불꽃 탑'), cost: 24000, icon: 'tw6', every: 1.6, hp: 0.16, ring: 2.7, color: '#ff7a2a', desc: _t('등대 둘레 두 칸 반 안의 적을 계속 불태워요.') },
  { name: _t('왕사탕 탑'), cost: 48000, icon: 'tw7', every: 5, push: 1.3, n: 8, range: 3.6, color: '#ff7ab8', desc: _t('5초마다 등대 가까이 온 적 여덟을 뒤로 밀어내요.') },
  { name: _t('바람개비 탑'), cost: 18000, icon: 'tw8', every: 2.4, hp: 0.6, n: 3, air: 1, color: '#6af0d8', desc: _t('맵 어디서든 하늘을 나는 적 셋을 쏘아요.') },
  { name: _t('달빛 탑'), cost: 52000, icon: 'tw9', spdAll: 12, color: '#b8c4ff', desc: _t('우리 편 모두의 공격 속도가 12% 빨라져요.') },
  { name: _t('태양 탑'), cost: 62000, icon: 'tw10', atkAll: 15, color: '#ffc23a', desc: _t('우리 편 모두의 공격력이 15% 늘어요.') },
  { name: _t('시계 탑'), cost: 68000, icon: 'tw11', every: 13, stop: 1, color: '#ffe9b0', desc: _t('13초마다 모든 적의 시간을 멈춰요. 두목은 느려져요.') },
  { name: _t('꽃 탑'), cost: 32000, icon: 'tw12', life: 2, heal: 2, color: '#ff9ac8', desc: _t('목숨이 2 늘고, 두 웨이브마다 목숨 1을 되살려요.') },
  { name: _t('별똥별 탑'), cost: 38000, icon: 'tw13', star: 35, color: '#ffe76a', desc: _t('별비가 35% 빨리 차요.') },
  { name: _t('로봇 탑'), cost: 90000, icon: 'tw14', every: 2.6, hp: 1.2, n: 1, top: 1, color: '#4af0ff', desc: _t('맵 어디서든 가장 튼튼한 적에게 센 광선을 쏴요. 두목에게는 두 배예요.') },
  { name: _t('버섯 탑'), cost: 36000, icon: 'tw15', weak: 0.25, range: 4.6, color: '#ff8a7a', desc: _t('등대 둘레 네 칸 반 안의 적이 피해를 25% 더 받아요.') },
  { name: _t('용 탑'), cost: 120000, icon: 'tw16', every: 4, hp: 0.5, ring: 5, color: '#ff4a2a', desc: _t('4초마다 다섯 칸 안의 모든 적에게 큰 불을 뿜어요.') },
  { name: _t('무지개 탑'), cost: 200000, icon: 'tw17', atkAll: 5, spdAll: 4, gold: 3, life: 1, heal: 5, every: 4, hp: 0.4, n: 3, color: '#ff9af0', desc: _t('공격력 5%, 속도 4%, 금화 3%, 목숨 1이 늘고, 별빛 번개도 쏴요.') },
]; for (const T of TOWERS) T.cash ??= null;
// 직접 만든 친구: 다섯까지. 자리의 공격과 레벨을 물려받고, 성격 하나를 더한다
// 한 판에 탑을 다섯까지 세운다. 첫 탑은 별등대 자리, 나머지는 작은 탑이라 힘이 20%다. 판에서 금화로 별을 올린다
export const TOWER_MAX = 5, TOWER_POW = [1, 1.12, 1.24, 1.36, 1.5], TOWER_UP = [90, 180, 320, 520], TOWER_SIDE = 0.2;
export const cleanTowers = a => [...new Set((Array.isArray(a) ? a : a ? [a] : []).map(Number))].filter(i => i > 0 && TOWERS[i]).slice(0, TOWER_MAX);
export const MADE_MAX = 5, MADE_COST = [500, 2000, 4000, 8000, 12000];
export const TRAITS = [
  { name: _t('골고루'), icon: 'star', atk: 3, spd: 3, rng: 2, desc: _t('공격력과 속도가 3%, 사거리가 2% 늘어요.') },
  { name: _t('힘센'), icon: 'sword', atk: 9, desc: _t('공격력이 9% 늘어요.') },
  { name: _t('날쌘'), icon: 'bolt', spd: 8, desc: _t('공격 속도가 8% 빨라져요.') },
  { name: _t('멀리 보는'), icon: 'eye', rng: 9, desc: _t('사거리가 9% 늘어요.') },
  { name: _t('응원하는'), icon: 'heart', help: 6, desc: _t('바로 옆 친구의 공격력이 6% 늘어요.') },
];
// 남이 보낸 장비도 안전한 값으로
export const cleanGear = g => GEAR.map((G, i) => { const v = +(Array.isArray(g) ? g[i] : 0); return Number.isInteger(v) && v > 0 && v <= G.items.length ? v : 0; });
export const SHOP_PRICES = { ...Object.fromEntries(GEAR.flatMap(G => G.items.map(q => ['g_' + q.id, q.cost]))), ...Object.fromEntries(TOWERS.map((T, i) => ['tw' + i, T.cost]).slice(1)) };
export const forSale = q => !q.cash || CASH.on;
