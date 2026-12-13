// ════════ Cases tab: browse the cases, then play them ════════
// Card games (pick one, or several to mix them card by card): Classic · Who's that case? · Name it · Twin cases.
// Timed games (one at a time): Match-up · Speed round.
// Progress lives in csP (one small box per case, like the Requisites tab). The old flip-card progress (srs) is untouched.
const CS_TOPICS=["readings","intro","a2","a3","a4a","a4b","a5","a6","a7","a8","a9","a10","a11","a12","a13","a14","a15","a16","cx","apen","cicl","death","prob","a89","a100"].filter(t=>TOPIC[t]&&CASES.some(c=>c.t===t));
const CS_MODES=[["classic","Classic","Name up front; facts, ruling, why and doctrine on the back. Grade it like Anki.","🃏"],
 ["who","Who's that case?","Read the facts; pick the case from four in the same chapter.","🕵️"],
 ["name","Name it","Read the doctrine; type the case name. Typos are forgiven.","🔤"],
 ["twin","Twin cases","Two look-alike cases from the same topic: which one held this?","👯"],
 ["match","Match-up","Pair five cases with their doctrines, against the clock.","🧩"],
 ["speed","Speed round","Who's that case? as many as you can in 60 seconds.","⚡"]];
const CS_CARD=["classic","who","name","twin"],CS_TIMED=["match","speed"];
const csMode=k=>CS_MODES.find(x=>x[0]===k)||CS_MODES[0];
// the round's title: one game, or the mixed set of games
const csModesLabel=(mode,modes)=>mode!=="cards"?`${csMode(mode)[3]} ${csMode(mode)[1]}`:modes.length>1?`🎲 Mixed: ${modes.map(k=>csMode(k)[3]).join(" ")}`:`${csMode(modes[0])[3]} ${csMode(modes[0])[1]}`;
const csHasTwin=id=>CASES.some(x=>x.id!==id&&x.t===CASE[id].t);
let csP=store.get("csP",{});
const csSave=()=>store.set("csP",csP);
const csWeak=id=>{const p=csP[id];return !!p&&p.g<3;};
const csDue=id=>{const p=csP[id];return !p||p.d<=now();};
function csGrade(id,g){const p=csP[id]||{b:0,n:0};p.n++;p.g=g;p.b=g===3?Math.min(4,p.b+1):g===2?Math.max(0,Math.min(p.b,1)):0;p.d=now()+(g===3?RQ_IVL[p.b]||DAY:g===2?10*6e4:0);csP[id]=p;csSave();}
const csSeen=id=>!!csP[id]||Object.keys(DIRS).some(d=>srs[`k-${id}-${d}`]);
const csMast=ids=>ids.length?ids.reduce((a,id)=>a+((csP[id]&&csP[id].b)||0),0)/(ids.length*4):0;
const csStatus=id=>csP[id]&&csP[id].b>=3&&!csWeak(id)?"known":csWeak(id)?"shaky":csSeen(id)?"seen":"new";
const CS_ST={known:"Known",shaky:"Shaky",seen:"Seen",new:"Not seen yet"};
const csSh=a=>{for(let i=a.length-1;i>0;i--){const j=Math.floor(Math.random()*(i+1));[a[i],a[j]]=[a[j],a[i]];}return a;};
const csTn=t=>(TOPIC_NAME[t]||"").split(" · ");
const csYear=c=>{const m=String(c.c||"").match(/\b(1[89]\d\d|20\d\d)\b/g);return m?m[m.length-1]:"";};
// hide a case's own name inside its facts or doctrine
const csRx=s=>s.replace(/[.*+?^${}()|[\]\\]/g,"\\$&");
function csHide(html,ids){let out=String(html||"");ids.forEach(id=>{const s=SHORT[id]||"";const parts=new Set([s].concat(s.replace(/\(.*?\)/g," ").split(/\s+v\.\s+|[\s-]+/).filter(w=>w.length>=4&&!/^(people|court|appeals)$/i.test(w))));
  [...parts].filter(Boolean).sort((a,b)=>b.length-a.length).forEach(p=>{out=out.replace(new RegExp(`(^|[^A-Za-zÀ-ÿ])(${csRx(p)})(?=[^A-Za-zÀ-ÿ]|$)`,"gi"),"$1▢▢▢");});});return out;}
// four choices from the same chapter (the neighbouring chapters only when a chapter is too small)
function csOpts(c,n){const i0=CS_TOPICS.indexOf(c.t);let pool=csSh(CASES.filter(x=>x.t===c.t&&x.id!==c.id));
  if(pool.length<n-1)pool=pool.concat(csSh(CASES.filter(x=>x.t!==c.t&&Math.abs(CS_TOPICS.indexOf(x.t)-i0)<=2)));
  if(pool.length<n-1)pool=pool.concat(csSh(CASES.filter(x=>x.id!==c.id&&!pool.includes(x))));
  return csSh([c].concat(pool.slice(0,n-1))).map(x=>x.id);}
// a look-alike: same chapter and the same sub-topic if there is one
function csTwin(c){const g=CASES.filter(x=>x.id!==c.id&&x.t===c.t&&x.g===c.g),t=CASES.filter(x=>x.id!==c.id&&x.t===c.t),L=g.length?g:t;return L.length?L[Math.floor(Math.random()*L.length)].id:null;}
// Name it: match a typed name against the case's own distinctive words, forgiving a one-letter slip on longer words
const CS_GEN=new Set("people philippines philippine united states us u v vs et al jr sr of the and de la del los las court appeals republic sandiganbayan hon judge".split(" "));
const csKeys=id=>{const c=CASE[id],s=rqNorm(SHORT[id]||"");return {full:s,toks:[...new Set(rqNorm((SHORT[id]||"")+" "+c.n).split(" ").filter(w=>w.length>=3&&!CS_GEN.has(w)))]};};
function csNameHit(ans,id){const a=rqNorm(ans);if(!a)return null;const k=csKeys(id),ws=a.split(" ").filter(Boolean);
  if(k.full&&(" "+a+" ").includes(" "+k.full+" "))return {ty:[],exact:true};
  const ty=[];let ok=false,ex=false;ws.forEach(w=>{if(w.length<3||CS_GEN.has(w))return;if(k.toks.includes(w)){ok=ex=true;return;}const t=k.toks.find(x=>x.length>=5&&rqDL(w,x)<=1);if(t){ok=true;ty.push([w,t]);}});return ok?{ty,exact:ex}:null;}
