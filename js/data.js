// 콩타워: 게임에 쓰이는 수치와 글. 편마다 다른 길, 규칙, 이야기는 episodes.js에 있습니다.
import { _t } from './i18n.js';
export { CHAPTERS, EPISODES, MODS, epLabel } from './episodes.js';
// 장의 작은 그림. t8은 끝없는 밤이 쓴다
export const thumb = c => `img/t${c < 8 ? c : c + 1}.webp`;
export const mapNo = i => (i === 'endless' || i === 'rush' ? 60 : i < 60 ? i : i + 1); // 맵 그림 번호. e60은 끝없는 밤이 쓴다
export const COLS = 7, ROWS = 10; // 기본 맵 크기. 7장부터는 편마다 cols, rows가 따로 있다
export const HERO_KEYS = ['kong', 'ria', 'jumi', 'kaun', 'rua'], HARD_KEYS = ['geon', 'mira', 'soon', 'ruri'], ALL_KEYS = [...HERO_KEYS, ...HARD_KEYS]; // HARD_KEYS는 나중에 온 친구들. 레벨을 따로 적어 두는 것만 다르다
// 우리 팀: 아홉 친구를 세운 순서. 쉬움은 앞의 다섯, 보통은 앞의 일곱, 어려움은 아홉이 모두 싸운다
export const TEAM = { easy: 5, normal: 7, hard: 9 }, teamSize = diff => TEAM[diff] || TEAM.easy;
export const cleanTeam = a => { const L = [...new Set(Array.isArray(a) ? a.filter(k => ALL_KEYS.includes(k)) : [])]; return [...L, ...ALL_KEYS.filter(k => !L.includes(k))]; };

