// Finals diagrams (Chapters 14–25). Bars marked "to scale" are drawn in true proportion.
Object.assign(window.VIZ,(function(){
const box=(t,b,cls="")=>`<div class="vz-box ${cls}"><div class="vz-bt">${t}</div><div>${b}</div></div>`;
const fig=(cap,inner)=>`<figure class="vz"><div class="vz-in">${inner}</div><figcaption>${cap}</figcaption></figure>`;
const chip=(t,tone="")=>`<span class="vz-chip ${tone}">${t}</span>`;
const pct=(x,max)=>Math.max(0,Math.min(100,x/max*100));
// scale bars: rows [{l,a,b,tone,v,dash}] on an axis from 0 to max
const scale=o=>`<div class="sb">${o.rows.map(r=>{const L=pct(r.a,o.max),W=Math.max(pct(r.b,o.max)-L,.6),end=L+W,inside=end>72;
  const long=(r.v||"").replace(/<[^>]+>/g,"").length>16;
  return `<div class="sb-row"><div class="sb-l">${r.l}</div><div class="sb-cell"><div class="sb-track"><span class="sb-bar sb-${r.tone||"g"}${r.dash?" sb-dash":""}" style="left:${L}%;width:${W}%"></span>${long?"":`<span class="sb-v${inside?" in":""}" style="${inside?`right:${100-end}%`:`left:${end}%`}">${r.v||""}</span>`}</div>${long?`<div class="sb-cap" style="padding-left:${Math.min(L,40)}%">${r.v}</div>`:""}</div></div>`;}).join("")}
  <div class="sb-row sb-axis"><div class="sb-l">${o.unit||""}</div><div class="sb-track">${o.ticks.map(t=>`<span class="sb-tick" style="left:${pct(t,o.max)}%">${o.fmt?o.fmt(t):t}</span>`).join("")}</div></div></div>`;
const V={};

// ---------- Chapter 14 · Art. 12 ----------
// The temple of a voluntary act. Each exempting circumstance: [code, name, why it exempts, civil liability (Art. 101), if only some requisites are present]
const TEMPLE=[["Freedom","blue",[
   ["12(5)","Irresistible force","He was a mere instrument of a physical force he could not resist.","it stays, and the person who used the force answers first (Art. 101)","If the force was not truly irresistible, he is liable, but the incomplete exemption is mitigating (Art. 13(1))."],
   ["12(6)","Uncontrollable fear","He acted under the threat of an equal or greater injury.","it stays, and the person who caused the fear answers first (Art. 101)","If the fear was not uncontrollable, or the threatened injury was lesser, he is liable, but it is mitigating (Art. 13(1))."]]],
  ["Intelligence","gold",[
   ["12(1)","Insanity, imbecility","He could not tell right from wrong.","it stays, and those with legal custody answer, or else his own property (Art. 101)","An illness that only diminished his will-power, without depriving him of consciousness of his acts, is mitigating (Art. 13(9))."],
   ["12(2)–(3)","Minority (RA 9344)","He is 15 or under, or over 15 and under 18 but acted without discernment.","it stays (RA 9344, Sec. 6; Art. 101)","Over 15 and under 18 and acting with discernment, he is liable, but minority is a privileged mitigating circumstance (Art. 68), and the sentence is suspended under RA 9344."]]],
  ["Intent <small>or</small> negligence","red",[
   ["12(4)","Accident","A lawful act, done with due care, caused injury by mere accident: neither intent nor fault.","none, since Art. 101 leaves out ¶4","If not all the conditions of ¶4 are present, he is liable, but Art. 67 imposes a reduced penalty."],
   ["12(7)","Lawful or insuperable cause","He failed to do what the law required because a lawful or insuperable cause prevented him.","none, since Art. 101 leaves out ¶7","If the cause was not truly lawful or insuperable, he is liable, but the incomplete exemption is mitigating (Art. 13(1))."]]]];
V.pillars={html:()=>{
 const X=[100,300,500],D=[[92,129],[129,166],[166,202]];
 const drum=(x,[a,b],n,tone)=>`<g class="tp-pc tp-d${n}"><rect class="tp-s" x="${x-24}" y="${a}" width="48" height="${b-a}" fill="url(#tp-g-${tone})"/>${n===1?`<rect class="tp-ao" x="${x-23}" y="${a+1}" width="46" height="10" fill="url(#tp-ao)"/>`:""}${[-12,0,12].map(d=>`<line class="tp-f" x1="${x+d}" y1="${a+3}" x2="${x+d}" y2="${b-3}"/>`).join("")}</g>`;
 const col=(k,x,tone)=>`<g class="tp-col tp-${tone}" data-col="${k}">${D.map((d,n)=>drum(x,d,n+1,tone)).reverse().join("")}<g class="tp-pc tp-cap"><rect class="tp-c" x="${x-36}" y="72" width="72" height="12" rx="2"/><path class="tp-c" d="M${x-30} 84h60l-6 8h-48z"/>${[-1,1].map(s=>`<circle class="tp-vol" cx="${x+s*35}" cy="81" r="5.5"/><circle class="tp-vol-i" cx="${x+s*35}" cy="81" r="1.8"/>`).join("")}</g><path class="tp-crack" pathLength="1" d="M${x-24} 120l15 9-9 11 17 7-7 13 32 5"/><rect class="tp-c tp-base" x="${x-32}" y="202" width="64" height="10" rx="2"/></g>`;
 const roof=`<polygon class="tp-ped" points="22,52 300,8 578,52"/><g clip-path="url(#tp-pclip)"><rect class="tp-shine" x="-140" y="0" width="90" height="60" fill="url(#tp-shg)"/></g><g class="tp-orn"><circle cx="300" cy="7" r="6"/><circle cx="24" cy="50" r="5"/><circle cx="576" cy="50" r="5"/></g><g class="tp-scl"><path d="M300 13.5v10M291 16h18M291 16l-3.5 5M291 16l3.5 5M309 16l-3.5 5M309 16l3.5 5M296 23.5h8"/><path class="tp-pan" d="M286.5 21h9a4.5 2.6 0 0 1-9 0zM304.5 21h9a4.5 2.6 0 0 1-9 0z"/></g><text class="tp-rt tp-yes" x="300" y="42">CRIMINAL LIABILITY</text><text class="tp-rt tp-no" x="300" y="42">NO CRIMINAL LIABILITY</text><text class="tp-rt tp-mit" x="300" y="42">LIABLE, BUT MITIGATED</text><rect class="tp-arch" x="30" y="52" width="540" height="20" rx="2"/><path class="tp-dent" d="${Array.from({length:37},(_,i)=>`M${36+i*14.6} 72h8v5h-8z`).join("")}"/><text class="tp-at" x="300" y="66">a voluntary act</text>`;
 const dust=x=>`<g class="tp-dust" data-dust="${X.indexOf(x)}">${[[-40,-6,7],[-22,-12,9],[0,-8,11],[22,-13,8],[42,-5,7],[-8,-20,6],[12,-22,6]].map(([dx,dy,r],n)=>`<circle cx="${x+dx}" cy="${208+dy}" r="${r}" style="--n:${n}"/>`).join("")}${[[-30,-34,-50],[-12,-46,30],[14,-40,-25],[34,-30,60],[2,-52,90]].map(([cx,cy,rt],n)=>`<rect class="tp-chip" x="${x-3}" y="205" width="6" height="4.5" rx="1" style="--cx:${cx}px;--cy:${cy}px;--rt:${rt}deg;--n:${n}"/>`).join("")}</g>`;
 return fig("A voluntary act stands on three pillars, and criminal liability rests on all three. An exempting circumstance knocks one out <b>completely</b>, so the liability falls; if only <b>some</b> of its requisites are present, the pillar cracks but holds, and the circumstance only mitigates.",
 `<div class="tp" data-fall="" data-mode="full">
  <svg class="tp-svg" viewBox="0 0 600 250" role="img" aria-label="A temple: the roof, criminal liability, rests on three columns: freedom, intelligence, and intent or negligence.">
   <defs>${[["blue","--blue","--blue-s"],["gold","--gold","--gold-s"],["red","--red","--red-s"]].map(([t,a,b])=>`<linearGradient id="tp-g-${t}" x1="0" x2="1"><stop offset="0" style="stop-color:color-mix(in srgb,var(${a}) 38%,var(${b}))"/><stop offset=".3" style="stop-color:color-mix(in srgb,var(${b}) 75%,var(--card))"/><stop offset=".5" style="stop-color:var(${b})"/><stop offset="1" style="stop-color:color-mix(in srgb,var(${a}) 58%,var(${b}))"/></linearGradient>`).join("")}
    <radialGradient id="tp-h-ok"><stop offset="0" style="stop-color:color-mix(in srgb,var(--gold) 26%,transparent)"/><stop offset="1" style="stop-color:transparent"/></radialGradient>
    <radialGradient id="tp-h-no"><stop offset="0" style="stop-color:color-mix(in srgb,var(--red) 30%,transparent)"/><stop offset="1" style="stop-color:transparent"/></radialGradient>
    <radialGradient id="tp-h-mit"><stop offset="0" style="stop-color:color-mix(in srgb,var(--gold) 40%,transparent)"/><stop offset="1" style="stop-color:transparent"/></radialGradient>
    <radialGradient id="tp-shadow"><stop offset="0" style="stop-color:color-mix(in srgb,var(--ink) 22%,transparent)"/><stop offset="1" style="stop-color:transparent"/></radialGradient>
    <linearGradient id="tp-shg" x1="0" x2="1"><stop offset="0" stop-color="#fff" stop-opacity="0"/><stop offset=".5" stop-color="#fff" stop-opacity=".75"/><stop offset="1" stop-color="#fff" stop-opacity="0"/></linearGradient>
    <linearGradient id="tp-stone" x1="0" y1="0" x2="0" y2="1"><stop offset="0" style="stop-color:color-mix(in srgb,var(--ink) 3%,var(--card))"/><stop offset="1" style="stop-color:color-mix(in srgb,var(--ink) 12%,var(--card))"/></linearGradient>
    <linearGradient id="tp-ao" x1="0" y1="0" x2="0" y2="1"><stop offset="0" style="stop-color:color-mix(in srgb,var(--ink) 30%,transparent)"/><stop offset="1" style="stop-color:transparent"/></linearGradient>
    <radialGradient id="tp-rg" cx="300" cy="125" r="330" gradientUnits="userSpaceOnUse"><stop offset=".12" style="stop-color:color-mix(in srgb,var(--gold) 16%,transparent)"/><stop offset=".62" style="stop-color:transparent"/></radialGradient>
    <clipPath id="tp-vb"><rect x="-20" y="-20" width="640" height="262"/></clipPath>
    <clipPath id="tp-pclip"><polygon points="22,52 300,8 578,52"/></clipPath>
    <clipPath id="tp-cl"><rect x="0" y="0" width="300" height="90"/></clipPath><clipPath id="tp-cr"><rect x="300" y="0" width="300" height="90"/></clipPath></defs>
   <g class="tp-world"><g class="tp-rays" clip-path="url(#tp-vb)"><path class="tp-ray" fill="url(#tp-rg)" d="${Array.from({length:12},(_,i)=>{const a=i*Math.PI/6,w=.06,r=330,p=t=>`${(300+r*Math.cos(t)).toFixed(1)} ${(125+r*Math.sin(t)).toFixed(1)}`;return `M300 125L${p(a-w)}L${p(a+w)}Z`;}).join("")}"/></g>
    <g class="tp-halo"><ellipse class="tp-h tp-h-ok" cx="300" cy="110" rx="300" ry="150" fill="url(#tp-h-ok)"/><ellipse class="tp-h tp-h-no" cx="300" cy="110" rx="300" ry="150" fill="url(#tp-h-no)"/><ellipse class="tp-h tp-h-mit" cx="300" cy="110" rx="300" ry="150" fill="url(#tp-h-mit)"/></g>
    <ellipse class="tp-ground" cx="300" cy="240" rx="300" ry="14" fill="url(#tp-shadow)"/>
    <rect class="tp-step" x="40" y="212" width="520" height="12" rx="2"/><rect class="tp-step" x="22" y="224" width="556" height="14" rx="2"/><text class="tp-eng" x="300" y="234.3">ART. 12 · EXEMPTING CIRCUMSTANCES</text>${["FREEDOM","INTELLIGENCE","INTENT · NEGLIGENCE"].map((n,k)=>`<text class="tp-lbl tp-${TEMPLE[k][1]}" data-lbl="${k}" x="${X[k]}" y="220.6">${n}</text>`).join("")}
    ${TEMPLE.map((p,k)=>col(k,X[k],p[1])).join("")}
    <g class="tp-roof"><g class="tp-half tp-l" clip-path="url(#tp-cl)">${roof}</g><g class="tp-half tp-r" clip-path="url(#tp-cr)">${roof}</g></g>
    ${X.map(dust).join("")}
   </g>
  </svg>
  <div class="tp-grid">${TEMPLE.map(([n,tone,ks],k)=>`<div class="tp-p tp-${tone}"><div class="tp-n">${n}</div><div class="tp-ko">knocked out by</div>${ks.map(([c,l],j)=>`<button type="button" class="tp-b" data-ko="${k}:${j}" aria-pressed="false"><b>${c}</b> ${l}</button>`).join("")}</div>`).join("")}</div>
  <div class="tp-mode" role="group" aria-label="How many requisites are present" hidden><button type="button" data-mode="full" aria-pressed="true">All requisites present</button><button type="button" data-mode="part" aria-pressed="false">Only some</button></div>
  <div class="vz-out tp-out" aria-live="polite"></div>
  <div class="tp-foot"><button type="button" class="cd-btn sm ghost" data-rebuild hidden>↺ Rebuild the temple</button></div></div>`);},
 init:el=>{const N=["freedom","intelligence","intent or negligence"];
  const tp=el.querySelector(".tp"),svg=el.querySelector(".tp-svg"),out=el.querySelector(".tp-out"),rb=el.querySelector("[data-rebuild]"),md=el.querySelector(".tp-mode");
  let cur=null,mode="full",thudT=0;
  const draw=()=>{const k=cur?cur[0]:null;
   tp.dataset.fall=k===null||mode==="part"?"":String(k);tp.dataset.crack=k!==null&&mode==="part"?String(k):"";tp.dataset.mode=mode;
   el.querySelectorAll(".tp-col").forEach(c=>c.classList.toggle("down",k!==null&&mode==="full"&&String(k)===c.dataset.col));
   el.querySelectorAll("[data-ko]").forEach(b=>{const on=!!cur&&b.dataset.ko===cur.join(":");b.classList.toggle("on",on);b.setAttribute("aria-pressed",String(on));});
   md.querySelectorAll("[data-mode]").forEach(b=>b.setAttribute("aria-pressed",String(b.dataset.mode===mode)));
   md.hidden=rb.hidden=k===null;
   if(k===null){out.innerHTML="Tap a circumstance to knock out its pillar. Without any one of the three, the act is not voluntary.";return;}
   const [c,l,why,civ,part]=TEMPLE[k][2][cur[1]];
   out.innerHTML=mode==="full"?`<span class="tp-tag no">Exempt</span><b>${c} ${l}</b> knocks out <b>${N[k]}</b>. ${why} The crime is still there, but there is <b>no criminal liability</b>. Civil liability: <b>${civ}</b>.`
    :`<span class="tp-tag mit">Mitigated</span><b>Only some requisites of ${c} ${l}</b>: the ${N[k]} pillar cracks but holds, and the roof stays up. ${part}`;
   out.classList.remove("tp-new");void out.offsetWidth;out.classList.add("tp-new");
   clearTimeout(thudT);svg.classList.remove("thud");if(mode==="full"){thudT=setTimeout(()=>{void svg.getBBox();svg.classList.add("thud");},1060);}};
  el.addEventListener("click",e=>{const b=e.target.closest("[data-ko]");
   if(b){const kj=b.dataset.ko.split(":").map(Number);if(cur&&cur.join(":")===b.dataset.ko)cur=null;else{if(cur&&cur[0]!==kj[0])mode="full";cur=kj;}draw();return;}
   const m=e.target.closest(".tp-mode [data-mode]");if(m){mode=m.dataset.mode;draw();return;}
   if(e.target.closest("[data-rebuild]")){cur=null;mode="full";draw();build(true);}});
  // the temple builds itself when it first scrolls into view: steps, then each column rises, then the roof drops in
  const build=again=>{if(matchMedia("(prefers-reduced-motion:reduce)").matches)return;tp.classList.remove("built");tp.classList.add("pre");
   if(again){setTimeout(()=>{tp.classList.remove("pre");tp.classList.add("built");},700);return;}
   void tp.offsetWidth;requestAnimationFrame(()=>{tp.classList.remove("pre");tp.classList.add("built");});};
  if("IntersectionObserver" in window&&!matchMedia("(prefers-reduced-motion:reduce)").matches){tp.classList.add("pre");
   const io=new IntersectionObserver(es=>{if(es.some(x=>x.isIntersecting)){io.disconnect();build();}},{threshold:.35});io.observe(svg);}
  draw();}};

// ---------- Chapter 15 · Art. 13 ----------
V.mitpriv=()=>fig("Homicide (reclusion temporal) as the example. An ordinary mitigating circumstance moves the penalty <b>within</b> its periods; a privileged one drops it a <b>whole degree</b>.",
 `<div class="pd">
  <div class="pd-deg"><div class="pd-n">Prision mayor <small>one degree lower</small></div><div class="pd-p"><span class="pd-hit t-blue">min</span><span class="t-blue">med</span><span class="t-blue">max</span></div><div class="pd-who t-blue">Privileged mitigating: minority with discernment (Art. 68), incomplete justification with a majority of requisites (Art. 69); two or more mitigating and no aggravating (Art. 64(5))</div></div>
  <div class="pd-deg"><div class="pd-n">Reclusion temporal <small>the penalty prescribed</small></div><div class="pd-p"><span class="t-green pd-hit">min</span><span class="t-mute pd-hit">med</span><span class="t-red pd-hit">max</span></div>
   <div class="pd-key"><span><i class="t-green"></i>One ordinary mitigating, not offset</span><span><i class="t-mute"></i>None, or offset</span><span><i class="t-red"></i>Generic aggravating, not offset</span></div></div></div>
  <div class="vz-2" style="margin-top:10px">${box("Ordinary","Art. 13(1)–(10) generally · <b>can be offset</b> by aggravating · if not offset, the minimum period","t-green")}${box("Privileged","<b>Cannot be offset</b> · lowers the penalty by one or two degrees","t-blue")}</div>`);

// ---------- Chapter 16 · Art. 14 ----------
V.aggkinds=()=>fig("The five kinds of aggravating circumstances, by what they do to the penalty.",
 `<div class="ak">${[
  ["Generic","Raises the penalty to its <b>maximum period</b>, never to the next degree","Dwelling, nighttime, recidivism","Yes","t-gold"],
  ["Specific","Aggravates only particular crimes","Treachery (crimes against persons); ignominy","—","t-gold"],
  ["Qualifying","<b>Changes the crime's name</b> and fixes a higher penalty","Treachery in a killing → murder (Art. 248)","No","t-red"],
  ["Inherent","Already part of the crime, so <b>not counted again</b>","Evident premeditation in robbery; abuse of confidence in qualified theft","—","t-mute"],
  ["Special","Raises the penalty beyond the ordinary rule","Quasi-recidivism (Art. 160); habitual delinquency","No","t-blue"]].map(([k,e,x,o,t])=>
  `<div class="ak-r ${t}"><b class="ak-k">${k}</b><div class="ak-e">${e}<small>${x}</small></div><div class="ak-o"><small>Offset by mitigating?</small>${o}</div></div>`).join("")}</div>
  <div class="vz-note" style="text-align:center">Qualifying and aggravating circumstances must be <b>alleged in the information</b> (Rule 110, Secs. 8–9); proved but not alleged, they cannot raise the penalty.</div>`);

V.nighttests=()=>fig("Nighttime, uninhabited place and band never aggravate by themselves. Any one of three tests is enough.",
 `<div class="nt3"><div class="nt3-in">${["Nighttime","Uninhabited place","Band (4+ armed)"].map(x=>`<span class="vz-pill">${x}</span>`).join("")}</div>
  <div class="nt3-ar">↓ aggravates only if it was ↓</div>
  <div class="vz-3">${box("① Especially sought","The offender chose it.","t-gold")}${box("② Taken advantage of","For impunity or a surer success.","t-gold")}${box("③ It facilitated the crime","Objectively made it easier.","t-gold")}</div>
  <div class="nt3-ar">one is enough ↓</div>
  <div class="vz-2">${box("Aggravating","Generic; the information must allege it. Nighttime and band are usually <b>absorbed in treachery</b>.","t-red")}${box("Not aggravating","A casual encounter of two armed groups at night, fighting in the heat of anger: none sought, used or helpful.","t-green")}</div></div>`);

V.treachery=()=>fig("Treachery swallows the circumstances that are part of the same treacherous means. Those with a separate basis stay outside.",
 `<div class="tq"><div class="tq-c"><div class="tq-h">Treachery <small>(alevosía)</small></div><div class="tq-in">${["Nighttime","Abuse of superior strength","Band","Aid of armed men","Craft","Means to weaken the defense","Age and sex"].map(x=>chip(x,"t-gold")).join("")}</div></div>
  <div class="tq-out"><div class="mono">Not absorbed</div>${["Dwelling","Evident premeditation","Nighttime sought for another purpose (e.g., to hide)"].map(x=>chip(x,"t-blue")).join("")}</div></div>
  <div class="vz-2" style="margin-top:10px">${box("① The victim could not defend himself","At the time of the attack: surprise, a defenseless posture, a child or a sleeper.","t-red")}${box("② The means was deliberately chosen","A conscious choice, not a chance result. Sudden alone is not enough.","t-red")}</div>`);

// ---------- Chapter 18 · Arts. 16–20 ----------
V.participants=()=>fig("The treble division by <b>when</b> they act and <b>how much</b> their act mattered.",
 `<div class="pt"><div class="pt-g pt-hd"><span></span><span>Before</span><span class="pt-cr">During the crime</span><span>After</span></div>
  ${[["Principal","The penalty for the felony","t-red",[1,1,0],"Direct participation · inducement · indispensable cooperation"],
     ["Accomplice","One degree lower (Art. 52)","t-gold",[1,1,0],"Previous or simultaneous acts, <b>dispensable</b>, knowing the design"],
     ["Accessory","Two degrees lower (Art. 53)","t-blue",[0,0,1],"After the crime, knowing of it: profit · conceal · harbor (Art. 19)"]].map(([n,pen,t,c,d])=>
   `<div class="pt-g"><div class="pt-l"><b>${n}</b><small>${pen}</small></div>${c.map((on,i)=>`<span class="pt-c ${on?t:""} ${i===1?"pt-cr":""}">${on?"●":""}</span>`).join("")}<div class="pt-d">${d}</div></div>`).join("")}</div>
  <div class="vz-note" style="text-align:center">Accessories are never liable for light felonies (Art. 16).</div>`);

V.conspacc=()=>fig("Conspirator, accomplice or mere bystander? Three questions sort them.",
 `<div class="tblw"><table class="tb-t ca"><thead><tr><th></th><th>Conspirator</th><th>Accomplice</th><th>Mere presence</th></tr></thead><tbody>
  <tr><td>Knows the criminal design?</td><td class="y">✓ He helped decide it</td><td class="y">✓ Learns it after the principals decide</td><td class="n">✗ Or knows but does nothing</td></tr>
  <tr><td>Agreed that the crime be committed?</td><td class="y">✓ Decides</td><td class="m">Only concurs</td><td class="n">✗</td></tr>
  <tr><td>Overt act?</td><td class="y">✓ Any act, even moral support by presence at the scene</td><td class="y">✓ Material or moral aid, not indispensable</td><td class="n">✗ Knowledge, approval, silence or companionship is not enough</td></tr>
  <tr class="ca-res"><td>Liability</td><td>Principal: “the act of one is the act of all”</td><td>One degree lower</td><td>None</td></tr></tbody></table></div>
  <div class="vz-note">In doubt between principal and accomplice, choose the milder liability (<i>Doctolero</i>).</div>`);

V.accessory=()=>fig("Art. 19's three modes, and whether Art. 20's relatives are exempt for each.",
 `<div class="ac">${[
  ["(1) Profiting, or helping the offender profit, from the effects","Pawning the stolen earrings","no","Not exempt: greed, not affection (<i>U.S. v. Deuda</i>)"],
  ["(2) Concealing or destroying the body, effects or instruments","Burying the body; hiding the weapon","yes","Exempt"],
  ["(3a) Harboring or helping the principal escape: a public officer abusing his functions","Any crime except a light felony","yes","Exempt"],
  ["(3b) Harboring or helping the principal escape: a private person","Only treason, parricide, murder, an attempt on the President's life, or a known habitual criminal","yes","Exempt"]].map(([m,x,e,t])=>
  `<div class="ac-r"><div class="ac-m"><b>${m}</b><small>${x}</small></div><div class="ac-e ${e==="yes"?"t-green":"t-red"}"><span>${e==="yes"?"✓":"✗"} ${t}</span></div></div>`).join("")}</div>
  <div class="vz-note">Relatives covered (Art. 20): spouse, ascendants, descendants, legitimate, natural or adopted brothers and sisters, and relatives by affinity within the same degrees. <b>Not</b> nephews or nieces.</div>`);

// ---------- Chapter 19 · Art. 48 ----------
const ico={
 knife:`<svg viewBox="0 0 48 24" aria-hidden="true"><path d="M4 14 L30 9 L44 12 L30 15 Z" fill="currentColor" opacity=".25" stroke="currentColor" stroke-width="2" stroke-linejoin="round"/><rect x="2" y="11" width="10" height="6" rx="2" fill="currentColor"/></svg>`,
 gun:`<svg viewBox="0 0 48 24" aria-hidden="true"><path d="M6 6 H42 V11 H20 L17 20 H9 L12 11 H6 Z" fill="currentColor"/><circle cx="46" cy="8.5" r="1.6" fill="currentColor"/></svg>`,
 shotgun:`<svg viewBox="0 0 48 24" aria-hidden="true"><path d="M2 12 L10 9 H46 V13 H14 L8 18 Z" fill="currentColor"/>${[0,1,2,3,4].map(i=>`<circle cx="${44+i%2*2}" cy="${4+i*4}" r="1.2" fill="currentColor"/>`).join("")}</svg>`,
 bomb:`<svg viewBox="0 0 48 24" aria-hidden="true"><circle cx="20" cy="14" r="8" fill="currentColor"/><path d="M26 7 Q31 2 36 5" stroke="currentColor" stroke-width="2" fill="none"/><path d="M38 2 L40 6 M42 4 L38 6 M40 1 V7" stroke="currentColor" stroke-width="1.6"/></svg>`};
V.actcount=()=>fig("Counting acts decides compound crime versus separate crimes. Count by the weapon.",
 `<div class="vz-grid">${[
  ["knife","Knife, bolo, club","One blow, one act. Stabbing a second person is a new act (<i>Toling</i>). One spear thrust through two victims is one act."],
  ["gun","Firearm","Class rule: <b>one bullet, one act</b>, even from an automatic. One bullet through two victims is a compound crime. (Reyes: one pull of a submachine-gun trigger is one act. Follow the class rule; mention the conflict.)"],
  ["shotgun","Shotgun","Treated like an explosive in class: one shot, one act, however many pellets hit."],
  ["bomb","Explosives","One throw or detonation, one act (the grenade in <i>Guillen</i>). Charges set off separately are separate acts."]].map(([i,w,r])=>
  `<div class="vz-row ac2"><span class="ac2-i">${ico[i]}</span><div><b>${w}</b><div class="cd-muted" style="font-size:.86rem">${r}</div></div></div>`).join("")}</div>`);

V.cxflow=()=>fig("Art. 48 as a flowchart. Complexing gives one crime, punished with the most serious penalty in its maximum period.",
 `<div class="fl">
  <div class="fl-q">How many acts?</div>
  <div class="vz-2">
   <div class="fl-col"><div class="fl-a">One act</div><div class="fl-q sm">Two or more grave or less grave felonies?</div><div class="fl-r t-gold"><b>Compound crime</b>: the grenade in a crowd (<i>Guillen</i>)</div><div class="fl-r t-mute sm">A light felony too? Not complexed; it is a separate crime.</div></div>
   <div class="fl-col"><div class="fl-a">Two or more acts</div><div class="fl-q sm">Is one the <b>necessary means</b> of the other, both under the RPC?</div><div class="fl-r t-gold"><b>Complex crime proper</b>: falsification to commit estafa; abduction to commit rape</div>
    <div class="fl-r t-blue sm">An <b>indispensable element</b> of the other? <b>Absorbed</b>: trespass in robbery with force upon things</div>
    <div class="fl-r t-mute sm">Done to <b>conceal</b> the first, or one is under a special law? <b>Separate crimes</b></div></div></div>
  <div class="fl-r t-green" style="margin-top:8px;text-align:center">Several acts from <b>one criminal resolution</b>, one victim or one property? Consider a <b>continued crime</b> (Chapter 19.4).</div></div>`);

// ---------- Chapter 20 · penalties ----------
V.penscale=()=>fig("The principal penalties drawn to scale. Notice how small everything below prision mayor is; the inset zooms into the first six years.",
 scale({max:40,unit:"years",ticks:[0,5,10,15,20,25,30,35,40],rows:[
  {l:"Reclusion perpetua",a:20,b:40,tone:"r",v:"20 yrs 1 day – 40 yrs"},
  {l:"Reclusion temporal",a:12,b:20,tone:"r",v:"12 yrs 1 day – 20 yrs"},
  {l:"Prision mayor",a:6,b:12,tone:"r",v:"6 yrs 1 day – 12 yrs"},
  {l:"Prision correccional",a:.5,b:6,tone:"y",v:"6 mos 1 day – 6 yrs"},
  {l:"Arresto mayor",a:1/12,b:.5,tone:"y",v:"1 mo 1 day – 6 mos"},
  {l:"Arresto menor",a:1/365,b:30/365,tone:"g",v:"1–30 days"}]})+
 `<div class="sb-zoom"><div class="mono">Inset · the first six years, in months</div>`+scale({max:72,unit:"months",ticks:[0,6,12,24,36,48,60,72],rows:[
  {l:"Prision correccional",a:6,b:72,tone:"y",v:"6 mos 1 day – 6 yrs"},
  {l:"Arresto mayor",a:1,b:6,tone:"y",v:"1 mo 1 day – 6 mos"},
  {l:"Arresto menor",a:1/30,b:1,tone:"g",v:"1–30 days"}]})+`</div>
 <div class="vz-note" style="text-align:center">Afflictive in red, correctional in gold, light in green (Art. 25). Destierro runs with prision correccional's duration.</div>`);

V.art64={html:()=>fig("Art. 64 for a divisible penalty of three periods. Count the ordinary circumstances, then see where the penalty lands.",
 `<div class="a64"><div class="a64-in">${[["m","Ordinary mitigating"],["a","Generic aggravating"]].map(([k,l])=>`<div class="a64-c"><span>${l}</span><div class="a64-s"><button class="cd-btn sm" data-d="${k}:-1" aria-label="Fewer">−</button><b data-v="${k}">0</b><button class="cd-btn sm" data-d="${k}:1" aria-label="More">+</button></div></div>`).join("")}</div>
  <div class="a64-bar"><div class="a64-deg" data-lo><small>Next lower degree</small><div><span>min</span><span>med</span><span>max</span></div></div><div class="a64-deg"><small>Penalty prescribed</small><div><span data-p="0">min</span><span data-p="1">med</span><span data-p="2">max</span></div></div></div>
  <div class="vz-out" aria-live="polite"></div></div>`),
 init:el=>{const st={m:0,a:0};const out=el.querySelector(".vz-out");
  const upd=()=>{el.querySelector('[data-v="m"]').textContent=st.m;el.querySelector('[data-v="a"]').textContent=st.a;
   el.querySelectorAll("[data-p]").forEach(s=>s.className="");el.querySelector("[data-lo]").classList.remove("on");
   let t,p=null;
   if(st.m>=2&&st.a===0){el.querySelector("[data-lo]").classList.add("on");t="<b>Two or more mitigating and no aggravating</b>: the penalty next lower in degree, in the period the court finds proper according to their number and nature (Art. 64(5)).";}
   else{const n=st.m-st.a;if(n===0){p=1;t=st.m?"<b>Offset</b> one for one: the <b>medium</b> period (Art. 64(4)).":"<b>No circumstances</b>: the <b>medium</b> period (Art. 64(1)).";}
    else if(n>0){p=0;t=`<b>Mitigating only</b>${st.a?", after offsetting":""}: the <b>minimum</b> period (Art. 64(2)).${st.m>=2?" Art. 64(5) speaks of no aggravating at all, so this tool does not apply it here.":""}`;}
    else{p=2;t=`<b>Aggravating only</b>${st.m?", after offsetting":""}: the <b>maximum</b> period (Art. 64(3)).${-n>=2?" However many remain, a generic aggravating never goes beyond the maximum period (Art. 64(6)).":""}`;}}
   if(p!==null)el.querySelector(`[data-p="${p}"]`).className="on";out.innerHTML=t;};
  el.addEventListener("click",e=>{const b=e.target.closest("[data-d]");if(!b)return;const[k,d]=b.dataset.d.split(":");st[k]=Math.max(0,Math.min(4,st[k]+ +d));upd();});upd();}};

V.threefold=()=>fig("The three-fold rule (Art. 70), to scale. The convict serves the sentences one after another, up to three times the most severe, and never more than 40 years.",
 (()=>{const max=90,rows=[["A","Four sentences: 6, 4, 4 and 2 years",[6,4,4,2],18],["B","Four sentences: 12, 10, 10 and 8 years",[12,10,10,8],36],["C","Three reclusion perpetua terms, each computed at 30 years",[30,30,30],40]];
  return `<div class="sb tf">${rows.map(([k,l,s,cap])=>{const tot=s.reduce((a,b)=>a+b,0);let x=0;const served=Math.min(tot,cap);
   return `<div class="tf-r"><div class="tf-l"><b>${k}</b> ${l}</div><div class="sb-track tf-t">${s.map(v=>{const seg=`<span class="tf-s" style="left:${pct(x,max)}%;width:${pct(v,max)}%">${v}</span>`;x+=v;return seg;}).join("")}<span class="tf-cap" style="left:${pct(cap,max)}%"></span><span class="tf-over" style="left:${pct(served,max)}%;width:${pct(Math.max(0,tot-served),max)}%"></span></div>
   <div class="tf-v">Total ${tot} · cap ${cap===40&&3*s[0]>40?`3 × ${s[0]} = ${3*s[0]}, but 40 at most`:`3 × ${Math.max(...s)} = ${cap}`} · <b>serves ${served} years</b></div></div>`;}).join("")}
   <div class="sb-axis"><div class="sb-track">${[0,10,20,30,40,50,60,70,80,90].map(t=>`<span class="sb-tick" style="left:${pct(t,max)}%">${t}</span>`).join("")}</div></div></div>
   <div class="vz-note" style="text-align:center">Hatched: time imposed but never served. The court still sentences for every crime; Art. 70 limits only the service.</div>`;})());

V.isl=()=>fig("The Indeterminate Sentence Law on homicide with no modifying circumstance, to scale.",
 scale({max:20,unit:"years",ticks:[0,2,4,6,8,10,12,14,16,18,20],rows:[
  {l:"Penalty prescribed",a:12,b:20,tone:"m",v:"Reclusion temporal"},
  {l:"<b>Maximum</b> term",a:14+8/12,b:17+4/12,tone:"r",v:"RT medium: 14 yrs 8 mos 1 day – 17 yrs 4 mos"},
  {l:"<b>Minimum</b> term",a:6,b:12,tone:"b",v:"Anywhere in prision mayor (next lower)"},
  {l:"A valid sentence",a:8,b:14+8/12,tone:"g",v:"8 yrs 1 day to 14 yrs 8 mos 1 day"}]})+
 `<div class="vz-note" style="text-align:center">Maximum: the penalty properly imposable after the circumstances (Art. 64). Minimum: within the penalty next lower, <b>without regard to periods</b>. Parole is possible after the minimum.</div>`);

// ---------- Chapter 21 · RA 9344 ----------
V.ages=()=>fig("RA 9344 by age at the time of the offense, to scale.",
 scale({max:21,unit:"age",ticks:[0,3,6,9,12,15,18,21],rows:[
  {l:"Liability",a:0,b:15,tone:"g",v:"15 or below: exempt; intervention"},
  {l:"",a:15,b:18,tone:"y",v:"Over 15, under 18"},
  {l:"",a:18,b:21,tone:"r",v:"Adult"},
  {l:"RA 10630",a:12,b:15,tone:"b",v:"Over 12 to 15, serious crime: still exempt; Bahay Pag-asa"},
  {l:"Suspended sentence",a:15,b:18,tone:"y",v:"With discernment: Sec. 38"},
  {l:"",a:18,b:21,tone:"y",dash:1,v:"May be extended to 21 (Sec. 40)"}]})+
 `<div class="vz-note" style="text-align:center">Over 15 and under 18: exempt <b>unless</b> he acted with discernment; then diversion or trial, with minority as a privileged mitigating circumstance. Civil liability is never exempted.</div>`);

// ---------- Chapter 24 · extinction ----------
V.bayotas=()=>fig("<i>Bayotas</i> as a flowchart: when the accused dies decides what survives.",
 `<div class="fl"><div class="fl-q">When did the accused die?</div><div class="vz-2">
  <div class="fl-col"><div class="fl-a">Before final judgment <small>(including pending appeal)</small></div>
   <div class="fl-r t-red">Criminal liability <b>and</b> civil liability <b>ex delicto</b> are extinguished. <i>Mors omnia solvit.</i></div>
   <div class="fl-q sm">Can the claim also rest on law, contract, quasi-contract or quasi-delict?</div>
   <div class="vz-2"><div class="fl-r t-green sm"><b>Yes</b>: a separate civil action against the executor or administrator, or the estate. If the civil action was filed with the criminal case, prescription stopped running while it was pending.</div><div class="fl-r t-mute sm"><b>No</b>: the claim ends.</div></div></div>
  <div class="fl-col"><div class="fl-a">After final judgment</div>
   <div class="fl-r t-gold">Personal penalties end (imprisonment, disqualification).</div>
   <div class="fl-r t-blue">Pecuniary penalties and civil liability <b>survive</b>, charged against the estate (Art. 108).</div></div></div></div>`);

V.prescribe=()=>fig("Prescription to scale. The crime looks at the penalty the law <b>prescribes</b> (Art. 90); the penalty looks at the penalty actually <b>imposed</b> (Art. 92).",
 `<div class="vz-2 ps">`+`<div><div class="mono ps-h">Crimes (Art. 90)</div>`+scale({max:20,unit:"years",ticks:[0,5,10,15,20],rows:[
  {l:"Death, RP, RT",a:0,b:20,tone:"r",v:"20 yrs"},{l:"Other afflictive",a:0,b:15,tone:"r",v:"15 yrs"},{l:"Correctional",a:0,b:10,tone:"y",v:"10 yrs"},{l:"Arresto mayor",a:0,b:5,tone:"y",v:"5 yrs"},
  {l:"Libel",a:0,b:1,tone:"b",v:"1 yr"},{l:"Oral defamation",a:0,b:.5,tone:"b",v:"6 mos"},{l:"Light offenses",a:0,b:2/12,tone:"g",v:"2 mos"}]})+`</div>`+
 `<div><div class="mono ps-h">Penalties (Art. 92)</div>`+scale({max:20,unit:"years",ticks:[0,5,10,15,20],rows:[
  {l:"Death, RP",a:0,b:20,tone:"r",v:"20 yrs"},{l:"Other afflictive",a:0,b:15,tone:"r",v:"15 yrs"},{l:"Correctional",a:0,b:10,tone:"y",v:"10 yrs"},{l:"Arresto mayor",a:0,b:5,tone:"y",v:"5 yrs"},{l:"Light",a:0,b:1,tone:"g",v:"1 yr"}]})+`</div></div>
 <div class="vz-note">Watch reclusion temporal: as a <b>crime</b> it prescribes in 20 years; as a <b>penalty</b> it is “other afflictive,” 15 years. Light offenses take 2 months; light penalties take 1 year.</div>`);

V.gcta=()=>fig("Good conduct time allowance for each month of good behavior (Art. 97, as amended by RA 10592), to scale against a 30-day month.",
 scale({max:45,unit:"days",ticks:[0,5,10,15,20,25,30,35,40,45],rows:[
  {l:"Years 1–2",a:0,b:20,tone:"g",v:"20 days"},{l:"Years 3–5",a:0,b:23,tone:"g",v:"23 days"},{l:"Years 6–10",a:0,b:25,tone:"g",v:"25 days"},{l:"Year 11 onward",a:0,b:30,tone:"g",v:"30 days"},
  {l:"Study, teaching, mentoring",a:0,b:15,tone:"b",v:"+15 days, at any time"}]})+
 `<div class="vz-note" style="text-align:center">Ten years of good behavior earn 2 × 240 + 3 × 276 + 5 × 300 = <b>2,808 days</b> (about 7.7 years), before any study credit. Once granted, the allowance cannot be revoked (Art. 99).</div>`);

// ---------- Chapter 25 · civil liability ----------
V.art103=()=>fig("Two roads to the employer. Art. 103 runs through the employee's crime; Art. 2180 runs through the employer's own negligence.",
 `<div class="vz-2">${box("Art. 103 · subsidiary",`<ol class="rd"><li>Employer in an <b>industry</b></li><li>Employee commits a felony <b>in the discharge of his duties</b></li><li>Employee <b>convicted</b></li><li>Employee <b>insolvent</b> (writ returned unsatisfied)</li></ol><div class="rd-end">Employer pays the full amount, in the criminal case. <b>No diligence defense.</b></div>`,"t-gold")}
 ${box("Art. 2180 · primary",`<ol class="rd"><li>Employee's negligent act causes damage</li><li>Presumed negligence of the employer in selecting or supervising</li><li>Separate civil action (quasi-delict)</li></ol><div class="rd-end">Employer pays directly. <b>Diligence of a good father of a family is a complete defense.</b></div>`,"t-blue")}</div>
 <div class="vz-note" style="text-align:center">The offended party may take either road, but cannot recover twice.</div>`);

V.whopays=()=>fig("Who pays, and in what order (Arts. 109–110).",
 `<div class="wp">${[["Principals","Largest quota",88,"t-red"],["Accomplices","Smaller quota",60,"t-gold"],["Accessories","Smallest quota",36,"t-blue"]].map(([n,q,h,t],i)=>
  `<div class="wp-c"><div class="wp-b ${t}" style="height:${h}px"><span>${q}</span></div><b>${n}</b><small>solidary within the class</small><div class="wp-o">${i+1}</div></div>`).join("")}</div>
  <div class="vz-note" style="text-align:center">If a class cannot pay its quota, the others answer <b>subsidiarily</b>, in order: first the principals' property, then the accomplices', lastly the accessories'. Whoever pays more than his share may recover from the rest.</div>`);

return V;})());