// a one-letter slip only counts when the word isn't another case's exact name (Wong Cheng is not Ah Chong)
function csNameScore(ans,id){const r=csNameHit(ans,id);if(r){const o=r.exact?null:CASES.find(c=>c.id!==id&&(x=>x&&x.exact)(csNameHit(ans,c.id)));if(!o)return {v:"hit",ty:r.ty};return {v:"miss",ty:[],other:o.id};}const other=CASES.find(c=>c.id!==id&&csNameHit(ans,c.id));return {v:"miss",ty:[],other:other&&other.id};}
const csFocus=on=>{document.body.classList.toggle("focus",on);document.body.classList.toggle("incases",on);};
const csName=(id,sm)=>{const c=CASE[id];return `<span class="cs-nm">${esc(c.n)}${sm&&csYear(c)?` <small>${csYear(c)}</small>`:""}</span>`;};

let CS=null;
V.cases=m=>{if(CS&&!CS.done)return csRun(m);if(document.body.classList.contains("incases"))csFocus(false);if(CS&&CS.done)return csResults(m);csHome(m);};

function csHome(m){
  const sel=Object.assign({mode:"classic",decks:CS_TOPICS.slice(),n:10,weak:false,st:"all",q:""},store.get("csSel2",{}));const save=()=>store.set("csSel2",sel);
  if(!Array.isArray(sel.modes)){const o=sel.mode;sel.modes=o==="mix"?CS_CARD.slice():CS_CARD.includes(o)?[o]:["classic"];sel.special=CS_TIMED.includes(o)?o:null;}
  sel.modes=sel.modes.filter(k=>CS_CARD.includes(k));if(sel.special&&!CS_TIMED.includes(sel.special))sel.special=null;
  const M=()=>sel.special||"cards";
  const inDeck=t=>CASES.filter(c=>c.t===t).map(c=>c.id),allOn=()=>CS_TOPICS.every(t=>sel.decks.includes(t));
  const ok=c=>sel.special||!(sel.modes.length===1&&sel.modes[0]==="twin")||csHasTwin(c.id);
  const pool=()=>CASES.filter(c=>sel.decks.includes(c.t)&&(!sel.weak||csWeak(c.id))&&ok(c)).map(c=>c.id);
  const ALL=CASES.map(c=>c.id);
  const grid=()=>{const q=sel.q.trim().toLowerCase();const L=CASES.filter(c=>(sel.st==="all"||csStatus(c.id)===sel.st||sel.st==="seen"&&csStatus(c.id)!=="new"&&csStatus(c.id)!=="known"&&csStatus(c.id)!=="shaky")&&(!q||strip(c.n+" "+c.h+" "+c.g+" "+c.d+" "+c.f).toLowerCase().includes(q)));
    if(!L.length)return `<p class="cd-muted cs-empty">No cases match.</p>`;
    return CS_TOPICS.map(t=>{const cs=L.filter(c=>c.t===t);if(!cs.length)return"";const [a,b]=csTn(t);
      return `<div class="cs-grp"><h3 class="cs-gh"><span>${esc(a)}</span>${b?`<small>${esc(b)}</small>`:""}<i>${cs.length}</i></h3><div class="cs-tiles">${cs.map(c=>{const st=csStatus(c.id);
        return `<button type="button" class="cs-tile hc-${c.hc}" data-case="${c.id}"><span class="cs-tt"><span class="cs-st ${st}" title="${CS_ST[st]}" aria-label="${CS_ST[st]}"></span><b>${esc(c.n)}</b></span><span class="cs-th">${hook(c)}</span><span class="cs-td">${esc(strip(c.d))}</span></button>`;}).join("")}</div></div>`;}).join("");};
  const draw=()=>{const P=pool(),seen=ALL.filter(csSeen).length,weak=ALL.filter(csWeak).length,known=ALL.filter(id=>csStatus(id)==="known").length,ms=csMast(ALL),best=store.get("csBest",0),sp=store.get("csSpeedBest",0),mb=store.get("csMatchBest",0);
   const mode=M(),N=mode==="speed"?P.length:sel.n?Math.min(sel.n,P.length):P.length,none=mode==="cards"&&!sel.modes.length;
   const cnt={all:ALL.length,new:ALL.filter(id=>csStatus(id)==="new").length,shaky:weak,known};
   m.innerHTML=`<div class="rq-home cs-home">
    <section class="cd-card rq-main">
     <div class="mono">Case games · ${ALL.length} cases</div><h2 class="rq-h">Cases</h2>
     <p class="cd-muted rq-intro">Pick a game and the chapters, then play. Right answers move a case toward “known”; misses come back later in the round and go on your shaky list.</p>
     <div class="rq-lbl">Card games <span class="cs-lh">pick one, or several to mix them</span><span class="cs-lb"><button type="button" class="rq-x" data-mixall>🎲 Mix all four</button></span></div>
     <div class="rq-modes cs-modes" role="group" aria-label="Card games">${CS_CARD.map(k=>{const [,l,d,i]=csMode(k),on=!sel.special&&sel.modes.includes(k);return `<button type="button" class="rq-mode cs-mm ${on?"on":""}" data-mode="${k}" aria-pressed="${on}"><span class="rq-mi" aria-hidden="true">${i}</span><span><b>${l}</b><span>${d}</span></span><span class="cs-ck" aria-hidden="true">✓</span></button>`;}).join("")}</div>
     <p class="cs-mixnote ${!sel.special&&sel.modes.length>1?"on":""}">${!sel.special&&sel.modes.length>1?`🎲 <b>Mixed round:</b> each card is one of ${sel.modes.map(k=>csMode(k)[1]).join(", ").replace(/, ([^,]*)$/," or $1")}, at random.`:sel.special?"Tap a card game to switch back.":"Tip: tap more than one to mix them in a single round."}</p>
     <div class="rq-lbl">Timed games <span class="cs-lh">one at a time</span></div>
     <div class="rq-modes cs-modes cs-timed" role="radiogroup" aria-label="Timed games">${CS_TIMED.map(k=>{const [,l,d,i]=csMode(k),on=sel.special===k;return `<button type="button" class="rq-mode ${on?"on":""}" data-mode="${k}" role="radio" aria-checked="${on}"><span class="rq-mi" aria-hidden="true">${i}</span><span><b>${l}</b><span>${d}</span></span></button>`;}).join("")}</div>
     <div class="rq-lbl">Chapters <button type="button" class="rq-x" data-dk="*">${allOn()?"Clear":"Select all"}</button></div>
     <div class="rq-decks cs-decks">${CS_TOPICS.map(t=>{const ids=inDeck(t),f=csMast(ids),w=ids.filter(csWeak).length,on=sel.decks.includes(t),[a,b]=csTn(t);
      return `<button type="button" class="rq-deck ${on?"on":""}" data-dk="${t}" aria-pressed="${on}"><span class="rq-dtop"><span class="cs-dc">${ids.length}</span><span class="rq-tick" aria-hidden="true">✓</span></span><span class="rq-dn">${esc(a)}</span><span class="rq-da">${esc(b||"")}${w?` · <i>${w} shaky</i>`:""}</span><span class="rq-drow"><span class="rq-bar"><span style="width:${Math.round(f*100)}%"></span></span><span class="rq-pc">${Math.round(f*100)}%</span></span></button>`;}).join("")}</div>
    </section>
    <aside class="cd-card rq-side">
     <div class="rq-ringbox">${rqRing(ms,108)}<div class="rq-ringt"><b>${Math.round(ms*100)}%</b><span>mastered</span></div></div>
     <div class="rq-stats"><div><b>${known}</b><span>of ${ALL.length} known</span></div><div class="${weak?"wk":""}"><b>${weak}</b><span>shaky</span></div><div><b>🔥 ${best}</b><span>best streak</span></div></div>
     <div class="cs-recs"><span>⚡ Speed best <b>${sp}</b></span><span>🧩 Fastest board <b>${mb?(mb/1000).toFixed(1)+" s":"–"}</b></span></div>
     ${mode==="speed"?`<div class="rq-lbl">Round</div><p class="cd-muted cs-sm">60 seconds, as many as you can.</p>`:`<div class="rq-lbl">Cases per round</div>
     <div class="rq-ns">${[10,15,25,0].map(n=>`<button type="button" class="cd-chip ${sel.n===n?"on":""}" data-n="${n}">${n||"All"}</button>`).join("")}</div>`}
     <label class="qz-sw rq-wk"><input type="checkbox" data-weak ${sel.weak?"checked":""} ${weak?"":"disabled"}> Only my shaky ones</label>
     <button class="cd-btn pri rq-start" data-go ${!none&&P.length>=(mode==="match"?2:1)?"":"disabled"}><span>▶ ${mode==="speed"?"Go!":"Start"}</span><small>${none?"Pick a game":P.length?(mode==="speed"?`60 s · ${P.length} cases in the pool`:`${N} case${N===1?"":"s"} · ${csModesLabel(mode,sel.modes)}`):sel.decks.length?"No cases match":"Pick at least one chapter"}</small></button>
    </aside></div>
    <section class="cd-card cs-browse"><div class="cs-bh"><div><div class="mono">Browse</div><h2 class="rq-h">All ${ALL.length} cases</h2></div>
     <div class="cs-bf">${[["all","All"],["new","Not seen"],["shaky","Shaky"],["known","Known"]].map(([k,l])=>`<button type="button" class="cd-chip ${sel.st===k?"on":""}" data-st="${k}">${l} <small>${cnt[k]}</small></button>`).join("")}</div></div>
     <input class="cd-in cs-q" type="search" placeholder="Filter by name, hook, fact or doctrine…" value="${esc(sel.q)}" aria-label="Filter cases">
     <div class="cs-legend"><span><i class="cs-st known"></i>known</span><span><i class="cs-st shaky"></i>shaky</span><span><i class="cs-st seen"></i>seen</span><span><i class="cs-st new"></i>not seen</span><span class="cd-muted">· tap a case to open it</span></div>
     <div class="cs-grid">${grid()}</div></section>`;
   const q=$(".cs-q",m);q.oninput=()=>{sel.q=q.value;save();$(".cs-grid",m).innerHTML=grid();};};
  m.onclick=e=>{if(tab!=="cases")return;const t=e.target;
   const md=t.closest("[data-mode]");if(md){const k=md.dataset.mode;
     if(CS_TIMED.includes(k))sel.special=sel.special===k?null:k;
     else if(sel.special){sel.special=null;if(!sel.modes.includes(k))sel.modes=sel.modes.concat(k);}
     else sel.modes=sel.modes.includes(k)?sel.modes.filter(x=>x!==k):CS_CARD.filter(x=>x===k||sel.modes.includes(x));
     sel.mode=sel.special||(sel.modes.length===1?sel.modes[0]:"mix");save();draw();return;}
   if(t.closest("[data-mixall]")){sel.special=null;sel.modes=CS_CARD.slice();sel.mode="mix";save();draw();return;}
   const dk=t.closest("[data-dk]");if(dk){const k=dk.dataset.dk;sel.decks=k==="*"?(allOn()?[]:CS_TOPICS.slice()):sel.decks.includes(k)?sel.decks.filter(x=>x!==k):sel.decks.concat(k);save();draw();return;}
   const n=t.closest("[data-n]");if(n){sel.n=+n.dataset.n;save();draw();return;}
   const st=t.closest("[data-st]");if(st){sel.st=st.dataset.st;save();$$(".cs-bf .cd-chip",m).forEach(b=>b.classList.toggle("on",b.dataset.st===sel.st));$(".cs-grid",m).innerHTML=grid();return;}
   if(t.closest("[data-weak]")){sel.weak=t.closest("[data-weak]").checked;save();draw();return;}
   if(t.closest("[data-go]")){const P=pool();const rank=id=>csWeak(id)&&csDue(id)?0:!csP[id]?1:csDue(id)?2:3;let q=csSh(P.slice()).sort((a,b)=>rank(a)-rank(b));
     const mode=M();if(mode==="cards"&&!sel.modes.length)return;if(mode!=="speed"&&sel.n)q=q.slice(0,sel.n);csStart(q,mode,mode==="speed"?P:null,sel.modes.slice());}};
  m.onkeydown=null;draw();}