export const HEROES = {
  kong: { name: _t('콩'), el: _t('숲'), role: _t('빠른 연사'), color: '#5fc13e', dark: '#2f7d2b',
    dmg: 10, rate: 1.6, range: 2.35, proj: 'bean', speed: 9,
    desc: _t('새총으로 콩알을 빠르게 쏴요. 한 놈을 끝까지 몰아붙입니다.'),
    specs: [
      { name: _t('콩알 폭풍'), desc: _t('공격 속도가 70% 빨라져요.') },
      { name: _t('왕콩 사수'), desc: _t('4발마다 왕콩을 쏴서 5배 피해를 주고 잠깐 기절시켜요.') }] },
  ria: { name: _t('리아'), el: _t('불'), role: _t('넓은 폭발'), color: '#ff6b3d', dark: '#b8321c',
    dmg: 15, rate: 0.72, range: 2.25, proj: 'fire', speed: 6.5, splash: 0.85,
    desc: _t('불덩이를 던져 뭉친 적을 한꺼번에 태워요. 단단한 적에게도 잘 통합니다.'),
    specs: [
      { name: _t('대폭발'), desc: _t('폭발 범위가 60% 넓어지고 피해가 20% 늘어요.') },
      { name: _t('꺼지지 않는 불'), desc: _t('맞은 적이 4초 동안 계속 타요. 불은 겹쳐서 쌓여요.') }] },
  jumi: { name: _t('주미'), el: _t('얼음'), role: _t('느리게 하기'), color: '#4fb8f0', dark: '#1f6fb5',
    dmg: 11, rate: 0.95, range: 2.3, proj: 'ice', speed: 8, slow: 0.3,
    desc: _t('얼음 조각으로 적의 발을 묶어요. 빠른 적과 두목에게 꼭 필요합니다.'),
    specs: [
      { name: _t('눈보라'), desc: _t('사거리 안의 모든 적을 한꺼번에 얼려 느리게 해요.') },
      { name: _t('얼음창'), desc: _t('느려진 적에게 2.4배 피해를 줘요.') }] },
  kaun: { name: _t('카운'), el: _t('빛'), role: _t('동료 강화'), color: '#ffc93c', dark: '#c28412',
    dmg: 14, rate: 0.85, range: 2.2, proj: 'beam', aura: [0.12, 0.16, 0.2, 0.26, 0.32],
    desc: _t('빛으로 적을 쏘면서 바로 옆 여덟 칸 동료의 공격 속도를 올려 줘요.'),
    specs: [
      { name: _t('수호자'), desc: _t('옆 동료의 공격력도 25% 올리고, 두 웨이브마다 목숨 1을 되살려요.') },
      { name: _t('심판자'), desc: _t('같은 적을 때릴수록 세져요. 두목에게 1.5배 피해를 줘요.') }] },
  rua: { name: _t('루아'), el: _t('번개'), role: _t('번개 연쇄'), color: '#a678f5', dark: '#6237b8',
    dmg: 10, rate: 0.85, range: 2.4, proj: 'chain', chain: 3,
    desc: _t('귀여운 애벌레지만 더듬이 번개가 여러 적에게 튀어요. 별 4개가 되면 나비가 됩니다.'),
    specs: [
      { name: _t('번개 나비'), desc: _t('번개가 4번 더 튀고, 튈수록 약해지지 않아요.') },
      { name: _t('독 나비'), desc: _t('맞은 적이 5초 동안 최대 체력의 일부를 독으로 잃어요.') }] },
  geon: { name: _t('건'), el: _t('땅'), role: _t('쿵 내려치기'), color: '#c98a4e', dark: '#7a4820',
    dmg: 21, rate: 0.62, range: 1.85, proj: 'quake', stun: 0.22,
    desc: _t('망치로 땅을 내려쳐 둘레의 적을 모두 때려요. 가끔 적이 비틀거리며 멈춰요.'),
    specs: [
      { name: _t('지진 망치'), desc: _t('땅울림이 30% 넓어지고, 적이 두 배 자주 멈춰요.') },
      { name: _t('바위 깨기'), desc: _t('가장 가까운 적은 3배 피해를 받아요. 단단한 껍데기도 무시해요.') }] },
  mira: { name: _t('미라'), el: _t('달'), role: _t('뒤로 밀치기'), color: '#ff8ad0', dark: '#b03a80',
    dmg: 13, rate: 0.85, range: 2.4, proj: 'charm', speed: 7.5, push: 0.38,
    desc: _t('달빛 하트로 적을 왔던 길로 밀어내요. 등대 코앞까지 온 적도 되돌려 보냅니다.'),
    specs: [
      { name: _t('달빛 회오리'), desc: _t('하트가 터지며 둘레의 적까지 함께 밀어내요.') },
      { name: _t('졸린 자장가'), desc: _t('맞은 적이 3초 동안 피해를 20% 더 받고 25% 느려져요.') }] },
  soon: { name: _t('순'), el: _t('바람'), role: _t('회오리 남기기'), color: '#4fd8c4', dark: '#17786f',
    dmg: 8.5, rate: 0.5, range: 2.4, proj: 'whirl', speed: 7, zone: 0.72, life: 2.4,
    desc: _t('바람개비를 돌려 길 위에 회오리를 남겨요. 지나가는 적이 계속 아파하고, 날아다니는 적은 두 배로 아파해요.'),
    specs: [
      { name: _t('큰 회오리'), desc: _t('회오리가 45% 커지고 1초 더 오래 남아요.') },
      { name: _t('칼바람'), desc: _t('회오리가 두 배 빨리 때리고, 보호막을 한 번에 두 겹씩 벗겨요.') }] },
  ruri: { name: _t('루리'), el: _t('물'), role: _t('물방울에 가두기'), color: '#4a9cff', dark: '#1f48b8',
    dmg: 13, rate: 0.72, range: 2.35, proj: 'bubble', speed: 6.5, trap: 0.9,
    desc: _t('물방울을 불어 적을 가둬요. 갇힌 적은 꼼짝 못 하다가 물방울이 터질 때 둘레와 함께 다쳐요. 비 오는 날에 더 세져요.'),
    specs: [
      { name: _t('왕물방울'), desc: _t('물방울이 커져서 곁에 있는 적까지 함께 가둬요.') },
      { name: _t('물폭탄'), desc: _t('물방울이 터질 때 세 배 세게, 더 넓게 터져요.') }] },
  me: { name: _t('나'), el: _t('별'), role: _t('나만의 캐릭터'), color: '#8f7bff', dark: '#4a35b8', desc: _t('내가 꾸민 캐릭터예요. 처음부터 함께 싸우고, 웨이브가 지날수록 저절로 자라요.') },
};
// 내 캐릭터의 공격. k는 같은 속성의 친구: 약점과 속성 연계, 특훈을 그 친구처럼 받는다
export const ABILS = [
  { k: 'kong', name: _t('콩알 연사'), desc: _t('한 놈을 빠르게 톡톡톡 맞혀요.'), dmg: 10, rate: 1.6, range: 2.5, proj: 'bean', speed: 9 },
  { k: 'ria', name: _t('불덩이'), desc: _t('뭉친 적을 한꺼번에 태워요.'), dmg: 15, rate: 0.72, range: 2.4, proj: 'fire', speed: 6.5 },
  { k: 'jumi', name: _t('얼음 조각'), desc: _t('맞은 적이 느려져요.'), dmg: 12, rate: 0.95, range: 2.45, proj: 'ice', speed: 8 },
  { k: 'kaun', name: _t('빛줄기'), desc: _t('빛으로 바로 맞혀요. 빗나가지 않아요.'), dmg: 16, rate: 0.9, range: 2.4, proj: 'beam' },
  { k: 'rua', name: _t('번개'), desc: _t('여러 적에게 번개가 튀어요.'), dmg: 8.5, rate: 0.85, range: 2.5, proj: 'chain', chain: 3 },
  { k: 'geon', name: _t('쿵쿵 망치'), desc: _t('둘레의 적을 모두 때려요.'), dmg: 20, rate: 0.62, range: 1.95, proj: 'quake', stun: 0.2 },
  { k: 'mira', name: _t('달빛 하트'), desc: _t('적을 뒤로 밀어내요.'), dmg: 13, rate: 0.85, range: 2.5, proj: 'charm', speed: 7.5, push: 0.34 },
  { k: 'star', name: _t('별 떨어뜨리기'), desc: _t('맵 어디든 별을 떨어뜨려요.'), dmg: 15, rate: 0.52, range: 99, proj: 'star', stars: 1 },
  { k: 'kong', name: _t('데굴데굴 왕콩'), desc: _t('왕콩이 길을 거슬러 굴러가며 만나는 적을 모두 때려요.'), dmg: 21, rate: 0.55, range: 2.4, proj: 'roll' },
  { k: 'jumi', name: _t('눈보라'), desc: _t('둘레의 적을 한꺼번에 때리고 모두 느리게 해요.'), dmg: 10, rate: 0.7, range: 2.05, proj: 'nova', slow: 0.3 },
  { k: 'kaun', name: _t('꿰뚫는 빛'), desc: _t('빛이 한 줄로 뻗어 그 줄에 선 적을 모두 맞혀요.'), dmg: 13, rate: 0.62, range: 2.7, proj: 'pierce' },
  { k: 'soon', name: _t('회오리 심기'), desc: _t('길 위에 회오리를 남겨요. 지나가는 적이 계속 아파해요.'), dmg: 8.6, rate: 0.5, range: 2.5, proj: 'whirl', speed: 7, zone: 0.72, life: 2.4 },
  { k: 'ruri', name: _t('물방울 불기'), desc: _t('적을 물방울에 가둬요. 터질 때 둘레까지 다쳐요.'), dmg: 13, rate: 0.72, range: 2.45, proj: 'bubble', speed: 6.5, trap: 0.8 },
];
export const PERKS = [
  { name: _t('응원'), desc: _t('바로 옆 친구의 공격력이 20% 늘어요.') },
  { name: _t('서두름'), desc: _t('바로 옆 친구의 공격 속도가 20% 빨라져요.') },
  { name: _t('행운'), desc: _t('소환한 친구에게 12% 확률로 별이 하나 더 붙어요.') },
  { name: _t('지킴이'), desc: _t('목숨이 4 늘고, 세 웨이브마다 목숨 1을 되살려요.') },
  { name: _t('금손'), desc: _t('웨이브가 끝날 때마다 금화를 더 받아요.') },
  { name: _t('큰 한 방'), desc: _t('여덟 번째 공격마다 5배로 세게 때려요.') },
  { name: _t('별사냥꾼'), desc: _t('내가 대장과 두목을 60% 더 세게 때려요.') },
  { name: _t('빠른 손놀림'), desc: _t('내 공격이 25% 빨라져요.') },
  { name: _t('보물 사냥꾼'), desc: _t('내가 쓰러뜨린 적은 금화를 두 배로 줘요.') },
  { name: _t('별비 친구'), desc: _t('별비가 25% 빨리 차요.') },
  { name: _t('꽁꽁 손'), desc: _t('내 공격에 맞은 적이 15% 확률로 잠깐 멈춰요.') },
  { name: _t('두 번 치기'), desc: _t('22% 확률로 곧바로 한 번 더 공격해요.') },
];
// 필살기: 싸우는 동안 채워지는 단추. lv는 열리는 내 캐릭터 레벨, cd는 다시 차는 초
export const ULTS = [
  { name: _t('별빛 폭발'), icon: 'star', lv: 1, cd: 45, desc: _t('맵에 있는 모든 적이 큰 피해를 받아요.') },
  { name: _t('모두 멈춰!'), icon: 'snow', lv: 4, cd: 45, desc: _t('모든 적이 2.5초 동안 꼼짝 못 해요. 두목은 1초예요.') },
  { name: _t('힘내라 노래'), icon: 'heart', lv: 8, cd: 45, desc: _t('8초 동안 모든 친구의 공격이 40% 빨라져요.') },
  { name: _t('금화 소나기'), icon: 'coin', lv: 12, cd: 60, desc: _t('금화가 쏟아져요. 웨이브가 갈수록 많이 받아요.') },
  { name: _t('되돌리기 바람'), icon: 'moon', lv: 16, cd: 50, desc: _t('모든 적을 왔던 길로 두 칸 밀어내요. 큰 적은 조금만 밀려요.') },
  { name: _t('등대의 빛'), icon: 'sun', lv: 20, cd: 60, desc: _t('목숨 2를 되살리고, 5초 동안 적이 받는 피해가 20% 늘어요.') },
];
// 친구 능력 훈련: 친구마다 올릴 수 있는 것이 다르다. c는 값 [처음, 늘어나는 만큼]
export const SKILLS = {
  atk: { name: _t('힘'), icon: 'sword', color: '#d8486a', c: [40, 26], desc: v => _t`공격력 +${v}%` },
  spd: { name: _t('공격 속도'), icon: 'bolt', color: '#d8860f', c: [50, 32], desc: v => _t`공격이 ${v}% 빨라져요` },
  rng: { name: _t('사거리'), icon: 'eye', color: '#3a8ad0', c: [50, 40], desc: v => _t`사거리 +${v}%` },
  crit: { name: _t('크리티컬'), icon: 'target', color: '#c84ab8', c: [50, 36], desc: v => _t`${v}% 확률로 2.5배 피해` },
  multi: { name: _t('두 알 쏘기'), icon: 'leaf', color: '#3f9a34', c: [70, 50], desc: v => _t`${v}% 확률로 콩알을 하나 더 쏴요` },
  area: { name: _t('넓게'), icon: 'fire', color: '#e0602a', c: [70, 46], desc: v => _t`공격이 닿는 넓이 +${v}%` },
  slow: { name: _t('더 꽁꽁'), icon: 'snow', color: '#2f8fd8', c: [70, 46], desc: v => _t`맞은 적이 ${v}% 더 느려져요` },
  chill: { name: _t('얼음 깨기'), icon: 'shard', color: '#4a6ad8', c: [60, 42], desc: v => _t`느려진 적에게 주는 피해 +${v}%` },
  aura: { name: _t('응원'), icon: 'sun', color: '#d8a010', c: [70, 50], desc: v => _t`옆 친구가 ${v}% 더 빨라져요` },
  boss: { name: _t('두목 사냥'), icon: 'crown', color: '#b8761a', c: [60, 42], desc: v => _t`대장과 두목에게 주는 피해 +${v}%` },
  chain: { name: _t('튀는 번개'), icon: 'bolt', color: '#7a4ad8', c: [300, 500], desc: v => _t`번개가 ${v}번 더 튀어요` },
  stun: { name: _t('비틀비틀'), icon: 'rock', color: '#9a6430', c: [70, 46], desc: v => _t`적이 멈출 확률 +${v}%` },
  push: { name: _t('멀리 밀기'), icon: 'moon', color: '#d84a98', c: [70, 48], desc: v => _t`${v}% 더 멀리 밀어내요` },
  life: { name: _t('오래 남기'), icon: 'wind', color: '#1f9a8a', c: [70, 46], desc: v => _t`회오리가 ${v}초 더 남아요` },
  trap: { name: _t('오래 가두기'), icon: 'drop', color: '#2a7ae0', c: [70, 46], desc: v => _t`${v}초 더 가둬요` },
  pop: { name: _t('펑 터지기'), icon: 'meteor', color: '#4a5ae0', c: [60, 42], desc: v => _t`물방울이 터질 때 피해 +${v}%` },
};
// [무엇, 한 단계의 힘, 끝 단계]
export const HT = {
  kong: [['spd', 2, 15], ['atk', 2.5, 20], ['multi', 2.5, 12], ['crit', 1.2, 12], ['rng', 1, 10]],
  ria: [['atk', 3, 20], ['area', 2, 14], ['spd', 1.2, 12], ['rng', 1.5, 10], ['crit', 0.8, 12]],
  jumi: [['slow', 0.8, 14], ['chill', 3, 14], ['spd', 1.6, 15], ['atk', 2, 20], ['rng', 1.2, 12]],
  kaun: [['aura', 0.7, 14], ['atk', 2.5, 20], ['boss', 3, 14], ['crit', 1.2, 14], ['rng', 1.2, 12]],
  rua: [['chain', 1, 3], ['atk', 2.5, 20], ['spd', 1.6, 15], ['crit', 1, 14], ['rng', 1, 10]],
  geon: [['atk', 3, 20], ['stun', 1.2, 14], ['area', 1.4, 12], ['boss', 3, 14], ['spd', 1.2, 12]],
  mira: [['push', 4, 14], ['spd', 1.6, 15], ['atk', 2, 20], ['rng', 1.5, 12], ['crit', 1, 12]],
  soon: [['atk', 2.5, 20], ['life', 0.1, 14], ['area', 2, 14], ['spd', 1.4, 14], ['rng', 1.2, 10]],
  ruri: [['trap', 0.04, 14], ['pop', 5, 14], ['atk', 2.5, 20], ['spd', 1.5, 14], ['rng', 1.2, 10]],
};
export const skillPrice = (s, l) => SKILLS[s].c[0] + SKILLS[s].c[1] * l, skillVal = (up, l) => Math.round(up * l * 100) / 100;
export const cleanHt = d => Object.fromEntries(Object.entries(HT).map(([k, L]) => [k, L.map(([, , mx], i) => { const v = Math.floor(+d?.[k]?.[i]); return v > 0 ? Math.min(mx, v) : 0; })]));
// 내 캐릭터 훈련: 별가루로 조금씩 오래 키운다. up은 한 단계의 힘, max는 끝 단계, c는 값 [처음, 늘어나는 만큼]
export const TRAIN = [
  { id: 'atk', name: _t('힘'), icon: 'sword', up: 1.2, max: 40, c: [60, 40], desc: v => _t`내 공격력 +${v}%` },
  { id: 'spd', name: _t('빠르기'), icon: 'bolt', up: 0.7, max: 30, c: [60, 40], desc: v => _t`내 공격 속도 +${v}%` },
  { id: 'rng', name: _t('눈썰미'), icon: 'eye', up: 0.7, max: 20, c: [60, 50], desc: v => _t`내 사거리 +${v}%` },
  { id: 'crit', name: _t('크리티컬'), icon: 'target', up: 0.4, max: 25, c: [60, 50], desc: v => _t`${v}% 확률로 2.5배 피해` },
  { id: 'ult', name: _t('기운'), icon: 'meteor', up: 0.7, max: 30, c: [60, 40], desc: v => _t`필살기가 ${v}% 빨리 차요` },
  { id: 'gold', name: _t('주머니'), icon: 'coin', up: 4, max: 20, c: [60, 50], desc: v => _t`시작 금화 +${v}` },
];
export const trainPrice = (i, l) => TRAIN[i].c[0] + TRAIN[i].c[1] * l, trainVal = (i, l) => Math.round(TRAIN[i].up * l * 10) / 10;
export const ME_GROW = [1, 4, 8, 13, 18], ME_BONUS = 1.3, ME_LV = 0.01, ME_LVMAX = 40; // 자라는 웨이브, 기본 세기, 레벨마다 늘어나는 공격력
// 길 위의 장치
export const TILES = {
  m: { name: _t('늪'), icon: 'drop', color: '#8a6a4a', desc: _t('적이 진흙에 빠져 45% 느려져요. 이 근처에 친구를 모으면 좋아요.') },
  b: { name: _t('달리는 바닥'), icon: 'bolt', color: '#ff9a3a', desc: _t('적이 85% 빨라져요. 바닥이 끝나는 곳을 지키세요.') },
  h: { name: _t('회복 샘물'), icon: 'leaf', color: '#4fd08a', desc: _t('지나가는 적이 체력을 되찾아요. 샘에 닿기 전에 쓰러뜨리세요.') },
  g: { name: _t('방패 문'), icon: 'lock', color: '#7ab8ff', desc: _t('지나간 적에게 보호막이 생겨요. 여러 번 때리면 깨져요.') },
  p: { name: _t('순간이동 거울'), icon: 'eye', color: '#c78aff', desc: _t('적이 거울로 들어가 다른 거울로 나와요. 두 거울 사이에는 적이 오지 않아요.') },
};
// 친구가 서는 칸의 장치
export const PADS = {
  H: { name: _t('높은 자리'), icon: 'up', color: '#ffe27a', desc: _t('여기 선 친구는 사거리가 20% 늘어요.') },
  P: { name: _t('힘의 칸'), icon: 'star', color: '#ff8ac0', desc: _t('여기 선 친구는 공격력이 30% 늘어요.') },
  S: { name: _t('진흙 칸'), icon: 'drop', color: '#9a7a5a', desc: _t('여기 선 친구는 공격이 25% 느려져요.') },
};
// 누구를 먼저 때릴지
export const AIMS = [[_t('앞선 적'), 'flag'], [_t('센 적'), 'crown'], [_t('약한 적'), 'heart'], [_t('가까운 적'), 'target']];
export const TIER_MULT = [1, 2.4, 5.8, 14.2, 35];
export const TIER_RANGE = 0.12;
export const MAX_TIER = 5;

