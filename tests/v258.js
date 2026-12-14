const {chromium}=require('/opt/npm-tools/node_modules/playwright');const fs=require('fs');
(async()=>{const b=await chromium.launch({executablePath:'/usr/bin/google-chrome'});let bad=0;const ok=(c,m)=>{if(!c){bad++;console.log('FAIL',m)}};
let csv='Naam;Merk;ml;Prijs\n';for(let i=0;i<5000;i++)csv+='Aroma '+i+';Merk'+(i%40)+';'+(10+i%20)+';'+(3+(i%9)/2).toString().replace('.',',')+'\n';
csv+='Aroma 7;Merk7;10;4\nAroma 7;Merk7;10;4\n;;;\nEéntje café;Mérk;5;2\n';
fs.writeFileSync('/tmp/big.csv','﻿'+csv);
fs.writeFileSync('/tmp/latin.csv',Buffer.from('Naam;Merk;ml\nCrème brûlée;Capella;10\n','latin1'));
const p=await (await b.newContext({viewport:{width:393,height:873}})).newPage();const errs=[];p.on('pageerror',e=>errs.push(e.message));await p.goto('file://'+process.argv[2]);await p.waitForTimeout(1500);
await p.evaluate(()=>{inventory.push({id:99,name:'Merk0 - Aroma 0',ml:5,size:10})});
const r={};
r.pre=await p.evaluate(()=>inventory.length);
// bestand laden via de bestaande helper met een File
await p.evaluate(async(csv)=>{const f=new File([csv],'groot.csv',{type:'text/csv'});const inp={files:[f],set value(v){}};impFile(inp);await new Promise(r=>setTimeout(r,1500))},csv);
r.rows=await p.evaluate(()=>IMP.rows.length);r.head=await p.evaluate(()=>IMP.head.join('|'));
await p.evaluate(()=>{impKind('aroma');impRender()});
r.map=await p.evaluate(()=>JSON.stringify(IMP.map));
r.prev=await p.evaluate(()=>{const e=document.getElementById('impPrev');return e?e.textContent.replace(/\s+/g,' ').slice(0,260):'geen'});
const t0=Date.now();await p.evaluate(async()=>{await xiGo()});r.ms=Date.now()-t0;
r.post=await p.evaluate(()=>inventory.length);
r.dupNone=await p.evaluate(()=>new Set(inventory.map(i=>i.name.toLowerCase())).size===inventory.length);
r.ids=await p.evaluate(()=>new Set(inventory.map(i=>i.id)).size===inventory.length);
// tweede keer: alles bestaat al
await p.evaluate(async(csv)=>{const f=new File([csv],'groot.csv');impFile({files:[f],set value(v){}});await new Promise(r=>setTimeout(r,1500));impKind('aroma')},csv);
r.again=await p.evaluate(()=>{const D=impDup();return[D.nw.length,D.ex.length]});
// latin1
await p.evaluate(async()=>{const bin=atob('TmFhbTtNZXJrO21sCkNy6G1lIGJy+2zpZTtDYXBlbGxhOzEwCg==');const u=Uint8Array.from(bin,c=>c.charCodeAt(0));const f=new File([u],'l.csv');impFile({files:[f],set value(v){}});await new Promise(r=>setTimeout(r,800))});
r.latin=await p.evaluate(()=>IMP.rows[0]&&IMP.rows[0][0]);
console.log(JSON.stringify(r));
ok(r.rows===5003,'5003 regels gelezen '+r.rows);ok(/Naam\|Merk\|ml\|Prijs/.test(r.head),'BOM weg, kop ok');ok(/Naam: *\w|"name":0/.test(r.map)||JSON.parse(r.map).name===0,'naamkolom herkend');
ok(/regels in bestand/.test(r.prev),'preview telt');ok(r.post-r.pre===5000,'5000 nieuw, kreeg '+(r.post-r.pre));ok(r.dupNone,'geen dubbele namen');ok(r.ids,'unieke ids');ok(r.again[0]===0,'2e keer: niets nieuws');ok(r.latin==='Crème brûlée','latin1 herkend: '+r.latin);ok(r.ms<8000,'snel genoeg '+r.ms);ok(errs.length===0,'errs '+errs);
console.log(bad?'FOUT':'ALLES OK');await b.close()})();
