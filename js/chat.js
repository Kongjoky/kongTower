// 방 안의 채팅. 욕설, 링크, 연락처는 보낼 때와 받을 때 두 번 가립니다. 대화는 이 폰에 저장하지 않습니다.
import { _t, lang } from './i18n.js';
import { data } from './save.js'; import * as snd from './audio.js';
export const MAX = 60; const S = '[\\s.\\-_*~!?,0-9]{0,3}', KO = ['씨발', '시발', '씨빨', '씨바', '시팔', '쉬발', '쓰발', '병신', '븅신', '개새', '색끼', '지랄', '좆', '존나', '엿먹', '닥쳐', '뒤져라', '뒈져', '미친년', '미친놈', '창녀', '창년', '섹스', '야동', '느금', '니애미', '니엄마', '엠창', '애미없', '호로', '찐따', '강간', '자살해', '죽어버려', '꺼져라'], JA = ['ㅅㅂ', 'ㅆㅂ', 'ㅂㅅ', 'ㅄ', 'ㅈㄹ', 'ㅈㄴ', 'ㄲㅈ', 'ㄷㅊ', 'ㄴㄱㅁ', 'ㅗ'], EN = ['fuck\\w*', 'fuk\\w*', 'fck\\w*', 'motherf\\w*', 'shit\\w*', 'bullshit', 'bitch\\w*', 'biatch', 'assholes?', 'arseholes?', 'bastards?', 'dicks?', 'dickhead', 'cocks?', 'pussy', 'cunts?', 'nigg\\w+', 'fag\\w*', 'sluts?', 'whores?', 'porn\\w*', 'sex\\w*', 'rape\\w*', 'retard\\w*', 'kys', 'stfu', 'wtf'];
const RX = [
  /새끼(?!\s*(고양이|강아지|손가락|발가락|토끼|돼지|새|곰|펭귄|호랑이|사자|오리))/g, new RegExp(KO.map(w => [...w].join(S)).join('|'), 'g'), new RegExp(JA.map(w => [...w].join('[\\s.\\-_*]?')).join('|'), 'g'), /(보지|자지)(?!\s*(마|말|않|못|도|는|요|를|$))/g,
  new RegExp('\\b(' + EN.map(w => w.replace(/([a-z])(?=[a-z])/g, '$1+[.\\-_*]*')).join('|') + ')\\b', 'g'), /\bkill\s+your\s*self\b/g, /\bf+[\s.]+u+[\s.]+c+[\s.]+k+/g,
];
const LINK = [/[\w.+-]+\s*(?:@|골뱅이|\(at\))\s*[\w.-]+/gi, /\b(?:https?:\/\/|www\.)\S+/gi, /\b[\w-]+(?:\.[\w-]+)*\.(?:com|net|org|kr|io|gg|me|ae|tv|co|xyz|link|app|site|shop|info|ly)\b\S*/gi,  /@[\w.]{3,}/g, /(?<=(?:카톡|카카오톡?|인스타(?:그램)?|디코|디스코드|텔레(?:그램)?|라인|스냅챗?|틱톡|로블록스|아이디|kakao(?:talk)?|insta(?:gram)?|discord|telegram|whatsapp|snap(?:chat)?|tiktok|roblox|user(?:name)?|\bid)\s*(?:아이디|id|은|는)?\s*[:=]?\s*)[a-z0-9][\w.\-]{2,}/gi, /(?:\+?\d[\s.\-_,/()]{0,3}){5,}/g, /(?:[공영일이삼사오육륙칠팔구]\s?){7,}/g, /(?:(?:zero|one|two|three|four|five|six|seven|eight|nine|oh)[\s,.-]*){5,}/gi];
export function mask(t) {
  t = String(t ?? '').normalize('NFC').replace(/[\u0000-\u001f\u007f\u200b-\u200f\u2028-\u202e\u2060-\u206f\ufeff]/g, ' ').replace(/\s+/g, ' ').trim(); t = [...t].slice(0, MAX).join('');
  const hide = (s, rx, from = s) => { let a = [...s]; if (a.length !== s.length) a = s.split(''); rx.lastIndex = 0; for (const m of from.matchAll(rx)) for (let i = m.index; i < m.index + m[0].length; i++) if (a[i] !== ' ') a[i] = '*'; return a.join(''); };
  for (const r of LINK) t = hide(t, r); const leet = t.toLowerCase().replace(/[013457@$]/g, c => ({ 0: 'o', 1: 'i', 3: 'e', 4: 'a', 5: 's', 7: 't', '@': 'a', $: 's' })[c]); for (const r of RX) { t = hide(t, r, t.toLowerCase()); if (leet.length === t.length) t = hide(t, r, leet); } return t;
}
// 이용 규칙과 개인정보처리방침으로 가는 줄
export const links = () => _t`<div class="lks"><a href="terms.html${lang === 'en' ? '#en' : ''}" target="_blank" rel="noopener">이용 규칙</a><a href="privacy.html${lang === 'en' ? '#en' : ''}" target="_blank" rel="noopener">개인정보처리방침</a></div>`;
// 보호자 확인: 채팅을 처음 쓸 때 한 번 받는다. 이용 규칙이 크게 바뀌면 RULE을 올려 다시 받는다
const RULE = 1, OKEY = 'kong-chat-ok'; let ok = 0; try { ok = +localStorage.getItem(OKEY) || 0; } catch { /* 저장이 막힌 곳 */ }
export const guard = { get ok() { return ok >= RULE; }, set(v) { ok = v ? RULE : 0; try { v ? localStorage.setItem(OKEY, ok) : localStorage.removeItem(OKEY); } catch { /* 저장이 막힌 곳 */ } } };
// 채팅 창 하나를 만들어 대기방과 판 위에서 옮겨 가며 쓴다
export class Chat {
  constructor(send, tool) { // tool: 'gate' 보호자 확인, 'report' 신고, 'block' 차단
    this.log = []; this.muted = false; this.unread = 0; this.knock = false; const e = this.el = document.createElement('div'); e.className = 'chat';
    e.innerHTML = _t`<div class="gate"><b></b><small>처음 한 번만 하면 돼요. 이모티콘은 지금도 보낼 수 있어요.</small><button class="btn violet" data-c="gate"><b>보호자 확인</b></button></div><div class="log" role="log" aria-live="polite"></div><form><input maxlength="${MAX}" autocomplete="off" enterkeyhint="send" placeholder="하고 싶은 말을 적어요" aria-label="채팅 쓰기"><button class="btn green"><b>전송</b></button></form><div class="tools"><button data-c="mute"></button><button data-c="report">신고하기</button><button data-c="block">차단하기</button></div>`;
    const i = e.querySelector('input'); e.querySelector('form').onsubmit = q => { q.preventDefault(); snd.unlock(); if (!guard.ok) return; const t = mask(i.value); if (!t) return; if (send(t)) { i.value = ''; this.add(t, true); } };
    e.onclick = q => { q.stopPropagation(); /* 대기방에서는 이 창이 첫 화면 안에 있어서, 장 고르기 단추로 잘못 읽히지 않게 */ const k = q.target.closest('button')?.dataset.c; if (k === 'mute') { this.muted = !this.muted; snd.play('tap'); this.draw(); } else if (k) tool(k); }; this.draw();
  }
  get on() { return data.opt.chat !== false; }
  reset() { this.log = []; this.muted = false; this.unread = 0; this.knock = false; this.el.querySelector('input').value = ''; this.draw(); }
  add(t, mine) { this.log.push({ t, mine }); if (this.log.length > 40) this.log.shift(); this.draw(); }
  draw() { // 글은 언제나 글자로만 넣는다 (꾸밈 말이 들어와도 실행되지 않게)
    this.el.classList.toggle('locked', !guard.ok); this.el.querySelector('.gate b').textContent = this.knock ? _t('친구가 말을 걸었어요! 보호자 확인을 하면 볼 수 있어요.') : _t('채팅은 보호자 확인 뒤에 쓸 수 있어요.'); const L = this.el.querySelector('.log'); L.textContent = ''; for (const m of this.log) { const p = document.createElement('p'); p.className = m.mine ? 'me' : ''; p.textContent = m.t; L.append(p); } if (!this.log.length) { const p = document.createElement('small'); p.textContent = _t('전화번호, 주소, 학교 같은 내 정보는 적지 마세요. 대화는 방이 끝나면 지워져요.'); L.append(p); } L.scrollTop = 1e6; const b = this.el.querySelector('[data-c=mute]'); b.textContent = this.muted ? _t('친구 채팅 다시 보기') : _t('친구 채팅 안 보기'); b.classList.toggle('on', this.muted);
  }
}
const KEY = 'kong-block'; let set; try { set = new Set(JSON.parse(localStorage.getItem(KEY)) || []); } catch { set = new Set(); }
const put = () => { try { localStorage.setItem(KEY, JSON.stringify([...set].slice(-100))); } catch { /* 저장이 막힌 곳 */ } };
export const blocked = { has: u => set.has(u), add(u) { if (u) { set.add(u); put(); } }, clear() { set.clear(); put(); }, get size() { return set.size; } };