// 서로 다른 별 4개 이상 둘을 합치면 나오는 콤비
export const DUOS = {
  'kong+ria': { name: _t('불꽃콩 콤비'), a: 'kong', b: 'ria', dmg: 330, rate: 2.0, range: 3.0, proj: 'duofire', speed: 9, splash: 0.9, desc: _t('터지는 불꽃콩을 연달아 쏴요.') },
  'ria+rua': { name: _t('번개불 콤비'), a: 'ria', b: 'rua', dmg: 360, rate: 1.05, range: 3.0, proj: 'duochain', chain: 6, splash: 0.6, desc: _t('번개가 튈 때마다 불꽃이 터져요.') },
  'kaun+rua': { name: _t('별빛 콤비'), a: 'kaun', b: 'rua', dmg: 340, rate: 1.0, range: 99, proj: 'star', stars: 3, aura: 0.35, desc: _t('맵 어디든 별을 떨어뜨리고 옆 동료를 강화해요.') },
  'jumi+kaun': { name: _t('얼음빛 콤비'), a: 'jumi', b: 'kaun', dmg: 620, rate: 0.6, range: 3.2, proj: 'line', desc: _t('길게 뻗는 빛으로 한 줄을 꿰뚫고 얼려요.') },
  'jumi+kong': { name: _t('서리콩 콤비'), a: 'jumi', b: 'kong', dmg: 185, rate: 3.0, range: 2.9, proj: 'frost', speed: 11, slow: 0.5, desc: _t('서리콩을 쏟아부어 큰 적의 체력을 깎아요.') },
  'geon+ria': { name: _t('용암 망치 콤비'), a: 'geon', b: 'ria', dmg: 430, rate: 0.95, range: 2.3, proj: 'duoquake', desc: _t('땅을 내려칠 때마다 용암이 솟아 둘레를 태워요.') },
  'mira+rua': { name: _t('꿈나비 콤비'), a: 'mira', b: 'rua', dmg: 300, rate: 1.05, range: 3.0, proj: 'duodream', chain: 6, desc: _t('반짝이는 번개가 튀며 적을 모두 뒤로 밀어내요.') },
  'geon+mira': { name: _t('달돌 콤비'), a: 'geon', b: 'mira', dmg: 420, rate: 0.9, range: 99, proj: 'star', stars: 3, stun: 0.5, desc: _t('맵 어디든 달돌을 떨어뜨리고 적을 잠깐 멈춰요.') },
  'ria+soon': { name: _t('불회오리 콤비'), a: 'ria', b: 'soon', dmg: 215, rate: 0.5, range: 3.0, proj: 'whirl', speed: 8, zone: 1.0, life: 3.2, desc: _t('불회오리가 길을 거슬러 올라가며 지나는 적을 모두 태워요.') },
  'jumi+soon': { name: _t('눈바람 콤비'), a: 'jumi', b: 'soon', dmg: 330, rate: 0.8, range: 2.6, proj: 'nova', slow: 0.5, push: 0.3, desc: _t('찬 바람을 휘몰아쳐 둘레의 적을 얼리고 뒤로 밀어내요.') },
  'rua+ruri': { name: _t('감전 물방울 콤비'), a: 'rua', b: 'ruri', dmg: 330, rate: 1.0, range: 3.0, proj: 'duozap', chain: 7, desc: _t('젖은 적들 사이로 번개가 튀고, 맞은 적이 자주 굳어요.') },
  'kaun+ruri': { name: _t('무지개 콤비'), a: 'kaun', b: 'ruri', dmg: 600, rate: 0.6, range: 3.2, proj: 'line', desc: _t('무지개가 한 줄로 뻗어 지나는 적을 모두 꿰뚫고 멈춰 세워요.') },
};
export const duoKey = (a, b) => [a, b].sort().join('+');

