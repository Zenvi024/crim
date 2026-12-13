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
 "e-total":[["!death|died|dies"],["!servi|serve|serv","sente"],["!amnes"],["!absol","!pardo"],["!presc","!crime|offen|felon"],["!presc","!penal|sente"],["!marri|marry"]],
 "e-rel":[["!spous|wife|husba"],["!ascen|paren|grand"],["!desce|child|grand"],["!broth|siste|sibli"],["!affin|in law|laws"],["!consa|blood|cousi|fourt|4th"]],
 "r-reduct":[["!deter"],["!incap"],["!refor|rehab"]],
 "e-principals":[["!direc|parti"],["!induc"],["!indis|coope"]],
 "e-partial":[["!condi","pardo"],["!commu"],["!good|allow|gcta"]],
 "e-stages":[["!inter|idea|mind|thoug"],["!prepa"],["!execu"]],
 "e-ua":[["!physi|assau|attac|threa|force"],["!actua|immin"],["!unlaw"],["!still|exist|conti|ongoi|prese|persi"],["!defen|victi|perso|attac|accus|him"]],
 "rq-a14-2-0":[["!exerc|engag|perfo|funct"],["!not the|not victi|not again|not offen|someo|anoth"],["!know|aware"],["!prese|not preve|did not prev|despi"]],
 "rq-a14-5-0":[["!trust|confi|relia"],["!abuse|betra|explo|took advan"],["!facil|made easi|enabl|helpe"]],
 "rq-a14-7-0":[["!armed|men|perso|partic|took part|join"],["!avail|relie|aid|help|took advan"]],
 "rq-a14-13-0":[["!delib|inten","incre|augme|more|addit"],["!unnec|not neces|needl"]]
};
const RQ_ALT={"e-necess":["state of necessity","greater evil","avoidance of greater evil"],"e-passion":["passion","obfuscation"],"e-treachery":["alevosia","treachery"],"e-reit":["reiteracion","habituality"],"e-insup":["insuperable cause","lawful cause"],"e-irforce":["irresistible force"],"e-fear":["uncontrollable fear"],"e-sd":["self defense","self-defense"],"e-defrel":["defense of relatives","defense of a relative"],"e-defstr":["defense of a stranger","defense of strangers"],"e-duty":["fulfillment of duty","lawful exercise of a right","performance of duty"],"e-obey":["obedience to an order","obedience to a superior","superior order"],"e-surrender":["voluntary surrender","surrender"],"e-plea":["plea of guilty","guilty plea","voluntary plea","confession of guilt"],"e-provoc":["sufficient provocation","provocation or threat"],"e-vindic":["vindication","immediate vindication"],"e-recid":["recidivism"],"e-evprem":["evident premeditation","premeditation"],"e-accident":["accident"],"e-illness":["illness"]};
// only lists you can actually type from memory: requisites, elements and short enumerations. Comparisons ("vs."),
// "when" situations, rules and explanations stay in the Reviewer. (A card left out keeps its saved progress.)
const RQ_KEEP=new Set(("e-char e-genexc e-const r-justif r-reduct rq-i7-0 e-felony e-dolo e-culpa e-mof e-4a e-imp e-stages e-att e-frus e-overt e-consp e-prop "+
 "e-sd e-ua e-rel e-defrel e-defstr e-necess e-duty e-obey rq-a11-5-0 e-accident e-irforce e-fear e-insup "+
 "e-provoc e-vindic e-passion e-surrender e-plea e-illness e-treachery e-evprem e-recid e-reit e-alt rq-a14-2-0 rq-a14-5-0 rq-a14-7-0 rq-a14-13-0 rq-a15-3-0 "+
 "e-principals e-pdp e-induce e-indisp e-accomplice e-accessory rq-a16-7-0 e-compound e-cxproper e-total e-partial e-civinc rq-a100-3-1").split(" "));
