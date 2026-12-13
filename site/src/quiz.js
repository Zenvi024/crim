// ========== QUIZ TAB ==========
// (spliced into app.js at the QUIZ marker; shares its scope: $, $$, esc, store, go, tab, TOPICS, TOPIC_NAME, V …)
// Items: window.QUIZ = [{id, src:"bar"|"new"|"sb", ref, t:[chapter keys], q, ch:[…], k, rule, app, why:[per choice], note?}]
const QZ=(window.QUIZ||[]).filter(q=>q&&q.ch&&q.ch.length);
const QZ_BY={};QZ.forEach(q=>QZ_BY[q.id]=q);
const QZ_SRC=[["bar","Bar","Bar exam questions (QUAMTO, UP Law Bar 2019 and the UP/UST suggested answers), adapted to multiple choice"],["sb","San Beda","San Beda Crim 1 midterm questions"],["new","New","Written for this bank: your syllabus cases and Sir's confusable pairs"]];
const QZ_FINALS=new Set(["a12","a13","a14","a15","a16","cx","apen","cicl","death","prob","a89","a100"]);
let qzHist=store.get("qzHist",{});const saveQH=()=>store.set("qzHist",qzHist);
let QR=null; // the running quiz: {ids, i, ans:{id:choice}, after, startedAt}
const letter=i=>"ABCDEF"[i];
const qzTopics=()=>TOPICS.filter(t=>QZ.some(q=>q.t.includes(t.k)));
function qzPool(sel){
  return QZ.filter(q=>(!sel.topics.length||q.t.some(t=>sel.topics.includes(t)))&&(!sel.srcs.length||sel.srcs.includes(q.src))&&(!sel.missed||(qzHist[q.id]&&qzHist[q.id].last===false))&&(sel.comp||!q.comp));
}
function qzShuffle(a){a=a.slice();for(let i=a.length-1;i>0;i--){const j=Math.floor(Math.random()*(i+1));[a[i],a[j]]=[a[j],a[i]];}return a;}
const tagHTML=q=>{const s=QZ_SRC.find(x=>x[0]===q.src);return `<span class="qz-tag qz-${q.src}">${s?s[1]:q.src}</span>${q.ref?`<span class="qz-ref">${esc(q.ref)}</span>`:""}`;};
const topicLbl=q=>q.t.map(k=>esc((TOPIC_NAME[k]||k).split(" · ")[0])).join(" + ");
function explainHTML(q,picked){
  return `<div class="qz-ex">
   ${q.note?`<div class="qz-note">⚠ ${q.note}</div>`:""}
   <div class="qz-ex-r"><span class="lbl">Rule</span> ${q.rule}</div>
   ${q.app?`<div class="qz-ex-a"><span class="lbl">Applied</span> ${q.app}</div>`:""}
   ${q.why?`<ol class="qz-why" type="A">${q.ch.map((c,i)=>`<li class="${i===q.k?"ok":i===picked?"bad":""}"><b>${i===q.k?"Right":i===picked?"Your pick":"Not this"}.</b> ${(q.why[i]||"").replace(/^Correct[.:]\s*/,"")}</li>`).join("")}</ol>`:""}
  </div>`;
}

