// File saves: in the claude.ai viewer, downloads go through the "downloads" capability; opened as a plain file, a normal link works.
let DLS=null;try{if(window.claude&&typeof claude.use==="function")claude.use("downloads").then(d=>{DLS=d;},()=>{});}catch(_){}
// ========== READING SETTINGS · RECALL MODE · HIGHLIGHTS & NOTES ==========
// (spliced into app.js at the READER marker; shares its scope: $, $$, esc, store, go, tab, TOPICS, SEC_OF …)

// ---------- reading settings (the Aa button) ----------
const RS_DEF={fs:100,w:860,lh:1.72,ls:0,font:"default",theme:"auto"};
let rs=Object.assign({},RS_DEF,store.get("reading",{}));
{const old=store.get("theme","");if(old&&!store.get("reading",null))rs.theme=old;}
const FONTS=[
 ["default","Default","var(--serif)"],
 ["plex","IBM Plex Sans",'"IBM Plex Sans",system-ui,sans-serif',"IBM+Plex+Sans:ital,wght@0,400;0,600;0,700;1,400"],
 ["literata","Literata","Literata,Georgia,serif","Literata:ital,opsz,wght@0,7..72,400;0,7..72,600;0,7..72,700;1,7..72,400"],
 ["merri","Merriweather","Merriweather,Georgia,serif","Merriweather:ital,wght@0,400;0,700;1,400"],
 ["sserif","Source Serif 4",'"Source Serif 4",Georgia,serif'],
 ["atkinson","Atkinson Hyperlegible",'"Atkinson Hyperlegible",system-ui,sans-serif',"Atkinson+Hyperlegible:ital,wght@0,400;0,700;1,400"],
 ["lexend","Lexend","Lexend,system-ui,sans-serif","Lexend:wght@400;600;700"],
 ["dys","OpenDyslexic",'OpenDyslexic,"Comic Sans MS",sans-serif'],
 ["system","System font",'system-ui,-apple-system,"Segoe UI",Roboto,"Helvetica Neue",Arial,sans-serif']];
