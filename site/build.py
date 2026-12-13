#!/usr/bin/env python3
"""Build the single-file Crim 1 Midterm Desk: python3 site/build.py -> site/dist/crim1-midterm-desk.html"""
import json, pathlib, re, subprocess

ROOT = pathlib.Path(__file__).resolve().parent
src, data, dist = ROOT / "src", ROOT / "data", ROOT / "dist"
dist.mkdir(exist_ok=True)

order = ["cases.js", "cases_verified.js", "cases_finals.js", "pics.js", "codal.js", "rh.js", "reviewer.js", "reviewer2.js", "reviewer3.js", "codal_finals.js", "elements_finals.js", "reviewer_finals.js", "wi_more.js", "rj.js", "mnemonics.js", "maxims.js", "samplex.js", "samplex_mock.js", "samplex_final.js", "rj_sx.js", "quamto.js", "popcodal.js", "quiz_sb.js", "quiz_bar.js", "quiz_new.js"]
datajs = "\n".join((data / f).read_text(encoding="utf-8") for f in order)

# --- validation (node evaluates the data and checks references) ---
check = r"""
const vm=require('vm');const w={};vm.runInNewContext(require('fs').readFileSync(0,'utf8'),{window:w});
const C=w.CASES,ids=new Set(C.map(c=>c.id)),T=new Set(w.TOPICS.map(t=>t.k));let err=[];
if(ids.size!==C.length)err.push('duplicate case id');C.forEach(c=>{const p=w.PICS[c.id];if(!p||p.length!==2)err.push('no picture hook '+c.id)});Object.keys(w.PICS).forEach(k=>{if(!ids.has(k))err.push('picture hook for unknown case '+k)});
C.forEach(c=>{['n','c','t','h','hc','f','r','w','d'].forEach(k=>{if(!c[k])err.push(c.id+' missing '+k)});if(!T.has(c.t))err.push(c.id+' bad topic '+c.t);if(!'gryb'.includes(c.hc))err.push(c.id+' bad hc')});
const secIds=new Set();let caseRefs=new Set();const VZ=%s;
w.TOPICS.forEach(t=>{if(!t.sec||!t.sec.length)err.push('chapter without sections '+t.k);[...t.sec.flatMap(s=>{if(secIds.has(s.id))err.push('dup section '+s.id);secIds.add(s.id);return s.b;}),...t.end].forEach(b=>{if(!b||!b.k)err.push(t.k+' bad block');else{if(b.k==='case'){if(!ids.has(b.id))err.push(t.k+' unknown case '+b.id);caseRefs.add(b.id);}if(b.k==='gate'&&!w.GATES[b.id])err.push('gate '+b.id);if(b.k==='codal'&&!w.CODAL.find(a=>a.a===b.a))err.push('codal '+b.a);if(b.k==='viz'&&!VZ.includes(b.id))err.push('viz '+b.id);}});});
C.forEach(c=>{if(!caseRefs.has(c.id))err.push('case not placed in textbook: '+c.id)});
w.ELEMENTS.forEach(e=>{if(!T.has(e.t))err.push('element topic '+e.id+' '+e.t)});
w.ESSAYS.forEach(e=>e.t.forEach(t=>{if(!T.has(t))err.push('essay topic '+e.id)}));
const G=new Set(w.MAX_GROUPS.map(g=>g.g));w.MAXIMS.forEach(x=>{if(!T.has(x.t))err.push('maxim topic '+x.id);if(!G.has(x.g))err.push('maxim group '+x.id)});if(new Set(w.MAXIMS.map(x=>x.id)).size!==w.MAXIMS.length)err.push('dup maxim');
w.MCQ.forEach(q=>{if(q.k<0||q.k>=q.ch.length)err.push('mcq key '+q.id)});
const QI=new Set();(w.QUIZ||[]).forEach(q=>{if(QI.has(q.id))err.push('dup quiz id '+q.id);QI.add(q.id);if(!q.q||!q.ch||q.ch.length<2||!(q.k>=0&&q.k<q.ch.length))err.push('quiz item shape '+q.id);(q.t||[]).forEach(t=>{if(!T.has(t))err.push('quiz topic '+q.id+' '+t)});if(!q.t||!q.t.length)err.push('quiz no topic '+q.id);if(!q.rule)err.push('quiz no rule '+q.id);if(q.why&&q.why.length!==q.ch.length)err.push('quiz why length '+q.id);if(!['bar','sb','new'].includes(q.src))err.push('quiz src '+q.id)});
const syl=['bull','vanwilsem','wongcheng','lookchaw','ahsing','lollo','ahchong','oanis','magsumbol','gervero','iligan','mananquil','brobst','garcia','balmores','intod','domasian','jacinto','eduave','orita','campuhan','adiao','valenzuela','lamahang','salvilla','borinaga','sypio','ravelo','kalalo','boholst','alconga','mack','sumicad','genosa','luague','delacruz','jaurigue','apolinar','bumanglag','narvaez','chuahiong','pelayo','esmedia','normahernandez','dudley','ty','delima','belbes','beronilla'];
syl.forEach(i=>{if(!ids.has(i))err.push('syllabus case missing '+i)});
const fin=['bonoan','ambal','puno','dungo','yamid','belonio','mirana','taneo','doquena','navarro','bindoy','tanedo','pomoy','caballeros','exaltacion','vincentillo','bandian','luachu','phelps','ural','leonor','ampar','pajares','hicks','delacruz_us','javier','canta','rodil','daniel','bermas','manalinde','sangalang','torrefiel','alfanta','camano','diris','delacerna','ongchiatlay','indanan','omine','limbuanco','nierra','doble','doctolero','talingdan','enrile','napolis','toling','valdez','deleon','ducosin','formigones','simon','declarador','echegaray','callins','makwanyane','colinares','suyan','carpio','castro','bayotas'];fin.forEach(i=>{if(!ids.has(i))err.push('finals case missing '+i)});
const nsec=w.TOPICS.reduce((n,t)=>n+t.sec.length,0);
const cl=w.CODAL.reduce((n,a)=>n+a.p.join('').split('[[').length-1,0);
const el=w.ELEMENTS.reduce((n,e)=>n+e.i.length,0);
if(err.length){console.error(err.join('\n'));process.exit(1)}
console.log(JSON.stringify({cases:C.length,syllabus:syl.length,codalCloze:cl,elementCards:el,caseCards:C.length*4,topics:T.size,sections:nsec,placedCases:caseRefs.size,maxims:w.MAXIMS.length,essays:w.ESSAYS.length,mcq:w.MCQ.length,quiz:(w.QUIZ||[]).length}));
"""
VIZ_FILES = ["viz.js", "viz_finals.js", "scenes.js"]
vizjs = "\n".join((src / f).read_text(encoding="utf-8") for f in VIZ_FILES if (src / f).exists())
vz = re.findall(r"^V\.(\w+)=", vizjs, re.M)
res = subprocess.run(["node", "-e", check % json.dumps(vz)], input=datajs, capture_output=True, text=True)
if res.returncode:
    raise SystemExit("DATA CHECK FAILED:\n" + res.stderr)