// a mixed round: one of the chosen games for each card (Twin only where the case has a look-alike)
const csMixPick=(id,modes)=>{const o=modes.filter(k=>k!=="twin"||csHasTwin(id));return o.length?o[Math.floor(Math.random()*o.length)]:"who";};
function csStart(ids,mode,pool,modes){if(CS_CARD.includes(mode)){modes=[mode];mode="cards";}if(mode==="mix"){modes=CS_CARD.slice();mode="cards";}
  modes=(modes||[]).filter(k=>CS_CARD.includes(k));if(mode==="cards"&&!modes.length)modes=["classic"];
  CS={q:ids.slice(),i:0,mode,modes,res:{},log:[],again:{},cur:null,done:false,streak:0,top:0,best0:store.get("csBest",0),pool:pool||ids.slice()};
  if(mode==="match"){CS.boards=[];CS.q=ids.slice().sort((x,y)=>CS_TOPICS.indexOf(CASE[x].t)-CS_TOPICS.indexOf(CASE[y].t));const q=CS.q.slice(); // boards stay within a chapter where they can, so the doctrines look alike
   while(q.length){let k=Math.min(5,q.length);if(q.length-k===1)k=Math.min(4,q.length);CS.boards.push(q.splice(0,k));}CS.bi=0;}
  if(mode==="speed"){CS.left=60;CS.score=0;CS.right=0;CS.tried=0;CS.missed=[];CS.q=csSh(CS.pool.slice());}
  csFocus(true);go("cases");}
