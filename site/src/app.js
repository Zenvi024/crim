(function(){
"use strict";
const EXAM=new Date("2026-12-14T14:00:00+08:00").getTime();
const $=(s,r=document)=>r.querySelector(s),$$=(s,r=document)=>[...r.querySelectorAll(s)];
const esc=s=>String(s).replace(/[&<>"]/g,c=>({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;"}[c]));
const strip=s=>String(s).replace(/<[^>]+>/g,"");
const shuffle=a=>{for(let i=a.length-1;i>0;i--){const j=Math.floor(Math.random()*(i+1));[a[i],a[j]]=[a[j],a[i]];}return a;};
const KEY="crimdesk1:";
const store={get(k,d){try{const v=localStorage.getItem(KEY+k);return v==null?d:JSON.parse(v);}catch(e){return d;}},set(k,v){try{localStorage.setItem(KEY+k,JSON.stringify(v));}catch(e){}}};
const KIT=["Blue book or notebook inserts","1/4 index card (3 × 5 in), name written <b>surname first</b>","Envelope","Stapler","Sign pen or fountain pen, <b>blue or black</b> (bring a spare)"];
let kit=store.get("kit",{});
let buried=store.get("buried",{});
let srs=store.get("srs",{}),fix=store.get("fix",{}),read=store.get("read2",{}),stats=store.get("stats",{rev:0,streak:0,best:0,days:{}}),sxdone=store.get("sx",{}),notes=store.get("notes",{});
// ---------- penalties toggle: hides every penalties-area chapter with its codal, lists and cases ----------
const HIDEPEN=store.get("hidePen",false);
if(HIDEPEN){const pk=new Set(TOPICS.filter(t=>t.pen).map(t=>t.k));const keep=(arr,f)=>{for(let i=arr.length-1;i>=0;i--)if(!f(arr[i]))arr.splice(i,1);};
  keep(TOPICS,t=>!t.pen);keep(CODAL,a=>!a.pen);keep(ELEMENTS,e=>!pk.has(e.t));keep(CASES,c=>!pk.has(c.t));if(window.MAXIMS)keep(MAXIMS,x=>!pk.has(x.t));if(window.ESSAYS)keep(ESSAYS,e=>!e.t.some(t=>pk.has(t)));}
const save=()=>{store.set("srs",srs);store.set("fix",fix);store.set("stats",stats);store.set("read2",read);store.set("sx",sxdone);store.set("buried",buried);};

// ---------- topics / cases ----------
const TOPIC={},TOPIC_NAME={};TOPICS.forEach(t=>{TOPIC[t.k]=t;TOPIC_NAME[t.k]=t.n;});
const SEC_OF={};TOPICS.forEach(t=>t.sec.forEach((s,i)=>SEC_OF[s.id]={t,s,i}));
const chProg=t=>{const n=t.sec.length,r=t.sec.filter(s=>read[s.id]).length;return{n,r,p:n?r/n:0};};
const ART_TOPIC={"1":"intro","2":"a2","3":"a3","4":"a4a","5":"a5","6":"a6","7":"a7","8":"a8","9":"a9","10":"a10","11":"a11","12":"a12","13":"a13","14":"a14","15":"a15","16":"a16","17":"a16","18":"a16","19":"a16","20":"a16","48":"cx"};
for(let i=89;i<=99;i++)ART_TOPIC[i]="a89";for(let i=100;i<=113;i++)ART_TOPIC[i]="a100";
const CASE={};CASES.forEach(c=>CASE[c.id]=c);
const SHORT={bull:"Bull",vanwilsem:"Van Wilsem",wongcheng:"Wong Cheng",lookchaw:"Look Chaw",ahsing:"Ah Sing",lollo:"Lol-lo",ahchong:"Ah Chong",oanis:"Oanis",magsumbol:"Magsumbol",gervero:"Gervero",iligan:"Iligan",mananquil:"Mananquil",brobst:"Brobst",garcia:"Garcia",balmores:"Balmores",intod:"Intod",domasian:"Domasian",jacinto:"Jacinto",eduave:"Eduave",orita:"Orita",campuhan:"Campuhan",adiao:"Adiao",valenzuela:"Valenzuela",lamahang:"Lamahang",salvilla:"Salvilla",borinaga:"Borinaga",sypio:"Sy Pio",ravelo:"Ravelo",kalalo:"Kalalo",boholst:"Boholst-Caballero",alconga:"Alconga",mack:"Mack",sumicad:"Sumicad",genosa:"Genosa",luague:"Luague",delacruz:"De la Cruz",jaurigue:"Jaurigue",apolinar:"Apolinar",bumanglag:"Bumanglag",narvaez:"Narvaez",chuahiong:"Chua Hiong",pelayo:"Pelayo",esmedia:"Esmedia",normahernandez:"Norma Hernandez",dudley:"Dudley",ty:"Ty",delima:"Delima",belbes:"Belbes",beronilla:"Beronilla",agao:"Agao"};
Object.assign(SHORT,window.SHORT_FIN||{});
const BY_SHORT={};Object.entries(SHORT).forEach(([id,s])=>BY_SHORT[s.toLowerCase()]=id);
const HC={g:"Liable / conviction",r:"Acquitted / justified",y:"Modified (crime, stage or circumstance)",b:"Principle"};
// Line icons for the case picture hooks (24×24, stroke = currentColor).
const ICONS={
 ship:'<path d="M3 15h18l-3 5H6z"/><path d="M6 15V9h12v6M12 9V4M9 6h6"/>',
 boat:'<path d="M2 14h20l-4 5H6z"/><path d="M12 14V3l6 9h-6"/>',
 knife:'<path d="M4 20l5-5"/><path d="M9 15l10-11c1 4-2 9-7 13z"/>',
 bolo:'<path d="M4 20l4-4"/><path d="M8 16c3-6 8-10 13-12-1 6-6 11-11 14z"/>',
 gun:'<path d="M3 8h17v4H10l-1 3H6l1-3H3z"/><path d="M8 12v6h-3"/>',
 fist:'<path d="M7 10V7a1.5 1.5 0 0 1 3 0v3M10 9V6a1.5 1.5 0 0 1 3 0v3M13 9V7a1.5 1.5 0 0 1 3 0v3"/><path d="M16 10a1.5 1.5 0 0 1 3 0v3a7 7 0 0 1-7 7h-1a6 6 0 0 1-6-6v-2a2 2 0 0 1 2-2h4"/>',
 fire:'<path d="M12 21c-4 0-7-3-6-7 1-3 3-4 3-8 3 2 4 4 4 6 1-1 2-2 2-4 2 2 3 4 3 6 0 4-3 7-6 7z"/>',
 peso:'<path d="M8 20V4h5a4 4 0 0 1 0 8H8"/><path d="M5 7h13M5 10h13"/>',
 check:'<rect x="2" y="6" width="20" height="12" rx="2"/><path d="M6 14h6M6 10h3M15 13l2 2 3-4"/>',
 doc:'<path d="M6 3h9l4 4v14H6z"/><path d="M15 3v4h4M9 12h7M9 16h7"/>',
 house:'<path d="M3 11l9-7 9 7"/><path d="M5 10v10h14V10"/><path d="M10 20v-5h4v5"/>',
 car:'<path d="M3 16v-4l3-5h9l4 5h2v4z"/><circle cx="7" cy="17" r="2"/><circle cx="17" cy="17" r="2"/>',
 train:'<rect x="5" y="3" width="14" height="14" rx="3"/><path d="M5 10h14M8 21l2-4M16 21l-2-4"/><circle cx="9" cy="13.5" r=".8"/><circle cx="15" cy="13.5" r=".8"/>',
 bed:'<path d="M3 18V7M3 14h18v4M21 14v-3a3 3 0 0 0-3-3h-7v6"/><circle cx="7" cy="11" r="2"/>',
 tree:'<path d="M12 21V9"/><path d="M12 9c-3-3-7-2-9 0 3-4 6-5 9-3 3-2 6-1 9 3-2-2-6-3-9 0z"/><path d="M12 6c0-2 1-3 2-3"/>',
 child:'<circle cx="12" cy="6" r="3"/><path d="M12 9v7M8 12h8M9 21l3-5 3 5"/>',
 heart:'<path d="M12 20s-8-5-8-11a4 4 0 0 1 8-1 4 4 0 0 1 8 1c0 6-8 11-8 11z"/>',
 grave:'<path d="M6 21V9a6 6 0 0 1 12 0v12"/><path d="M3 21h18M12 9v6M9.5 11.5h5"/>',
 ticket:'<path d="M3 7h18v3a2 2 0 0 0 0 4v3H3v-3a2 2 0 0 0 0-4z"/><path d="M14 7v10" stroke-dasharray="2 2"/>',
 shield:'<path d="M12 3l8 3v6c0 5-4 8-8 9-4-1-8-4-8-9V6z"/>',
 gavel:'<path d="M14 4l6 6M11 7l6 6M12.5 5.5l-4 4M17 10l-4 4M10.5 11.5L4 18"/><path d="M3 21h10"/>',
 eye:'<path d="M2 12s4-7 10-7 10 7 10 7-4 7-10 7S2 12 2 12z"/><circle cx="12" cy="12" r="3"/>',
 moon:'<path d="M20 15A8 8 0 1 1 9 4a7 7 0 0 0 11 11z"/>',
 chain:'<path d="M10 14a4 4 0 0 1 0-6l2-2a4 4 0 0 1 6 6l-1 1"/><path d="M14 10a4 4 0 0 1 0 6l-2 2a4 4 0 0 1-6-6l1-1"/>',
 lock:'<rect x="5" y="11" width="14" height="10" rx="2"/><path d="M8 11V7a4 4 0 0 1 8 0v4"/>',
 smoke:'<path d="M3 15h12v3H3z"/><path d="M15 16.5h4l2-2"/><path d="M7 12c0-2 2-2 2-4s-2-2-2-4M11 12c0-2 2-2 2-4"/>',
 cow:'<path d="M5 9h12l2 3v4h-2M5 9l-2-3M5 9v8M8 17v3M15 17v3M5 17h12"/><path d="M17 9l2-3"/>',
 rooster:'<path d="M8 20h7M11 20v-3"/><path d="M7 9a4 4 0 0 1 4-4l1-2 1 2 1-1v3l-3 1 2 3c4-1 7 1 7 5-2-1-4-1-6 1H9a4 4 0 0 1-2-8z"/>',
 speech:'<path d="M4 5h16v11H10l-5 4v-4H4z"/><path d="M8 9h8M8 12h5"/>',
 brain:'<path d="M12 5a3 3 0 0 0-6 1 3 3 0 0 0-2 5 3 3 0 0 0 2 5 3 3 0 0 0 6 2zM12 5a3 3 0 0 1 6 1 3 3 0 0 1 2 5 3 3 0 0 1-2 5 3 3 0 0 1-6 2z"/>',
 hammer:'<path d="M5 20l9-9"/><path d="M12 5l3-2 6 6-2 3-3-1-3-3z"/>',
 clock:'<circle cx="12" cy="12" r="9"/><path d="M12 7v5l3 2"/>',
 rope:'<path d="M12 2v8"/><circle cx="12" cy="15" r="5"/><path d="M9.5 5l5 1.5M9.5 8l5 1.5"/>',
 scale:'<path d="M12 4v17M7 21h10M4 7h16"/><path d="M6 7l-3 6a3 3 0 0 0 6 0zM18 7l-3 6a3 3 0 0 0 6 0z"/>',
 leaf:'<path d="M5 19c0-9 6-14 15-14 0 9-5 15-14 15"/><path d="M5 19L14 10"/>',
 bottle:'<path d="M10 3h4v4l2 3v10a1 1 0 0 1-1 1H9a1 1 0 0 1-1-1V10l2-3z"/><path d="M8 13h8"/>',
 stone:'<path d="M4 16l2-7 6-4 7 3 2 7-5 4H8z"/>',
 cuffs:'<circle cx="7" cy="15" r="4"/><circle cx="17" cy="15" r="4"/><path d="M10 12l2-6 2 6M7 11V8M17 11V8"/>'
};
const picHook=(id,cls="")=>{const p=window.PICS&&PICS[id];if(!p)return"";return `<div class="pic-hook ${cls}"><svg viewBox="0 0 24 24" aria-hidden="true" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round">${ICONS[p[0]]||ICONS.doc}</svg><span>${p[1]}</span></div>`;};
const hook=c=>`<span class="hk hk-${c.hc}" title="${HC[c.hc]}">${esc(c.h)}</span>`;
// where each case is discussed in the textbook
const CASE_SEC={};TOPICS.forEach(t=>t.sec.forEach(s=>s.b.forEach(b=>{if(b.k==="case"&&!CASE_SEC[b.id])CASE_SEC[b.id]=s.id;})));

// ---------- cards ----------
const CARDS={},DECK={codal:[],elements:[],cases:[],latin:[]};
CODAL.forEach(ar=>ar.p.forEach((para,pi)=>{let bi=0;para.replace(/\[\[(.+?)\]\]/g,()=>{const id=`c-${ar.a}-${pi}-${bi}`;CARDS[id]={id,deck:"codal",art:ar.a,t:ART_TOPIC[ar.a],ar,pi,bi};DECK.codal.push(id);bi++;return"";});}));
ELEMENTS.forEach(L=>L.i.forEach((_,ii)=>{const id=`e-${L.id}-${ii}`;CARDS[id]={id,deck:"elements",t:L.t,L,ii};DECK.elements.push(id);}));
const DIRS={cr:"Case → doctrine",fc:"Facts → case",dc:"Doctrine → case",fr:"Facts → ruling & why"};
CASES.forEach(c=>Object.keys(DIRS).forEach(d=>{const id=`k-${c.id}-${d}`;CARDS[id]={id,deck:"cases",t:c.t,c,dir:d};DECK.cases.push(id);}));
MAXIMS.forEach(x=>["lm","ml"].forEach(d=>{const id=`l-${x.id}-${d}`;CARDS[id]={id,deck:"latin",t:x.t,x,dir:d};DECK.latin.push(id);}));
const maximCard=x=>`<div class="mx-card"><div class="mx-la">${x.la}${x.sp?' <span class="mx-sp">Spanish</span>':""}</div><div class="mx-lit">“${x.lit.replace(/^“|”$/g,"")}”</div><div class="mx-m"><span class="lbl">Meaning</span> ${x.m}</div><div class="mx-app"><span class="lbl">Application</span> ${x.app}</div></div>`;

// ---------- SRS ----------
const now=()=>Date.now(),DAY=864e5;
const isDue=id=>{const s=srs[id];return s&&s.due<=now();};
function grade(id,g){
  const s=srs[id]||{ivl:0,ease:2.3,reps:0,due:0};
  if(g===1){s.ivl=0;s.ease=Math.max(1.3,s.ease-.2);s.due=now()+2*6e4;s.lapses=(s.lapses||0)+1;}
  else if(g===2){s.ivl=Math.max(.3,s.ivl*1.2);s.ease=Math.max(1.3,s.ease-.15);}
  else if(g===3){s.ivl=s.reps===0?.5:Math.max(1,s.ivl*s.ease);}
  else{s.ivl=s.reps===0?2:s.ivl*s.ease*1.4;s.ease=Math.min(2.8,s.ease+.15);}
  s.ivl=Math.min(s.ivl,4);if(g>1)s.due=now()+s.ivl*DAY;s.reps++;srs[id]=s;
  if(g===1)fix[id]=0;else if(id in fix&&g>=3){fix[id]++;if(fix[id]>=2)delete fix[id];}
  stats.rev++;const dk=new Date().toDateString();stats.days[dk]=(stats.days[dk]||0)+1;
  if(g>=3){stats.streak++;stats.best=Math.max(stats.best,stats.streak);}else stats.streak=0;
  save();
}
function buildRound(ids,n=20){
  ids=ids.filter(i=>!buried[i]);
  const due=ids.filter(isDue).sort((a,b)=>srs[a].due-srs[b].due),fresh=ids.filter(i=>!srs[i]),later=ids.filter(i=>srs[i]&&!isDue(i)).sort((a,b)=>srs[a].due-srs[b].due),fx=ids.filter(i=>i in fix);
  return shuffle([...new Set([...fx,...due,...shuffle(fresh),...later])].slice(0,n));
}

// ---------- block rendering ----------
function codalHTML(a,ps){
  const ar=CODAL.find(x=>x.a===a);if(!ar)return"";
  const idx=ps&&ps.length?ps:ar.p.map((_,i)=>i);
  const label=ps&&ps.length&&!(ps.length===1&&ps[0]===0)?`Art. ${a}${ps.filter(i=>i>0).length&&a!=="3"&&a!=="6"&&a!=="8"&&a!=="9"&&a!=="5"?"("+ps.filter(i=>i>0).join(", ")+")":""}`:`Art. ${a}`;
  return `<div class="tb-codal"><div class="tb-codal-h"><span class="mono">Codal</span><span class="tb-codal-t">${label}. ${esc(ar.t)}</span></div>${idx.map(i=>`<p>${ar.p[i].replace(/\[\[(.+?)\]\]/g,'<span class="key">$1</span>')}</p>`).join("")}${ar.n&&(!ps||ps.includes(ar.np??2))?`<div class="tb-codal-n">⚠ ${ar.n}</div>`:""}</div>`;
}
const linkCases=html=>html.replace(/<i>([^<]+)<\/i>/g,(m,t)=>{const id=BY_SHORT[t.trim().toLowerCase()];return id?`<i class="cl" data-case="${id}">${t}</i>`:m;});
function caseCard(id,why){
  const c=CASE[id];if(!c)return"";
  return `<article class="tb-case hc-${c.hc}"><div class="tb-case-h"><span class="tb-case-tag">Case</span><button class="tb-case-n" data-case="${id}">${esc(c.n)}</button>${hook(c)}<span class="tb-case-c">${esc(c.c)}</span></div>
  ${picHook(id)}
  ${why?`<div class="tb-case-why">${why}</div>`:""}
  <div class="tb-case-b"><div class="tb-case-f"><span class="lbl">Facts</span> ${c.f}</div>
  <div class="tb-case-r"><span class="lbl">Held</span> ${c.r}</div>
  <div class="tb-case-w"><span class="lbl">Why</span> ${c.w}</div>
  <div class="tb-case-d"><span class="lbl">Doctrine</span> ${c.d}</div>
  ${c.k&&c.k.length?`<details class="tb-nits"><summary>Recit nitpicks (${c.k.length})</summary><ul>${c.k.map(x=>`<li>${x}</li>`).join("")}</ul></details>`:""}
  ${c.x?`<div class="tb-flag">⚠ ${c.x}</div>`:""}</div></article>`;
}
function gateHTML(gid){const G=GATES[gid];if(!G)return"";return `<div class="gt" data-gate="${gid}"><div class="gt-h"><span class="mono">Decision gate</span><b>${G.n}</b></div><div class="gt-body"></div></div>`;}
function runGate(el){
  const G=GATES[el.dataset.gate],body=$(".gt-body",el),path=[];
  function show(id){const nd=G.nodes[id];body.innerHTML=`${path.length?`<div class="gt-path">${path.join(" → ")}</div>`:""}<div class="gt-q">${nd.q}</div><div class="cd-row"><button class="cd-btn sm pri" data-a="y">Yes</button><button class="cd-btn sm" data-a="n">No</button>${path.length?'<button class="cd-btn sm ghost" data-a="r">Restart</button>':""}</div>`;
    body.onclick=e=>{const a=e.target.dataset.a;if(!a)return;if(a==="r"){path.length=0;return show(G.start);}const nx=nd[a];path.push(a==="y"?"Yes":"No");if(typeof nx==="string")show(nx);else end(nx);};}
  function end(x){const tone={g:"t-green",r:"t-red",y:"t-gold",b:"t-blue"}[x.tone]||"t-blue";body.innerHTML=`<div class="gt-path">${path.join(" → ")}</div><div class="gt-end ${tone}">${x.end}</div><div class="cd-row" style="margin-top:8px"><button class="cd-btn sm ghost" data-a="r">Restart</button></div>`;body.onclick=e=>{if(e.target.dataset.a==="r"){path.length=0;show(G.start);}};}
  show(G.start);
}
function vizHTML(id){const v=VIZ[id];if(!v)return"";return `<div class="vz-wrap" data-viz="${id}">${typeof v==="function"?v():v.html()}</div>`;}
// "Check yourself" self-ratings, kept on this device, keyed by a hash of the question
const CYS=store.get("cy",{});
function cyKey(q){let h=0;for(let i=0;i<q.length;i++)h=(h*31+q.charCodeAt(i))|0;return (h>>>0).toString(36);}
function cyTally(items){const n=items.length,ok=items.filter(([q])=>CYS[cyKey(q)]==="ok").length,miss=items.filter(([q])=>CYS[cyKey(q)]==="miss").length;return ok||miss?`${ok} of ${n} got${miss?` · ${miss} to redo`:""}`:`${n} question${n>1?"s":""}`;}
function cyRefresh(box){const lis=$$("li[data-cyk]",box),n=lis.length,ok=lis.filter(l=>l.classList.contains("ok")).length,miss=lis.filter(l=>l.classList.contains("miss")).length;const el=$(".cy-n",box);if(el)el.textContent=ok||miss?`${ok} of ${n} got${miss?` · ${miss} to redo`:""}`:`${n} question${n>1?"s":""}`;const all=$(".cy-all",box);if(all)all.textContent=$$("details",box).every(d=>d.open)?"Hide all":"Reveal all";}
const mnHTML=m=>`<details class="tb-mn"><summary><span class="tb-mn-badge" aria-hidden="true">💡</span><span class="tb-mn-k">Memory trick</span><span class="tb-mn-tag">${m.tag}</span><span class="tb-mn-chev" aria-hidden="true"></span></summary><div class="tb-mn-b"><div class="tb-mn-tiles">${m.tiles.map(([ic,w,s])=>`<span class="tb-mn-tile"><i aria-hidden="true">${ic}</i><b>${w}</b><small>${s}</small></span>`).join("")}</div><p class="tb-mn-line">${m.line}</p>${m.extra?`<p class="tb-mn-x">${m.extra}</p>`:""}</div></details>`;
function block(b){
  switch(b.k){
   case"p":return `<p>${b.x}</p>`;
   case"key":return `<aside class="tb-call c-key"><div class="tb-call-t">${b.t.startsWith("★")?`<span class="star">★</span>${b.t.slice(1)}`:b.t}</div><div>${b.x}</div></aside>`;
   case"trap":return `<aside class="tb-call c-trap"><div class="tb-call-t">⚠ ${b.t}</div><div>${b.x}</div></aside>`;
   case"dist":return `<aside class="tb-call c-dist"><div class="tb-call-t">⇄ ${b.t}</div><div>${b.x}</div></aside>`;
   case"ex":return `<aside class="tb-call c-ex"><div class="tb-call-t">✎ ${b.t}</div><div>${b.x}</div></aside>`;
   case"case":return caseCard(b.id,b.why);
   case"viz":return vizHTML(b.id);
   case"codal":return codalHTML(b.a,b.ps);
   case"req":return `<div class="tb-req"><div class="tb-req-t">${b.t}</div><ol>${b.items.map(([n,g])=>`<li><div class="n">${n}</div>${g?`<div class="g">${g}</div>`:""}</li>`).join("")}</ol></div>`;
   case"ul":return `<ul class="tb-ul">${b.x.map(x=>`<li>${x}</li>`).join("")}</ul>`;
   case"tbl":return `<div class="tblw"><table class="tb-t"><thead><tr>${b.head.map(h=>`<th>${h}</th>`).join("")}</tr></thead><tbody>${b.rows.map(r=>`<tr>${r.map(c=>`<td>${c}</td>`).join("")}</tr>`).join("")}</tbody></table></div>`;
   case"exam":return `<div class="tb-exam"><div class="mono">On the exam, write</div><div>${b.x}</div></div>`;
   case"drill":return `<div class="tb-drill"><div class="tb-drill-t">Change one fact <span class="cd-muted">tap to reveal</span></div>${b.x.map(([q,a])=>`<details><summary>${q}</summary><div class="ans">${a}</div></details>`).join("")}</div>`;
   case"mt":{const L=b.head.map(h=>h.replace(/<[^>]+>/g,"").replace(/"/g,"&quot;")),num=L[0]==="¶",cmp=!L[0];
     const yn=c=>String(c).replace(/^(Yes|No|None)(?=$|[,.;:])/,m=>`<span class="yn ${m==="Yes"?"yn-y":"yn-n"}">${m}</span>`);
     const cell=(c,j)=>num&&j===0?`<td class="mt-num">${c}</td>`:j===(num?1:0)?`<th scope="row" class="mt-rh">${c}</th>`:`<td data-l="${L[j]}">${yn(c)}</td>`;
     return `<figure class="tb-mt${cmp?" mt-cmp":""}${num?" mt-n":""}"><figcaption class="tb-mt-h"><span class="tb-mt-t">${b.t}</span>${b.src?`<span class="src-tag">${b.src}</span>`:""}</figcaption><div class="tblw"><table class="tb-t mt-t"><colgroup>${L.map((h,j)=>`<col${num&&j===0?' class="c-num"':j===(num?1:0)?' class="c-rh"':""}>`).join("")}</colgroup><thead><tr>${b.head.map(h=>`<th scope="col">${h}</th>`).join("")}</tr></thead><tbody>${b.rows.map(r=>`<tr>${r.map(cell).join("")}</tr>`).join("")}</tbody></table></div>${b.note?`<div class="tb-mt-n"><span class="tb-mt-nl">Note</span>${b.note}</div>`:""}${b.mn?mnHTML(b.mn):""}</figure>`;}
   case"cy":{const n=b.items.length;return `<section class="cy"><header class="cy-h"><span class="cy-ic" aria-hidden="true">?</span><div class="cy-hd"><div class="cy-t">Check yourself</div><div class="cy-sub">Answer in your head, then tap</div></div><div class="cy-meta">${b.src?`<span class="src-tag">${b.src}</span>`:""}<span class="cy-n" data-n="${n}">${cyTally(b.items)}</span>${n>1?`<button type="button" class="cy-all">Reveal all</button>`:""}</div></header>
     <ol class="cy-list">${b.items.map(([q,a],i)=>{const k=cyKey(q),v=CYS[k]||"";return `<li class="${v}" data-cyk="${k}"><details class="cy-q"><summary><span class="cy-num">${i+1}</span><span class="cy-qt">${q}</span><span class="cy-chev" aria-hidden="true"></span></summary><div class="cy-a"><div class="cy-al">Answer</div><div class="cy-ax">${a}</div><div class="cy-rate"><span>How did you do?</span><button type="button" data-cyr="ok" class="${v==="ok"?"on":""}">✓ Got it</button><button type="button" data-cyr="miss" class="${v==="miss"?"on":""}">✗ Missed it</button></div></div></details></li>`;}).join("")}</ol></section>`;}
   case"cov":return `<aside class="tb-call c-cov"><div class="tb-call-t">◌ Coverage</div><div>${b.x}</div></aside>`;
   case"gate":return gateHTML(b.id);
   case"wi":return wiHTML(b);
   case"maxims":return `<div class="mx-grid">${MAXIMS.filter(x=>x.g===b.g).map(maximCard).join("")}</div>`;
  }return"";
}

// ---------- case modal ----------
function openCase(id){
  const c=CASE[id];if(!c)return;const sec=CASE_SEC[id]&&SEC_OF[CASE_SEC[id]];
  const bg=document.createElement("div");bg.className="md-bg";
  bg.innerHTML=`<div class="md" role="dialog" aria-label="${esc(c.n)}" data-ffcase="${id}"><div class="cd-row" style="justify-content:space-between"><span class="mono">${esc(TOPIC_NAME[c.t]||"")} · ${esc(c.g||"")}</span><button class="cd-ic" data-x aria-label="Close">✕</button></div>${caseCard(id)}
  ${sec?`<button class="cd-btn sm" data-goto="${sec.s.id}">Read it in context: ${esc(sec.t.n)} → ${esc(sec.s.t)}</button>`:""}</div>`;
  bg.addEventListener("click",e=>{if(e.target===bg||e.target.hasAttribute("data-x")){bg.remove();return;}const g=e.target.closest("[data-goto]");if(g){bg.remove();openSec(g.dataset.goto);}});
  document.body.appendChild(bg);ffAfterGo();
}
// ---------- "Which is it?" decks: answer the top card and the deck moves on ----------
const wiItems=b=>{const k=Object.keys(window.WI_MORE||{}).find(x=>b.q.startsWith(x));return [{q:b.q,a:b.a,why:b.why,o:b.o}].concat(((k&&WI_MORE[k])||[]).map(([q,a,why,o])=>({q,a,why,o:o||b.o})));};
function wiHTML(b){
  const it=wiItems(b),n=it.length;
  return `<div class="wi" data-n="${n}" data-left="${Math.min(2,n-1)}"><div class="wi-h"><span class="mono">Which is it?</span><span class="wi-pips" aria-hidden="true">${it.map((_,i)=>`<i class="${i?"":"cur"}"></i>`).join("")}</span><span class="wi-pos" aria-live="polite">1 / ${n}</span></div>
   <div class="wi-deck">${it.map((x,i)=>`<div class="wi-s${i?"":" on"}${i>2?" far":""}" data-i="${i}" data-a="${x.a}" style="--d:${i}"><div class="wi-q">${x.q}</div><div class="wi-o">${x.o.map((o,j)=>`<button class="wi-b" data-i="${j}">${o}</button>`).join("")}</div>
    <div class="wi-why" hidden><b class="wi-v"></b> ${x.why}</div><div class="wi-nx" hidden><span class="wi-auto" title="Moving on. Tap the card to stay."><i></i></span><button class="wi-next">${i<n-1?"Next situation →":"See your score →"}</button></div></div>`).join("")}
    <div class="wi-end" hidden><div class="wi-score"><b></b><span></span></div><ol class="wi-rev"></ol><button class="wi-again">↻ Play again</button></div></div></div>`;
}
function wiLayout(w){
  // freeze the deck's and the leaving card's heights so nothing jumps, then glide the deck to its new height
  const deck=$(".wi-deck",w),h0=deck.offsetHeight,out=$(".wi-s.on",w),still=matchMedia("(prefers-reduced-motion:reduce)").matches;
  if(out)out.style.height=out.offsetHeight+"px";
  const cards=$$(".wi-s",w),cur=+(w.dataset.cur||0);
  cards.forEach((c,i)=>{c.classList.toggle("on",i===cur);c.classList.toggle("gone",i<cur);c.classList.toggle("far",i-cur>2);c.style.setProperty("--d",i-cur);});
  const pos=$(".wi-pos",w);if(pos)pos.textContent=cur<cards.length?`${cur+1} / ${cards.length}`:"Done";
  $$(".wi-pips i",w).forEach((p,i)=>p.classList.toggle("cur",i===cur));
  w.dataset.left=Math.max(0,Math.min(2,cards.length-cur-1));
  if(cards[cur])cards[cur].style.height="";
  clearTimeout(deck._t);deck.style.transition="none";deck.style.height="";const h1=deck.offsetHeight;
  if(!still&&h0&&Math.abs(h1-h0)>2){deck.style.height=h0+"px";void deck.offsetHeight;deck.style.transition="height .5s cubic-bezier(.22,.9,.24,1)";deck.style.height=h1+"px";}
  deck._t=setTimeout(()=>{deck.style.transition="";deck.style.height="";cards.forEach(c=>{if(!c.classList.contains("on"))c.style.height="";});},560);
  clearTimeout(w._cl);w._cl=setTimeout(()=>typeof cmLayout==="function"&&cmLayout(),420);
}
function wiShow(card){const w=card.closest(".wi");clearTimeout(w._t);w.dataset.cur=card.dataset.i;$(".wi-end",w).hidden=true;w.classList.remove("ended");wiLayout(w);}
function wiNext(w){
  clearTimeout(w._t);w._t=0;const cards=$$(".wi-s",w),cur=+(w.dataset.cur||0)+1;
  if(cur<cards.length){w.dataset.cur=cur;wiLayout(w);return;}
  w.dataset.cur=cards.length;w.classList.add("ended");wiLayout(w);
  const ok=cards.filter(c=>c.dataset.res==="1").length,done=cards.filter(c=>c.dataset.res).length,end=$(".wi-end",w);
  $(".wi-score b",end).textContent=`${ok} of ${cards.length}`;
  $(".wi-score span",end).textContent=ok===cards.length?"Clean sweep.":done<cards.length?"Some cards were skipped.":ok>=cards.length-1?"Nearly perfect. Tap a card to read it again.":"Tap a miss to read the reason again.";
  $(".wi-rev",end).innerHTML=cards.map((c,i)=>{const r=c.dataset.res,rt=$(".wi-b.right",c)||$$(".wi-b",c)[+c.dataset.a];
    return `<li class="${r==="1"?"ok":r==="0"?"no":"sk"}"><button data-wigo="${i}"><span class="wi-rk">${r==="1"?"✓":r==="0"?"✗":"–"}</span><span class="wi-rq">${(q=>{$$("mark.hl",q).forEach(m=>m.replaceWith(...m.childNodes));return q.innerHTML;})($(".wi-q",c).cloneNode(true))}</span><small>${rt?rt.textContent:""}</small></button></li>`;}).join("");
  end.hidden=false;
}
document.addEventListener("click",e=>{
  const w=e.target.closest(".wi");if(!w)return;
  if(e.target.closest(".wi-next")){wiNext(w);return;}
  if(e.target.closest(".wi-again")){clearTimeout(w._t);w._t=0;
    $$(".wi-s",w).forEach(c=>{c.removeAttribute("data-res");c.classList.remove("done","good","bad","timing","held");$$(".wi-b",c).forEach(x=>{x.className="wi-b";x.disabled=false;});$(".wi-why",c).hidden=true;$(".wi-nx",c).hidden=true;});
    $$(".wi-pips i",w).forEach(p=>p.className="");w.dataset.cur=0;w.classList.remove("ended");$(".wi-end",w).hidden=true;wiLayout(w);return;}
  const g=e.target.closest("[data-wigo]");if(g){const c=$$(".wi-s",w)[+g.dataset.wigo];if(c)wiShow(c);return;}
  const card=e.target.closest(".wi-s.on");if(!card)return;
  const btn=e.target.closest(".wi-b");
  if(!btn){if(card.classList.contains("timing")){clearTimeout(w._t);w._t=0;card.classList.remove("timing");card.classList.add("held");}return;}
  if(card.classList.contains("done"))return;
  const ok=+btn.dataset.i===+card.dataset.a,i=+card.dataset.i;
  card.classList.add("done",ok?"good":"bad");card.dataset.res=ok?"1":"0";
  $$(".wi-b",card).forEach(x=>{x.disabled=true;if(+x.dataset.i===+card.dataset.a)x.classList.add("right");});if(!ok)btn.classList.add("wrong");
  $(".wi-v",card).textContent=ok?"Right.":"Not quite.";$(".wi-why",card).hidden=false;$(".wi-nx",card).hidden=false;
  const pip=$$(".wi-pips i",w)[i];if(pip)pip.classList.add(ok?"ok":"no");
  wiLayout(w);
  if(ok&&!matchMedia("(prefers-reduced-motion: reduce)").matches){card.classList.add("timing");w._t=setTimeout(()=>{w._t=0;if(card.classList.contains("on"))wiNext(w);},3400);}
});
addEventListener("resize",()=>$$(".wi").forEach(w=>{if(!w.classList.contains("ended"))wiLayout(w);}));
document.addEventListener("click",e=>{const t=e.target.closest("[data-case]");if(t&&!t.closest(".md")){e.preventDefault();openCase(t.dataset.case);}});

// ---------- navigation ----------
const V={};let tab=store.get("tab","today");
function go(t,arg){tab=t;store.set("tab",t);$$(".cd-tab").forEach(b=>b.classList.toggle("on",b.dataset.tab===t));const m=$("main");m.innerHTML="";m.className="v-"+t;V[t](m,arg);if(!(t==="review"&&arg&&arg.sec))window.scrollTo(0,0);ffAfterGo();rbSync();}
function openSec(secId,hl){const o=SEC_OF[secId];if(!o)return;go("review",{ch:o.t.k,sec:secId,hl});}

// ---------- TODAY ----------
const PLAN=[
{d:"2026-11-29",lbl:"Sun 29 Nov",x:"Chapter 14, <b>Art. 12</b> (19 cases, with instigation and entrapment). Codal cloze: Art. 12. Elements: the Art. 12 requisites.",ch:"a12"},
{d:"2026-11-30",lbl:"Mon 30 Nov",x:"Chapter 15, <b>Art. 13</b> (8 cases). Learn the pairs: Ural vs. Leonor, Ampar vs. Pajares, Hicks vs. De la Cruz.",ch:"a13"},
{d:"2026-12-01",lbl:"Tue 1 Dec",x:"Chapters 16–17, <b>Arts. 14–15</b> (8 cases). Dwelling exceptions, nighttime, treachery, intoxication. Codal cloze: Art. 14.",ch:"a14"},
{d:"2026-12-02",lbl:"Wed 2 Dec",x:"Chapter 18, <b>Arts. 16–20</b> (10 cases): conspiracy, the three kinds of principals, accomplices, accessories and Art. 20.",ch:"a16"},
{d:"2026-12-03",lbl:"Thu 3 Dec",x:"Chapters 19–20: <b>complex and continued crimes</b> and application of penalties (8 cases). Skip if you hide the penalties chapters.",ch:"cx"},
{d:"2026-12-04",lbl:"Fri 4 Dec",x:"Chapters 21–25: children in conflict with the law, death penalty, probation, then <b>extinction (Arts. 89–99)</b> and <b>civil liability (Arts. 100–113)</b>. Learn the Bayotas rules.",ch:"a89"},
{d:"2026-12-05",lbl:"Sat 5 Dec",x:"Cumulative review, part 1: Chapters 1–8 (readings, Arts. 1–6). Cases drill on the midterm cases.",ch:"a2"},
{d:"2026-12-06",lbl:"Sun 6 Dec",x:"Cumulative review, part 2: Chapters 9–13 (Arts. 7–11). Redo Mock A under time.",ch:"a11"},
{d:"2026-12-07",lbl:"Mon 7 Dec",x:"<b>Final mock C, problems 1–5</b>, 18 minutes each, IRAC, right-hand pages only. Check against the model answers.",go:"samplex"},
{d:"2026-12-08",lbl:"Tue 8 Dec",x:"<b>Final mock C, problems 6–10 and both objective questions.</b> Add every missed point to the fix list.",go:"samplex"},
{d:"2026-12-09",lbl:"Wed 9 Dec",x:"Codal cloze, word for word: Arts. 12–20, then Arts. 89–113. Requisites tab: all finals lists.",go:"reqs"},
{d:"2026-12-10",lbl:"Thu 10 Dec",x:"Cases drill on the finals cases (Facts → ruling & why). Clear the fix list.",go:"cases"},
{d:"2026-12-11",lbl:"Fri 11 Dec",x:"Redo Mock B; the confusable pairs in Chapter 0; Latin maxims (Appendix A), including the new finals terms.",ch:"method"},
{d:"2026-12-12",lbl:"Sat 12 Dec",x:"<b>Full timed run</b>: 10 questions (8 problems + 2 objective) in 3 hours, mixing Mocks A, B and C. Then review only what you missed.",go:"samplex"},
{d:"2026-12-13",lbl:"Sun 13 Dec",x:"Light day: fix list, Requisites tab, case hooks, the all topics cram sheet. Pack the exam kit. Sleep early.",go:"reqs"},
{d:"2026-12-14",lbl:"Mon 14 Dec",x:"Morning: fix list → requisites of Arts. 11–14 and 17–19 → the Bayotas rules. Bring the kit. <b>Exam 2:00–5:00 p.m.</b> About 18 minutes per question; do the objective questions first.",ch:"method"}];
function cdText(){const ms=EXAM-now();if(ms<=0)return ms>-3*36e5?"Exam in progress":"Exam done";const s=Math.floor(ms/1000),d=Math.floor(s/86400),h=Math.floor(s%86400/3600),m=Math.floor(s%3600/60),x=s%60,p=n=>String(n).padStart(2,"0");return `${d?d+"d ":""}${h}h ${p(m)}m ${p(x)}s`;}
function countdown(){return EXAM-now()<=0?`<b class="js-cd">${cdText()}</b>`:`<b class="js-cd">${cdText()}</b> to the final`;}
V.today=m=>{
  const all=Object.keys(CARDS),seen=all.filter(i=>srs[i]).length,due=all.filter(i=>isDue(i)&&!buried[i]).length,fx=Object.keys(fix).filter(i=>!buried[i]).length,nb=Object.keys(buried).length;
  const todayKey=new Date().toLocaleDateString("en-CA",{timeZone:"Asia/Manila"});
  const totalSec=TOPICS.reduce((n,t)=>n+t.sec.length,0),readSec=Object.keys(read).filter(k=>read[k]&&SEC_OF[k]).length;
  const last=store.get("lastSec",null);const lastO=last&&SEC_OF[last];
  const deckStat=d=>`${DECK[d].filter(i=>srs[i]).length}/${DECK[d].length}`;
  const sxMiss=Object.entries(sxdone).filter(([,v])=>v==="miss").map(([k])=>k);
  m.innerHTML=`<section class="hero"><div class="hero-in"><div class="mono hero-k">Criminal Law 1 · Prof. Gutierrez · Final</div>
  <h1>Your Crim 1 textbook, Arts. 1–113</h1><p class="hero-p">Every article explained from the codal and Reyes, with each syllabus case placed where its doctrine is taught, plus drills to make it stick. Monday, 14 December, 2:00–5:00 p.m.<span class="cd-cdw"> · ${countdown()}</span>.</p>
  <div class="cd-row"><button class="cd-btn pri lg" data-open="${lastO?lastO.s.id:TOPICS[1].sec[0].id}">${lastO?`Continue reading: ${esc(lastO.t.n.split(" · ")[0])} → ${esc(lastO.s.t)}`:"Start reading: Chapter 1"}</button><button class="cd-btn lg" id="start">▶ Drill session</button></div>
  <div class="hero-prog"><div class="pg"><i style="width:${readSec/totalSec*100}%"></i></div><span>${readSec} of ${totalSec} sections read</span></div></div></section>
  <div class="cd-card kit"><div class="cd-row" style="justify-content:space-between"><div><div class="mono">Exam kit · Monday</div><b class="disp" style="font-size:1.1rem">Pack these, then tick them off</b></div><span class="cd-muted" style="font-size:.85rem">10 questions (8 problems + 2 objective) · ~18 min each · IRAC · right-hand pages only</span></div>
  <div class="kit-list">${KIT.map((k,i)=>`<label><input type="checkbox" data-kit="${i}" ${kit[i]?"checked":""}><span>${k}</span></label>`).join("")}</div></div>
  <div class="cd-card cr-card"><div class="cd-row" style="justify-content:space-between;gap:12px"><div><div class="mono">Cram sheets · printable</div><b class="disp" style="font-size:1.1rem">All Topics Cram Sheet${(window.CRAM_PAGES||{})["00-all-topics.pdf"]?` · ${window.CRAM_PAGES["00-all-topics.pdf"]} pages`:""}</b><div class="cd-muted" style="font-size:.85rem">Or one chapter at a time, below.</div></div><div class="cd-row" style="gap:8px"><button class="cd-btn pri" data-cramk="all">🖨 All topics: preview & print</button><button class="cd-btn" data-gocram>All cram sheets →</button></div></div>
  <div style="margin-top:8px">${TOPICS.map(t=>`<button class="cd-chip" data-cramk="${t.k}">${t.num} · ${esc(t.n.split(" · ")[0])}</button>`).join("")}</div></div>
  <h2 class="sec-h">Contents</h2>
  <div class="toc-grid">${TOPICS.map(t=>{const p=chProg(t);return `<button class="toc-card ${p.r===p.n&&p.n?"done":""}" data-ch="${t.k}"><span class="toc-num">${t.num}</span><span class="toc-body"><b>${esc(t.n)}</b><small>${esc(t.s)}</small><span class="pg sm"><i style="width:${p.p*100}%"></i></span><small>${p.r}/${p.n} sections${t.sec.reduce((n,s)=>n+s.b.filter(b=>b.k==="case").length,0)?` · ${t.sec.reduce((n,s)=>n+s.b.filter(b=>b.k==="case").length,0)} case cards`:""}</small></span></button>`;}).join("")}</div>
  <h2 class="sec-h">How to use this desk</h2>
  <div class="how"><div><span>1</span><b>Read</b> a chapter in the Reviewer. The codal comes first, then the explanation, then the cases right where they apply. Mark each section read.</div><div><span>2</span><b>Drill</b> the same day: the Requisites tab for elements, the Quiz for confusable pairs, and the cases for facts → ruling.</div><div><span>3</span><b>Apply</b> in the Quamto tab: write first, then compare with the model answer. Misses go to your redo list.</div></div>
  <div class="cd-grid" style="margin-top:16px">
   <div class="cd-card"><div class="mono">Due now</div><div class="cd-stat">${due}</div><div class="cd-muted">cards across decks</div></div>
   <div class="cd-card"><div class="mono">Fix list</div><div class="cd-stat">${fx}</div><div class="cd-muted">missed; get each right twice</div>${nb?`<div class="cd-muted" style="margin-top:6px;font-size:.85rem">${nb} buried · <button class="cd-btn sm" data-unbury="all">Restore</button></div>`:""}</div>
   <div class="cd-card"><div class="mono">Cards seen</div><div class="cd-stat">${seen}<small>/${all.length}</small></div><div class="cd-muted">latin ${deckStat("latin")} · codal ${deckStat("codal")} · elements ${deckStat("elements")} · cases ${deckStat("cases")}</div></div>
   <div class="cd-card"><div class="mono">Streak</div><div class="cd-stat">${stats.streak}</div><div class="cd-muted">best ${stats.best} · ${stats.rev} reviews</div></div></div>
  ${sxMiss.length?`<div class="cd-card"><div class="mono">Mock problems to redo</div>${sxMiss.map(id=>{const e=ESSAYS.find(x=>x.id===id);return e?`<button class="cd-chip" data-sx="${id}">${esc(e.set)} · ${esc(e.src.split("·")[0])}</button>`:"";}).join("")}</div>`:""}
  <h2 class="sec-h">Study plan</h2><div class="cd-plan">${PLAN.map(p=>`<div class="cd-day ${p.d===todayKey?"today":""}"><b>${p.lbl}${p.d===todayKey?' <span class="today-tag">today</span>':""}</b><div>${p.x} <button class="cd-btn sm" ${p.ch?`data-ch="${p.ch}"`:`data-go="${p.go}"`}>Open</button></div></div>`).join("")}</div>
  <p class="cd-muted legend">Progress is saved in this browser only. Case hooks: <span class="hk hk-g">liable</span> <span class="hk hk-r">acquitted / justified</span> <span class="hk hk-y">modified</span> <span class="hk hk-b">principle</span></p>`;
  $("#start",m).onclick=()=>drill(buildRound(all,25),"Session","today",all);
  m.addEventListener("click",e=>{const u=e.target.closest("[data-unbury]");if(u){buried={};save();go(tab);}});
  m.onchange=e=>{const k=e.target.closest("[data-kit]");if(k){kit[k.dataset.kit]=k.checked;store.set("kit",kit);}};
  m.onclick=e=>{if(e.target.closest("[data-gocram]"))return go("cram");const ck=e.target.closest("[data-cramk]");if(ck)return go("cram",ck.dataset.cramk);const o=e.target.closest("[data-open]");if(o)return openSec(o.dataset.open);const c=e.target.closest("[data-ch]");if(c)return go("review",{ch:c.dataset.ch});const g=e.target.closest("[data-go]");if(g)return go(g.dataset.go);const sx=e.target.closest("[data-sx]");if(sx)go("samplex",sx.dataset.sx);};
};

// ---------- REVIEWER (textbook) ----------
let spy=null;
function secBlock(T,s,i){return `<section class="tb-sec" id="sec-${s.id}" data-sec="${s.id}"><h3 class="tb-sec-h"><span class="tb-sec-n">${T.num}.${i+1}</span><span class="tb-sec-t">${esc(s.t)}</span>${bmBtn(s.id)}</h3>${linkCases(s.b.map(block).join(""))}
   <div class="tb-sec-end"><button class="cd-btn sm ${read[s.id]?"done":""}" data-read="${s.id}">${read[s.id]?"✓ Read":"Mark section read"}</button></div></section>`;}
// clicks shared by the Reviewer and the Bookmarks tab: mark read, check-yourself ratings
function secClicks(e,m){
  const r=e.target.closest("[data-read]");if(r){const id=r.dataset.read;read[id]=!read[id];save();r.classList.toggle("done",!!read[id]);r.textContent=read[id]?"✓ Read":"Mark section read";const a=$(`[data-jump="${id}"]`,m);if(a)a.classList.toggle("rd",!!read[id]);return true;}
  const cyr=e.target.closest("[data-cyr]");if(cyr){const li=cyr.closest("li[data-cyk]"),k=li.dataset.cyk,v=cyr.dataset.cyr;if(CYS[k]===v)delete CYS[k];else CYS[k]=v;store.set("cy",CYS);li.classList.toggle("ok",CYS[k]==="ok");li.classList.toggle("miss",CYS[k]==="miss");$$("[data-cyr]",li).forEach(x=>x.classList.toggle("on",x.dataset.cyr===CYS[k]));cyRefresh(li.closest(".cy"));return true;}
  const cya=e.target.closest(".cy-all");if(cya){const box=cya.closest(".cy"),ds=$$("details",box),open=!ds.every(d=>d.open);ds.forEach(d=>d.open=open);cyRefresh(box);return true;}
  if(e.target.closest("[data-reblur]")){$$(".rc.show",m).forEach(x=>x.classList.remove("show"));return true;}
  return false;}
function chapterHTML(T,ti,p){
  p=p||chProg(T);
  const secHTML=(s,i)=>secBlock(T,s,i);
  return `  <article class="tb" data-ffch="${T.k}">
   <header class="tb-ch"><div class="tb-ch-num">Chapter ${T.num}</div><h2>${esc(T.n)}</h2><div class="tb-ch-sub">${esc(T.s)}</div>
    <div data-hlz="${T.k}__ov"><p class="tb-lead">${linkCases(T.lead)}</p>
    ${T.goals&&T.goals.length?`<div class="tb-goals"><div class="mono">By the end of this chapter you can</div><ul>${T.goals.map(g=>`<li>${g}</li>`).join("")}</ul></div>`:""}</div>
    <div class="tb-ch-tools"><div class="pg"><i style="width:${p.p*100}%"></i></div><span class="cd-muted">${p.r}/${p.n} read</span><button class="cd-btn sm ghost rc-btn" data-recallbtn aria-pressed="${recall}" title="Blur the key terms so you can test yourself as you read">${recallLabel()}</button><button class="cd-btn sm ghost" data-reblur ${recall?"":"hidden"}>Blur again</button><button class="cd-btn sm ghost" data-cram title="One printable page set for this chapter">Cram sheet</button><button class="cd-btn sm ghost" data-cmtog hidden></button><span class="cd-muted" data-rccount></span></div></header>
   ${T.sec.map(secHTML).join("")}
   ${T.end.length?`<section class="tb-sec tb-review" id="review" data-hlz="${T.k}__rev"><h3 class="tb-sec-h"><span class="tb-sec-n">✓</span><span class="tb-sec-t">Chapter review</span></h3>${linkCases(T.end.map(block).join(""))}</section>`:""}
   <nav class="tb-pager">${ti>0?`<button class="cd-btn" data-ch="${TOPICS[ti-1].k}">← ${esc(TOPICS[ti-1].n)}</button>`:"<span></span>"}${ti<TOPICS.length-1?`<button class="cd-btn pri" data-ch="${TOPICS[ti+1].k}">${esc(TOPICS[ti+1].n)} →</button>`:""}</nav>
  </article>`;
}
V.review=(m,arg)=>{
  arg=arg||{};let key=arg.ch||store.get("rvTopic","method");if(!TOPIC[key])key="method";store.set("rvTopic",key);
  const T=TOPIC[key],ti=TOPICS.indexOf(T),p=chProg(T);
  m.innerHTML=`<div class="tb-wrap"><nav class="tb-toc" aria-label="Contents"><div class="tb-toc-in">${TOPICS.map(t=>{const q=chProg(t);return `<div class="tb-toc-ch ${t.k===key?"on":""}"><button data-ch="${t.k}"><span class="n">${t.num}</span><span class="t">${esc(t.n)}</span>${q.r===q.n&&q.n?'<span class="ok">✓</span>':""}</button>${t.k===key?`<div class="tb-toc-secs">${t.sec.map((s,i)=>`<a href="#sec-${s.id}" data-jump="${s.id}" class="${read[s.id]?"rd":""}">${t.num}.${i+1} ${esc(s.t)}</a>`).join("")}${t.end.length?`<a href="#review" data-jump="__end">Chapter review</a>`:""}</div>`:""}</div>`;}).join("")}</div></nav>
  ${chapterHTML(T,ti,p)}
  </div>`;
  $$(".gt",m).forEach(runGate);
  $$("[data-viz]",m).forEach(el=>{const v=VIZ[el.dataset.viz];if(v&&v.init)v.init(el);});
  m.onclick=e=>{
    const c=e.target.closest("[data-ch]");if(c){go("review",{ch:c.dataset.ch});return;}
    const j=e.target.closest("[data-jump]");if(j){e.preventDefault();const el=j.dataset.jump==="__end"?$("#review",m):$("#sec-"+j.dataset.jump,m);if(el)el.scrollIntoView({behavior:"smooth",block:"start"});return;}
    if(e.target.closest("[data-read]")){secClicks(e,m);const q=chProg(T);$(".tb-ch-tools .pg i",m).style.width=q.p*100+"%";$(".tb-ch-tools span",m).textContent=`${q.r}/${q.n} read`;return;}
    if(e.target.closest("[data-cram]")){go("cram",key);return;}
    if(e.target.closest("[data-recallbtn]")){setRecall(!recall);return;}
    if(secClicks(e,m))return;
  };
  m.addEventListener("toggle",e=>{const box=e.target.closest&&e.target.closest(".cy");if(box)cyRefresh(box);},true);
  if(spy)spy.disconnect();
  if("IntersectionObserver" in window){spy=new IntersectionObserver(es=>{es.forEach(en=>{if(en.isIntersecting){const id=en.target.dataset.sec;store.set("lastSec",id);$$(".tb-toc-secs a",m).forEach(a=>a.classList.toggle("cur",a.dataset.jump===id));}});},{rootMargin:"-30% 0px -60% 0px"});$$(".tb-sec[data-sec]",m).forEach(s=>spy.observe(s));}
  if(arg.sec){const el=$("#sec-"+arg.sec,m);if(el)setTimeout(()=>el.scrollIntoView({block:"start"}),30);}
  afterReview(m,arg);
};

// ---------- DRILL ENGINE ----------
let D=null;
// in-page confirm: the artifact sandbox blocks the browser's confirm() and alert()
function ask(msg,yes,onYes,no){const bg=document.createElement("div");bg.className="ask-bg";
 bg.innerHTML=`<div class="ask" role="alertdialog" aria-modal="true" aria-labelledby="ask-m"><p id="ask-m">${esc(msg)}</p><div class="ask-r">${no===null?"":`<button type="button" class="cd-btn ghost" data-ask="0">${esc(no||"Cancel")}</button>`}<button type="button" class="cd-btn pri" data-ask="1">${esc(yes)}</button></div></div>`;
 const prev=document.activeElement,close=ok=>{document.removeEventListener("keydown",key,true);bg.remove();if(prev&&prev.focus)prev.focus();if(ok&&onYes)onYes();};
 const key=e=>{if(e.key==="Escape"){e.preventDefault();e.stopPropagation();close(false);}};
 bg.addEventListener("click",e=>{const b=e.target.closest("[data-ask]");if(b)close(b.dataset.ask==="1");else if(e.target===bg)close(false);});
 document.addEventListener("keydown",key,true);document.body.appendChild(bg);bg.querySelector('[data-ask="1"]').focus();}
function drill(ids,title,back,pool){if(!ids.length){ask("No cards match that filter.","OK",null,null);return;}D={q:ids.slice(),i:0,flipped:false,hist:[],title,back:back||tab,requeued:new Set(),pool:pool||ids.slice()};document.body.classList.add("focus");renderDrill();}
function exitDrill(){document.body.classList.remove("focus");const b=D&&D.back;D=null;go(b||"today");}
function cardFront(c){
  if(c.deck==="codal"){let bi=0;const para=c.ar.p[c.pi].replace(/\[\[(.+?)\]\]/g,(m,x)=>{const r=bi===c.bi?'<span class="dr-blank">?</span>':x;bi++;return r;});return `<div class="dr-kind mono">Codal · Art. ${c.art} · ${esc(c.ar.t)}</div><div class="dr-front tb-codal" style="margin-top:12px">${para}</div>`;}
  if(c.deck==="latin"){const x=c.x;if(c.dir==="lm")return `<div class="dr-kind mono">Latin → meaning · ${esc((MAX_GROUPS.find(g=>g.g===x.g)||{}).t||"")}</div><div class="dr-name">${x.la}</div><div class="dr-cue">What does it mean, and where does it apply?</div>`;
    const hide=s=>s.replace(new RegExp(x.la.split(/[ ,(/]/)[0].replace(/[.*+?^${}()|[\]\\]/g,"\\$&"),"gi"),"▢▢▢");return `<div class="dr-kind mono">Meaning → Latin · ${esc((MAX_GROUPS.find(g=>g.g===x.g)||{}).t||"")}</div><div class="dr-front" style="margin-top:12px;text-align:center;font-size:1.08rem">“${x.lit.replace(/^“|”$/g,"")}”</div><div class="dr-front cd-muted" style="margin-top:8px;text-align:center">${hide(x.m)}</div><div class="dr-cue" style="margin-top:10px">Name the maxim or term.</div>`;}
  if(c.deck==="elements")return `<div class="dr-kind mono">Reyes · ${esc(TOPIC_NAME[c.t]||"")}</div><div class="disp" style="font-size:1.2rem;text-align:center;margin:8px 0">${esc(c.L.n)}</div><${c.L.o?"ol":"ul"} class="dr-items">${c.L.i.map((x,j)=>`<li>${j===c.ii?'<span class="dr-blank">?</span>':x}</li>`).join("")}</${c.L.o?"ol":"ul"}><div class="dr-cue">What is missing?</div>`;
  const k=c.c,lbl=`<div class="dr-kind mono">${DIRS[c.dir]} · ${esc(TOPIC_NAME[k.t]||"")}</div>`;
  if(c.dir==="cr")return `${lbl}<div class="dr-name">${esc(k.n)}</div><div class="dr-cue">State the doctrine, the ruling, and the fact that decided it.</div>`;
  if(c.dir==="dc")return `${lbl}<div class="dr-front" style="margin-top:14px;text-align:center;font-size:1.1rem">${k.d}</div><div class="dr-cue" style="margin-top:10px">Which case?</div>`;
  const facts=k.f.replace(new RegExp(SHORT[k.id].replace(/[.*+?^${}()|[\]\\]/g,"\\$&"),"gi"),"▢▢▢");
  if(c.dir==="fc")return `${lbl}<div class="dr-front" style="margin-top:12px">${facts}</div><div class="dr-cue" style="margin-top:10px">Name the case.</div>`;
  return `${lbl}<div class="dr-front" style="margin-top:12px">${k.f}</div><div class="dr-cue" style="margin-top:10px">Ruling? Which element was met or failed, and <b>why</b>?</div>`;
}
function cardBack(c){
  if(c.deck==="codal"){let bi=0;const para=c.ar.p[c.pi].replace(/\[\[(.+?)\]\]/g,(m,x)=>{const r=bi===c.bi?`<span class="dr-fill">${x}</span>`:x;bi++;return r;});return `<div class="tb-codal">${para}</div>`;}
  if(c.deck==="latin")return maximCard(c.x);
  if(c.deck==="elements")return `<div><span class="dr-fill">${c.L.i[c.ii]}</span></div>`;
  const k=c.c,head=`<div class="disp" style="font-style:italic;font-size:1.2rem;text-align:center">${esc(k.n)}${hook(k)}</div><div class="cd-muted" style="text-align:center;font-size:.85rem">${esc(k.c)}</div>`;
  if(c.dir==="fc"||c.dir==="dc")return `${head}<p><b>Doctrine:</b> ${k.d}</p><p class="cd-muted">${k.r}</p>${c.dir==="dc"?`<details><summary>Facts</summary>${k.f}</details>`:""}`;
  return `${head}<p><b>Ruling:</b> ${k.r}</p><p><b>Why:</b> ${k.w}</p><p><b>Doctrine:</b> ${k.d}</p>${k.k&&k.k.length?`<details><summary>Recit nitpicks</summary><ul>${k.k.map(x=>`<li>${x}</li>`).join("")}</ul></details>`:""}`;
}
function renderDrill(){
  const m=$("main");
  if(D.i>=D.q.length){m.innerHTML=`<div class="fx-bar"><span>${esc(D.title)}</span><button class="cd-btn sm" id="exit">Exit</button></div><div class="dr-shell"><div class="cd-card dr-done"><div class="disp" style="font-size:1.6rem">Round done</div><p class="cd-muted">${D.q.length} cards · streak ${stats.streak} (best ${stats.best}) · fix list ${Object.keys(fix).length}</p><div class="cd-row" style="justify-content:center"><button class="cd-btn pri" id="again">Another round</button>${D.hist.length?'<button class="cd-btn" id="prev">← Previous</button>':""}<button class="cd-btn" id="exit2">Done</button></div></div></div>`;
    $("#exit",m).onclick=exitDrill;$("#exit2",m).onclick=exitDrill;const p=$("#prev",m);if(p)p.onclick=undo;$("#again",m).onclick=()=>{const P=D.pool;drill(buildRound(P,20),D.title,D.back,P);};return;}
  const id=D.q[D.i],c=CARDS[id];
  m.innerHTML=`<div class="fx-bar"><span>${esc(D.title)}<span class="cd-cdw"> · ${countdown()}</span></span><button class="cd-btn sm" id="exit">Exit (Esc)</button></div>
  <div class="dr-shell"><div class="dr-bar"><span>${D.i+1} / ${D.q.length}${id in fix?' · <span style="color:var(--red)">fix list</span>':""}</span><span>🔥 ${stats.streak}</span></div>
  <div class="cd-card dr-card" id="card">${cardFront(c)}${D.flipped?`<div class="dr-ans">${cardBack(c)}</div>`:'<button class="cd-btn dr-show" id="flip">Show answer (Space)</button>'}</div>
  ${D.flipped?`<div class="dr-grades"><button class="g1" data-g="1">Again<small>1 · ← swipe</small></button><button class="g2" data-g="2">Hard<small>2</small></button><button class="g3" data-g="3">Good<small>3 · swipe →</small></button><button class="g4" data-g="4">Easy<small>4 · swipe ↑</small></button></div>`:""}
  <div class="cd-row" style="margin-top:10px;justify-content:space-between"><span class="cd-row"><button class="cd-btn sm" id="prev" ${D.hist.length?"":"disabled"}>← Previous</button><button class="cd-btn sm bury" id="bury" title="Hide this card from future rounds (B)">⊘ Bury</button></span><span class="cd-muted" style="font-size:.8rem">Space flip · 1–4 grade · B bury · ← back · Esc exit</span></div>${D.note?`<div class="dr-note">${D.note}</div>`:""}</div>`;
  D.note="";$("#exit",m).onclick=exitDrill;$("#prev",m).onclick=undo;$("#bury",m).onclick=bury;const f=$("#flip",m);if(f)f.onclick=flip;
  $$(".dr-grades button",m).forEach(b=>b.onclick=()=>doGrade(+b.dataset.g));
  const card=$("#card",m);let sx=0,sy=0,st=0;
  card.addEventListener("touchstart",e=>{const t=e.touches[0];sx=t.clientX;sy=t.clientY;st=Date.now();},{passive:true});
  card.addEventListener("touchend",e=>{const t=e.changedTouches[0],dx=t.clientX-sx,dy=t.clientY-sy;if(Math.abs(dx)<12&&Math.abs(dy)<12&&Date.now()-st<400){if(!D.flipped&&!e.target.closest("summary,a,button"))flip();return;}if(!D.flipped)return;if(Math.abs(dx)>70&&Math.abs(dx)>Math.abs(dy))doGrade(dx>0?3:1);else if(dy<-80&&Math.abs(dy)>Math.abs(dx))doGrade(4);});
}
function flip(){if(!D||D.flipped)return;D.flipped=true;renderDrill();}
function doGrade(g){if(!D||!D.flipped)return;const id=D.q[D.i];D.hist.push({i:D.i,id,s:srs[id]?{...srs[id]}:null,f:id in fix?fix[id]:undefined,streak:stats.streak,best:stats.best,rev:stats.rev,qlen:D.q.length});grade(id,g);if(g===1&&!D.requeued.has(id)){D.requeued.add(id);D.q.push(id);}D.i++;D.flipped=false;renderDrill();}
function bury(){if(!D||D.i>=D.q.length)return;const id=D.q[D.i];D.hist.push({type:"bury",i:D.i,id,f:id in fix?fix[id]:undefined,q:D.q.slice()});buried[id]=1;delete fix[id];D.q=D.q.slice(0,D.i+1).concat(D.q.slice(D.i+1).filter(x=>x!==id));D.i++;D.flipped=false;D.note="Card buried; it won't come back. Press ← Previous to undo.";save();renderDrill();}
function undo(){if(!D||!D.hist.length)return;const h=D.hist.pop();if(h.type==="bury"){delete buried[h.id];if(h.f!==undefined)fix[h.id]=h.f;D.q=h.q;D.i=h.i;D.flipped=false;save();renderDrill();return;}if(h.s)srs[h.id]=h.s;else delete srs[h.id];if(h.f===undefined)delete fix[h.id];else fix[h.id]=h.f;stats.streak=h.streak;stats.best=h.best;stats.rev=h.rev;D.q.length=h.qlen;D.requeued.delete(h.id);D.i=h.i;D.flipped=true;save();renderDrill();}
document.addEventListener("keydown",e=>{
  if(!D){if(e.key==="Escape")$$(".md-bg").forEach(x=>x.remove());return;}
  if(e.target.matches("input,textarea"))return;
  if(e.key===" "){e.preventDefault();flip();}else if(/^[1-4]$/.test(e.key))doGrade(+e.key);else if(e.key==="ArrowLeft")undo();else if(e.key==="b"||e.key==="B")bury();else if(e.key==="Escape"){if($(".md-bg"))$$(".md-bg").forEach(x=>x.remove());else exitDrill();}
});

// ---------- CASES (src/cases.js) ----------
/*CASES*/

// ---------- QUAMTO TAB (formerly "Samplex"; its id stays "samplex") ----------
let timer=null;
function sxCard(e,i){return `<div class="cd-card" id="sx-${e.id}"><div class="cd-row" style="justify-content:space-between"><span class="mono">${esc(e.src)}</span><span>${sxdone[e.id]==="ok"?'<span class="hk hk-r">got it</span>':sxdone[e.id]==="miss"?'<span class="hk hk-g">redo</span>':""}</span></div>
      <div class="disp" style="font-size:1.05rem;margin:4px 0">Q${i+1}. ${e.t.map(t=>esc(TOPIC_NAME[t].split(" · ")[0])).join(" + ")}</div><div class="sx-q">${e.q}</div>
      <textarea class="cd-in" data-note="${e.id}" placeholder="Outline in IRAC: Issue → Rule → Analysis (why this element, why not the other) → Conclusion. Saved on this device." style="margin-top:10px">${esc(notes[e.id]||"")}</textarea>
      <div class="cd-row" style="margin-top:8px"><button class="cd-btn sm" data-timer="${e.id}">⏱ ${e.min||24}:00</button><button class="cd-btn sm pri" data-rev="${e.id}">Show issues & model answer</button></div>
      <div class="sx-a" data-ans="${e.id}" hidden><div class="mono">Issues: tick the ones you spotted</div><div class="sx-iss">${e.iss.map(x=>`<label><input type="checkbox"> ${x}</label>`).join("")}</div>
      <div class="mono" style="margin-top:10px">Model answer</div><div>${linkCases(e.a)}</div>${e.c?`<div class="tb-exam"><div class="mono">In one line</div>${e.c}</div>`:""}
      <div class="cd-row"><button class="cd-btn sm" data-mark="ok:${e.id}">✓ Got it</button><button class="cd-btn sm" data-mark="miss:${e.id}">✗ Missed issues → redo list</button></div></div></div>`;}

// ---------- QUAMTO: bar questions asked more than once, with suggested answers ----------
let qmDone=store.get("qmDone",{});
const qmList=()=>(window.QUAMTO||[]).filter(q=>TOPIC[q.t]);
function qmCard(q,open){const st=qmDone[q.id],yrs=q.y?q.y.split(", "):[];
  return `<article class="cd-card qm ${st?"qm-"+st:""}" id="qm-${q.id}" data-qm="${q.id}">
   <div class="qm-meta"><span class="qm-yr">Bar ${esc(yrs[0]||"")}${yrs.length>1?`<small> · asked ${yrs.length}×</small>`:""}</span><span class="qm-s">${esc(q.s)}</span>${st==="ok"?'<span class="qm-tag ok">✓ got it</span>':st==="miss"?'<span class="qm-tag miss">↻ review</span>':""}</div>
   <div class="qm-q">${q.q}</div>
   <div class="qm-act"><button type="button" class="cd-btn sm ${open?"":"pri"}" data-qa="${q.id}">${open?"Hide answer":"Show answer"}</button><button type="button" class="cd-btn sm ghost" data-qo="${q.id}">✎ ${notes[q.id]?"My outline":"Outline first"}</button></div>
   <textarea class="cd-in qm-note" data-note="${q.id}" ${notes[q.id]?"":"hidden"} placeholder="Outline in IRAC before you look: issue, rule, analysis, conclusion. Saved on this device.">${esc(notes[q.id]||"")}</textarea>
   <div class="qm-a" data-qans="${q.id}" ${open?"":"hidden"}><div class="qm-al">Suggested answer</div>${linkCases(q.a)}
    ${(q.alt||[]).map((a,i)=>`<details class="qm-alt"><summary>Alternative answer${q.alt.length>1?" "+(i+1):""}</summary>${linkCases(a)}</details>`).join("")}
    <div class="qm-foot"><span class="qm-src">${q.src?esc(q.src):""}${yrs.length>1?`${q.src?" · ":""}Bar ${esc(q.y)}`:""}</span>
     <span class="qm-mk"><button type="button" class="cd-btn sm ${st==="ok"?"on":""}" data-qmk="ok:${q.id}">✓ Got it</button><button type="button" class="cd-btn sm ${st==="miss"?"on":""}" data-qmk="miss:${q.id}">↻ Review again</button></span></div></div>
  </article>`;}
function qmView(m,sel,openId,chips){
  const L=qmList(),tq=t=>L.filter(q=>q.t===t).length;
  if(openId){sel.qt="all";sel.qst="all";sel.qf="";}
  const shown={};if(openId)shown[openId]=1;
  const match=q=>{const f=(sel.qf||"").trim().toLowerCase();const st=qmDone[q.id];
    return (sel.qt==="all"||q.t===sel.qt)&&(sel.qst==="all"||sel.qst==="new"&&!st||sel.qst===st)&&(!f||(q.y+" "+q.s+" "+strip(q.q+" "+q.a+" "+(q.alt||[]).join(" "))).toLowerCase().includes(f));};
  const list=()=>{const F=L.filter(match);if(!F.length)return `<p class="cd-muted qm-empty">No questions match.</p>`;
    return TOPICS.filter(T=>F.some(q=>q.t===T.k)).map(T=>{const qs=F.filter(q=>q.t===T.k);
      return `<section class="qm-grp"><h3 class="qm-gh"><span class="qm-gn">${esc(String(T.num))}</span><span>${esc(T.n)}</span><small>${qs.length}</small></h3>${qs.map(q=>qmCard(q,sel.qshow||shown[q.id])).join("")}</section>`;}).join("");};
  const prog=()=>{const ok=L.filter(q=>qmDone[q.id]==="ok").length,ms=L.filter(q=>qmDone[q.id]==="miss").length;
    return `<div class="qm-bar"><span class="ok" style="width:${ok/L.length*100}%"></span><span class="miss" style="width:${ms/L.length*100}%"></span></div><div class="qm-pt"><b>${ok}</b> got it · <b>${ms}</b> to review · <b>${L.length-ok-ms}</b> not done</div>`;};
  const cnt=k=>L.filter(q=>k==="all"||k==="new"&&!qmDone[q.id]||qmDone[q.id]===k).length;
  m.innerHTML=`<div class="cd-card qm-head"><div class="qm-top"><div><div class="mono">Bar questions asked more than once · 1987–2025 · Book One</div><h2 class="qm-h">Quamto</h2></div>${chips}</div>
    <p class="cd-muted qm-intro">${L.length} bar questions with suggested answers, sorted by chapter. Answer each one first (out loud or in the outline box), then open the answer and mark it.</p>
    <div class="qm-prog">${prog()}</div>
    <div class="qm-ctl"><select class="cd-in qm-chs" aria-label="Chapter"><option value="all">All chapters (${L.length})</option>${TOPICS.filter(T=>tq(T.k)).map(T=>`<option value="${T.k}" ${sel.qt===T.k?"selected":""}>${esc(T.num+" · "+T.n)} (${tq(T.k)})</option>`).join("")}</select>
     <input class="cd-in qm-f" type="search" placeholder="Filter by word, year or case…" value="${esc(sel.qf||"")}" aria-label="Filter questions">
     <button type="button" class="cd-btn sm" data-qrand>🎲 Random question</button></div>
    <div class="qm-ctl2"><div class="qm-sts">${[["all","All"],["new","Not done"],["miss","To review"],["ok","Got it"]].map(([k,l])=>`<button type="button" class="cd-chip ${sel.qst===k?"on":""}" data-qst="${k}">${l} <small>${cnt(k)}</small></button>`).join("")}</div>
     <label class="qz-sw"><input type="checkbox" data-qshow ${sel.qshow?"checked":""}> Show every answer</label></div></div>
   <div class="qm-list">${list()}</div>`;
  const redraw=()=>{$(".qm-list",m).innerHTML=list();bindNotes();};
  const bindNotes=()=>$$("[data-note]",m).forEach(t=>t.oninput=()=>{notes[t.dataset.note]=t.value;store.set("notes",notes);});
  bindNotes();
  const f=$(".qm-f",m);f.oninput=()=>{sel.qf=f.value;store.set("sxSel",sel);redraw();};
  $(".qm-chs",m).onchange=e=>{sel.qt=e.target.value;store.set("sxSel",sel);redraw();window.scrollTo({top:0});};
  m.onclick=e=>{const t=e.target;
    const v=t.closest("[data-view]");if(v){sel.view=v.dataset.view;store.set("sxSel",sel);V.samplex(m);return;}
    const qs=t.closest("[data-qst]");if(qs){sel.qst=qs.dataset.qst;store.set("sxSel",sel);$$("[data-qst]",m).forEach(b=>b.classList.toggle("on",b===qs));redraw();return;}
    if(t.closest("[data-qshow]")){sel.qshow=t.closest("[data-qshow]").checked;store.set("sxSel",sel);redraw();return;}
    const a=t.closest("[data-qa]");if(a){const box=$(`[data-qans="${a.dataset.qa}"]`,m),open=box.hidden;box.hidden=!open;a.textContent=open?"Hide answer":"Show answer";a.classList.toggle("pri",!open);if(open)shown[a.dataset.qa]=1;else delete shown[a.dataset.qa];return;}
    const o=t.closest("[data-qo]");if(o){const ta=$(`[data-note="${o.dataset.qo}"]`,m);ta.hidden=!ta.hidden;if(!ta.hidden)ta.focus();return;}
    const mk=t.closest("[data-qmk]");if(mk){const[k,id]=mk.dataset.qmk.split(":");if(qmDone[id]===k)delete qmDone[id];else qmDone[id]=k;store.set("qmDone",qmDone);
      const card=$("#qm-"+id,m),q=L.find(x=>x.id===id);if(card&&q){card.outerHTML=qmCard(q,true);bindNotes();}$(".qm-prog",m).innerHTML=prog();$$("[data-qst]",m).forEach(b=>{b.querySelector("small").textContent=cnt(b.dataset.qst);});
      if(k==="ok"&&qmDone[id]){toast("Marked as got it");}return;}
    if(t.closest("[data-qrand]")){const F=L.filter(match),pool=F.filter(q=>qmDone[q.id]!=="ok");const P=pool.length?pool:F;if(!P.length)return;const q=P[Math.floor(Math.random()*P.length)];
      const el=$("#qm-"+q.id,m);if(el){el.scrollIntoView({block:"start",behavior:matchMedia("(prefers-reduced-motion:reduce)").matches?"auto":"smooth"});el.classList.remove("qm-flash");void el.offsetWidth;el.classList.add("qm-flash");}}};
  if(openId){const el=$("#qm-"+openId,m);if(el)el.scrollIntoView({block:"start"});}
}
V.samplex=(m,openId)=>{
  const sel=store.get("sxSel",{view:"quamto",set:"Mock exam A"});if(!sel.qm1){sel.qm1=1;sel.view="quamto";store.set("sxSel",sel);}
  sel.qt=sel.qt&&(sel.qt==="all"||TOPIC[sel.qt])?sel.qt:"all";sel.qst=sel.qst||"all";
  if(openId&&/^qm\d/.test(openId))sel.view="quamto";else if(openId){const e=ESSAYS.find(x=>x.id===openId);if(e){sel.view="essays";sel.set=e.set;}}
  const chips=`<div class="qm-views">${[["quamto","QUAMTO"],["essays","Mock problems"],["mcq","MCQ"]].map(([k,l])=>`<button class="cd-chip ${sel.view===k?"on":""}" data-view="${k}">${l}</button>`).join("")}</div>`;
  if(sel.view==="quamto")return qmView(m,sel,openId&&/^qm\d/.test(openId)?openId:null,chips);
  const sets=[...new Set(ESSAYS.map(e=>e.set))];
  function draw(){let body="";
    if(sel.view==="essays"){body=ESSAYS.filter(e=>e.set===sel.set).map(sxCard).join("");}
    else body=MCQ.map((q,i)=>`<div class="cd-card" data-mcq="${q.id}"><div class="mono">${esc(q.src)}</div><div style="margin:6px 0"><b>${i+1}.</b> ${q.q}</div>${q.ch.map((c,j)=>`<button class="mc-ch" data-ch="${j}">(${"ABCD"[j]}) ${c}</button>`).join("")}<div class="mc-why" hidden><p><b>Answer: (${"ABCD"[q.k]})</b> ${q.why}</p>${q.note?`<p class="cd-muted">Note: ${q.note}</p>`:""}</div></div>`).join("");
    m.innerHTML=`<div class="cd-card"><div class="cd-row" style="justify-content:space-between"><h2 style="margin:0">Quamto</h2>${chips}</div>
    ${sel.view==="essays"?`<div style="margin-top:8px">${sets.map(s=>`<button class="cd-chip ${sel.set===s?"on":""}" data-set="${esc(s)}">${esc(s)} (${ESSAYS.filter(e=>e.set===s).length})</button>`).join("")}</div><p class="cd-muted" style="font-size:.9rem;margin:6px 0 0">Each mock follows Sir\'s format: <b>4 problems + 1 objective/enumeration question</b>, 2 hours, about 24 minutes each. Write in IRAC on the right-hand pages only, then compare. Model answers show the “why, and why not” analysis he looks for.</p>`:`<p class="cd-muted" style="margin:6px 0 0">San Beda midterm MCQs (keys checked against Reyes) + mock items.</p>`}</div>${body}`;
    m.onclick=e=>{const v=e.target.closest("[data-view]");if(v){sel.view=v.dataset.view;store.set("sxSel",sel);V.samplex(m);return;}const s=e.target.closest("[data-set]");if(s){sel.set=s.dataset.set;store.set("sxSel",sel);draw();return;}
      const r=e.target.closest("[data-rev]");if(r){const a=$(`[data-ans="${r.dataset.rev}"]`,m);a.hidden=!a.hidden;return;}
      const mk=e.target.closest("[data-mark]");if(mk){const[k,id]=mk.dataset.mark.split(":");sxdone[id]=k;save();draw();const el=$("#sx-"+id,m);if(el)el.scrollIntoView({block:"start"});return;}
      const tm=e.target.closest("[data-timer]");if(tm){if(timer)clearInterval(timer);const ee=ESSAYS.find(x=>x.id===tm.dataset.timer);let left=((ee&&ee.min)||24)*60;timer=setInterval(()=>{left--;if(!tm.isConnected){clearInterval(timer);return;}tm.textContent=`⏱ ${Math.floor(left/60)}:${String(left%60).padStart(2,"0")}`;if(left<=0){clearInterval(timer);tm.textContent="⏱ Time!";tm.style.color="var(--red)";}},1000);return;}
      const ch=e.target.closest("[data-ch]");if(ch){const box=ch.closest("[data-mcq]"),q=MCQ.find(x=>x.id===box.dataset.mcq);$$(".mc-ch",box).forEach((b,j)=>{b.classList.toggle("ok",j===q.k);b.classList.toggle("no",j===+ch.dataset.ch&&j!==q.k);});$(".mc-why",box).hidden=false;}};
    $$("[data-note]",m).forEach(t=>t.oninput=()=>{notes[t.dataset.note]=t.value;store.set("notes",notes);});
    if(openId){const el=$("#sx-"+openId,m);if(el)el.scrollIntoView({block:"start"});openId=null;}}
  draw();
};

// ---------- CRAM SHEETS (printable; PDFs are pre-rendered into cram/ by tools/cram_pdf.js) ----------
const CRAM_KINDS=new Set(["cov","key","trap","dist","mt","tbl"]);
const cramFile=T=>`cram/${/^\d+$/.test(T.num)?String(T.num).padStart(2,"0"):T.num}-${T.k}.pdf`;
const cramName=T=>`Crim 1 cram sheet - ${T.num} ${T.n.replace(/[·:\/\\?*"<>|]+/g,"-")}.pdf`.replace(/\s+/g," ");
function cramBlock(b){
  if(b.k==="req")return `<div class="cr-req"><b>${b.t}</b><ol>${b.items.map(([n])=>`<li>${n}</li>`).join("")}</ol></div>`;
  if(b.k==="viz")return /^sc_/.test(b.id)?"":vizHTML(b.id);
  return CRAM_KINDS.has(b.k)?block(b):"";
}
function cramChapter(T){
  const secs=T.sec.map((s,i)=>{const body=s.b.map(cramBlock).join(""),cs=s.b.filter(b=>b.k==="case"&&CASE[b.id]);
    if(!body&&!cs.length)return"";
    return `<section class="cr-sec"><h3><span>${T.num}.${i+1}</span>${esc(s.t)}</h3>${body}${cs.length?`<ul class="cr-cases">${cs.map(b=>`<li><b>${esc(CASE[b.id].n.replace(/\s*\(extra[^)]*\)$/,""))}</b>${b.why?`: ${b.why}`:""}</li>`).join("")}</ul>`:""}</section>`;}).join("");
  const ex=T.end.filter(b=>b.k==="exam"),es=(window.ESSAYS||[]).filter(e=>e.c&&e.t[0]===T.k);
  return `<article class="cr-ch"><header class="cr-h"><div class="cr-k">Crim 1 cram sheet · Chapter ${T.num}</div><h2>${esc(T.n)}</h2><div class="cr-s">${esc(T.s)}</div></header>
   ${ex.length?`<section class="cr-sec cr-lines"><h3>On the exam, write</h3><ul>${ex.map(b=>`<li>${b.x}</li>`).join("")}</ul></section>`:""}
   ${secs}
   ${es.length?`<section class="cr-sec cr-lines"><h3>Practice problems on this chapter, in one line</h3><ul>${es.map(e=>`<li><b>${esc(e.set)}</b>: ${e.c}</li>`).join("")}</ul></section>`:""}</article>`;
}
/*CRAMPAGES*/
const cramPP=f=>{const n=(window.CRAM_PAGES||{})[f.replace(/^cram\//,"")];return n?`${n} page${n===1?"":"s"}`:"";};
let cramDL;const cramDownloads=()=>cramDL||(cramDL=(async()=>{try{return window.claude&&window.claude.use?await window.claude.use("downloads"):null;}catch(e){return null;}})());
const cramSave=async(file,fname,msg)=>{const d=await cramDownloads();msg.textContent="Getting the PDF…";let b=null;try{const r=await fetch(file);if(r.ok)b=await r.blob();}catch(e){}
  if(!b){msg.textContent="The PDF isn't reachable here. Use Open PDF, or Preview & print.";return;}
  if(!d){msg.textContent="";return;}try{await d.save({filename:fname,data:b});msg.textContent="Saved.";}catch(e){msg.textContent=e&&e.code==="declined"?"":"Couldn't save it here. Try Open PDF.";}};
// the Cram sheets tab: the whole-course PDF up top (for printing), then one sheet per chapter
function cramLib(m){
  const all="cram/00-all-topics.pdf",allPP=(window.CRAM_PAGES||{})["00-all-topics.pdf"];
  m.innerHTML=`<div class="crl">
   <section class="crl-hero"><div class="crl-hl"><div class="mono">Cram sheets · printable · A4</div><h1>All Topics Cram Sheet</h1>
     <p>Every chapter's key boxes, traps, distinctions, requisites, tables, diagrams, case one-liners and “on the exam, write” lines, in order. This is the one to print.</p>
     <div class="crl-meta">${allPP?`<span><b>${allPP}</b> pages</span><span><b>${Math.ceil(allPP/2)}</b> sheets double-sided</span>`:""}<span><b>${TOPICS.length}</b> chapters</span></div>
     <div class="crl-act"><button class="cd-btn pri lg" data-dl="${all}" data-fn="Crim 1 cram sheets - all topics.pdf" hidden>⬇ Download PDF</button><a class="cd-btn pri lg crl-open" href="${all}" target="_blank" rel="noopener">Open PDF</a><button class="cd-btn lg" data-view="all">Preview & print</button></div>
     <div class="cd-muted crl-msg" role="status"></div>
     <p class="crl-tip">Printing tip: open the PDF and print double-sided at 100% (not “fit to page”). Each chapter starts on a new page.</p></div>
    <div class="crl-stack" aria-hidden="true"><i></i><i></i><i><b>Crim 1</b><span>Cram sheets</span><small>All topics</small></i></div></section>
   <h2 class="sec-h">One chapter at a time</h2>
   <div class="crl-grid">${TOPICS.map(t=>{const f=cramFile(t);return `<div class="crl-card"><span class="crl-num">${esc(String(t.num))}</span><div class="crl-b"><b>${esc(t.n.split(" · ")[0])}</b><small>${esc(t.n.split(" · ").slice(1).join(" · ")||t.s||"")}</small>
     <div class="crl-ca"><button class="cd-btn sm" data-view="${t.k}">Preview</button><a class="cd-btn sm ghost" href="${f}" target="_blank" rel="noopener">PDF${cramPP(f)?` · ${cramPP(f)}`:""}</a></div></div></div>`;}).join("")}</div></div>`;
  const msg=$(".crl-msg",m);cramDownloads().then(d=>{if(d)$$("[data-dl]",m).forEach(b=>{b.hidden=false;});const o=$(".crl-open",m);if(d&&o)o.classList.remove("pri");});
  m.onclick=e=>{const v=e.target.closest("[data-view]");if(v){go("cram",v.dataset.view);return;}const d=e.target.closest("[data-dl]");if(d)cramSave(d.dataset.dl,d.dataset.fn,msg);};
}
V.cram=(m,key)=>{
  if(!key)return cramLib(m);if(key!=="all"&&!TOPIC[key])key="all";
  const T=key==="all"?null:TOPIC[key],file=T?cramFile(T):"cram/00-all-topics.pdf",fname=T?cramName(T):"Crim 1 cram sheets - all topics.pdf";
  m.innerHTML=`<div class="cr-bar"><button class="cd-btn sm" data-back>← All cram sheets</button>
   <select class="cd-in cr-sel" aria-label="Chapter">${[["all","All topics (one PDF)"],...TOPICS.map(t=>[t.k,t.num+" · "+t.n])].map(([k,l])=>`<option value="${k}" ${k===key?"selected":""}>${esc(l)}</option>`).join("")}</select>
   <button class="cd-btn sm pri" data-pdf style="display:none">Download PDF</button><a class="cd-btn sm" href="${file}" target="_blank" rel="noopener">Open PDF</a><button class="cd-btn sm ghost" data-print>Print</button><span class="cd-muted cr-msg" role="status"></span></div>
   <p class="cd-muted cr-note">Key boxes, traps, distinctions, requisites, tables, diagrams, case one-liners and the “on the exam, write” lines, nothing else. Built for A4 paper.</p>
   <div class="cram">${linkCases((T?[T]:TOPICS).map(cramChapter).join(""))}</div>`;
  $$("[data-viz]",m).forEach(el=>{const v=VIZ[el.dataset.viz];if(v&&v.init)v.init(el);});
  const msg=$(".cr-msg",m);let blob=null;
  const getBlob=async()=>{if(blob)return blob;try{const r=await fetch(file);if(r.ok)blob=await r.blob();}catch(e){}return blob;};
  getBlob();
  (async()=>{let d=null;try{d=window.claude&&window.claude.use?await window.claude.use("downloads"):null;}catch(e){}
    const btn=$("[data-pdf]",m);if(!d||!btn)return;btn.style.display="";
    btn.onclick=async()=>{msg.textContent="";const b=await getBlob();if(!b){msg.textContent="The PDF isn't reachable here. Use Print, then Save as PDF.";return;}
      try{await d.save({filename:fname,data:b});msg.textContent="Saved.";}catch(e){if(!e||e.code!=="declined")msg.textContent="Couldn't save it here. Try Open PDF or Print.";}};})();
  m.onchange=e=>{if(e.target.matches(".cr-sel"))go("cram",e.target.value);};
  m.onclick=e=>{if(e.target.closest("[data-back]")){go("cram");return;}if(e.target.closest("[data-print]"))window.print();};
};
/*READER*/
/*CITES*/
/*QUIZ*/
/*FIND*/
/*REQS*/

// ---------- boot ----------
{const pt=$("#pentog");pt.textContent=HIDEPEN?"Penalties: hidden":"Penalties: shown";pt.setAttribute("aria-pressed",String(HIDEPEN));pt.classList.toggle("on",HIDEPEN);pt.onclick=()=>{store.set("hidePen",!HIDEPEN);location.reload();};}
$$(".cd-tab").forEach(b=>b.onclick=()=>go(b.dataset.tab));
const sIn=$("#search");sIn.readOnly=true;sIn.placeholder=matchMedia("(pointer:coarse)").matches?"Find on the site…":`Find on the site…  ${/Mac/.test(navigator.platform)?"⌘F":"Ctrl+F"}`;sIn.setAttribute("aria-label","Find on the site");const sOpen=e=>{e.preventDefault();sIn.blur();ffOpen(null);};sIn.addEventListener("focus",sOpen);sIn.addEventListener("click",sOpen);
$("#count").innerHTML=countdown();
const tick=()=>{if(document.body.classList.contains("no-cd"))return;const t=cdText();document.querySelectorAll(".js-cd").forEach(e=>{if(e.textContent!==t)e.textContent=t;});};
setInterval(tick,1000);
// hide or show the countdown everywhere (header, Today hero, focus bar); remembered on this device
const cdSet=off=>{document.body.classList.toggle("no-cd",off);const b=$("#cdtog");b.setAttribute("aria-pressed",String(off));b.innerHTML=off?'<span aria-hidden="true">⏱</span> Show<span class="cd-wide"> countdown</span>':'<span aria-hidden="true">✕</span> Hide';b.title=off?"Show the countdown to the final":"Hide the countdown";if(!off)tick();};
cdSet(!!store.get("hideCd",false));$("#cdtog").addEventListener("click",()=>{const off=!document.body.classList.contains("no-cd");store.set("hideCd",off);cdSet(off);});
const ch0=/^#cram=([\w-]+)$/.exec(location.hash);
if(ch0)go("cram",ch0[1]);else go(V[tab]&&tab!=="search"&&tab!=="codal"?tab:"today");
})();
