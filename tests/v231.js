const {chromium}=require('/opt/npm-tools/node_modules/playwright');
(async()=>{const b=await chromium.launch({executablePath:'/usr/bin/google-chrome'});let bad=0;const ok=(c,m)=>{if(!c){bad++;console.log('FAIL',m)}};
const p=await (await b.newContext({viewport:{width:393,height:873}})).newPage();const errs=[];p.on('pageerror',e=>errs.push(e.message));
await p.goto('file://'+process.argv[2]);await p.waitForTimeout(1500);
// kleurenblind
await p.evaluate(()=>cbSet('1'));ok(await p.evaluate(()=>document.body.classList.contains('cb')&&getComputedStyle(document.body).getPropertyValue('--ok').trim()==='#38bdf8'),'cb aan');await p.evaluate(()=>cbSet('0'));ok(await p.evaluate(()=>!document.body.classList.contains('cb')),'cb uit');
// versies
await p.evaluate(()=>{saved.length=0;saved.push({id:11,name:'Mango Tango',targetMl:60,targetNic:3,targetVg:70,nicType:'freebase',flavors:[{name:'Capella - Mango',pct:5}]});store('vape_saved_recipes',saved);switchTab('saved');renderSaved()});
ok(await p.evaluate(()=>!!document.querySelector('#saved .rvb')),'knop nieuwe versie');
await p.evaluate(()=>recVer(0));await p.evaluate(()=>recVer(1));
const n=await p.evaluate(()=>saved.map(r=>r.name).join('|'));ok(n==='Mango Tango|Mango Tango v2|Mango Tango v3','namen '+n);
ok(await p.evaluate(()=>saved.every(r=>r.verOf===11)),'verOf gekoppeld');
// etiket -> aroma
await p.evaluate(()=>{inventory.length=0;ls.o={brand:'Inawera',name:'Kiwi',ml:10};lsToAroma()});
ok(await p.evaluate(()=>inventory.length===1&&inventory[0].name==='Inawera - Kiwi'&&inventory[0].size===10),'etiket naar aroma');
await p.evaluate(()=>lsToAroma());ok(await p.evaluate(()=>inventory.length)===1,'geen dubbel');
ok(errs.length===0,'errs '+errs);console.log(bad?'FOUT':'ALLES OK');await b.close()})();
