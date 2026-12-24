'use strict';
const $=s=>document.querySelector(s),all=s=>[...document.querySelectorAll(s)];
const calm=matchMedia('(prefers-reduced-motion: reduce)').matches;
let L=0; // 0 Deutsch, 1 Englisch
const t=p=>p[L];
const el=(tag,cls,text)=>{const e=document.createElement(tag);if(cls)e.className=cls;if(text!==undefined)e.textContent=text;return e};
const clamp=(v,a,b)=>Math.min(b,Math.max(a,v));
const near=(node,fn)=>{const o=new IntersectionObserver(l=>{if(l.some(e=>e.isIntersecting)){o.disconnect();fn()}},{rootMargin:'600px'});o.observe(node)};
const pics=(n,url)=>Array.from({length:n},(_,i)=>{const p=new Image();p.src=url(String(i).padStart(2,'0'));return p});
const ready=p=>p&&p.complete&&p.naturalWidth>0;

// Kopfleiste: Der Abspielkopf folgt dem Scrollen.
const head=$('#head'),ruler=head.parentNode;
const moveHead=()=>{const m=document.documentElement.scrollHeight-innerHeight;head.style.transform=`translateX(${(m>0?Math.min(1,scrollY/m):0)*(ruler.clientWidth-2)}px)`};
addEventListener('scroll',moveHead,{passive:true});addEventListener('resize',moveHead);addEventListener('load',moveHead);

// Tageszeit: zwei Nachbarbilder werden überblendet.
const TIMES=[218,280,342,404,466,528,601,663,725,787,849,922,984,1046,1108,1171,1233,1295,1367,1430];
const sky=$('#sky').getContext('2d'),day=$('#day');
const sun=Array(20);sun[15]=new Image();sun[15].onload=()=>drawSky();sun[15].src='assets/tag/15.webp';
let touched=false;
function drawSky(){
  const v=+day.value,i=Math.floor(v),q=v-i,a=ready(sun[i])?sun[i]:ready(sun[15])?sun[15]:null;
  if(a){sky.globalAlpha=1;sky.drawImage(a,0,0);if(q>0&&ready(sun[i+1])){sky.globalAlpha=q;sky.drawImage(sun[i+1],0,0)}}
  const m=Math.round(TIMES[i]+(q?(TIMES[i+1]-TIMES[i])*q:0));
  $('#time').textContent=String(Math.floor(m/60)).padStart(2,'0')+':'+String(m%60).padStart(2,'0');
}
day.addEventListener('input',()=>{touched=true;drawSky()});
addEventListener('load',()=>{
  const wait=[];
  for(let i=0;i<20;i++)if(!sun[i]){const p=sun[i]=new Image();wait.push(new Promise(r=>{p.onload=p.onerror=r}));p.src=`assets/tag/${String(i).padStart(2,'0')}.webp`}
  Promise.all(wait).then(()=>{
    if(calm||touched||scrollY>innerHeight){drawSky();return}
    const from=performance.now();
    const run=now=>{if(touched)return;const q=clamp((now-from)/9000,0,1);const v=15+q*20;day.value=v>19?v-20:v;drawSky();if(q<1)requestAnimationFrame(run)};
    requestAnimationFrame(run);
  });
});

// Clips laden und spielen nur, solange man sie sieht.
const seen=new IntersectionObserver(l=>l.forEach(e=>{const v=e.target;v.seen=e.isIntersecting;if(v.seen){if(!v.src)v.src=`assets/clips/${v.dataset.clip}.mp4`;if(!calm)v.play().catch(()=>{})}else v.pause()}),{threshold:.25});
const zoom=$('#zoom'),zoomVideo=zoom.querySelector('video');
all('video[data-clip]').forEach(v=>{
  v.muted=v.loop=v.playsInline=true;v.preload='none';v.width=1280;v.height=720;v.poster=`assets/clips/${v.dataset.clip}.webp`;
  if(calm)v.controls=true;
  const b=el('button','big');b.type='button';b.dataset.big='';b.addEventListener('click',()=>{zoomVideo.src=`assets/clips/${v.dataset.clip}.mp4`;zoom.showModal();zoomVideo.play().catch(()=>{})});
  v.after(b);seen.observe(v);
});
$('#zoomClose').addEventListener('click',()=>zoom.close());
zoom.addEventListener('click',e=>{if(e.target===zoom)zoom.close()});
zoom.addEventListener('close',()=>{zoomVideo.pause();zoomVideo.removeAttribute('src')});

