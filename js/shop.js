// 사는 것들: 종족, 장비 여섯 자리, 별등대 탑, 직접 만든 친구의 성격. 값과 효능이 모두 여기에 있다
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
// 장비: 저장되는 순서와 같다. life는 갑옷이 더해 주는 목숨
export const GEAR = [
  { id: 'h', name: _t('모자'), stat: 'ult', desc: v => _t`필살기가 ${v}% 빨리 차요.`, items: [{ name: _t('탐험가 모자'), cost: 800, v: 6 }, { name: _t('기사 투구'), cost: 2800, v: 10 }, { name: _t('황금 날개 투구'), cost: 7500, v: 18 }] },
  { id: 'n', name: _t('목걸이'), stat: 'help', desc: v => _t`바로 옆 친구의 공격력이 ${v}% 늘어요.`, items: [{ name: _t('나무 구슬 목걸이'), cost: 800, v: 5 }, { name: _t('달빛 목걸이'), cost: 2800, v: 9 }, { name: _t('태양의 심장'), cost: 7500, v: 16 }] },
  { id: 'a', name: _t('갑옷'), stat: 'atk', desc: (v, q) => _t`내 공격력이 ${v}% 늘어요.` + (q?.life ? ' ' + _t`목숨도 ${q.life} 늘어요.` : ''), items: [{ name: _t('가죽 갑옷'), cost: 900, v: 8 }, { name: _t('강철 갑옷'), cost: 3000, v: 14, life: 1 }, { name: _t('용비늘 갑옷'), cost: 8000, v: 24, life: 2 }] },
  { id: 'c', name: _t('망토'), stat: 'rng', desc: v => _t`내 사거리가 ${v}% 늘어요.`, items: [{ name: _t('여행자 망토'), cost: 700, v: 4 }, { name: _t('별밤 망토'), cost: 2600, v: 8 }, { name: _t('임금님 망토'), cost: 7000, v: 14 }] },
  { id: 'r', name: _t('반지'), stat: 'gold', desc: v => _t`적이 주는 금화가 ${v}% 늘어요.`, items: [{ name: _t('은반지'), cost: 700, v: 4 }, { name: _t('에메랄드 반지'), cost: 2600, v: 8 }, { name: _t('용의 눈 반지'), cost: 7000, v: 14 }] },
  { id: 's', name: _t('신발'), stat: 'spd', desc: v => _t`내 공격 속도가 ${v}% 빨라져요.`, items: [{ name: _t('가죽 장화'), cost: 800, v: 5 }, { name: _t('바람 신발'), cost: 2800, v: 10 }, { name: _t('별똥별 장화'), cost: 7500, v: 18 }] },
];
for (const G of GEAR) G.items.forEach((q, i) => { q.id = G.id + (i + 1); q.part = 'g_' + q.id; q.cash ??= null; });
// 별등대 자리에 서는 탑. 아주 비싸다
export const TOWERS = [
  { name: _t('별등대'), cost: 0, desc: _t('처음부터 있던 우리 등대예요.') },
  { name: _t('콩 대포 탑'), cost: 20000, icon: 'tw1', every: 3.2, hp: 0.55, range: 4.4, color: '#a4f04a', desc: _t('등대 가까이 온 적에게 3초마다 왕콩을 쏴요.') },
  { name: _t('얼음 수정 탑'), cost: 28000, icon: 'tw2', slow: 0.35, range: 3, color: '#8fe0ff', desc: _t('등대 둘레 세 칸의 적이 35% 느려져요.') },
  { name: _t('번개 탑'), cost: 40000, icon: 'tw3', every: 4, hp: 0.45, n: 5, color: '#c08aff', desc: _t('4초마다 가장 앞선 적 다섯에게 번개가 떨어져요.') },
  { name: _t('수호 탑'), cost: 55000, icon: 'tw4', life: 6, heal: 2, color: '#ffe27a', desc: _t('목숨이 6 늘고, 두 웨이브마다 목숨 1을 되살려요.') },
  { name: _t('황금 탑'), cost: 75000, icon: 'tw5', gold: 12, color: '#ffd23a', desc: _t('적이 주는 금화가 12% 늘고, 웨이브마다 금화를 더 받아요.') },
]; for (const T of TOWERS) T.cash ??= null;
// 직접 만든 친구: 다섯까지. 자리의 공격과 레벨을 물려받고, 성격 하나를 더한다
export const MADE_MAX = 5, MADE_COST = [500, 2000, 4000, 8000, 12000];
export const TRAITS = [
  { name: _t('골고루'), icon: 'star', atk: 3, spd: 3, rng: 2, desc: _t('공격력과 속도가 3%, 사거리가 2% 늘어요.') },
  { name: _t('힘센'), icon: 'sword', atk: 9, desc: _t('공격력이 9% 늘어요.') },
  { name: _t('날쌘'), icon: 'bolt', spd: 8, desc: _t('공격 속도가 8% 빨라져요.') },
  { name: _t('멀리 보는'), icon: 'eye', rng: 9, desc: _t('사거리가 9% 늘어요.') },
  { name: _t('응원하는'), icon: 'heart', help: 6, desc: _t('바로 옆 친구의 공격력이 6% 늘어요.') },
];
export const gearVal = (g, i) => GEAR[i].items[(g?.[i] || 0) - 1]?.v || 0, gearLife = g => GEAR[2].items[(g?.[2] || 0) - 1]?.life || 0;
// 남이 보낸 장비도 안전한 값으로
export const cleanGear = g => GEAR.map((G, i) => { const v = +(Array.isArray(g) ? g[i] : 0); return Number.isInteger(v) && v > 0 && v <= G.items.length ? v : 0; });
export const SHOP_PRICES = { ...Object.fromEntries(GEAR.flatMap(G => G.items.map(q => ['g_' + q.id, q.cost]))), ...Object.fromEntries(TOWERS.map((T, i) => ['tw' + i, T.cost]).slice(1)) };
export const forSale = q => !q.cash || CASH.on;
