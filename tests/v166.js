const {chromium}=require('/opt/npm-tools/node_modules/playwright');
(async()=>{const b=await chromium.launch({executablePath:'/usr/bin/google-chrome'});let bad=0;const ok=(c,m)=>{if(!c){bad++;console.log('FAIL',m)}};
const errs=[];const p=await (await b.newContext({viewport:{width:393,height:873}})).newPage();p.on('pageerror',e=>errs.push(e.message));
await p.addInitScript(()=>{if(localStorage.getItem('seed'))return;localStorage.setItem('seed','1');
 localStorage.setItem('vape_inv_master',JSON.stringify([{id:1,name:'TPA - Cola',ml:10,size:10,price:4},{id:2,name:'Capella - Sweet Strawberry',ml:10,size:10,price:3,brand:'Capella'}]));
 const d=new Date().toISOString().slice(0,10);
 localStorage.setItem('vape_liquids',JSON.stringify([
 {id:1,name:'Batch',ml:50,nic:3,vg:70,nt:'freebase',flavors:[{name:'TPA - Cola',pct:5}],note:'',date:d},
 {id:2,name:'Mijn eigen cola',ml:50,nic:3,vg:70,nt:'freebase',flavors:[{name:'TPA - Cola',pct:5}],note:'',date:d},
 {id:3,name:'Twee',ml:50,nic:3,vg:70,nt:'freebase',flavors:[{name:'TPA - Cola',pct:5},{name:'Capella - Sweet Strawberry',pct:2}],note:'',date:d},
 {id:4,name:'Merk al gezet',brand:'Zelf',ml:50,nic:3,vg:70,nt:'freebase',flavors:[{name:'TPA - Cola',pct:5}],note:'',date:d},
 {id:5,name:'Kant',ml:50,ready:true,flavors:[{name:'TPA - Cola',pct:5}],date:d}]))});
await p.goto('file://'+process.argv[2]);await p.waitForTimeout(1500);const E=fn=>p.evaluate(fn);
const L=await E(()=>gLqSingleList().map(x=>[x.l.id,x.o]));
ok(L.length===2,'2 voorstellen '+JSON.stringify(L));
ok(JSON.stringify(L[0][1])===JSON.stringify({brand:'TPA',name:'Cola'}),'batch: naam+merk '+JSON.stringify(L[0]));
ok(JSON.stringify(L[1][1])===JSON.stringify({brand:'TPA'}),'eigen naam blijft, merk voorgesteld '+JSON.stringify(L[1]));
await E(()=>{switchTab('lab')});await E(()=>{try{govRender()}catch(e){}});
ok(await E(()=>{const e=document.getElementById('gSgl');return !!e&&/Alles toepassen \(2\)/.test(e.textContent)}),'kaart zichtbaar');
await E(()=>gLqSingleApply(liquids.findIndex(l=>l.id===2)));
ok(await E(()=>{const l=liquids.find(x=>x.id===2);return l.brand==='TPA'&&l.name==='Mijn eigen cola'}),'enkel toepassen');
await E(()=>gLqSingleAll());
ok(await E(()=>{const l=liquids.find(x=>x.id===1);return l.brand==='TPA'&&l.name==='Cola'&&liquids.find(x=>x.id===4).brand==='Zelf'&&!liquids.find(x=>x.id===3).brand&&!liquids.find(x=>x.id===5).brand}),'alles toepassen, rest ongemoeid');
ok(await E(()=>gLqSingleList().length===0),'geen voorstellen meer');
await E(()=>undoDo());ok(await E(()=>!liquids.find(x=>x.id===1).brand),'ongedaan maken');
ok(errs.length===0,'fouten '+errs.join('|'));
console.log('v166:',bad?'FAILS '+bad:'NO ERRORS');await b.close()})();
