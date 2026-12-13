// ════════ Requisites tab: type the requisites from memory (type all · fill the gap · name it) ════════
// Cards come from the verified requisite lists (ELEMENTS) and the Reviewer's requisite boxes (RQ blocks). A box that
// repeats a list is merged into it (its short labels become the bold names), so each list appears once.
// Checking is a hint, not a grade: each requisite has key terms; you still grade yourself.
const RQ_DECKS=[["just","Justifying","Art. 11",["a11"]],["exem","Exempting","Art. 12",["a12"]],["miti","Mitigating","Art. 13",["a13"]],["aggr","Aggravating & alternative","Arts. 14–15",["a14","a15"]],["part","Persons liable","Arts. 16–20",["a16"]],["fel","Felonies & stages","Arts. 2–10",["a2","a3","a4a","a4b","a5","a6","a7","a8","a9","a10"]],["pen","Penalties, extinction, civil liability","Arts. 48–113",["cx","apen","cicl","death","prob","a89","a100"]],["intro","Readings & Art. 1","Intro",["readings","intro"]]];
const RQ_STOP=new Set("the a an of to by be is are was were been being must shall should may can could would will has have had his her him he she it its they them their this that these those which who whom whose such there here and or but nor so as at in on for with from into onto than then when where while not no all any some each other own same both either one only also very just even etc art arts par paragraph article code under per via upon person offender accused party act crime felony done made does did itself himself herself".split(" "));
const rqNorm=s=>strip(String(s)).toLowerCase().replace(/[’']/g,"").replace(/[^a-z0-9ñ]+/g," ").trim();
const rqStem=w=>w.length<=4?w:w.slice(0,5);
const rqToks=s=>{const n=rqNorm(s);return n?n.split(" ").map(rqStem):[];};
// hand-tuned key terms: one array per requisite; each entry is a group of alternatives ("a|b c" = a, or the phrase b c);
// "!" marks a group that must match. A requisite counts as recalled when its required groups and at least half of all groups match.
const RQ_KEYS={
 "e-sd":[["aggre|attac|assau"],["necess|reaso","means|weapo|instr"],["provo"]],
 "e-defrel":[["aggre|attac|assau"],["necess|reaso","means|weapo"],["!provo","no part|not part|took no|did not take|had no part|parti"]],
 "e-defstr":[["aggre|attac|assau"],["necess|reaso","means|weapo"],["!reven|resen|evil|motiv|grudg|hatre|ill will"]],
 "e-necess":[["!evil|harm|dange","exist|actua|real"],["!great|grave|worse|more","injur|harm|evil"],["!other|less|alter|only","pract|means|way"]],
 "e-duty":[["!duty|right|offic"],["!necess|conse|resul|due"]],
 "e-obey":[["!order","super"],["!purpo","lawfu|legal"],["!means|metho","lawfu|legal"]],
 "e-provo":[["!no provo|none|no at all|never|absen|zero"],["!not suffi|insuf"],["!not given by|not by the|other|third|someo|anoth|not from"],["!proxi|immed|remot|not immed"]],
 "e-accident":[["!lawfu|legal"],["!due care|care|dilig|caref"],["!accid|mere"],["!fault|inten|negli"]],
 "e-irforce":[["!physi|force|viole"],["!irres|cannot resist|overp"],["!third|anoth|someo|other"]],
 "e-fear":[["!uncon|fear"],["!real|immin|actua"],["!great|equal|grave|more"]],
 "e-insup":[["!requi|law","act|duty|do"],["!fail|omit|did not|does not|refra"],["!lawfu|insup|cause"]],
 "e-provoc":[["!suffi|adequ|enough"],["!offen|victi|injur"],["!immed|proxi|recent"]],
 "e-vindic":[["!grave|serio","offen|insul|wrong"],["!vindi|reven|aveng|lapse|recent|proxi"]],
 "e-passion":[["!unlaw|suffi","act|cause|produ"],["!far|time|remov|recent|lapse|immed|proxi"]],
 "e-surrender":[["!arres|not arres|caugh"],["!autho|agent|polic|offic"],["!volun|spont|free|uncon"]],
 "e-plea":[["!spont|volun|uncon|free"],["!open|court"],["!prior|befor|evide|prese|prose"]],
 "e-illness":[["!dimin|lesse|reduc|impai"],["!consc|aware|not depri|does not depri"]],
 "e-treachery":[["!defen|unawa|surpr|posit|unarm|help"],["!consc|delib|adopt|chose|means|metho|form"]],
 "e-evprem":[["!time|when|deter|decid|resol"],["!cling|clung|overt|act|manif"],["!lapse|suffi|time|refle|consc|reflec"]],
 "e-recid":[["!trial"],["!final|convi|previ","judgm|convi"],["!title|same|code"],["!convi","new|second|offen"]],
 "e-reit":[["!trial"],["!serve|sente","equal|great|light|previ"],["!convi","new|offen"]],
 "rq-a14-2-0":[["!exerc|engag|perfo|funct"],["!not the|not victi|not again|not offen|someo|anoth"],["!know|aware"],["!prese|not preve|did not prev|despi"]],
 "rq-a14-5-0":[["!trust|confi|relia"],["!abuse|betra|explo|took advan"],["!facil|made easi|enabl|helpe"]],
 "rq-a14-7-0":[["!armed|men|perso|partic|took part|join"],["!avail|relie|aid|help|took advan"]],
 "rq-a14-13-0":[["!delib|inten","incre|augme|more|addit"],["!unnec|not neces|needl"]]
};
const RQ_ALT={"e-necess":["state of necessity","greater evil","avoidance of greater evil"],"e-passion":["passion","obfuscation"],"e-treachery":["alevosia","treachery"],"e-reit":["reiteracion","habituality"],"e-insup":["insuperable cause","lawful cause"],"e-irforce":["irresistible force"],"e-fear":["uncontrollable fear"],"e-sd":["self defense","self-defense"],"e-defrel":["defense of relatives","defense of a relative"],"e-defstr":["defense of a stranger","defense of strangers"],"e-duty":["fulfillment of duty","lawful exercise of a right","performance of duty"],"e-obey":["obedience to an order","obedience to a superior","superior order"],"e-surrender":["voluntary surrender","surrender"],"e-plea":["plea of guilty","guilty plea","voluntary plea","confession of guilt"],"e-provoc":["sufficient provocation","provocation or threat"],"e-vindic":["vindication","immediate vindication"],"e-recid":["recidivism"],"e-evprem":["evident premeditation","premeditation"],"e-accident":["accident"],"e-illness":["illness"]};
const RQ_GENERIC=/^(requisites|rule and exception|how to classify|two necessities|principles|objectives|paragraph \d requires|the two clauses, reconciled)$/i;

let RQC=null,RQ_ALL=[];
function rqCards(){ // rebuilt each time the tab renders, so the penalties toggle is respected
  const byCh={},cards={},chName={};
  TOPICS.forEach(t=>{chName[t.k]=t.n.split(" · ")[0];});
  const cw=s=>new Set(rqToks(s).filter(w=>w.length>2&&!RQ_STOP.has(w)));
  ELEMENTS.forEach(e=>{const c={id:e.id,t:e.t,n:strip(e.n),items:e.i.map(x=>({s:"",x:strip(x)})),sec:null};cards[c.id]=c;(byCh[e.t]=byCh[e.t]||[]).push(c);});
  TOPICS.forEach(t=>t.sec.forEach(s=>{let j=0;s.b.forEach(b=>{if(b.k!=="req")return;const id=`rq-${s.id}-${j++}`;
    const items=b.items.map(([n,g])=>({s:strip(n),x:strip(g||"")}));
    // a duplicate of a list in the same chapter? (same count, and most of each label's words appear in the list)
    // (scored on the short labels only: the boxes add case notes under each label, which the lists don't repeat)
    let dup=null,dsc=.55;(byCh[t.k]||[]).forEach(c=>{if(c.items.length!==items.length||c.sec)return;const all=cw(c.items.map(i=>i.x).join(" "));
      const sc=items.map(i=>{const w=[...cw(i.s||i.x)];return w.length?w.filter(x=>all.has(x)).length/w.length:0;});const v=sc.reduce((a,b)=>a+b,0)/sc.length;if(v>=dsc){dsc=v;dup=c;}});
    if(dup){dup.sec=s.id;items.forEach(i=>{let best=-1,bi=0;const w=[...cw(i.s)];dup.items.forEach((d,k)=>{const dw=cw(d.x);const v=w.filter(x=>dw.has(x)).length/(w.length||1);if(v>best){best=v;bi=k;}});if(!dup.items[bi].s&&i.s.length<70)dup.items[bi].s=i.s;});return;}
    const st=strip(s.t).replace(/^¶\s*\d+\s*/,"").replace(/^Requisite \d+ · /,""),bt=strip(b.t);
    const c={id,t:t.k,n:RQ_GENERIC.test(bt)?`${st}: ${bt.charAt(0).toLowerCase()+bt.slice(1)}`:bt,items:items.map(i=>i.x?i:{s:"",x:i.s}),sec:s.id};
    cards[id]=c;(byCh[t.k]=byCh[t.k]||[]).push(c);});}));
  Object.values(cards).forEach(c=>{c.ch=chName[c.t]||"";c.deck=(RQ_DECKS.find(d=>d[3].includes(c.t))||[])[0];c.keys=rqKeys(c);});
  RQC=cards;RQ_ALL=Object.values(cards).filter(c=>c.deck&&c.items.length>=2);return RQ_ALL;}
function rqKeys(c){
  if(RQ_KEYS[c.id]&&RQ_KEYS[c.id].length===c.items.length)return RQ_KEYS[c.id].map(gs=>gs.map(g=>({req:g[0]==="!",alts:g.replace(/^!/,"").split("|").map(a=>a.trim().split(/\s+/).map(rqStem))})));
  const ok=w=>w.length>2&&!RQ_STOP.has(w)&&!/^\d+$/.test(w);
  const toks=c.items.map(i=>{const a=rqToks(i.s).filter(ok);return [...new Set(a.length>=2||(a.length&&!c.id.startsWith("e-"))?a:a.concat(rqToks(i.x).filter(ok)))];});
  const df={};toks.forEach(ts=>ts.forEach(w=>{df[w]=(df[w]||0)+1;}));
  return toks.map(ts=>ts.map((w,i)=>[w,df[w]*10+i]).sort((a,b)=>a[1]-b[1]).slice(0,4).map(([w])=>({req:false,alts:[[w]]})));}
function rqHas(toks,alt){outer:for(let i=0;i+alt.length<=toks.length;i++){for(let j=0;j<alt.length;j++)if(toks[i+j]!==alt[j])continue outer;return true;}return false;}
// how well an answer covers one requisite: "hit" | "part" | "miss", plus the stems that matched (for highlighting)
function rqScore(toks,groups){const hit=new Set();let n=0,reqOK=true;
  groups.forEach(g=>{const a=g.alts.find(a=>rqHas(toks,a));if(a){n++;a.forEach(w=>hit.add(w));}else if(g.req)reqOK=false;});
  const need=Math.max(1,Math.ceil(groups.length*.5));return {v:reqOK&&n>=need?"hit":n?"part":"miss",hit};}
function rqNameKeys(c){const nm=c.n.replace(/\(.*?\)/g," ").replace(/^(requisites|elements) of\s+/i,"").replace(/:?\s*(requisites|the rules|what it requires).*$/i,"").replace(/\bas (mitigating|an exempting circumstance)\b/i,"");
  const ws=[...new Set(rqToks(nm).filter(w=>w.length>2&&!RQ_STOP.has(w)))];return {ws,alts:(RQ_ALT[c.id]||[]).map(a=>rqToks(a))};}
function rqNameScore(ans,c){const t=rqToks(ans),k=rqNameKeys(c);if(k.alts.some(a=>a.length&&rqHas(t,a)))return "hit";const n=k.ws.filter(w=>t.includes(w)).length;return n>=Math.max(1,k.ws.length<=2?k.ws.length:Math.ceil(k.ws.length*.6))?"hit":n?"part":"miss";}
const rqMark=(s,hit)=>esc(s).replace(/[A-Za-zÀ-ÿñÑ0-9’']+/g,w=>hit.has(rqStem(w.toLowerCase().replace(/[’']/g,"")))?`<mark>${w}</mark>`:w);

