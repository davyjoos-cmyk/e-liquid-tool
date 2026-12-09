const {chromium}=require('/opt/npm-tools/node_modules/playwright');
(async()=>{const b=await chromium.launch({executablePath:'/usr/bin/google-chrome'});let bad=0;const ok=(c,m)=>{if(!c){bad++;console.log('FAIL',m)}};
// migratie: oude 0-waarden worden weer 'onbekend'
const ctx=await b.newContext({viewport:{width:393,height:873}});await ctx.addInitScript(()=>{if(!localStorage.getItem('vape_steep0')&&!localStorage.getItem('vape_inv_master')){localStorage.setItem('vape_inv_master',JSON.stringify([{name:'Oud nul',ml:10,steep:0,rec:3,max:5},{name:'Oud zeven',ml:10,steep:7}]))}});
const errs=[];const p=await ctx.newPage();p.on('pageerror',e=>errs.push(e.message));
await p.goto('file://'+process.argv[2]);await p.waitForTimeout(2500);const E=f=>p.evaluate(f);
ok(await E(()=>{const a=inventory.find(x=>x.name==='Oud nul'),z=inventory.find(x=>x.name==='Oud zeven');return a&&a.steep===undefined&&z&&z.steep===7}),'migratie: oude 0 weg, 7 blijft: '+await E(()=>JSON.stringify(inventory.slice(0,2))));
await E(()=>{inventory.length=0;inventory.push({name:'Instant TEST',ml:10,size:10,price:5,brand:'X',cat:'fruit',rec:3,max:5,use:'MTL',carrier:'PG',desc:'d',tips:'t',rv:'r'},{name:'Onbekend TEST',ml:10,size:10,price:5,brand:'X',cat:'fruit',rec:3,max:5,use:'MTL',carrier:'PG',desc:'d',tips:'t',rv:'r',steep:5});switchTab('inv');grpSet('inv','aroma');renderInventory()});
// invoer in de lijst
await E(()=>{editIdx=0;renderInventory()});
ok(await E(()=>!!document.querySelector('#inv input[onchange*="setInvF(0,\'steep\'"]')),'steepveld in bewerkpaneel');
await E(()=>setInvF(0,'steep','0'));ok(await E(()=>inventory[0].steep===0),'0 wordt opgeslagen als 0');
ok(await E(()=>document.querySelector('#inv input[onchange*="setInvF(0,\'steep\'"]').value==='0'),'veld toont 0');
ok(await E(()=>/meteen klaar/.test($('inv').textContent)),'tag "meteen klaar"');
ok(await E(()=>govAroma(inventory[0]).indexOf('steep')<0),'0 telt niet als ontbrekend');
await E(()=>setInvF(0,'steep',''));ok(await E(()=>inventory[0].steep===undefined&&govAroma(inventory[0]).includes('steep')),'blanco = ontbrekend gegeven');
ok(await E(()=>!/meteen klaar/.test($('inv').textContent)),'geen tag bij blanco');
await E(()=>setInvF(0,'steep','0,'));ok(await E(()=>inventory[0].steep===0),'rommel wordt 0 (niet NaN)');
await E(()=>setInvF(0,'steep','3'));ok(await E(()=>inventory[0].steep===3),'3 dagen');
await E(()=>setInvF(0,'steep','-2'));ok(await E(()=>inventory[0].steep===0),'negatief wordt 0');
// overzicht Wat ontbreekt er
await E(()=>{delete inventory[1].steep;GOV.open=null});
ok(await E(()=>govData().A.steep&&govData().A.steep.some(x=>x.n==='Onbekend TEST')),'overzicht toont blanco steep');
await E(()=>govSet('A','steep',1,'0'));ok(await E(()=>inventory[1].steep===0&&!(govData().A.steep||[]).some(x=>x.n==='Onbekend TEST')),'invullen van 0 in het overzicht werkt');
await E(()=>govSet('A','steep',1,'-1'));ok(await E(()=>inventory[1].steep===0),'negatief wordt geweigerd');
// steepGuess: bekend 0 = geen schatting
await E(()=>{inventory[0].cat='bakkerij';inventory[0].steep=0;flavors.length=0;flavors.push({name:'Instant TEST',pct:5,id:1});});
ok(await E(()=>steepGuess()===0),'bekende 0: geen categorie-schatting: '+await E(()=>steepGuess()));
await E(()=>{delete inventory[0].steep});ok(await E(()=>steepGuess()>=0),'onbekend: schatting mag');
// export
ok(await E(()=>{inventory[0].steep=0;return typeof lsAll==='function'&&/"steep":0/.test(JSON.stringify(inventory))}),'0 blijft in de gegevens');
ok(errs.length===0,'geen JS-fouten '+errs.join('|'));
console.log(bad?'FAILS '+bad:'OK');await b.close();process.exit(bad?1:0)})();
