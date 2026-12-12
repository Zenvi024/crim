// ---------- FIND: Ctrl+F across the whole site ----------
// Every match is found in the page it lives on (reviewer chapters, codal, cases not in the reviewer, samplex problems).
// ↑/↓ steps through them in order, opening the right page and highlighting the match in place.
// ✕ or Esc returns to the page and scroll position you started from; "Stay here" keeps you where you are.
const FF={on:false,q:"",re:null,word:false,scope:"all",pages:null,M:[],cur:-1,origin:null,moved:false,live:{},nav:false,list:false,t:0};
const FF_SEP="\u241E";
const FF_BLOCK=/^(P|LI|TD|TH|DIV|SECTION|H[1-6]|SUMMARY|FIGCAPTION|DT|DD|BLOCKQUOTE|ARTICLE|HEADER|ASIDE|UL|OL|TABLE|TR|DETAILS|FIGURE|BUTTON|LABEL|NAV)$/;
const FF_SKIP='script,style,svg,textarea,input,select,button.cd-btn,.cd-ic,.cd-chip,[aria-hidden="true"],.tb-ch-tools,.tb-ch-num,.tb-sec-end,.tb-pager,.tb-sec-n,.cy-meta,.cy-sub,.cy-rate,.cy-num,.cy-al,.cy-ic,.tb-case-tag,.lbl,.src-tag,.tb-exam>.mono,.tb-drill-t .cd-muted,.wi-h,.wi-r,.wi-v,.wi-nx,.wi-end,.gt-h .mono,.gt .cd-row,.tb-codal-h .mono,.tb-goals>.mono,.md>.cd-row,.sx-a>.mono,.hk,.tb-mt-nl';
const FF_TYPES=["Reviewer","Cases","Codal","Samplex"];

