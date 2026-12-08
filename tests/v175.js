const {chromium}=require('/opt/npm-tools/node_modules/playwright');
(async()=>{const b=await chromium.launch({executablePath:'/usr/bin/google-chrome'});let bad=0;const ok=(c,m)=>{if(!c){bad++;console.log('FAIL',m)}};
const errs=[];const p=await (await b.newContext({viewport:{width:393,height:873}})).newPage();p.on('pageerror',e=>errs.push(e.message));
await p.addInitScript(()=>{if(localStorage.getItem('seed'))return;localStorage.setItem('seed','1');const old=Date.now()-200*864e5;
 localStorage.setItem('vape_inv_master',JSON.stringify([
 {id:1,name:'Super Aromas - Cola',ml:10,size:10,price:0},
 {id:2,name:'TPA - Vanilla',ml:10,size:10,price:5,pt:Date.now()},
 {id:3,name:'Capella - Mango',ml:10,size:10,price:9,pt:old},
 {id:4,name:'Inawera - Kiwi',ml:10,size:10,price:0},
 {id:5,name:'Nic Shot 20mg',ml:10}]))});
await p.goto('file://'+process.argv[2]);await p.waitForTimeout(1500);const E=fn=>p.evaluate(fn);
await E(()=>{NAT._ok=true;BP.gap=0;window.CALLS=[];natGet=async u=>{CALLS.push(u);
 if(/suggest\.json/.test(u)){const q=decodeURIComponent((u.match(/q=([^&]*)/)||[])[1]||'').toLowerCase();
  if(/cola/.test(q))return JSON.stringify({resources:{results:{products:[{title:'Cola - Super Aromas',url:'/products/cola-super-aromas',price:'1.99',available:true},{title:'Cola Longfill',url:'/products/cola-longfill',price:'0.50',available:true}]}}});
  if(/mango/.test(q))return JSON.stringify({resources:{results:{products:[{title:'Mango - Capella',url:'/products/mango-capella',price:'3.00',available:true}]}}});
  return JSON.stringify({resources:{results:{products:[]}}})}
 if(/cola-super-aromas\.js/.test(u))return JSON.stringify({variants:[{title:'10ml',price:199,available:true},{title:'30ml',price:499,available:true}]});
 if(/mango-capella\.js/.test(u))return JSON.stringify({variants:[{title:'30ml',price:600,available:true},{title:'60ml',price:1000,available:true}]});
 if(/esmokingspain/.test(u)){const q=decodeURIComponent((u.match(/keywords=([^&]*)/)||[])[1]||'').toLowerCase();if(/cola/.test(q))return '<html><body><div class="p"><a href="/cola-super-p-1.html">Aroma Cola Super Aromas 10ml</a><span>1,50 €</span></div></body></html>';if(/kiwi/.test(q))return '<html><body><div><a href="/kiwi-p-9.html">Kiwi Inawera</a><b>€ 2,80</b></div></body></html>';return '<html><body></body></html>'}
 throw new Error('onverwacht '+u)}});
ok(await E(()=>!!$('bpCard')),'kaart');
ok(await E(()=>bpCands().map(c=>c.it.name).join('|'))==='Super Aromas - Cola|Inawera - Kiwi|Capella - Mango','kandidaten: zonder prijs eerst, dan oud; recent en nicotine niet '+await E(()=>bpCands().map(c=>c.it.name).join('|')));
await E(()=>bpRun(15));await p.waitForTimeout(300);
const R=await E(()=>BP.rows.map(r=>[r.it.name,r.b.sh.id,r.b.ml,Math.round(r.b.eur*100)/100]));
const cola=R.find(r=>/Cola/.test(r[0])),kiwi=R.find(r=>/Kiwi/.test(r[0])),mango=R.find(r=>/Mango/.test(r[0]));
ok(cola&&cola[1]==='es'&&cola[2]===10&&cola[3]===1.5,'cola: goedkoopste per ml is Spanje 1,50 (10 ml) '+JSON.stringify(R));
ok(kiwi&&kiwi[1]==='es'&&kiwi[2]===10&&kiwi[3]===2.8,'kiwi: maat uit voorraad aangenomen');
ok(!mango,'mango: geen variant van 10 ml → geen voorstel '+JSON.stringify(mango));
ok(await E(()=>!BP.run&&/voorstellen/.test(BP.msg)),'klaar-melding '+await E(()=>BP.msg));
ok(await E(()=>!CALLS.some(u=>/cola-longfill\.js/.test(u))),'longfill-treffer genegeerd (naam) ');
await E(()=>bpApply(0));ok(await E(()=>{const it=inventory[0];return it.price>0&&it.size===10&&it.pshop&&it.pt>0&&it.ph&&it.ph.length>=1}),'toegepast + prijsverloop');
await E(()=>bpApplyAll());ok(await E(()=>inventory[3].price===2.8&&BP.rows.length===0),'alles toepassen');
await E(()=>undoDo());ok(await E(()=>!(inventory[3].price>0)),'ongedaan maken');
// opnieuw: alleen nog niet geprobeerde
ok(await E(()=>bpCands().length===0),'niet opnieuw proberen in dezelfde sessie');
await E(()=>{NAT._ok=false});await E(()=>{BP.run=false;bpRun(5)});
ok(errs.length===0,'fouten '+errs.join('|'));
console.log('v175:',bad?'FAILS '+bad:'NO ERRORS');await b.close()})();