// streak and grade bookkeeping shared by every mode
function csTally(id,g,requeue){csGrade(id,g);CS.res[id]=Math.min(CS.res[id]||3,g);CS.log[CS.i]=g;
  if(g===3){CS.streak++;CS.pop=true;CS.top=Math.max(CS.top,CS.streak);if(CS.streak>store.get("csBest",0))store.set("csBest",CS.streak);}else CS.streak=0;
  if(requeue&&g<3){const n=CS.again[id]||0;if(n<2){CS.again[id]=n+1;CS.q.splice(Math.min(CS.q.length,CS.i+4),0,id);toast("You'll see this case again in a few cards");}}}
function csNext(m){const card=$(".rq-card",m),nx=()=>{CS.busy=false;CS.i++;CS.cur=null;if(CS.i>=CS.q.length)CS.done=true;go("cases");};
  if(CS.busy)return;CS.busy=true;if(card&&!matchMedia("(prefers-reduced-motion:reduce)").matches){card.classList.add("out","out"+(CS.log[CS.i]||3));setTimeout(nx,240);}else nx();}
function csEnd(){const done=Object.keys(CS.res).length;if(CS.mode==="speed"){clearInterval(CS.tm);CS.done=true;go("cases");return;}
  if(!done){CS=null;csFocus(false);go("cases");return;}ask(`End this round? You've played ${done} case${done===1?"":"s"}.`,"End round",()=>{CS.done=true;go("cases");},"Keep going");}
const csTop=(label,right)=>{const many=CS.q.length>40;
  const dots=CS.mode==="speed"?`<div class="rq-prog cs-time"><span style="width:${CS.left/60*100}%"></span></div>`:many?`<div class="rq-prog"><span style="width:${CS.i/CS.q.length*100}%"></span></div>`:`<div class="rq-dots" aria-hidden="true">${CS.q.map((_,k)=>`<span class="${k<CS.i?["","miss","part","hit"][CS.log[k]]:k===CS.i?"cur":""}"></span>`).join("")}</div>`;
  return `<div class="rq-top"><span class="rq-meta">${label}</span><span class="rq-streak ${CS.streak?"on":""} ${CS.pop?"pop":""}" title="Streak">🔥 <b>${CS.streak}</b></span>${right}<button type="button" class="cd-btn sm" data-end>End <kbd>Esc</kbd></button></div>${dots}`;};

