'use strict';
const $=(s,r=document)=>r.querySelector(s),all=(s,r=document)=>[...r.querySelectorAll(s)];
const calm=matchMedia('(prefers-reduced-motion: reduce)').matches,words=document.body.dataset;
const clamp=(v,a,b)=>Math.min(b,Math.max(a,v)),press=(list,on)=>list.forEach(b=>b.setAttribute('aria-pressed',b===on));
const near=(node,fn)=>{const o=new IntersectionObserver(l=>{if(l.some(e=>e.isIntersecting)){o.disconnect();fn()}},{rootMargin:'600px'});o.observe(node)};
const pics=(n,url)=>Array.from({length:n},(_,i)=>{const p=new Image();p.src=url(String(i).padStart(2,'0'));return p});
const ready=p=>p&&p.complete&&p.naturalWidth>0;
const play=v=>v.play().catch(()=>{});

// Alte Links auf die frühere Einzelseite führen zur passenden neuen Seite.
if(words.page==='home'){
  const en=document.documentElement.lang==='en',to={welt:'maps.html',fenster:'maps.html',skills:'skills.html',chars:'skills.html#chars',shinings:'shinings.html',eigenes:'shinings.html#kopie',vonnull:'shinings.html#null',alles:en?'features.html':'funktionen.html',ki:(en?'features.html':'funktionen.html')+'#mcp',stand:en?'status.html':'stand.html',fragen:en?'faq.html':'fragen.html'}[location.hash.slice(1)];
  if(to)location.replace(to);
}

// Menü auf kleinen Bildschirmen
const burger=$('.burger'),menu=$('#menu');
const openMenu=on=>{menu.classList.toggle('open',on);burger.setAttribute('aria-expanded',on)};
burger.addEventListener('click',()=>openMenu(!menu.classList.contains('open')));
addEventListener('keydown',e=>{if(e.key==='Escape')openMenu(false)});
document.addEventListener('click',e=>{if(!e.target.closest('header'))openMenu(false)});

// Bilder und Videos ziehen beim ersten Auftauchen von links auf, wie hinter einem Abspielkopf.
if(!calm){
  const show=new IntersectionObserver(l=>l.forEach(e=>{if(e.isIntersecting){show.unobserve(e.target);e.target.classList.add('in')}}),{threshold:.12});
  const hide=(list,cls)=>list.forEach(n=>{if(n.getBoundingClientRect().top>innerHeight*.9){n.classList.add(cls);show.observe(n)}});
  hide(all('main .win,main .wide,.stage,.layer,.tex').filter(n=>!n.closest('.kit,.steps')),'rv');
  hide(all('.kit,.steps,.doll,.rows>div:not(.win),.flow li,.end>*'),'up');
}

// Clips laden und spielen nur, solange man sie sieht.
const seen=new IntersectionObserver(l=>l.forEach(e=>{const v=e.target;if(e.isIntersecting){if(!v.src)v.src=v.dataset.src;if(!calm)play(v)}else v.pause()}),{threshold:.2});
all('video[data-src]').forEach(v=>{v.controls=calm;seen.observe(v)});

// Großansicht für Videos und Bilder
const zoom=$('#zoom'),zin=$('.zin');
function enlarge(node){zin.replaceChildren(node);zoom.showModal()}
all('[data-zoom]').forEach(b=>b.addEventListener('click',()=>{const v=document.createElement('video');Object.assign(v,{src:b.dataset.zoom,controls:true,loop:true,muted:true,playsInline:true});enlarge(v);play(v)}));
let shots=[],shot=0;
const showShot=()=>{const p=new Image();p.src=shots[shot].href;p.alt=$('img',shots[shot]).alt;zin.replaceChildren(p)};
all('[data-img]').forEach(a=>a.addEventListener('click',e=>{e.preventDefault();shots=all('[data-img]',a.parentNode);shot=shots.indexOf(a);showShot();zoom.showModal()}));
zoom.addEventListener('keydown',e=>{const d={ArrowRight:1,ArrowLeft:-1}[e.key];if(d&&shots.length){shot=(shot+d+shots.length)%shots.length;showShot()}});
$('#zoomClose').addEventListener('click',()=>zoom.close());
zoom.addEventListener('click',e=>{if(e.target===zoom)zoom.close()});
zoom.addEventListener('close',()=>{zin.replaceChildren();shots=[]});