// short key phrases: what you type. The full requisite stays underneath as the explanation.
const RQ_SHORT={
 "e-char":["Generality","Territoriality","Prospectivity"],
 "e-genexc":["Treaties","Laws of preferential application","Principles of public international law"],
 "e-const":["No ex post facto law","No bill of attainder","Equal protection and due process","No cruel punishment or excessive fines"],
 "rq-i7-0":["Revised Penal Code","Special penal laws","Penal presidential decrees"],
 "e-felony":["Act or omission","Punishable by the RPC","By dolo or culpa"],
 "e-mof":["Lawful had the facts been as believed","Lawful intention","Mistake without fault"],
 "e-4a":["Intentional felony committed","Direct, natural and logical consequence"],
 "e-imp":["Against persons or property","Evil intent","Inherent impossibility or ineffectual means","Not another RPC violation"],
 "e-stages":["Internal acts","Preparatory acts","Acts of execution"],
 "e-att":["Commences by overt acts","Not all acts of execution","Not stopped by his own desistance","Stopped by another cause or accident"],
 "e-frus":["All acts of execution performed","Would produce the felony","Felony not produced","Causes independent of his will"],
 "e-overt":["External acts","Direct connection with the intended crime"],
 "e-consp":["Two or more persons agree","To commit a felony","They decide to commit it"],
 "e-prop":["Decided to commit a felony","Proposes it to another"],
 "e-dolo":["Freedom","Intelligence","Intent"],
 "e-culpa":["Freedom","Intelligence","Imprudence or negligence"],
 "r-reduct":["Deterrence","Incapacitation","Reform"],
 "e-fear":["Uncontrollable fear","Real and imminent","Injury feared is equal or greater"],
 "e-alt":["Relationship","Intoxication","Degree of instruction and education"],
 "e-principals":["Direct participation","Inducement","Indispensable cooperation"],
 "e-civinc":["Restitution","Reparation of the damage","Indemnification for consequential damages"],
 "e-sd":["Unlawful aggression","Reasonable necessity of the means","Lack of sufficient provocation"],
 "e-ua":["Physical assault or real threat","Actual or imminent","Unlawful","Still existing","Against the defender"],
 "e-rel":["Spouse","Ascendants","Descendants","Brothers and sisters","In-laws in the same degrees","Blood relatives to the 4th degree"],
 "e-defrel":["Unlawful aggression","Reasonable necessity of the means","No part in the relative's provocation"],
 "e-defstr":["Unlawful aggression","Reasonable necessity of the means","No revenge or evil motive"],
 "e-necess":["Evil actually exists","Injury feared is greater","No other practical, less harmful means"],
 "e-duty":["Duty or lawful exercise of a right","Injury is the necessary consequence"],
 "e-obey":["Order by a superior","Lawful purpose","Lawful means"],
 "e-insup":["Act required by law","Failure to perform it","Lawful or insuperable cause"],
 "e-vindic":["Grave offense to him or his relatives","Committed in vindication"],
 "e-passion":["Unlawful act sufficient to cause it","Not far removed in time"],
 "e-plea":["Spontaneous","In open court","Before the prosecution's evidence"],
 "e-illness":["Diminishes will-power","Does not take away consciousness"],
 "e-treachery":["Victim could not defend himself","Means consciously adopted"],
 "e-evprem":["Time he decided","Act showing he clung to it","Enough time to reflect"],
 "e-recid":["On trial","Previously convicted by final judgment","Same title of the Code","Convicted of the new offense"],
 "e-reit":["On trial","Served sentence for an equal or greater penalty","Convicted of the new offense"],
 "rq-a14-2-0":["Authority exercising his functions","He is not the victim","Offender knows he is an authority","His presence did not stop the offender"],
 "rq-a14-7-0":["Armed men took part","Accused relied on their aid"],
 "rq-a14-13-0":["Wrong deliberately increased","The other wrong was unnecessary"],
 "rq-a15-3-0":["Enough to blur reason","Not habitual or subsequent to the plan"],
 "e-pdp":["Took part in the criminal resolution","Personally took part in executing it"],
 "e-induce":["Direct inducement, with intent","Determining cause of the crime"],
 "e-indisp":["Took part in the criminal resolution","Cooperation without which no crime"],
 "e-accomplice":["Community of design","Previous or simultaneous acts","Relation between their acts"],
 "e-accessory":["Profiting or helping to profit","Concealing or destroying the body of the crime","Harboring or helping the principal escape"],
 "rq-a16-7-0":["Knowledge of the crime","Not a principal or accomplice","Takes part afterwards (Art. 19)"],
 "e-compound":["Single act","Two or more grave or less grave felonies"],
 "e-cxproper":["At least two offenses","One is a necessary means to the other","Same statute"],
 "e-total":["Death of the convict","Service of sentence","Amnesty","Absolute pardon","Prescription of the crime","Prescription of the penalty","Marriage of the offended woman"],
 "e-partial":["Conditional pardon","Commutation of sentence","Good conduct allowances"],
 "rq-a100-3-1":["Employer engaged in an industry","Felony in the discharge of duties","Employee convicted","Employee insolvent"]
};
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
  Object.values(cards).forEach(c=>{const sh=RQ_SHORT[c.id];if(sh&&sh.length===c.items.length){c.short=true;c.items=c.items.map((it,k)=>{
      let x=it.x;if(it.s&&rqNorm(it.s)!==rqNorm(sh[k])&&!rqNorm(x).startsWith(rqNorm(it.s)))x=`${it.s}. ${x}`;return {s:sh[k],x};});}});
  Object.values(cards).forEach(c=>{c.ch=chName[c.t]||"";c.deck=(RQ_DECKS.find(d=>d[3].includes(c.t))||[])[0];c.keys=rqKeys(c);});
  RQC=cards;RQ_ALL=Object.values(cards).filter(c=>c.deck&&c.items.length>=2&&RQ_KEEP.has(c.id));return RQ_ALL;}