// ---- progress: a small spaced-repetition box per card (0–4), with the last grade ----
let rqP=store.get("rqP",{});
const RQ_IVL=[0,10*6e4,6*36e5,DAY,3*DAY];
const rqSave=()=>store.set("rqP",rqP);
const rqWeak=c=>{const p=rqP[c.id];return !!p&&p.g<3;};
const rqDue=c=>{const p=rqP[c.id];return !p||p.d<=now();};
function rqGrade(id,g){const p=rqP[id]||{b:0,n:0};p.n++;p.g=g;p.b=g===3?Math.min(4,p.b+1):g===2?Math.max(0,Math.min(p.b,1)):0;p.d=now()+(g===3?RQ_IVL[p.b]||DAY:g===2?10*6e4:0);rqP[id]=p;rqSave();}
const rqMast=cs=>cs.length?cs.reduce((a,c)=>a+((rqP[c.id]&&rqP[c.id].b)||0),0)/(cs.length*4):0;

let RS=null;
const RQ_MODES=[["all","Type all","See the name; type every requisite."],["gap","Fill the gap","See all but one; type the missing one."],["name","Name it","See the requisites; type what they belong to."]];
V.reqs=m=>{rqCards();if(RS&&!RS.done)return rqRun(m);if(RS&&RS.done)return rqResults(m);rqHome(m);};
function rqHome(m){
  const sel=Object.assign({mode:"all",decks:["miti"],n:10,weak:false},store.get("rqSel",{}));const save=()=>store.set("rqSel",sel);
  const inDeck=d=>RQ_ALL.filter(c=>c.deck===d),allOn=()=>RQ_DECKS.every(d=>!inDeck(d[0]).length||sel.decks.includes(d[0]));
  const pool=()=>RQ_ALL.filter(c=>sel.decks.includes(c.deck)&&(!sel.weak||rqWeak(c))&&(sel.mode!=="name"||rqNamable(c)));
  const draw=()=>{const P=pool(),seen=RQ_ALL.filter(c=>rqP[c.id]).length,weak=RQ_ALL.filter(rqWeak).length;
   m.innerHTML=`<div class="cd-card rq-home">
    <div class="mono">Type-in recall · ${RQ_ALL.length} cards</div><h2 style="margin:4px 0 2px">Requisites</h2>
    <p class="cd-muted" style="margin:0 0 12px">Type the requisites from memory, then check. Key words light up as a hint, but you grade yourself: misses come back sooner and go on your weak list. You've tried ${seen} card${seen===1?"":"s"}; ${weak} ${weak===1?"is":"are"} weak.</p>
    <div class="rq-modes" role="radiogroup" aria-label="Mode">${RQ_MODES.map(([k,l,d])=>`<button type="button" class="rq-mode ${sel.mode===k?"on":""}" data-mode="${k}" role="radio" aria-checked="${sel.mode===k}"><b>${l}</b><span>${d}</span></button>`).join("")}</div>
    <div class="rq-lbl">Decks <button type="button" class="rq-x" data-dk="*">${allOn()?"Clear":"Select all"}</button></div>
    <div class="rq-decks">${RQ_DECKS.map(([k,l,a])=>{const cs=inDeck(k);if(!cs.length)return"";const ms=rqMast(cs),w=cs.filter(rqWeak).length;
      return `<button type="button" class="rq-deck ${sel.decks.includes(k)?"on":""}" data-dk="${k}" aria-pressed="${sel.decks.includes(k)}"><span class="rq-dn">${l}</span><span class="rq-da">${a} · ${cs.length} cards${w?` · <i>${w} weak</i>`:""}</span><span class="rq-bar"><span style="width:${Math.round(ms*100)}%"></span></span></button>`;}).join("")}</div>
    <div class="rq-opts"><span class="rq-lbl">Cards</span>${[10,15,25,0].map(n=>`<button type="button" class="cd-chip ${sel.n===n?"on":""}" data-n="${n}">${n||"All"}</button>`).join("")}
     <label class="qz-sw"><input type="checkbox" data-weak ${sel.weak?"checked":""} ${weak?"":"disabled"}> Only my weak ones${weak?` (${RQ_ALL.filter(c=>rqWeak(c)&&sel.decks.includes(c.deck)).length})`:""}</label></div>
    <div class="cd-row" style="margin-top:14px"><button class="cd-btn pri" data-go ${P.length?"":"disabled"}>▶ Start (${sel.n?Math.min(sel.n,P.length):P.length})</button><span class="cd-muted">${sel.decks.length?`${P.length} card${P.length===1?"":"s"} in this selection`:"Pick at least one deck"}${sel.mode==="name"?" · Name it works best on one or two decks":""}</span></div>
   </div>`;};
  m.onclick=e=>{if(tab!=="reqs")return;const t=e.target;
   const md=t.closest("[data-mode]");if(md){sel.mode=md.dataset.mode;save();draw();return;}
   const dk=t.closest("[data-dk]");if(dk){const k=dk.dataset.dk;sel.decks=k==="*"?(allOn()?[]:RQ_DECKS.map(d=>d[0])):sel.decks.includes(k)?sel.decks.filter(x=>x!==k):sel.decks.concat(k);save();draw();return;}
   const n=t.closest("[data-n]");if(n){sel.n=+n.dataset.n;save();draw();return;}
   if(t.closest("[data-weak]")){sel.weak=t.closest("[data-weak]").checked;save();draw();return;}
   if(t.closest("[data-go]")){const P=pool();const sh=a=>{for(let i=a.length-1;i>0;i--){const j=Math.floor(Math.random()*(i+1));[a[i],a[j]]=[a[j],a[i]];}return a;};
     const rank=c=>rqWeak(c)&&rqDue(c)?0:!rqP[c.id]?1:rqDue(c)?2:3;let q=sh(P.slice()).sort((a,b)=>rank(a)-rank(b));if(sel.n)q=q.slice(0,sel.n);
     rqStart(q.map(c=>c.id),sel.mode);}};
  m.onkeydown=null;draw();}
