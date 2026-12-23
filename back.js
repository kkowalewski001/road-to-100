/* Zakładka Plecy: progresja back brace z animowanymi figurami.
   Poziomy: opis rolki Lowbackability + przewodnik Karola. Stan w st.back, zapis przez save() głównej aplikacji. */
window.BackBrace=api=>{
const {$,esc,today,fmtS,days}=api;
const reduce=matchMedia('(prefers-reduced-motion: reduce)').matches;

/* ---------- figury: stopnie, 0 = w prawo, 90 = w dół ---------- */
const D=Math.PI/180,at=(p,a,l)=>[p[0]+Math.cos(a*D)*l,p[1]+Math.sin(a*D)*l];
const mix=(a,b,t)=>Array.isArray(a)?a.map((x,i)=>mix(x,b[i],t)):a+(b-a)*t;
const ik=(s,h,a,b,dir)=>{const dx=h[0]-s[0],dy=h[1]-s[1],d=Math.min(a+b-.5,Math.max(4,Math.hypot(dx,dy)));
  const g=Math.acos(Math.max(-1,Math.min(1,(a*a+d*d-b*b)/(2*a*d))))/D,base=Math.atan2(dy,dx)/D,e=at(s,base+dir*g,a);return [e,at(s,base,d)]};
const pl=(c,...p)=>`<polyline class="${c}" points="${p.map(q=>q.map(v=>v.toFixed(1)).join(',')).join(' ')}"/>`;
const body=(f,t)=>{const q=k=>f.B&&f.B[k]?mix(f.A[k],f.B[k],t):f.A[k];
  const h=q('h'),[a1,a2]=q('t'),L=q('L'),w=f.w||0,ll=f.ll||[30,29];
  const m=at(h,a1,19),s=at(m,a2,20),hd=at(s,a2+(f.n||0),15);
  const hip=i=>w?[h[0]+(i?1:-1)*w*.55,h[1]]:h,sh=i=>w?at(s,a2+(i?90:-90),w):s;
  const leg=i=>{const k=at(hip(i),L[i][0],ll[0]),an=at(k,L[i][1],ll[1]);return {k,an,ft:f.ft?at(an,L[i][1]+f.ft,8):an,h:hip(i)}};
  const g=[leg(0),leg(1)];
  const arm=i=>{const r=f.arms[i],o=sh(i);let e,x;
    if(r.to)[e,x]=ik(o,r.to,18,17,r.s||1);
    else if(r.head)[e,x]=ik(o,at(hd,a2+(i?90:-90),5),18,17,i?1:-1);
    else{const b=r.rel?a2:0;e=at(o,b+r.a[0],18);x=at(e,b+r.a[1],17)}
    return {o,e,x,db:r.db}};
  const ar=f.arms.map((r,i)=>r?arm(i):null),la=(i,c)=>ar[i]?pl(c,ar[i].o,ar[i].e,ar[i].x)+(ar[i].db?pl('db',[ar[i].x[0]-7,ar[i].x[1]],[ar[i].x[0]+7,ar[i].x[1]]):''):'';
  const lg=(i,c)=>pl(c,g[i].h,g[i].k,g[i].an,g[i].ft);
  const band=f.pull?pl('band',g[1].an,f.pull):'';
  return band+lg(0,w?'l':'l far')+(w?'':la(0,'l far'))+lg(1,'l')+(f.hot==='leg'?pl('l hot',g[1].h,g[1].k):'')
    +(w?pl('l',sh(0),sh(1)):'')+pl(f.hot==='leg'?'l':'l hot',h,m,s)+`<circle class="hd" cx="${hd[0].toFixed(1)}" cy="${hd[1].toFixed(1)}" r="8.5"/>`+(w?la(0,'l'):'')+la(1,'l')};
const floor='<path class="p" d="M14 122H186"/>';
const chair=floor+'<path class="p" d="M96 90L118 120M84 120H172M157 104L166 120"/><path class="p" style="stroke-width:9" d="M101 74L117 90"/><path class="p" d="M143 121L160 106"/><circle class="pf" cx="156" cy="99" r="5"/>';
const box=(x,h)=>`<rect class="pf" x="${x}" y="${120-h}" width="13" height="${h}" rx="3"/>`;
const X=[{rel:1,a:[-145,85]},{rel:1,a:[-145,85]}],XD=X.map(r=>({...r,db:1})),HL=[{to:[88,86],s:-1},{to:[92,88],s:-1}];
const two=[[45,45],[45,45]],one=[[12,42],[45,45]];
const RC=(o)=>({pre:chair,ft:90,arms:X,...o});
const up=L=>({h:[109,70],t:[225,225],L}),dn=L=>({h:[109,70],t:[152,118],L}),mid=L=>({h:[109,70],t:[186,186],L}),br=L=>({h:[109,70],t:[223,222],L});
const FR=[{head:1},{a:[90,90]}];
const KO=(tor,arms,lift,pre='')=>({hot:'leg',ft:-90,pre:floor+pre,arms,A:{h:[72,113],t:tor,L:[[0,0],[-3,-3]]},B:{h:[72,113],t:tor,L:[[0,0],[-lift,-lift]]}});
const RS=o=>({hot:'leg',ft:-90,pre:floor,arms:[{a:[4,4]},{a:[4,4]}],A:{h:[92,112],t:[180,180],L:[[0,0],[-6,-4]]},B:{h:[92,112],t:[180,180],L:[[0,0],[-122,18]]},...o});

/* ---------- progresja ---------- */
const EX=[
 {n:'Wyprosty',p:'Tył gorsetu',c:['Wałek wysoko, obie stopy zablokowane','Trzymanie: jedna linia od głowy do pięt','Pełny ruch: schodź z pomocą rąk, plecy zaokrąglaj stopniowo'],lv:[
  {n:'Trzymanie obunóż',s:3,a:30,g:120,u:'s',f:RC({A:up(two),B:br(two)})},
  {n:'Trzymanie na jednej nodze',s:2,a:20,g:60,u:'s',e:'na nogę',f:RC({A:up(one),B:br(one)})},
  {n:'Pół ruchu, ręce pomagają',s:2,a:8,g:15,f:RC({arms:HL,A:up(two),B:mid(two)})},
  {n:'Pełny zakres',s:2,a:5,g:30,f:RC({A:up(two),B:dn(two)})},
  {n:'Pełny zakres, jedna noga',s:2,a:4,g:10,e:'na nogę',f:RC({A:up(one),B:dn(one)})},
  {n:'Obunóż z hantlami przy klatce',s:3,a:6,g:10,x:'Potem dokładaj po 1–2 kg.',f:RC({arms:XD,A:up(two),B:dn(two)})}]},
 {n:'Skłony boczne',p:'Boki gorsetu',on:'Dołącz, gdy wyprosty będą komfortowe.',c:['Ruch tylko w bok, biodra na środku','Zakres zwiększaj po kilka centymetrów','Zaboli: przerwij'],lv:[
  {n:'Siedząc, bez ciężaru',s:2,a:10,g:15,e:'na stronę',f:{w:13,ll:[13,27],pre:floor+'<path class="p" d="M80 88H120M84 88V120M116 88V120"/>',arms:[{head:1},{a:[80,95]}],A:{h:[100,80],t:[-90,-90],L:[[112,92],[68,88]]},B:{h:[100,80],t:[-72,-48],L:[[112,92],[68,88]]}}},
  {n:'Stojąc z lekkim hantlem',s:2,a:10,g:15,e:'na stronę',x:'Jedna stopa cofnięta, hantel po stronie nogi z przodu.',f:{w:13,ll:[27,27],pre:floor,arms:[{head:1},{a:[86,90],db:1}],A:{h:[100,66],t:[-90,-90],L:[[97,95],[83,85]]},B:{h:[98,66],t:[-74,-50],L:[[97,95],[83,85]]}}},
  {n:'Bokiem na ławce rzymskiej',s:3,a:6,g:10,e:'na stronę',x:'Dopiero gdy 30 pełnych wyprostów jest komfortowe.',f:RC({A:up(two),B:mid(two)})}]},
 {n:'Kick-outy',p:'Przód gorsetu',c:['Kolano proste, klatka nieruchomo','Bujasz się? Weź niższy przedmiot','Wersja standardowa: porównaj z rolką przed startem'],lv:[
  {n:'Odchylony, ręce z tyłu',s:2,a:10,g:15,e:'na nogę',f:KO([-122,-118],[{to:[36,119],s:1},{to:[38,119],s:1}],30)},
  {n:'Siedząc prosto',s:2,a:10,g:15,e:'na nogę',f:KO([-92,-90],[{to:[66,118],s:1},{to:[70,118],s:1}],28)},
  {n:'Nad niskim przedmiotem',s:3,a:6,g:10,e:'na nogę',x:'Noga w bok i nad przedmiotem.',f:KO([-94,-90],[{to:[62,118],s:1},{to:[66,118],s:1}],30,box(112,16))},
  {n:'Nad wyższym przedmiotem',s:3,a:6,g:10,e:'na nogę',f:KO([-96,-90],[{to:[60,118],s:1},{to:[64,118],s:1}],42,box(112,30))}]},
 {n:'Odwrotne przysiady',p:'Domknięcie gorsetu',on:'Dołącz na końcu, gdy kick-outy nad przedmiotem idą czysto.',c:['Dół pleców cały czas przy podłodze','Kolano powyżej 90°, pauza 1–2 s','Opuszczaj 2–3 s. Czujesz głównie brzuch: zmniejsz ciężar'],lv:[
  {n:'Bez obciążenia',s:3,a:10,g:15,e:'na nogę',f:RS({})},
  {n:'Z lekką gumą',s:3,a:10,g:15,e:'na nogę',f:RS({pull:[186,108],pre:floor+'<path class="p" d="M186 84V120"/>'})},
  {n:'Wyciąg dolny z opaską',s:3,a:8,g:12,e:'na nogę',x:'Zacznij od ok. 5 kg.',f:RS({pull:[178,106],pre:floor+'<path class="p" d="M184 22V120M192 22V120M184 22H192"/><circle class="pf" cx="180" cy="106" r="5"/>'})}]}
];
const svg=(x,l,o='')=>`<svg class="fg" viewBox="0 0 200 130" role="img" aria-label="${esc(EX[x].n+': '+EX[x].lv[l].n)}" data-x="${x}" data-l="${l}" ${o}>${draw(x,l,o.includes('data-an')?0:1)}</svg>`;
const draw=(x,l,t)=>{const f=EX[x].lv[l].f;return f.pre+(EX[x].lv[l].u==='s'?'':`<g class="gh">${body(f,t>.5?0:1)}</g>`)+body(f,t)};
const T0=performance.now(),ez=v=>v*v*(3-2*v);
const phase=(ms,hold)=>{if(hold)return .5-.5*Math.cos(ms/1300);const c=ms/1000%4.6;return c<.6?0:c<1.8?ez((c-.6)/1.2):c<2.8?1:c<4.6?1-ez((c-2.8)/1.8):0};
let last=0;
const loop=now=>{requestAnimationFrame(loop);if(!document.body.classList.contains('back')||now-last<32)return;last=now;
  document.querySelectorAll('svg[data-an]').forEach(s=>{const r=s.getBoundingClientRect();if(r.bottom<0||r.top>innerHeight)return;const x=+s.dataset.x,l=+s.dataset.l;s.innerHTML=draw(x,l,phase(now-T0,EX[x].lv[l].u==='s'))})};
if(!reduce)requestAnimationFrame(loop);
const anim=reduce?'':'data-an';

/* ---------- stan ---------- */
const mk=()=>({lv:[0,0,0,0],v:EX.map(e=>e.lv[0].a),on:[true,false,true,false],h:[0,0,0,0],bad:[0,0,0,0],ck:[false,false,false,false],t0:null,log:[]});
const B=()=>{const s=api.st();if(!s.back||!Array.isArray(s.back.lv)||!Array.isArray(s.back.log))s.back=mk();return s.back};
const cur=x=>{const b=B();return EX[x].lv[b.lv[x]]||EX[x].lv[0]};
const u=l=>l.u||'powt.';
const setLv=(x,l)=>{const b=B();b.lv[x]=l;b.v[x]=EX[x].lv[l].a;b.h[x]=0;b.bad[x]=0;b.ck[x]=false;if(x===0&&l===0)b.t0=null};
let sel=null,tmr=null;

const plus=(s,n)=>{const [y,m,d]=s.split('-').map(Number),t=new Date(y,m-1,d+n);return String(t.getDate()).padStart(2,'0')+'.'+String(t.getMonth()+1).padStart(2,'0')};
const advice=x=>{const b=B(),l=b.lv[x],n=EX[x].lv[l+1];
  if(b.bad[x]>=3&&l>0)return `<div class="tip"><span>Dalej gorzej mimo lżejszych sesji.</span><button data-b="lv" data-x="${x}" data-l="${l-1}">Zejdź na poziom ${l}</button></div>`;
  if(b.bad[x]>=3)return '<div class="tip"><span>Dalej gorzej mimo lżejszych sesji. Zrób przerwę i pokaż plecy fizjoterapeucie.</span></div>';
  if(b.h[x]<2||!n)return '';
  if(x===0&&l===0&&b.t0&&days(b.t0)<21)return `<div class="tip"><span>Cel zaliczony. Zostań tu minimum 3 tygodnie, do ${plus(b.t0,21)}.</span></div>`;
  if(x===1&&l===1&&!(b.lv[0]>3||b.lv[0]===3&&b.h[0]>=1))return '<div class="tip"><span>Cel zaliczony. Następny poziom po 30 komfortowych pełnych wyprostach.</span></div>';
  return `<div class="tip"><span>Cel zaliczony 2 razy z rzędu.</span><button data-b="lv" data-x="${x}" data-l="${l+1}">Poziom ${l+2}: ${esc(n.n)}</button></div>`};

const row=x=>{const b=B(),e=EX[x],l=cur(x),run=tmr&&tmr.x===x;
  if(!b.on[x])return `<li class="bx off"><div class="bt"><b>${e.n}</b><small>${e.on||'Wyłączone z sesji.'}</small></div><button data-b="on" data-x="${x}">Dołącz</button></li>`;
  return `<li class="bx">${svg(x,b.lv[x],anim+` data-b="see" data-x="${x}"`)}
   <div class="bt"><small>${e.p} · poziom ${b.lv[x]+1} z ${e.lv.length}</small><b>${e.n}: ${esc(l.n.toLowerCase())}</b><span class="do">${l.s} × ${b.v[x]} ${u(l)}</span><small>${l.e?l.e+' · ':''}cel ${l.g} ${u(l)}</small></div>
   <div class="ctl"><label class="ck"><input type="checkbox" data-bc="${x}" ${b.ck[x]?'checked':''}>Zrobione</label>${l.u==='s'?`<button data-b="tm" data-x="${x}" class="${run?'run':''}" ${run?'id="tmB"':''}>${run?'Stop 0 s':'Stoper'}</button>`:''}<span class="kin"><input type="number" inputmode="numeric" min="0" max="999" data-bv="${x}" value="${b.v[x]}" aria-label="Wynik: ${e.n}">${u(l)}</span></div>${advice(x)}</li>`};

const status=()=>{const b=B(),g=b.log[b.log.length-1];if(!g)return '<div class="status okk"><div>Zacznij od trzymania i kick-outów. Rób je po klacie albo nogach, ok. 10 minut.</div></div>';
  const d=days(g.d);
  if(g.m==null&&d>=1)return `<div class="status"><div><span>Jak plecy rano po sesji ${fmtS(g.d)}?</span><span class="morn"><button data-b="ok">Normalnie</button><button data-b="bad">Sztywniej niż zwykle</button></span></div></div>`;
  if(d<1)return '<div class="status okk"><div>Sesja zapisana. Jutro rano zaznacz tu, jak czują się plecy.</div></div>';
  if(d<2)return '<div class="status"><div>Sesja była wczoraj. Zostaw plecom dzień przerwy.</div></div>';
  if(d>7)return `<div class="status"><div>Ostatnia sesja ${d} dni temu. Wróć o jeden poziom niżej.</div></div>`;
  return `<div class="status okk"><div>Ostatnia sesja ${d} dni temu. Jedziesz dalej.</div></div>`};

const guide=()=>{const b=B();if(!sel)sel=[...b.lv];
  return EX.map((e,x)=>{const s=sel[x],l=e.lv[s];return `<article class="card gd" id="gd${x}"><h3>${e.p}: ${e.n.toLowerCase()}</h3><div class="big">${svg(x,s,anim)}<div><b>${s+1}. ${esc(l.n)}</b><p>Cel: ${l.s} × ${l.g} ${u(l)}${l.e?' '+l.e:''}. ${l.x||''}</p><ul>${e.c.map(c=>`<li>${c}</li>`).join('')}</ul>${s!==b.lv[x]?`<button class="set1" data-b="lv" data-x="${x}" data-l="${s}">Ustaw jako mój poziom</button>`:''}</div></div>
   <div class="lv">${e.lv.map((q,i)=>`<button data-b="sel" data-x="${x}" data-l="${i}" aria-pressed="${i===s}">${svg(x,i)}<span>${i+1}. ${esc(q.n)}${i===b.lv[x]?' <span class="me">Twój</span>':''}</span></button>`).join('')}</div></article>`}).join('')
   +'<div class="card warn"><p><b>Przerwij</b>, gdy ból wyraźnie rośnie albo schodzi do pośladka lub nogi.</p><p><b>Dzwoń na 112 lub jedź na SOR</b> przy nowych problemach z pęcherzem lub jelitami, drętwieniu krocza, pośladków lub wewnętrznej strony ud, nagłej utracie funkcji seksualnych, silnym lub szybko narastającym osłabieniu nogi albo trudnościach z chodzeniem.</p><p>To ogólny plan treningowy, nie diagnoza. Przy znanym problemie z dyskiem lub stałym bólu najpierw skonsultuj go z fizjoterapeutą.</p></div>'};

const show=()=>{const b=B(),g=b.log[b.log.length-1];
  $('today').innerHTML=`<div class="th"><span class="kicker"><span class="pill">Back brace</span><span>Sesja ${b.log.length+1}</span></span><div class="wline"><b>Plecy</b><span>ok. 10 min</span></div><p class="note">Podświetlona część ciała pracuje. Blady cień to druga pozycja ruchu.</p>${status()}</div>
   <ol class="xl">${EX.map((e,x)=>row(x)).join('')}</ol>
   <div class="acts"><button class="pri" data-b="fin">Zakończ sesję</button><span class="sp"></span>${g&&g.m==null&&days(g.d)<1?'<button class="gh" data-b="undo">Cofnij ostatnią</button>':''}</div><p class="note" id="bkM" role="status" style="padding:0 18px 14px" hidden></p>`;
  $('planH').textContent='Przewodnik';$('planS').textContent='stuknij poziom, żeby go zobaczyć';$('pgS').textContent='';
  $('tiles').innerHTML=guide()};

const stop=()=>{if(!tmr)return;const s=Math.round((Date.now()-tmr.t)/1000);clearInterval(tmr.i);B().v[tmr.x]=Math.min(999,s);tmr=null};
document.addEventListener('click',ev=>{const t=ev.target.closest('[data-b]');if(!t)return;const a=t.dataset.b,x=+t.dataset.x,b=B();
  if(a==='see'){sel[x]=b.lv[x];show();$('gd'+x).scrollIntoView({behavior:reduce?'auto':'smooth',block:'start'});return}
  if(a==='sel'){sel[x]=+t.dataset.l;$('tiles').innerHTML=guide();const n=document.querySelector(`#gd${x} .lv [data-l="${sel[x]}"]`);if(n&&n.focus)n.focus({preventScroll:true});return}
  if(a==='lv'){if(tmr&&tmr.x===x){clearInterval(tmr.i);tmr=null}setLv(x,+t.dataset.l);b.on[x]=true;sel[x]=b.lv[x]}
  else if(a==='on')b.on[x]=true;
  else if(a==='tm'){const same=tmr&&tmr.x===x;stop();if(!same)tmr={x,t:Date.now(),i:setInterval(()=>{const n=$('tmB');if(n&&tmr)n.textContent='Stop '+Math.floor((Date.now()-tmr.t)/1000)+' s'},250)}}
  else if(a==='fin'){stop();const it=EX.map((e,i)=>i).filter(i=>b.on[i]&&b.ck[i]).map(i=>({x:i,l:b.lv[i],v:b.v[i]}));
    if(!it.length){const m=$('bkM');m.hidden=false;m.textContent='Najpierw zaznacz „Zrobione” przy ćwiczeniu.';return}
    b.log.push({d:today(),it,m:null});if(!b.t0&&it.some(i=>i.x===0&&i.l===0))b.t0=today();b.ck=[false,false,false,false]}
  else if(a==='undo'){const g=b.log.pop();if(g)g.it.forEach(i=>b.ck[i.x]=true);if(!b.log.some(q=>q.it.some(i=>i.x===0&&i.l===0)))b.t0=null}
  else if(a==='ok'||a==='bad'){const g=b.log[b.log.length-1];if(!g||g.m!=null)return;g.m=a;
    g.it.forEach(i=>{if(i.l!==b.lv[i.x])return;const l=EX[i.x].lv[i.l];
      if(a==='bad'){b.v[i.x]=Math.max(1,Math.round(i.v*2/3));b.h[i.x]=0;b.bad[i.x]++}
      else{b.bad[i.x]=0;if(i.v>=l.g){b.h[i.x]++;b.v[i.x]=i.v}else{b.h[i.x]=0;b.v[i.x]=Math.min(l.g,i.v+(l.u==='s'?10:2))}}})}
  api.save();api.render()});
document.addEventListener('change',ev=>{const t=ev.target,b=B();
  if(t.dataset.bc!==undefined){b.ck[+t.dataset.bc]=t.checked;api.save()}
  if(t.dataset.bv!==undefined){const v=Math.round(+t.value);if(v>=0&&v<1000&&t.value!==''){b.v[+t.dataset.bv]=v;api.save()}show()}});
const hist=()=>B().log.map(g=>({d:g.d,t:'Plecy',k:'b',x:g.it.map(i=>{const l=EX[i.x].lv[i.l];return l?i.v+' '+u(l):''})[0]}));
return {show,hist};
};