print("data ok:", res.stdout.strip())

html = (src / "template.html").read_text(encoding="utf-8")
html = html.replace("/*CSS*/", (src / "style.css").read_text(encoding="utf-8"))
html = html.replace("/*DATA*/", datajs.replace("</script", "<\\/script"))
html = html.replace("/*VIZ*/", vizjs)
import base64
fonts = [base64.b64encode((ROOT / "assets/fonts" / f).read_bytes()).decode() for f in ("opendyslexic-400.woff2", "opendyslexic-700.woff2")]
html = html.replace("/*FONTS*/", "window.DYS_FONT=" + json.dumps(fonts) + ";")
app = (src / "app.js").read_text(encoding="utf-8").replace("/*READER*/", (src / "reader.js").read_text(encoding="utf-8")).replace("/*CITES*/", (src / "cites.js").read_text(encoding="utf-8")).replace("/*QUIZ*/", (src / "quiz.js").read_text(encoding="utf-8")).replace("/*FIND*/", (src / "find.js").read_text(encoding="utf-8")).replace("/*REQS*/", (src / "reqs.js").read_text(encoding="utf-8")).replace("/*CASES*/", (src / "cases.js").read_text(encoding="utf-8")).replace("/*CRAMPAGES*/", "window.CRAM_PAGES=" + ((src.parent / "data" / "cram_pages.json").read_text(encoding="utf-8").strip() if (src.parent / "data" / "cram_pages.json").exists() else "{}") + ";")
html = html.replace("/*APP*/", app)
out = dist / "crim1-midterm-desk.html"
out.write_text(html, encoding="utf-8")
print("wrote", out, f"{out.stat().st_size/1024:.0f} KB")