const FONT=Object.fromEntries(FONTS.map(f=>[f[0],f]));
const fontsIn=new Set();
function loadFont(k){
  if(fontsIn.has(k))return;fontsIn.add(k);const f=FONT[k];if(!f)return;
  if(f[3]){const l=document.createElement("link");l.rel="stylesheet";l.href=`https://fonts.googleapis.com/css2?family=${f[3]}&display=swap`;document.head.appendChild(l);}
  if(k==="dys"&&window.DYS_FONT){const s=document.createElement("style");s.textContent=DYS_FONT.map((b,i)=>`@font-face{font-family:OpenDyslexic;font-style:normal;font-weight:${i?700:400};font-display:swap;src:url(data:font/woff2;base64,${b}) format("woff2")}`).join("");document.head.appendChild(s);}
}
function applyRS(){
  const R=document.documentElement;
  R.style.setProperty("--rs-fs",rs.fs/100);R.style.setProperty("--rs-w",rs.w+"px");R.style.setProperty("--rs-lh",rs.lh);R.style.setProperty("--rs-ls",rs.ls+"em");
  if(rs.font==="default"||!FONT[rs.font])R.removeAttribute("data-font");else{R.setAttribute("data-font",rs.font);R.style.setProperty("--rs-font",FONT[rs.font][2]);loadFont(rs.font);}
  if(rs.theme==="auto")R.removeAttribute("data-theme");else R.setAttribute("data-theme",rs.theme);
  store.set("reading",rs);
}
const RS_FMT={fs:v=>v+"%",w:v=>v+" px",lh:v=>(+v).toFixed(2),ls:v=>(+v).toFixed(2)+" em"};
function closeRS(){const p=$("#rs-pop");if(p)p.remove();$("#aa").setAttribute("aria-expanded","false");}
function openRS(){
  if($("#rs-pop")){closeRS();return;}
  FONTS.forEach(f=>loadFont(f[0]));
  const sl=(k,lbl,min,max,step)=>`<label class="rs-sl"><span>${lbl}<output data-o="${k}">${RS_FMT[k](rs[k])}</output></span><input type="range" data-k="${k}" min="${min}" max="${max}" step="${step}" value="${rs[k]}"></label>`;
  const p=document.createElement("div");p.id="rs-pop";p.className="rs-pop hl-ui";p.setAttribute("role","dialog");p.setAttribute("aria-label","Reading settings");
  p.innerHTML=`<div class="rs-h"><b>Reading settings</b><button class="cd-ic" data-rs="x" aria-label="Close">✕</button></div>
  <div class="rs-lbl">Theme</div><div class="rs-seg">${[["auto","Auto"],["light","Light"],["sepia","Sepia"],["dark","Dark"]].map(([k,l])=>`<button data-th="${k}" class="${rs.theme===k?"on":""}">${l}</button>`).join("")}</div>
  ${sl("fs","Text size",85,130,5)}${sl("w","Line width",520,1100,20)}${sl("lh","Line spacing",1.3,2.2,.05)}${sl("ls","Letter spacing",0,.12,.01)}
  <div class="rs-lbl">Font</div><div class="rs-fonts">${FONTS.map(f=>`<button data-fk="${f[0]}" class="${rs.font===f[0]?"on":""}" style="font-family:${f[2].replace(/"/g,"'")}">${f[1]}</button>`).join("")}</div>
  <div class="rs-lbl">Study</div><label class="rs-sw"><input type="checkbox" data-recall ${recall?"checked":""}><span><b>Recall mode</b><small>Key terms in the reviewer start blurred. Say the term in your head, then tap it to check.</small></span></label>
  <div class="rs-foot"><button class="cd-btn sm ghost" data-rs="reset">Reset to defaults</button><span class="cd-muted">Saved in this browser</span></div>`;
  document.body.appendChild(p);$("#aa").setAttribute("aria-expanded","true");
  const top=$(".cd-top").getBoundingClientRect().bottom+6;p.style.top=top+"px";p.style.maxHeight=`calc(100vh - ${top+12}px)`;
  p.addEventListener("input",e=>{const k=e.target.dataset.k;if(!k)return;rs[k]=+e.target.value;$(`[data-o="${k}"]`,p).textContent=RS_FMT[k](rs[k]);applyRS();});
  p.addEventListener("change",e=>{if(e.target.matches("[data-recall]"))setRecall(e.target.checked);});
  p.addEventListener("click",e=>{
    const th=e.target.closest("[data-th]");if(th){rs.theme=th.dataset.th;applyRS();$$("[data-th]",p).forEach(b=>b.classList.toggle("on",b===th));return;}
    const fk=e.target.closest("[data-fk]");if(fk){rs.font=fk.dataset.fk;applyRS();$$("[data-fk]",p).forEach(b=>b.classList.toggle("on",b===fk));return;}
    const a=e.target.closest("[data-rs]");if(!a)return;
    if(a.dataset.rs==="x")closeRS();
    if(a.dataset.rs==="reset"){rs=Object.assign({},RS_DEF);applyRS();closeRS();openRS();}
  });
}
applyRS();
$("#aa").onclick=e=>{e.stopPropagation();openRS();};
document.addEventListener("click",e=>{const p=$("#rs-pop");if(p&&!e.target.closest("#rs-pop,#aa"))closeRS();});

// ---------- recall mode: curated key terms start blurred ----------
let recall=store.get("recall",false);
document.documentElement.classList.toggle("recall",recall);
const STOP=new Set(("a an the and or nor but if then than so as at by for from in into of on onto to with within without upon via not no never only also even just still already again once twice always all any both each either neither every none some such same other own more most less least very much many few is are was were be been being am do does did done has have had can could may might must shall should will would cannot except unless after before while when where why how what who whom whose which that this these those it its they them their he she his her we our you your i me my here there together alone instead "+
 "mix meant intended reason true false yes first second third last next new old").split(" "));
const VERB=new Set("is are was were be been must does do did has have had need needs count counts trusted abused performed committed punished given convicted erase erases tend tends attacked killed applies apply participated".split(" "));
const FILLER=new Set("place means time enter moral amount knew presence palace stops flees prevent repel exception sufficient adequate proportionate reasonable majority ordinary evident actual number trial honor property reputation agent rank sex body free".split(" "));
const RC_SKIP=".tb-case,.vz-wrap,.gt,.tb-exam,.tb-drill,.wi,.tb-ch,.tb-sec-h,.tb-sec-end,.tb-pager,th,.hl-ui";
function isKeyTerm(el){
  const t=el.textContent.replace(/\s+/g," ").trim();
  if(t.length<2||t.length>64)return false;
  if(/[.:;!?]$/.test(t))return false;                                   // a lead-in label or a whole sentence
  const ws=t.toLowerCase().replace(/[“”"'‘’(),/]/g," ").split(/\s+/).filter(Boolean);
  if(!ws.length||ws.length>8)return false;
  if(ws.every(w=>STOP.has(w)))return false;                             // "not", "only", "after", "could"…
  if(STOP.has(ws[ws.length-1]))return false;                            // a fragment that trails off ("Treachery in")
  if(ws[0]==="no"||ws[0]==="not"||/^(paragraph|par\.|art\.|article|sec\.|section)\s*\d/i.test(t))return false; // labels and bare references                          // verdict labels ("Not applicable", "No treachery")
  if(ws.length>=4&&ws.some(w=>VERB.has(w)))return false;                // a clause, not a term ("The offender is on trial…")
  if(ws.length===1&&(FILLER.has(ws[0])||(/ed$/.test(ws[0])&&t===t.toLowerCase())))return false; // emphasis ("knew", "caused")
  if(!/\d/.test(t)&&t.replace(/[^A-Za-zÀ-ÿ]/g,"").length<3)return false;   // mnemonic letters ("U", "RE")
  const prev=el.previousSibling,next=el.nextSibling;
  const atStart=!prev||(prev.nodeType===3&&!prev.data.trim()&&!prev.previousSibling);
  if(atStart&&next&&next.nodeType===3&&/^\s*[:.—–]/.test(next.data))return false; // "<b>Voluntary</b>: …"
  const td=el.closest("td");if(td&&!td.previousElementSibling&&td.textContent.trim()===t)return false; // a table's row label
  return true;
}
function markRecall(root){
  let n=0;
  $$(".tb b, .tb .key, .tb .tb-req .n",root).forEach(el=>{
    if(el.closest(RC_SKIP)||el.parentElement.closest(".rc"))return;
    if(el.matches(".tb-req .n")&&el.querySelector("b"))return;
    if(el.matches(".tb-codal .key")){if(el.textContent.trim().split(/\s+/).length<=12){el.classList.add("rc");n++;}return;}
    if(isKeyTerm(el)){el.classList.add("rc");n++;}
  });
  return n;
}
function recallLabel(){return recall?"◉ Recall mode: on":"○ Recall mode: off";}
function setRecall(on){
  recall=!!on;store.set("recall",recall);document.documentElement.classList.toggle("recall",recall);
  $$(".rc.show").forEach(x=>x.classList.remove("show"));
  $$("[data-recallbtn]").forEach(b=>{b.textContent=recallLabel();b.setAttribute("aria-pressed",String(recall));});
  $$("[data-reblur]").forEach(b=>b.hidden=!recall);
  $$("[data-recall]").forEach(c=>c.checked=recall);
}
document.addEventListener("click",e=>{
  if(!recall)return;const k=e.target.closest(".rc");
  if(k&&!k.classList.contains("show")){k.classList.add("show");e.preventDefault();e.stopPropagation();}
},true);

// ---------- highlights & notes ----------
let HL=store.get("hl",{});const saveHL=()=>store.set("hl",HL);
const HL_COLORS=[["y","Yellow"],["g","Green"],["b","Blue"],["p","Pink"]];
const HL_EXCL=".vz-wrap,.gt,.tb-sec-end,.wi,.tb-sec-n,.hl-ui";
function tnodes(root){
  const out=[],w=document.createTreeWalker(root,NodeFilter.SHOW_TEXT,{acceptNode:t=>t.parentElement&&t.parentElement.closest(HL_EXCL)?NodeFilter.FILTER_REJECT:NodeFilter.FILTER_ACCEPT});
  let n;while((n=w.nextNode()))out.push(n);return out;
}
const secText=sec=>tnodes(sec).map(t=>t.data).join("");
function rangeOffsets(sec,r){
  let pos=0,s=-1,e=-1;
  for(const t of tnodes(sec)){const L=t.data.length;
    if(s<0){if(t===r.startContainer)s=pos+r.startOffset;else if(r.comparePoint(t,0)===0&&r.intersectsNode(t))s=pos;}
    if(t===r.endContainer)e=pos+r.endOffset;else if(r.intersectsNode(t)&&r.comparePoint(t,L)===0)e=pos+L;
    pos+=L;}
  return s>=0&&e>s?[s,e]:null;
}
function wrapHL(sec,s,e,h){
  let pos=0;const segs=[];
  for(const t of tnodes(sec)){const L=t.data.length,a=Math.max(s,pos),b=Math.min(e,pos+L);if(a<b&&t.data.slice(a-pos,b-pos).trim())segs.push([t,a-pos,b-pos]);pos+=L;}
  segs.forEach(([t,a,b],i)=>{let n=t;if(a>0)n=n.splitText(a);if(b-a<n.data.length)n.splitText(b-a);
    const m=document.createElement("mark");m.className=`hl hl-${h.c}${h.note?" has-note":""}${i===segs.length-1?" hl-end":""}`;m.dataset.hl=h.id;if(h.note)m.title=h.note;
    n.parentNode.insertBefore(m,n);m.appendChild(n);});
}
const tailSim=(a,b)=>{let n=0;while(n<a.length&&n<b.length&&a[a.length-1-n]===b[b.length-1-n])n++;return n;};
const headSim=(a,b)=>{let n=0;while(n<a.length&&n<b.length&&a[n]===b[n])n++;return n;};
function findAnchor(T,h){
  if(T.slice(h.s,h.e)===h.text)return[h.s,h.e];
  let best=null,bs=-1,i=T.indexOf(h.text);
  while(i>=0){const sc=tailSim(T.slice(Math.max(0,i-h.pre.length),i),h.pre)+headSim(T.slice(i+h.text.length,i+h.text.length+h.suf.length),h.suf);if(sc>bs){bs=sc;best=[i,i+h.text.length];}i=T.indexOf(h.text,i+1);}
  return best;
}
function applyHL(root){
  $$(".tb-sec[data-sec]",root).forEach(sec=>{
    const list=Object.values(HL).filter(h=>h.sec===sec.dataset.sec);if(!list.length)return;
    const T=secText(sec);
    list.map(h=>[h,findAnchor(T,h)]).filter(x=>x[1]).sort((a,b)=>a[1][0]-b[1][0]).forEach(([h,a])=>wrapHL(sec,a[0],a[1],h));
  });
}
function unwrapHL(id){$$(`mark.hl[data-hl="${id}"]`).forEach(m=>{const p=m.parentNode;while(m.firstChild)p.insertBefore(m.firstChild,m);m.remove();p.normalize();});}
function restyleHL(h){const ms=$$(`mark.hl[data-hl="${h.id}"]`);ms.forEach((m,i)=>{m.className=`hl hl-${h.c}${h.note?" has-note":""}${i===ms.length-1?" hl-end":""}`;if(h.note)m.title=h.note;else m.removeAttribute("title");});}
const secLabel=id=>{const o=SEC_OF[id];return o?`${o.t.num}.${o.i+1} ${o.s.t}`:"A hidden chapter";};

// floating bar on a text selection
let selInfo=null,selT=null;
const bar=document.createElement("div");bar.className="hl-ui hl-bar";bar.hidden=true;bar.setAttribute("role","toolbar");bar.setAttribute("aria-label","Highlight");
bar.innerHTML=HL_COLORS.map(([c,n])=>`<button class="hl-dot hl-${c}" data-hc="${c}" aria-label="Highlight ${n.toLowerCase()}" title="${n}"></button>`).join("")+`<button class="hl-nb" data-hc="note">✎ Note</button>`;
document.body.appendChild(bar);
bar.addEventListener("pointerdown",e=>e.preventDefault());
bar.addEventListener("mousedown",e=>e.preventDefault());
bar.addEventListener("click",e=>{
  const b=e.target.closest("[data-hc]");if(!b||!selInfo)return;
  const c=b.dataset.hc,h=addHL(selInfo,c==="note"?"y":c);bar.hidden=true;selInfo=null;
  try{getSelection().removeAllRanges();}catch(_){}
  if(h&&c==="note")openHLPop(h.id,true);
});
function checkSel(){
  const s=getSelection();if(!s||!s.rangeCount||s.isCollapsed||tab!=="review"){bar.hidden=true;return;}
  const r=s.getRangeAt(0),ca=r.commonAncestorContainer,el=ca.nodeType===1?ca:ca.parentElement;
  const sec=el&&el.closest(".tb-sec[data-sec]");if(!sec||el.closest(".hl-ui")){bar.hidden=true;return;}
  const o=rangeOffsets(sec,r);if(!o){bar.hidden=true;return;}
  const T=secText(sec);let[a,b]=o;while(a<b&&/\s/.test(T[a]))a++;while(b>a&&/\s/.test(T[b-1]))b--;
  if(b-a<2||b-a>2000){bar.hidden=true;return;}
  selInfo={sec:sec.dataset.sec,s:a,e:b,text:T.slice(a,b),pre:T.slice(Math.max(0,a-40),a),suf:T.slice(b,b+40)};
  bar.hidden=false;const rect=r.getBoundingClientRect(),bw=bar.offsetWidth,bh=bar.offsetHeight;
  let top=rect.bottom+10;if(top+bh>innerHeight-8)top=rect.top-bh-10;top=Math.min(Math.max(8,top),innerHeight-bh-8);
  bar.style.top=top+"px";bar.style.left=Math.min(Math.max(8,rect.left+rect.width/2-bw/2),innerWidth-bw-8)+"px";
}
document.addEventListener("selectionchange",()=>{clearTimeout(selT);selT=setTimeout(checkSel,240);});
addEventListener("scroll",()=>{if(!bar.hidden){bar.hidden=true;clearTimeout(selT);selT=setTimeout(checkSel,300);}if(!pop.hidden)hidePop();},{passive:true});
function addHL(si,c){
  const id="h"+Date.now().toString(36)+Math.random().toString(36).slice(2,6);
  const h=HL[id]={id,sec:si.sec,s:si.s,e:si.e,text:si.text,pre:si.pre,suf:si.suf,c,note:"",t:Date.now()};saveHL();
  const sec=$(`.tb-sec[data-sec="${si.sec}"]`);if(sec)wrapHL(sec,si.s,si.e,h);
  return h;
}

// popover on a highlight: recolor, note, remove
const pop=document.createElement("div");pop.className="hl-ui hl-pop";pop.hidden=true;pop.setAttribute("role","dialog");pop.setAttribute("aria-label","Highlight");
document.body.appendChild(pop);let popId=null;
function hidePop(){pop.hidden=true;popId=null;}
function openHLPop(id,focusNote){
  const h=HL[id],m=$(`mark.hl[data-hl="${id}"]`);if(!h||!m)return;popId=id;
  pop.innerHTML=`<div class="hl-pop-h"><span class="mono">Highlight</span><span class="hl-pop-c">${HL_COLORS.map(([c,n])=>`<button class="hl-dot hl-${c} ${h.c===c?"on":""}" data-hp="c:${c}" aria-label="${n}" title="${n}"></button>`).join("")}</span><button class="cd-ic" data-hp="x" aria-label="Close">✕</button></div>
  <textarea class="cd-in" rows="3" placeholder="Add a note to this highlight…">${esc(h.note||"")}</textarea>
  <div class="hl-pop-f"><button class="cd-btn sm ghost hl-del" data-hp="del">Remove highlight</button><button class="cd-btn sm pri" data-hp="x">Done</button></div>`;
  pop.hidden=false;
  const r=m.getBoundingClientRect(),pw=pop.offsetWidth,ph=pop.offsetHeight;let top=r.bottom+8;if(top+ph>innerHeight-8)top=Math.max(8,r.top-ph-8);
  pop.style.top=top+"px";pop.style.left=Math.min(Math.max(8,r.left),innerWidth-pw-8)+"px";
  const ta=$("textarea",pop);ta.oninput=()=>{h.note=ta.value.trim();saveHL();restyleHL(h);};
  if(focusNote)ta.focus({preventScroll:true});
}
pop.addEventListener("click",e=>{
  const a=e.target.closest("[data-hp]");if(!a||!popId)return;const h=HL[popId],v=a.dataset.hp;
  if(v==="x")return hidePop();
  if(v==="del"){unwrapHL(popId);delete HL[popId];saveHL();return hidePop();}
  if(v.startsWith("c:")){h.c=v.slice(2);saveHL();restyleHL(h);$$(".hl-pop-c .hl-dot",pop).forEach(b=>b.classList.toggle("on",b===a));}
});
document.addEventListener("click",e=>{
  if(e.target.closest(".hl-pop,.hl-bar"))return;
  const m=e.target.closest(".tb mark.hl");const s=getSelection();
  if(m&&(!s||s.isCollapsed)){openHLPop(m.dataset.hl);return;}
  if(!pop.hidden)hidePop();
});

// after the reviewer renders: highlights, recall terms, deep link to a highlight
function afterReview(m,arg){
  applyHL(m);const n=markRecall(m);
  const c=$("[data-rccount]",m);if(c)c.textContent=n?`${n} key terms`:"";
  if(arg&&arg.hl){const mk=$(`mark.hl[data-hl="${arg.hl}"]`,m);if(mk)setTimeout(()=>{mk.scrollIntoView({block:"center"});$$(`mark.hl[data-hl="${arg.hl}"]`,m).forEach(x=>x.classList.add("flash"));},60);}
}

// ---------- MY NOTES ----------
const backup=()=>JSON.stringify({app:"crim1-barry-finals",kind:"highlights-and-notes",v:1,saved:new Date().toISOString(),hl:HL},null,1);
V.notes=m=>{
  const sel=store.get("ntSel",{q:"",c:""});
  const order=id=>{const o=SEC_OF[id];return o?TOPICS.indexOf(o.t)*1000+o.i:1e9;};
  function list(){
    const q=sel.q.toLowerCase().trim(),ws=q.split(/\s+/).filter(Boolean);
    const all=Object.values(HL),L=all.filter(h=>(!sel.c||(sel.c==="n"?!!h.note:h.c===sel.c))&&ws.every(w=>(h.text+" "+h.note+" "+secLabel(h.sec)).toLowerCase().includes(w))).sort((a,b)=>order(a.sec)-order(b.sec)||a.s-b.s);
    const groups=[];L.forEach(h=>{const o=SEC_OF[h.sec],k=o?o.t.k:"_";let g=groups[groups.length-1];if(!g||g.k!==k){g={k,t:o?`Chapter ${o.t.num} · ${o.t.n}`:"Hidden chapters (turn penalties back on to open these)",items:[]};groups.push(g);}g.items.push(h);});
    return {all,L,html:groups.length?groups.map(g=>`<section class="nt-g"><h3 class="nt-gh">${esc(g.t)}<span class="cd-muted"> · ${g.items.length}</span></h3>${g.items.map(h=>`<article class="nt-item nt-${h.c}" data-id="${h.id}"><div class="nt-sec mono">${esc(secLabel(h.sec))}</div><blockquote class="nt-q"><mark class="hl hl-${h.c}">${esc(h.text)}</mark></blockquote>${h.note?`<div class="nt-note">✎ ${esc(h.note)}</div>`:""}
      <div class="nt-f"><span class="cd-muted">${new Date(h.t).toLocaleDateString("en-PH",{month:"short",day:"numeric"})}</span>${SEC_OF[h.sec]?`<button class="cd-btn sm" data-nt="open:${h.id}">Open in reviewer</button>`:""}<button class="cd-btn sm ghost" data-nt="edit:${h.id}">${h.note?"Edit note":"Add note"}</button><button class="cd-btn sm ghost hl-del" data-nt="del:${h.id}">Delete</button></div></article>`).join("")}</section>`).join(""):`<div class="cd-card nt-empty">${all.length?"Nothing matches that search or color.":"<b>No highlights yet.</b> Open the Reviewer, select any text, then pick a color or ✎ Note. Your highlights and notes collect here, grouped by chapter."}</div>`};
  }
  function draw(){
    const r=list(),cnt=c=>r.all.filter(h=>c==="n"?h.note:h.c===c).length;
    m.innerHTML=`<div class="cd-card nt-head"><div class="cd-row" style="justify-content:space-between"><h2 style="margin:0">My notes <span class="cd-muted" style="font-size:1rem">${r.all.length}</span></h2><span class="cd-muted" style="font-size:.85rem">Saved only in this browser. Back up now and then.</span></div>
    <input class="cd-in" id="ntq" type="search" placeholder="Search your highlights and notes…" value="${esc(sel.q)}" style="margin-top:10px">
    <div class="nt-chips"><button class="cd-chip ${!sel.c?"on":""}" data-c="">All</button>${HL_COLORS.map(([c,n])=>`<button class="cd-chip ${sel.c===c?"on":""}" data-c="${c}"><i class="hl-sw hl-${c}"></i>${n} <small>${cnt(c)}</small></button>`).join("")}<button class="cd-chip ${sel.c==="n"?"on":""}" data-c="n">✎ With notes <small>${cnt("n")}</small></button></div>
    <details class="nt-bk"><summary>Backup and restore</summary><p class="cd-muted">Highlights live in this browser's storage. Clearing site data, private windows and other devices won't have them. Copy or download a backup, then use Restore on the other device.</p>
     <div class="cd-row"><button class="cd-btn sm" data-bk="copy">Copy backup</button><button class="cd-btn sm" data-bk="dl">Download backup</button><button class="cd-btn sm" data-bk="restore">Restore…</button></div>
     <div class="nt-bkbox" hidden><textarea class="cd-in" rows="5" placeholder="Paste a backup here, or choose a backup file."></textarea><div class="cd-row" style="margin-top:6px"><input type="file" accept=".json,application/json,text/plain"><button class="cd-btn sm pri" data-bk="apply">Restore these</button></div></div>
     <div class="nt-msg cd-muted" aria-live="polite"></div></details></div>
    <div class="nt-list">${r.html}</div>`;
    const q=$("#ntq",m);q.oninput=()=>{sel.q=q.value;store.set("ntSel",sel);$(".nt-list",m).innerHTML=list().html;};
    const fi=$(".nt-bkbox input[type=file]",m);fi.onchange=()=>{const f=fi.files[0];if(!f)return;f.text().then(t=>{$(".nt-bkbox textarea",m).value=t;});};
  }
  const msg=t=>{const e=$(".nt-msg",m);if(e)e.innerHTML=t;};
  m.onclick=e=>{
    const c=e.target.closest("[data-c]");if(c){sel.c=c.dataset.c;store.set("ntSel",sel);draw();return;}
    const a=e.target.closest("[data-nt]");if(a){const[k,id]=a.dataset.nt.split(":");const h=HL[id];if(!h)return;
      if(k==="open")return openSec(h.sec,id);
      if(k==="del"){if(confirm("Delete this highlight and its note?")){delete HL[id];saveHL();draw();}return;}
      if(k==="edit"){const it=a.closest(".nt-item");if($("textarea",it))return;const ta=document.createElement("textarea");ta.className="cd-in";ta.rows=3;ta.value=h.note||"";ta.placeholder="Your note…";it.insertBefore(ta,$(".nt-f",it));ta.focus();ta.oninput=()=>{h.note=ta.value.trim();saveHL();};a.textContent="Done";a.dataset.nt="done:"+id;return;}
      if(k==="done"){draw();return;}}
    const b=e.target.closest("[data-bk]");if(!b)return;const k=b.dataset.bk,data=backup();
    if(k==="copy"){const fallback=()=>{const box=$(".nt-bkbox",m);box.hidden=false;const ta=$("textarea",box);ta.value=data;ta.select();msg("Copying isn't allowed here, so the backup is in the box above. Select it all and copy it yourself.");};
      if(navigator.clipboard&&navigator.clipboard.writeText)navigator.clipboard.writeText(data).then(()=>msg(`Copied a backup of ${Object.keys(HL).length} highlights. Paste it somewhere safe, such as a note to yourself.`),fallback);else fallback();}
    if(k==="dl"){const fn=`crim1-notes-backup-${new Date().toISOString().slice(0,10)}.json`;
      if(DLS){DLS.save({filename:fn,data:new Blob([data],{type:"application/json"})}).then(()=>msg("Backup saved as "+fn+"."),err=>{const c=err&&err.code;msg(c==="declined"?"Download cancelled. Your highlights are still here.":c==="rate_limited"?"A download prompt is already open. Try again in a moment.":"Downloads aren't available here. Use Copy backup instead.");});return;}
      try{const u=URL.createObjectURL(new Blob([data],{type:"application/json"})),l=document.createElement("a");l.href=u;l.download=fn;document.body.appendChild(l);l.click();document.body.removeChild(l);setTimeout(()=>URL.revokeObjectURL(u),4000);msg("Download started. If no file appears, use Copy backup instead.");}catch(_){msg("Downloads are blocked here. Use Copy backup instead.");}}
    if(k==="restore"){const box=$(".nt-bkbox",m);box.hidden=!box.hidden;if(!box.hidden)$("textarea",box).focus();}
    if(k==="apply"){const raw=$(".nt-bkbox textarea",m).value.trim();let obj;try{obj=JSON.parse(raw);}catch(_){msg("That doesn't look like a backup. Paste the whole text, starting with {.");return;}
      const inc=obj&&obj.hl&&typeof obj.hl==="object"?obj.hl:null;if(!inc){msg("No highlights found in that backup.");return;}
      let n=0,u=0;Object.values(inc).forEach(h=>{if(!h||!h.id||!h.sec||typeof h.text!=="string")return;if(HL[h.id])u++;else n++;HL[h.id]={id:h.id,sec:h.sec,s:+h.s||0,e:+h.e||0,text:h.text,pre:h.pre||"",suf:h.suf||"",c:"ygbp".includes(h.c)&&h.c.length===1?h.c:"y",note:h.note||"",t:+h.t||Date.now()};});
      saveHL();draw();msg(`Restored ${n} new highlight${n===1?"":"s"}${u?` and updated ${u}`:""}.`);}
  };
  draw();
};