// Reiter mit wanderndem Strich
all('[data-tabs]').forEach(box=>{
  const list=$('.tablist',box),tabs=all('[role=tab]',list),panels=tabs.map(b=>document.getElementById(b.getAttribute('aria-controls')));
  const mark=document.createElement('i');mark.className='mark';list.append(mark);
  const film=box.classList.contains('film');
  const place=()=>{const b=tabs.find(x=>x.getAttribute('aria-selected')==='true');mark.style.width=b.offsetWidth+'px';mark.style.height='2px';mark.style.transform=`translate(${b.offsetLeft}px,${film?b.offsetTop-6:b.offsetTop+b.offsetHeight-2}px)`};
  const pick=(i,focus)=>{
    tabs.forEach((b,j)=>{b.setAttribute('aria-selected',j===i);b.tabIndex=j===i?0:-1});
    panels.forEach((p,j)=>{p.toggleAttribute('data-off',j!==i);p.toggleAttribute('data-in',j===i);if(j===i)all('.rv',p).forEach(n=>n.classList.add('in'))});
    if(list.scrollWidth>list.clientWidth)list.scrollTo({left:tabs[i].offsetLeft-20,behavior:calm?'auto':'smooth'});
    if(focus)tabs[i].focus();place();
  };
  tabs.forEach((b,i)=>b.addEventListener('click',()=>pick(i)));
  list.addEventListener('keydown',e=>{const i=tabs.indexOf(e.target),d={ArrowDown:1,ArrowRight:1,ArrowUp:-1,ArrowLeft:-1}[e.key];if(d&&i>=0){e.preventDefault();pick((i+d+tabs.length)%tabs.length,true)}});
  place();addEventListener('resize',place);addEventListener('load',place);document.fonts?.ready.then(place);
  if(box.id==='kit'){
    let on=false;new IntersectionObserver(l=>on=l[0].isIntersecting,{threshold:.3}).observe(box);
    addEventListener('keydown',e=>{if(!on||zoom.open||e.ctrlKey||e.metaKey||e.altKey||!/^[1-8]$/.test(e.key))return;const i=tabs.findIndex(b=>$('kbd',b)?.textContent===e.key);if(i>=0)pick(i)});
  }
});

// Anfang: Jede Stufe schiebt sich hinter dem Abspielkopf über die vorige.
const build=$('#build');
if(build){
  const range=$('#buildRange'),imgs=all('.pics img',build),names=all('.names span',build),film=$('.pics video',build),wipe=$('.wipe',build);
  let auto=!calm,done=false;
  const draw=p=>{
    const i=Math.floor(p),q=p-i;
    imgs.forEach((m,j)=>{m.classList.toggle('on',j===i||(q>0&&j===i+1));m.style.clipPath=q>0&&j===i+1?`inset(0 ${(100-q*100).toFixed(2)}% 0 0)`:''});
    wipe.style.opacity=q>0?1:0;wipe.style.transform=`translateX(${q*wipe.parentNode.clientWidth}px)`;
    const now=Math.round(p);names.forEach((n,j)=>{n.classList.toggle('on',j<=p+.001);n.classList.toggle('cur',j===now)});
    range.style.setProperty('--p',p/6*100+'%');
    if(p>=6&&!calm){if(!film.src)film.src=build.dataset.video;film.oncanplay=()=>{if(+range.value>=6)film.classList.add('on')};if(film.readyState>2)film.classList.add('on');play(film)}else{film.classList.remove('on');film.pause()}
  };
  const run=()=>{
    // Kurze Pause auf jeder Stufe, dazwischen ein weicher Schwenk.
    const move=900,rest=480,from=performance.now()+500;
    const step=now=>{
      if(!auto)return;
      const s=Math.max(0,now-from),n=Math.floor(s/(move+rest)),r=clamp((s-n*(move+rest))/move,0,1),p=Math.min(6,n+(r<.5?2*r*r:1-2*(1-r)*(1-r)));
      range.value=p;draw(p);if(p<6)requestAnimationFrame(step);
    };
    requestAnimationFrame(step);
  };
  range.addEventListener('input',()=>{auto=false;draw(+range.value)});
  // Beim Loslassen auf der nächsten ganzen Stufe einrasten.
  range.addEventListener('change',()=>{const from=+range.value,to=Math.round(from),t0=performance.now();const snap=now=>{const q=clamp((now-t0)/260,0,1),p=from+(to-from)*q;range.value=p;draw(p);if(q<1)requestAnimationFrame(snap)};calm?(range.value=to,draw(to)):requestAnimationFrame(snap)});
  new IntersectionObserver(l=>{if(!film.src||calm)return;l[0].isIntersecting&&film.classList.contains('on')?play(film):film.pause()}).observe(build);
  if(auto){range.value=0;draw(0);Promise.race([Promise.all(imgs.map(m=>m.decode().catch(()=>{}))),new Promise(r=>setTimeout(r,6000))]).then(run)}else draw(6);
}

