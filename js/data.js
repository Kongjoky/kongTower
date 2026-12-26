// 콩타워: 게임에 쓰이는 수치와 글. 편마다 다른 길, 규칙, 이야기는 episodes.js에 있습니다.
import { _t } from './i18n.js';
export { CHAPTERS, EPISODES, MODS, epLabel } from './episodes.js';
export const COLS = 7, ROWS = 10;
export const HERO_KEYS = ['kong', 'ria', 'jumi', 'kaun', 'rua'];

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
};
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
  spirit:  { name: _t('시험의 정령'), hp: 1, spd: 0.62, size: 1.0, gold: 0, desc: _t('직접 불러내는 정령이에요. 이기면 별조각을 줘요.') },
  boss1: { name: _t('왕말랑'), boss: true, hp: 1, spd: 0.5, size: 1.35, gold: 12, power: 'summon', desc: _t('작은 말랑이를 낳아요.') },
  boss2: { name: _t('모래집게'), boss: true, hp: 1, spd: 0.48, size: 1.35, gold: 12, power: 'dash', desc: _t('갑자기 앞으로 돌진해요.') },
  boss3: { name: _t('눈덩이 장군'), boss: true, hp: 1, spd: 0.46, size: 1.4, gold: 12, power: 'freeze', desc: _t('우리 동료 둘을 얼려 버려요.') },
  boss4: { name: _t('용암등딱지'), boss: true, hp: 1, spd: 0.44, size: 1.4, gold: 12, power: 'guard', desc: _t('껍데기에 숨으면 피해를 거의 안 받아요.') },
  boss5: { name: _t('달밤 부엉이'), boss: true, hp: 1, spd: 0.48, size: 1.35, gold: 12, power: 'haunt', desc: _t('흐물령을 부르고 체력을 채워요.') },
  boss6: { name: _t('별먹는 임금'), boss: true, hp: 1.1, spd: 0.46, size: 1.5, gold: 12, power: 'king', desc: _t('모든 두목의 힘을 돌아가며 써요.') },
  boss7: { name: _t('먹물 여왕'), boss: true, hp: 1, spd: 0.46, size: 1.4, gold: 12, power: 'ink', desc: _t('먹물을 뿌려 우리 동료 셋의 눈을 가려요. 카운 옆에 있으면 괜찮아요.') },
  boss8: { name: _t('자수정 용'), boss: true, hp: 1, spd: 0.45, size: 1.45, gold: 12, power: 'crystal', desc: _t('수정 보호막을 둘러요. 여러 번 때려서 깨야 해요.') },
};
// 한 적을 짝이 되는 두 친구가 이어서 때리면 터지는 속성 연계. 콤비가 되는 짝과 같다
export const REACTS = {
  'kong+ria': { name: _t('산불'), color: '#ff8a3a', desc: _t('적에게 불이 옮겨붙어 3초 동안 타요.') },
  'ria+rua': { name: _t('폭죽'), color: '#ff7ad0', desc: _t('펑 터지며 주변 적까지 다쳐요.') },
  'kaun+rua': { name: _t('번쩍'), color: '#ffe04a', desc: _t('큰 피해를 한 번 더 줘요.') },
  'jumi+kaun': { name: _t('무지개'), color: '#8fe0ff', desc: _t('3초 동안 받는 피해가 20% 늘어요.') },
  'jumi+kong': { name: _t('서리 가시'), color: '#a8f0b0', desc: _t('잠깐 꼼짝 못 하게 묶어요.') },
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

export const RULES = {
  waves: 20, lives: 20, startGold: 110, cap: 10, campCap: 7, coopCap: 7, coopHp: 1.7, gift: 30, offerMax: 20, sendCd: 6, campCard: 2, pairLuck: 0.2,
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
  normal: { name: _t('보통'), hp: 1, reward: 1 },
  hard: { name: _t('어려움'), hp: 1.55, reward: 1.8 },
};
export const metaCost = l => 40 + 25 * l;

// 웨이브 사이에 셋 중 하나를 고르는 카드
export const CARDS = [
  ...HERO_KEYS.map(k => ({ id: 'dmg_' + k, name: HEROES[k].name + _t(' 특훈'), rar: 0, hero: k, max: 3, desc: HEROES[k].name + _t('의 공격력이 35% 늘어요.') })),
  { id: 'haste', name: _t('빠른 손'), rar: 0, max: 3, icon: 'bolt', desc: _t('모든 동료의 공격 속도가 12% 빨라져요.') },
  { id: 'range', name: _t('밝은 눈'), rar: 0, max: 2, icon: 'eye', desc: _t('모든 동료의 사거리가 12% 늘어요.') },
  { id: 'cheap', name: _t('소환 할인'), rar: 0, max: 2, icon: 'coin', desc: _t('소환 값이 15% 싸져요.') },
  { id: 'bank', name: _t('돼지 저금통'), rar: 0, max: 2, icon: 'coin', desc: _t('웨이브 이자가 두 배가 되고, 한도도 25 늘어요.') },
  { id: 'gate', name: _t('튼튼한 등대'), rar: 0, max: 2, icon: 'heart', desc: _t('목숨이 6 늘어요.') },
  { id: 'shard', name: _t('별조각 주머니'), rar: 0, max: 3, icon: 'shard', desc: _t('별조각 3개를 바로 받아요.') },
  { id: 'study', name: _t('약점 연구'), rar: 1, max: 2, icon: 'target', desc: _t('약점 공격의 피해가 1.5배에서 1.8배로 늘어요.') },
  { id: 'crit', name: _t('급소 찌르기'), rar: 1, max: 2, icon: 'target', desc: _t('12% 확률로 2.5배 피해를 줘요.') },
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