function ffScan(root){
  const nodes=[];let txt="",prev=null;
  (function walk(el,blk){for(let c=el.firstChild;c;c=c.nextSibling){
    if(c.nodeType===3){const v=c.nodeValue;if(!v)continue;if(blk!==prev){txt+=FF_SEP;prev=blk;}nodes.push({n:c,o:txt.length,b:blk});txt+=v;}
    else if(c.nodeType===1){if(c.tagName==="BR"){prev=null;continue;}if(c.matches(FF_SKIP))continue;walk(c,FF_BLOCK.test(c.tagName)?c:blk);}
  }})(root,root);
  return {nodes,txt};
}
function ffAt(nodes,pos){let lo=0,hi=nodes.length-1,r=0;while(lo<=hi){const mid=(lo+hi)>>1;if(nodes[mid].o<=pos){r=mid;lo=mid+1;}else hi=mid-1;}return r;}
function ffPages(){
  if(FF.pages)return FF.pages;const P=[];
  TOPICS.forEach((T,ti)=>P.push({type:"Reviewer",g:`${T.num} · ${T.n}`,html:()=>chapterHTML(T,ti),root:()=>$(`main article.tb[data-ffch="${T.k}"]`),open:()=>go("review",{ch:T.k})}));
  CODAL.forEach(a=>P.push({type:"Codal",g:`Art. ${a.a}. ${a.t}`,html:()=>codalHTML(a.a),root:()=>$(`main.v-codal [data-ffart="${a.a}"]`),
    open:()=>{const s=store.get("codalSel",{deck:"codal",arts:[]});if(s.arts&&s.arts.length&&!s.arts.includes(a.a)){s.arts=[];store.set("codalSel",s);}go("codal");}}));
  CASES.filter(c=>!CASE_SEC[c.id]).forEach(c=>P.push({type:"Cases",g:c.n,html:()=>caseCard(c.id),root:()=>$(`.md[data-ffcase="${c.id}"]`),open:()=>{$$(".md-bg").forEach(x=>x.remove());openCase(c.id);}}));
  const bySet={};(window.ESSAYS||[]).forEach(e=>{const i=(bySet[e.set]=(bySet[e.set]||0)+1)-1;
    P.push({type:"Samplex",g:`${e.set} · Q${i+1} · ${e.src}`,html:()=>sxCard(e,i),root:()=>$(`main.v-samplex #sx-${e.id}`),open:()=>{const s=store.get("sxSel",{});s.view="essays";store.set("sxSel",s);go("samplex",e.id);}});});
  P.forEach(p=>{const t=document.createElement("template");t.innerHTML=p.html();const sc=ffScan(t.content);p.nodes=sc.nodes;p.txt=sc.txt;p.cnt=0;});
  return FF.pages=P;
}
function ffRegex(q,word){
  q=q.trim();if(q.length<2)return null;
  let s=q.replace(/[.*+?^${}()|[\]\\]/g,"\\$&").replace(/\s+/g,"\\s+").replace(/['’‘]/g,"['’‘]").replace(/["“”]/g,'["“”]').replace(/[-–—]/g,"[-–—]");
  if(word)s=`(?<![\\p{L}\\p{N}])${s}(?![\\p{L}\\p{N}])`;
  try{return new RegExp(s,"giu");}catch(e){return null;}
}
function ffHits(txt,re){const out=[];if(!re)return out;re.lastIndex=0;let m;while((m=re.exec(txt))){if(!m[0].length){re.lastIndex++;continue;}out.push([m.index,m.index+m[0].length]);if(out.length>2000)break;}return out;}
function ffRun(){
  const P=ffPages();FF.M=[];FF.by={};FF_TYPES.forEach(t=>FF.by[t]=0);
  P.forEach((p,pi)=>{p.hits=ffHits(p.txt,FF.re);p.cnt=p.hits.length;
    p.hits.forEach((h,li)=>{const m={p:pi,li,s:h[0],e:h[1]};m.t=p.type==="Reviewer"&&ffMeta(m).cs?"Cases":p.type;FF.by[m.t]++;if(FF.scope==="all"||FF.scope===m.t)FF.M.push(m);});});
}
// where a match sits: section heading and the kind of box it is in
const ffT=el=>el?el.textContent.replace(/\s+/g," ").trim():"";
const ffCut=(s,n)=>s.length>n?s.slice(0,n-1).trimEnd()+"…":s;
const FF_KIND=[[".tb-case",e=>"Case · "+ffT(e.querySelector(".tb-case-n"))],[".tb-mt",e=>"Table · "+ffT(e.querySelector(".tb-mt-t"))],[".tblw","Table"],[".cy","Check yourself"],
  [".c-key",e=>"Key · "+ffT(e.querySelector(".tb-call-t")).replace(/^★\s*/,"")],[".c-trap",e=>"Trap · "+ffT(e.querySelector(".tb-call-t")).replace(/^⚠\s*/,"")],[".c-dist",e=>"Distinction · "+ffT(e.querySelector(".tb-call-t")).replace(/^⇄\s*/,"")],
  [".c-ex","Example"],[".c-cov","Coverage"],[".tb-req",e=>"Requisites · "+ffT(e.querySelector(".tb-req-t"))],[".tb-codal",e=>ffT(e.querySelector(".tb-codal-t"))],[".tb-exam","On the exam, write"],[".tb-drill","Change one fact"],
  [".vz-wrap","Diagram"],[".wi","Which is it?"],[".gt","Decision gate"],[".mx-grid","Latin maxim"],[".tb-goals","Chapter goals"],[".tb-lead","Chapter overview"],[".tb-sec-h","Section heading"],[".sx-q","The problem"],[".sx-iss","Issues"],[".sx-a","Model answer"]];
const ffCtxCache=new WeakMap();
function ffCtx(b,p){
  if(ffCtxCache.has(b))return ffCtxCache.get(b);
  let sec="",kind="";
  if(p.type==="Reviewer"){const s=b.closest&&b.closest(".tb-sec");if(s){const h=s.querySelector(".tb-sec-h");sec=s.id==="review"?"Chapter review":`${ffT(h&&h.querySelector(".tb-sec-n"))} ${ffT(h).replace(ffT(h&&h.querySelector(".tb-sec-n")),"")}`.trim();}else sec="Chapter opening";}
  for(const [sel,f] of FF_KIND){const e=b.closest&&b.closest(sel);if(e){kind=typeof f==="function"?f(e):f;break;}}
  const r={sec,kind:ffCut(kind,60),cs:!!(b.closest&&b.closest(".tb-case"))};ffCtxCache.set(b,r);return r;
}
function ffMeta(m){const p=FF.pages[m.p],nd=p.nodes[ffAt(p.nodes,m.s)],c=ffCtx(nd.b,p);return c.kind&&p.g.startsWith(c.kind.replace(/…$/,""))?{...c,kind:""}:c;}
function ffSnip(m){
  const t=FF.pages[m.p].txt,L=t.lastIndexOf(FF_SEP,m.s)+1,R0=t.indexOf(FF_SEP,m.e),R=R0<0?t.length:R0;
  let a=Math.max(L,m.s-90),b=Math.min(R,m.e+110);
  if(a>L){const sp=t.indexOf(" ",a);if(sp>0&&sp<m.s)a=sp+1;}if(b<R){const sp=t.lastIndexOf(" ",b);if(sp>m.e)b=sp;}
  const cl=x=>esc(x.replace(/\s+/g," ").replace(/([?!:;])(?=[A-Z])/g,"$1 "));
  return `${a>L?"…":""}${cl(t.slice(a,m.s)).replace(/^ /,"")}<mark>${cl(t.slice(m.s,m.e))}</mark>${cl(t.slice(m.e,b))}${b<R?"…":""}`;
}

