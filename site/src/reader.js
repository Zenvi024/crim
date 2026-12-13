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

// ---------- highlights & comments ----------
// Highlights are stored as text offsets within a reviewer section (with the quoted text and some context to re-anchor them).
// Highlighting over or next to an existing highlight joins them; "Erase" trims or splits; notes show as comment bubbles
// in a margin beside the text on wide screens (like comments in a document editor) and in a sheet on small screens.
let HL=store.get("hl",{});const saveHL=()=>store.set("hl",HL);
// default meanings follow an IRAC answer: 1 Rule → 2 Elements → 3 Cases → 4 Traps → 5 Effects (renameable in My notes)
const HL_COLORS=[["y","Rule"],["g","Elements"],["b","Cases"],["p","Traps"],["o","Effects"]];
const HL_DESC={y:"Codal text or definition",g:"Requisites to match to the facts",b:"A case and its doctrine",p:"Exceptions; facts that flip the answer",o:"Penalty, civil liability, burden"};
// your own names for the colours ("Rule", "Element", "Case"…), set in My notes
const hlNames=()=>{const o=store.get("hlNames",{});return o&&typeof o==="object"?o:{};};
const hlCols=()=>{const o=hlNames();return HL_COLORS.map(([c,d])=>[c,(o[c]||"").trim()||d,d]);};
const HL_EXCL=".tb-mn>summary,.tb-mn-tiles,.gt,.tb-sec-n,.hl-ui,button,svg,input,select,textarea,.vz-out,[data-v],.wi-h,.wi-v,.wi-end,.wi-nx,.tb-sec-end";
// Highlightable zones: every reviewer section, plus each chapter's overview (lead + goals) and its chapter review.
const hlTab=()=>tab==="review"||tab==="marks";
const ZSEL="main:is(.v-review,.v-marks) .tb-sec[data-sec],main:is(.v-review,.v-marks) [data-hlz]";
const zid=el=>el.dataset.hlz||el.dataset.sec;
const zOf=id=>{if(SEC_OF[id])return SEC_OF[id];const m=/^(.*)__(ov|rev)$/.exec(id||"");const t=m&&TOPICS.find(x=>x.k===m[1]);return t?{t,i:m[2]==="ov"?-1:9999,s:{t:m[2]==="ov"?"Chapter overview":"Chapter review"},z:1}:null;};
let hlLast=store.get("hlLast","y");if(!HL_COLORS.some(([c])=>c===hlLast))hlLast="y";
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
const hlCls=(h,last,first)=>`hl hl-${h.c}${h.note?" has-note":""}${first?" hl-start":""}${last?" hl-end":""}${h.id===cmActive?" hl-act":""}`;
function wrapHL(sec,s,e,h){
  let pos=0;const segs=[];
  for(const t of tnodes(sec)){const L=t.data.length,a=Math.max(s,pos),b=Math.min(e,pos+L);if(a<b)segs.push([t,a-pos,b-pos]);pos+=L;}
  const blank=g=>!g[0].data.slice(g[1],g[2]).trim();while(segs.length&&blank(segs[0]))segs.splice(0,1);while(segs.length&&blank(segs[segs.length-1]))segs.length--;
  segs.forEach(([t,a,b],i)=>{let n=t;if(a>0)n=n.splitText(a);if(b-a<n.data.length)n.splitText(b-a);
    const m=document.createElement("mark");m.className=hlCls(h,i===segs.length-1,i===0);m.dataset.hl=h.id;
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
  $$(".tb-sec[data-sec],[data-hlz]",root).forEach(sec=>{
    const list=Object.values(HL).filter(h=>h.sec===zid(sec));if(!list.length)return;
    const T=secText(sec);
    list.map(h=>[h,findAnchor(T,h)]).filter(x=>x[1]).sort((a,b)=>a[1][0]-b[1][0]).forEach(([h,a])=>wrapHL(sec,a[0],a[1],h));
  });
}
function unwrapMarks(ms){ms.forEach(m=>{const p=m.parentNode;if(!p)return;while(m.firstChild)p.insertBefore(m.firstChild,m);m.remove();p.normalize();});}
function unwrapHL(id){unwrapMarks($$(`mark.hl[data-hl="${id}"]`));}
function restyleHL(h){const ms=$$(`mark.hl[data-hl="${h.id}"]`);ms.forEach((m,i)=>{m.className=hlCls(h,i===ms.length-1,i===0);});}
const secLabel=id=>{const o=zOf(id);return o?(o.z?`${o.t.num} · ${o.s.t}`:`${o.t.num}.${o.i+1} ${o.s.t}`):"A hidden chapter";};
const hlArt=()=>$("main:is(.v-review,.v-marks) article.tb");
// redraw every highlight in the open chapter (used after any change, so joins, splits and undo all render the same way)
function hlRefresh(){const art=hlArt();if(!art)return;unwrapMarks($$("mark.hl",art));applyHL(art);cmRender();hlToc();}
// contents panel: coloured dots beside sections you've highlighted, and a count beside each chapter
function hlToc(){const m=$("main:is(.v-review,.v-marks)");if(!m)return;const bySec={},byCh={};
  Object.values(HL).forEach(h=>{const g=bySec[h.sec]=bySec[h.sec]||{n:0,c:new Set()};g.n++;g.c.add(h.c);const o=zOf(h.sec);if(o)byCh[o.t.k]=(byCh[o.t.k]||0)+1;});
  const lbl=n=>`${n} highlight${n>1?"s":""}`;
  $$(".tb-toc-secs a[data-jump]",m).forEach(a=>{const x=$(".hl-tocd",a);if(x)x.remove();const g=bySec[a.dataset.jump];if(!g)return;
    a.insertAdjacentHTML("beforeend",`<span class="hl-tocd" title="${lbl(g.n)}" aria-label="${lbl(g.n)}">${HL_COLORS.filter(([k])=>g.c.has(k)).map(([k])=>`<i class="hl-${k}"></i>`).join("")}<b>${g.n}</b></span>`);});
  $$(".tb-toc-ch>button[data-ch]",m).forEach(b=>{const x=$(".hl-tocn",b);if(x)x.remove();const n=byCh[b.dataset.ch];if(n)b.insertAdjacentHTML("beforeend",`<span class="hl-tocn" title="${lbl(n)}" aria-label="${lbl(n)}">${n}</span>`);});
}

// ---------- editing operations ----------
const WORD=/[\p{L}\p{N}]/u,WORDX=/[\p{L}\p{N}’'\-]/u;
// a selection that starts or ends inside a word is widened to the whole word
// Offsets where one block (paragraph, list item, table cell, heading…) ends and the next begins,
// so snapping never glues the last word of one block to the first word of the next.
const HL_BLK="p,li,td,th,dt,dd,h1,h2,h3,h4,h5,h6,summary,blockquote,tr,div,section,ul,ol,table,details,figure,figcaption,header";
// The "block" a text node sits in is its nearest ancestor that is laid out on its own (not display:inline), so a
// <b> styled as a caption title counts as its own line even though its tag is inline.
function blockBounds(sec){const B=new Set(),memo=new Map();let pos=0,prev=null;
  const blk=el=>{const s=el;while(el&&el!==sec){if(memo.has(el))return memo.get(el);const d=getComputedStyle(el).display;if(d!=="inline"&&d!=="contents"||el.matches(HL_BLK)){memo.set(s,el);return el;}el=el.parentElement;}return sec;};
  for(const t of tnodes(sec)){const k=blk(t.parentElement);if(prev&&k!==prev)B.add(pos);prev=k;pos+=t.data.length;}return B;}
function snapWords(T,a,b,B){B=B||new Set();
  if(a>0&&WORD.test(T[a]||"")&&WORDX.test(T[a-1])&&!B.has(a)){while(a>0&&WORDX.test(T[a-1])&&!B.has(a))a--;while(a<b&&!WORD.test(T[a]))a++;}
  if(b<T.length&&WORD.test(T[b-1]||"")&&WORDX.test(T[b])&&!B.has(b)){while(b<T.length&&WORDX.test(T[b])&&!B.has(b))b++;while(b>a&&!WORD.test(T[b-1]))b--;}
  return[a,b];
}
const hlNewId=()=>"h"+Date.now().toString(36)+Math.random().toString(36).slice(2,6);
const hlSec=id=>$(`main:is(.v-review,.v-marks) .tb-sec[data-sec="${id}"],main:is(.v-review,.v-marks) [data-hlz="${id}"]`);
function setSpan(h,T,s,e){while(s<e&&/\s/.test(T[s]))s++;while(e>s&&/\s/.test(T[e-1]))e--;if(e-s<1)return false;h.s=s;h.e=e;h.text=T.slice(s,e);h.pre=T.slice(Math.max(0,s-40),s);h.suf=T.slice(e,e+40);return true;}
// highlights in this section that overlap [s,e) or, with touch, sit next to it (only spaces or punctuation between)
function hlNear(secId,T,s,e,touch){
  return Object.values(HL).filter(h=>h.sec===secId).map(h=>({h,a:findAnchor(T,h)})).filter(({a})=>{
    if(!a)return false;if(a[0]<e&&a[1]>s)return true;if(!touch)return false;
    const gap=a[1]<=s?T.slice(a[1],s):T.slice(e,a[0]);return gap.length<=3&&/^[\s\p{P}]*$/u.test(gap);});
}
let hlUndoSnap=null;
const hlSnap=()=>{hlUndoSnap=JSON.stringify(HL);};
function hlUndo(){if(!hlUndoSnap)return;HL=JSON.parse(hlUndoSnap);hlUndoSnap=null;cmEdit=null;cmNew=null;saveHL();hlRefresh();toast("Undone");}
// create a highlight, or join it with the highlights it overlaps (neighbours that only touch stay separate)
function hlCommit(si,c){
  const sec=hlSec(si.sec);if(!sec)return null;const T=secText(sec);hlSnap();
  const hits=hlNear(si.sec,T,si.s,si.e,false);let s=si.s,e=si.e;hits.forEach(({a})=>{s=Math.min(s,a[0]);e=Math.max(e,a[1]);});
  let h,fresh=false;
  if(hits.length){hits.sort((x,y)=>(y.h.note?1:0)-(x.h.note?1:0)||x.h.t-y.h.t);h=hits[0].h;
    const notes=[...new Set(hits.map(x=>x.h.note).filter(Boolean))];h.note=notes.join("\n\n");if(notes.length>1)h.nt=Date.now();
    hits.slice(1).forEach(x=>{Reflect.deleteProperty(HL,x.h.id);});}
  else{fresh=true;const id=hlNewId();h=HL[id]={id,sec:si.sec,c,note:"",t:Date.now()};}
  const grew=hits.length&&(s!==hits[0].a[0]||e!==hits[0].a[1]||hits.length>1);
  h.c=c;setSpan(h,T,s,e);hlLast=c;store.set("hlLast",c);saveHL();hlRefresh();
  if(hits.length>1)toast(`Joined ${hits.length} highlights into one`,true);else if(grew)toast("Highlight extended",true);
  return {h,fresh};
}
// remove the selected stretch from any highlight under it (trims the ends or splits one in two)
function hlErase(si){
  const sec=hlSec(si.sec);if(!sec)return;const T=secText(sec);hlSnap();let n=0;
  hlNear(si.sec,T,si.s,si.e,false).forEach(({h,a})=>{n++;
    if(si.s<=a[0]&&si.e>=a[1])Reflect.deleteProperty(HL,h.id);
    else if(si.s<=a[0]){if(!setSpan(h,T,si.e,a[1]))Reflect.deleteProperty(HL,h.id);}
    else if(si.e>=a[1]){if(!setSpan(h,T,a[0],si.s))Reflect.deleteProperty(HL,h.id);}
    else{setSpan(h,T,a[0],si.s);const id=hlNewId(),r={id,sec:h.sec,c:h.c,note:"",t:Date.now()};if(setSpan(r,T,si.e,a[1]))HL[id]=r;}
  });
  saveHL();hlRefresh();if(n)toast("Erased from the highlight",true);
}
function hlRemove(id){if(!HL[id])return;hlSnap();Reflect.deleteProperty(HL,id);if(cmActive===id)cmActive=null;saveHL();hlRefresh();toast("Highlight removed",true);}
function hlRecolor(id,c){const h=HL[id];if(!h)return;h.c=c;hlLast=c;store.set("hlLast",c);saveHL();restyleHL(h);cmRender();}

// ---------- small toast with Undo ----------
const tst=document.createElement("div");tst.className="hl-ui hl-toast";tst.hidden=true;tst.setAttribute("role","status");document.body.appendChild(tst);let tstT=0;
function toast(msg,undo){tst.innerHTML=`<span>${esc(msg)}</span>${undo?`<button data-undo>Undo${coarse()?"":`<kbd class="hl-kbd">${/Mac|iPhone|iPad/.test(navigator.platform)?"⌘Z":"Ctrl+Z"}</kbd>`}</button>`:""}`;tst.hidden=false;tst.classList.remove("in");void tst.offsetWidth;tst.classList.add("in");clearTimeout(tstT);tstT=setTimeout(()=>{tst.hidden=true;},undo?6000:2200);}
tst.addEventListener("click",e=>{if(e.target.closest("[data-undo]")){tst.hidden=true;hlUndo();}});

// ---------- the selection toolbar ----------
let selInfo=null,selT=null;
const ICON={cm:'<svg viewBox="0 0 20 20" aria-hidden="true"><path d="M4 4.5h12a1.5 1.5 0 0 1 1.5 1.5v7a1.5 1.5 0 0 1-1.5 1.5H9l-3.5 3v-3H4A1.5 1.5 0 0 1 2.5 13V6A1.5 1.5 0 0 1 4 4.5Z"/></svg>',
  er:'<svg viewBox="0 0 20 20" aria-hidden="true"><path d="M8.2 16.5h8.3M3.9 11.6l6.8-6.8a1.6 1.6 0 0 1 2.3 0l2.6 2.6a1.6 1.6 0 0 1 0 2.3l-6.4 6.4H6.7l-2.8-2.8a1.2 1.2 0 0 1 0-1.7ZM8 7.5l5 5"/></svg>',
  pen:'<svg viewBox="0 0 20 20" aria-hidden="true"><path d="m12.5 3.5 4 4-8.2 8.2H4.3v-4L12.5 3.5ZM3 18h14"/></svg>',
  tag:'<svg viewBox="0 0 20 20" aria-hidden="true"><path d="M3 4.5h14M3 10h14M3 15.5h14"/><circle cx="5.5" cy="4.5" r=".6"/></svg>',
  eye:'<svg viewBox="0 0 20 20" aria-hidden="true"><path d="M2 10s3-5.5 8-5.5S18 10 18 10s-3 5.5-8 5.5S2 10 2 10Z"/><circle cx="10" cy="10" r="2.4"/></svg>'};
const bar=document.createElement("div");bar.className="hl-ui hl-bar";bar.hidden=true;bar.setAttribute("role","toolbar");bar.setAttribute("aria-label","Highlight");
document.body.appendChild(bar);
function drawBar(info){
  bar.innerHTML=`<span class="hl-cols">${hlCols().map(([c,n],i)=>`<button class="hl-dot hl-${c}${c===hlLast?" last":""}" data-hc="${c}" aria-label="Highlight ${n.toLowerCase()} (${i+1})" data-tip="${n} (${i+1})"><span class="hl-k">${i+1}</span></button>`).join("")}</span><span class="hl-sep"></span>
   <button class="hl-tb" data-hc="note" title="Highlight and add a comment (C)">${ICON.cm}<span>Comment</span><kbd class="hl-kbd">C</kbd></button>
   ${info.over?`<button class="hl-tb hl-er" data-hc="erase" title="Remove the highlight from the selected words (E)">${ICON.er}<span>Erase</span><kbd class="hl-kbd">E</kbd></button>`:""}
   ${info.join>1?`<span class="hl-tip">joins ${info.join}</span>`:""}`;
}
bar.addEventListener("pointerdown",e=>e.preventDefault());
bar.addEventListener("mousedown",e=>e.preventDefault());
bar.addEventListener("click",e=>{const b=e.target.closest("[data-hc]");if(b&&selInfo)barAct(b.dataset.hc);});
function barAct(c){
  const si=selInfo;if(!si)return;bar.hidden=true;selInfo=null;try{getSelection().removeAllRanges();}catch(_){}
  if(c==="erase")return hlErase(si);
  const r=hlCommit(si,c==="note"?hlLast:c);if(!r)return;
  if(c==="note"){if(r.fresh)cmNew=r.h.id;cmCompose(r.h.id);}
}
function readSel(){
  const s=getSelection();if(!s||!s.rangeCount||s.isCollapsed||!hlTab())return null;
  const r=s.getRangeAt(0),ca=r.commonAncestorContainer,el=ca.nodeType===1?ca:ca.parentElement;
  const sec=el&&el.closest(ZSEL);if(!sec||el.closest(".hl-ui"))return null;
  const o=rangeOffsets(sec,r);if(!o)return null;
  const T=secText(sec);let[a,b]=o;while(a<b&&/\s/.test(T[a]))a++;while(b>a&&/\s/.test(T[b-1]))b--;
  [a,b]=snapWords(T,a,b,blockBounds(sec));if(b-a<2||b-a>3000)return null;
  return {sec:zid(sec),s:a,e:b,r,T};
}
function checkSel(){
  if(pen)return;const si=readSel();if(!si){bar.hidden=true;selInfo=null;return;}
  const over=hlNear(si.sec,si.T,si.s,si.e,false).length,join=over+1;
  selInfo=si;drawBar({over,join:over||join>1?join:0});
  bar.hidden=false;const rect=si.r.getBoundingClientRect(),bw=bar.offsetWidth,bh=bar.offsetHeight;
  let top=rect.bottom+(coarse()?30:12);if(top+bh>innerHeight-8)top=rect.top-bh-12;top=Math.min(Math.max(8,top),innerHeight-bh-8);
  bar.style.top=top+"px";bar.style.left=Math.min(Math.max(8,rect.left+rect.width/2-bw/2),innerWidth-bw-8)+"px";
}
document.addEventListener("selectionchange",()=>{clearTimeout(selT);selT=setTimeout(pen?penSel:checkSel,pen?(coarse()?900:60):220);});
document.addEventListener("keydown",e=>{
  if(bar.hidden||!selInfo||e.metaKey||e.ctrlKey||e.altKey||e.target.closest&&e.target.closest("input,textarea,select"))return;
  const k=e.key.toLowerCase();if(/^[1-5]$/.test(k)){e.preventDefault();barAct(HL_COLORS[+k-1][0]);}else if(k==="c"){e.preventDefault();barAct("note");}else if((k==="e"||k==="backspace")&&$("[data-hc=erase]",bar)){e.preventDefault();barAct("erase");}
});

const coarse=()=>matchMedia("(pointer:coarse)").matches;
// ---------- highlighter mode: a sticky dock; every selection is highlighted (or erased) at once ----------
let pen=false,penTool=store.get("penTool","y");if(penTool!=="x"&&!HL_COLORS.some(([c])=>c===penTool))penTool="y";
const dock=document.createElement("div");dock.className="hl-ui hl-dock";dock.setAttribute("role","toolbar");dock.setAttribute("aria-label","Highlighter");document.body.appendChild(dock);
const penPill=dock;
function drawPen(){
  document.body.dataset.pent=penTool;
  if(!pen){dock.classList.remove("open");dock.innerHTML=`<button class="hl-fab" data-dk="on" aria-pressed="false" title="Highlighter mode (H): anything you select is highlighted at once">${ICON.pen}<span>Highlighter</span><kbd class="hl-kbd">H</kbd></button>`;return;}
  dock.classList.add("open");
  dock.innerHTML=`<span class="hl-dk-l" title="Highlighter mode is on">${ICON.pen}</span><span class="hl-cols">${hlCols().map(([c,n],i)=>`<button class="hl-dot hl-${c}${c===penTool?" last":""}" data-dk="c:${c}" aria-pressed="${c===penTool}" aria-label="${esc(n)} (${i+1})" data-tip="${esc(n)} (${i+1})"><span class="hl-k">${i+1}</span></button>`).join("")}</span>
   <span class="hl-sep"></span><button class="hl-dk-er${penTool==="x"?" on":""}" data-dk="x" aria-pressed="${penTool==="x"}" title="Eraser (E): drag across highlighted text to erase it, or tap a highlight to remove it">${ICON.er}<span>Erase</span><kbd class="hl-kbd">E</kbd></button>
   <button class="hl-dk-lg${legOpen?" on":""}" data-dk="lg" aria-expanded="${legOpen}" title="Show and rename what each colour means (L)">${ICON.tag}<span>Legend</span><kbd class="hl-kbd">L</kbd></button>
   <button class="hl-pen-x" data-dk="off" title="Leave highlighter mode (Esc)">Done<kbd class="hl-kbd">Esc</kbd></button>`;
}
// legend: what each colour means, editable in place (same names as My notes → Name colours)
let legOpen=!!store.get("legOpen",false);
// highlight strength: how strong the colour behind highlighted text is (20–100%); text itself stays fully readable
const hlAlpha=()=>{const v=+store.get("hlAlpha",100);return v>=20&&v<=100?v:100;};
const applyAlpha=v=>document.documentElement.style.setProperty("--hl-pct",v+"%");applyAlpha(hlAlpha());
const leg=document.createElement("div");leg.className="hl-ui hl-legend";leg.hidden=true;leg.setAttribute("role","dialog");leg.setAttribute("aria-label","Highlight legend");document.body.appendChild(leg);
function drawLeg(){
  leg.innerHTML=`<div class="hl-lg-h"><b>Legend</b><span class="hl-lg-s">Type to rename</span><button class="hl-lg-b" data-lg="reset" title="Back to Rule, Elements, Cases, Traps, Effects at full strength">Reset</button><button class="hl-lg-b hl-lg-x" data-lg="x" aria-label="Close legend">✕</button></div>
   ${hlCols().map(([c,n,d],i)=>`<div class="hl-lg-r${c===penTool?" cur":""}"><button class="hl-dot hl-${c}" data-lg="c:${c}" aria-label="Use ${esc(n)} (${i+1})"><span class="hl-k">${i+1}</span></button>
    <span class="hl-lg-f"><input data-lgn="${c}" maxlength="24" value="${esc(n===d?"":n)}" placeholder="${d}" aria-label="Name for colour ${i+1}"><small>${n===d?HL_DESC[c]:esc(d)+" · "+HL_DESC[c]}</small></span></div>`).join("")}
   <div class="hl-lg-op"><label for="hl-op">Highlight strength</label><span class="hl-lg-pv" aria-hidden="true">${HL_COLORS.map(([c])=>`<i class="hl-${c}"></i>`).join("")}</span><output for="hl-op">${hlAlpha()}%</output>
    <input id="hl-op" type="range" min="20" max="100" step="5" value="${hlAlpha()}" data-lgop aria-label="Highlight strength"></div>`;
}
function placeLeg(){if(leg.hidden)return;const r=dock.getBoundingClientRect();leg.style.bottom=(innerHeight-r.top+8)+"px";
  if(innerWidth>640)leg.style.left=Math.max(8,Math.min(r.left,innerWidth-leg.offsetWidth-8))+"px";else leg.style.left="";}
function setLeg(on){legOpen=!!on;store.set("legOpen",legOpen);leg.hidden=!(legOpen&&pen);if(!leg.hidden){drawLeg();placeLeg();}drawPen();}
leg.addEventListener("click",e=>{const b=e.target.closest("[data-lg]");if(!b)return;const v=b.dataset.lg;
  if(v==="x")return setLeg(false);
  if(v==="reset"){store.set("hlNames",{});store.set("hlAlpha",100);applyAlpha(100);drawLeg();drawPen();toast("Legend reset to the suggested names and full strength");return;}
  if(v.startsWith("c:")){setTool(v.slice(2));}});
leg.addEventListener("input",e=>{const op=e.target.closest("[data-lgop]");if(op){const v=+op.value;store.set("hlAlpha",v);applyAlpha(v);$("output",leg).textContent=v+"%";return;}
  const i=e.target.closest("[data-lgn]");if(!i)return;const o=hlNames();o[i.dataset.lgn]=i.value.trim();store.set("hlNames",o);drawPen();
  const row=i.closest(".hl-lg-r"),c=i.dataset.lgn,d=HL_COLORS.find(x=>x[0]===c)[1];const sm=$("small",row);if(sm)sm.textContent=i.value.trim()&&i.value.trim()!==d?d+" · "+HL_DESC[c]:HL_DESC[c];});
leg.addEventListener("keydown",e=>{if(e.key==="Enter"||e.key==="Escape"){e.preventDefault();e.target.blur();}});
addEventListener("resize",placeLeg);
function setTool(t){penTool=t;store.set("penTool",t);if(t!=="x"){hlLast=t;store.set("hlLast",t);}drawPen();if(!leg.hidden)$$(".hl-lg-r",leg).forEach((r,i)=>r.classList.toggle("cur",HL_COLORS[i][0]===t));}
function setPen(on){pen=!!on;document.body.classList.toggle("hl-pen-on",pen);if(pen){bar.hidden=true;if(!pop.hidden)hidePop();}drawPen();leg.hidden=!(legOpen&&pen);if(!leg.hidden){drawLeg();requestAnimationFrame(placeLeg);}
  $$("[data-pen]").forEach(b=>{b.setAttribute("aria-pressed",String(pen));b.classList.toggle("on",pen);});
  if(pen&&!store.get("penTip",0)){store.set("penTip",1);toast(coarse()?"Highlighter on. Select text to highlight it. Tap a highlight for comments and other options.":"Highlighter on. Drag across text to highlight it. Tap a highlight for comments and other options.");}}
dock.addEventListener("pointerdown",e=>e.preventDefault());
dock.addEventListener("click",e=>{const b=e.target.closest("[data-dk]");if(!b)return;const v=b.dataset.dk;
  if(v==="on")return setPen(true);if(v==="off")return setPen(false);if(v==="lg")return setLeg(!legOpen);if(v==="x")return setTool(penTool==="x"?hlLast:"x");if(v.startsWith("c:"))return setTool(v.slice(2));});
drawPen();
let penDown=false;
document.addEventListener("pointerdown",e=>{penDown=!!(pen&&e.target.closest&&e.target.closest("main:is(.v-review,.v-marks) article.tb"));},true);
document.addEventListener("pointerup",()=>{if(pen&&penDown){penDown=false;setTimeout(penSel,30);}},true);
function penSel(){if(!pen||(penDown&&!coarse()))return;const si=readSel();if(!si)return;
  if(penTool==="x"){const sec=hlSec(si.sec);if(sec&&hlNear(si.sec,secText(sec),si.s,si.e,false).length)hlErase(si);}else hlCommit(si,penTool);
  try{getSelection().removeAllRanges();}catch(_){}}
// keyboard: H toggles highlighter mode; in it, 1–5 pick a colour, E the eraser, Esc leaves. Ctrl/⌘+Z undoes the last highlight change.
document.addEventListener("keydown",e=>{
  const t=e.target;if(t&&t.closest&&t.closest("input,textarea,select,[contenteditable]"))return;
  if((e.ctrlKey||e.metaKey)&&!e.shiftKey&&!e.altKey&&e.key.toLowerCase()==="z"){if(hlTab()&&hlUndoSnap){e.preventDefault();hlUndo();}return;}
  if(e.ctrlKey||e.metaKey||e.altKey||!hlTab())return;
  const k=e.key.toLowerCase();
  if(k==="h"&&bar.hidden){e.preventDefault();setPen(!pen);return;}
  if(!pen)return;
  if(/^[1-5]$/.test(k)){e.preventDefault();setTool(HL_COLORS[+k-1][0]);}
  else if(k==="e"){e.preventDefault();setTool(penTool==="x"?hlLast:"x");}
  else if(k==="l"){e.preventDefault();setLeg(!legOpen);}
  else if(k==="escape"&&!document.body.classList.contains("ff-open")){setPen(false);}
});

// ---------- comment bubbles in the margin ----------
let cmActive=null,cmEdit=null,cmNew=null;
const cmWide=()=>innerWidth>=1240;
const cmOn=()=>store.get("cmShow",true);
const cmWhen=t=>new Date(t).toLocaleString("en-PH",{month:"short",day:"numeric",hour:"numeric",minute:"2-digit"});
const cmShort=(s,n)=>{s=s.replace(/\s+/g," ").trim();return s.length>n?s.slice(0,n-1).trimEnd()+"…":s;};
function cmCard(h){
  const ed=h.id===cmEdit,on=h.id===cmActive||ed;
  return `<div class="cm${on?" on":""}${ed?" edit":""}" data-cm="${h.id}"><div class="cm-h"><span class="cm-sw hl-${h.c}"></span><span class="cm-q">${esc(cmShort(h.text,90))}</span></div>
   ${ed?`<textarea class="cm-ta" rows="3" placeholder="Add a comment…" aria-label="Comment">${esc(h.note||"")}</textarea><div class="cm-f"><span class="cm-k">${/Mac/.test(navigator.platform)?"⌘":"Ctrl"}+Enter to save</span><button class="cm-b2" data-cma="cancel">Cancel</button><button class="cm-b2 pri" data-cma="save">${h.note?"Save":"Comment"}</button></div>`
   :`<div class="cm-t">${esc(h.note).replace(/\n/g,"<br>")}</div><div class="cm-m"><span>${cmWhen(h.nt||h.t)}</span><span class="cm-acts"><button data-cma="edit" title="Edit comment" aria-label="Edit comment">✎</button><button data-cma="delnote" title="Delete comment (keeps the highlight)" aria-label="Delete comment">✕</button></span></div>
    <div class="cm-x"><span class="hl-cols">${hlCols().map(([c,n])=>`<button class="hl-dot hl-${c}${h.c===c?" last":""}" data-cmc="${c}" aria-label="${n}" data-tip="${n}"></button>`).join("")}</span><button class="cm-rm" data-cma="rm">Remove highlight</button></div>`}</div>`;
}
let cmRO=null,cmRaf=0;
function cmRender(){
  const art=hlArt(),wrap=art&&art.closest(".tb-wrap");if(!wrap)return;
  const ids=[...new Set($$("mark.hl",art).map(m=>m.dataset.hl))].filter(id=>HL[id]&&(HL[id].note||id===cmEdit));
  const nAll=ids.filter(id=>HL[id].note).length;
  $$("[data-cmtog]").forEach(b=>{b.hidden=!cmWide()||!nAll;b.textContent=`${cmOn()?"Hide":"Show"} comments (${nAll})`;b.setAttribute("aria-pressed",String(cmOn()));});
  const show=cmWide()&&(cmOn()||cmEdit)&&ids.length>0;let rail=$(".cm-rail",wrap);
  wrap.classList.toggle("has-rail",show);
  if(!show){if(rail)rail.remove();return;}
  if(!rail){rail=document.createElement("aside");rail.className="cm-rail hl-ui";rail.setAttribute("aria-label","Comments");wrap.appendChild(rail);}
  rail.innerHTML=ids.map(id=>cmCard(HL[id])).join("");
  if(!cmRO&&"ResizeObserver" in window)cmRO=new ResizeObserver(()=>cmQueue());
  if(cmRO){cmRO.disconnect();cmRO.observe(art);}
  cmLayout();
  const ta=$(".cm.edit textarea",rail);if(ta){ta.focus({preventScroll:true});ta.setSelectionRange(ta.value.length,ta.value.length);}
}
const cmQueue=()=>{cancelAnimationFrame(cmRaf);cmRaf=requestAnimationFrame(cmLayout);};
// each bubble sits level with its highlight; the active one wins, and the others make room above and below it
// Where a mark sits on screen: a deck card that is not on top, or a closed drill answer, anchors to what is visible.
function hlVis(m){const off=m.closest(".wi-s:not(.on)");if(off)return off.closest(".wi");let el=m;while(el&&!el.getClientRects().length)el=el.parentElement;return el||m;}
function hlReveal(id){const m=$(`main article.tb mark.hl[data-hl="${id}"]`);if(!m)return;
  for(let d=m.closest("details:not([open])");d;d=d.parentElement&&d.parentElement.closest("details:not([open])"))d.open=true;
  const c=m.closest(".wi-s:not(.on)");if(c&&typeof wiShow==="function")wiShow(c);}
function cmLayout(){
  const rail=$("main .cm-rail");if(!rail)return;const rt=rail.getBoundingClientRect().top;
  const cs=$$(".cm",rail).map(el=>{const m=$(`main article.tb mark.hl[data-hl="${el.dataset.cm}"]`);return {el,want:m?hlVis(m).getBoundingClientRect().top-rt-8:0,h:el.offsetHeight};}).sort((a,b)=>a.want-b.want);
  const G=10,top=[],ai=cs.findIndex(c=>c.el.classList.contains("on"));
  if(ai<0){let y=-1e9;cs.forEach((c,i)=>{top[i]=Math.max(c.want,y);y=top[i]+c.h+G;});}
  else{top[ai]=cs[ai].want;let y=top[ai]+cs[ai].h+G;for(let i=ai+1;i<cs.length;i++){top[i]=Math.max(cs[i].want,y);y=top[i]+cs[i].h+G;}
    let yb=top[ai]-G;for(let i=ai-1;i>=0;i--){top[i]=Math.min(cs[i].want,yb-cs[i].h);yb=top[i]-G;}}
  cs.forEach((c,i)=>{c.el.style.transform=`translateY(${Math.round(top[i])}px)`;});
}
function cmSetActive(id){
  if(cmActive===id)return;cmActive=id;
  $$("mark.hl.hl-act").forEach(m=>m.classList.remove("hl-act"));if(id)$$(`mark.hl[data-hl="${id}"]`).forEach(m=>m.classList.add("hl-act"));
  $$("main .cm").forEach(c=>c.classList.toggle("on",c.dataset.cm===id||c.dataset.cm===cmEdit));cmLayout();
}
function cmCompose(id){
  const h=HL[id];if(!h)return;
  if(cmWide()&&hlArt()){cmEdit=id;cmActive=id;cmRender();restyleHL(h);return;}
  openHLPop(id,true);
}
function cmSave(id,v){
  const h=HL[id];cmEdit=null;if(!h){cmRender();return;}
  v=(v||"").trim();
  if(!v&&cmNew===id&&!h.note){cmNew=null;Reflect.deleteProperty(HL,id);cmActive=null;saveHL();hlRefresh();return;}
  cmNew=null;if(v!==h.note){h.note=v;h.nt=Date.now();saveHL();}restyleHL(h);cmRender();
}
function cmCancel(id){const h=HL[id];cmEdit=null;if(h&&cmNew===id&&!h.note){cmNew=null;Reflect.deleteProperty(HL,id);cmActive=null;saveHL();hlRefresh();return;}cmNew=null;cmRender();}
document.addEventListener("click",e=>{
  const card=e.target.closest(".cm");if(!card)return;const id=card.dataset.cm,h=HL[id];if(!h)return;
  const c=e.target.closest("[data-cmc]");if(c){hlRecolor(id,c.dataset.cmc);return;}
  const a=e.target.closest("[data-cma]");
  if(a){const v=a.dataset.cma;
    if(v==="save")return cmSave(id,$(".cm-ta",card).value);
    if(v==="cancel")return cmCancel(id);
    if(v==="edit"){cmEdit=id;cmActive=id;return cmRender();}
    if(v==="delnote"){hlSnap();h.note="";saveHL();restyleHL(h);cmActive=null;cmRender();toast("Comment deleted",true);return;}
    if(v==="rm")return hlRemove(id);}
  if(!card.classList.contains("edit")){hlReveal(id);cmSetActive(id);}
});
document.addEventListener("keydown",e=>{
  const ta=e.target.closest&&e.target.closest(".cm-ta");if(!ta)return;const id=ta.closest(".cm").dataset.cm;
  if(e.key==="Enter"&&(e.metaKey||e.ctrlKey)){e.preventDefault();cmSave(id,ta.value);}else if(e.key==="Escape"){e.preventDefault();e.stopPropagation();cmCancel(id);}
});
document.addEventListener("mouseover",e=>{const c=e.target.closest&&e.target.closest(".cm,mark.hl");if(!c)return;const id=c.dataset.cm||c.dataset.hl;$$(".hl-hov").forEach(x=>x.classList.remove("hl-hov"));$$(`mark.hl[data-hl="${id}"],.cm[data-cm="${id}"]`).forEach(x=>x.classList.add("hl-hov"));});
document.addEventListener("mouseout",e=>{const c=e.target.closest&&e.target.closest(".cm,mark.hl");if(c&&!(e.relatedTarget&&c.contains(e.relatedTarget)))$$(".hl-hov").forEach(x=>x.classList.remove("hl-hov"));});
document.addEventListener("click",e=>{
  if(e.target.closest("[data-cmtog]")){store.set("cmShow",!cmOn());cmRender();return;}
  if(e.target.closest("[data-pen]")){setPen(!pen);return;}
});
addEventListener("resize",()=>{clearTimeout(cmRaf);cmRaf=setTimeout(cmRender,120);});
addEventListener("toggle",()=>cmQueue(),true);

// ---------- popover on a highlight (small screens, or a highlight with no comment) ----------
const pop=document.createElement("div");pop.className="hl-ui hl-pop";pop.hidden=true;pop.setAttribute("role","dialog");pop.setAttribute("aria-label","Highlight");
document.body.appendChild(pop);let popId=null;
function hidePop(){if(popId&&cmNew===popId&&HL[popId]&&!HL[popId].note){const id=popId;cmNew=null;Reflect.deleteProperty(HL,id);saveHL();hlRefresh();}else cmNew=null;pop.hidden=true;popId=null;}
function openHLPop(id,focusNote){
  const h=HL[id],m=$(`mark.hl[data-hl="${id}"]`);if(!h||!m)return;popId=id;const wide=cmWide();
  pop.innerHTML=`<div class="hl-pop-h"><span class="cm-sw hl-${h.c}"></span><span class="hl-pop-q">${esc(cmShort(h.text,70))}</span><button class="cd-ic" data-hp="x" aria-label="Close">✕</button></div>
  <div class="hl-pop-c"><span class="hl-cols">${hlCols().map(([c,n])=>`<button class="hl-dot hl-${c}${h.c===c?" last":""}" data-hp="c:${c}" aria-label="${n}" data-tip="${n}"></button>`).join("")}</span></div>
  ${wide?"":`<textarea class="cd-in" rows="3" placeholder="Add a comment…" aria-label="Comment">${esc(h.note||"")}</textarea>`}
  <div class="hl-pop-f"><button class="cd-btn sm ghost hl-del" data-hp="del">Remove highlight</button>${wide?`<button class="cd-btn sm pri" data-hp="cm">${ICON.cm} ${h.note?"Edit comment":"Add comment"}</button>`:`<button class="cd-btn sm pri" data-hp="x">Done</button>`}</div>`;
  pop.hidden=false;pop.classList.toggle("sheet",innerWidth<640);
  if(innerWidth>=640){const r=m.getBoundingClientRect(),pw=pop.offsetWidth,ph=pop.offsetHeight;let top=r.bottom+8;if(top+ph>innerHeight-8)top=Math.max(8,r.top-ph-8);
    pop.style.top=top+"px";pop.style.left=Math.min(Math.max(8,r.left),innerWidth-pw-8)+"px";}else{pop.style.top="";pop.style.left="";}
  const ta=$("textarea",pop);if(ta){ta.oninput=()=>{h.note=ta.value.trim();h.nt=Date.now();if(h.note)cmNew=null;saveHL();restyleHL(h);};if(focusNote)ta.focus({preventScroll:true});}
}
pop.addEventListener("click",e=>{
  const a=e.target.closest("[data-hp]");if(!a||!popId)return;const id=popId,v=a.dataset.hp;
  if(v==="x")return hidePop();
  if(v==="del"){cmNew=null;pop.hidden=true;popId=null;return hlRemove(id);}
  if(v==="cm"){cmNew=null;pop.hidden=true;popId=null;cmEdit=id;cmActive=id;return cmRender();}
  if(v.startsWith("c:")){hlRecolor(id,v.slice(2));$$(".hl-pop-c .hl-dot",pop).forEach(b=>b.classList.toggle("last",b===a));$(".hl-pop-h .cm-sw",pop).className=`cm-sw hl-${v.slice(2)}`;}
});
document.addEventListener("click",e=>{
  if(e.target.closest(".hl-pop,.hl-bar,.hl-dock,.hl-legend,.hl-toast,.cm-rail"))return;
  const m=e.target.closest("main:is(.v-review,.v-marks) mark.hl");const s=getSelection();
  if(m&&pen&&penTool==="x"){if(!pop.hidden)hidePop();if(!s||s.isCollapsed)hlRemove(m.dataset.hl);return;} // eraser: a tap removes the highlight, no pop-up
  if(m&&(!s||s.isCollapsed)){const id=m.dataset.hl,h=HL[id];
    if(h&&h.note&&cmWide()&&$("main .cm-rail")){if(!pop.hidden)hidePop();cmSetActive(id);return;}
    openHLPop(id);return;}
  if(!pop.hidden)hidePop();
  if(cmActive&&!cmEdit)cmSetActive(null);
});
addEventListener("scroll",()=>{
  if(!bar.hidden){bar.hidden=true;clearTimeout(selT);selT=setTimeout(checkSel,300);}
  if(!pop.hidden&&!pop.classList.contains("sheet")&&!pop.contains(document.activeElement))hidePop();
},{passive:true});

// ---------- bookmarks: save whole sections ----------
const bmGet=()=>{const o=store.get("bm",{});return o&&typeof o==="object"?o:{};};
const BM_ICON='<svg viewBox="0 0 20 20" aria-hidden="true"><path d="M5.5 2.8h9a.7.7 0 0 1 .7.7v13.7l-5.2-3.6-5.2 3.6V3.5a.7.7 0 0 1 .7-.7Z"/></svg>';
function bmBtn(id){const on=!!bmGet()[id];return `<button class="bm-btn${on?" on":""}" data-bm="${id}" aria-pressed="${on}" title="${on?"Remove bookmark":"Bookmark this section"}" aria-label="${on?"Remove bookmark":"Bookmark this section"}">${BM_ICON}</button>`;}
function bmToc(){const m=$("main.v-review");if(!m)return;const B=bmGet();$$(".tb-toc-secs a[data-jump]",m).forEach(a=>{const x=$(".bm-toc",a);if(x)x.remove();if(B[a.dataset.jump])a.insertAdjacentHTML("beforeend",'<span class="bm-toc" title="Bookmarked" aria-label="Bookmarked"></span>');});}
document.addEventListener("click",e=>{const b=e.target.closest&&e.target.closest("[data-bm]");if(!b)return;e.preventDefault();
  const id=b.dataset.bm,B=bmGet(),on=!B[id];if(on)B[id]={t:Date.now()};else Reflect.deleteProperty(B,id);store.set("bm",B);
  $$(`[data-bm="${id}"]`).forEach(x=>{x.classList.toggle("on",on);x.setAttribute("aria-pressed",String(on));const l=on?"Remove bookmark":"Bookmark this section";x.title=l;x.setAttribute("aria-label",l);x.classList.remove("pop");void x.offsetWidth;if(on)x.classList.add("pop");});
  $$(`.bm-nav a[data-jump="${id}"]`).forEach(a=>a.classList.toggle("bm-off",!on));
  bmToc();toast(on?`Bookmarked ${secLabel(id)}`:tab==="marks"?"Bookmark removed. Tap the ribbon again to keep it.":"Bookmark removed");});
V.marks=m=>{
  const B=bmGet(),ids=Object.keys(B),hid=ids.filter(id=>!SEC_OF[id]).length;
  // chapters in book order, each with its bookmarked sections in book order; chapters with none are left out
  const groups=TOPICS.map(T=>({T,secs:T.sec.map((s,i)=>({s,i})).filter(x=>B[x.s.id])})).filter(g=>g.secs.length);
  const n=groups.reduce((a,g)=>a+g.secs.length,0);
  if(!n){m.innerHTML=`<div class="cd-card nt-empty bm-empty"><b>No bookmarks yet.</b> In the Reviewer, tap the ribbon ${BM_ICON.replace('<svg','<svg style="width:15px;height:15px;vertical-align:-2px;fill:none;stroke:currentColor;stroke-width:1.7"')} at the right of any section heading. The whole section will then show up here, grouped by chapter.${hid?`<br><span class="cd-muted">${hid} bookmark${hid>1?"s are":" is"} in a hidden chapter; turn penalties back on to see ${hid>1?"them":"it"}.</span>`:""}</div>`;return;}
  const open=store.get("bmOpen",{});
  m.innerHTML=`<div class="tb-wrap bm-wrap"><nav class="tb-toc bm-nav" aria-label="Bookmarked chapters"><div class="tb-toc-in">
    <div class="bm-nav-h">Bookmarks <b>${n}</b></div>
    ${groups.map(({T,secs})=>`<details class="bm-nc" data-bmc="${T.k}"${open[T.k]===false?"":" open"}><summary><span class="n">${T.num}</span><span class="t">${esc(T.n)}</span><span class="bm-nc-c">${secs.length}</span></summary>
      <div class="tb-toc-secs">${secs.map(({s,i})=>`<a href="#sec-${s.id}" data-jump="${s.id}" class="${read[s.id]?"rd":""}">${T.num}.${i+1} ${esc(s.t)}</a>`).join("")}</div></details>`).join("")}
    ${hid?`<p class="bm-nav-hid cd-muted">+${hid} in hidden chapters (penalties are off)</p>`:""}</div></nav>
  <article class="tb bm-tb">
    ${groups.map(({T,secs})=>`<header class="bm-chh" id="bmch-${T.k}"><div><div class="tb-ch-num">Chapter ${T.num}</div><h2>${esc(T.n)}</h2></div><button class="cd-btn sm ghost" data-ch="${T.k}">Open chapter →</button></header>
      ${secs.map(({s,i})=>secBlock(T,s,i)).join("")}`).join("")}
  </article></div>`;
  $$(".gt",m).forEach(runGate);
  $$("[data-viz]",m).forEach(el=>{const v=VIZ[el.dataset.viz];if(v&&v.init)v.init(el);});
  m.onclick=e=>{
    const c=e.target.closest("[data-ch]");if(c){go("review",{ch:c.dataset.ch});return;}
    const j=e.target.closest("[data-jump]");if(j){e.preventDefault();const el=$("#sec-"+j.dataset.jump,m);if(el)el.scrollIntoView({behavior:"smooth",block:"start"});return;}
    const sm=e.target.closest(".bm-nc>summary");if(sm){const d=sm.parentElement,h=$("#bmch-"+d.dataset.bmc,m);
      if(matchMedia("(max-width:900px)").matches){e.preventDefault();if(h)h.scrollIntoView({behavior:"smooth",block:"start"});return;}
      if(!d.open&&h)setTimeout(()=>h.scrollIntoView({behavior:"smooth",block:"start"}),0);
      setTimeout(()=>{const o=store.get("bmOpen",{});o[d.dataset.bmc]=d.open;store.set("bmOpen",o);},0);return;}
    secClicks(e,m);};
  m.addEventListener("toggle",e=>{const box=e.target.closest&&e.target.closest(".cy");if(box)cyRefresh(box);},true);
  if(spy)spy.disconnect();
  if("IntersectionObserver" in window){spy=new IntersectionObserver(es=>{es.forEach(en=>{if(en.isIntersecting){const id=en.target.dataset.sec;$$(".bm-nav .tb-toc-secs a",m).forEach(a=>a.classList.toggle("cur",a.dataset.jump===id));}});},{rootMargin:"-30% 0px -60% 0px"});$$(".tb-sec[data-sec]",m).forEach(s=>spy.observe(s));}
  cmEdit=null;cmNew=null;cmActive=null;applyHL(m);markRecall(m);hlToc();cmRender();setTimeout(cmLayout,120);
};

// ---------- reading ribbon: how many minutes of reading are left in this chapter ----------
const rb=document.createElement("div");rb.className="rb";rb.hidden=true;rb.innerHTML='<i></i><button class="rb-t" type="button" aria-haspopup="true" aria-expanded="false"></button><div class="rb-pop" hidden></div>';($(".cd-top")||document.body).appendChild(rb);
let rbS=null,rbRO=null,rbRaf=0;
const RB_SKIP=".tb-mn,.wi,.gt,button,.tb-sec-end,.tb-ch-tools,svg,.hl-ui,.tb-pager";
const RB_WPM=200; // starting pace: careful study reading of legal text
// ---- your own pace: learned from the time you actually spend moving through new text ----
// Counts a second only when the tab is visible, the Reviewer is open, and you've scrolled, typed, tapped or moved the
// mouse in the last 2 minutes. Progress is the furthest point you've reached in the chapter, so re-reading costs time
// but earns no words. Most people read a screen or a paragraph, then scroll it away in one go: that scroll is credited
// to the seconds spent reading before it. Only a move faster than anyone reads (a link, a fast skim) is thrown out,
// together with the time before it.
const PACE_MIN=80,PACE_MAX=500;
let pace=(()=>{const o=store.get("pace",null);return o&&o.v===2&&typeof o.wpm==="number"?o:{wpm:RB_WPM,sec:0,v:2};})(); // v2: paces learned before the scroll-credit fix are dropped
const rbWpm=()=>Math.round(Math.min(PACE_MAX,Math.max(PACE_MIN,pace.wpm)));
const paceLearned=()=>pace.sec>=120;
let paceAct=Date.now(),paceHW=null,paceBuf={t:0,w:0},paceDw=0;
["scroll","pointermove","pointerdown","keydown","touchstart","wheel"].forEach(ev=>addEventListener(ev,()=>{paceAct=Date.now();},{passive:true}));
function rbPos(){if(!rbS)return 0;const hd=$(".cd-top"),line=(hd?hd.getBoundingClientRect().bottom:0)+innerHeight*.15;let pos=0;
  for(const p of rbS.parts){const r=p.el.getBoundingClientRect();if(!r.height||r.top>=line)continue;pos+=r.bottom<=line?p.w:p.w*(line-r.top)/r.height;}return pos;}
setInterval(()=>{
  if(rb.hidden||!rbS||document.visibilityState!=="visible"||Date.now()-paceAct>120000)return;
  const pos=rbPos();if(paceHW===null||paceHW.art!==rbS.art){paceHW={art:rbS.art,w:pos};paceDw=0;return;}
  const d=pos-paceHW.w;paceBuf.t++;paceDw++;
  if(d>0){paceHW.w=pos;
    if(d<=paceDw*PACE_MAX/60+30){paceBuf.w+=d;paceDw=0;} // read, then scrolled: the words belong to the seconds before
    else{paceBuf.t=Math.max(0,paceBuf.t-paceDw);paceDw=0;return;}} // a jump or a skim: drop it and the time before it
  if(paceDw>=180){paceBuf.t=Math.max(0,paceBuf.t-paceDw);paceDw=0;} // three minutes without new text: thinking, not reading
  if(paceBuf.t>=60&&paceBuf.w>=60&&paceDw===0){const rate=Math.min(PACE_MAX,Math.max(PACE_MIN,paceBuf.w/(paceBuf.t/60)));
    const k=pace.sec<300?.4:.2;pace={wpm:pace.wpm*(1-k)+rate*k,sec:pace.sec+paceBuf.t,v:2};store.set("pace",pace);paceBuf={t:0,w:0};rbTick();}
},1000);
function rbPopDraw(){const p=$(".rb-pop",rb),L=paceLearned();
  p.innerHTML=`<b>${L?"Your reading pace":"Learning your pace…"}</b><p>${L?`About <b>${rbWpm()}</b> words a minute, learned from ${Math.round(pace.sec/60)} min of your reading.`:`Using ${RB_WPM} words a minute until it has watched about 2 minutes of your reading${pace.sec?` (${Math.round(pace.sec/60*10)/10} min so far)`:""}.`} It keeps adjusting as you read. Skims, jumps, and time away don't count.</p>${pace.sec?`<button class="cd-btn sm ghost" type="button" data-pacereset>Reset to ${RB_WPM} words a minute</button>`:""}`;}
rb.addEventListener("click",e=>{
  if(e.target.closest("[data-pacereset]")){pace={wpm:RB_WPM,sec:0,v:2};store.set("pace",pace);paceBuf={t:0,w:0};rbPopDraw();rbTick();toast("Reading pace reset");return;}
  if(e.target.closest(".rb-t")){const p=$(".rb-pop",rb),open=p.hidden;p.hidden=!open;$(".rb-t",rb).setAttribute("aria-expanded",String(open));if(open)rbPopDraw();}});
document.addEventListener("pointerdown",e=>{const p=$(".rb-pop",rb);if(!p.hidden&&!rb.contains(e.target)){p.hidden=true;$(".rb-t",rb).setAttribute("aria-expanded","false");}});
document.addEventListener("keydown",e=>{const p=$(".rb-pop",rb);if(e.key==="Escape"&&!p.hidden){p.hidden=true;$(".rb-t",rb).setAttribute("aria-expanded","false");}});
function rbWords(el){let n=0;const vis=new Map(),seen=e=>{if(!vis.has(e))vis.set(e,e.getClientRects().length>0);return vis.get(e);};const w=document.createTreeWalker(el,NodeFilter.SHOW_TEXT,{acceptNode:t=>t.parentElement.closest(RB_SKIP)||!seen(t.parentElement)?NodeFilter.FILTER_REJECT:NodeFilter.FILTER_ACCEPT});let t;while((t=w.nextNode())){const x=t.data.match(/\S+/g);if(x)n+=x.length;}return n;}
function rbInit(m){const art=$("article.tb",m);if(!art){rbS=null;return;}
  const parts=[$("header.tb-ch",art),...$$(".tb-sec",art)].filter(Boolean).map(el=>({el,id:el.dataset.sec||null,w:rbWords(el)}));
  rbS={art,parts,tot:parts.reduce((a,p)=>a+p.w,0)};
  if(rbRO)rbRO.disconnect();if("ResizeObserver" in window){rbRO=new ResizeObserver(()=>{rbTick();clearTimeout(rbRc);rbRc=setTimeout(rbRecount,400);});rbRO.observe(art);}}
let rbRc=0;function rbRecount(){if(!rbS||!document.contains(rbS.art))return;let ch=false;for(const p of rbS.parts){const w=rbWords(p.el);if(w!==p.w){p.w=w;ch=true;}}if(ch){rbS.tot=rbS.parts.reduce((a,p)=>a+p.w,0);paceHW=null;rbTick();}}
function rbSync(){const on=tab==="review"&&!!rbS&&document.contains(rbS.art);rb.hidden=!on;if(!on)$(".rb-pop",rb).hidden=true;if(on)rbTick();}
function rbTick(){cancelAnimationFrame(rbRaf);rbRaf=requestAnimationFrame(rbCalc);}
function rbCalc(){if(!rbS||rb.hidden)return;const hd=$(".cd-top"),line=(hd?hd.getBoundingClientRect().bottom:0)+innerHeight*.15;
  let left=0;for(const p of rbS.parts){if(p.id&&read[p.id])continue;const r=p.el.getBoundingClientRect();if(!r.height||r.bottom<=line)continue;if(r.top>=line){left+=p.w;continue;}left+=p.w*(r.bottom-line)/r.height;}
  const W=rbWpm(),atEnd=scrollY+innerHeight>=document.documentElement.scrollHeight-4,done=left<25||atEnd,min=left/W;
  rb.firstChild.style.width=done?"100%":(rbS.tot?Math.max(0,Math.min(1,1-left/rbS.tot)):1)*100+"%";
  const t=$(".rb-t",rb);t.textContent=done?"Chapter done ✓":min<1?"Under 1 min left to read":`${Math.ceil(min)} min left to read`;
  t.title=`About ${Math.max(1,Math.round(rbS.tot/W))} min for the whole chapter, at ${paceLearned()?"your pace of ":""}${W} words a minute. Sections you've marked read don't count. Tap for details.`;
  t.classList.toggle("learned",paceLearned());if(!$(".rb-pop",rb).hidden)rbPopDraw();
  rb.classList.toggle("done",done);}
addEventListener("scroll",()=>{if(!rb.hidden)rbTick();},{passive:true});addEventListener("resize",()=>{if(!rb.hidden)rbTick();});
document.addEventListener("click",e=>{if(e.target.closest&&e.target.closest("[data-read]"))setTimeout(rbTick,30);});

// after the reviewer renders: highlights, comments, recall terms, deep link to a highlight
function afterReview(m,arg){
  cmEdit=null;cmNew=null;cmActive=arg&&arg.hl&&HL[arg.hl]&&HL[arg.hl].note?arg.hl:null;
  applyHL(m);const n=markRecall(m);
  const c=$("[data-rccount]",m);if(c)c.textContent=n?`${n} key terms`:"";
  $$("[data-pen]",m).forEach(b=>{b.setAttribute("aria-pressed",String(pen));b.classList.toggle("on",pen);});
  cmRender();hlToc();bmToc();rbInit(m);setTimeout(cmLayout,120);
  if(arg&&arg.hl){hlReveal(arg.hl);const mk=$(`mark.hl[data-hl="${arg.hl}"]`,m);if(mk)setTimeout(()=>{hlVis(mk).scrollIntoView({block:"center"});$$(`mark.hl[data-hl="${arg.hl}"]`,m).forEach(x=>x.classList.add("flash"));cmLayout();},60);}
}

// ---------- MY NOTES ----------
const backup=()=>JSON.stringify({app:"crim1-barry-finals",kind:"highlights-and-notes",v:1,saved:new Date().toISOString(),hl:HL},null,1);
V.notes=m=>{
  const sel=store.get("ntSel",{q:"",c:""});
  const order=id=>{const o=zOf(id);return o?TOPICS.indexOf(o.t)*1000+o.i:1e9;};
  function list(){
    const q=sel.q.toLowerCase().trim(),ws=q.split(/\s+/).filter(Boolean);
    const all=Object.values(HL),L=all.filter(h=>(!sel.c||(sel.c==="n"?!!h.note:h.c===sel.c))&&ws.every(w=>(h.text+" "+h.note+" "+secLabel(h.sec)).toLowerCase().includes(w))).sort((a,b)=>order(a.sec)-order(b.sec)||a.s-b.s);
    const groups=[];L.forEach(h=>{const o=zOf(h.sec),k=o?o.t.k:"_";let g=groups[groups.length-1];if(!g||g.k!==k){g={k,t:o?`Chapter ${o.t.num} · ${o.t.n}`:"Hidden chapters (turn penalties back on to open these)",items:[]};groups.push(g);}g.items.push(h);});
    return {all,L,html:groups.length?groups.map(g=>`<section class="nt-g"><h3 class="nt-gh">${esc(g.t)}<span class="cd-muted"> · ${g.items.length}</span></h3>${g.items.map(h=>`<article class="nt-item nt-${h.c}" data-id="${h.id}"><div class="nt-sec mono">${esc(secLabel(h.sec))}</div><blockquote class="nt-q"><mark class="hl hl-${h.c}">${esc(h.text)}</mark></blockquote>${h.note?`<div class="nt-note">✎ ${esc(h.note)}</div>`:""}
      <div class="nt-f"><span class="cd-muted">${new Date(h.t).toLocaleDateString("en-PH",{month:"short",day:"numeric"})}</span>${zOf(h.sec)?`<button class="cd-btn sm" data-nt="open:${h.id}">Open in reviewer</button>`:""}<button class="cd-btn sm ghost" data-nt="edit:${h.id}">${h.note?"Edit note":"Add note"}</button><button class="cd-btn sm ghost hl-del" data-nt="del:${h.id}">Delete</button></div></article>`).join("")}</section>`).join(""):`<div class="cd-card nt-empty">${all.length?"Nothing matches that search or color.":"<b>No highlights yet.</b> Open the Reviewer, select any text, then pick a color or ✎ Note. Your highlights and notes collect here, grouped by chapter."}</div>`};
  }
  function draw(){
    const r=list(),cnt=c=>r.all.filter(h=>c==="n"?h.note:h.c===c).length;
    m.innerHTML=`<div class="cd-card nt-head"><div class="cd-row" style="justify-content:space-between"><h2 style="margin:0">My notes <span class="cd-muted" style="font-size:1rem">${r.all.length}</span></h2><span class="cd-muted" style="font-size:.85rem">Saved only in this browser. Back up now and then.</span></div>
    <input class="cd-in" id="ntq" type="search" placeholder="Search your highlights and notes…" value="${esc(sel.q)}" style="margin-top:10px">
    <div class="nt-chips"><button class="cd-chip ${!sel.c?"on":""}" data-c="">All</button>${hlCols().map(([c,n])=>`<button class="cd-chip ${sel.c===c?"on":""}" data-c="${c}"><i class="hl-sw hl-${c}"></i>${n} <small>${cnt(c)}</small></button>`).join("")}<button class="cd-chip ${sel.c==="n"?"on":""}" data-c="n">✎ With notes <small>${cnt("n")}</small></button><button class="cd-chip nt-ren" data-ren aria-expanded="false">Name colours…</button></div>
    <div class="nt-names" hidden><p class="cd-muted">Suggested system: <b>Rule</b> (codal text or definition), <b>Elements</b> (requisites to match to the facts), <b>Cases</b> (case and its doctrine), <b>Traps</b> (exceptions and facts that flip the answer), <b>Effects</b> (penalty, civil liability, burden). Type over any name to change it; clear it to go back to the suggestion.</p>
     <div class="nt-names-g">${hlCols().map(([c,n,d])=>`<label><i class="hl-sw hl-${c}"></i><input class="cd-in" data-nm="${c}" maxlength="24" placeholder="${d}" value="${esc(n===d?"":n)}"></label>`).join("")}</div></div>
    <details class="nt-bk"><summary>Backup and restore</summary><p class="cd-muted">Highlights live in this browser's storage. Clearing site data, private windows and other devices won't have them. Copy or download a backup, then use Restore on the other device.</p>
     <div class="cd-row"><button class="cd-btn sm" data-bk="copy">Copy backup</button><button class="cd-btn sm" data-bk="dl">Download backup</button><button class="cd-btn sm" data-bk="restore">Restore…</button></div>
     <div class="nt-bkbox" hidden><textarea class="cd-in" rows="5" placeholder="Paste a backup here, or choose a backup file."></textarea><div class="cd-row" style="margin-top:6px"><input type="file" accept=".json,application/json,text/plain"><button class="cd-btn sm pri" data-bk="apply">Restore these</button></div></div>
     <div class="nt-msg cd-muted" aria-live="polite"></div></details></div>
    <div class="nt-list">${r.html}</div>`;
    const q=$("#ntq",m);q.oninput=()=>{sel.q=q.value;store.set("ntSel",sel);$(".nt-list",m).innerHTML=list().html;};
    $$("[data-nm]",m).forEach(i=>{i.oninput=()=>{const o=hlNames();o[i.dataset.nm]=i.value.trim();store.set("hlNames",o);drawPen();if(!leg.hidden)drawLeg();
      const ch=$(`.nt-chips [data-c="${i.dataset.nm}"]`,m);if(ch)ch.childNodes[1].textContent=(i.value.trim()||i.placeholder)+" ";};});
    const fi=$(".nt-bkbox input[type=file]",m);fi.onchange=()=>{const f=fi.files[0];if(!f)return;f.text().then(t=>{$(".nt-bkbox textarea",m).value=t;});};
  }
  const msg=t=>{const e=$(".nt-msg",m);if(e)e.innerHTML=t;};
  m.onclick=e=>{
    const c=e.target.closest("[data-c]");if(c){sel.c=c.dataset.c;store.set("ntSel",sel);draw();return;}
    const rn=e.target.closest("[data-ren]");if(rn){const box=$(".nt-names",m);box.hidden=!box.hidden;rn.setAttribute("aria-expanded",String(!box.hidden));if(!box.hidden)$("input",box).focus();return;}
    const a=e.target.closest("[data-nt]");if(a){const[k,id]=a.dataset.nt.split(":");const h=HL[id];if(!h)return;
      if(k==="open"){const o=zOf(h.sec);return o&&o.z?go("review",{ch:o.t.k,hl:id}):openSec(h.sec,id);}
      if(k==="del"){ask("Delete this highlight and its note?","Delete",()=>{Reflect.deleteProperty(HL,id);saveHL();draw();});return;}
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
      let n=0,u=0;Object.values(inc).forEach(h=>{if(!h||!h.id||!h.sec||typeof h.text!=="string")return;if(HL[h.id])u++;else n++;HL[h.id]={id:h.id,sec:h.sec,s:+h.s||0,e:+h.e||0,text:h.text,pre:h.pre||"",suf:h.suf||"",c:"ygbpo".includes(h.c)&&h.c.length===1?h.c:"y",note:h.note||"",t:+h.t||Date.now()};});
      saveHL();draw();msg(`Restored ${n} new highlight${n===1?"":"s"}${u?` and updated ${u}`:""}.`);}
  };
  draw();
};
