// Renders the cram sheets to A4 PDFs in dist/cram/: one per chapter plus 00-all-topics.pdf.
// Run after build.py:  node tools/cram_pdf.js
const {chromium}=require('playwright');const fs=require('fs');const path=require('path');
const DIST=path.join(__dirname,'..','dist'),OUT=path.join(DIST,'cram'),PAGE='file://'+path.join(DIST,'crim1-midterm-desk.html');
fs.mkdirSync(OUT,{recursive:true});for(const f of fs.readdirSync(OUT))if(f.endsWith('.pdf'))fs.unlinkSync(path.join(OUT,f));
const foot=t=>`<div style="font:7px/1 Helvetica,Arial,sans-serif;color:#7a827d;width:100%;padding:0 11mm;display:flex;justify-content:space-between"><span>${t}</span><span><span class="pageNumber"></span> / <span class="totalPages"></span></span></div>`;
(async()=>{const b=await chromium.launch();const p=await b.newPage({colorScheme:'light'});const errs=[];p.on('pageerror',e=>errs.push(e.message));
 await p.goto(PAGE);const chs=await p.evaluate(()=>TOPICS.map(t=>({k:t.k,num:t.num,n:t.n})));
 const jobs=[{k:'all',file:'00-all-topics.pdf',title:'Crim 1 cram sheets · all topics'},...chs.map(c=>({k:c.k,file:`${/^\d+$/.test(c.num)?String(c.num).padStart(2,'0'):c.num}-${c.k}.pdf`,title:`Crim 1 cram sheet · ${c.num} ${c.n}`}))];
 const out=[];
 for(const j of jobs){await p.goto(`${PAGE}?c=${j.k}#cram=${j.k}`);await p.waitForSelector('.cram');await p.emulateMedia({media:'print',colorScheme:'light'});await p.waitForTimeout(250);
  const fp=path.join(OUT,j.file);
  await p.pdf({path:fp,format:'A4',printBackground:true,outline:true,tagged:true,displayHeaderFooter:true,headerTemplate:'<span></span>',footerTemplate:foot(j.title.replace(/&/g,'&amp;').replace(/</g,'&lt;')),margin:{top:'11mm',bottom:'13mm',left:'11mm',right:'11mm'}});
  const n=(fs.readFileSync(fp,'latin1').match(/\/Type\s*\/Page[^s]/g)||[]).length;out.push(`${j.file}\t${n} pp\t${Math.round(fs.statSync(fp).size/1024)} KB`);}
 const pages={};for(const l of out){const [f,n]=l.split('\t');pages[f]=parseInt(n);}fs.writeFileSync(path.join(__dirname,'..','data','cram_pages.json'),JSON.stringify(pages));
 console.log(out.join('\n'));if(errs.length)console.log('ERR',errs);await b.close();})();
