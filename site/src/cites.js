// ========== ARTICLE POP-UPS ==========
// (spliced into app.js at the CITES marker; shares its scope: $, $$, esc, CODAL, TOPICS, ART_TOPIC, openSec, go, recall …)
// Every "Art. 62(5)", "Arts. 32, 33 and 2176 of the Civil Code", "article 11" in the text becomes a .cref.
// Hover (mouse) previews it; click or Enter pins it; Esc or a click outside closes it.

// ---------- the article library: the reviewer's CODAL plus POPCODAL ----------
const PC={};
CODAL.forEach(a=>{PC["RPC "+a.a]={l:"Art. "+a.a,t:a.t,p:a.p.map(x=>x.replace(/\[\[(.+?)\]\]/g,"$1")),n:a.n,src:"rev"};});
Object.entries(window.POPCODAL||{}).forEach(([k,v])=>{if(!PC[k])PC[k]=v;});
const artNum=a=>{const m=/^(\d+)(?:-([A-Z]))?$/.exec(a);return m?+m[1]+(m[2]?(m[2].charCodeAt(0)-64)/10:0):0;};
const PC_ORDER={RPC:[],CC:[]};
Object.keys(PC).forEach(k=>{const[c,a]=k.split(" ");PC_ORDER[c].push(a);});
Object.values(PC_ORDER).forEach(L=>L.sort((x,y)=>artNum(x)-artNum(y)));
const ART_SEC={};
TOPICS.forEach(t=>t.sec.forEach(s=>s.b.forEach(b=>{if(b&&b.k==="codal"&&!ART_SEC[b.a])ART_SEC[b.a]=s.id;})));
const pcKey=(code,a)=>code+" "+a;
const rich=x=>esc(x).replace(/&lt;(\/?)(b|i|em|strong)&gt;/g,"<$1$2>");
const plain=x=>String(x).replace(/<[^>]+>/g,"");
// chapter → its one article (for bare "par. 3" in the Art. 14 chapter, etc.)
const TOPIC_ART={a4b:"4"};
{const cnt={};Object.values(ART_TOPIC).forEach(t=>cnt[t]=(cnt[t]||0)+1);Object.entries(ART_TOPIC).forEach(([a,t])=>{if(cnt[t]===1)TOPIC_ART[t]=a;});}
const pcNeighbor=(key,d)=>{const[c,a]=key.split(" "),L=PC_ORDER[c],i=L.indexOf(a);return i<0?null:L[i+d]?pcKey(c,L[i+d]):null;};
const SRC_TXT={
  rev:"Text: Act No. 3815, as amended, as quoted in this reviewer.",
  rpc:"Text: Act No. 3815 (1930) as enacted, from the Supreme Court E-Library. Check the note for later amendments.",
  "RA 8353":"Text: RA 8353 (Anti-Rape Law of 1997), which added this article.",
  cc:"Text: RA 386 (Civil Code, 1949) as enacted, from the Supreme Court E-Library."};
const srcOf=(key,e)=>e.src==="rev"?SRC_TXT.rev:e.src&&SRC_TXT[e.src]?SRC_TXT[e.src]:e.src?`Text: ${e.src}.`:key.startsWith("CC")?SRC_TXT.cc:SRC_TXT.rpc;

