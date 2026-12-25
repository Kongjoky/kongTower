// 콩타워: 게임에 쓰이는 수치와 글. 편마다 다른 길, 규칙, 이야기는 episodes.js에 있습니다.
export { CHAPTERS, EPISODES, MODS, epLabel } from './episodes.js';
export const COLS = 7, ROWS = 10;
export const HERO_KEYS = ['kong', 'ria', 'jumi', 'kaun', 'rua'];

export const HEROES = {
  kong: { name: '콩', el: '숲', role: '빠른 연사', color: '#5fc13e', dark: '#2f7d2b',
    dmg: 10, rate: 1.6, range: 2.35, proj: 'bean', speed: 9,
    desc: '새총으로 콩알을 빠르게 쏴요. 한 놈을 끝까지 몰아붙입니다.',
    specs: [
      { name: '콩알 폭풍', desc: '공격 속도가 70% 빨라져요.' },
      { name: '왕콩 사수', desc: '4발마다 왕콩을 쏴서 5배 피해를 주고 잠깐 기절시켜요.' }] },
  ria: { name: '리아', el: '불', role: '넓은 폭발', color: '#ff6b3d', dark: '#b8321c',
    dmg: 15, rate: 0.72, range: 2.25, proj: 'fire', speed: 6.5, splash: 0.85,
    desc: '불덩이를 던져 뭉친 적을 한꺼번에 태워요. 단단한 적에게도 잘 통합니다.',
    specs: [
      { name: '대폭발', desc: '폭발 범위가 60% 넓어지고 피해가 20% 늘어요.' },
      { name: '꺼지지 않는 불', desc: '맞은 적이 4초 동안 계속 타요. 불은 겹쳐서 쌓여요.' }] },
  jumi: { name: '주미', el: '얼음', role: '느리게 하기', color: '#4fb8f0', dark: '#1f6fb5',
    dmg: 11, rate: 0.95, range: 2.3, proj: 'ice', speed: 8, slow: 0.3,
    desc: '얼음 조각으로 적의 발을 묶어요. 빠른 적과 두목에게 꼭 필요합니다.',
    specs: [
      { name: '눈보라', desc: '사거리 안의 모든 적을 한꺼번에 얼려 느리게 해요.' },
      { name: '얼음창', desc: '느려진 적에게 2.4배 피해를 줘요.' }] },
  kaun: { name: '카운', el: '빛', role: '동료 강화', color: '#ffc93c', dark: '#c28412',
    dmg: 14, rate: 0.85, range: 2.2, proj: 'beam', aura: [0.12, 0.16, 0.2, 0.26, 0.32],
    desc: '빛으로 적을 쏘면서 바로 옆 여덟 칸 동료의 공격 속도를 올려 줘요.',
    specs: [
      { name: '수호자', desc: '옆 동료의 공격력도 25% 올리고, 두 웨이브마다 목숨 1을 되살려요.' },
      { name: '심판자', desc: '같은 적을 때릴수록 세져요. 두목에게 1.5배 피해를 줘요.' }] },
  rua: { name: '루아', el: '번개', role: '번개 연쇄', color: '#a678f5', dark: '#6237b8',
    dmg: 10, rate: 0.85, range: 2.4, proj: 'chain', chain: 3,
    desc: '귀여운 애벌레지만 더듬이 번개가 여러 적에게 튀어요. 별 4개가 되면 나비가 됩니다.',
    specs: [
      { name: '번개 나비', desc: '번개가 4번 더 튀고, 튈수록 약해지지 않아요.' },
      { name: '독 나비', desc: '맞은 적이 5초 동안 최대 체력의 일부를 독으로 잃어요.' }] },
};
export const TIER_MULT = [1, 2.4, 5.8, 14.2, 35];
export const TIER_RANGE = 0.12;
export const MAX_TIER = 5;