// Punkte im Fenster
all('[data-spots]').forEach(box=>{const dots=all('.spot',box),notes=[...box.nextElementSibling.children];dots.forEach((b,i)=>b.addEventListener('click',()=>{press(dots,b);notes.forEach((n,j)=>n.toggleAttribute('data-off',j!==i))}))});

// Tageszeit: zwei Nachbarbilder werden überblendet.
all('[data-day]').forEach(box=>{
  const TIMES=[218,280,342,404,466,528,601,663,725,787,849,922,984,1046,1108,1171,1233,1295,1367,1430];
  const c=$('canvas',box).getContext('2d'),r=$('input',box),out=$('output',box);let sun=[],touched=false;
  const draw=()=>{
    const v=+r.value,i=Math.floor(v),q=v-i;r.style.setProperty('--p',v/19*100+'%');
    if(ready(sun[i])){c.globalAlpha=1;c.drawImage(sun[i],0,0);if(q>0&&ready(sun[i+1])){c.globalAlpha=q;c.drawImage(sun[i+1],0,0)}}
    const m=Math.round(TIMES[i]+(q?(TIMES[i+1]-TIMES[i])*q:0));out.textContent=String(Math.floor(m/60)).padStart(2,'0')+':'+String(m%60).padStart(2,'0');
  };
  r.addEventListener('input',()=>{touched=true;draw()});draw();
  near(box,()=>{sun=pics(20,i=>box.dataset.day+i+'.webp');Promise.all(sun.map(p=>p.decode().catch(()=>{}))).then(()=>{
    draw();if(calm)return;
    // Einmal selbst durch den Tag laufen, sobald man hinschaut.
    const o=new IntersectionObserver(l=>{if(!l[0].isIntersecting)return;o.disconnect();const from=performance.now();const run=now=>{if(touched)return;const q=clamp((now-from)/9000,0,1),v=15+q*20;r.value=v>19?v-20:v;draw();if(q<1)requestAnimationFrame(run)};requestAnimationFrame(run)},{threshold:.5});o.observe(box);
  })});
});

// Skill-Zeitleiste
all('[data-skill]').forEach(box=>{
  const LEN=1.4,SHOTS=48,STEP=1.38/47,tl=$('.tl',box),c=$('canvas',box).getContext('2d'),btn=$('.btn',box),pin=$('.pin b',box),out=$('output',box);
  let cut=[],pos=.55,playing=false,last=0,visible=false,grabbed=false,drag=false;
  const draw=()=>{const p=cut[clamp(Math.round(pos/STEP),0,SHOTS-1)];if(ready(p))c.drawImage(p,0,0);pin.style.left=pos/LEN*100+'%';out.textContent=pos.toFixed(3)+' / 1.400 s';tl.setAttribute('aria-valuenow',pos.toFixed(2))};
  const tick=now=>{if(!playing)return;if(visible){pos+=(now-last)/1000*.6;if(pos>LEN)pos=0;draw()}last=now;requestAnimationFrame(tick)};
  const set=on=>{playing=on;btn.textContent=on?words.pause:words.play;if(on){last=performance.now();requestAnimationFrame(tick)}};
  near(box,()=>{cut=pics(SHOTS,i=>box.dataset.skill+i+'.webp');let n=0;cut.forEach(p=>p.onload=()=>{draw();if(++n===SHOTS&&!calm&&!grabbed)set(true)})});
  new IntersectionObserver(l=>visible=l[0].isIntersecting).observe(box);
  const scrub=e=>{const r=$('.lane',tl).getBoundingClientRect();pos=clamp((e.clientX-r.left)/r.width,0,1)*LEN;draw()};
  tl.addEventListener('pointerdown',e=>{grabbed=drag=true;set(false);tl.setPointerCapture(e.pointerId);scrub(e)});
  tl.addEventListener('pointermove',e=>{if(drag)scrub(e)});
  ['pointerup','pointercancel'].forEach(n=>tl.addEventListener(n,()=>drag=false));
  tl.addEventListener('keydown',e=>{const d={ArrowRight:STEP,ArrowLeft:-STEP}[e.key];if(d){e.preventDefault();grabbed=true;set(false);pos=clamp(pos+d,0,LEN);draw()}});
  btn.addEventListener('click',()=>{grabbed=true;set(!playing)});draw();
});

