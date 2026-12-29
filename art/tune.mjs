globalThis.kongLang='ko';const {Sim}=await import('/home/claude/kongtower/js/sim.js');const D=await import('/home/claude/kongtower/js/data.js');const {EPISODES}=D;
const tune=process.argv[4]?process.argv[4].split(',').map(Number):null;
const E0=i=>EPISODES[i];
export function play(i,seed,lv=22,tr=10){
  const meta=Object.fromEntries(D.ALL_KEYS.map(k=>[k,D.HERO_KEYS.includes(k)?lv:lv-6])),me={ab:0,sp:0,sp2:5,ul:0,lv:20,tr:Array(6).fill(tr),rc:0,g:Array(6).fill(i<90?1:2)};
  const s=new Sim({stage:i,endless:false,diff:'normal',meta,relics:{4:2,7:2,9:2},me,seed});
  const score={};for(const c of s.cells){const [x,z]=c.split(',').map(Number);let n=0;s.paths.forEach((p,pi)=>{for(let d=0;d<p.len;d+=.4){if(s.zones[pi].some(w=>w.k==='p'&&d>w.a&&d<w.to))continue;const o={};p.at(d,o);if(Math.hypot(o.x-x,o.z-z)<2.4)n+=1+.3*d/p.len}});const aw=E0(i).mod==='sky'||E0(i).boss==='boss19'?1.1:.15;s.air.forEach(p=>{for(let d=0;d<p.len;d+=.4){const o={};p.at(d,o);if(Math.hypot(o.x-x,o.z-z)<2.4)n+=aw}});score[c]=n*({H:1.2,P:1.3,S:.75}[s.pads[c]]||1)}
  const best=s.cells.slice().sort((a,b)=>score[b]-score[a]);
  let t=0;const S=1/30;
  while(!s.over&&t<3000){
    if(s.offer)s.chooseCard(s.offer.find(c=>/^(dmg|haste|camp|crit|hunter|meteor|cheap)/.test(c))||s.offer[0]);if(s.specAsk.length)s.chooseSpec(seed%2);
    if(Math.round(t/S)%20===0){
      for(let k=0;k<6;k++){if(s.pairs())s.autoMerge();if(s.shards>0&&s.room())s.lucky();if(s.gold>=s.summonCost&&s.canSummon())s.summon();else break}
      if(s.gold>s.summonCost*2){const c={};s.crew().forEach(h=>c[h.kind]=(c[h.kind]||0)+D.TIER_MULT[h.tier-1]||0);const k=Object.keys(c).filter(k=>s.keys.includes(k)).sort((a,b)=>c[b]-c[a])[0];if(k&&s.gold>=s.trainCost(k))s.trainUp(k)}
      const H=s.heroes.filter(h=>h.kind!=='me').sort((a,b)=>b.tier-a.tier);H.slice(0,6).forEach((h,j)=>{const c=best[j];if(h.cell!==c){const o=s.heroAt(c);if(!o||(o.tier<h.tier&&o.kind!==h.kind&&!(o.tier>=4&&h.tier>=4)))s.drop(h.id,c)}});
      const e=s.enemies.slice().sort((a,b)=>b.d-a.d)[0];if(e&&s.charge>=s.skillNeed)s.skill(e.x-(s.cols-1)/2,e.z-(s.rows-1)/2);if(e&&s.started&&s.ultCd<=0&&s.enemies.length>5)s.special();
      if(!s.started&&s.crew().length>2)s.call();
    }
    s.step(S);s.events.length=0;t+=S}
  return s.over?.win?1+s.lives/40:s.wave/s.waves*.9}
const crit=(i,n=4)=>{const E=EPISODES[i],g=E.gr;let lo=1.1,hi=1.9;for(let k=0;k<6;k++){const m=(lo+hi)/2;E.gr=m;let w=0;for(let q=0;q<n;q++)w+=play(i,q*77+5)>=1;w*2>=n?lo=m:hi=m}E.gr=g;return (lo+hi)/2};


import fs from 'fs';
const A=+process.argv[2],B=+process.argv[3],out=[];
const crit2=(i,lv,n)=>{const E=EPISODES[i];let lo=1.1,hi=1.8;for(let k=0;k<7;k++){const m=(lo+hi)/2;E.gr=m;let w=0;for(let q=0;q<n;q++)w+=play(i,q*77+5,lv,11)>=1;w*2>=n?lo=m:hi=m}return (lo+hi)/2};
const test=(i,lv)=>{let w=0,L=0;for(let q=0;q<12;q++){const r=play(i,q*131+9,lv,11);if(r>=1){w++;L+=(r-1)*40}}return [w,w?Math.round(L/w):0]};
for(let i=A;i<B;i++){const E=EPISODES[i],lv=23+Math.floor((i-60)/5),hard=i>=95,c=crit2(i,lv,8);let g=Math.min(1.5,Math.round((c-.01)*1000)/1000),r;for(let k=0;k<12;k++){E.gr=g;r=test(i,lv);if(r[0]>=(hard?4:7))break;g=Math.round((g-.012)*1000)/1000}out.push([E.hp,g]);console.log(D.epLabel(i),'gr',g,'한계',c.toFixed(3),'승',r[0]+'/12','남은 목숨',r[1])}
fs.writeFileSync(`tune_${A}.json`,JSON.stringify(out));