// 서로 다른 별 4개 이상 둘을 합치면 나오는 콤비
export const DUOS = {
  'kong+ria': { name: '불꽃콩 콤비', a: 'kong', b: 'ria', dmg: 330, rate: 2.0, range: 3.0, proj: 'duofire', speed: 9, splash: 0.9, desc: '터지는 불꽃콩을 연달아 쏴요.' },
  'ria+rua': { name: '번개불 콤비', a: 'ria', b: 'rua', dmg: 360, rate: 1.05, range: 3.0, proj: 'duochain', chain: 6, splash: 0.6, desc: '번개가 튈 때마다 불꽃이 터져요.' },
  'kaun+rua': { name: '별빛 콤비', a: 'kaun', b: 'rua', dmg: 340, rate: 1.0, range: 99, proj: 'star', stars: 3, aura: 0.35, desc: '맵 어디든 별을 떨어뜨리고 옆 동료를 강화해요.' },
  'jumi+kaun': { name: '얼음빛 콤비', a: 'jumi', b: 'kaun', dmg: 620, rate: 0.6, range: 3.2, proj: 'line', desc: '길게 뻗는 빛으로 한 줄을 꿰뚫고 얼려요.' },
  'jumi+kong': { name: '서리콩 콤비', a: 'jumi', b: 'kong', dmg: 185, rate: 3.0, range: 2.9, proj: 'frost', speed: 11, slow: 0.5, desc: '서리콩을 쏟아부어 큰 적의 체력을 깎아요.' },
};
export const duoKey = (a, b) => [a, b].sort().join('+');