// Punkte im Fenster
let spot=0;
SPOTS.forEach(([x,y],i)=>{const b=el('button','spot');b.type='button';b.style.left=x+'%';b.style.top=y+'%';b.addEventListener('click',()=>{spot=i;showSpot()});$('#spots').append(b)});
function showSpot(){all('.spot').forEach((b,i)=>{b.setAttribute('aria-pressed',i===spot);b.setAttribute('aria-label',t(SPOTS[i][2]))});$('#spotTitle').textContent=t(SPOTS[spot][2]);$('#spotText').textContent=t(SPOTS[spot][3])}

// Werkzeuge
let tool=0;const toolVideo=$('#toolVideo'),panel=$('#panel');
TOOLS.forEach((x,i)=>{const b=el('button');b.type='button';b.id='tab'+i;b.setAttribute('role','tab');b.setAttribute('aria-controls','panel');b.append(el('kbd','',''),el('span'));b.addEventListener('click',()=>pickTool(i));$('#tabs').append(b)});
function pickTool(i){
  if(i!==tool){tool=i;const c=TOOLS[i][1];toolVideo.dataset.clip=c;toolVideo.poster=`assets/clips/${c}.webp`;toolVideo.src=`assets/clips/${c}.mp4`;if(!calm)toolVideo.play().catch(()=>{})}
  showTool();
  const b=$('#tab'+i),r=b.parentNode;if(r.scrollWidth>r.clientWidth)r.scrollTo({left:b.offsetLeft-r.offsetLeft-20,behavior:'smooth'});
}
function showTool(){
  const x=TOOLS[tool];
  TOOLS.forEach((y,i)=>{const b=$('#tab'+i),k=b.firstChild;k.textContent=L?y[0].replace('Strg','Ctrl'):y[0];k.style.visibility=y[0]?'':'hidden';b.lastChild.textContent=t(y[2]);b.setAttribute('aria-selected',i===tool);b.tabIndex=i===tool?0:-1});
  panel.setAttribute('aria-labelledby','tab'+tool);
  $('#toolTitle').textContent=t(x[3]);$('#toolText').textContent=t(x[4]);$('#toolList').replaceChildren(...x[5].map(p=>el('li','',t(p))));
}
$('#tabs').addEventListener('keydown',e=>{const d={ArrowDown:1,ArrowRight:1,ArrowUp:-1,ArrowLeft:-1}[e.key];if(d){e.preventDefault();pickTool((tool+d+TOOLS.length)%TOOLS.length);$('#tab'+tool).focus()}});
let kitSeen=false;new IntersectionObserver(l=>kitSeen=l[0].isIntersecting,{threshold:.3}).observe($('.kit'));
addEventListener('keydown',e=>{if(!kitSeen||zoom.open||e.ctrlKey||e.metaKey||e.altKey||/INPUT|TEXTAREA/.test(e.target.tagName))return;const i=TOOLS.findIndex(x=>x[0]===e.key);if(i>=0&&/^[1-8]$/.test(e.key))pickTool(i)});

