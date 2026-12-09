const {chromium}=require('/opt/npm-tools/node_modules/playwright');
(async()=>{const b=await chromium.launch({executablePath:'/usr/bin/google-chrome'});let bad=0;const ok=(c,m)=>{if(!c){bad++;console.log('FAIL',m)}};
const errs=[];const p=await (await b.newContext({viewport:{width:393,height:873}})).newPage();p.on('pageerror',e=>errs.push(e.message));
await p.goto('file://'+process.argv[2]);await p.waitForTimeout(2500);const E=(f,a)=>p.evaluate(f,a);
await E(()=>{inventory.length=0;inventory.push({name:'Vanille Z',ml:10,size:10,price:5},{name:'Dubbel Z',ml:5,size:10});
saved.length=0;saved.push({id:11,name:'Appeltaart Z',targetMl:60,targetNic:3,targetVg:70,nicType:'free',flavors:[{name:'Vanille Z',pct:5}],blend:{}});
liquids.length=0;liquids.push({id:12,t:Date.now(),name:'Mango Z',ml:60,nic:3,vg:70,flavors:[{name:'Vanille Z',pct:5}],date:'01/01/2026'},{id:13,t:Date.now(),name:'Dubbel Z',ml:30,nic:3,vg:70,flavors:[],date:'01/01/2026'});
steep.length=0;renderInventory();renderSaved();renderLiquids();switchTab('inv');grpSet('inv','aroma');renderInventory()});
ok(await E(()=>!!$('crmBtn')),'knop bestaat');
// modus aan: banner + knop actief
await E(()=>crmTog());ok(await E(()=>CRM.on===1&&!!$('crmBan')&&document.body.classList.contains('crm')),'modus aan met banner');
// tik op niet-naam: niets gebeurt, modus blijft
await p.locator('#crmBan').scrollIntoViewIfNeeded();
await E(()=>{window.__t=[];const o=toast;});
// aroma-naam tikken
await p.locator('#inv b',{hasText:'Vanille Z'}).first().evaluate(e=>e.click());await p.waitForTimeout(300);
ok(await E(()=>CRM.on===0&&editIdx===0&&((document.querySelector('.pane.on')||{}).id==='tab-inv')),'aroma-naam opent het aroma in bewerken: editIdx='+await E(()=>editIdx));
ok(await E(()=>!!document.querySelector('#inv-0 #v70rn')||!!document.querySelector('#inv-0 input[onchange*="brand"]')),'bewerkpaneel met naam/merk zichtbaar');
// knoppen in de modus doen niets
await E(()=>crmTog());const n0=await E(()=>inventory.length);
await p.locator('#inv button[onclick*="rmInv(0)"]').first().evaluate(e=>e.click());await p.waitForTimeout(200);
ok(await E(()=>inventory.length)===n0&&await E(()=>CRM.on===1),'knoppen worden in de modus niet uitgevoerd, modus blijft aan');
await E(()=>crmOff());
// recept
await E(()=>{switchTab('saved');renderSaved();crmTog()});await p.waitForTimeout(200);
await p.locator('#saved b',{hasText:'Appeltaart Z'}).first().evaluate(e=>e.click());await p.waitForTimeout(300);
ok(await E(()=>QE.open.rec===0&&!!document.querySelector('[data-qp="rec"]')&&CRM.on===0),'recept-naam opent snelbewerken: '+await E(()=>QE.open.rec));
// liquid
await E(()=>{switchTab('liq');renderLiquids();crmTog()});await p.waitForTimeout(200);
await p.locator('#liqs b,#liqs .ct,#liqs span',{hasText:'Mango Z'}).first().evaluate(e=>e.click());await p.waitForTimeout(300);
ok(await E(()=>QE.open.liq===0&&!!document.querySelector('[data-qp="liq"]')),'liquid-naam opent snelbewerken: '+await E(()=>QE.open.liq));
// dubbelzinnig: Dubbel Z is aroma én liquid
await E(()=>{switchTab('liq');renderLiquids();crmTog()});await p.waitForTimeout(150);
await p.locator('#liqs b,#liqs .ct,#liqs span',{hasText:'Dubbel Z'}).first().evaluate(e=>e.click());await p.waitForTimeout(250);
const sh=await E(()=>$('crmSheet')?[...$('crmSheet').querySelectorAll('button')].map(x=>x.textContent):null);
ok(sh&&sh.length>=3&&sh.some(x=>/Aroma/.test(x))&&sh.some(x=>/Liquid/.test(x)),'dubbele naam: keuzescherm '+JSON.stringify(sh));
await E(()=>{[...$('crmSheet').querySelectorAll('button')].find(x=>/Aroma/.test(x.textContent)).click()});await p.waitForTimeout(300);
ok(await E(()=>editIdx===1&&CRM.on===0&&!$('crmSheet')),'keuze brengt je bij het aroma');
// rommel tikken
await E(()=>{switchTab('calc');crmTog()});await p.waitForTimeout(100);
await p.locator('nav button').first().evaluate(e=>e.click());await p.waitForTimeout(150);
ok(await E(()=>CRM.on===1),'tik op niets herkenbaars: modus blijft aan');
await E(()=>$('crmBan').querySelector('button').click());ok(await E(()=>CRM.on===0&&!$('crmBan')),'Stop zet de modus uit');
ok(errs.length===0,'geen JS-fouten '+errs.join('|'));
console.log(bad?'FAILS '+bad:'OK');await b.close();process.exit(bad?1:0)})();