// ---------- painting matches on the visible page ----------
function ffUnpaint(){$$("mark.ffm").forEach(mk=>{const par=mk.parentNode;if(!par)return;while(mk.firstChild)par.insertBefore(mk.firstChild,mk);par.removeChild(mk);par.normalize();});FF.live={};}
function ffPaintAll(){
  ffUnpaint();if(!FF.re||!FF.pages)return;let changed=false;
  FF.pages.forEach((p,pi)=>{const root=p.root();if(!root)return;
    const sc=ffScan(root),hits=ffHits(sc.txt,FF.re);
    if(hits.length!==p.cnt){p.nodes=sc.nodes;p.txt=sc.txt;changed=true;}   // what is on screen wins
    const marks=hits.map(()=>[]);
    for(let h=hits.length-1;h>=0;h--){const [s,e]=hits[h];
      for(let k=ffAt(sc.nodes,e-1);k>=0;k--){const nd=sc.nodes[k],len=nd.n.nodeValue.length,a=Math.max(s,nd.o)-nd.o,b=Math.min(e,nd.o+len)-nd.o;
        if(b>a){const r=document.createRange();r.setStart(nd.n,a);r.setEnd(nd.n,b);const mk=document.createElement("mark");mk.className="ffm";mk.dataset.ffp=pi;mk.dataset.ffi=h;try{r.surroundContents(mk);marks[h].unshift(mk);}catch(err){}}
        if(nd.o<=s)break;}}
    FF.live[pi]=marks;});
  if(changed){const keep=FF.cur>=0?FF.M[FF.cur]:null;ffRun();if(keep){const i=FF.M.findIndex(m=>m.p===keep.p&&m.li===keep.li);FF.cur=i>=0?i:FF.M.findIndex(m=>m.p===keep.p);}}
}
function ffReveal(mk){
  for(let el=mk.parentElement;el;el=el.parentElement){if(el.tagName==="DETAILS"&&!el.open)el.open=true;if(el.hidden)el.hidden=false;if(el.classList&&el.classList.contains("rc"))el.classList.add("show");if(el.classList&&el.classList.contains("wi-s")&&!el.classList.contains("on"))wiShow(el);}
}
function ffShowCur(scroll){
  $$("mark.ffm.cur").forEach(x=>x.classList.remove("cur"));
  const m=FF.M[FF.cur];if(!m)return;const mks=FF.live[m.p]&&FF.live[m.p][m.li];if(!mks||!mks.length)return;
  mks.forEach(x=>x.classList.add("cur"));ffReveal(mks[0]);
  if(scroll){const r=mks[0].getBoundingClientRect(),top=$(".cd-top").getBoundingClientRect().bottom,bot=innerHeight-($("#ff").offsetHeight+24);
    if(scroll==="force"||r.top<top+8||r.bottom>bot)mks[0].scrollIntoView({block:"center",behavior:scroll==="smooth"?"smooth":"auto"});}
}
function ffGo(g,smooth){
  if(!FF.M.length)return;FF.cur=((g%FF.M.length)+FF.M.length)%FF.M.length;
  const m=FF.M[FF.cur],p=FF.pages[m.p];
  if(!p.root()){FF.moved=true;FF.nav=true;ffUnpaint();p.open();
    setTimeout(()=>{FF.nav=false;const want=FF.M[FF.cur];ffPaintAll();if(want&&FF.cur<0)FF.cur=0;ffShowCur("force");ffBar();},70);}
  else{if(!FF.live[m.p])ffPaintAll();ffShowCur(smooth?"smooth":"force");}
  ffBar();
}
function ffStep(d){
  if(!FF.M.length)return;
  if(FF.cur>=0){ffGo(FF.cur+d,true);return;}
  let g=ffFirstVisible(d);
  if(g<0){const here=FF.pages.findIndex(p=>p.root());
    if(d>0){g=here<0?0:FF.M.findIndex(m=>m.p>here);if(g<0)g=0;}
    else{g=FF.M.length-1;if(here>=0){const k=FF.M.findIndex(m=>m.p>=here);g=(k<0?FF.M.length:k)-1;if(g<0)g=FF.M.length-1;}}}
  ffGo(g,true);
}
// first match at or below the header (d>0), or the last one above the finder bar (d<0), on the page you are looking at
function ffFirstVisible(d){const top=$(".cd-top").getBoundingClientRect().bottom,bot=innerHeight-ffBox.offsetHeight-16;let best=-1;
  for(let g=0;g<FF.M.length;g++){const m=FF.M[g],mk=FF.live[m.p]&&FF.live[m.p][m.li];if(!mk||!mk[0])continue;const y=mk[0].getBoundingClientRect().top;
    if(d>0){if(y>=top){best=g;break;}}else if(y<bot)best=g;}
  return best;}

