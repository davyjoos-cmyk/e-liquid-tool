const {chromium}=require('/opt/npm-tools/node_modules/playwright');
(async()=>{const b=await chromium.launch({executablePath:'/usr/bin/google-chrome'});let bad=0;const ok=(c,m)=>{if(!c){bad++;console.log('FAIL',m)}};
const p=await (await b.newContext({viewport:{width:393,height:873}})).newPage();const errs=[];p.on('pageerror',e=>errs.push(e.message));await p.goto('file://'+process.argv[2]);await p.waitForTimeout(3500);
const r=await p.evaluate(async()=>{const o={};const w=ms=>new Promise(r=>setTimeout(r,ms));
 liquids.forEach(l=>{delete l.room;delete l.case});inventory.forEach(l=>{delete l.room;delete l.case});
 if(liquids.length<2)liquids.push({id:9991,name:'T2',ml:10,nic:0,vg:50,kind:'long'});
 liquids[0].room='Zolder';liquids[0].case='Kast A';liquids[1].room='Zolder';liquids[1].case='Kast A';
 switchTab('inv');await w(500);o.card=!!document.getElementById('kgCard');kgRender();await w(100);
 o.tiles=document.querySelectorAll('#kgBox .kt').length;kgCap('Zolder||Kast A',2);o.bar=document.querySelectorAll('#kgBox .kb').length;o.txt=document.querySelector('#kgBox .kt .sub:last-of-type')&&document.querySelector('#kgBox .kt').innerText;
 o.unp=inventory.filter(x=>!x.wish).length;
 if(inventory.length){kgRender();const s=document.querySelector('#kgBox select');if(s){s.value='Zolder||Kast A';s.dispatchEvent(new Event('change'));await w(100);o.moved=inventory.filter(x=>x.room==='Zolder'&&x.case==='Kast A').length}}
 o.cap=JSON.parse(localStorage.getItem('vape_cap')||'{}');return o});
console.log(JSON.stringify(r));
ok(r.card,'kaart bestaat');ok(r.tiles>=1,'tegel');ok(r.bar===1,'vol-balk bij capaciteit');ok(r.cap['Zolder||Kast A']===2,'capaciteit opgeslagen');ok(r.unp===0||r.moved===1,'toewijzen werkt');ok(errs.length===0,'errs '+errs);
console.log(bad?'FOUT':'ALLES OK');await b.close()})();