export const ENEMIES = {
  jelly:   { name: '말랑이', hp: 1, spd: 0.85, size: 0.62, gold: 1, desc: '가장 흔한 적이에요.' },
  runner:  { name: '쌩쌩이', hp: 0.62, spd: 1.55, size: 0.55, gold: 0.9, desc: '아주 빨라요. 주미가 잘 막아요.' },
  swarm:   { name: '꼬물떼', hp: 0.36, spd: 1.0, size: 0.4, gold: 0.45, desc: '떼로 몰려와요. 리아와 루아가 좋아요.' },
  rock:    { name: '돌돌이', hp: 1.45, spd: 0.66, size: 0.72, gold: 1.4, armor: 0.1, desc: '약한 공격을 튕겨 내요. 한 방이 센 동료가 필요해요.' },
  ghost:   { name: '흐물령', hp: 0.95, spd: 0.85, size: 0.64, gold: 1.3, shield: 4, desc: '보호막이 처음 몇 대를 막아요. 여러 번 때리는 콩과 루아가 좋아요.' },
  bat:     { name: '날쌩이', hp: 0.72, spd: 0.7, size: 0.56, gold: 1.2, fly: true, desc: '길을 무시하고 곧장 날아가요. 가운데를 지키세요.' },
  shaman:  { name: '포자할멈', hp: 1.5, spd: 0.7, size: 0.7, gold: 1.8, heal: 0.035, desc: '주변 적을 치료해요. 먼저 잡는 게 좋아요.' },
  splitter:{ name: '갈라몽', hp: 1.2, spd: 0.75, size: 0.72, gold: 1.0, split: 2, desc: '쓰러지면 작은 둘로 갈라져요.' },
  spirit:  { name: '시험의 정령', hp: 1, spd: 0.62, size: 1.0, gold: 0, desc: '직접 불러내는 정령이에요. 이기면 별조각을 줘요.' },
  boss1: { name: '왕말랑', boss: true, hp: 1, spd: 0.5, size: 1.35, gold: 12, power: 'summon', desc: '작은 말랑이를 낳아요.' },
  boss2: { name: '모래집게', boss: true, hp: 1, spd: 0.48, size: 1.35, gold: 12, power: 'dash', desc: '갑자기 앞으로 돌진해요.' },
  boss3: { name: '눈덩이 장군', boss: true, hp: 1, spd: 0.46, size: 1.4, gold: 12, power: 'freeze', desc: '우리 동료 둘을 얼려 버려요.' },
  boss4: { name: '용암등딱지', boss: true, hp: 1, spd: 0.44, size: 1.4, gold: 12, power: 'guard', desc: '껍데기에 숨으면 피해를 거의 안 받아요.' },
  boss5: { name: '달밤 부엉이', boss: true, hp: 1, spd: 0.48, size: 1.35, gold: 12, power: 'haunt', desc: '흐물령을 부르고 체력을 채워요.' },
  boss6: { name: '별먹는 임금', boss: true, hp: 1.1, spd: 0.46, size: 1.5, gold: 12, power: 'king', desc: '모든 두목의 힘을 돌아가며 써요.' },
  boss7: { name: '먹물 여왕', boss: true, hp: 1, spd: 0.46, size: 1.4, gold: 12, power: 'ink', desc: '먹물을 뿌려 우리 동료 셋의 눈을 가려요. 카운 옆에 있으면 괜찮아요.' },
  boss8: { name: '자수정 용', boss: true, hp: 1, spd: 0.45, size: 1.45, gold: 12, power: 'crystal', desc: '수정 보호막을 둘러요. 여러 번 때려서 깨야 해요.' },
};
// 한 적을 짝이 되는 두 친구가 이어서 때리면 터지는 속성 연계. 콤비가 되는 짝과 같다
export const REACTS = {
  'kong+ria': { name: '산불', color: '#ff8a3a', desc: '적에게 불이 옮겨붙어 3초 동안 타요.' },
  'ria+rua': { name: '폭죽', color: '#ff7ad0', desc: '펑 터지며 주변 적까지 다쳐요.' },
  'kaun+rua': { name: '번쩍', color: '#ffe04a', desc: '큰 피해를 한 번 더 줘요.' },
  'jumi+kaun': { name: '무지개', color: '#8fe0ff', desc: '3초 동안 받는 피해가 20% 늘어요.' },
  'jumi+kong': { name: '서리 가시', color: '#a8f0b0', desc: '잠깐 꼼짝 못 하게 묶어요.' },
};
// 장의 두목을 이기면 얻는 유물. 세 개까지 지닌다. v는 1, 2, 3단계 값
export const RELICS = [
  { name: '말랑 왕관', v: [30, 45, 60], desc: v => `시작 금화가 ${v} 늘어요.` },
  { name: '모래시계', v: [10, 15, 20], desc: v => `별비가 ${v}% 빨리 차요.` },
  { name: '여왕의 진주', v: [1, 2, 3], desc: v => `별조각을 ${v}개 더 갖고 시작해요.` },
  { name: '눈꽃 브로치', v: [8, 12, 16], desc: v => `느려진 적이 피해를 ${v}% 더 받아요.` },
  { name: '용암 심장', v: [10, 15, 20], desc: v => `두목과 대장에게 주는 피해가 ${v}% 늘어요.` },
  { name: '부엉이 안경', v: [4, 6, 8], desc: v => `모두의 사거리가 ${v}% 늘어요.` },
  { name: '자수정 비늘', v: [4, 6, 8], desc: v => `${v}% 확률로 2.5배 피해를 줘요.` },
  { name: '별의 왕관', v: [6, 9, 12], desc: v => `모두의 공격력이 ${v}% 늘어요.` },
];
export const RELIC_MAX = 3;
// 오늘의 임무 후보
export const MISSIONS = {
  merge: { name: '친구 합치기', n: 30, icon: 'merge' }, kill: { name: '적 물리치기', n: 300, icon: 'sword' }, boss: { name: '두목 이기기', n: 1, icon: 'crown' }, react: { name: '속성 연계 터뜨리기', n: 40, icon: 'bolt' },
  lucky: { name: '별 소환하기', n: 5, icon: 'shard' }, clear: { name: '에피소드 깨기', n: 2, icon: 'flag' }, meteor: { name: '별비 쓰기', n: 3, icon: 'meteor' }, trial: { name: '정령 이기기', n: 2, icon: 'spirit' }, awake: { name: '별 4개 만들기', n: 3, icon: 'star' },
};
export const MISSION_DUST = 100, MISSION_ALL = 200;

export const ENDLESS = { name: '끝없는 밤', theme: 'void', world: 6, boss: 'boss6', chief: 'boss6', waves: 0, mod: null, hp: 1.1, endless: true,
  types: ['jelly', 'runner', 'swarm', 'rock', 'ghost', 'bat', 'splitter', 'shaman'],
  paths: [[[3, -1], [3, 1], [6, 1], [6, 8], [0, 8], [0, 3], [4, 3], [4, 6], [2, 6]]], blocked: [[0, 0], [2, 9]] };