// ---------- UI ----------
const ffSvg={s:'<svg viewBox="0 0 20 20" aria-hidden="true"><circle cx="8.5" cy="8.5" r="5.5"/><path d="M12.6 12.6 17 17"/></svg>',
  up:'<svg viewBox="0 0 20 20" aria-hidden="true"><path d="M5 12.5 10 7.5l5 5"/></svg>',dn:'<svg viewBox="0 0 20 20" aria-hidden="true"><path d="M5 7.5 10 12.5l5-5"/></svg>',
  ls:'<svg viewBox="0 0 20 20" aria-hidden="true"><path d="M7 5.5h9M7 10h9M7 14.5h9"/><circle cx="3.6" cy="5.5" r=".9"/><circle cx="3.6" cy="10" r=".9"/><circle cx="3.6" cy="14.5" r=".9"/></svg>',
  x:'<svg viewBox="0 0 20 20" aria-hidden="true"><path d="M5.5 5.5l9 9M14.5 5.5l-9 9"/></svg>'};
const ffBox=document.createElement("div");ffBox.id="ff";ffBox.className="ff";ffBox.hidden=true;ffBox.setAttribute("role","search");
ffBox.innerHTML=`<div class="ffl" hidden><div class="ffl-h"><div class="ffl-sc"></div><label class="ffl-w"><input type="checkbox" data-ffw> Whole words only</label></div><div class="ffl-b"></div></div>
 <div class="ff-card"><div class="ff-main"><span class="ff-ic">${ffSvg.s}</span><input id="ffq" type="search" placeholder="Find a word or phrase across the site" autocomplete="off" autocapitalize="off" spellcheck="false" aria-label="Find on the site" enterkeyhint="search">
  <span class="ff-n" aria-live="polite"></span>
  <span class="ff-btns"><button class="ff-b" data-ff="prev" title="Previous match (Shift+Enter)" aria-label="Previous match">${ffSvg.up}</button><button class="ff-b" data-ff="next" title="Next match (Enter)" aria-label="Next match">${ffSvg.dn}</button>
  <button class="ff-b ff-lb" data-ff="list" aria-expanded="false" title="See every match in context">${ffSvg.ls}<span>All</span></button>
  <button class="ff-b ff-stay" data-ff="stay" title="Close the finder and stay on this page">Stay here</button>
  <button class="ff-b" data-ff="close" title="Close and go back to where you were (Esc)" aria-label="Close and go back">${ffSvg.x}</button></span></div>
  <div class="ff-where"></div></div>`;