// Shinings: Das neue Video wird erst gezeigt, wenn es läuft.
all('[data-wear]').forEach(box=>{
  const slots=all('[data-slot]',box),colors=all('[data-color]',box),[va,vb]=all('.layer video',box),on={w:true,a:true};let color='blau',front=0,wanted='';
  const wear=()=>{
    const aura=color==='aura',f=aura?'aura_a':`${color}_${on.w&&on.a?'b':on.w?'w':'a'}`;
    slots.forEach(b=>{b.setAttribute('aria-pressed',aura?b.dataset.slot==='a':on[b.dataset.slot]);b.disabled=aura});
    press(colors,colors.find(b=>b.dataset.color===color));
    all('[data-for]',box).forEach(p=>p.toggleAttribute('data-off',(p.dataset.for==='aura')!==aura));
    if(f===wanted)return;wanted=f;
    const v=front?va:vb,old=front?vb:va;
    v.oncanplay=()=>{if(wanted!==f)return;v.oncanplay=null;v.classList.add('on');old.classList.remove('on');old.pause();front=front?0:1;if(!calm)play(v)};
    v.src=box.dataset.wear+f+'.mp4';v.load();
  };
  colors.forEach(b=>b.addEventListener('click',()=>{color=b.dataset.color;wear()}));
  slots.forEach(b=>b.addEventListener('click',()=>{const s=b.dataset.slot;on[s]=!on[s];if(!on.w&&!on.a)on[s==='w'?'a':'w']=true;wear()}));
  near(box,wear);
  new IntersectionObserver(l=>{const v=front?vb:va;if(!v.src||calm)return;l[0].isIntersecting?play(v):v.pause()}).observe($('.layer',box));
});

// Schritte laufen mit dem Video mit und springen per Klick.
all('[data-steps]').forEach(box=>{
  const v=$('video',box),list=all('[data-at]',box);press(list,list[0]);
  list.forEach(b=>b.addEventListener('click',()=>{if(!v.src)v.src=v.dataset.src;v.currentTime=+b.dataset.at+.05;play(v)}));
  ['timeupdate','seeked'].forEach(n=>v.addEventListener(n,()=>{const b=list.findLast(x=>+x.dataset.at<=v.currentTime);if(b)press(list,b)}));
});

// Chars drehen: 24 Bilder je Char in einem Bogen, 6 nebeneinander.
all('[data-turn]').forEach(box=>{
  const doll=$('.doll',box),names=all('[data-char]',box);let turn=1,held=null,spin=!calm,visible=false,who='';
  const draw=()=>{const f=((Math.round(turn)%24)+24)%24;doll.style.backgroundPosition=`${f%6*20}% ${Math.floor(f/6)*100/3}%`;doll.setAttribute('aria-valuenow',f*15)};
  names.forEach(b=>b.addEventListener('click',()=>{press(names,b);who=b.dataset.char;const s=`${box.dataset.turn}${who}.webp`,p=new Image(),mine=who;p.onload=()=>{if(who===mine)doll.style.backgroundImage=`url(${s})`};p.src=s}));
  new IntersectionObserver(l=>visible=l[0].isIntersecting).observe(doll);
  setInterval(()=>{if(spin&&visible&&!held){turn++;draw()}},170);
  doll.addEventListener('pointerdown',e=>{spin=false;held={x:e.clientX,turn};doll.setPointerCapture(e.pointerId)});
  doll.addEventListener('pointermove',e=>{if(held){turn=held.turn+(e.clientX-held.x)/14;draw()}});
  ['pointerup','pointercancel'].forEach(n=>doll.addEventListener(n,()=>held=null));
  doll.addEventListener('keydown',e=>{const d={ArrowRight:1,ArrowLeft:-1}[e.key];if(d){e.preventDefault();spin=false;turn+=d;draw()}});draw();
});

// Funktionsliste: Suche und Bereiche
const find=$('.find input');
if(find){
  const chips=all('[data-area].btn'),groups=all('.fgroup');let area='';
  const show=()=>{
    const s=find.value.trim().toLowerCase();let any=false;
    groups.forEach(g=>{let hit=0;all('dl>div',g).forEach(d=>{const ok=!s||d.textContent.toLowerCase().includes(s);d.hidden=!ok;hit+=ok});g.hidden=!hit||(area&&g.dataset.area!==area);if(!g.hidden)any=true});
    $('.none').hidden=any;
  };
  find.addEventListener('input',show);
  chips.forEach(b=>b.addEventListener('click',()=>{area=b.dataset.area;press(chips,b);show()}));
}

// Wie lange ich schon daran arbeite
all('[data-since]').forEach(e=>{const n=new Date(),m=(n.getFullYear()-2026)*12+n.getMonth()-3-(n.getDate()<23?1:0);if(m>1)e.textContent=e.dataset[document.documentElement.lang].replace('{n}',m)});
