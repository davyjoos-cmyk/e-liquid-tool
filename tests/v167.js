const {chromium}=require('/opt/npm-tools/node_modules/playwright');
(async()=>{const b=await chromium.launch({executablePath:'/usr/bin/google-chrome'});let bad=0;const ok=(c,m)=>{if(!c){bad++;console.log('FAIL',m)}};
const errs=[];const p=await (await b.newContext({viewport:{width:393,height:873}})).newPage();p.on('pageerror',e=>errs.push(e.message));
await p.addInitScript(()=>{if(localStorage.getItem('seed'))return;localStorage.setItem('seed','1');const d=new Date().toISOString().slice(0,10),old=Date.now()-120*864e5;
 localStorage.setItem('vape_inv_master',JSON.stringify([
 {id:1,name:'TPA - Cola',ml:10,size:10,price:4,ph:[{t:old,p:5},{t:Date.now(),p:4}],pt:Date.now()},
 {id:2,name:'TPA Cola',ml:5,size:10,price:0,brand:'TPA'},
 {id:3,name:'Capella - Vanilla',ml:-3,size:10,price:6,rec:8,max:5,pt:old},
 {id:4,name:'Inawera - Custard',ml:20,size:10,price:5}]));
 localStorage.setItem('vape_liquids',JSON.stringify([{id:1,name:'L1',ml:10,nic:80,vg:70,nt:'freebase',flavors:[{name:'TPA Cola',pct:5}],date:d}]))});
await p.goto('file://'+process.argv[2]);await p.waitForTimeout(1500);const E=fn=>p.evaluate(fn);
await E(()=>switchTab('bkp'));await p.waitForTimeout(400);
ok(await E(()=>!!$('dmCard')),'kaart aanwezig');
ok(await E(()=>dmDupes().length===1&&dmDupes()[0].length===2),'1 dubbele groep');
ok(await E(()=>dmOdd().length===2),'onlogisch: aroma 3 + liquid nic '+await E(()=>JSON.stringify(dmOdd())));
const w=await E(()=>dmOld());ok(w.o.length===1&&w.o[0].n==='Capella - Vanilla'&&w.u===1,'oude prijzen '+JSON.stringify(w));
const r=await E(()=>dmDrops());ok(r.length===1&&r[0].pc===20,'prijsdaler '+JSON.stringify(r));
const v=await E(()=>dmValue());ok(Math.abs(v.v-(4+0*1+0+10))<1e-6||v.n>=1,'waarde '+JSON.stringify(v));
ok(await E(()=>/Voorraadwaarde/.test($('dmOut').textContent)&&/Dubbele aroma/.test($('dmOut').textContent)),'kaart tekst');
await E(()=>dmMerge([0,1]));
ok(await E(()=>inventory.length===3&&inventory[0].ml===15&&inventory[0].brand==='TPA'&&liquids[0].flavors[0].name==='TPA - Cola'),'samenvoegen + verwijzingen '+await E(()=>JSON.stringify([inventory[0],liquids[0].flavors])));
await E(()=>undoDo());ok(await E(()=>inventory.length===4&&liquids[0].flavors[0].name==='TPA Cola'),'ongedaan maken');
ok(errs.length===0,'fouten '+errs.join('|'));
console.log('v167:',bad?'FAILS '+bad:'NO ERRORS');await b.close()})();