document.body.appendChild(ffBox);
const ffQ=$("#ffq"),ffL=$(".ffl",ffBox);
function ffBar(){
  const n=$(".ff-n",ffBox),w=$(".ff-where",ffBox),tot=FF.M.length;
  ffBox.classList.toggle("none",!!FF.re&&!tot);
  n.textContent=!FF.re?"":!tot?"No matches":FF.cur<0?`${tot>2000?"2000+":tot} match${tot===1?"":"es"}`:`${FF.cur+1} of ${tot}`;
  $$("[data-ff=prev],[data-ff=next]",ffBox).forEach(b=>b.disabled=!tot);
  if(FF.cur>=0&&FF.M[FF.cur]){const m=FF.M[FF.cur],p=FF.pages[m.p],c=ffMeta(m);
    w.innerHTML=`<span class="ff-t ff-t-${m.t}">${m.t==="Cases"?"Case":m.t}</span><span class="ff-crumb">${esc(p.g)}${c.sec?` <i>›</i> ${esc(c.sec)}`:""}</span>${c.kind?`<span class="ff-k">${esc(c.kind)}</span>`:""}`;w.hidden=false;}
  else if(FF.re&&tot){w.innerHTML=`<span class="ff-hint">${FF.scope==="all"?"Across the reviewer, cases, codal and samplex":"In "+FF.scope} · press Enter or ↓ to go to the next one</span>`;w.hidden=false;}
  else if(FF.re){w.innerHTML=`<span class="ff-hint">${FF.word?"Try turning off “Whole words only”, or a shorter term.":"Try a shorter term, or another spelling."}</span>`;w.hidden=false;}
  else{w.innerHTML=`<span class="ff-hint">Type at least two letters. Enter goes to the next match, Shift+Enter the one before.</span>`;w.hidden=false;}
  if(FF.list)ffList();
}
function ffList(){
  const sc=$(".ffl-sc",ffL),b=$(".ffl-b",ffL),tot=FF_TYPES.reduce((a,t)=>a+(FF.by?FF.by[t]:0),0);
  sc.innerHTML=[["all","Everywhere",tot]].concat(FF_TYPES.map(t=>[t,t,FF.by?FF.by[t]:0])).map(([k,l,c])=>`<button class="ffl-c ${FF.scope===k?"on":""}" data-ffs="${k}" ${c||k==="all"?"":"disabled"}>${l}<small>${c}</small></button>`).join("");
  if(!FF.re){b.innerHTML=`<p class="ffl-e">Type a word to see every place it appears, with the sentence around it.</p>`;return;}
  if(!FF.M.length){b.innerHTML=`<p class="ffl-e">Nothing here for “${esc(FF.q)}”.</p>`;return;}
  const MAX=400;let h="",last=-1;
  FF.M.slice(0,MAX).forEach((m,g)=>{const p=FF.pages[m.p];
    if(m.p!==last){if(last>=0)h+="</div>";last=m.p;const n=FF.M.filter(x=>x.p===m.p).length;h+=`<div class="ffl-g"><div class="ffl-gh"><span class="ff-t ff-t-${p.type}">${p.type==="Reviewer"?"Ch. "+esc(p.g.split(" · ")[0]):p.type}</span><b>${esc(p.type==="Reviewer"?p.g.split(" · ").slice(1).join(" · "):p.g)}</b><small>${n}</small></div>`;}
    const c=ffMeta(m);
    h+=`<button class="ffl-r ${g===FF.cur?"on":""}" data-ffg="${g}">${c.sec||c.kind?`<span class="ffl-wh">${esc([c.sec,c.kind].filter(Boolean).join(" · "))}</span>`:""}<span class="ffl-s">${ffSnip(m)}</span></button>`;});
  h+="</div>"+(FF.M.length>MAX?`<p class="ffl-e">Showing the first ${MAX} of ${FF.M.length}. Add a word to narrow it, or use ↑ ↓ to step through the rest.</p>`:"");
  b.innerHTML=h;
  const on=$(".ffl-r.on",b);if(on){const bt=b.getBoundingClientRect(),r=on.getBoundingClientRect();if(r.top<bt.top||r.bottom>bt.bottom)on.scrollIntoView({block:"nearest"});}
}
function ffSetList(v){FF.list=v;ffL.hidden=!v;$("[data-ff=list]",ffBox).setAttribute("aria-expanded",String(v));ffBox.classList.toggle("ff-listing",v);if(v)ffList();}
function ffSearch(){
  FF.q=ffQ.value;FF.re=ffRegex(FF.q,FF.word);FF.cur=-1;
  if(!FF.re){FF.M=[];FF.by=null;ffUnpaint();ffBar();return;}
  ffRun();ffPaintAll();
  const g=ffFirstVisible(1);if(g>=0){FF.cur=g;ffShowCur("auto");}
  ffBar();
}
function ffOpen(q){
  if(typeof D!=="undefined"&&D)return;
  if(!FF.on){const md=$(".md[data-ffcase]");FF.origin={tab,y:scrollY,st:{rvTopic:store.get("rvTopic",null),codalSel:store.get("codalSel",null),sxSel:store.get("sxSel",null)},md:md&&md.dataset.ffcase};
    FF.on=true;FF.moved=false;ffBox.hidden=false;document.body.classList.add("ff-open");ffPages();}
  if(q!=null&&q!==ffQ.value){ffQ.value=q;ffSearch();}else if(FF.q)ffSearch();else ffBar();
  ffQ.focus();ffQ.select();
}
function ffClose(back){
  if(!FF.on)return;FF.on=false;clearTimeout(FF.t);ffUnpaint();ffSetList(false);ffBox.hidden=true;document.body.classList.remove("ff-open");FF.cur=-1;
  const o=FF.origin;FF.origin=null;
  if(back&&o){
    if(FF.moved){Object.entries(o.st).forEach(([k,v])=>{if(v!=null)store.set(k,v);});$$(".md-bg").forEach(x=>x.remove());go(o.tab);if(o.md)openCase(o.md);}
    requestAnimationFrame(()=>setTimeout(()=>window.scrollTo(0,o.y),FF.moved?90:0));
  }
  FF.moved=false;
}
function ffAfterGo(){if(FF.on&&!FF.nav){FF.cur=-1;setTimeout(()=>{if(!FF.on||FF.nav)return;ffPaintAll();ffBar();},70);}}