// Name it needs a list that belongs to something you can name (requisites or elements), not a comparison or a set of rules
const rqNamable=c=>!/\bvs\.?\b|kinds|rules|how |two concepts|key differences|characteristics/i.test(c.n)&&(/requisite|element/i.test(c.n)||c.items.some(i=>i.s)||!!RQ_ALT[c.id]);
function rqStart(ids,mode){RS={q:ids,i:0,mode,res:{},again:new Set(),cur:null,done:false};go("reqs");}
function rqRun(m){
  const id=RS.q[RS.i],c=RQC[id];if(!c){RS.i++;if(RS.i>=RS.q.length)RS.done=true;return V.reqs(m);}
  if(!RS.cur||RS.cur.id!==id)RS.cur={id,phase:"ask",ans:[],gap:Math.floor(Math.random()*c.items.length)};
  const S=RS.cur,mode=RS.mode,N=c.items.length,lbl=RQ_DECKS.find(d=>d[0]===c.deck);
  const itemHTML=(it,k)=>`<li>${it.s?`<b>${esc(it.s)}</b>${it.x?`<span class="rq-g">${esc(it.x)}</span>`:""}`:esc(it.x)}</li>`;
  const ta=(k,ph)=>`<label class="rq-in"><span class="rq-num">${k+1}</span><textarea rows="1" data-a="${k}" placeholder="${ph}" autocomplete="off" autocapitalize="sentences" spellcheck="false">${esc(S.ans[k]||"")}</textarea></label>`;
  let body="",prompt="";
  if(mode==="name"){prompt=`<div class="rq-k">${esc(c.ch)} · what are these the requisites of?</div><ol class="rq-ref rq-shown">${c.items.map(itemHTML).join("")}</ol>`;
   body=S.phase==="ask"?`<label class="rq-in rq-name"><textarea rows="1" data-a="0" placeholder="Type the name, e.g. voluntary surrender" autocomplete="off" spellcheck="false">${esc(S.ans[0]||"")}</textarea></label>`:"";}
  else{prompt=`<div class="rq-k">${esc(c.ch)}${c.sec?"":" · Reyes"}</div><h3 class="rq-q">${esc(c.n)}</h3><div class="rq-cnt">${N} ${/element/i.test(c.n)?"elements":/requisite/i.test(c.n)||c.id.startsWith("rq-")?"requisites":"points"}${mode==="gap"?" · one is missing":" · any order"}</div>`;
   if(mode==="gap")body=`<ol class="rq-ref rq-shown">${c.items.map((it,k)=>k===S.gap?(S.phase==="ask"?`<li class="rq-hole">${ta(0,"Type the missing one…").replace(/<span class="rq-num">1<\/span>/,"")}</li>`:`<li class="rq-hole done">…</li>`):itemHTML(it,k)).join("")}</ol>`;
   else if(S.phase==="ask")body=`<div class="rq-ins">${c.items.map((_,k)=>ta(k,k===0?"First requisite…":"")).join("")}</div>`;}
  let check="";
  if(S.phase==="check"){
   if(mode==="name"){const v=rqNameScore(S.ans[0]||"",c);S.sug=v==="hit"?3:v==="part"?2:1;
    check=`<div class="rq-yours"><span class="rq-lbl">Your answer</span><p>${esc(S.ans[0]||"—")}</p></div><div class="rq-verdict ${v}">${v==="hit"?"✓ Looks right":v==="part"?"≈ Close":"✗ Not it"}: <b>${esc(c.n)}</b></div>`;}
   else{const ansText=mode==="gap"?(S.ans[0]||""):S.ans.join(" \n "),toks=rqToks(ansText),hit=new Set();
    const idx=mode==="gap"?[S.gap]:c.items.map((_,k)=>k);
    const sc=idx.map(k=>{const r=rqScore(toks,c.keys[k]);r.hit.forEach(w=>hit.add(w));return [k,r.v];});
    const nh=sc.filter(x=>x[1]==="hit").length,np=sc.filter(x=>x[1]==="part").length;S.sug=nh===sc.length?3:nh+np>0?2:1;
    const yours=mode==="gap"?[S.ans[0]||""]:S.ans.filter(a=>a&&a.trim());
    check=`<div class="rq-yours"><span class="rq-lbl">Your answer${yours.length>1?"s":""}</span>${yours.length?`<ol>${yours.map(a=>`<li>${rqMark(a,hit)}</li>`).join("")}</ol>`:"<p>—</p>"}</div>
    <div class="rq-lbl">${mode==="gap"?"The missing one":"The requisites"} <span class="rq-hint">✓ key words found · ≈ partly · ○ not found</span></div>
    <ol class="rq-ref rq-res">${sc.map(([k,v])=>`<li class="${v}" value="${k+1}"><span class="rq-ic" aria-label="${v==="hit"?"found":v==="part"?"partly found":"not found"}">${v==="hit"?"✓":v==="part"?"≈":"○"}</span><div>${c.items[k].s?`<b>${esc(c.items[k].s)}</b>${c.items[k].x?`<span class="rq-g">${esc(c.items[k].x)}</span>`:""}`:esc(c.items[k].x)}</div></li>`).join("")}</ol>`;}
   check+=`<div class="rq-grade"><span class="rq-lbl">How did you do?</span><div class="rq-gb">${[[1,"Blanked","✗"],[2,"Missed some","≈"],[3,"Got it","✓"]].map(([g,l,i])=>`<button type="button" class="rq-g${g} ${S.sug===g?"sug":""}" data-g="${g}"><span>${i}</span> ${l}<kbd>${g}</kbd></button>`).join("")}</div>
    <div class="rq-more">${c.sec?`<button type="button" class="rq-x" data-open>Read it in the Reviewer →</button>`:`<button type="button" class="rq-x" data-opench>Open the chapter →</button>`}</div></div>`;}
  m.innerHTML=`<div class="rq-top"><span>${lbl?esc(lbl[1]):""} · ${RQ_MODES.find(x=>x[0]===mode)[1]} · <b>${RS.i+1}</b> of ${RS.q.length}</span><button type="button" class="cd-btn sm" data-end>End</button></div>
   <div class="rq-prog"><span style="width:${RS.i/RS.q.length*100}%"></span></div>
   <div class="cd-card rq-card ${S.phase}">${prompt}${body}
    ${S.phase==="ask"?`<div class="rq-act"><button type="button" class="cd-btn ghost" data-reveal>I don't know, show me</button><button type="button" class="cd-btn pri" data-check>Check <kbd>${/Mac|iPhone|iPad/.test(navigator.platform)?"⌘":"Ctrl"}+Enter</kbd></button></div>`:check}</div>`;
  const tas=$$("textarea",m),fit=t=>{t.style.height="auto";t.style.height=t.scrollHeight+"px";};
  tas.forEach(t=>{fit(t);t.addEventListener("input",()=>{S.ans[+t.dataset.a]=t.value;fit(t);});});
  if(S.phase==="ask"){const f=tas.find(t=>!t.value)||tas[0];if(f&&!coarse())f.focus({preventScroll:true});}
  else{const g=$(".rq-gb .sug",m);if(g&&!coarse())g.focus({preventScroll:true});}
  const doCheck=()=>{tas.forEach(t=>{S.ans[+t.dataset.a]=t.value;});S.phase="check";rqRun(m);};
  const grade=g=>{rqGrade(id,g);RS.res[id]=Math.min(RS.res[id]||3,g);if(g===1&&!RS.again.has(id)){RS.again.add(id);RS.q.push(id);}RS.i++;RS.cur=null;if(RS.i>=RS.q.length)RS.done=true;go("reqs");};
  RS.key=e=>{if(tab!=="reqs"||!RS||RS.done)return;
   if(e.target.matches&&e.target.matches("textarea[data-a]")){if(e.key==="Enter"&&(e.metaKey||e.ctrlKey)){e.preventDefault();doCheck();return;}
     if(e.key==="Enter"&&!e.shiftKey){e.preventDefault();const k=+e.target.dataset.a,nx=$(`textarea[data-a="${k+1}"]`,m);if(nx)nx.focus();else doCheck();}return;}
   if(S.phase==="check"&&/^[123]$/.test(e.key)&&!e.metaKey&&!e.ctrlKey&&!e.altKey){e.preventDefault();grade(+e.key);}};
  m.onkeydown=null;
  m.onclick=e=>{if(tab!=="reqs")return;const t=e.target;
   if(t.closest("[data-check]")){doCheck();return;}
   if(t.closest("[data-reveal]")){tas.forEach(x=>{S.ans[+x.dataset.a]=x.value;});S.phase="check";rqRun(m);return;}
   const g=t.closest("[data-g]");if(g){grade(+g.dataset.g);return;}
   if(t.closest("[data-open]")){openSec(c.sec);return;}
   if(t.closest("[data-opench]")){go("review",{ch:c.t});return;}
   if(t.closest("[data-end]")){const done=Object.keys(RS.res).length;if(!done){RS=null;go("reqs");return;}ask(`End this round? You've graded ${done} card${done===1?"":"s"}.`,"End round",()=>{RS.done=true;go("reqs");},"Keep going");}};}