function rqKeys(c){
  if(RQ_KEYS[c.id]&&RQ_KEYS[c.id].length===c.items.length)return RQ_KEYS[c.id].map(gs=>gs.map(g=>({req:g[0]==="!",alts:g.replace(/^!/,"").split("|").map(a=>a.trim().split(/\s+/).map(rqStem))})));
  const ok=w=>w.length>2&&!RQ_STOP.has(w)&&!/^\d+$/.test(w);
  const toks=c.items.map(i=>{const a=rqToks(i.s).filter(ok);return [...new Set(a.length>=2||(a.length&&(c.short||!c.id.startsWith("e-")))?a:a.concat(rqToks(i.x).filter(ok)))];});
  const df={};toks.forEach(ts=>ts.forEach(w=>{df[w]=(df[w]||0)+1;}));
  return toks.map(ts=>ts.map((w,i)=>[w,df[w]*10+i]).sort((a,b)=>a[1]-b[1]).slice(0,4).map(([w])=>({req:false,alts:[[w]]})));}
// answers are matched word by word: the same stem, or a one-letter slip (a typo or a common misspelling) on a longer
// word, which still counts but is flagged so you can fix the spelling
function rqDL(a,b){if(Math.abs(a.length-b.length)>1)return 2;const d=[];for(let i=0;i<=a.length;i++){d[i]=[i];}for(let j=0;j<=b.length;j++)d[0][j]=j;
  for(let i=1;i<=a.length;i++)for(let j=1;j<=b.length;j++){d[i][j]=Math.min(d[i-1][j]+1,d[i][j-1]+1,d[i-1][j-1]+(a[i-1]===b[j-1]?0:1));if(i>1&&j>1&&a[i-1]===b[j-2]&&a[i-2]===b[j-1])d[i][j]=Math.min(d[i][j],d[i-2][j-2]+1);}return d[a.length][b.length];}
const rqFuzzy=(w,k)=>k.length>=5&&w.length>=5&&[k.length-1,k.length,k.length+1].some(L=>rqDL(w.slice(0,L),k)<=1);
function rqAns(text){const w=rqNorm(text).split(" ").filter(Boolean);return {w,st:w.map(rqStem)};}
function rqHas(A,alt){outer:for(let i=0;i+alt.length<=A.st.length;i++){const ty=[];
  for(let j=0;j<alt.length;j++){if(A.st[i+j]===alt[j]||alt[j].length===4&&A.w[i+j].startsWith(alt[j]))continue;if(rqFuzzy(A.w[i+j],alt[j])){ty.push([A.w[i+j],alt[j]]);continue;}continue outer;}return {ty};}return null;}
// how well an answer covers one requisite: "hit" | "part" | "miss", the stems that matched, and any typos it forgave
function rqScore(A,groups){const hit=new Set(),ty=[];let n=0,reqOK=true;
  groups.forEach(g=>{let r=null,a=null;for(const x of g.alts){r=rqHas(A,x);if(r){a=x;break;}}if(r){n++;a.forEach(w=>hit.add(w));ty.push(...r.ty);}else if(g.req)reqOK=false;});
  const need=Math.max(1,Math.ceil(groups.length*.5));return {v:reqOK&&n>=need?"hit":n?"part":"miss",hit,ty};}
// Type all: score every answer line against every requisite, then let each line count for one requisite only
// (so "felony not produced" cannot tick two boxes). A requisite with no line of its own can still show "partly".
function rqMatch(ans,c,idx,hit,ty){const lines=ans.flatMap(a=>String(a||"").split(/\n+/)).map(a=>a.trim()).filter(Boolean),L=lines.map(rqAns);
  const M=idx.map(k=>L.map(A=>rqScore(A,c.keys[k]))),own=idx.map(()=>-1),by=L.map(()=>-1);
  const aug=(i,seen)=>{for(let j=0;j<L.length;j++){if(M[i][j].v!=="hit"||seen[j])continue;seen[j]=1;if(by[j]<0||aug(by[j],seen)){by[j]=i;own[i]=j;return true;}}return false;};
  idx.forEach((_,i)=>aug(i,[]));
  return idx.map((k,i)=>{let r;if(own[i]>=0)r=M[i][own[i]];else{r=M[i].find(x=>x.v!=="miss");if(r)r={...r,v:"part"};}
    if(r){r.hit.forEach(w=>hit.add(w));ty.push(...r.ty);}return [k,r?r.v:"miss"];});}
function rqNameKeys(c){const nm=c.n.replace(/\(.*?\)/g," ").replace(/^(requisites|elements) of\s+/i,"").replace(/:?\s*(requisites|the rules|what it requires).*$/i,"").replace(/\bas (mitigating|an exempting circumstance)\b/i,"");
  const ws=[...new Set(rqToks(nm).filter(w=>w.length>2&&!RQ_STOP.has(w)))];return {ws,alts:(RQ_ALT[c.id]||[]).map(a=>rqToks(a))};}