// ---------- finding citations in text ----------
const IT=String.raw`\d{1,4}(?![A-Za-z\d])(?:-[A-D]\b)?(?:\s?\(\d{1,2}\))?(?:\s*[–-]\s*\(\d{1,2}\))?`;
const SEP=String.raw`(?:\s*,\s*(?:and\s+|or\s+)?|\s+(?:and|or)\s+|\s*[–—-]\s*|\s+to\s+)`;
const CITE_RE=new RegExp(String.raw`(Civil Code,?\s+)?\b(?:Arts?\.|Articles?|articles?)\s*(${IT}(?:${SEP}(?:${IT}|\(\d{1,2}\)))*)(\s*¶\s*\d{1,2}|,\s*par(?:agraph|\.)\s*\d{1,2}|,\s*\d(?:st|nd|rd|th)\s+par(?:agraph|\.)?)?(\s*,?\s*of the (?:New )?Civil Code|,\s*Civil Code\b|\s+(?:of the|of this) Code)?`,"g");
// Turn the matched list into refs: [{a:"62", sub:"5"}, …]; ranges of up to 6 articles expand, longer ones keep the first (‹ › walks the rest).
function parseCite(list,par){
  const refs=[];let prev=null,m;
  const tok=new RegExp(String.raw`(${SEP})?(?:(\d{1,4}(?![A-Za-z\d])(?:-[A-D]\b)?)(?:\s?\((\d{1,2})\))?(?:\s*[–-]\s*\((\d{1,2})\))?|\((\d{1,2})\))`,"g");
  while((m=tok.exec(list))){
    const sep=(m[1]||"").trim();
    if(m[5]){if(prev)refs.push({a:prev.a,sub:m[5]});continue;}
    const a=m[2];let sub=m[3]||"";if(m[4]&&sub)sub=sub+"-"+m[4];
    if(prev&&/^([–—-]|to)$/.test(sep)&&/^\d+$/.test(a)&&/^\d+$/.test(prev.a)&&+a>+prev.a){
      const from=+prev.a,to=+a;if(to-from<=5)for(let n=from+1;n<=to;n++)refs.push({a:String(n),sub:n===to?sub:""});else refs[refs.length-1].range=[from,to];
      prev={a};continue;}
    refs.push({a,sub});prev={a};
  }
  if(par&&refs.length){const n=/\d+/.exec(par)[0],r=refs[refs.length-1];r.sub=/\d(st|nd|rd|th)/.test(par)?(r.sub||"")+"~"+n:n;}
  return refs;
}
function citeKeys(m,ctx){
  const pre=m[1],list=m[2],par=m[3],suf=m[4]||"";
  const cc=!!pre||/Civil Code/.test(suf);
  const rpc=/this Code/.test(suf)&&!cc;
  const near=ctx&&/Civil Code/.test(ctx);
  return parseCite(list,par).map(r=>{
    const n=parseInt(r.a,10);
    let code=cc?"CC":rpc?"RPC":n>367?"CC":(near&&n>=29&&n<=35)?"CC":"RPC";
    if(ctx==="CC")code="CC";
    return pcKey(code,r.a)+(r.sub?"#"+r.sub:"")+(r.range?"@"+r.range.join("-"):"");
  });
}
const CITE_SKIP="h1,h2,h3:not(.tb-sec-h),h4,h5,button,a,input,textarea,select,svg,script,style,code,summary,label,header,.cref,#cpop,.hl-ui,.tb-codal-h,.tb-toc,.dr-shell,.wi,.qz-meta,.qz-setup,.rq-k,.rq-top,.crl-b,.cs-bh,.cs-gh,.cs-mx,.crl-hero,.rq-yours,.rq-home,.cd-chip,.cd-top,.sr-hit,[data-case],[data-open],[data-goto]";
function linkCites(root){
  if(!root||root.nodeType!==1||!root.isConnected||root.closest(CITE_SKIP))return;
  const w=document.createTreeWalker(root,NodeFilter.SHOW_TEXT,{acceptNode:t=>/\b(?:[Aa]rt(?:s?\.|icles?)|pars?\.|paragraphs?)|¶/.test(t.data)&&!(t.parentElement&&t.parentElement.closest(CITE_SKIP))?NodeFilter.FILTER_ACCEPT:NodeFilter.FILTER_REJECT});
  const ts=[];let t;while((t=w.nextNode()))ts.push(t);
  ts.forEach(node=>{
    const s=node.data,ctx=(node.parentElement.closest("p,li,td,div")||node.parentElement).textContent;
    const hits=[];CITE_RE.lastIndex=0;let m;
    const arts=[];
    while((m=CITE_RE.exec(s))){const keys=citeKeys(m,ctx);arts.push([m.index,m.index+m[0].length,keys[0].split(/[#@]/)[0]]);if(keys.some(k=>PC[k.split(/[#@]/)[0]]))hits.push([m.index,m.index+m[0].replace(/\s+$/,"").length,keys]);}
    // bare paragraph cites ("par. 16", "pars. 1–6, 8–9", "paragraphs 1 to 9") → the article in play
    BARE_RE.lastIndex=0;
    while((m=BARE_RE.exec(s))){
      const a0=m.index,b0=a0+m[0].length;if(arts.some(([x,y])=>a0<y&&b0>x))continue;
      const before=arts.filter(([x,y])=>y<=a0&&!/[.;]\s/.test(s.slice(y,a0))).pop();
      let base=before?before[2]:ctxArt(node);
      const of=/^\s*of\s+(?:the\s+(next\s+)?preceding\s+article|article\s+(\d{1,3}))/i.exec(textAfter(node,b0));
      if(of)base=of[2]?"RPC "+of[2]:base&&pcNeighbor(base,-1);
      else if(/^\s*of\b/.test(textAfter(node,b0)))continue;
      if(!base||!PC[base])continue;
      const spec=parSpec(m[1]+(m[2]||""));if(!spec)continue;
      hits.push([a0,b0,[base+"#"+spec],base.replace(/^RPC /,"Art. ").replace(/^CC /,"Civil Code, Art. ")+", "+m[0]]);
    }
    hits.sort((x,y)=>x[0]-y[0]);
    for(let i=hits.length-1;i>=0;i--){
      const[a,b,keys,title]=hits[i];let n=node;
      if(b<n.data.length)n.splitText(b);
      const mid=a>0?n.splitText(a):n;
      const sp=document.createElement("span");sp.className="cref";sp.tabIndex=0;sp.setAttribute("role","button");sp.setAttribute("aria-haspopup","dialog");sp.setAttribute("aria-expanded","false");sp.dataset.k=keys.join(",");if(title)sp.dataset.t=title;
      mid.parentNode.insertBefore(sp,mid);sp.appendChild(mid);
    }
  });
}
const BARE_RE=/(?:\b(?:pars?\.|paragraphs?)|¶)\s*(\d{1,2})((?:\s*(?:[–-]|to|,\s*(?:and\s+)?|and|or)\s*\d{1,2}\b)*)/g;
// the text right after a match, across the inline elements that follow (e.g. a recall term ending in "paragraph 1")
function textAfter(node,i){
  let t=node.data.slice(i);const blk=node.parentElement.closest("p,li,td,div")||node.parentElement;
  const w=document.createTreeWalker(blk,NodeFilter.SHOW_TEXT);w.currentNode=node;let n;
  while(t.length<60&&(n=w.nextNode()))t+=n.data;
  return t;
}
// "1–6, 8–9" → "1-6.8-9"
function parSpec(t){const segs=[];t.replace(/(\d{1,2})(?:\s*(?:[–-]|to)\s*(\d{1,2}))?/g,(all,a,b)=>{segs.push(b&&+b>+a?a+"-"+b:a);});return segs.join(".");}
function ctxArt(node){
  const el=node.parentElement,cod=el.closest(".tb-codal");
  if(cod){const t=$(".tb-codal-t",cod),m=t&&/Art\.\s*(\d+)/.exec(t.textContent);return m?"RPC "+m[1]:"";}
  // a labelled box ("Exempting (Art. 12)", a card titled "Art. 13(1)") speaks for its own contents
  for(let up=el;up&&!up.matches(".tb-sec,main,body");up=up.parentElement){
    const head=up.firstElementChild;
    if(head&&head!==el&&!head.contains(node)&&/(-bt|-h|-t|^b$|^h4$)/i.test(head.className||head.tagName)){
      const m=/\bArts?\.\s*(\d{1,3})\b/.exec(head.textContent);if(m)return"RPC "+m[1];}
  }
  const sec=el.closest(".tb-sec[data-sec]"),o=sec&&SEC_OF[sec.dataset.sec];
  if(o&&TOPIC_ART[o.t.k])return"RPC "+TOPIC_ART[o.t.k];
  // otherwise: the last article cited before it in the same card, answer or section
  const box=el.closest(".sx-a,.sx-q,.tb-case,.tb-sec,.md,.cd-card,li,td")||el.parentElement;
  const prev=[...box.querySelectorAll(".cref:not(.xref)")].filter(r=>r.compareDocumentPosition(node)&Node.DOCUMENT_POSITION_FOLLOWING).pop();
  if(prev){const k=prev.dataset.k.split(",")[0].split(/[#@]/)[0];return k;}
  const box2=el.closest(".sx-card,[data-sx],.cd-card");
  if(box2&&box2!==box){const p2=[...box2.querySelectorAll(".cref:not(.xref)")].filter(r=>r.compareDocumentPosition(node)&Node.DOCUMENT_POSITION_FOLLOWING).pop();if(p2)return p2.dataset.k.split(",")[0].split(/[#@]/)[0];}
  return"";
}
// which paragraphs a spec points at: "16", "1-6.8-9", "~3" (3rd paragraph), "1~2" (2nd paragraph of item 1)
function parIdx(P,spec){
  const out=new Set();if(!spec)return out;
  const num=P.map(x=>{const m=/^\(?(\d{1,2})[.)]\s/.exec(plain(x).trim());return m?+m[1]:null;}),numbered=num.some(n=>n!==null);
  spec.split(".").forEach(seg=>{
    if(seg.includes("~")){const[it,o]=seg.split("~");let i=it?num.indexOf(+it):0;if(i<0)return;const j=i+(+o)-1;if(P[j])out.add(j);return;}
    const[a,b]=seg.split("-").map(Number),hi=b||a;
    let hit=false;num.forEach((n,i)=>{if(n!==null&&n>=a&&n<=hi){out.add(i);hit=true;}});
    if(!hit&&!numbered)for(let k=a;k<=hi;k++)if(P[k-1])out.add(k-1);
  });
  return out;
}
const subLabel=spec=>{const segs=spec.split(".");if(segs.length===1&&segs[0].includes("~")){const[it,o]=segs[0].split("~");const ord=o+(o==="1"?"st":o==="2"?"nd":o==="3"?"rd":"th");return(it?it+", ":"")+ord+" par.";}
  return(segs.length>1||segs[0].includes("-")?"pars. ":"par. ")+segs.map(x=>x.replace("-","–")).join(", ");};
// lowercase "article 62" / "articles 50 to 57" inside pop-up text become nested links
function xrefHTML(html,code,base){
  html=html.replace(/\b(subdivision|paragraph)\s+(\d{1,2})\s+of\s+(article\s+(\d{1,3}))/g,(all,w,n,ap,a)=>{const k=pcKey(code,a);return PC[k]?`<span class="cref xref" tabindex="0" role="button" data-k="${k}#${n}">${all}</span>`:all;});
  return html.replace(/(?<!data-k="[^"]*|>[^<]*of )\b(articles?|Articles?)\s+(\d{1,4}(?:-[A-D])?)((?:\s*(?:,|and|to|or)\s*\d{1,4})*)/g,(all,w,a,rest)=>{
    const k=pcKey(code,a);if(!PC[k])return all;
    return `<span class="cref xref" tabindex="0" role="button" data-k="${k}">${all}</span>`;
  }).replace(/\b(paragraphs?|subdivision)\s+(\d{1,2})((?:\s*(?:to|and|,)\s*\d{1,2})*)(\s+of\s+the\s+next\s+preceding\s+article)?(?!\s+of\b)/g,(all,w,a,rest,prev)=>{
    const spec=parSpec(a+rest);
    if(prev){const k=base&&pcNeighbor(base,-1);return k?`<span class="cref xref" tabindex="0" role="button" data-k="${k}#${spec}">${all}</span>`:all;}
    return `<span class="pxref" tabindex="0" role="button" data-p="${spec}">${all}</span>`;});
}

// ---------- the pop-up ----------
const cpop=document.createElement("div");cpop.id="cpop";cpop.className="hl-ui";cpop.hidden=true;cpop.setAttribute("role","dialog");cpop.setAttribute("aria-label","Article text");
document.body.appendChild(cpop);
let cpRef=null,cpPinned=false,cpOpenT=null,cpCloseT=null;
// list-style articles (Art. 25's scale, Civil Code lists): short group titles, "Heading:" lines and their items sit tight together
function lineKinds(P){
  const k=[];
  P.forEach((raw,i)=>{
    const x=plain(raw).trim(),prev=i?plain(P[i-1]).trim():"",next=P[i+1]?plain(P[i+1]).trim():"";
    if(x.length<40&&/^[A-Z][A-Za-z ]+(No\. \d+)?$/.test(x)){k.push("cp-lg");return;}
    if(/^\(?\d{1,2}[.)]\s/.test(x)&&x.length<130&&i>0&&(/:$/.test(prev)||k[i-1]==="cp-ln"||k[i-1]==="cp-lg")){k.push("cp-ln");return;}
    if(x.length<70&&/:$/.test(x)&&next.length&&next.length<70&&!/^\(?\d/.test(next)){k.push("cp-lh");return;}
    const inList=i>0&&(k[i-1]==="cp-lh"||k[i-1]==="cp-li"||(k[i-1]==="cp-lg"&&x.length<70));
    k.push(inList&&x.length<110&&!/^\(?\d/.test(x)?"cp-li":"");
  });
  return k;
}
function artHTML(key,opt){
  const[base,sub]=key.split("#"),e=PC[base];
  if(!e)return `<section class="cp-art cp-miss" data-key="${esc(base)}"><div class="cp-lab"><b>${esc(base.replace(/^RPC /,"Art. ").replace(/^CC /,"Civil Code, Art. "))}</b></div><p class="cd-muted">This article's text isn't in the reviewer.</p></section>`;
  const code=base.split(" ")[0],on=parIdx(e.p,sub);
  const prev=pcNeighbor(base,-1),next=pcNeighbor(base,1);
  const goTo=ART_SEC[base.slice(4)]&&code==="RPC"?ART_SEC[base.slice(4)]:"";
  const ch=!goTo&&code==="RPC"&&ART_TOPIC[base.slice(4)]&&TOPICS.some(t=>t.k===ART_TOPIC[base.slice(4)])?ART_TOPIC[base.slice(4)]:"";
  return `<section class="cp-art${opt&&opt.nested?" nested":""}" data-key="${esc(base)}">
  ${opt&&opt.nested?`<div class="cp-from"><span>Cited in ${esc(opt.from)}</span><button class="cp-drop" data-drop aria-label="Remove">×</button></div>`:""}
  <div class="cp-lab"><span class="cp-code mono">${code==="CC"?"Civil Code":"RPC"}</span><b>${esc(e.l.replace(/^Civil Code, /,""))}.</b>${e.t?` <span class="cp-tt">${rich(e.t)}</span>`:""}${sub&&on.size?` <span class="cp-sub mono">${esc(subLabel(sub))}</span>`:""}
   <span class="cp-nav">${prev?`<button data-go="${esc(prev)}" aria-label="Previous article" title="${esc(prev.replace("RPC ","Art. ").replace("CC ","Art. "))}">‹</button>`:""}${next?`<button data-go="${esc(next)}" aria-label="Next article" title="${esc(next.replace("RPC ","Art. ").replace("CC ","Art. "))}">›</button>`:""}</span></div>
  ${e.n?`<div class="cp-note">⚠ ${rich(e.n)}</div>`:""}
  <div class="cp-txt">${(lk=>e.p.map((x,i)=>{const k=lk[i],cl=[on.has(i)?"on":"",k].filter(Boolean).join(" ");return `<p${cl?` class="${cl}"`:""}>${xrefHTML(rich(x),code,base)}</p>`;}).join(""))(lineKinds(e.p))}</div>
  <div class="cp-foot">${goTo?`<button class="cd-btn sm" data-rev="${esc(goTo)}">Open in reviewer</button>`:ch?`<button class="cd-btn sm" data-revch="${esc(ch)}">Open in reviewer</button>`:""}<button class="cd-btn sm ghost" data-copy>Copy text</button><span class="cp-msg cd-muted" aria-live="polite"></span></div>
  <div class="cp-src">${esc(srcOf(base,e))}</div></section>`;
}
function fillPop(keys,title){
  const arts=keys.map(k=>k.split("@")[0]);
  const ranges=keys.map(k=>k.split("@")[1]).filter(Boolean);
  const avail=arts.filter(k=>PC[k.split("#")[0]]),miss=arts.filter(k=>!PC[k.split("#")[0]]);
  const label=k=>k.split("#")[0].replace("RPC ","Art. ").replace("CC ","Civil Code, Art. ");
  cpop.innerHTML=`<div class="cp-head"><span class="cp-t">${esc(title)}</span><button class="cp-x" data-cpx aria-label="Close">Close <kbd>Esc</kbd></button></div>
  <div class="cp-body">${ranges.length?`<div class="cp-rng cd-muted">${ranges.map(r=>`Arts. ${r.replace("-","–")}`).join(", ")}: showing the first article. Use ‹ › to page through.</div>`:""}${avail.map(k=>artHTML(k)).join("")}${miss.length?`<div class="cp-rng cd-muted">Not in the reviewer: ${miss.map(label).join(", ")}.</div>`:""}</div>`;
}
function placePop(){
  if(cpop.hidden||!cpRef)return;
  if(innerWidth<640){cpop.classList.add("sheet");cpop.style.left=cpop.style.top="";return;}
  cpop.classList.remove("sheet");
  const r=cpRef.getBoundingClientRect(),pw=cpop.offsetWidth,ph=cpop.offsetHeight;
  let top=r.bottom+8;if(top+ph>innerHeight-8&&r.top-ph-8>8)top=r.top-ph-8;
  top=Math.min(Math.max(8,top),Math.max(8,innerHeight-ph-8));
  cpop.style.top=top+"px";cpop.style.left=Math.min(Math.max(8,r.left-12),innerWidth-pw-8)+"px";
}
function openPop(ref,pin){
  clearTimeout(cpOpenT);clearTimeout(cpCloseT);
  if(cpRef&&cpRef!==ref)cpRef.setAttribute("aria-expanded","false");
  const same=cpRef===ref&&!cpop.hidden;
  cpRef=ref;cpPinned=!!pin||(same&&cpPinned);ref.setAttribute("aria-expanded","true");
  if(!same){fillPop(ref.dataset.k.split(","),ref.dataset.t||ref.textContent.replace(/\s+/g," ").trim());cpop.hidden=false;cpop.scrollTop=0;const b=$(".cp-body",cpop);b.scrollTop=0;}
  cpop.classList.toggle("pinned",cpPinned);
  placePop();
  if(!same){const on=$(".cp-txt p.on",cpop);if(on){const b=$(".cp-body",cpop);b.scrollTop=Math.max(0,on.offsetTop-b.offsetTop-70);}}
}
function closePop(refocus){
  clearTimeout(cpOpenT);clearTimeout(cpCloseT);if(cpop.hidden)return;
  cpop.hidden=true;cpPinned=false;
  if(cpRef){cpRef.setAttribute("aria-expanded","false");if(refocus)cpRef.focus({preventScroll:true});}
  cpRef=null;
}
const finePtr=matchMedia("(hover:hover) and (pointer:fine)");
const blurred=el=>recall&&el.closest(".rc:not(.show)");
document.addEventListener("mouseover",e=>{
  if(!finePtr.matches)return;
  const r=e.target.closest(".cref");
  if(r&&!r.closest("#cpop")){
    if(blurred(r))return;
    clearTimeout(cpCloseT);
    if(cpRef===r&&!cpop.hidden)return;
    if(cpPinned&&!cpop.hidden)return;              // a pinned pop-up stays until you close it
    clearTimeout(cpOpenT);cpOpenT=setTimeout(()=>openPop(r,false),260);return;
  }
  if(e.target.closest("#cpop")){clearTimeout(cpCloseT);return;}
});
document.addEventListener("mouseout",e=>{
  if(!finePtr.matches)return;
  const from=e.target.closest(".cref:not(.xref),#cpop");if(!from)return;
  const to=e.relatedTarget;
  if(to&&(to.closest&&(to.closest("#cpop")||to.closest(".cref")===cpRef)))return;
  clearTimeout(cpOpenT);
  if(!cpPinned&&!cpop.hidden)cpCloseT=setTimeout(()=>closePop(false),280);
});
document.addEventListener("click",e=>{
  const r=e.target.closest(".cref");
  if(r&&!r.closest("#cpop")){
    if(e.defaultPrevented)return;                  // recall mode just revealed the term around it
    const s=getSelection();if(s&&!s.isCollapsed&&s.toString().trim())return;
    e.preventDefault();e.stopImmediatePropagation();
    if(cpRef===r&&!cpop.hidden&&cpPinned)closePop(false);else openPop(r,true);
    return;
  }
  if(!cpop.hidden&&!e.target.closest("#cpop"))closePop(false);
},true);
document.addEventListener("keydown",e=>{
  if(e.key==="Escape"&&!cpop.hidden){e.preventDefault();e.stopImmediatePropagation();closePop(true);return;}
  const px=e.target.closest&&e.target.closest(".pxref");if(px&&(e.key==="Enter"||e.key===" ")){e.preventDefault();px.click();return;}
  const r=e.target.closest&&e.target.closest(".cref");
  if(r&&(e.key==="Enter"||e.key===" ")){
    e.preventDefault();
    if(r.closest("#cpop"))r.click();else if(cpRef===r&&!cpop.hidden)closePop(false);else openPop(r,true);
  }
},true);
cpop.addEventListener("click",e=>{
  const t=e.target;
  if(t.closest("[data-cpx]"))return closePop(true);
  const g=t.closest("[data-go]");
  if(g){const art=g.closest(".cp-art"),nw=document.createElement("div");nw.innerHTML=artHTML(g.dataset.go,art.classList.contains("nested")?{nested:true,from:$(".cp-from span",art).textContent.replace(/^Cited in /,"")}:null);
    const el=nw.firstElementChild;art.replaceWith(el);el.scrollIntoView({block:"nearest"});return;}
  const x=t.closest(".xref");
  if(x){const art=x.closest(".cp-art"),k=x.dataset.k,ex=$(`.cp-art[data-key="${CSS.escape(k.split("#")[0])}"]`,cpop);
    if(ex){ex.classList.remove("flash");void ex.offsetWidth;ex.classList.add("flash");ex.scrollIntoView({block:"nearest",behavior:"smooth"});return;}
    const from=$(".cp-lab b",art).textContent.replace(/\.$/,""),nw=document.createElement("div");nw.innerHTML=artHTML(k,{nested:true,from});
    const el=nw.firstElementChild;art.after(el);el.classList.add("flash");el.scrollIntoView({block:"nearest",behavior:"smooth"});return;}
  const px=t.closest(".pxref");
  if(px){const art=px.closest(".cp-art"),e3=PC[art.dataset.key],idx=parIdx(e3.p,px.dataset.p),ps=$$(".cp-txt p",art);
    ps.forEach((q,i)=>q.classList.toggle("on",idx.has(i)));const f=ps.find((q,i)=>idx.has(i));
    if(f){f.classList.remove("flash");void f.offsetWidth;f.classList.add("flash");f.scrollIntoView({block:"center",behavior:"smooth"});}
    const tag=$(".cp-sub",art);const lbl=subLabel(px.dataset.p);if(tag)tag.textContent=lbl;else $(".cp-lab b",art).insertAdjacentHTML("afterend",` <span class="cp-sub mono">${esc(lbl)}</span>`);return;}
  const d=t.closest("[data-drop]");if(d){d.closest(".cp-art").remove();return;}
  const rv=t.closest("[data-rev],[data-revch]");
  if(rv){closePop(false);$$(".md-bg").forEach(b=>b.remove());if(rv.dataset.rev)openSec(rv.dataset.rev);else go("review",{ch:rv.dataset.revch});return;}
  const cp=t.closest("[data-copy]");
  if(cp){const art=cp.closest(".cp-art"),e2=PC[art.dataset.key];
    const txt=plain(`${e2.l}.${e2.t?" "+e2.t+".":""}\n${e2.p.join("\n")}`),msg=$(".cp-msg",art);
    const done=ok=>{msg.textContent=ok?"Copied.":"Select the text and copy it yourself.";setTimeout(()=>{msg.textContent="";},2200);};
    if(navigator.clipboard&&navigator.clipboard.writeText)navigator.clipboard.writeText(txt).then(()=>done(true),()=>{const r=document.createRange();r.selectNodeContents($(".cp-txt",art));const s=getSelection();s.removeAllRanges();s.addRange(r);done(false);});
    else done(false);}
});
addEventListener("resize",()=>{if(!cpop.hidden)placePop();});
let cpScrollRaf=0;
addEventListener("scroll",e=>{
  if(cpop.hidden||(e.target&&e.target.nodeType===1&&e.target.closest("#cpop")))return;
  if(!cpPinned){closePop(false);return;}
  cancelAnimationFrame(cpScrollRaf);cpScrollRaf=requestAnimationFrame(()=>{
    if(!cpRef||!cpRef.isConnected)return closePop(false);
    if(innerWidth<640)return;
    const r=cpRef.getBoundingClientRect();if(r.bottom<0||r.top>innerHeight)return closePop(false);
    placePop();});
},{capture:true,passive:true});

// ---------- keep new content linked ----------
let citeQ=new Set(),citeT=0;
const citeMO=new MutationObserver(recs=>{
  recs.forEach(r=>r.addedNodes.forEach(n=>{if(n.nodeType===1&&n.id!=="cpop"&&!n.classList.contains("cref")&&!n.classList.contains("ffm")&&!n.closest("#ff"))citeQ.add(n);}));
  if(citeQ.size&&!citeT)citeT=setTimeout(()=>{citeT=0;const q=[...citeQ];citeQ.clear();q.filter(n=>!q.some(o=>o!==n&&o.contains(n))).forEach(linkCites);},40);
  if(cpRef&&!cpRef.isConnected)closePop(false);
});
citeMO.observe(document.body,{childList:true,subtree:true});
linkCites($("main"));