document.addEventListener("keydown",e=>{if(RS&&RS.key)RS.key(e);});
function rqResults(m){
  const ids=Object.keys(RS.res),got=ids.filter(i=>RS.res[i]===3),some=ids.filter(i=>RS.res[i]===2),bl=ids.filter(i=>RS.res[i]===1),miss=some.concat(bl);
  m.innerHTML=`<div class="cd-card rq-done"><div class="mono">Round done · ${RQ_MODES.find(x=>x[0]===RS.mode)[1]}</div><h2 style="margin:4px 0 10px">${ids.length?`${got.length} of ${ids.length} got`:"No cards graded"}</h2>
   <div class="rq-sum"><span class="hit"><b>${got.length}</b> got it</span><span class="part"><b>${some.length}</b> missed some</span><span class="miss"><b>${bl.length}</b> blanked</span></div>
   ${miss.length?`<div class="rq-lbl" style="margin-top:14px">Review these</div>${miss.map(i=>{const c=RQC[i];return c?`<details class="rq-rev"><summary><span class="rq-ic ${RS.res[i]===1?"miss":"part"}">${RS.res[i]===1?"✗":"≈"}</span>${esc(c.n)}<small>${esc(c.ch)}</small></summary><ol class="rq-ref">${c.items.map(it=>`<li>${it.s?`<b>${esc(it.s)}</b>${it.x?`<span class="rq-g">${esc(it.x)}</span>`:""}`:esc(it.x)}</li>`).join("")}</ol></details>`:"";}).join("")}`:""}
   <div class="cd-row" style="margin-top:16px">${miss.length?`<button class="cd-btn pri" data-again>Again with the ${miss.length} missed</button>`:""}<button class="cd-btn ${miss.length?"":"pri"}" data-home>New round</button></div></div>`;
  m.onkeydown=null;m.onclick=e=>{if(tab!=="reqs")return;if(e.target.closest("[data-again]")){rqStart(miss,RS.mode);return;}if(e.target.closest("[data-home]")){RS=null;go("reqs");}};}
window.__rq=()=>({all:RQ_ALL,score:rqScore,toks:rqToks,name:rqNameScore});