// Skill-Zeitleiste
const LEN=1.4,SHOTS=48,STEP=1.38/47,tl=$('#tl'),skill=$('#skill').getContext('2d');
let cut=null,pos=.55,playing=false,last=0,skillSeen=false;
function drawSkill(){
  if(cut){const p=cut[clamp(Math.round(pos/STEP),0,SHOTS-1)];if(ready(p))skill.drawImage(p,0,0)}
  $('#pin').style.left=pos/LEN*100+'%';$('#skillTime').textContent=pos.toFixed(3)+' / 1.400 s';tl.setAttribute('aria-valuenow',pos.toFixed(2));
}
function setPlay(on){playing=on;$('#play').textContent=on?['Anhalten','Pause'][L]:['Abspielen','Play'][L];if(on){last=performance.now();requestAnimationFrame(tick)}}
function tick(now){if(!playing)return;if(skillSeen){pos+=(now-last)/1000*.6;if(pos>LEN)pos=0;drawSkill()}last=now;requestAnimationFrame(tick)}
near(tl,()=>{cut=pics(SHOTS,i=>`assets/skill/${i}.webp`);let n=0;cut.forEach(p=>p.onload=()=>{drawSkill();if(++n===SHOTS&&!calm&&!grabbed)setPlay(true)})});
new IntersectionObserver(l=>skillSeen=l[0].isIntersecting).observe($('.stage'));
let grabbed=false,drag=false;
const scrub=e=>{const r=tl.querySelector('.lane').getBoundingClientRect();pos=clamp((e.clientX-r.left)/r.width,0,1)*LEN;drawSkill()};
tl.addEventListener('pointerdown',e=>{grabbed=drag=true;setPlay(false);tl.setPointerCapture(e.pointerId);scrub(e)});
tl.addEventListener('pointermove',e=>{if(drag)scrub(e)});
['pointerup','pointercancel'].forEach(n=>tl.addEventListener(n,()=>drag=false));
tl.addEventListener('keydown',e=>{const d={ArrowRight:STEP,ArrowLeft:-STEP}[e.key];if(d){e.preventDefault();grabbed=true;setPlay(false);pos=clamp(pos+d,0,LEN);drawSkill()}});
$('#play').addEventListener('click',()=>{grabbed=true;setPlay(!playing)});

// Shinings: Das neue Video wird erst gezeigt, wenn es läuft.
const slot={w:true,a:true};let color='blau',front=0,wanted='';const [va,vb]=all('#layer video');
function wear(){
  const f=color==='aura'?'aura_a':`${color}_${slot.w&&slot.a?'b':slot.w?'w':'a'}`;
  all('#slots button').forEach(b=>{b.setAttribute('aria-pressed',color==='aura'?b.dataset.slot==='a':slot[b.dataset.slot]);b.disabled=color==='aura'});
  all('#colors button').forEach(b=>b.setAttribute('aria-pressed',b.dataset.c===color));
  $('#shineNote').textContent=t(color==='aura'?AURA[1]:SHINE);
  if(f===wanted)return;wanted=f;
  const v=front?va:vb,old=front?vb:va;
  v.oncanplay=()=>{if(wanted!==f)return;v.oncanplay=null;v.classList.add('on');old.classList.remove('on');old.pause();front=front?0:1;if(!calm)v.play().catch(()=>{})};
  v.src=`assets/shining/${f}.mp4`;v.load();
}
[...COLORS,['aura','#DDE6FF',AURA[0]]].forEach(([c,h])=>{const b=el('button','btn'),i=el('i');b.type='button';b.dataset.c=c;i.style.setProperty('--c',h);b.append(i,el('span'));b.addEventListener('click',()=>{color=c;wear()});$('#colors').append(b)});
all('#slots button').forEach(b=>b.addEventListener('click',()=>{const s=b.dataset.slot;slot[s]=!slot[s];if(!slot.w&&!slot.a)slot[s==='w'?'a':'w']=true;wear()}));
let layerNear=false;near($('#layer'),()=>{layerNear=true;wear()});
new IntersectionObserver(l=>{const v=front?vb:va;if(!v.src||calm)return;l[0].isIntersecting?v.play().catch(()=>{}):v.pause()}).observe($('#layer'));