ffQ.addEventListener("input",()=>{clearTimeout(FF.t);FF.t=setTimeout(ffSearch,140);});
ffQ.addEventListener("keydown",e=>{
  if(e.key==="Enter"){e.preventDefault();clearTimeout(FF.t);if(ffQ.value!==FF.q)ffSearch();ffStep(e.shiftKey?-1:1);}
  else if(e.key==="Escape"){e.preventDefault();e.stopPropagation();if(FF.list)ffSetList(false);else ffClose(true);}
});
ffBox.addEventListener("click",e=>{
  const b=e.target.closest("[data-ff]");
  if(b){const a=b.dataset.ff;if(a==="next")ffStep(1);else if(a==="prev")ffStep(-1);else if(a==="list")ffSetList(!FF.list);else if(a==="stay")ffClose(false);else if(a==="close")ffClose(true);return;}
  const s=e.target.closest("[data-ffs]");if(s){FF.scope=s.dataset.ffs;const keep=FF.cur>=0?FF.M[FF.cur]:null;ffRun();FF.cur=keep?FF.M.findIndex(m=>m.p===keep.p&&m.li===keep.li):-1;ffShowCur(false);ffBar();return;}
  const r=e.target.closest("[data-ffg]");if(r){ffGo(+r.dataset.ffg,false);if(innerWidth<700)ffSetList(false);}
});
ffBox.addEventListener("change",e=>{if(e.target.matches("[data-ffw]")){FF.word=e.target.checked;ffSearch();}});
// Ctrl/Cmd+F opens the finder (press it again inside the finder for the browser's own find); Ctrl/Cmd+G steps
document.addEventListener("keydown",e=>{
  const mod=e.metaKey||e.ctrlKey;
  if(mod&&!e.altKey&&(e.key==="f"||e.key==="F")){if(typeof D!=="undefined"&&D)return;if(document.activeElement===ffQ)return;e.preventDefault();const s=getSelection(),t=s&&!s.isCollapsed?String(s).trim():"";ffOpen(t&&t.length<60?t:null);return;}
  if(FF.on&&mod&&(e.key==="g"||e.key==="G")){e.preventDefault();ffStep(e.shiftKey?-1:1);return;}
  if(FF.on&&e.key==="Escape"&&e.target!==ffQ&&!$(".md-bg")&&!(e.target.closest&&e.target.closest(".hl-pop,#cpop,.rs-pop"))){e.preventDefault();if(FF.list)ffSetList(false);else ffClose(true);}
},true);