export const ENEMIES = {
  jelly:   { name: _t('말랑이'), hp: 1, spd: 0.85, size: 0.62, gold: 1, desc: _t('가장 흔한 적이에요.') },
  runner:  { name: _t('쌩쌩이'), hp: 0.62, spd: 1.55, size: 0.55, gold: 0.9, desc: _t('아주 빨라요. 주미가 잘 막아요.') },
  swarm:   { name: _t('꼬물떼'), hp: 0.36, spd: 1.0, size: 0.4, gold: 0.45, desc: _t('떼로 몰려와요. 리아와 루아가 좋아요.') },
  rock:    { name: _t('돌돌이'), hp: 1.45, spd: 0.66, size: 0.72, gold: 1.4, armor: 0.1, desc: _t('약한 공격을 튕겨 내요. 한 방이 센 동료가 필요해요.') },
  ghost:   { name: _t('흐물령'), hp: 0.95, spd: 0.85, size: 0.64, gold: 1.3, shield: 4, desc: _t('보호막이 처음 몇 대를 막아요. 여러 번 때리는 콩과 루아가 좋아요.') },
  bat:     { name: _t('날쌩이'), hp: 0.72, spd: 0.7, size: 0.56, gold: 1.2, fly: true, desc: _t('길을 무시하고 곧장 날아가요. 가운데를 지키세요.') },
  shaman:  { name: _t('포자할멈'), hp: 1.5, spd: 0.7, size: 0.7, gold: 1.8, heal: 0.035, desc: _t('주변 적을 치료해요. 먼저 잡는 게 좋아요.') },
  splitter:{ name: _t('갈라몽'), hp: 1.2, spd: 0.75, size: 0.72, gold: 1.0, split: 2, desc: _t('쓰러지면 작은 둘로 갈라져요.') },
  mole:    { name: _t('두더쥐돌'), hp: 1.05, spd: 0.8, size: 0.66, gold: 1.5, dig: true, desc: _t('가끔 땅속으로 숨어요. 숨은 동안에는 때릴 수 없어요.') },
  drummer: { name: _t('둥둥이'), hp: 1.3, spd: 0.72, size: 0.7, gold: 1.8, drum: true, desc: _t('북을 쳐서 주변 적을 35% 빠르게 해요. 먼저 잡는 게 좋아요.') },
  mirror:  { name: _t('거울 그림자'), hp: 1.5, spd: 0.8, size: 0.75, gold: 0, desc: _t('거울 마녀가 만든 가짜예요.') },
  spirit:  { name: _t('시험의 정령'), hp: 1, spd: 0.62, size: 1.0, gold: 0, desc: _t('직접 불러내는 정령이에요. 이기면 별조각을 줘요.') },
  boss1: { name: _t('왕말랑'), boss: true, hp: 1, spd: 0.5, size: 1.35, gold: 12, power: 'summon', desc: _t('작은 말랑이를 낳아요.') },
  boss2: { name: _t('모래집게'), boss: true, hp: 1, spd: 0.48, size: 1.35, gold: 12, power: 'dash', desc: _t('갑자기 앞으로 돌진해요.') },
  boss3: { name: _t('눈덩이 장군'), boss: true, hp: 1, spd: 0.46, size: 1.4, gold: 12, power: 'freeze', desc: _t('우리 동료 둘을 얼려 버려요.') },
  boss4: { name: _t('용암등딱지'), boss: true, hp: 1, spd: 0.44, size: 1.4, gold: 12, power: 'guard', desc: _t('껍데기에 숨으면 피해를 거의 안 받아요.') },
  boss5: { name: _t('달밤 부엉이'), boss: true, hp: 1, spd: 0.48, size: 1.35, gold: 12, power: 'haunt', desc: _t('흐물령을 부르고 체력을 채워요.') },
  boss6: { name: _t('별먹는 임금'), boss: true, hp: 1.1, spd: 0.46, size: 1.5, gold: 12, power: 'king', desc: _t('모든 두목의 힘을 돌아가며 써요.') },
  boss7: { name: _t('먹물 여왕'), boss: true, hp: 1, spd: 0.46, size: 1.4, gold: 12, power: 'ink', desc: _t('먹물을 뿌려 우리 동료 셋의 눈을 가려요. 카운 옆에 있으면 괜찮아요.') },
  boss8: { name: _t('자수정 용'), boss: true, hp: 1, spd: 0.45, size: 1.45, gold: 12, power: 'crystal', desc: _t('수정 보호막을 둘러요. 여러 번 때려서 깨야 해요.') },
  boss9: { name: _t('두꺼비 대왕'), boss: true, hp: 1, spd: 0.44, size: 1.4, gold: 12, power: 'mud', desc: _t('진흙을 뱉어 우리 동료 셋의 공격을 반으로 느리게 해요.') },
  boss10: { name: _t('태엽 대장'), boss: true, hp: 1, spd: 0.44, size: 1.35, gold: 12, power: 'rush', desc: _t('태엽을 감아 모든 적을 3초 동안 빠르게 해요.') },
  boss11: { name: _t('거울 마녀'), boss: true, hp: 0.95, spd: 0.45, size: 1.35, gold: 12, power: 'blink', desc: _t('거울로 훌쩍 앞으로 뛰어가고, 가짜 그림자를 남겨요.') },
  boss12: { name: _t('달그림자 임금'), boss: true, hp: 1.1, spd: 0.42, size: 1.5, gold: 12, power: 'moon', desc: _t('달빛을 가려 모두의 눈을 어둡게 하고, 새 두목들의 힘을 돌아가며 써요.') },
  boss13: { name: _t('쿠키 대왕'), boss: true, hp: 1, spd: 0.44, size: 1.35, gold: 12, power: 'feast', desc: _t('과자를 나눠 줘서 모든 적이 체력을 조금 되찾아요.') },
  boss14: { name: _t('티라노 대장'), boss: true, hp: 1, spd: 0.46, size: 1.45, gold: 12, power: 'roar', desc: _t('크게 울부짖어 우리 동료 넷을 잠깐 굳게 하고 앞으로 달려요.') },
  boss15: { name: _t('호박 마술사'), boss: true, hp: 1, spd: 0.44, size: 1.35, gold: 12, power: 'trick', desc: _t('모자에서 적 셋을 꺼내고 보호막을 둘러요.') },
  boss16: { name: _t('블랙홀 임금'), boss: true, hp: 1.1, spd: 0.42, size: 1.5, gold: 12, power: 'hole', desc: _t('모두의 눈을 어둡게 하고, 꿈 구슬을 훔친 두목들의 힘을 돌아가며 써요.') },
  boss17: { name: _t('곰인형 장군'), boss: true, hp: 1, spd: 0.45, size: 1.4, gold: 12, power: 'march', desc: _t('나팔을 불어 쌩쌩이 셋을 부르고, 모든 적을 2초 동안 빠르게 해요.') },
  boss18: { name: _t('책벌레 박사'), boss: true, hp: 1, spd: 0.44, size: 1.35, gold: 12, power: 'spell', desc: _t('어려운 주문을 외워 우리 동료 셋의 눈을 가리고, 둘의 공격을 느리게 해요.') },
  boss19: { name: _t('여왕벌'), boss: true, hp: 1, spd: 0.46, size: 1.35, gold: 12, power: 'buzz', desc: _t('날쌩이 셋을 부르고, 끈적한 꿀로 우리 동료 둘을 느리게 해요.') },
  boss20: { name: _t('먹구름 대왕'), boss: true, hp: 1.12, spd: 0.42, size: 1.5, gold: 12, power: 'storm', desc: _t('천둥으로 우리 동료 셋을 굳게 하고, 새 두목들의 힘을 돌아가며 써요.') },
  boss21: { name: _t('앵무 선장'), boss: true, hp: 1, spd: 0.46, size: 1.35, gold: 12, power: 'loot', desc: _t('금화를 조금 훔치고 앞으로 달려요.') },
  boss22: { name: _t('여우 도령'), boss: true, hp: 1, spd: 0.46, size: 1.3, gold: 12, power: 'illusion', desc: _t('가짜 그림자 셋을 만들고 잠깐 단단해져요.') },
  boss23: { name: _t('고릴라 왕'), boss: true, hp: 1.05, spd: 0.42, size: 1.45, gold: 12, power: 'pound', desc: _t('땅을 쿵 쳐서 우리 동료 다섯을 잠깐 굳게 하고 돌돌이 둘을 불러요.') },
  boss24: { name: _t('펭귄 황제'), boss: true, hp: 1, spd: 0.44, size: 1.4, gold: 12, power: 'blizzard', desc: _t('눈보라로 우리 동료 셋을 얼리고 모든 적에게 보호막을 둘러 줘요.') },
  boss25: { name: _t('디제이 로봇'), boss: true, hp: 1, spd: 0.45, size: 1.35, gold: 12, power: 'beat', desc: _t('신나는 음악으로 모든 적을 빠르게 하고 체력도 조금 채워 줘요.') },
  boss26: { name: _t('불고추 주방장'), boss: true, hp: 1, spd: 0.46, size: 1.35, gold: 12, power: 'spice', desc: _t('매운 연기로 우리 동료 넷의 눈을 가리고 쌩쌩이 둘을 불러요.') },
  boss27: { name: _t('버섯 대왕'), boss: true, hp: 1.05, spd: 0.42, size: 1.4, gold: 12, power: 'spore', desc: _t('포자를 뿌려 우리 동료 넷을 느리게 하고 꼬물떼 넷을 불러요.') },
  boss28: { name: _t('고양이 파라오'), boss: true, hp: 1, spd: 0.45, size: 1.35, gold: 12, power: 'curse', desc: _t('모래 저주로 우리 동료 셋을 느리게, 둘을 굳게 하고 체력을 조금 채워요.') },
  boss29: { name: _t('시간 토끼'), boss: true, hp: 1, spd: 0.46, size: 1.35, gold: 12, power: 'rewind', desc: _t('시간을 되돌려 모든 적이 체력을 되찾고, 자기는 앞으로 훌쩍 뛰어요.') },
  boss30: { name: _t('꺼진 별 임금'), boss: true, hp: 1.15, spd: 0.42, size: 1.55, gold: 12, power: 'fade', desc: _t('온 세상을 어둡게 하고, 불씨를 훔친 두목들의 힘을 돌아가며 써요.') },
};
// 한 적을 짝이 되는 두 친구가 이어서 때리면 터지는 속성 연계. 콤비가 되는 짝과 같다
export const REACTS = {
  'kong+ria': { name: _t('산불'), color: '#ff8a3a', desc: _t('적에게 불이 옮겨붙어 3초 동안 타요.') },
  'ria+rua': { name: _t('폭죽'), color: '#ff7ad0', desc: _t('펑 터지며 주변 적까지 다쳐요.') },
  'kaun+rua': { name: _t('번쩍'), color: '#ffe04a', desc: _t('큰 피해를 한 번 더 줘요.') },
  'jumi+kaun': { name: _t('무지개'), color: '#8fe0ff', desc: _t('3초 동안 받는 피해가 20% 늘어요.') },
  'jumi+kong': { name: _t('서리 가시'), color: '#a8f0b0', desc: _t('잠깐 꼼짝 못 하게 묶어요.') },
  'geon+ria': { name: _t('용암 솟구침'), color: '#ff6a2a', desc: _t('땅에서 용암이 솟아 둘레의 적이 다쳐요.') },
  'geon+jumi': { name: _t('얼음 깨기'), color: '#bfe8ff', desc: _t('얼어붙은 적이 와장창 큰 피해를 받아요.') },
  'mira+rua': { name: _t('꿈결'), color: '#ffa8e8', desc: _t('3초 동안 받는 피해가 20% 늘어요.') },
  'kaun+mira': { name: _t('달무리'), color: '#fff0a8', desc: _t('훌쩍 뒤로 밀려나요.') },
  'ria+soon': { name: _t('불바람'), color: '#ffa04a', desc: _t('불이 바람을 타고 둘레의 적에게 옮겨붙어요.') },
  'jumi+soon': { name: _t('칼바람 눈'), color: '#c8fff4', desc: _t('눈송이가 휘날려 큰 피해를 받고 느려져요.') },
  'geon+soon': { name: _t('모래바람'), color: '#e8d08a', desc: _t('3초 동안 받는 피해가 20% 늘어요.') },
  'rua+ruri': { name: _t('감전'), color: '#8ad0ff', desc: _t('젖은 적에게 번개가 흘러 큰 피해를 줘요.') },
  'ria+ruri': { name: _t('뜨거운 김'), color: '#ffe0d0', desc: _t('3초 동안 받는 피해가 20% 늘어요.') },
  'geon+ruri': { name: _t('진흙탕'), color: '#c89a6a', desc: _t('질퍽한 땅에 빠져 2초 동안 아주 느려져요.') },
  'kong+ruri': { name: _t('쑥쑥 덩굴'), color: '#9cf07a', desc: _t('물 먹은 덩굴이 자라 잠깐 묶어요.') },
};
// 장의 두목을 이기면 얻는 유물. 세 개까지 지닌다. v는 1, 2, 3단계 값
export const RELICS = [
  { name: _t('말랑 왕관'), v: [30, 45, 60], desc: v => _t`시작 금화가 ${v} 늘어요.` },
  { name: _t('모래시계'), v: [10, 15, 20], desc: v => _t`별비가 ${v}% 빨리 차요.` },
  { name: _t('여왕의 진주'), v: [1, 2, 3], desc: v => _t`별조각을 ${v}개 더 갖고 시작해요.` },
  { name: _t('눈꽃 브로치'), v: [8, 12, 16], desc: v => _t`느려진 적이 피해를 ${v}% 더 받아요.` },
  { name: _t('용암 심장'), v: [10, 15, 20], desc: v => _t`두목과 대장에게 주는 피해가 ${v}% 늘어요.` },
  { name: _t('부엉이 안경'), v: [4, 6, 8], desc: v => _t`모두의 사거리가 ${v}% 늘어요.` },
  { name: _t('자수정 비늘'), v: [4, 6, 8], desc: v => _t`${v}% 확률로 2.5배 피해를 줘요.` },
  { name: _t('별의 왕관'), v: [6, 9, 12], desc: v => _t`모두의 공격력이 ${v}% 늘어요.` },
  { name: _t('연잎 우산'), v: [25, 35, 45], desc: v => _t`두목의 방해가 ${v}% 짧아져요.` },
  { name: _t('태엽 심장'), v: [4, 6, 8], desc: v => _t`모두의 공격 속도가 ${v}% 빨라져요.` },
  { name: _t('거울 조각'), v: [6, 9, 12], desc: v => _t`소환한 친구에게 ${v}% 확률로 별이 하나 더 붙어요.` },
  { name: _t('초승달 목걸이'), v: [20, 30, 40], desc: v => _t`내 캐릭터의 공격력이 ${v}% 늘어요.` },
  { name: _t('별사탕 단지'), v: [4, 6, 8], desc: v => _t`소환 값이 ${v}% 싸져요.` },
  { name: _t('공룡 알'), v: [8, 12, 16], desc: v => _t`적이 주는 금화가 ${v}% 늘어요.` },
  { name: _t('풍선 다발'), v: [2, 3, 4], desc: v => _t`목숨이 ${v} 늘어요.` },
  { name: _t('은하수 나침반'), v: [8, 12, 16], desc: v => _t`필살기가 ${v}% 빨리 차요.` },
  { name: _t('곰돌이 단추'), v: [5, 8, 11], desc: v => _t`합칠 때 ${v}% 확률로 별이 하나 더 붙어요.` },
  { name: _t('마법 책갈피'), v: [15, 25, 35], desc: v => _t`정령을 ${v}% 빨리 다시 불러요.` },
  { name: _t('꿀단지'), v: [12, 18, 24], desc: v => _t`웨이브마다 금화를 ${v} 더 받아요.` },
  { name: _t('무지개 왕관'), v: [4, 6, 9], desc: v => _t`모두의 공격력과 공격 속도가 ${v}% 늘어요.` },
  { name: _t('해적 금고'), v: [20, 30, 40], desc: v => _t`두목과 대장을 잡으면 금화를 ${v} 더 받아요.` },
  { name: _t('벚꽃 부채'), v: [20, 30, 40], desc: v => _t`하늘을 나는 적에게 주는 피해가 ${v}% 늘어요.` },
  { name: _t('바나나 목걸이'), v: [8, 12, 16], desc: v => _t`탑의 공격력이 ${v}% 늘어요.` },
  { name: _t('눈송이 왕관'), v: [15, 22, 30], desc: v => _t`별비의 피해가 ${v}% 늘어요.` },
  { name: _t('춤추는 헤드폰'), v: [8, 12, 16], desc: v => _t`콤비 친구의 공격력이 ${v}% 늘어요.` },
  { name: _t('요리사 모자'), v: [8, 12, 16], desc: v => _t`체력이 절반 아래인 적에게 주는 피해가 ${v}% 늘어요.` },
  { name: _t('버섯 등불'), v: [25, 40, 55], desc: v => _t`속성 연계로 주는 피해가 ${v}% 늘어요.` },
  { name: _t('황금 딱정벌레'), v: [10, 15, 20], desc: v => _t`크리티컬 피해가 ${v}% 늘어요.` },
  { name: _t('토끼 회중시계'), v: [2, 3, 4], desc: v => _t`적이 ${v}% 느리게 걸어요.` },
  { name: _t('첫 별의 빛'), v: [5, 7, 10], desc: v => _t`모두의 공격력과 두목에게 주는 피해가 ${v}% 늘어요.` },
];
export const RELIC_MAX = 3;
// 오늘의 임무 후보
export const MISSIONS = {
  merge: { name: _t('친구 합치기'), n: 30, icon: 'merge' }, kill: { name: _t('적 물리치기'), n: 300, icon: 'sword' }, boss: { name: _t('두목 이기기'), n: 1, icon: 'crown' }, react: { name: _t('속성 연계 터뜨리기'), n: 40, icon: 'bolt' },
  lucky: { name: _t('별 소환하기'), n: 5, icon: 'shard' }, clear: { name: _t('에피소드 깨기'), n: 2, icon: 'flag' }, meteor: { name: _t('별비 쓰기'), n: 3, icon: 'meteor' }, trial: { name: _t('정령 이기기'), n: 2, icon: 'spirit' }, awake: { name: _t('별 4개 만들기'), n: 3, icon: 'star' },
};
export const MISSION_DUST = 100, MISSION_ALL = 200;