// Shining bauen: Schritte laufen mit dem Video mit und springen per Klick.
function follow(name,steps){
  const v=$(`#${name}Video`),ol=$(`#${name}Steps`);let now=0;
  const show=()=>[...ol.querySelectorAll('button')].forEach((b,i)=>{b.setAttribute('aria-pressed',i===now);b.firstChild.textContent=`${i+1}. ${t(steps[i][1])}`;b.lastChild.textContent=t(steps[i][2])});
  steps.forEach(([at])=>{const li=el('li'),b=el('button');b.type='button';b.append(el('b'),el('span'));b.addEventListener('click',()=>{if(!v.src)v.src=`assets/clips/${v.dataset.clip}.mp4`;v.currentTime=at+.05;v.play().catch(()=>{})});li.append(b);ol.append(li)});
  ['timeupdate','seeked'].forEach(n=>v.addEventListener(n,()=>{const i=steps.findLastIndex(m=>m[0]<=v.currentTime);if(i>=0&&i!==now){now=i;show()}}));
  return show;
}
const showMake=follow('make',MAKE),showZero=follow('zero',ZERO);

// Chars drehen: 24 Bilder je Char in einem Bogen, 6 nebeneinander.
const doll=$('#doll');let who=0,turn=1,held=null,spin=!calm,dollSeen=false;
function drawDoll(){const f=((Math.round(turn)%24)+24)%24;doll.style.backgroundPosition=`${f%6*20}% ${Math.floor(f/6)*100/3}%`;doll.setAttribute('aria-valuenow',f*15)}
function pickChar(i){who=i;const s=`assets/dreh/${CHARS[i][0]}.webp`,p=new Image();p.onload=()=>{if(who===i)doll.style.backgroundImage=`url(${s})`};p.src=s;all('.names button').forEach(b=>b.setAttribute('aria-pressed',+b.dataset.i===i));drawDoll()}
CHARS.forEach((c,i)=>{const b=el('button');b.type='button';b.dataset.i=i;b.addEventListener('click',()=>pickChar(i));$(i<5?'#namesL':'#namesR').append(b)});
near(doll,()=>pickChar(0));
new IntersectionObserver(l=>{dollSeen=l[0].isIntersecting}).observe(doll);
setInterval(()=>{if(spin&&dollSeen&&!held){turn+=1;drawDoll()}},170);
doll.addEventListener('pointerdown',e=>{spin=false;held={x:e.clientX,turn};doll.setPointerCapture(e.pointerId)});
doll.addEventListener('pointermove',e=>{if(held){turn=held.turn+(e.clientX-held.x)/14;drawDoll()}});
['pointerup','pointercancel'].forEach(n=>doll.addEventListener(n,()=>held=null));
doll.addEventListener('keydown',e=>{const d={ArrowRight:1,ArrowLeft:-1}[e.key];if(d){e.preventDefault();spin=false;turn+=d;drawDoll()}});

// KI-Dorf
let step=4,stepAuto=!calm,aiSeen=false;
AI.forEach((x,i)=>{const li=el('li'),b=el('button');b.type='button';b.append(el('b'),el('span','',x[1]));b.addEventListener('click',()=>{stepAuto=false;step=i;showStep()});li.append(b);$('#aiSteps').append(li);const p=el('img');p.loading='lazy';p.width=1280;p.height=720;p.src=`assets/ki/${i+1}.webp`;$('#aiPics').append(p)});
function showStep(){all('#aiSteps button').forEach((b,i)=>{b.setAttribute('aria-pressed',i===step);b.firstChild.textContent=t(AI[i][0])});all('#aiPics img').forEach((p,i)=>{p.classList.toggle('on',i===step);p.alt=t(AI[i][0])})}
new IntersectionObserver(l=>{const on=l[0].isIntersecting;if(on&&!aiSeen&&stepAuto){step=0;showStep()}aiSeen=on},{threshold:.4}).observe($('.ai'));
setInterval(()=>{if(stepAuto&&aiSeen){step=(step+1)%5;showStep()}},2600);

