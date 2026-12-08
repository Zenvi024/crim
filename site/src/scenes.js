// Stick-figure scenes. Colors carry meaning: red = aggressor or offender, green = defender or the protected
// person, gold = a third party, blue = the State (police, court), grey = bystanders and victims.
Object.assign(window.VIZ,(function(){
const C={ink:"var(--ink)",g:"var(--pri)",r:"var(--red)",y:"var(--gold)",m:"var(--mute)",b:"var(--blue)"};
const rad=d=>d*Math.PI/180,r1=n=>Math.round(n*10)/10;
const pt=(p,L,a)=>[r1(p[0]+L*Math.sin(rad(a))),r1(p[1]+L*Math.cos(rad(a)))];
const P=p=>p.join(" ");

// ---------- faces: brows, eyes, mouth and extras, assembled into named expressions ----------
const EXPR={
 mad:{b:"angry",e:"dot",m:"teeth",x:["vein"]}, shout:{b:"angry",e:"dot",m:"shout"}, fear:{b:"worried",e:"wide",m:"wavy",x:["sweat"]},
 shock:{b:"raised",e:"wide",m:"o"}, calm:{e:"dot",m:"smile"}, happy:{e:"arc",m:"grin",x:["blush"]}, firm:{b:"flat",e:"dot",m:"flat"},
 sly:{b:"sly",e:"slit",m:"smirk"}, sad:{b:"worried",e:"dot",m:"frown",x:["tears"]}, worried:{b:"worried",e:"dot",m:"wavy",x:["sweat"]},
 sleep:{e:"shut",m:"o",x:["zzz"]}, hurt:{b:"worried",e:"x",m:"wavy"}, smug:{b:"raised",e:"slit",m:"smirk"}, think:{b:"raised",e:"up",m:"flat",x:["q"]},
 blank:{e:"dot",m:"flat"}, dead:{e:"x",m:"flat"}};
function face(N,hr,f,col,ex,s){
  const E=typeof ex==="string"?EXPR[ex]||EXPR.blank:ex;if(!E)return"";
  const cx=N[0]+2.4*s*f,ey=N[1]-1.6*s,L=cx-4.2*s,R=cx+4.2*s,sw=1.7*s,my=N[1]+5.2*s;let g="";
  const ln=(d,w=sw)=>`<path d="${d}" fill="none" stroke="${col}" stroke-width="${r1(w)}" stroke-linecap="round" stroke-linejoin="round"/>`;
  // brows
  const by=ey-4.2*s;
  if(E.b==="angry")g+=ln(`M${r1(L-2.6*s)} ${r1(by-1.4*s)} L${r1(L+2.2*s)} ${r1(by+1.2*s)} M${r1(R+2.6*s)} ${r1(by-1.4*s)} L${r1(R-2.2*s)} ${r1(by+1.2*s)}`,2*s);
  if(E.b==="worried")g+=ln(`M${r1(L-2.4*s)} ${r1(by+.8*s)} L${r1(L+2.2*s)} ${r1(by-1.4*s)} M${r1(R+2.4*s)} ${r1(by+.8*s)} L${r1(R-2.2*s)} ${r1(by-1.4*s)}`,1.8*s);
  if(E.b==="raised")g+=ln(`M${r1(L-2.4*s)} ${r1(by-.6*s)} q${r1(2.4*s)} ${r1(-2.4*s)} ${r1(4.8*s)} 0 M${r1(R-2.4*s)} ${r1(by-.6*s)} q${r1(2.4*s)} ${r1(-2.4*s)} ${r1(4.8*s)} 0`,1.6*s);
  if(E.b==="flat")g+=ln(`M${r1(L-2.4*s)} ${r1(by)} h${r1(4.6*s)} M${r1(R-2.2*s)} ${r1(by)} h${r1(4.6*s)}`,1.8*s);
  if(E.b==="sly")g+=ln(`M${r1(L-2.4*s)} ${r1(by+.6*s)} h${r1(4.6*s)} M${r1(R-2.4*s)} ${r1(by-.4*s)} q${r1(2.4*s)} ${r1(-2.6*s)} ${r1(4.8*s)} 0`,1.7*s);
  // eyes
  [L,R].forEach(x=>{
    if(E.e==="dot")g+=`<circle cx="${r1(x)}" cy="${r1(ey)}" r="${r1(1.6*s)}" fill="${col}"/>`;
    if(E.e==="up")g+=`<circle cx="${r1(x+.6*s*f)}" cy="${r1(ey-1*s)}" r="${r1(1.5*s)}" fill="${col}"/>`;
    if(E.e==="wide")g+=`<circle cx="${r1(x)}" cy="${r1(ey)}" r="${r1(2.8*s)}" fill="var(--paper)" stroke="${col}" stroke-width="${r1(1.2*s)}"/><circle cx="${r1(x+.5*s*f)}" cy="${r1(ey+.3*s)}" r="${r1(1.1*s)}" fill="${col}"/>`;
    if(E.e==="arc")g+=ln(`M${r1(x-2*s)} ${r1(ey+.8*s)} q${r1(2*s)} ${r1(-3*s)} ${r1(4*s)} 0`);
    if(E.e==="shut")g+=ln(`M${r1(x-2*s)} ${r1(ey-.4*s)} q${r1(2*s)} ${r1(2.4*s)} ${r1(4*s)} 0`);
    if(E.e==="slit")g+=ln(`M${r1(x-2.2*s)} ${r1(ey)} h${r1(4.4*s)}`,1.9*s);
    if(E.e==="x")g+=ln(`M${r1(x-1.8*s)} ${r1(ey-1.8*s)} l${r1(3.6*s)} ${r1(3.6*s)} M${r1(x+1.8*s)} ${r1(ey-1.8*s)} l${r1(-3.6*s)} ${r1(3.6*s)}`,1.4*s);
  });
  // mouth
  const mx=cx-3.4*s,mw=6.8*s;
  if(E.m==="smile")g+=ln(`M${r1(mx)} ${r1(my-.6*s)} q${r1(mw/2)} ${r1(3.4*s)} ${r1(mw)} 0`);
  if(E.m==="grin")g+=`<path d="M${r1(mx)} ${r1(my-1*s)} h${r1(mw)} q${r1(-mw/2)} ${r1(6*s)} ${r1(-mw)} 0z" fill="${col}"/>`;
  if(E.m==="frown")g+=ln(`M${r1(mx)} ${r1(my+1.6*s)} q${r1(mw/2)} ${r1(-3.4*s)} ${r1(mw)} 0`);
  if(E.m==="flat")g+=ln(`M${r1(mx+.6*s)} ${r1(my+.4*s)} h${r1(mw-1.2*s)}`);
  if(E.m==="smirk")g+=ln(`M${r1(mx+.6*s)} ${r1(my+.6*s)} q${r1(mw*.45)} ${r1(1*s)} ${r1(mw-.6*s)} ${r1(-2.2*s)}`);
  if(E.m==="o")g+=`<ellipse cx="${r1(cx)}" cy="${r1(my+.8*s)}" rx="${r1(1.7*s)}" ry="${r1(2.1*s)}" fill="none" stroke="${col}" stroke-width="${r1(1.4*s)}"/>`;
  if(E.m==="shout")g+=`<ellipse cx="${r1(cx)}" cy="${r1(my+1.2*s)}" rx="${r1(3.2*s)}" ry="${r1(3*s)}" fill="${col}"/><path d="M${r1(cx-2*s)} ${r1(my+2.8*s)} q${r1(2*s)} ${r1(-1.6*s)} ${r1(4*s)} 0" fill="var(--red-s)"/>`;
  if(E.m==="wavy")g+=ln(`M${r1(mx)} ${r1(my+.8*s)} q${r1(mw/4)} ${r1(-2*s)} ${r1(mw/2)} 0 q${r1(mw/4)} ${r1(2*s)} ${r1(mw/2)} 0`,1.5*s);
  if(E.m==="teeth")g+=`<rect x="${r1(mx)}" y="${r1(my-1.2*s)}" width="${r1(mw)}" height="${r1(3.8*s)}" rx="${r1(1*s)}" fill="var(--paper)" stroke="${col}" stroke-width="${r1(1.3*s)}"/><path d="M${r1(mx)} ${r1(my+.7*s)} h${r1(mw)} M${r1(mx+mw/3)} ${r1(my-1.2*s)} v${r1(3.8*s)} M${r1(mx+mw*2/3)} ${r1(my-1.2*s)} v${r1(3.8*s)}" stroke="${col}" stroke-width="${r1(.9*s)}"/>`;
  // extras
  (E.x||[]).forEach(k=>{
    if(k==="sweat")g+=`<path d="M${r1(N[0]-f*hr*.95)} ${r1(N[1]-hr*.5)} q${r1(-2*s*f)} ${r1(3.6*s)} 0 ${r1(4.6*s)} q${r1(2*s*f)} ${r1(-1*s)} 0 ${r1(-4.6*s)}z" fill="var(--blue)" opacity=".75"/>`;
    if(k==="vein")g+=ln(`M${r1(N[0]+f*hr*.55)} ${r1(N[1]-hr*.95)} l${r1(2*s)} ${r1(2*s)} M${r1(N[0]+f*hr*.55+3*s)} ${r1(N[1]-hr*.95)} l${r1(-2*s)} ${r1(2*s)}`,1.4*s).replace(col,"var(--red)").replace(col,"var(--red)");
    if(k==="tears")g+=`<path d="M${r1(R)} ${r1(ey+2*s)} q${r1(-1*s)} ${r1(3*s)} 0 ${r1(4*s)} q${r1(1*s)} ${r1(-1*s)} 0 ${r1(-4*s)}z" fill="var(--blue)" opacity=".75"/>`;
    if(k==="blush")g+=`<ellipse cx="${r1(L-.8*s)}" cy="${r1(my-1.6*s)}" rx="${r1(2*s)}" ry="${r1(1.1*s)}" fill="var(--red)" opacity=".3"/><ellipse cx="${r1(R+.8*s)}" cy="${r1(my-1.6*s)}" rx="${r1(2*s)}" ry="${r1(1.1*s)}" fill="var(--red)" opacity=".3"/>`;
    if(k==="zzz")g+=`<text x="${r1(N[0]+hr*1.1*f)}" y="${r1(N[1]-hr*1.2)}" font-family="Libre Franklin,sans-serif" font-weight="700" font-size="${r1(9*s)}" fill="var(--blue)" text-anchor="middle">z<tspan font-size="${r1(6*s)}" dy="${r1(-4*s)}">z</tspan></text>`;
    if(k==="q")g+=`<text x="${r1(N[0]+hr*1.3*f)}" y="${r1(N[1]-hr*1.1)}" font-family="Spectral,serif" font-weight="700" font-size="${r1(11*s)}" fill="var(--blue)" text-anchor="middle">?</text>`;
  });
  return g;
}

// ---------- the figure ----------
// angles in degrees: 0 = straight down, 90 = pointing right, 180 = up, -90 = pointing left. lean > 0 tilts the torso right.
function guy(o){
  const s=(o.s||1)*1.38,col=o.c||C.ink,lean=o.lean||0,f=o.dir||1;
  const legs=o.legs||[[-10,-4],[10,4]],arms=o.arms||[[-18,-8],[18,8]];
  const th=22*s,sh=23*s,ua=16*s,fa=15*s,tor=34*s,hr=14.5*s,sw=3.8*s;
  let low=0;const H0=[0,0];
  const kf=legs.map(l=>{const k=pt(H0,th,l[0]),ft=pt(k,sh,l[1]);low=Math.max(low,ft[1]);return[k,ft];});
  const dx=o.x,dy=o.y-low,T=p=>[r1(p[0]+dx),r1(p[1]+dy)];
  const H=T(H0),S=pt(H,tor,180-lean),N=pt(S,hr+2.4*s,180-lean*1.15+(o.tilt||0));
  let g="";
  // clothing hint: a tunic around the torso (and a skirt if asked)
  const w1=8.5*s,w2=7*s,nx=Math.cos(rad(lean)),ny=Math.sin(rad(lean));
  g+=`<path d="M${r1(S[0]-w1*nx)} ${r1(S[1]-w1*ny)} L${r1(S[0]+w1*nx)} ${r1(S[1]+w1*ny)} L${r1(H[0]+w2*nx)} ${r1(H[1]+w2*ny+2*s)} L${r1(H[0]-w2*nx)} ${r1(H[1]-w2*ny+2*s)} Z" fill="${o.shirt||col}" opacity="${o.shirt?.85:.16}" stroke-linejoin="round"/>`;
  if(o.dress)g+=`<path d="M${r1(H[0]-7*s)} ${r1(H[1]-2*s)} L${r1(H[0]+7*s)} ${r1(H[1]-2*s)} L${r1(H[0]+15*s)} ${r1(H[1]+22*s)} L${r1(H[0]-15*s)} ${r1(H[1]+22*s)} Z" fill="${col}" opacity=".22" stroke="${col}" stroke-width="${r1(1.6*s)}" stroke-linejoin="round"/>`;
  let d=`M${P(H)} L${P(S)}`;
  kf.forEach(([k,ft])=>{d+=` M${P(H)} L${P(T(k))} L${P(T(ft))}`;});
  const hands=arms.map(a=>{const e=pt(S,ua,a[0]),h=pt(e,fa,a[1]);d+=` M${P(S)} L${P(e)} L${P(h)}`;return h;});
  g+=`<path d="${d}" fill="none" stroke="${col}" stroke-width="${r1(sw)}" stroke-linecap="round" stroke-linejoin="round"/>`;
  // shoes and hands
  kf.forEach(([,ft])=>{const F=T(ft);g+=`<path d="M${r1(F[0]-1.5*s*f)} ${F[1]} h${r1(8*s*f)}" stroke="${col}" stroke-width="${r1(4.4*s)}" stroke-linecap="round"/>`;});
  hands.forEach(h=>{if(!o.noHands)g+=`<circle cx="${h[0]}" cy="${h[1]}" r="${r1(2.7*s)}" fill="${col}"/>`;});
  // hair behind the head
  const hair=o.hair===undefined?"short":o.hair;
  if(hair==="long")g+=`<path d="M${r1(N[0]-hr-1.5*s)} ${r1(N[1]+hr*1.25)} C${r1(N[0]-hr-5*s)} ${r1(N[1]-hr*1.9)} ${r1(N[0]+hr+5*s)} ${r1(N[1]-hr*1.9)} ${r1(N[0]+hr+1.5*s)} ${r1(N[1]+hr*1.25)} Z" fill="${col}"/>`;
  if(hair==="bun")g+=`<circle cx="${r1(N[0]-f*hr*.75)}" cy="${r1(N[1]-hr*.95)}" r="${r1(4.6*s)}" fill="${col}"/>`;
  g+=`<circle cx="${N[0]}" cy="${N[1]}" r="${r1(hr)}" fill="var(--paper)" stroke="${col}" stroke-width="${r1(sw)}"/>`;
  if(hair==="short")g+=`<path d="M${r1(N[0]-hr*.92)} ${r1(N[1]-hr*.3)} Q${r1(N[0]-hr*.6)} ${r1(N[1]-hr*1.45)} ${r1(N[0]+hr*.2)} ${r1(N[1]-hr*1.12)} Q${r1(N[0]+hr*.75)} ${r1(N[1]-hr*1.3)} ${r1(N[0]+hr*.95)} ${r1(N[1]-hr*.25)}" fill="${col}" stroke="${col}" stroke-width="${r1(2*s)}" stroke-linejoin="round"/>`;
  if(hair==="long")g+=`<path d="M${r1(N[0]-hr)} ${r1(N[1]-hr*.1)} Q${r1(N[0]-hr*.2)} ${r1(N[1]-hr*1.5)} ${r1(N[0]+hr)} ${r1(N[1]-hr*.1)} Q${r1(N[0]+hr*.1)} ${r1(N[1]-hr*.75)} ${r1(N[0]-hr)} ${r1(N[1]-hr*.1)}Z" fill="${col}"/>`;
  if(hair==="cap")g+=`<path d="M${r1(N[0]-hr*1.02)} ${r1(N[1]-hr*.25)} Q${r1(N[0])} ${r1(N[1]-hr*1.75)} ${r1(N[0]+hr*1.02)} ${r1(N[1]-hr*.25)} Z" fill="var(--blue)" stroke="${col}" stroke-width="${r1(1.6*s)}"/><path d="M${r1(N[0]+f*hr*.2)} ${r1(N[1]-hr*.3)} h${r1(f*hr*1.25)}" stroke="${col}" stroke-width="${r1(3*s)}" stroke-linecap="round"/><circle cx="${N[0]}" cy="${r1(N[1]-hr*.9)}" r="${r1(1.8*s)}" fill="var(--gold)"/>`;
  if(hair==="judge")g+=`<path d="M${r1(N[0]-hr*1.1)} ${r1(N[1]+hr*.6)} Q${r1(N[0]-hr*1.4)} ${r1(N[1]-hr*1.7)} ${r1(N[0])} ${r1(N[1]-hr*1.4)} Q${r1(N[0]+hr*1.4)} ${r1(N[1]-hr*1.7)} ${r1(N[0]+hr*1.1)} ${r1(N[1]+hr*.6)}" fill="none" stroke="${col}" stroke-width="${r1(3*s)}" stroke-linecap="round"/>`;
  g+=face(N,hr,f,col,o.face||"blank",s*1.3);
  return{svg:g,hands,head:N,hip:H,sh:S,hr};
}

// ---------- props and scenery ----------
const ground=(y=262,w=400)=>`<path d="M0 ${y} H${w}" stroke="var(--line)" stroke-width="3"/>`;
const blade=(h,a,L=30,col="var(--mute)")=>{const e=pt(h,L,a),b1=pt(h,4,a+90),b2=pt(h,4,a-90),g1=pt(h,-9,a);return `<path d="M${P(g1)} L${P(h)}" stroke="var(--ink)" stroke-width="5" stroke-linecap="round"/><path d="M${P(b1)} L${P(e)} L${P(b2)} Z" fill="${col}" stroke="var(--ink)" stroke-width="1.6" stroke-linejoin="round"/>`;};
const gun=(h,a)=>{const e=pt(h,26,a),g=pt(h,10,a+90*(a>0?1:-1)+180);return `<path d="M${P(h)} L${P(e)}" stroke="var(--ink)" stroke-width="7" stroke-linecap="round"/><path d="M${P(h)} L${P(pt(h,11,a>0?a+90:a-90))}" stroke="var(--ink)" stroke-width="6" stroke-linecap="round"/>`;};
const stick=(h,a,L=70)=>`<path d="M${P(pt(h,L*.3,a+180))} L${P(pt(h,L*.7,a))}" stroke="var(--gold)" stroke-width="6" stroke-linecap="round"/>`;
const lines=(x,y,n=3,col="var(--red)",dir=1)=>{let s="";for(let i=0;i<n;i++)s+=`<path d="M${x} ${y+i*10} h${dir*(-16+i*4)}" stroke="${col}" stroke-width="3" stroke-linecap="round"/>`;return s;};
const burst=(x,y,r,col="var(--gold)")=>{let p="";for(let i=0;i<16;i++){const rr=i%2?r*.5:r,a=i*Math.PI/8;p+=(i?"L":"M")+r1(x+rr*Math.cos(a))+" "+r1(y+rr*Math.sin(a));}return `<path d="${p}Z" fill="${col}" opacity=".85"/>`;};
const bubble=(x,y,txt,tail=-1,o={})=>{const w=o.w||Math.max(44,txt.replace(/<[^>]+>/g,"").length*(o.fs||15)*.56+26),fs=o.fs||15;return `<g><rect x="${x}" y="${y}" width="${r1(w)}" height="32" rx="16" fill="var(--paper)" stroke="var(--ink)" stroke-width="2.4"/><path d="M${r1(x+w/2+tail*6)} ${y+31} l${tail*10} 12 l${-tail*2} -12" fill="var(--paper)" stroke="var(--ink)" stroke-width="2.4" stroke-linejoin="round"/><text x="${r1(x+w/2)}" y="${y+21.5}" text-anchor="middle" font-family="Libre Franklin,sans-serif" font-weight="700" font-size="${fs}" fill="var(--ink)">${txt}</text></g>`;};
const thought=(x,y,txt,o={})=>{const w=o.w||Math.max(50,txt.length*8+26);return `<g><ellipse cx="${r1(x+w/2)}" cy="${y+18}" rx="${r1(w/2)}" ry="20" fill="var(--paper)" stroke="var(--ink)" stroke-width="2" stroke-dasharray="4 3"/><circle cx="${r1(x+w/2-(o.t||-1)*18)}" cy="${y+46}" r="5" fill="var(--paper)" stroke="var(--ink)" stroke-width="2"/><circle cx="${r1(x+w/2-(o.t||-1)*26)}" cy="${y+58}" r="3" fill="var(--paper)" stroke="var(--ink)" stroke-width="2"/><text x="${r1(x+w/2)}" y="${y+23}" text-anchor="middle" font-family="Libre Franklin,sans-serif" font-weight="600" font-size="${o.fs||14}" fill="var(--ink)">${txt}</text></g>`;};
const label=(x,y,txt,col="var(--mute)",fs=13,anchor="middle")=>`<text x="${x}" y="${y}" text-anchor="${anchor}" font-family="Libre Franklin,sans-serif" font-weight="700" font-size="${fs}" fill="${col}">${txt}</text>`;
const num=(x,y,n,col="var(--red)")=>`<circle cx="${x}" cy="${y}" r="13" fill="${col}"/>${label(x,y+5,n,"var(--paper)",15)}`;
const fallen=(x,y,col="var(--mute)",f=1)=>`<g fill="none" stroke="${col}" stroke-width="4.5" stroke-linecap="round" stroke-linejoin="round"><path d="M${x-22*f} ${y-7} L${x+18*f} ${y-5} L${x+42*f} ${y-15} M${x+18*f} ${y-5} L${x+44*f} ${y-1} M${x-12*f} ${y-7} L${x-2*f} ${y-22} M${x-8*f} ${y-6} L${x+6*f} ${y}"/><circle cx="${x-34*f}" cy="${y-10}" r="12" fill="var(--paper)"/><path d="M${x-38*f} ${y-14} l5 5 m0 -5 l-5 5 M${x-30*f} ${y-14} l5 5 m0 -5 l-5 5" stroke-width="2"/></g>`;
const cross=(x,y,r=34)=>`<g stroke="var(--red)" stroke-width="7" stroke-linecap="round" opacity=".9"><path d="M${x-r} ${y-r} L${x+r} ${y+r} M${x+r} ${y-r} L${x-r} ${y+r}"/></g>`;
const check=(x,y,col="var(--pri)")=>`<path d="M${x-16} ${y} l11 12 l22 -26" fill="none" stroke="${col}" stroke-width="7" stroke-linecap="round" stroke-linejoin="round"/>`;
const house=(x,y,w=130,h=110,o={})=>`<path d="M${x} ${y} V${y-h} L${x+w/2} ${y-h-46} L${x+w} ${y-h} V${y} Z" fill="${o.fill||"var(--paper)"}" stroke="var(--ink)" stroke-width="3" stroke-linejoin="round"/>${o.door!==false?`<rect x="${x+w*.38}" y="${y-62}" width="${w*.24}" height="62" fill="var(--bg)" stroke="var(--ink)" stroke-width="2.5"/>`:""}`;
const flame=(x,y,sz=1)=>`<path d="M${x} ${y} c${-18*sz} ${-10*sz} ${-14*sz} ${-34*sz} ${2*sz} ${-52*sz} c${-2*sz} ${14*sz} ${12*sz} ${16*sz} ${10*sz} ${2*sz} c${12*sz} ${12*sz} ${16*sz} ${36*sz} ${-12*sz} ${50*sz}z" fill="var(--red)" opacity=".85"/><path d="M${x} ${y-4*sz} c${-8*sz} ${-6*sz} ${-6*sz} ${-18*sz} ${2*sz} ${-26*sz} c${2*sz} ${10*sz} ${10*sz} ${12*sz} ${-2*sz} ${26*sz}z" fill="var(--gold)"/>`;
const bench=(x,y,w=120)=>`<rect x="${x}" y="${y}" width="${w}" height="${262-y}" rx="4" fill="var(--blue-s)" stroke="var(--ink)" stroke-width="3"/><path d="M${x-6} ${y} h${w+12}" stroke="var(--ink)" stroke-width="5" stroke-linecap="round"/>`;
const doc=(x,y,txt,col="var(--ink)",w=86)=>`<g><rect x="${x}" y="${y}" width="${w}" height="${w*1.2}" rx="4" fill="var(--paper)" stroke="${col}" stroke-width="2.5"/>${[0,1,2,3].map(i=>`<path d="M${x+12} ${y+34+i*14} h${w-24}" stroke="var(--line)" stroke-width="3"/>`).join("")}${label(x+w/2,y+22,txt,col,12)}</g>`;
const stamp=(x,y,txt,col="var(--red)",rot=-12)=>`<g transform="rotate(${rot} ${x} ${y})"><rect x="${x-txt.length*5.6-10}" y="${y-16}" width="${txt.length*11.2+20}" height="32" rx="5" fill="none" stroke="${col}" stroke-width="3.5"/>${label(x,y+6,txt,col,17)}</g>`;
const svg=(inner,alt)=>`<svg viewBox="0 0 400 300" role="img" aria-label="${alt}">${inner}</svg>`;
const panel=(inner,alt,cap,tone="")=>`<div class="sc-p ${tone}">${svg(inner,alt)}<div class="sc-cap">${cap}</div></div>`;
const strip=(title,panels,note)=>`<figure class="vz sc"><div class="sc-t"><span class="mono">Scene</span> ${title}</div><div class="sc-strip sc-${panels.length}">${panels.join("")}</div>${note?`<figcaption>${note}</figcaption>`:""}</figure>`;
const V={};

// ===================== MIDTERM CHAPTERS =====================
// Art. 3 · mistake of fact (Ah Chong)
V.sc_ahchong=()=>{
  let a=`<rect x="0" y="0" width="400" height="300" fill="var(--ink)" opacity=".1"/>${ground()}<rect x="250" y="96" width="70" height="166" fill="var(--bg)" stroke="var(--ink)" stroke-width="3"/><path d="M232 230 h40 M240 230 v32 M266 230 v32" stroke="var(--gold)" stroke-width="5" stroke-linecap="round"/>${lines(330,140,3,"var(--mute)",-1)}`;
  const ac=guy({x:110,y:262,c:C.g,face:"fear",lean:-4,arms:[[60,120],[40,10]],legs:[[-14,-6],[12,6]]});
  a+=ac.svg+blade(ac.hands[0],120,26)+bubble(30,32,"Who is there?",1)+label(300,84,"BANG! BANG!","var(--mute)",13);
  let b=`<rect x="0" y="0" width="400" height="300" fill="var(--ink)" opacity=".1"/>${ground()}`;
  const ac2=guy({x:150,y:262,c:C.g,face:"shout",lean:8,arms:[[110,95],[40,20]],legs:[[-22,-8],[20,10]]});
  b+=ac2.svg+blade(ac2.hands[0],95,28)+bubble(20,26,"If you enter, I will kill you!",1,{fs:13});
  b+=`<g opacity=".55">${guy({x:300,y:262,c:C.m,hair:"short",face:"blank",dir:-1,arms:[[-100,-110],[-60,-40]],legs:[[-10,-4],[10,4]]}).svg}</g>${label(300,96,"?","var(--mute)",26)}`;
  let c=`${ground()}<circle cx="340" cy="52" r="20" fill="var(--gold-s)" stroke="var(--gold)" stroke-width="2.5"/>`;
  const ac3=guy({x:110,y:262,c:C.g,face:"sad",lean:16,arms:[[140,170],[110,150]],legs:[[-30,-80],[20,-70]]});
  c+=ac3.svg+fallen(250,262,C.m,-1)+`<rect x="150" y="226" width="34" height="20" rx="4" fill="var(--paper)" stroke="var(--blue)" stroke-width="2.5"/><path d="M160 236 h14 M167 229 v14" stroke="var(--red)" stroke-width="3"/>`;
  return strip("<i>Ah Chong</i>: the roommate “robber”",[
   panel(a,"A dark room; someone forces the door; Ah Chong, frightened, grabs a knife","<b>The facts as he saw them</b>A dark room, past robberies nearby, and someone forcing the door. He calls out twice, “Who is there?” No answer.","t-green"),
   panel(b,"Ah Chong shouts a warning into the dark at a shadowy figure","<b>Acting on the mistake</b>He warns the intruder, is struck by the chair, thinks he is attacked, and strikes with the knife."),
   panel(c,"In the moonlight, Ah Chong kneels by his dying roommate with bandages","<b>Acquitted: mistake of fact</b>It was his roommate Pascual. Had the facts been as he believed, he would have acted in self-defense, and he was not at fault in believing them.","t-gold")]);
};

// Art. 4(1) · the three situations
V.sc_art4=()=>{
  let a=ground(),b=ground(),c=ground();
  const o1=guy({x:80,y:262,c:C.r,face:"mad",lean:6,arms:[[100,92],[30,10]],legs:[[-16,-6],[14,6]]});
  a+=o1.svg+gun(o1.hands[0],92)+`<path d="M${o1.hands[0][0]+30} ${o1.hands[0][1]} H300" stroke="var(--mute)" stroke-width="2.5" stroke-dasharray="5 6"/>`;
  a+=guy({x:320,y:262,c:C.m,face:"shock",dir:-1,arms:[[-30,-10],[30,10]]}).svg+thought(150,24,"That's Ben!",{t:1})+label(320,90,"Carl","var(--mute)",14);
  const o2=guy({x:70,y:262,c:C.r,face:"mad",lean:6,arms:[[100,92],[30,10]],legs:[[-16,-6],[14,6]]});
  b+=o2.svg+gun(o2.hands[0],92)+`<path d="M${o2.hands[0][0]+30} ${o2.hands[0][1]} Q220 ${o2.hands[0][1]-2} 330 150" stroke="var(--mute)" stroke-width="2.5" stroke-dasharray="5 6" fill="none"/>`;
  b+=guy({x:240,y:262,c:C.m,s:.95,face:"shock",dir:-1,lean:-14,arms:[[-150,-170],[-120,-150]],legs:[[-22,-8],[16,6]]}).svg+label(240,98,"Ben ducks","var(--mute)",13);
  b+=guy({x:340,y:262,c:C.m,s:.9,face:"hurt",dir:-1,lean:-10,arms:[[-40,-20],[40,60]]}).svg+label(340,102,"Dan","var(--mute)",13);
  const o3=guy({x:120,y:262,c:C.r,face:"mad",lean:16,arms:[[110,80],[30,10]],legs:[[-22,-8],[20,10]]});
  c+=o3.svg+burst(o3.hands[0][0]+14,o3.hands[0][1],14,"var(--gold)")+fallen(270,262,C.m,-1)+label(268,206,"falls, hits his head","var(--mute)",13)+thought(160,24,"Just a punch…",{t:1});
  return strip("Art. 4(1): liable for a wrong different from the one intended",[
   panel(a,"An offender shoots at a man he mistakes for his enemy","<b>Error in personae</b>He shoots Carl, thinking he is Ben. Mistake in the identity of the victim.","t-red"),
   panel(b,"The intended victim ducks and the bullet hits a bystander","<b>Aberratio ictus</b>He aims at Ben, misses, and hits Dan. Mistake in the blow.","t-red"),
   panel(c,"A punch leads to a death no one intended","<b>Praeter intentionem</b>He meant only to injure, but the victim died: an injurious result greater than intended (a mitigating circumstance under Art. 13(3)).","t-gold")],
   "In all three, the offender was committing a felony, and the result was its direct, natural and logical consequence.");
};

// Art. 6 · the three stages
V.sc_stages=()=>{
  let a=ground(),b=ground(),c=ground();
  const o=x=>guy({x,y:262,c:C.r,face:"mad",lean:14,arms:[[110,100],[40,20]],legs:[[-22,-8],[20,10]]});
  const a1=o(100);a+=a1.svg+blade(a1.hands[0],100,30)+guy({x:280,y:262,c:C.b,hair:"cap",face:"firm",dir:-1,lean:-8,arms:[[-110,-100],[-70,-40]],legs:[[-18,-8],[14,6]]}).svg+`<path d="M212 128 l14 -10 M214 142 l18 -2" stroke="var(--gold)" stroke-width="3" stroke-linecap="round"/>`+label(300,86,"Police","var(--blue)",13);
  const b1=o(90);b+=b1.svg+blade(b1.hands[0],100,30)+guy({x:260,y:262,c:C.m,face:"hurt",dir:-1,lean:-18,arms:[[-60,-30],[20,60]],legs:[[-14,-6],[18,8]]}).svg;
  b+=`<g transform="translate(316 182)"><rect x="-26" y="-18" width="52" height="36" rx="6" fill="var(--paper)" stroke="var(--blue)" stroke-width="3"/><path d="M-10 0 h20 M0 -10 v20" stroke="var(--red)" stroke-width="5"/></g>`+label(318,150,"saved by a doctor","var(--blue)",12);
  c+=guy({x:90,y:262,c:C.r,face:"sly",arms:[[-20,-10],[30,10]]}).svg+fallen(260,262,C.m,-1);
  return strip("Art. 6: attempted, frustrated, consummated",[
   panel(a,"An attacker lunges with a knife but a police officer stops him","<b>Attempted</b>He begins by overt acts but is stopped by a cause other than his own desistance, before performing all the acts of execution.","t-gold"),
   panel(b,"The victim is stabbed and survives only because a doctor intervenes","<b>Frustrated</b>He performs <b>all</b> the acts of execution, a mortal wound, but death does not follow because of a cause independent of his will: timely medical help.","t-gold"),
   panel(c,"The victim lies dead","<b>Consummated</b>All the elements necessary for the felony are present.","t-red")]);
};

// Art. 6 · spontaneous desistance
V.sc_desist=()=>{
  let a=ground(),b=ground();
  const o=guy({x:120,y:262,c:C.r,face:"sad",lean:-6,arms:[[-30,-10],[50,20]],legs:[[-12,-6],[12,6]]});
  a+=o.svg+blade([o.hands[1][0]+6,262],80,22)+guy({x:290,y:262,c:C.m,face:"fear",dir:-1,arms:[[-150,-170],[-120,-150]]}).svg+thought(40,20,"I can't do this.",{t:-1});
  const o2=guy({x:110,y:262,c:C.r,face:"fear",lean:-14,arms:[[-150,-170],[-130,-160]],legs:[[-20,-8],[16,6]]});
  b+=o2.svg+guy({x:310,y:262,c:C.b,hair:"cap",face:"shout",dir:-1,arms:[[-100,-90],[-30,-10]],legs:[[-18,-8],[14,6]]}).svg+bubble(232,26,"Police!",1)+blade([200,262],85,22);
  return strip("Spontaneous desistance",[
   panel(a,"The offender lowers his knife on his own and walks away","<b>Spontaneous: not liable for the attempt</b>He stops of his own will before all acts of execution are done. He still answers for any crime already committed (e.g., threats or physical injuries).","t-green"),
   panel(b,"The offender drops the knife because the police arrive","<b>Not spontaneous: attempted</b>He stopped because the police came. Desistance must come from the offender, not from fear of capture.","t-red")]);
};

// Art. 11(1) · self-defense requisites
V.sc_selfdef=()=>{
  let a=ground(),b=ground(),c=ground();
  const ag=guy({x:110,y:262,c:C.r,lean:22,face:"mad",legs:[[-34,-8],[30,18]],arms:[[150,140],[60,40]]});
  a+=ag.svg+blade(ag.hands[0],150,28)+lines(56,110);
  a+=guy({x:300,y:262,c:C.g,lean:-14,face:"fear",dir:-1,legs:[[-20,-10],[18,8]],arms:[[-150,-170],[-120,-160]]}).svg+bubble(266,22,"!",-1);
  const ag2=guy({x:130,y:262,c:C.r,lean:18,face:"shout",legs:[[-30,-8],[26,14]],arms:[[120,100],[40,20]]});
  b+=ag2.svg+blade(ag2.hands[0],100,28);
  const df2=guy({x:270,y:262,c:C.g,lean:-10,face:"firm",dir:-1,legs:[[-24,-10],[16,6]],arms:[[-110,-150],[-80,-120]]});
  b+=df2.svg+stick(df2.hands[0],-150,64)+burst(200,118,14);
  c+=guy({x:100,y:262,c:C.g,face:"calm",arms:[[-14,-6],[14,6]]}).svg;
  const ag3=guy({x:300,y:262,c:C.r,lean:-10,face:"mad",dir:-1,legs:[[-28,-10],[22,10]],arms:[[-100,-120],[40,10]]});
  c+=ag3.svg+bubble(232,22,"#@%&!",1)+bubble(56,40,"…",1);
  return strip("Self-defense in three panels",[
   panel(a,"An attacker lunges with a knife at a frightened defender","<b>1 · Unlawful aggression</b>Ben lunges with a knife: an actual, imminent attack on Al's life. Without it there is no self-defense, complete or incomplete.","t-red"),
   panel(b,"The defender parries the knife with a stick","<b>2 · Reasonable necessity of the means</b>Al parries with a stick. The test is what a person in his place would reasonably use in the moment, not equality of weapons.","t-green"),
   panel(c,"Before the attack, the calm defender says nothing while the angry attacker approaches","<b>3 · Lack of sufficient provocation</b>Before any of it, Al said and did nothing to provoke Ben. Provocation, if any, must not come from the defender.","t-gold")]);
};

// Art. 11(1) · when aggression ends
V.sc_aggends=()=>{
  let a=ground(),b=ground();
  const ag=guy({x:290,y:262,c:C.r,face:"fear",dir:1,lean:14,legs:[[-30,-12],[34,20]],arms:[[120,90],[-70,-40]]});
  a+=ag.svg+lines(240,120,3,"var(--mute)")+blade([170,262],80,24);
  a+=guy({x:100,y:262,c:C.g,face:"firm",arms:[[-20,-10],[40,20]]}).svg+label(170,240,"dropped","var(--mute)",12);
  const df=guy({x:200,y:262,c:C.g,face:"mad",lean:20,arms:[[130,110],[50,30]],legs:[[-26,-8],[24,12]]});
  b+=df.svg+blade(df.hands[0],110,28)+fallen(330,262,C.r,-1);
  return strip("When unlawful aggression ends",[
   panel(a,"The disarmed aggressor runs away","<b>The aggression has ceased</b>Ben is disarmed and flees. There is nothing left to repel.","t-green"),
   panel(b,"The defender chases and stabs the fleeing aggressor","<b>Retaliation, not defense</b>Al pursues and stabs him. Unlawful aggression must still exist when the defender acts; afterward it is revenge.","t-red")]);
};

// Art. 11(4) · state of necessity
V.sc_necessity=()=>{
  let a=ground(),b=ground();
  a+=house(30,262,110,100)+flame(84,170,1.2)+flame(60,190,.8)+house(250,262,120,100,{fill:"var(--gold-s)"});
  a+=guy({x:200,y:262,c:C.g,face:"worried",arms:[[150,170],[-40,-20]]}).svg+label(310,100,"Dodong's hut","var(--ink)",13);
  b+=house(30,262,110,100)+flame(84,170,1.2)+`<path d="M246 262 l30 -40 l36 24 l30 -30 l26 46 Z" fill="var(--gold-s)" stroke="var(--ink)" stroke-width="3" stroke-linejoin="round"/>`;
  const g1=guy({x:200,y:262,c:C.g,face:"firm",lean:10,arms:[[120,100],[100,80]],legs:[[-20,-8],[18,8]]});
  b+=g1.svg+`<path d="M${g1.hands[0][0]} ${g1.hands[0][1]} l50 40" stroke="var(--gold)" stroke-width="6" stroke-linecap="round"/>`;
  b+=house(330,262,64,70,{door:false})+check(362,170)+label(362,140,"saved","var(--pri)",12);
  return strip("State of necessity (Art. 11(4))",[
   panel(a,"A fire spreads toward a row of houses","<b>An evil that actually exists</b>Fire is spreading toward the row of houses.","t-red"),
   panel(b,"Neighbors pull down one hut to stop the fire and save the rest","<b>A lesser injury to avoid a greater one</b>They pull down Dodong's hut to stop the fire. Justified, but the owners <b>benefited</b> must pay Dodong in proportion to their benefit (Art. 101).","t-green")]);
};

// ===================== FINALS CHAPTERS =====================
// Art. 12(4) · accident vs. negligence
V.sc_accident=()=>{
  let a=ground(),b=ground();
  const bi=guy({x:200,y:262,c:C.g,face:"worried",lean:-8,arms:[[-100,-130],[-80,-120]],legs:[[-22,-8],[16,6]]});
  a+=bi.svg+guy({x:80,y:262,c:C.r,face:"mad",lean:12,arms:[[100,80],[90,70]],legs:[[-18,-8],[16,6]]}).svg;
  const tip=[bi.hands[0][0]-8,bi.hands[0][1]];a+=blade(tip,-115,34)+`<path d="M196 100 q70 -40 120 30" fill="none" stroke="var(--mute)" stroke-width="2.5" stroke-dasharray="5 6"/>`;
  a+=guy({x:330,y:262,c:C.m,face:"hurt",dir:-1,lean:-6,arms:[[-30,-10],[30,60]]}).svg+label(330,96,"bystander","var(--mute)",12);
  const nc=guy({x:100,y:262,c:C.r,face:"firm",arms:[[160,170],[-20,-10]]});
  b+=nc.svg+gun(nc.hands[0],178)+`<path d="M${nc.hands[0][0]+6} ${nc.hands[0][1]-24} L150 250 L320 150" fill="none" stroke="var(--mute)" stroke-width="2.5" stroke-dasharray="5 6"/>`+burst(150,252,10);
  b+=guy({x:330,y:262,c:C.m,face:"hurt",dir:-1,lean:-10,arms:[[-40,-20],[40,60]]}).svg+guy({x:220,y:262,c:C.y,s:.8,face:"shock",arms:[[-150,-170],[150,170]]}).svg;
  return strip("Accident or negligence? (Art. 12(4))",[
   panel(a,"Two men struggle for a bolo; its point swings back into a bystander","<b>Accident</b> (<i>Bindoy</i>). Bindoy was wresting back his own bolo, a lawful act. The point swung behind him into a bystander he did not know was there. Acquitted.","t-green"),
   panel(b,"A man fires at the ground to stop a fight; the bullet ricochets into a bystander","<b>Negligence, not accident</b>Firing at the ground to stop a fight, and the bullet ricochets into a bystander: the result was foreseeable, so it is culpa (People v. Nocum).","t-red")]);
};

// Art. 12(5)–(6) · irresistible force and uncontrollable fear
V.sc_force=()=>{
  let a=ground(),b=ground();
  const ba=guy({x:120,y:262,c:C.r,face:"mad",lean:10,arms:[[110,95],[60,30]],legs:[[-18,-8],[16,6]]});
  a+=ba.svg+gun(ba.hands[0],95)+guy({x:230,y:262,c:C.y,face:"fear",dir:1,lean:6,arms:[[100,80],[60,40]]}).svg+`<path d="M300 200 h60 v62 h-60z" fill="var(--blue-s)" stroke="var(--ink)" stroke-width="3"/>`+label(330,236,"SAFE","var(--blue)",13)+bubble(60,24,"Open it, or else!",1);
  const m=guy({x:150,y:262,c:C.r,face:"mad",lean:20,arms:[[100,90],[110,100]],legs:[[-26,-8],[22,10]]});
  b+=m.svg+guy({x:230,y:262,c:C.y,face:"shock",lean:30,arms:[[110,100],[-60,-30]],legs:[[-30,-14],[30,10]]}).svg+lines(190,120,3,"var(--mute)",1)+`<rect x="300" y="210" width="60" height="52" fill="var(--paper)" stroke="var(--ink)" stroke-width="3"/>`+burst(300,228,14);
  return strip("Irresistible force and uncontrollable fear (Art. 12(5)–(6))",[
   panel(a,"A man at gunpoint is ordered to open a safe","<b>Uncontrollable fear</b>A threat of death or great injury, real and imminent, greater than or equal to the injury he is made to cause. Speculative fear is not enough.","t-gold"),
   panel(b,"A stronger man physically shoves another into a window, breaking it","<b>Irresistible force</b>Physical force that reduces him to a mere instrument. The one who used the force or caused the fear is primarily liable for damages (Art. 101).","t-gold")]);
};

// Instigation vs. entrapment (Lua Chu, Phelps)
V.sc_instigation=()=>{
  let a=ground(),b=ground();
  const d=guy({x:110,y:262,c:C.r,face:"sly",arms:[[60,100],[-20,-10]]});
  a+=d.svg+`<rect x="${d.hands[0][0]-4}" y="${d.hands[0][1]-14}" width="34" height="24" rx="3" fill="var(--gold-s)" stroke="var(--gold)" stroke-width="2.5"/>`+thought(20,18,"My shipment…",{t:-1});
  a+=guy({x:300,y:262,c:C.b,hair:"cap",face:"smug",dir:-1,arms:[[-30,-10],[30,10]]}).svg+label(300,90,"officer, playing along","var(--blue)",12);
  const ag=guy({x:110,y:262,c:C.b,hair:"cap",face:"sly",lean:8,arms:[[90,100],[30,10]],legs:[[-14,-6],[12,6]]});
  b+=ag.svg+bubble(30,22,"Please, get me some!",1,{fs:14})+`<path d="M${ag.hands[0][0]} ${ag.hands[0][1]} h12" stroke="var(--pri)" stroke-width="10" stroke-linecap="round"/>`;
  b+=guy({x:290,y:262,c:C.g,face:"worried",dir:-1,arms:[[-30,-10],[30,10]]}).svg+thought(232,90,"…?",{t:1,w:56});
  return strip("Who planted the idea? Entrapment vs. instigation",[
   panel(a,"An importer arranges his own opium shipment while an officer quietly plays along","<b>Entrapment: convicted</b> (<i>Lua Chu</i>). The criminal design was the accused's own; the officer only used ways and means to catch him in the act.","t-red"),
   panel(b,"An agent begs an innocent man to obtain opium for him","<b>Instigation: acquitted</b> (<i>Phelps</i>). The agent conceived the crime and induced it. The law will not punish a crime the State itself planted.","t-green")]);
};

// Art. 14(16) · treachery
V.sc_treachery=()=>{
  let a=ground(),b=ground();
  a+=guy({x:270,y:262,c:C.m,face:"calm",dir:1,arms:[[-20,-10],[60,120]]}).svg;
  const t=guy({x:130,y:262,c:C.r,face:"sly",lean:12,arms:[[130,120],[40,20]],legs:[[-20,-8],[16,6]]});
  a+=t.svg+blade(t.hands[0],120,28)+thought(40,22,"He won't see it.",{t:-1});
  b+=guy({x:110,y:262,c:C.r,face:"shout",lean:6,arms:[[100,80],[60,40]],legs:[[-16,-6],[14,6]]}).svg+guy({x:290,y:262,c:C.m,face:"mad",dir:-1,lean:-6,arms:[[-100,-80],[-60,-40]]}).svg+bubble(140,24,"You'll pay for that!",-1,{fs:14})+burst(200,150,16,"var(--gold)");
  return strip("Treachery (Art. 14(16))",[
   panel(a,"An attacker creeps up behind an unsuspecting victim","<b>Treachery</b>The victim, unaware, cannot defend himself, and the attacker deliberately chose this mode of attack to insure the killing without risk to himself.","t-red"),
   panel(b,"Two men argue face to face before a fight","<b>No treachery</b>An attack preceded by a heated quarrel or a warning: the victim was forewarned. Suddenness alone is not enough; the mode must be consciously chosen.","t-green")]);
};

// Art. 17 · the three kinds of principals
V.sc_principals=()=>{
  let a=ground(),b=ground(),c=ground();
  const d=guy({x:120,y:262,c:C.r,face:"mad",lean:16,arms:[[120,100],[40,20]],legs:[[-22,-8],[20,10]]});
  a+=d.svg+blade(d.hands[0],100,28)+guy({x:290,y:262,c:C.m,face:"fear",dir:-1,lean:-10,arms:[[-150,-170],[-120,-160]]}).svg;
  const i=guy({x:100,y:262,c:C.r,face:"sly",shirt:"var(--gold-s)",arms:[[70,110],[-30,-10]]});
  b+=i.svg+`<rect x="${i.hands[0][0]}" y="${i.hands[0][1]-12}" width="40" height="24" rx="4" fill="var(--pri-s)" stroke="var(--pri)" stroke-width="2.5"/>`+label(i.hands[0][0]+20,i.hands[0][1]+5,"₱","var(--pri)",14)+guy({x:290,y:262,c:C.r,face:"think",dir:-1,arms:[[-30,-10],[-60,-120]]}).svg+bubble(40,22,"Kill him. I'll pay.",1,{fs:14});
  const h=guy({x:240,y:262,c:C.r,face:"mad",dir:-1,lean:-8,arms:[[-80,-60],[-100,-80]]});
  c+=guy({x:180,y:262,c:C.m,face:"fear",lean:-4,arms:[[-60,-30],[-70,-40]]}).svg+h.svg;
  const k=guy({x:80,y:262,c:C.r,face:"mad",lean:16,arms:[[110,100],[40,20]],legs:[[-22,-8],[20,10]]});
  c+=k.svg+blade(k.hands[0],100,24);
  return strip("The three kinds of principals (Art. 17)",[
   panel(a,"An offender stabs the victim himself","<b>Direct participation</b>He takes part in the acts of execution himself.","t-red"),
   panel(b,"A man offers money to another to kill","<b>Inducement</b>He directly induces by price, reward or promise, or by irresistible force or words of command. The inducement must be the determining cause of the crime.","t-red"),
   panel(c,"One man pins the victim's arms while another stabs","<b>Indispensable cooperation</b>Holding the victim so the other can stab: without this act, the crime would not have been accomplished as it was.","t-red")],
   "All three are principals, with the penalty for the felony. Compare the accomplice, whose help is useful but dispensable.");
};

// Conspiracy and the accomplice
V.sc_conspiracy=()=>{
  let a=ground(),b=ground();
  a+=`<rect x="20" y="150" width="120" height="112" fill="var(--blue-s)" stroke="var(--ink)" stroke-width="3"/>`+label(80,176,"BANK","var(--blue)",14);
  a+=guy({x:180,y:262,c:C.r,face:"sly",s:.9,dir:1,arms:[[-30,-10],[150,170]]}).svg+label(180,104,"lookout","var(--red)",12);
  a+=guy({x:318,y:262,s:.7,c:C.r,face:"firm",arms:[[70,90],[60,80]]}).svg+`<rect x="262" y="198" width="118" height="46" rx="12" fill="var(--paper)" stroke="var(--ink)" stroke-width="3"/><circle cx="290" cy="248" r="13" fill="var(--ink)"/><circle cx="354" cy="248" r="13" fill="var(--ink)"/>`+label(318,124,"driver","var(--red)",12);
  a+=`<path d="M60 120 q20 -50 80 -60 q60 10 90 0 q60 10 100 50" fill="none" stroke="var(--red)" stroke-width="2.5" stroke-dasharray="6 5"/>`+label(200,48,"one plan, one purpose","var(--red)",13);
  const l=guy({x:110,y:262,c:C.y,face:"sly",arms:[[70,100],[-20,-10]]});
  b+=l.svg+gun(l.hands[0],95)+guy({x:280,y:262,c:C.r,face:"mad",dir:-1,arms:[[-70,-100],[20,10]]}).svg+thought(170,20,"I could get a gun elsewhere.",{t:1,fs:13,w:210});
  return strip("Conspiracy and the accomplice",[
   panel(a,"A lookout, a getaway driver and the robbers inside share one plan","<b>Conspiracy: the act of one is the act of all</b>The lookout and the driver never touched the money, but they agreed and acted on one purpose. All are principals.","t-red"),
   panel(b,"A man lends a gun to a killer who could have found another","<b>Accomplice</b>He knows the plan and lends the gun: real help, but dispensable. One degree lower (Art. 52). Mere presence, without more, is neither (<i>Toling</i>).","t-gold")]);
};

// Art. 19 · accessories, and Art. 20
V.sc_accessory=()=>{
  let a=ground(),b=ground(),c=ground();
  const p=guy({x:210,y:262,c:C.y,face:"sly",arms:[[-40,-20],[50,-10]]});
  a+=p.svg+`<path d="M${p.hands[1][0]-8} ${p.hands[1][1]} q-6 48 22 52 q34 -2 28 -52 z" fill="var(--gold-s)" stroke="var(--gold)" stroke-width="3"/><text x="${p.hands[1][0]+13}" y="${p.hands[1][1]+36}" text-anchor="middle" font-weight="700" font-size="24" font-family="system-ui,sans-serif" fill="var(--gold)">₱</text>`;
  a+=`<rect x="60" y="210" width="34" height="52" rx="5" fill="var(--blue-s)" stroke="var(--ink)" stroke-width="2.5"/><rect x="100" y="222" width="30" height="40" rx="5" fill="var(--blue-s)" stroke="var(--ink)" stroke-width="2.5"/>`+label(95,200,"stolen phones","var(--mute)",12);
  b+=`<rect x="220" y="170" width="120" height="92" rx="8" fill="var(--paper)" stroke="var(--ink)" stroke-width="3"/><path d="M210 170 h140" stroke="var(--ink)" stroke-width="4" stroke-linecap="round"/>`+label(280,232,"BIGAS","var(--mute)",18);
  const m=guy({x:132,y:262,c:C.g,hair:"bun",dress:true,lean:22,face:"worried",legs:[[-14,-6],[14,6]],arms:[[120,150],[100,140]]});
  b+=m.svg+`<path d="M${m.hands[0][0]} ${m.hands[0][1]} l26 -6 l4 10 l-10 2 l-2 10 l-8 0 z" fill="var(--ink)"/>`;
  c+=`<path d="M196 262 V120 L284 62 L372 120 V262 Z" fill="var(--paper)" stroke="var(--ink)" stroke-width="3" stroke-linejoin="round"/><rect x="218" y="138" width="70" height="124" fill="var(--bg)" stroke="var(--ink)" stroke-width="2.5"/>`;
  c+=guy({x:262,y:262,c:C.y,s:.72,face:"sly",dir:-1,legs:[[-10,-4],[10,4]],arms:[[-60,-120],[20,10]]}).svg;
  c+=guy({x:96,y:262,c:C.r,lean:18,face:"fear",legs:[[-34,-10],[34,20]],arms:[[110,70],[-60,-20]]}).svg+lines(40,110,3,"var(--mute)");
  return strip("The three ways to be an accessory (Art. 19)",[
   panel(a,"A man pockets money from the stolen phones","<b>1 · Profiting from the effects</b>Ely buys the stolen phones knowing their source. Art. 20 never exempts this mode, even for relatives.","t-red"),
   panel(b,"A mother hides her son's gun in a rice bin","<b>2 · Concealing the instruments</b>Toto's mother hides his gun in the rice bin. As his ascendant, she is exempt (Art. 20).","t-green"),
   panel(c,"A man lets a fleeing principal into his house","<b>3 · Harboring the principal</b>A private person is liable only if the principal committed treason, parricide, murder, an attempt on the President's life, or is a known habitual criminal; a public officer, if he abused his functions.","t-gold")]);
};

// Art. 48 · Toling vs. the grenade
V.sc_toling=()=>{
  let a=`<rect x="20" y="40" width="360" height="226" rx="18" fill="none" stroke="var(--ink)" stroke-width="3"/>`;
  for(let i=0;i<4;i++)a+=`<rect x="${42+i*86}" y="52" width="64" height="26" rx="6" fill="var(--blue-s)" stroke="var(--ink)" stroke-width="2.5"/>`;
  a+=`<path d="M20 238 H380" stroke="var(--line)" stroke-width="3"/>`;
  const t=guy({x:86,y:238,c:C.r,lean:10,face:"mad",s:.8,legs:[[-24,-8],[22,10]],arms:[[160,150],[70,40]]});
  a+=t.svg+blade(t.hands[0],150,30)+fallen(184,236)+fallen(268,236)+fallen(352,236);
  [176,260,344].forEach((x,i)=>a+=num(x,196,i+1));
  a+=`<path d="M40 286 h40 M100 286 h40 M160 286 h40" stroke="var(--mute)" stroke-width="3" stroke-dasharray="2 8" stroke-linecap="round"/>`;
  let b=ground();
  const th=guy({x:62,y:262,c:C.r,lean:-10,face:"mad",legs:[[-20,-8],[24,10]],arms:[[-160,-150],[60,30]]});
  b+=th.svg+`<path d="M96 70 Q170 0 250 78" fill="none" stroke="var(--mute)" stroke-width="3" stroke-dasharray="7 7"/>`+burst(268,96,46)+`<circle cx="268" cy="96" r="12" fill="var(--ink)"/>`;
  [[200,262],[240,262],[300,262],[342,262]].forEach(([x,y])=>{const L=x<268;b+=guy({x,y,c:C.m,s:.6,lean:L?-18:18,face:"fear",dir:L?-1:1,legs:[[-14,-6],[14,6]],arms:[[L?-150:150,L?-160:160],[L?-120:120,L?-140:140]]}).svg;});
  b+=num(30,34,"1","var(--pri)");
  return strip("One act or many? <i>Toling</i> vs. the grenade",[
   panel(a,"On a train, an attacker with a bolo and three numbered victims each struck separately","<b>Separate acts → separate crimes</b>The Toling twins ran amok on a train with bolos. Each stabbing of a different passenger was a new act: eight separate murders, not one complex crime.","t-red"),
   panel(b,"One grenade thrown into a group, one burst hitting four people","<b>One act → one compound crime</b>A single throw that kills and wounds several is one act: the penalty for the most serious crime, in its maximum period (Art. 48).","t-gold")]);
};

// Arts. 89 and 94 · amnesty vs. pardon
V.sc_amnesty=()=>{
  let a=ground(),b=ground();
  a+=guy({x:90,y:262,c:C.b,face:"calm",shirt:"var(--blue-s)",arms:[[60,100],[-20,-10]]}).svg+label(90,90,"President","var(--blue)",12);
  a+=`<rect x="140" y="170" width="70" height="92" rx="4" fill="var(--blue-s)" stroke="var(--ink)" stroke-width="2.5"/>`+label(175,160,"Congress ✓","var(--blue)",12);
  [250,300,350].forEach(x=>a+=guy({x,y:262,s:.7,c:C.g,face:"happy",dir:-1,arms:[[-160,-170],[30,10]]}).svg);
  a+=label(300,120,"a class of rebels","var(--pri)",12);
  b+=guy({x:90,y:262,c:C.b,face:"calm",shirt:"var(--blue-s)",arms:[[70,100],[-20,-10]]}).svg+doc(150,150,"PARDON","var(--blue)",70);
  b+=guy({x:300,y:262,c:C.g,face:"calm",dir:-1,arms:[[-70,-100],[20,10]]}).svg+stamp(300,74,"FINAL JUDGMENT","var(--red)",-8);
  return strip("Amnesty vs. pardon",[
   panel(a,"The President, with Congress, grants amnesty to a group","<b>Amnesty</b>To classes of persons, usually for political offenses, with the concurrence of Congress, before or after conviction. It looks backward and abolishes the offense: no recidivism.","t-green"),
   panel(b,"The President alone hands a pardon to one convict after final judgment","<b>Pardon</b>To an individual, by the President alone, only after conviction by final judgment. It looks forward: it relieves the penalty, but recidivism remains.","t-blue")],
   "Neither extinguishes civil liability (Art. 113).");
};

// Art. 89(1) · Bayotas
V.sc_bayotas=()=>{
  let a=ground(),b=ground(),c=ground();
  a+=guy({x:285,y:262,s:.85,c:C.b,hair:"judge",face:"firm",dir:-1,arms:[[-60,-90],[40,10]]}).svg+bench(200,192,170)+doc(40,140,"APPEAL","var(--blue)",80)+stamp(110,120,"PENDING","var(--gold)",-10);
  b+=`<path d="M160 262 V170 a40 40 0 0 1 80 0 V262 Z" fill="var(--bg)" stroke="var(--mute)" stroke-width="3"/>`+label(200,206,"R.I.P.","var(--mute)",16)+`<path d="M130 262 q10 -16 20 0 M260 262 q10 -16 20 0" stroke="var(--pri)" stroke-width="3" fill="none"/>`;
  b+=stamp(200,80,"CASE DISMISSED","var(--red)",-6);
  c+=doc(30,120,"QUASI-DELICT","var(--pri)",110)+`<path d="M150 200 h60" stroke="var(--ink)" stroke-width="3"/><path d="M200 192 l12 8 l-12 8" fill="none" stroke="var(--ink)" stroke-width="3"/>`;
  c+=`<rect x="222" y="160" width="150" height="102" rx="6" fill="var(--gold-s)" stroke="var(--gold)" stroke-width="3"/>`+label(297,196,"ESTATE","var(--gold)",16)+label(297,222,"separate civil action","var(--ink)",12);
  return strip("<i>Bayotas</i>: death pending appeal",[
   panel(a,"A conviction is on appeal","<b>Convicted, but not final</b>Bayotas was convicted of rape; his appeal was pending.","t-blue"),
   panel(b,"The accused dies and the criminal case is dismissed","<b>Death before final judgment</b>It extinguishes his criminal liability and the civil liability based <b>solely</b> on the crime.","t-red"),
   panel(c,"A claim based on another source goes to a separate civil action against the estate","<b>What survives</b>A claim that also rests on law, contract, quasi-contract or quasi-delict, pursued in a separate civil action against the estate or its administrator.","t-green")]);
};

// Art. 103 · Carpio v. Doroja
V.sc_carpio=()=>{
  let a=ground(),b=ground();
  a+=`<clipPath id="sc-jit"><rect x="0" y="0" width="400" height="250"/></clipPath><g clip-path="url(#sc-jit)">${guy({x:262,y:268,s:.62,c:C.r,face:"shock",arms:[[90,100],[80,90]]}).svg}</g><path fill-rule="evenodd" d="M150 262 v-70 q0 -20 20 -20 h120 q24 0 30 20 l14 40 v30z M236 184 h56 q14 0 18 14 l6 22 h-80z" fill="var(--gold-s)" stroke="var(--ink)" stroke-width="3" stroke-linejoin="round"/><circle cx="190" cy="262" r="16" fill="var(--ink)"/><circle cx="300" cy="262" r="16" fill="var(--ink)"/>`+label(192,214,"JITNEY","var(--gold)",14);
  a+=guy({x:70,y:262,c:C.g,face:"hurt",lean:-24,arms:[[-120,-150],[-60,-20]],legs:[[-30,-10],[20,8]]}).svg+lines(120,170,3,"var(--mute)",-1)+label(274,160,"driver","var(--red)",12);
  b+=guy({x:80,y:262,c:C.r,face:"sad",arms:[[60,30],[-60,-30]]}).svg+`<path d="M60 160 h40 v26 h-40z" fill="var(--paper)" stroke="var(--mute)" stroke-width="2"/>`+label(80,178,"₱0","var(--red)",13)+label(80,94,"driver","var(--red)",12);
  b+=`<path d="M130 200 h70" stroke="var(--ink)" stroke-width="3"/><path d="M190 192 l12 8 l-12 8" fill="none" stroke="var(--ink)" stroke-width="3"/>`;
  b+=guy({x:290,y:262,c:C.y,face:"worried",shirt:"var(--gold-s)",dir:-1,arms:[[-60,-100],[30,10]]}).svg+label(290,94,"owner-operator","var(--gold)",12);
  return strip("Subsidiary liability: <i>Carpio v. Doroja</i>",[
   panel(a,"A passenger jitney hits a pedestrian","<b>The employee's crime</b>The jitney driver hits Carpio and is convicted of reckless imprudence. He is ordered to pay damages.","t-red"),
   panel(b,"The insolvent driver cannot pay, so the claim passes to the owner","<b>Insolvent, so the employer answers</b>The driver is jobless and insolvent. The owner-operator's subsidiary liability under Art. 103 is heard and decided in the same criminal case.","t-gold")]);
};

return V;})());
