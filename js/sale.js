// 잠깐 여는 할인. event.json에 { from, to, price }만 적어 올리면 그 시간에만 값이 바뀐다. 게임을 새로 받지 않아도 된다
const S = { from: 0, to: 0, price: 0 }; let t0 = Date.now(), p0 = performance.now();
const now = () => t0 + performance.now() - p0;
export async function check() {
  try {
    const r = await fetch('event.json?t=' + Date.now(), { cache: 'no-store' }); if (!r.ok) return; const j = await r.json(), a = Date.parse(r.headers.get('date')), d = Date.now();
    t0 = a && Math.abs(a - d) > 15 * 6e4 ? a : d; p0 = performance.now(); // 폰 시계가 많이 틀렸으면 서버 시각을 따른다
    S.from = Date.parse(j.from) || 0; S.to = Date.parse(j.to) || 0; S.price = Math.max(0, Math.floor(+j.price) || 0);
  } catch { /* 인터넷이 없으면 할인도 없다 */ }
}
export const left = () => { const t = now(); return S.price && t >= S.from && t < S.to ? S.to - t : 0; }, price = () => S.price;
export const clock = () => { const s = Math.ceil(left() / 1000), h = Math.floor(s / 3600), two = n => String(n).padStart(2, '0'); return (h ? h + ':' : '') + two(Math.floor(s / 60) % 60) + ':' + two(s % 60); };
// 지금 값, 화면에 적을 값, 산 기록에 남길 값(할인으로 샀으면 낸 만큼을 음수로 적는다. save.js의 spent가 읽는다)
export const priceOf = c => (left() && c > S.price ? S.price : c), tag = c => (priceOf(c) < c ? `<s>${c.toLocaleString('en')}</s>${priceOf(c)}` : c.toLocaleString('en')), paid = c => (priceOf(c) < c ? -priceOf(c) : 1);