// Funktionsliste
let area='alle';const q=$('#q');
AREAS.forEach(([a])=>{const b=el('button','btn');b.type='button';b.dataset.a=a;b.addEventListener('click',()=>{area=a;showList()});$('#chips').append(b)});
function showList(){
  const s=q.value.trim().toLowerCase();
  all('#chips button').forEach((b,i)=>{b.textContent=t(AREAS[i][1]);b.setAttribute('aria-pressed',b.dataset.a===area)});
  const hit=FEATURES.filter(f=>(area==='alle'||f[0]===area)&&(!s||(f[1].join(' ')+' '+f[2].join(' ')).toLowerCase().includes(s)));
  $('#list').replaceChildren(...hit.map(f=>{const d=el('div');d.append(el('b','',t(f[1])),el('p','',t(f[2])));return d}));
  $('#list').hidden=!hit.length;$('#none').hidden=hit.length>0;moveHead();
}
q.addEventListener('input',showList);

// Startdatum der Entwicklung, nur diese eine Zeile anpassen (Jahr, Monat 0 bis 11, Tag).
const DEV_START=new Date(2026,3,23);
function showSince(){
  const n=new Date();let m=(n.getFullYear()-DEV_START.getFullYear())*12+n.getMonth()-DEV_START.getMonth();if(n.getDate()<DEV_START.getDate())m--;m=Math.max(m,1);
  const my=DEV_START.toLocaleDateString(L?'en-GB':'de-DE',{month:'long',year:'numeric'}),b=el('b','',m+' '+(L?m===1?'month':'months':m===1?'Monat':'Monate'));
  $('#since').replaceChildren(L?`I've been working on it since ${my}. That makes `:`Ich sitze seit ${my} daran, inzwischen sind das `,b,L?' so far.':'.');
}

// Sprache
const fixed=all('[data-en]').map(e=>[e,[e.textContent,e.dataset.en]]);
const DESC=[$('meta[name=description]').content,'I\'m building FoxStudio, my own editor for Metin2: maps, effects, shinings and skills in one window. Here I show you what it can do, with videos and examples to try.'];
function setLang(l){
  L=l;document.documentElement.lang=l?'en':'de';$('meta[name=description]').content=t(DESC);
  fixed.forEach(([e,p])=>e.textContent=t(p));
  all('[data-big]').forEach(b=>b.textContent=['Groß ansehen','Enlarge'][l]);
  all('#colors button').forEach((b,i)=>b.lastChild.textContent=t(i<COLORS.length?COLORS[i][2]:AURA[0]));
  all('.names button').forEach(b=>b.textContent=t(CHARS[b.dataset.i][1]));
  q.placeholder=['Funktion suchen','Search features'][l];
  $('#ms').replaceChildren(...MS.map((m,i)=>{const d=el('div');d.append(el('b','',i+1),t(m));return d}));
  $('#done').replaceChildren(...DONE.map(p=>el('li','',t(p))));$('#open').replaceChildren(...OPEN.map(p=>el('li','',t(p))));
  $('#faq').replaceChildren(...FAQ.map(([a,b])=>{const d=el('details');d.append(el('summary','',t(a)),el('p','',t(b)));return d}));
  $('#play').textContent=playing?['Anhalten','Pause'][l]:['Abspielen','Play'][l];
  all('.lang button').forEach(b=>b.setAttribute('aria-pressed',b.dataset.lang===(l?'en':'de')));
  try{localStorage.setItem('fxlang',l?'en':'de')}catch(e){}
  showSpot();showTool();showMake();showZero();showStep();showList();showSince();if(layerNear)wear();else $('#shineNote').textContent=t(SHINE);
}
all('.lang button').forEach(b=>b.addEventListener('click',()=>setLang(b.dataset.lang==='en'?1:0)));
let start=0;try{if(localStorage.getItem('fxlang')==='en')start=1}catch(e){}
setLang(start);drawSkill();drawDoll();