export const ENDLESS = { name: _t('끝없는 밤'), theme: 'void', world: 6, boss: 'boss6', chief: 'boss6', waves: 0, mod: null, hp: 1.1, endless: true,
  types: ['jelly', 'runner', 'swarm', 'rock', 'ghost', 'bat', 'splitter', 'shaman'],
  paths: [[[3, -1], [3, 1], [6, 1], [6, 8], [0, 8], [0, 3], [4, 3], [4, 6], [2, 6]]], blocked: [[0, 0], [2, 9]] };

// 보스 러시: 끝없는 밤의 다른 놀이. 웨이브마다 두목만 온다
export const BOSSRUSH = { ...ENDLESS, name: _t('보스 러시'), rush: true, hp: 1.1, gr: 1.38, boss: 'boss14', chief: 'boss14' };
// 날씨: 매시간 바뀐다. el은 그 속성의 공격, foe는 적의 빠르기, rng는 우리 사거리, gold는 적이 주는 금화
export const WEATHER = [
  { id: 'sun', name: _t('맑음'), color: '#ffb52a', el: { kaun: 1.15 }, desc: _t('빛 공격이 15% 세져요.') },
  { id: 'rain', name: _t('비'), color: '#4a90e0', el: { ria: 0.7, ruri: 1.25, rua: 1.15 }, desc: _t('불 공격이 30% 약해져요. 물 공격은 25%, 번개 공격은 15% 세져요.') },
  { id: 'snow', name: _t('함박눈'), color: '#7ac4f0', foe: 0.85, el: { jumi: 1.15 }, desc: _t('적이 15% 느려져요. 얼음 공격이 15% 세져요.') },
  { id: 'night', name: _t('밤'), color: '#5a4ad0', foe: 1.15, el: { mira: 1.25 }, desc: _t('적이 15% 빨라져요. 달 공격이 25% 세져요.') },
  { id: 'wind', name: _t('센바람'), color: '#2fb8a0', rng: 0.9, el: { soon: 1.25 }, desc: _t('모두의 사거리가 10% 짧아져요. 바람 공격이 25% 세져요.') },
  { id: 'heat', name: _t('무더위'), color: '#f0602a', el: { ria: 1.2, geon: 1.1, jumi: 0.75 }, desc: _t('불 공격이 20%, 땅 공격이 10% 세져요. 얼음 공격은 25% 약해져요.') },
  { id: 'bow', name: _t('무지개'), color: '#e060c0', gold: 1.2, el: { kong: 1.1 }, desc: _t('적이 금화를 20% 더 줘요. 숲 공격이 10% 세져요.') },
];
// 일곱 시간마다 일곱 날씨가 한 번씩, 섞인 순서로 온다. 누구에게나 같은 시각에 같은 날씨다
const bag = b => { let s = Math.imul(b + 11, 2654435761) >>> 0; const L = WEATHER.map((_, i) => i); for (let i = L.length - 1; i > 0; i--) { s = (Math.imul(s, 1103515245) + 12345) >>> 0; const j = (s >>> 8) % (i + 1); [L[i], L[j]] = [L[j], L[i]]; } return L; };
export function weatherAt(ms) { const h = Math.floor(ms / 36e5), n = WEATHER.length, b = Math.floor(h / n), L = bag(b); if (L[0] === bag(b - 1)[n - 1]) [L[0], L[1]] = [L[1], L[0]]; return L[h % n]; }