V.quiz=m=>{
  if(QR&&QR.i<QR.ids.length)return runQuiz(m);
  const sel=Object.assign({topics:[],srcs:[],n:20,order:"shuffle",after:true,missed:false,comp:false},store.get("qzSel",{}));
  const save=()=>store.set("qzSel",sel);
  function draw(){
    const pool=qzPool(sel),tps=qzTopics();
    const cntT=k=>QZ.filter(q=>q.t.includes(k)).length;
    const seen=QZ.filter(q=>qzHist[q.id]).length,missed=QZ.filter(q=>qzHist[q.id]&&qzHist[q.id].last===false).length;
    m.innerHTML=`<div class="cd-card qz-setup">
     <div class="mono">Multiple choice · ${QZ.length} items</div><h2 style="margin:4px 0 2px">Quiz yourself</h2>
     <p class="cd-muted" style="margin:0 0 10px">Short facts, one question: what is the liability, and why not the concept next to it? This trains the issue-spotting Sir's problems need. For full IRAC practice, use the Samplex tab. You've seen ${seen} item${seen===1?"":"s"}; ${missed} ${missed===1?"is":"are"} on your missed list.</p>
     <div class="qz-row"><span class="qz-lbl">Coverage</span><div class="qz-chips">
      <button class="cd-chip" data-pre="fin">Finals (Arts. 12–113)</button><button class="cd-chip" data-pre="mid">Midterm (Arts. 1–11)</button><button class="cd-chip ${!sel.topics.length?"on":""}" data-pre="all">Everything</button></div></div>
     <div class="qz-row"><span class="qz-lbl">Topics</span><div class="qz-chips">${tps.map(t=>`<button class="cd-chip ${sel.topics.includes(t.k)?"on":""}" data-tp="${t.k}">${esc(t.n.split(" · ")[0])} <small>${cntT(t.k)}</small></button>`).join("")}</div></div>
     <div class="qz-row"><span class="qz-lbl">Sources</span><div class="qz-chips">${QZ_SRC.filter(s=>QZ.some(q=>q.src===s[0])).map(([k,l,d])=>`<button class="cd-chip ${sel.srcs.includes(k)?"on":""}" data-src="${k}" title="${esc(d)}">${l} <small>${QZ.filter(q=>q.src===k).length}</small></button>`).join("")}</div></div>
     <div class="qz-row"><span class="qz-lbl">Items</span><div class="qz-chips">${[10,20,30,50,0].map(n=>`<button class="cd-chip ${sel.n===n?"on":""}" data-n="${n}">${n||"All"}</button>`).join("")}</div></div>
     <div class="qz-row"><span class="qz-lbl">Order</span><div class="qz-chips">${[["shuffle","Shuffled"],["topic","By topic"]].map(([k,l])=>`<button class="cd-chip ${sel.order===k?"on":""}" data-ord="${k}">${l}</button>`).join("")}</div></div>
     <label class="qz-sw"><input type="checkbox" data-opt="after" ${sel.after?"checked":""}> Show the answer after each item</label>
     <label class="qz-sw"><input type="checkbox" data-opt="missed" ${sel.missed?"checked":""}> Only items I got wrong last time</label>
     <label class="qz-sw"><input type="checkbox" data-opt="comp" ${sel.comp?"checked":""}> Include out-of-coverage items <span class="cd-muted">(${QZ.filter(q=>q.comp).length} on computing penalties and the death penalty; per RJ's notes, Barry left these out of the finals)</span></label>
     <div class="cd-row" style="margin-top:12px"><button class="cd-btn pri" id="qzgo" ${pool.length?"":"disabled"}>▶ Start quiz (${sel.n?Math.min(sel.n,pool.length):pool.length})</button><button class="cd-btn" id="qzbrowse" ${pool.length?"":"disabled"}>Browse with answers</button><span class="cd-muted">${pool.length} item${pool.length===1?"":"s"} in this selection</span></div>
     <details class="qz-legend"><summary>About the sources</summary><ul>${QZ_SRC.map(([k,l,d])=>`<li><span class="qz-tag qz-${k}">${l}</span> ${esc(d)}.</li>`).join("")}<li>A yellow note means the published answer is outdated (for example, it predates RA 10951 or RA 9346) or debatable. Read it before relying on either answer.</li></ul></details>
    </div>
    <div id="qzlist"></div>`;
  }
  m.onclick=e=>{
    const t=e.target;
    const pre=t.closest("[data-pre]");if(pre){const v=pre.dataset.pre,tk=qzTopics().map(x=>x.k);sel.topics=v==="all"?[]:tk.filter(k=>v==="fin"?QZ_FINALS.has(k):!QZ_FINALS.has(k));save();draw();return;}
    const tp=t.closest("[data-tp]");if(tp){const k=tp.dataset.tp;sel.topics=sel.topics.includes(k)?sel.topics.filter(x=>x!==k):sel.topics.concat(k);save();draw();return;}
    const sc=t.closest("[data-src]");if(sc){const k=sc.dataset.src;sel.srcs=sel.srcs.includes(k)?sel.srcs.filter(x=>x!==k):sel.srcs.concat(k);save();draw();return;}
    const n=t.closest("[data-n]");if(n){sel.n=+n.dataset.n;save();draw();return;}
    const o=t.closest("[data-ord]");if(o){sel.order=o.dataset.ord;save();draw();return;}
    if(t.id==="qzgo"){let p=qzPool(sel);const ord=k=>TOPICS.findIndex(x=>x.k===k);p=sel.order==="topic"?p.slice().sort((a,b)=>ord(a.t[0])-ord(b.t[0])):qzShuffle(p);if(sel.n)p=p.slice(0,sel.n);startQuiz(p.map(q=>q.id),sel.after);return;}
    if(t.id==="qzbrowse"){const L=$("#qzlist",m);L.innerHTML=`<div class="cd-card"><h3 style="margin:0 0 8px">All ${qzPool(sel).length} items, with answers</h3>${qzPool(sel).map((q,i)=>`<div class="qz-br"><div class="qz-meta">${i+1}. ${tagHTML(q)} <span class="cd-muted">${topicLbl(q)}</span></div><div class="qz-q">${q.q}</div><ol class="qz-brch" type="A">${q.ch.map((c,j)=>`<li class="${j===q.k?"ok":""}">${c}</li>`).join("")}</ol>${explainHTML(q,-1)}</div>`).join("")}</div>`;L.scrollIntoView({behavior:"smooth"});return;}
  };
  m.onchange=e=>{const o=e.target.dataset.opt;if(o){sel[o]=e.target.checked;save();draw();}};
  draw();
};