function csRun(m){
  if(CS.mode==="match")return csMatch(m);if(CS.mode==="speed")return csSpeed(m);
  const id=CS.q[CS.i],c=CASE[id];if(!c){CS.i++;if(CS.i>=CS.q.length)CS.done=true;return V.cases(m);}
  if(!CS.cur||CS.cur.id!==id){const md=CS.modes.length>1?csMixPick(id,CS.modes):CS.modes[0];CS.cur={id,m:md,phase:"ask",ans:"",fresh:true};
    if(md==="who")CS.cur.opts=csOpts(c,4);if(md==="twin"){const tw=csTwin(c);if(tw)CS.cur.opts=csSh([id,tw]);else{CS.cur.m="who";CS.cur.opts=csOpts(c,4);}}}
  const S=CS.cur,mode=S.m,[ca,cb]=csTn(c.t),mi=csMode(mode);
  const label=`${CS.modes.length>1?"🎲 ":""}${mi[3]} ${mi[1]} · ${esc(ca)}`;
  let body="";
  if(mode==="who"||mode==="twin"){
   const prompt=mode==="who"?`<div class="rq-k">${esc(ca)}${cb?` · ${esc(cb)}`:""}</div><h3 class="rq-q">Who's that case?</h3><div class="cs-facts">${csHide(c.f,[id])}</div>`
    :`<div class="rq-k">${esc(ca)} · ${esc(c.g)}</div><h3 class="rq-q">Which of these two held this?</h3><blockquote class="cs-doc">${csHide(c.d,S.opts)}</blockquote>`;
   const opts=`<div class="cs-opts ${mode==="twin"?"two":""}">${S.opts.map((o,k)=>{const cls=S.phase==="ask"?"":o===id?"ok":o===S.pick?"no":"dim";
     return `<button type="button" class="cs-opt ${cls}" data-pick="${o}" ${S.phase==="ask"?"":"disabled"}><kbd>${k+1}</kbd>${csName(o,1)}${S.phase!=="ask"&&(o===id||o===S.pick)?`<span class="cs-oh">${hook(CASE[o])}</span>`:""}</button>`;}).join("")}</div>`;
   let after="";
   if(S.phase==="check"){const right=S.pick===id;
    after=`<div class="cs-verdict ${right?"hit":"miss"}"><span class="rq-ic ${right?"hit":"miss"}">${right?"✓":"✗"}</span><div><b>${right?"Right!":"Not quite."}</b> ${mode==="who"?`It's <i>${esc(c.n)}</i>.`:`<i>${esc(c.n)}</i> held it.`}</div></div>
     ${mode==="twin"?`<div class="cs-cmp">${S.opts.map(o=>`<div class="${o===id?"ok":""}"><div class="rq-lbl">${esc(CASE[o].n)}</div><p>${CASE[o].d}</p></div>`).join("")}</div>`
      :`<div class="cs-ans"><div class="rq-lbl">Doctrine</div><p>${c.d}</p><div class="rq-lbl">Ruling</div><p>${c.r}</p></div>`}
     <div class="cs-nextrow"><button type="button" class="rq-x" data-opencase>Open the full case →</button><button type="button" class="cd-btn pri" data-next>Next <kbd>Enter</kbd></button></div>`;}
   body=prompt+opts+after;}
  else if(mode==="name"){
   const prompt=`<div class="rq-k">${esc(ca)}${cb?` · ${esc(cb)}`:""}</div><h3 class="rq-q">Which case held this?</h3><blockquote class="cs-doc">${csHide(c.d,[id])}</blockquote>`;
   if(S.phase==="ask")body=prompt+`<div class="rq-name"><label class="rq-in"><textarea rows="1" data-a="0" placeholder="Type the case name, e.g. ${esc(SHORT[CASES[(CASES.indexOf(c)+7)%CASES.length].id]||"Bull")}" aria-label="Case name" autocomplete="off" spellcheck="false">${esc(S.ans)}</textarea></label></div>
     <div class="rq-act"><button type="button" class="cd-btn ghost" data-reveal>I don't know, show me</button><button type="button" class="cd-btn pri" data-check>Check <kbd>Enter</kbd></button></div>`;
   else{const r=S.r,tys=r.ty.filter(([w,k])=>w!==k);S.sug=r.v==="hit"?3:1;
    body=prompt+`<div class="cs-verdict ${r.v}"><span class="rq-ic ${r.v}">${r.v==="hit"?"✓":"✗"}</span><div>${S.ans.trim()?`You wrote <b>${esc(S.ans.trim())}</b>. `:""}${r.v==="hit"?"Right: ":r.other?`That's <i>${esc(CASE[r.other].n)}</i>. The answer is `:"The answer is "}<i>${esc(c.n)}</i> ${hook(c)}</div></div>
     ${tys.length?`<div class="rq-typo"><span aria-hidden="true">✎</span> <span>Spelling: ${tys.map(([w,k])=>`<b class="bad">${esc(w)}</b> → <b>${esc(k)}</b>`).join(", ")} <span class="cd-muted">(counted anyway)</span></span></div>`:""}
     ${csGrades(S.sug,true)}`;}}
  else{ // classic: the name on the front, everything on the back, then an Anki-style self-check
   const front=`<div class="rq-k">${esc(ca)}${cb?` · ${esc(cb)}`:""}</div><div class="cs-cl-front ph-${S.phase}"><div class="cs-cl-g">${esc(c.g||"")}</div><h3 class="cs-cl-name">${esc(c.n)}</h3><div class="cs-cl-cite">${esc(c.c||"")}</div><div class="cs-cl-hook">${hook(c)}</div></div>`;
   if(S.phase==="ask")body=front+`<p class="cs-cl-cue">Before you flip: the <b>facts</b>, the <b>ruling</b>, <b>why</b>, and the <b>doctrine</b>. Say them out loud.</p>
     <div class="rq-act cs-cl-act"><button type="button" class="cd-btn pri cs-cl-flip" data-flip>Show the back <kbd>Space</kbd></button></div>`;
   else body=front+`<div class="cs-cl-back"><section class="cs-cl-f"><div class="rq-lbl">Facts</div><div class="cs-cl-tx">${c.f}</div></section>
     <section class="cs-cl-rw"><div class="cs-cl-b ruling hc-${c.hc}"><div class="rq-lbl">Ruling</div><div class="cs-cl-tx">${c.r}</div></div><div class="cs-cl-b"><div class="rq-lbl">Why</div><div class="cs-cl-tx">${c.w}</div></div><div class="cs-cl-b doc"><div class="rq-lbl">Doctrine</div><div class="cs-cl-tx">${c.d}</div></div></section></div>
     ${c.k&&c.k.length?`<details class="cs-cl-k"><summary>Recit nitpicks <small>${c.k.length}</small></summary><ul>${c.k.map(x=>`<li>${x}</li>`).join("")}</ul></details>`:""}
     ${csAnki(id)}`;}
  m.innerHTML=`<div class="rq-run cs-run">${csTop(label,`<span class="rq-of"><b>${CS.i+1}</b> / ${CS.q.length}</span>`)}<div class="cd-card rq-card ph-${S.phase} ${S.fresh?"fresh":""}">${body}</div></div>`;
  CS.pop=false;S.fresh=false;
  const ta=$("textarea[data-a]",m);if(ta){const fit=()=>{ta.style.height="auto";ta.style.height=ta.scrollHeight+"px";};fit();ta.addEventListener("input",()=>{S.ans=ta.value;fit();});if(!coarse())ta.focus({preventScroll:true});}
  if(S.phase==="check"){const f=$(".rq-gb .sug",m)||$("[data-next]",m);if(f&&!coarse())f.focus({preventScroll:true});}
  const pick=o=>{if(S.phase!=="ask")return;S.pick=o;S.phase="check";csTally(id,o===id?3:1,true);csRun(m);};
  const doCheck=()=>{if(ta)S.ans=ta.value;S.phase="check";if(mode==="name")S.r=csNameScore(S.ans,id);csRun(m);};
  const grade=g=>{if(CS.busy||S.graded)return;S.graded=true;csTally(id,g,true);csNext(m);};
  // Again 1 · Hard 2 · Good 3 · Easy 4 (Easy is a Good that skips one step ahead)
  const anki=g=>{if(CS.busy||S.graded)return;S.graded=true;csTally(id,g===4?3:g,true);if(g===4){const p=csP[id];p.b=Math.min(4,p.b+1);p.d=now()+(RQ_IVL[p.b]||DAY);csSave();}csNext(m);};
  const flip=()=>{if(S.phase!=="ask")return;S.phase="check";S.fresh=false;csRun(m);};
  CS.key=e=>{if(tab!=="cases"||!CS||CS.done||document.querySelector(".ask-bg,.md-bg"))return;
   if(e.key==="Escape"){e.preventDefault();csEnd();return;}
   if(e.target.matches&&e.target.matches("textarea[data-a]")){if(e.key==="Enter"&&(mode==="name"&&!e.shiftKey||e.metaKey||e.ctrlKey)){e.preventDefault();doCheck();}return;}
   if((mode==="who"||mode==="twin")&&S.phase==="ask"&&/^[1-4]$/.test(e.key)){const o=S.opts[+e.key-1];if(o){e.preventDefault();pick(o);}return;}
   if((mode==="who"||mode==="twin")&&S.phase==="check"&&(e.key==="Enter"||e.key===" "||e.key==="ArrowRight")){e.preventDefault();csNext(m);return;}
   if(mode==="classic"&&S.phase==="ask"&&(e.key===" "||e.key==="Enter")){e.preventDefault();flip();return;}
   if(mode==="classic"&&S.phase==="check"&&/^[1-4]$/.test(e.key)&&!e.metaKey&&!e.ctrlKey&&!e.altKey){e.preventDefault();anki(+e.key);return;}
   if(mode==="name"&&S.phase==="check"&&/^[123]$/.test(e.key)&&!e.metaKey&&!e.ctrlKey&&!e.altKey){e.preventDefault();grade(+e.key);}};
  m.onkeydown=null;
  m.onclick=e=>{if(tab!=="cases")return;const t=e.target;
   const p=t.closest("[data-pick]");if(p){pick(p.dataset.pick);return;}
   if(t.closest("[data-next]")){csNext(m);return;}
   if(t.closest("[data-check]")||t.closest("[data-reveal]")){doCheck();return;}
   if(t.closest("[data-flip]")){flip();return;}
   const ak=t.closest("[data-ak]");if(ak){anki(+ak.dataset.ak);return;}
   const g=t.closest("[data-g]");if(g){grade(+g.dataset.g);return;}
   if(t.closest("[data-opencase]")){openCase(id);return;}
   if(t.closest("[data-end]"))csEnd();
   if(mode==="classic"&&S.phase==="ask"&&t.closest(".rq-card")&&!t.closest("button,a,summary"))flip();};
  // phones: tap the card to flip it; after the flip, swipe left for Again, right for Good, up for Easy
  if(mode==="classic"){const card=$(".rq-card",m);let sx=0,sy=0;
   card.addEventListener("touchstart",e=>{const p=e.touches[0];sx=p.clientX;sy=p.clientY;},{passive:true});
   card.addEventListener("touchend",e=>{if(S.phase!=="check"||e.target.closest("button,summary,a,details"))return;const p=e.changedTouches[0],dx=p.clientX-sx,dy=p.clientY-sy;
     if(Math.abs(dx)>80&&Math.abs(dx)>Math.abs(dy)*1.5)anki(dx>0?3:1);else if(dy<-90&&Math.abs(dy)>Math.abs(dx)*1.5)anki(4);});}}
// how long until the card comes back, for each Anki button
const csIvl=ms=>ms<=0?"now":ms<36e5?`${Math.round(ms/6e4)} min`:ms<DAY?`${Math.round(ms/36e5)} h`:`${Math.round(ms/DAY)} d`;
function csAnki(id){const b=(csP[id]&&csP[id].b)||0;
  const B=[[1,"Again","✗","this round"],[2,"Hard","≈","this round · "+csIvl(10*6e4)],[3,"Good","✓",csIvl(RQ_IVL[Math.min(4,b+1)])],[4,"Easy","★",csIvl(RQ_IVL[Math.min(4,b+2)])]];
  return `<div class="rq-grade"><div class="rq-gb cs-ak">${B.map(([g,l,i,sub])=>`<button type="button" class="rq-g${Math.min(g,3)} cs-ak${g}" data-ak="${g}"><span class="rq-gl"><span class="rq-gi">${i}</span> ${l}<kbd>${g}</kbd></span><small>${sub}</small></button>`).join("")}</div>
  <div class="rq-more"><span class="cd-muted">${coarse()?"Swipe ← Again · → Good · ↑ Easy":"How well did you recall it? Again and Hard come back in this round."}</span><button type="button" class="rq-x" data-opencase>Open the full case →</button></div></div>`;}
const csGrades=(sug,ask)=>`<div class="rq-grade"><div class="rq-gb">${[[1,"Blanked","✗","do it again"],[2,"Missed some","≈","do it again"],[3,"Got it","✓","next card"]].map(([g,l,i,sub])=>`<button type="button" class="rq-g${g} ${sug===g?"sug":""}" data-g="${g}"><span class="rq-gl"><span class="rq-gi">${i}</span> ${l}<kbd>${g}</kbd></span><small>${sub}</small></button>`).join("")}</div>
  <div class="rq-more"><span class="cd-muted">${ask?"The highlighted button is a suggestion: you decide.":"Grade yourself: did you get the ruling and the reason?"}</span><button type="button" class="rq-x" data-opencase>Open the full case →</button></div></div>`;

// ---- Match-up: tap a case, then its doctrine ----
function csMatch(m){
  const ids=CS.boards[CS.bi];if(!ids){CS.done=true;return V.cases(m);}
  if(!CS.cur||CS.cur.b!==CS.bi)CS.cur={b:CS.bi,L:csSh(ids.slice()),R:csSh(ids.slice()),done:{},bad:{},sel:null,t0:0,fresh:true};
  const S=CS.cur,left=CS.boards.slice(CS.bi).reduce((a,b)=>a+b.length,0),clear=Object.keys(S.done).length===ids.length;
  const best=store.get("csMatchBest",0);
  m.innerHTML=`<div class="rq-run cs-run cs-mrun">${csTop(`🧩 Match-up · board ${CS.bi+1} of ${CS.boards.length}`,`<span class="rq-of cs-clock">${clear?((S.t1-S.t0)/1000).toFixed(1):S.t0?((now()-S.t0)/1000).toFixed(1):"0.0"} s</span>`)}
   <div class="cd-card rq-card ${S.fresh?"fresh":""}"><div class="rq-k">Tap a case, then the doctrine it stands for</div>
    <div class="cs-mx"><div class="cs-ml">${S.L.map(id=>`<button type="button" class="cs-mi ${S.done[id]?"ok":""} ${S.sel&&S.sel.s==="L"&&S.sel.id===id?"on":""}" data-ml="${id}" ${S.done[id]?"disabled":""}>${csName(id,1)}</button>`).join("")}</div>
     <div class="cs-mr">${S.R.map(id=>`<button type="button" class="cs-mi doc ${S.done[id]?"ok":""} ${S.sel&&S.sel.s==="R"&&S.sel.id===id?"on":""}" data-mr="${id}" ${S.done[id]?"disabled":""}>${csHide(esc(strip(CASE[id].d)),ids)}</button>`).join("")}</div></div>
    ${clear?`<div class="cs-verdict hit"><span class="rq-ic hit">✓</span><div><b>Board cleared in ${((S.t1-S.t0)/1000).toFixed(1)} s</b>${S.rec?" · <i>new record!</i>":best?` · best ${(best/1000).toFixed(1)} s`:""}${Object.keys(S.bad).length?` · ${Object.keys(S.bad).length} mismatched`:" · no mistakes"}</div></div>
     <div class="cs-nextrow"><span></span><button type="button" class="cd-btn pri" data-nextb>${CS.bi+1<CS.boards.length?"Next board":"See results"} <kbd>Enter</kbd></button></div>`:""}
   </div></div>`;
  S.fresh=false;clearInterval(CS.tm);if(S.t0&&!clear)CS.tm=setInterval(()=>{const el=$(".cs-clock",m);if(!el||!CS||CS.mode!=="match"){clearInterval(CS&&CS.tm);return;}el.textContent=((now()-S.t0)/1000).toFixed(1)+" s";},100);
  const tryPair=(a,b)=>{if(a===b){S.done[a]=1;CS.i=CS.boards.slice(0,CS.bi).reduce((x,y)=>x+y.length,0)+Object.keys(S.done).length-1;csTally(a,S.bad[a]?1:3,false);
      if(Object.keys(S.done).length===ids.length){S.t1=now();clearInterval(CS.tm);const tm=S.t1-S.t0;if(ids.length>=5&&!Object.keys(S.bad).length&&(!best||tm<best)){store.set("csMatchBest",tm);S.rec=true;}}
      S.sel=null;csMatch(m);}
    else{S.bad[a]=1;S.bad[b]=1;CS.streak=0;const els=[$(`[data-ml="${a}"]`,m),$(`[data-mr="${b}"]`,m)];els.forEach(x=>x&&x.classList.add("shake"));S.sel=null;setTimeout(()=>csMatch(m),380);}};
  CS.key=e=>{if(tab!=="cases"||!CS||CS.done||document.querySelector(".ask-bg,.md-bg"))return;if(e.key==="Escape"){e.preventDefault();csEnd();return;}
   if(clear&&(e.key==="Enter"||e.key===" ")){e.preventDefault();CS.bi++;CS.cur=null;if(CS.bi>=CS.boards.length)CS.done=true;go("cases");}};
  m.onkeydown=null;
  m.onclick=e=>{if(tab!=="cases")return;const t=e.target;if(t.closest("[data-end]")){csEnd();return;}
   if(t.closest("[data-nextb]")){CS.bi++;CS.cur=null;if(CS.bi>=CS.boards.length)CS.done=true;go("cases");return;}
   const l=t.closest("[data-ml]"),r=t.closest("[data-mr]");if(!l&&!r)return;if(!S.t0)S.t0=now();
   const s=l?"L":"R",id=(l||r).dataset[l?"ml":"mr"];
   if(S.sel&&S.sel.s!==s){const a=s==="L"?id:S.sel.id,b=s==="R"?id:S.sel.id;tryPair(a,b);return;}
   S.sel=S.sel&&S.sel.s===s&&S.sel.id===id?null:{s,id};csMatch(m);};}

// ---- Speed round: 60 seconds of Who's that case?, with a combo multiplier ----
function csSpeed(m){
  if(!CS.cur){if(CS.i>=CS.q.length){CS.q=CS.q.concat(csSh(CS.pool.slice()));}const id=CS.q[CS.i];CS.cur={id,opts:csOpts(CASE[id],4),fresh:true};}
  const S=CS.cur,c=CASE[S.id],mult=Math.min(3,1+Math.floor(CS.streak/3));
  m.innerHTML=`<div class="rq-run cs-run">${csTop(`⚡ Speed round`,`<span class="rq-of cs-score"><b>${CS.score}</b> pts${mult>1?` <i class="cs-mult">×${mult}</i>`:""}</span><span class="rq-of cs-clock"><b>${CS.left}</b> s</span>`)}
   <div class="cd-card rq-card ${S.fresh?"fresh":""}"><div class="rq-k">${esc(csTn(c.t)[0])}</div><div class="cs-facts sm">${csHide(c.f,[S.id])}</div>
    <div class="cs-opts">${S.opts.map((o,k)=>`<button type="button" class="cs-opt ${S.flash?(o===S.id?"ok":o===S.pick?"no":"dim"):""}" data-pick="${o}"><kbd>${k+1}</kbd>${csName(o,1)}</button>`).join("")}</div></div></div>`;
  S.fresh=false;
  if(!CS.tm){CS.tm=setInterval(()=>{if(!CS||CS.mode!=="speed"){clearInterval(CS&&CS.tm);return;}CS.left--;const el=$(".cs-clock b",m),bar=$(".cs-time span",m);if(el)el.textContent=CS.left;if(bar)bar.style.width=(CS.left/60*100)+"%";
    if(CS.left<=0){clearInterval(CS.tm);CS.done=true;if(tab==="cases")go("cases");}},1000);}
  const pick=o=>{if(S.flash||CS.done)return;S.flash=true;S.pick=o;CS.tried++;const ok=o===S.id;csGrade(S.id,ok?3:1);
    if(ok){CS.right++;CS.score+=Math.min(3,1+Math.floor(CS.streak/3));CS.streak++;CS.pop=true;CS.top=Math.max(CS.top,CS.streak);if(CS.streak>store.get("csBest",0))store.set("csBest",CS.streak);}else{CS.streak=0;if(!CS.missed.includes(S.id))CS.missed.push(S.id);}
    CS.res[S.id]=Math.min(CS.res[S.id]||3,ok?3:1);csSpeed(m);setTimeout(()=>{if(!CS||CS.done||CS.mode!=="speed")return;CS.i++;CS.cur=null;csSpeed(m);},ok?260:650);};
  CS.key=e=>{if(tab!=="cases"||!CS||CS.done||document.querySelector(".ask-bg,.md-bg"))return;if(e.key==="Escape"){e.preventDefault();csEnd();return;}
   if(/^[1-4]$/.test(e.key)){const o=S.opts[+e.key-1];if(o){e.preventDefault();pick(o);}}};
  m.onkeydown=null;
  m.onclick=e=>{if(tab!=="cases")return;const t=e.target;if(t.closest("[data-end]")){csEnd();return;}const p=t.closest("[data-pick]");if(p)pick(p.dataset.pick);};}
document.addEventListener("keydown",e=>{if(CS&&CS.key)CS.key(e);});

function csResults(m){
  clearInterval(CS.tm);
  const ids=Object.keys(CS.res),got=ids.filter(i=>CS.res[i]===3),some=ids.filter(i=>CS.res[i]===2),bl=ids.filter(i=>CS.res[i]===1),miss=some.concat(bl);
  let head,ring,sum;
  if(CS.mode==="speed"){const prev=store.get("csSpeedBest",0),rec=CS.score>prev;if(rec)store.set("csSpeedBest",CS.score);
    head=rec&&CS.score?"New speed record!":CS.score>=15?"Blazing!":CS.score>=8?"Nice run!":"Warm-up done: go again";
    ring=`<div class="rq-ringbox big">${rqRing(CS.tried?CS.right/CS.tried:0,132)}<div class="rq-ringt"><b>${CS.score}</b><span>points</span></div></div>`;
    sum=`<span class="hit"><b>${CS.right}</b> right</span><span class="miss"><b>${CS.tried-CS.right}</b> wrong</span><span class="st">🔥 <b>${CS.top}</b> best combo</span><span class="st">⚡ best <b>${Math.max(prev,CS.score)}</b></span>`;}
  else{const f=ids.length?got.length/ids.length:0,nb=CS.top>CS.best0&&CS.top>1;
    head=!ids.length?"No cases played":f===1?"Flawless round!":f>=.8?"Great round!":f>=.5?"Good work, keep going":"Tough set: run the misses again";
    ring=`<div class="rq-ringbox big">${rqRing(f,132)}<div class="rq-ringt"><b>${got.length}<small>/${ids.length}</small></b><span>right</span></div></div>`;
    sum=`<span class="hit"><b>${got.length}</b> right</span>${some.length?`<span class="part"><b>${some.length}</b> missed some</span>`:""}<span class="miss"><b>${bl.length}</b> missed</span><span class="st">🔥 <b>${CS.top}</b> best streak${nb?' · <i>new record!</i>':""}</span>`;}
  const again=CS.mode==="speed"?"cards":CS.mode,againModes=CS.mode==="speed"?["who"]:CS.modes;
  m.innerHTML=`<div class="rq-run"><div class="cd-card rq-done"><div class="mono">Round done · ${csModesLabel(CS.mode,CS.modes)}</div>
   <div class="rq-dhead">${ring}<div><h2 class="rq-h">${head}</h2><div class="rq-sum">${sum}</div></div></div>
   ${miss.length?`<div class="rq-lbl" style="margin-top:18px">Review these</div>${miss.map(i=>{const c=CASE[i];return c?`<details class="rq-rev"><summary><span class="rq-ic ${CS.res[i]===1?"miss":"part"}">${CS.res[i]===1?"✗":"≈"}</span><span><i>${esc(c.n)}</i> ${hook(c)}</span><small>${esc(csTn(c.t)[0])}</small></summary><div class="cs-ans"><p><b>Doctrine.</b> ${c.d}</p><p><b>Ruling.</b> ${c.r}</p><button type="button" class="rq-x" data-case="${c.id}">Open the full case →</button></div></details>`:"";}).join("")}`:""}
   <div class="cd-row" style="margin-top:18px">${miss.length?`<button class="cd-btn pri" data-again>↻ Again with the ${miss.length} missed${CS.mode==="speed"?" (Who's that case?)":""}</button>`:""}${CS.mode==="speed"?`<button class="cd-btn ${miss.length?"":"pri"}" data-speed>⚡ Play again</button>`:""}<button class="cd-btn" data-home>New round</button></div></div></div>`;
  const pool=CS.pool;m.onkeydown=null;m.onclick=e=>{if(tab!=="cases")return;if(e.target.closest("[data-again]")){csStart(miss,again,null,againModes);return;}if(e.target.closest("[data-speed]")){csStart(csSh(pool.slice()),"speed",pool,[]);return;}if(e.target.closest("[data-home]")){CS=null;go("cases");}};}
window.__cs=()=>({cases:CASES,hide:csHide,name:csNameScore,opts:csOpts,twin:csTwin,short:SHORT});