export const RULES = {
  waves: 20, lives: 20, startGold: 110, cap: 10, campCap: 7, coopCap: 7, hardCap: 2, hardLuck: 0.12, coopHp: 1.7, gift: 30, offerMax: 20, sendCd: 6, campCard: 2, pairLuck: 0.2,
  summonBase: 20, summonStep: 2.5, sellRate: 0.5,
  interest: 0.08, interestCap: 25,
  waveMax: 26, waveGap: 2.2,
  baseHp: 34, growth: 1.30, late: 1.0,
  weak: 1.5, resist: 0.7,
  trainBase: 25, trainStep: 10, trainGain: 0.25,
  trialCd: 50, trialHp: 13, towerDmg: 0.08, rushHp: 14, rushMini: 8,
  skillKills: 28,
  cardWaves: [2, 5, 8, 11, 14, 17],
  metaGain: 0.05, metaSoft: 30, metaGain2: 0.02, metaMax: 80, // 30레벨부터는 별빛 레벨: 조금씩 오래 자란다
};
export const DIFFS = {
  easy: { name: _t('쉬움'), hp: 1, reward: 1 }, // 친구 레벨만 올려도 별 하나둘로 깬다
  normal: { name: _t('보통'), hp: 1.8, reward: 1.8, spd: 1.03 }, // 자리를 잘 고르고 기본 장비와 탑이 있어야 한다. 몇 배로 센지는 편마다 다르다(episodes.js의 nm)
  hard: { name: _t('어려움'), hp: 4, reward: 3, spd: 1.06, power: 5 }, // 고급 장비와 고급 탑까지 있어야 한다(hm)
};
export const metaCost = l => 40 + 25 * l, metaUp = l => 1 + RULES.metaGain * Math.min(l, RULES.metaSoft) + RULES.metaGain2 * Math.max(0, l - RULES.metaSoft);

