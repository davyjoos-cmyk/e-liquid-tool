const {chromium}=require('/opt/npm-tools/node_modules/playwright');
(async()=>{const b=await chromium.launch({executablePath:'/usr/bin/google-chrome',args:['--no-sandbox']});let n=0;const ok=(c,m)=>{if(!c){console.log('FAIL',m);n++}};
const p=await b.newPage({viewport:{width:1280,height:800}});const e=[];p.on('pageerror',x=>e.push(x.message));p.on('dialog',d=>d.accept());
await p.route('https://api.anthropic.com/**',async rt=>{const rq=rt.request();const cors={'access-control-allow-origin':'*','access-control-allow-headers':'*','access-control-allow-methods':'*'};if(rq.method()==='OPTIONS')return rt.fulfill({status:204,headers:cors});
 const u=rq.postData()||'';let t='ok';if(/verbetert zijn eigen e-liquid recept/.test(u))t='{"samenvatting":"Te zoet volgens je notities","aanpassingen":[{"aroma":"Aroma A","naar_pct":3,"reden":"minder zoet"},{"aroma":"Onbekend","naar_pct":2,"reden":"x"}],"extra":"Steep 14 dagen"}';
 rt.fulfill({status:200,headers:cors,contentType:'application/json',body:JSON.stringify({content:[{type:'text',text:t}],usage:{input_tokens:500,output_tokens:80}})})});
await p.addInitScript(()=>{localStorage.setItem('vape_akey','sk-ant-test-key')});
await p.goto('file://'+process.argv[2]);await p.waitForTimeout(1200);
const R=await p.evaluate(async()=>{const r={};try{tourClose()}catch{};const DAY=864e5;
 inventory=[{id:1,name:'Capella - Vanilla',ml:10,size:30,price:3,max:6},{id:2,name:'Capella Vanilla',ml:15,size:30,price:3,rec:4,brand:'Capella'},{id:3,name:'Aroma A',ml:20,size:30,price:3}];store('vape_inv_master',inventory);
 saved=[{id:5,name:'Mix',targetMl:60,targetNic:3,targetVg:70,flavors:[{name:'Capella - Vanilla',pct:2},{name:'Aroma A',pct:4}]}];store('vape_saved_recipes',saved);
 liquids=[{id:21,t:1,date:'x',name:'L',ml:5,nic:3,vg:70,nt:'freebase',flavors:[{name:'Capella - Vanilla',pct:2}],cpm:0}];svLiq();
 switchTab('ivx');r.btn=!!document.querySelector('#ivTop button.b2');ivDupOpen();r.groups=ivDupGroups().length;r.formTxt=$('ivDet').textContent.includes('Capella');
 ivMerge(akey('Capella Vanilla'));r.inv=inventory.length;const k=inventory.find(x=>/Capella/.test(x.name));r.keep=k.name;r.ml=k.ml;r.fl=(k.fl||[]).length;r.rec=k.rec;r.max=k.max;r.brand=k.brand;r.rn=saved[0].flavors[0].name===k.name&&liquids[0].flavors[0].name===k.name;
 ivDupOpen();r.none=$('ivDet').textContent.includes('Geen dubbele');
 IV.add=0;ivSel('3');ivGuide('rec','5');ivGuide('max','8,5');r.g=inventory.find(x=>x.id===3).rec+'/'+inventory.find(x=>x.id===3).max;ivGuide('max','2');r.g2=inventory.find(x=>x.id===3).max;
 // vergeten batches
 steep=[{id:1,name:'Oud',start:Date.now()-20*DAY,days:7,date:'x'},{id:2,name:'Geproefd',start:Date.now()-20*DAY,days:7,date:'x',rating:4},{id:3,name:'Nieuw',start:Date.now()-1*DAY,days:14,date:'x'},{id:4,name:'Met proef',start:Date.now()-20*DAY,days:7,date:'x',tm:[{t:1,d:3,r:3,n:'ok'}]}];store('vape_steep_master',steep);renderSteep();
 r.fg=fgList().map(x=>x.b.name).join('|');r.fgShown=$('fgCard').style.display!=='none'&&$('fgBox').textContent.includes('Oud');fgRate(1,5);r.fg2=fgList().length;
 // verbeter recept
 $('recipeName').value='Mix';flavors=[{name:'Aroma A',pct:4}];renderFlavors();calculate();steep=[{id:9,name:'Mix',start:Date.now()-20*DAY,days:7,date:'x',rating:3,notes:'te zoet'}];
 await cqImp();r.imp=$('cqRevOut').textContent;r.apply=!!document.querySelector('#cqRevOut button');cqImpApply();r.pct=flavors[0].pct;
 return r});
console.log(JSON.stringify(R));
ok(R.btn&&R.groups===1&&R.formTxt,'dubbele gevonden');ok(R.inv===2&&R.ml===25&&R.fl===2,'samengevoegd: ml en flesjes');ok(R.keep==='Capella Vanilla'||R.keep==='Capella - Vanilla','bewaarde naam');ok(R.rec===4&&R.max===6&&R.brand==='Capella','velden overgenomen');ok(R.rn,'recepten en liquids hernoemd');ok(R.none,'geen dubbele meer');
ok(R.g==='5/8.5'&&R.g2===5,'richtlijn instellen, max niet onder aanbevolen '+R.g2);ok(R.fg==='Oud|Nieuw'.split('|')[0]&&R.fgShown&&R.fg2===0,'vergeten batches: '+R.fg);
ok(/Te zoet/.test(R.imp)&&R.apply&&R.pct===3,'verbeter recept: voorstel en toepassen');ok(!e.length,'fouten '+e.join(';'));
console.log(n?'FOUT':'ALLES OK');await b.close();process.exit(n?1:0)})();
