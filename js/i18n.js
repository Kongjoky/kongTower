// 말 바꾸기. 글은 모두 한국어로 적고, 영어로 볼 때는 en.js에서 같은 글을 찾아 바꿉니다.
// _t`웨이브 ${n}` 은 '웨이브 {0}' 을 찾습니다. HTML은 꺾쇠 밖의 글만 따로 찾습니다.
import EN from './en.js';
const KEY = 'kong-lang', HAN = /[ㄱ-ㅎㅏ-ㅣ가-힣]/;
// 기본은 영어. 예전부터 하던 한국어 폰만 한국어로 이어 가고, 정한 말은 적어 두어 다음에도 그대로 쓴다
const pickLang = () => { if (typeof document === 'undefined') return 'ko'; try { let v = localStorage.getItem(KEY); if (v !== 'ko' && v !== 'en') { v = localStorage.getItem('kaun-td-v1') && /^ko/i.test(navigator.language || '') ? 'ko' : 'en'; localStorage.setItem(KEY, v); } return v; } catch { return 'en'; } };
export const lang = globalThis.kongLang || pickLang();
export function setLang(l) { try { localStorage.setItem(KEY, l); } catch { /* 저장이 막힌 곳 */ } location.reload(); }
// 글을 토막으로 나눈다: f(열쇠) 가 바뀐 글을 돌려준다
export function parts(s, f) {
  if (!HAN.test(s)) return s; const word = t => { if (!HAN.test(t)) return t; const [, a, m, b] = /^([\s\u00a0]*)([\s\S]*?)([\s\u00a0]*)$/.exec(t), ids = []; const key = m.replace(/\u0001(\d+)\u0001/g, (_, n) => { ids.push(n); return `{${ids.length - 1}}`; }); const v = f(key); return a + v.replace(/\{(\d+)\}/g, (_, n) => (ids[n] == null ? '' : `\u0001${ids[n]}\u0001`)) + b; };
  return s.split(/(<[^>]*>)/).map((t, i) => (i % 2 ? t.replace(/((?:aria-label|placeholder|alt|title)=")([^"]*)(")/g, (_, a, m, b) => a + word(m) + b) : word(t))).join('');
}
export const missing = new Set(); const find = k => { const v = EN[k]; if (v == null) { missing.add(k); return k; } return v; }, memo = new WeakMap(), memo2 = new Map();
export function _t(s, ...v) {
  if (typeof s === 'string') { if (lang === 'ko') return s; let r = memo2.get(s); if (r == null) memo2.set(s, r = parts(s, find)); return r; }
  if (lang === 'ko') return s.reduce((a, t, i) => a + (i ? v[i - 1] : '') + t, ''); let r = memo.get(s); if (!r) { const t = parts(s.reduce((a, q, i) => a + (i ? `\u0001${i - 1}\u0001` : '') + q, ''), find).split(/\u0001(\d+)\u0001/); memo.set(s, r = t); } return r.map((t, i) => (i % 2 ? v[t] : t)).join('');
}
export function page(root) { // 처음부터 적혀 있는 글
  document.documentElement.lang = lang; if (lang === 'ko') { document.title = '콩타워'; return; } document.title = 'Kong Tower'; const w = document.createTreeWalker(root, 4); while (w.nextNode()) { const n = w.currentNode; if (HAN.test(n.data) && !/SCRIPT|STYLE/.test(n.parentNode.nodeName)) n.data = _t(n.data); } for (const e of root.querySelectorAll('[aria-label],[alt],[placeholder]')) for (const a of ['aria-label', 'alt', 'placeholder']) { const t = e.getAttribute(a); if (t && HAN.test(t)) e.setAttribute(a, _t(t)); }
}