// 웨이브 사이에 셋 중 하나를 고르는 카드
export const CARDS = [
  ...ALL_KEYS.map(k => ({ id: 'dmg_' + k, name: HEROES[k].name + _t(' 특훈'), rar: 0, hero: k, max: 3, desc: HEROES[k].name + _t('의 공격력이 35% 늘어요.') })),
  { id: 'dmg_me', name: _t('주인공 특훈'), rar: 0, hero: 'me', max: 3, desc: _t('내 캐릭터의 공격력이 50% 늘어요.') },
  { id: 'haste', name: _t('빠른 손'), rar: 0, max: 3, icon: 'bolt', desc: _t('모든 동료의 공격 속도가 12% 빨라져요.') },
  { id: 'range', name: _t('밝은 눈'), rar: 0, max: 2, icon: 'eye', desc: _t('모든 동료의 사거리가 12% 늘어요.') },
  { id: 'cheap', name: _t('소환 할인'), rar: 0, max: 2, icon: 'coin', desc: _t('소환 값이 15% 싸져요.') },
  { id: 'bank', name: _t('돼지 저금통'), rar: 0, max: 2, icon: 'coin', desc: _t('웨이브 이자가 두 배가 되고, 한도도 25 늘어요.') },
  { id: 'gate', name: _t('튼튼한 등대'), rar: 0, max: 2, icon: 'heart', desc: _t('목숨이 6 늘어요.') },
  { id: 'shard', name: _t('별조각 주머니'), rar: 0, max: 3, icon: 'shard', desc: _t('별조각 3개를 바로 받아요.') },
  { id: 'study', name: _t('약점 연구'), rar: 1, max: 2, icon: 'target', desc: _t('약점 공격의 피해가 1.5배에서 1.8배로 늘어요.') },
  { id: 'crit', name: _t('크리티컬 연습'), rar: 1, max: 2, icon: 'target', desc: _t('12% 확률로 2.5배 피해를 줘요.') },
  { id: 'hunter', name: _t('두목 사냥꾼'), rar: 1, max: 2, icon: 'crown', desc: _t('두목과 정령에게 주는 피해가 40% 늘어요.') },
  { id: 'cold', name: _t('꽁꽁 약점'), rar: 1, max: 2, icon: 'snow', desc: _t('느려진 적이 피해를 20% 더 받아요.') },
  { id: 'ember', name: _t('번지는 불씨'), rar: 1, max: 1, icon: 'fire', desc: _t('리아에게 쓰러진 적이 터지며 주변에 피해를 줘요.') },
  { id: 'chain', name: _t('멀리 튀는 번개'), rar: 1, max: 2, icon: 'bolt', desc: _t('번개가 2번 더 튀어요.') },
  { id: 'camp', name: _t('넓은 막사'), rar: 1, max: 2, icon: 'flag', desc: _t('동료를 2명 더 둘 수 있어요.') },
  { id: 'twin', name: _t('쌍둥이 소환'), rar: 2, max: 1, icon: 'twin', desc: _t('소환할 때 18% 확률로 한 명이 더 와요.') },
  { id: 'fuse', name: _t('합체의 달인'), rar: 2, max: 1, icon: 'merge', desc: _t('합칠 때 15% 확률로 별이 하나 더 붙어요.') },
  { id: 'meteor', name: _t('쏟아지는 별비'), rar: 2, max: 1, icon: 'star', desc: _t('별비가 두 배로 강해지고 더 빨리 차요.') },
];
export const RARITY = [_t('일반'), _t('희귀'), _t('전설')];