export const RULES = {
  waves: 20, lives: 20, startGold: 110, cap: 10, campCap: 7, campCard: 2, pairLuck: 0.2,
  summonBase: 20, summonStep: 2.5, sellRate: 0.5,
  interest: 0.08, interestCap: 25,
  waveMax: 26, waveGap: 2.2,
  baseHp: 34, growth: 1.30, late: 1.0,
  weak: 1.5, resist: 0.7,
  trainBase: 25, trainStep: 10, trainGain: 0.25,
  trialCd: 50, trialHp: 13,
  skillKills: 28,
  cardWaves: [2, 5, 8, 11, 14, 17],
  metaGain: 0.05, metaMax: 30,
};
export const DIFFS = {
  normal: { name: '보통', hp: 1, reward: 1 },
  hard: { name: '어려움', hp: 1.55, reward: 1.8 },
};
export const metaCost = l => 40 + 25 * l;

// 웨이브 사이에 셋 중 하나를 고르는 카드
export const CARDS = [
  ...HERO_KEYS.map(k => ({ id: 'dmg_' + k, name: HEROES[k].name + ' 특훈', rar: 0, hero: k, max: 3, desc: HEROES[k].name + '의 공격력이 35% 늘어요.' })),
  { id: 'haste', name: '빠른 손', rar: 0, max: 3, icon: 'bolt', desc: '모든 동료의 공격 속도가 12% 빨라져요.' },
  { id: 'range', name: '밝은 눈', rar: 0, max: 2, icon: 'eye', desc: '모든 동료의 사거리가 12% 늘어요.' },
  { id: 'cheap', name: '소환 할인', rar: 0, max: 2, icon: 'coin', desc: '소환 값이 15% 싸져요.' },
  { id: 'bank', name: '돼지 저금통', rar: 0, max: 2, icon: 'coin', desc: '웨이브 이자가 두 배가 되고, 한도도 25 늘어요.' },
  { id: 'gate', name: '튼튼한 등대', rar: 0, max: 2, icon: 'heart', desc: '목숨이 6 늘어요.' },
  { id: 'shard', name: '별조각 주머니', rar: 0, max: 3, icon: 'shard', desc: '별조각 3개를 바로 받아요.' },
  { id: 'study', name: '약점 연구', rar: 1, max: 2, icon: 'target', desc: '약점 공격의 피해가 1.5배에서 1.8배로 늘어요.' },
  { id: 'crit', name: '급소 찌르기', rar: 1, max: 2, icon: 'target', desc: '12% 확률로 2.5배 피해를 줘요.' },
  { id: 'hunter', name: '두목 사냥꾼', rar: 1, max: 2, icon: 'crown', desc: '두목과 정령에게 주는 피해가 40% 늘어요.' },
  { id: 'cold', name: '꽁꽁 약점', rar: 1, max: 2, icon: 'snow', desc: '느려진 적이 피해를 20% 더 받아요.' },
  { id: 'ember', name: '번지는 불씨', rar: 1, max: 1, icon: 'fire', desc: '리아에게 쓰러진 적이 터지며 주변에 피해를 줘요.' },
  { id: 'chain', name: '멀리 튀는 번개', rar: 1, max: 2, icon: 'bolt', desc: '번개가 2번 더 튀어요.' },
  { id: 'camp', name: '넓은 막사', rar: 1, max: 2, icon: 'flag', desc: '동료를 2명 더 둘 수 있어요.' },
  { id: 'twin', name: '쌍둥이 소환', rar: 2, max: 1, icon: 'twin', desc: '소환할 때 18% 확률로 한 명이 더 와요.' },
  { id: 'fuse', name: '합체의 달인', rar: 2, max: 1, icon: 'merge', desc: '합칠 때 15% 확률로 별이 하나 더 붙어요.' },
  { id: 'meteor', name: '쏟아지는 별비', rar: 2, max: 1, icon: 'star', desc: '별비가 두 배로 강해지고 더 빨리 차요.' },
];
export const RARITY = ['일반', '희귀', '전설'];