function rqNameScore(ans,c){const A=rqAns(ans),k=rqNameKeys(c),ty=[];
  for(const a of k.alts){const r=a.length&&rqHas(A,a);if(r)return {v:"hit",ty:r.ty,hit:new Set(a)};}
  const hit=new Set();let n=0;k.ws.forEach(w=>{const r=rqHas(A,[w]);if(r){n++;hit.add(w);ty.push(...r.ty);}});
  return {v:n>=Math.max(1,k.ws.length<=2?k.ws.length:Math.ceil(k.ws.length*.6))?"hit":n?"part":"miss",ty,hit};}
// the correctly spelled word for a stem, taken from the card itself (for "agression → aggression")
function rqWord(c,stem){const t=(c.n+" "+c.items.map(i=>i.s+" "+i.x).join(" "));const m=rqNorm(t).split(" ").find(w=>rqStem(w)===stem);return m||stem;}
const rqMark=(s,hit,typos)=>esc(s).replace(/[A-Za-zÀ-ÿñÑ0-9’']+/g,w=>{const l=rqNorm(w);return typos.has(l)?`<mark class="ty">${w}</mark>`:hit.has(rqStem(l))?`<mark>${w}</mark>`:w;});
// one requisite as shown: the short name (bold) and, when it says more, the full wording under it
function rqItem(it){const s=it.s,x=it.x,same=s&&x&&(rqNorm(s)===rqNorm(x)||rqNorm(x).startsWith(rqNorm(s))&&x.length-s.length<14);
  return `<span class="rq-p">${esc(same?x:(s||x))}</span>${s&&x&&!same?`<span class="rq-g">${esc(x)}</span>`:""}`;}

// ---- progress: a small spaced-repetition box per card (0–4), with the last grade ----
let rqP=store.get("rqP",{});
const RQ_IVL=[0,10*6e4,6*36e5,DAY,3*DAY];
const rqSave=()=>store.set("rqP",rqP);
const rqWeak=c=>{const p=rqP[c.id];return !!p&&p.g<3;};
const rqDue=c=>{const p=rqP[c.id];return !p||p.d<=now();};
function rqGrade(id,g){const p=rqP[id]||{b:0,n:0};p.n++;p.g=g;p.b=g===3?Math.min(4,p.b+1):g===2?Math.max(0,Math.min(p.b,1)):0;p.d=now()+(g===3?RQ_IVL[p.b]||DAY:g===2?10*6e4:0);rqP[id]=p;rqSave();}
const rqMast=cs=>cs.length?cs.reduce((a,c)=>a+((rqP[c.id]&&rqP[c.id].b)||0),0)/(cs.length*4):0;

let RS=null;
const RQ_MODES=[["all","Type all","See the name; type every requisite.","✍️"],["gap","Fill the gap","See all but one; type the missing one.","🧩"],["name","Name it","See the requisites; type what they belong to.","🏷️"],["mix","Mixed","A different mode on each card, picked at random.","🎲"]];
const RQ_DUI={just:["🛡️","blue"],exem:["🧠","gold"],miti:["🔽","pri"],aggr:["🔺","red"],part:["👥","blue"],fel:["⚙️","ink2"],pen:["⚖️","gold"],intro:["📖","mute"]};
// Name it needs a list that belongs to something you can name (requisites or elements), not a comparison or a set of rules
const rqNamable=c=>!/\bvs\.?\b|kinds|rules|how |two concepts|key differences|characteristics/i.test(c.n)&&(/requisite|element/i.test(c.n)||c.items.some(i=>i.s)||!!RQ_ALT[c.id]);
const rqFocus=on=>{document.body.classList.toggle("focus",on);document.body.classList.toggle("inreqs",on);};
const rqRing=(f,sz)=>{const r=sz/2-6,C=2*Math.PI*r;return `<svg class="rq-ring" viewBox="0 0 ${sz} ${sz}" width="${sz}" height="${sz}" aria-hidden="true"><circle cx="${sz/2}" cy="${sz/2}" r="${r}" class="rq-ring-bg"/><circle cx="${sz/2}" cy="${sz/2}" r="${r}" class="rq-ring-fg" style="--c:${C.toFixed(1)};--o:${(C*(1-f)).toFixed(1)}" stroke-dasharray="${C.toFixed(1)}" transform="rotate(-90 ${sz/2} ${sz/2})"/></svg>`;};
V.reqs=m=>{rqCards();if(RS&&!RS.done)return rqRun(m);if(document.body.classList.contains("inreqs"))rqFocus(false);if(RS&&RS.done)return rqResults(m);rqHome(m);};
function rqHome(m){
  const sel=Object.assign({mode:"all",decks:["miti"],n:10,weak:false},store.get("rqSel",{}));const save=()=>store.set("rqSel",sel);
  const inDeck=d=>RQ_ALL.filter(c=>c.deck===d),allOn=()=>RQ_DECKS.every(d=>!inDeck(d[0]).length||sel.decks.includes(d[0]));
  const pool=()=>RQ_ALL.filter(c=>sel.decks.includes(c.deck)&&(!sel.weak||rqWeak(c))&&(sel.mode!=="name"||rqNamable(c)));
  const draw=()=>{const P=pool(),seen=RQ_ALL.filter(c=>rqP[c.id]).length,weak=RQ_ALL.filter(rqWeak).length,ms=rqMast(RQ_ALL),best=store.get("rqBest",0);
   const selWeak=RQ_ALL.filter(c=>rqWeak(c)&&sel.decks.includes(c.deck)).length,N=sel.n?Math.min(sel.n,P.length):P.length;
   m.innerHTML=`<div class="rq-home">
    <section class="cd-card rq-main">
     <div class="mono">Type-in recall · ${RQ_ALL.length} cards</div><h2 class="rq-h">Requisites</h2>
     <p class="cd-muted rq-intro">Type the requisites from memory, then check. Key words light up and small typos are forgiven (and flagged), but you grade yourself: misses come back sooner and go on your weak list.</p>
     <div class="rq-lbl">Mode</div>
     <div class="rq-modes" role="radiogroup" aria-label="Mode">${RQ_MODES.map(([k,l,d,i])=>`<button type="button" class="rq-mode ${sel.mode===k?"on":""}" data-mode="${k}" role="radio" aria-checked="${sel.mode===k}"><span class="rq-mi" aria-hidden="true">${i}</span><span><b>${l}</b><span>${d}</span></span></button>`).join("")}</div>
     <div class="rq-lbl">Decks <button type="button" class="rq-x" data-dk="*">${allOn()?"Clear":"Select all"}</button></div>
     <div class="rq-decks">${RQ_DECKS.map(([k,l,a])=>{const cs=inDeck(k);if(!cs.length)return"";const f=rqMast(cs),w=cs.filter(rqWeak).length,on=sel.decks.includes(k),[ic,tone]=RQ_DUI[k]||["•","pri"];
      return `<button type="button" class="rq-deck ${on?"on":""}" data-dk="${k}" aria-pressed="${on}" style="--dk:var(--${tone})"><span class="rq-dtop"><span class="rq-di" aria-hidden="true">${ic}</span><span class="rq-tick" aria-hidden="true">✓</span></span><span class="rq-dn">${l}</span><span class="rq-da">${a} · ${cs.length} cards${w?` · <i>${w} weak</i>`:""}</span><span class="rq-drow"><span class="rq-bar"><span style="width:${Math.round(f*100)}%"></span></span><span class="rq-pc">${Math.round(f*100)}%</span></span></button>`;}).join("")}</div>
    </section>
    <aside class="cd-card rq-side">
     <div class="rq-ringbox">${rqRing(ms,108)}<div class="rq-ringt"><b>${Math.round(ms*100)}%</b><span>mastered</span></div></div>
     <div class="rq-stats"><div><b>${seen}</b><span>of ${RQ_ALL.length} tried</span></div><div class="${weak?"wk":""}"><b>${weak}</b><span>weak</span></div><div><b>🔥 ${best}</b><span>best streak</span></div></div>
     <div class="rq-lbl">Cards per round</div>
     <div class="rq-ns">${[10,15,25,0].map(n=>`<button type="button" class="cd-chip ${sel.n===n?"on":""}" data-n="${n}">${n||"All"}</button>`).join("")}</div>
     <label class="qz-sw rq-wk"><input type="checkbox" data-weak ${sel.weak?"checked":""} ${weak?"":"disabled"}> Only my weak ones${weak?` <span class="cd-muted">(${selWeak} in these decks)</span>`:""}</label>
     <button class="cd-btn pri rq-start" data-go ${P.length?"":"disabled"}><span>▶ Start</span><small>${P.length?`${N} card${N===1?"":"s"} · ${RQ_MODES.find(x=>x[0]===sel.mode)[1]}`:sel.decks.length?"No cards match":"Pick at least one deck"}</small></button>
    </aside></div>`;};
  m.onclick=e=>{if(tab!=="reqs")return;const t=e.target;
   const md=t.closest("[data-mode]");if(md){sel.mode=md.dataset.mode;save();draw();return;}
   const dk=t.closest("[data-dk]");if(dk){const k=dk.dataset.dk;sel.decks=k==="*"?(allOn()?[]:RQ_DECKS.map(d=>d[0])):sel.decks.includes(k)?sel.decks.filter(x=>x!==k):sel.decks.concat(k);save();draw();return;}
   const n=t.closest("[data-n]");if(n){sel.n=+n.dataset.n;save();draw();return;}
   if(t.closest("[data-weak]")){sel.weak=t.closest("[data-weak]").checked;save();draw();return;}
   if(t.closest("[data-go]")){const P=pool();const sh=a=>{for(let i=a.length-1;i>0;i--){const j=Math.floor(Math.random()*(i+1));[a[i],a[j]]=[a[j],a[i]];}return a;};
     const rank=c=>rqWeak(c)&&rqDue(c)?0:!rqP[c.id]?1:rqDue(c)?2:3;let q=sh(P.slice()).sort((a,b)=>rank(a)-rank(b));if(sel.n)q=q.slice(0,sel.n);
     rqStart(q.map(c=>c.id),sel.mode);}};
  m.onkeydown=null;draw();}
// Mixed: each card gets Type all, Fill the gap or Name it at random (Name it only where the name can be typed)
const rqMixPick=c=>{const o=["all","all","gap","gap"].concat(rqNamable(c)?["name","name"]:[]);return o[Math.floor(Math.random()*o.length)];};
function rqStart(ids,mode){const d=RQC[ids[0]];RS={q:ids,i:0,mode,res:{},log:[],again:{},cur:null,done:false,streak:0,top:0,best0:store.get("rqBest",0),deck:d&&ids.every(i=>RQC[i]&&RQC[i].deck===d.deck)?d.deck:null};rqFocus(true);go("reqs");}
function rqRun(m){
  const id=RS.q[RS.i],c=RQC[id];if(!c){RS.i++;if(RS.i>=RS.q.length)RS.done=true;return V.reqs(m);}
  if(!RS.cur||RS.cur.id!==id)RS.cur={id,phase:"ask",ans:[],gap:Math.floor(Math.random()*c.items.length),fresh:true,m:RS.mode==="mix"?rqMixPick(c):RS.mode};
  const S=RS.cur,mode=S.m||RS.mode,N=c.items.length,dk=RQ_DECKS.find(d=>d[0]===(RS.deck||c.deck)),[dic]=RQ_DUI[c.deck]||["•"];
  const ta=(k,ph,num)=>`<label class="rq-in">${num?`<span class="rq-num">${k+1}</span>`:""}<textarea rows="1" data-a="${k}" placeholder="${ph}" aria-label="${num?`Requisite ${k+1}`:"Your answer"}" autocomplete="off" autocapitalize="sentences" spellcheck="false">${esc(S.ans[k]||"")}</textarea></label>`;
  let body="",prompt="";
  if(mode==="name"){prompt=`<div class="rq-k">${dic} ${esc(c.ch)} · what are these the requisites of?</div><ol class="rq-ref rq-shown">${c.items.map(it=>`<li>${rqItem(it)}</li>`).join("")}</ol>`;
   body=S.phase==="ask"?`<div class="rq-name">${ta(0,"Type the name, e.g. voluntary surrender",false)}</div>`:"";}
  else{prompt=`<div class="rq-k">${dic} ${esc(c.ch)}${c.sec?"":" · Reyes"}</div><h3 class="rq-q">${esc(c.n)}</h3><div class="rq-cnt">${N} ${/element/i.test(c.n)?"elements":/requisite/i.test(c.n)||c.id.startsWith("rq-")?"requisites":"points"}${mode==="gap"?" · one is missing":" · any order"}</div>`;
   if(mode==="gap")body=`<ol class="rq-ref rq-shown">${c.items.map((it,k)=>k===S.gap?(S.phase==="ask"?`<li class="rq-hole">${ta(0,"Type the missing one…",false)}</li>`:`<li class="rq-hole done"><span class="rq-p">?</span></li>`):`<li>${rqItem(it)}</li>`).join("")}</ol>`;
   else if(S.phase==="ask")body=`<div class="rq-ins">${c.items.map((_,k)=>ta(k,k===0?"First requisite…":"",true)).join("")}</div>`;}
  let check="";
  if(S.phase==="check"){let yoursHTML="",refHTML="",ty=[];
   if(mode==="name"){const r=rqNameScore(S.ans[0]||"",c);ty=r.ty;S.sug=r.v==="hit"?3:r.v==="part"?2:1;
    yoursHTML=`<p class="rq-ya">${S.ans[0]?rqMark(S.ans[0],r.hit,new Set(r.ty.map(x=>x[0]))):"<span class=\"cd-muted\">(blank)</span>"}</p>`;
    refHTML=`<div class="rq-verdict ${r.v}"><span class="rq-ic ${r.v}">${r.v==="hit"?"✓":r.v==="part"?"≈":"✗"}</span><div><small>${r.v==="hit"?"Looks right":r.v==="part"?"Close":"Not it"}</small><b>${esc(c.n)}</b></div></div>`;}
   else{const ansText=mode==="gap"?(S.ans[0]||""):S.ans.join(" \n "),A=rqAns(ansText),hit=new Set();
    const idx=mode==="gap"?[S.gap]:c.items.map((_,k)=>k);
    const sc=mode==="gap"?idx.map(k=>{const r=rqScore(A,c.keys[k]);r.hit.forEach(w=>hit.add(w));ty.push(...r.ty);return [k,r.v];}):rqMatch(S.ans,c,idx,hit,ty);
    const nh=sc.filter(x=>x[1]==="hit").length,np=sc.filter(x=>x[1]==="part").length;S.sug=nh===sc.length?3:nh+np>0?2:1;
    const tyW=new Set(ty.map(x=>x[0])),yours=mode==="gap"?[S.ans[0]||""]:S.ans.filter(a=>a&&a.trim());
    yoursHTML=yours.length&&yours.some(a=>a.trim())?`<ol class="rq-ya">${yours.map(a=>`<li>${rqMark(a,hit,tyW)}</li>`).join("")}</ol>`:`<p class="rq-ya cd-muted">(blank)</p>`;
    refHTML=`<div class="rq-lbl">${mode==="gap"?"The missing one":"The requisites"} <span class="rq-hint">✓ found · ≈ partly · ○ not found</span></div>
     <ol class="rq-res">${sc.map(([k,v],n)=>`<li class="${v}" style="--i:${n}"><span class="rq-ic" aria-label="${v==="hit"?"found":v==="part"?"partly found":"not found"}">${v==="hit"?"✓":v==="part"?"≈":"○"}</span><span class="rq-rn">${k+1}</span><div>${rqItem(c.items[k])}</div></li>`).join("")}</ol>`;}
   const tys=[...new Map(ty.map(([w,st])=>[w,rqWord(c,st)])).entries()].filter(([w,r])=>w!==r);
   check=`<div class="rq-cmp"><div class="rq-yours"><div class="rq-lbl">You wrote</div>${yoursHTML}${tys.length?`<div class="rq-typo"><span aria-hidden="true">✎</span> <span>Spelling: ${tys.map(([w,r])=>`<b class="bad">${esc(w)}</b> → <b>${esc(r)}</b>`).join(", ")} <span class="cd-muted">(counted anyway)</span></span></div>`:""}</div><div class="rq-refw">${refHTML}</div></div>
   <div class="rq-grade"><div class="rq-gb">${[[1,"Blanked","✗","do it again"],[2,"Missed some","≈","do it again"],[3,"Got it","✓","next card"]].map(([g,l,i,sub])=>`<button type="button" class="rq-g${g} ${S.sug===g?"sug":""}" data-g="${g}"><span class="rq-gl"><span class="rq-gi">${i}</span> ${l}<kbd>${g}</kbd></span><small>${sub}</small></button>`).join("")}</div>
    <div class="rq-more"><span class="cd-muted">The highlighted button is a suggestion: you decide.</span>${c.sec?`<button type="button" class="rq-x" data-open>Read it in the Reviewer →</button>`:`<button type="button" class="rq-x" data-opench>Open the chapter →</button>`}</div></div>`;}
  const many=RS.q.length>40;
  const dots=many?`<div class="rq-prog"><span style="width:${RS.i/RS.q.length*100}%"></span></div>`:`<div class="rq-dots" aria-hidden="true">${RS.q.map((_,k)=>`<span class="${k<RS.i?["","miss","part","hit"][RS.log[k]]:k===RS.i?"cur":""}"></span>`).join("")}</div>`;
  m.innerHTML=`<div class="rq-run"><div class="rq-top"><span class="rq-meta">${RS.mode==="mix"?`🎲 ${RQ_MODES.find(x=>x[0]===mode)[1]} · ${dk?esc(dk[1]):"Mixed decks"}`:`${dk?esc(dk[1]):"Mixed decks"} · ${RQ_MODES.find(x=>x[0]===mode)[1]}`}</span><span class="rq-streak ${RS.streak?"on":""} ${RS.pop?"pop":""}" title="Got-it streak">🔥 <b>${RS.streak}</b></span><span class="rq-of"><b>${RS.i+1}</b> / ${RS.q.length}</span><button type="button" class="cd-btn sm" data-end>End <kbd>Esc</kbd></button></div>
   ${dots}
   <div class="cd-card rq-card ph-${S.phase} ${S.fresh?"fresh":""}">${prompt}${body}
    ${S.phase==="ask"?`<div class="rq-act"><button type="button" class="cd-btn ghost" data-reveal>I don't know, show me</button><button type="button" class="cd-btn pri" data-check>Check <kbd>${/Mac|iPhone|iPad/.test(navigator.platform)?"⌘":"Ctrl"}+Enter</kbd></button></div>`:check}</div></div>`;
  RS.pop=false;S.fresh=false;
  const tas=$$("textarea",m),fit=t=>{t.style.height="auto";t.style.height=t.scrollHeight+"px";};
  tas.forEach(t=>{fit(t);t.addEventListener("input",()=>{S.ans[+t.dataset.a]=t.value;fit(t);});});
  if(S.phase==="ask"){const f=tas.find(t=>!t.value)||tas[0];if(f&&!coarse())f.focus({preventScroll:true});}
  else{const g=$(".rq-gb .sug",m);if(g&&!coarse())g.focus({preventScroll:true});}
  const doCheck=()=>{tas.forEach(t=>{S.ans[+t.dataset.a]=t.value;});S.phase="check";rqRun(m);};
  const grade=g=>{if(RS.busy)return;RS.busy=true;rqGrade(id,g);RS.res[id]=Math.min(RS.res[id]||3,g);RS.log[RS.i]=g;
   if(g===3){RS.streak++;RS.pop=true;RS.top=Math.max(RS.top,RS.streak);if(RS.streak>store.get("rqBest",0))store.set("rqBest",RS.streak);}else RS.streak=0;
   // Blanked or Missed some: the card comes back a few cards later this round (up to twice), so you can redo it
   if(g<3){const n=RS.again[id]||0;if(n<2){RS.again[id]=n+1;RS.q.splice(Math.min(RS.q.length,RS.i+4),0,id);toast("You'll see this card again in a few cards");}}
   const card=$(".rq-card",m),next=()=>{RS.busy=false;RS.i++;RS.cur=null;if(RS.i>=RS.q.length)RS.done=true;go("reqs");};
   if(card&&!matchMedia("(prefers-reduced-motion:reduce)").matches){card.classList.add("out","out"+g);setTimeout(next,240);}else next();};
  const end=()=>{const done=Object.keys(RS.res).length;if(!done){RS=null;rqFocus(false);go("reqs");return;}ask(`End this round? You've graded ${done} card${done===1?"":"s"}.`,"End round",()=>{RS.done=true;go("reqs");},"Keep going");};
  RS.key=e=>{if(tab!=="reqs"||!RS||RS.done||document.querySelector(".ask-bg"))return;
   if(e.key==="Escape"){e.preventDefault();end();return;}
   if(e.target.matches&&e.target.matches("textarea[data-a]")){if(e.key==="Enter"&&(e.metaKey||e.ctrlKey)){e.preventDefault();doCheck();return;}
     if(e.key==="Enter"&&!e.shiftKey){e.preventDefault();const k=+e.target.dataset.a,nx=$(`textarea[data-a="${k+1}"]`,m);if(nx)nx.focus();else doCheck();}return;}
   if(S.phase==="check"&&/^[123]$/.test(e.key)&&!e.metaKey&&!e.ctrlKey&&!e.altKey){e.preventDefault();grade(+e.key);}};
  m.onkeydown=null;
  m.onclick=e=>{if(tab!=="reqs")return;const t=e.target;
   if(t.closest("[data-check]")){doCheck();return;}
   if(t.closest("[data-reveal]")){tas.forEach(x=>{S.ans[+x.dataset.a]=x.value;});S.phase="check";rqRun(m);return;}
   const g=t.closest("[data-g]");if(g){grade(+g.dataset.g);return;}
   if(t.closest("[data-open]")){RS.done=true;rqFocus(false);openSec(c.sec);return;}
   if(t.closest("[data-opench]")){RS.done=true;rqFocus(false);go("review",{ch:c.t});return;}
   if(t.closest("[data-end]")){end();}};}
document.addEventListener("keydown",e=>{if(RS&&RS.key)RS.key(e);});
function rqResults(m){
  const ids=Object.keys(RS.res),got=ids.filter(i=>RS.res[i]===3),some=ids.filter(i=>RS.res[i]===2),bl=ids.filter(i=>RS.res[i]===1),miss=some.concat(bl);
  const f=ids.length?got.length/ids.length:0,nb=RS.top>RS.best0&&RS.top>1;
  const head=!ids.length?"No cards graded":f===1?"Flawless round!":f>=.8?"Great round!":f>=.5?"Good work, keep going":"Tough set: run the misses again";
  m.innerHTML=`<div class="rq-run"><div class="cd-card rq-done"><div class="mono">Round done · ${RQ_MODES.find(x=>x[0]===RS.mode)[1]}</div>
   <div class="rq-dhead"><div class="rq-ringbox big">${rqRing(f,132)}<div class="rq-ringt"><b>${got.length}<small>/${ids.length}</small></b><span>got it</span></div></div>
    <div><h2 class="rq-h">${head}</h2><div class="rq-sum"><span class="hit"><b>${got.length}</b> got it</span><span class="part"><b>${some.length}</b> missed some</span><span class="miss"><b>${bl.length}</b> blanked</span><span class="st">🔥 <b>${RS.top}</b> best streak${nb?' · <i>new record!</i>':""}</span></div></div></div>
   ${miss.length?`<div class="rq-lbl" style="margin-top:18px">Review these</div>${miss.map(i=>{const c=RQC[i];return c?`<details class="rq-rev"><summary><span class="rq-ic ${RS.res[i]===1?"miss":"part"}">${RS.res[i]===1?"✗":"≈"}</span><span>${esc(c.n)}</span><small>${esc(c.ch)}</small></summary><ol class="rq-ref">${c.items.map(it=>`<li>${rqItem(it)}</li>`).join("")}</ol></details>`:"";}).join("")}`:""}
   <div class="cd-row" style="margin-top:18px">${miss.length?`<button class="cd-btn pri" data-again>↻ Again with the ${miss.length} missed</button>`:""}<button class="cd-btn ${miss.length?"":"pri"}" data-home>New round</button></div></div></div>`;
  m.onkeydown=null;m.onclick=e=>{if(tab!=="reqs")return;if(e.target.closest("[data-again]")){rqStart(miss,RS.mode);return;}if(e.target.closest("[data-home]")){RS=null;go("reqs");}};}
window.__rq=()=>({all:RQ_ALL,score:rqScore,ans:rqAns,name:rqNameScore});