// 겨루기: 둘 다 키우기와 유물 없이 똑같이 시작한다. 웨이브는 정해진 때에 저절로 온다
export const VERSUS = { hp: 0.9, gr: 1.34, every: 20, ready: 15, mod: null };
export const SENDS = [
  { name: _t('꼬마 떼'), t: 'swarm', n: 8, gap: 0.25, cost: 25 }, { name: _t('달리기 부대'), t: 'runner', n: 5, gap: 0.4, cost: 40 }, { name: _t('돌덩이 둘'), t: 'rock', n: 2, gap: 1, cost: 55 }, { name: _t('대장'), t: 'jelly', n: 1, gap: 1, elite: true, cost: 80 },
];
export const EMOTES = [['kong', _t('좋아!')], ['ria', _t('힘내!')], ['jumi', _t('도와줘!')], ['kaun', _t('고마워!')], ['rua', _t('야호!')], ['kong', _t('미안!')]];

// ── 오늘의 도전: 날마다 편 하나가 특별 규칙을 달고 온다 ──
export const DAILY = { hp: 1.2, dust: 250, bonus: 50, mods: ['wind', 'fog', 'camp', 'swarm', 'sky', 'shield', 'elite', 'stars', 'meteor', 'save', 'rush', 'heal', 'gust'] };
// ── 업적: 단계마다 별가루를 준다 ──
export const FEATS = {
  merge: { name: _t('합치기 박사'), icon: 'merge', unit: _t('친구 합치기'), n: [100, 500, 1500, 4000] },
  kill: { name: _t('등대 수호자'), icon: 'sword', unit: _t('적 물리치기'), n: [1000, 5000, 15000, 40000] },
  boss: { name: _t('두목 사냥꾼'), icon: 'crown', unit: _t('두목 이기기'), n: [5, 20, 60, 150] },
  react: { name: _t('단짝 친구'), icon: 'bolt', unit: _t('속성 연계 터뜨리기'), n: [100, 600, 2000, 6000] },
  fuse: { name: _t('콤비 대장'), icon: 'twin', unit: _t('콤비 만들기'), n: [1, 10, 40, 100] },
  star: { name: _t('별 수집가'), icon: 'star', unit: _t('별 모으기'), n: [30, 90, 180, 300] },
  daily: { name: _t('부지런한 콩'), icon: 'flag', unit: _t('오늘의 도전 깨기'), n: [1, 7, 30, 100] },
  night: { name: _t('밤을 지새우다'), icon: 'meteor', unit: _t('끝없는 밤 최고 웨이브'), n: [15, 25, 35, 50] },
};
export const FEAT_DUST = [100, 250, 500, 1000];

// 칭호: [이름, 무엇으로 여는지, 얼마나]. lv는 내 캐릭터 레벨, 나머지는 업적과 같은 셈
export const TITLES = [[_t('새내기 지킴이'), 'lv', 1], [_t('씩씩한 지킴이'), 'lv', 5], [_t('별빛 지킴이'), 'lv', 12], [_t('등대의 영웅'), 'lv', 20], [_t('별나라 대장'), 'lv', 30], [_t('전설의 영웅'), 'lv', 45], [_t('별 줍는 아이'), 'star', 60], [_t('별 박사'), 'star', 180], [_t('은하수 주인'), 'star', 330], [_t('합치기 달인'), 'merge', 1000], [_t('단짝 부자'), 'fuse', 25], [_t('두목 잡는 콩'), 'boss', 40], [_t('등대 수호신'), 'kill', 20000], [_t('날마다 도전왕'), 'daily', 14], [_t('밤을 건너는 별'), 'night', 25], [_t('끝없는 용사'), 'night', 45]];