function startQuiz(ids,after){QR={ids,i:0,ans:{},after,done:false};document.body.classList.add("focus","inquiz");go("quiz");}
function endQuiz(){QR.i=QR.ids.length;QR.done=true;go("quiz");}
function exitQuiz(){QR=null;document.body.classList.remove("focus","inquiz");go("quiz");}
function record(q,pick){
  QR.ans[q.id]=pick;const h=qzHist[q.id]||(qzHist[q.id]={n:0,ok:0});h.n++;if(pick===q.k)h.ok++;h.last=pick===q.k;h.at=Date.now();saveQH();
}
function runQuiz(m){
  const q=QZ_BY[QR.ids[QR.i]],pick=QR.ans[q.id],shown=pick!==undefined&&QR.after;
  const nAns=Object.keys(QR.ans).length,right=QR.ids.filter(id=>QR.ans[id]===QZ_BY[id].k).length;
  m.innerHTML=`<div class="fx-bar"><span>Quiz · ${QR.i+1} of ${QR.ids.length}${QR.after&&nAns?` · ${right} right`:""}</span><span><button class="cd-btn sm ghost" data-qa="end">End quiz</button></span></div>
  <div class="qz-shell"><div class="qz-prog"><i style="width:${(QR.i/QR.ids.length*100).toFixed(1)}%"></i></div>
   <article class="cd-card qz-card">
    <div class="qz-meta">${tagHTML(q)}<span class="cd-muted">${topicLbl(q)}</span></div>
    <div class="qz-q">${q.q}</div>
    <div class="qz-ch">${q.ch.map((c,i)=>`<button class="qz-b ${shown?(i===q.k?"ok":i===pick?"bad":"dim"):pick===i?"picked":""}" data-i="${i}" ${shown?"disabled":""}><span class="qz-l">${letter(i)}</span><span>${c}</span></button>`).join("")}</div>
    ${shown?`<div class="qz-verdict ${pick===q.k?"ok":"bad"}">${pick===q.k?"Right.":`Not quite. The answer is ${letter(q.k)}.`}</div>${explainHTML(q,pick)}`:""}
    <div class="qz-nav"><button class="cd-btn sm ghost" data-qa="back" ${QR.i?"":"disabled"}>← Back</button><span class="cd-muted qz-keys">1–${q.ch.length} or A–${letter(q.ch.length-1)} answer · Enter next · ← back</span><button class="cd-btn sm ${shown||!QR.after?"pri":""}" data-qa="next">${QR.i===QR.ids.length-1?"Finish":"Next →"}</button></div>
   </article></div>`;
}
function qzAnswer(i){
  const q=QZ_BY[QR.ids[QR.i]];if(i>=q.ch.length)return;
  if(QR.after){if(QR.ans[q.id]!==undefined)return;record(q,i);go("quiz");}
  else{if(QR.ans[q.id]===undefined)record(q,i);else QR.ans[q.id]=i;go("quiz");}
}
function qzNext(){if(QR.i>=QR.ids.length-1)return endQuiz();QR.i++;go("quiz");window.scrollTo(0,0);}
function qzResults(m){
  const ids=QR.ids,ok=ids.filter(id=>QR.ans[id]===QZ_BY[id].k),miss=ids.filter(id=>QR.ans[id]!==QZ_BY[id].k);
  const byT={};ids.forEach(id=>{const q=QZ_BY[id];q.t.forEach(t=>{const o=byT[t]||(byT[t]={n:0,ok:0});o.n++;if(QR.ans[id]===q.k)o.ok++;});});
  const rows=Object.entries(byT).sort((a,b)=>a[1].ok/a[1].n-b[1].ok/b[1].n);
  m.innerHTML=`<div class="fx-bar"><span>Quiz results</span><button class="cd-btn sm ghost" data-qa="exit">Back to setup</button></div>
  <div class="qz-shell"><div class="cd-card qz-res">
    <div class="qz-score"><b>${ok.length}</b><span>/ ${ids.length}</span></div>
    <div class="cd-muted" style="text-align:center">${Math.round(ok.length/ids.length*100)}% · ${miss.length} missed or skipped</div>
    <h3>By topic, weakest first</h3>
    <div class="qz-bt">${rows.map(([t,o])=>`<div class="qz-btr"><span>${esc((TOPIC_NAME[t]||t).split(" · ")[0])}</span><span class="qz-bar"><i style="width:${o.ok/o.n*100}%"></i></span><span class="mono">${o.ok}/${o.n}</span></div>`).join("")}</div>
    <div class="cd-row" style="justify-content:center;margin-top:14px">${miss.length?`<button class="cd-btn pri" data-qa="retake-miss">Retake the ${miss.length} I missed</button>`:""}<button class="cd-btn" data-qa="retake">Retake this set</button><button class="cd-btn ghost" data-qa="exit">New quiz</button></div>
  </div>
  <div class="cd-card"><div class="qz-revh"><h3 style="margin:0">Review</h3><span class="qz-chips"><button class="cd-chip on" data-rv="miss">Missed and skipped (${miss.length})</button><button class="cd-chip" data-rv="all">All items (${ids.length})</button></span></div>
   <div id="qzrv"></div></div></div>`;
  const drawRv=k=>{$("#qzrv",m).innerHTML=(k==="all"?ids:miss).map(id=>{const q=QZ_BY[id],p=QR.ans[id];return `<div class="qz-br ${p===q.k?"":"miss"}"><div class="qz-meta">${ids.indexOf(id)+1}. ${tagHTML(q)} <span class="cd-muted">${topicLbl(q)}</span> <b class="${p===q.k?"t-ok":"t-bad"}">${p===q.k?"✓ Right":p===undefined?"Skipped":"✗ You picked "+letter(p)}</b></div><div class="qz-q">${q.q}</div><ol class="qz-brch" type="A">${q.ch.map((c,j)=>`<li class="${j===q.k?"ok":j===p?"bad":""}">${c}</li>`).join("")}</ol>${explainHTML(q,p)}</div>`;}).join("")||`<p class="cd-muted">Nothing missed. 🎉</p>`;};
  drawRv("miss");
  m.querySelectorAll("[data-rv]").forEach(b=>b.onclick=()=>{m.querySelectorAll("[data-rv]").forEach(x=>x.classList.toggle("on",x===b));drawRv(b.dataset.rv);});
}
// one delegated handler for the running quiz and the results
document.addEventListener("click",e=>{
  if(tab!=="quiz"||!QR)return;
  const b=e.target.closest(".qz-b");if(b&&!b.disabled){qzAnswer(+b.dataset.i);return;}
  const a=e.target.closest("[data-qa]");if(!a)return;const k=a.dataset.qa;
  if(k==="next")qzNext();
  if(k==="back"&&QR.i>0){QR.i--;go("quiz");}
  if(k==="end"){if(!Object.keys(QR.ans).length)endQuiz();else ask("End the quiz and see your results?","End quiz",endQuiz,"Keep going");}
  if(k==="exit")exitQuiz();
  if(k==="retake")startQuiz(qzShuffle(QR.ids),QR.after);
  if(k==="retake-miss")startQuiz(qzShuffle(QR.ids.filter(id=>QR.ans[id]!==QZ_BY[id].k)),QR.after);
});
document.addEventListener("keydown",e=>{
  if(tab!=="quiz"||!QR||QR.done||e.ctrlKey||e.metaKey||e.altKey)return;
  if(e.target.closest&&e.target.closest("input,textarea,#cpop"))return;
  const k=e.key;let i=-1;
  if(/^[1-6]$/.test(k))i=+k-1;else if(/^[a-fA-F]$/.test(k))i="abcdef".indexOf(k.toLowerCase());
  if(i>=0){e.preventDefault();qzAnswer(i);return;}
  if(k==="Enter"){const q=QZ_BY[QR.ids[QR.i]];if(QR.ans[q.id]!==undefined||!QR.after){e.preventDefault();qzNext();}}
  if(k==="ArrowLeft"&&QR.i>0){e.preventDefault();QR.i--;go("quiz");}
  if(k==="ArrowRight"){e.preventDefault();qzNext();}
});
{const _q=V.quiz;V.quiz=m=>{if(QR&&QR.done)return qzResults(m);return _q(m);};}
