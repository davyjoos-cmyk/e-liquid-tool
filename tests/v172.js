const {chromium}=require('/opt/npm-tools/node_modules/playwright');
(async()=>{const b=await chromium.launch({executablePath:'/usr/bin/google-chrome'});let bad=0;const ok=(c,m)=>{if(!c){bad++;console.log('FAIL',m)}};
const errs=[];const p=await (await b.newContext({viewport:{width:393,height:873}})).newPage();p.on('pageerror',e=>errs.push(e.message));
await p.addInitScript(()=>{if(localStorage.getItem('seed'))return;localStorage.setItem('seed','1');const d=new Date().toISOString().slice(0,10);
 localStorage.setItem('vape_inv_master',JSON.stringify([
 {id:1,name:'TPA - Cola',ml:10,size:10,price:4},{id:2,name:'Cola (TPA)',ml:5,size:10,price:0},{id:3,name:'Capella Vanilla',ml:20,size:10,price:5},
 {id:4,name:'Inawera - Custard',ml:8},{id:5,name:'Mystery X',ml:1},{id:6,name:'Geekvape Coilpack Z',ml:1}]));
 localStorage.setItem('vape_saved_recipes',JSON.stringify([{id:1,name:'R',targetMl:60,targetNic:3,targetVg:70,nicType:'freebase',flavors:[{name:'Cola (TPA)',pct:5},{name:'Capella Vanilla',pct:2}]}]));
 localStorage.setItem('vape_liquids',JSON.stringify([{id:1,name:'Mijn liquid',ml:10,nic:3,vg:70,nt:'freebase',flavors:[],date:d}]));
 localStorage.setItem('vape_devs',JSON.stringify([{id:11,name:'Geekvape Wenax M2',status:'act',bt:'18650',bn:1}]));
 localStorage.setItem('vape_podinv',JSON.stringify([{id:21,name:'Onbekende pod',qty:1,min:1}]))});
await p.goto('file://'+process.argv[2]);await p.waitForTimeout(1500);const E=fn=>p.evaluate(fn);
await E(()=>switchTab('insights'));await p.waitForTimeout(300);ok(await E(()=>!!$('gmCard')),'kaart');
const mock=(o)=>p.evaluate(o=>{window.__P=[];gText=async(pr,op)=>{window.__P.push([pr,op]);return o},0},o);
// 1 dubbels
await mock({groepen:[['TPA - Cola','Cola (TPA)'],['Mystery X','Bestaat niet'],['Capella Vanilla']]});await E(()=>gmDup());
ok(await E(()=>GM.list.length===1&&/Cola/.test(GM.list[0].h)&&/TPA - Cola/.test(__P[0][0])&&__P[0][1].json===true),'dubbels voorstel');
await E(()=>gmApply(0));ok(await E(()=>inventory.length===5&&saved[0].flavors[0].name==='TPA - Cola'||saved[0].flavors[0].name==='Cola (TPA)'),'samengevoegd '+await E(()=>JSON.stringify(inventory.map(x=>x.name))));
// 2 normaliseren
await mock({namen:{'Capella Vanilla':'Capella - Vanilla','Mystery X':'geen streepje','Onbekend':'A - B'}});await E(()=>gmNorm());
ok(await E(()=>GM.list.length===1),'normaliseren: 1 geldig voorstel');await E(()=>gmApplyAll());
ok(await E(()=>inventory.some(x=>x.name==='Capella - Vanilla'&&x.alias[0]==='Capella Vanilla')&&saved[0].flavors.some(f=>f.name==='Capella - Vanilla')),'hernoemd + verwijzing + alias');
// 3 merk
await mock({merken:{'A: Mystery X':'Mysterie','A: Inawera - Custard':'Inawera','L: Mijn liquid':'Zelf','A: Verzonnen':'X'}});await E(()=>gmBrand());
ok(await E(()=>GM.list.length===2),'merk: 2 voorstellen '+await E(()=>GM.list.length));await E(()=>gmApplyAll());
ok(await E(()=>liquids[0].brand==='Zelf'&&inventory.find(x=>x.name==='Mystery X').brand==='Mysterie'&&!inventory.find(x=>x.name==='Inawera - Custard').brand),'merken gezet');
// 4 geen aroma
await mock({namen:{'Geekvape Coilpack Z':'coil','Mystery X':'ander'}});await E(()=>{GM.off=0;gmMis()});
ok(await E(()=>GM.list.length===2),'misplaatst: 2');
const n0=await E(()=>inventory.length);await E(()=>gmApplyAll());
ok(await E(()=>!inventory.some(x=>x.name==='Geekvape Coilpack Z')&&gear.some(g=>/Coilpack/.test(g.name))&&inventory.find(x=>x.name==='Mystery X').noGap===true),'coil verplaatst, onbekend genegeerd');
// 5 land
await mock({merken:{'TPA':'Verenigde Staten','Capella':'onbekend','Verzonnen':'Mars'}});await E(()=>gmLand());
ok(await E(()=>GM.list.length===1),'land: 1');await E(()=>gmApplyAll());ok(await E(()=>BRI.TPA==='Verenigde Staten'&&JSON.parse(localStorage.getItem('vape_brandinfo')).TPA==='Verenigde Staten'),'land bewaard');
await E(()=>{switchTab('insights');ciRender()});ok(await E(()=>/TPA \(Verenigde Staten\)/.test($('ciOut').textContent)),'land in merkstatistiek');
// 6 vertalen
await mock('Zoete aardbei');await E(()=>{$('gmTxt').value='Sweet strawberry';gmVert()});await p.waitForTimeout(100);ok(await E(()=>/Zoete aardbei/.test($('gmOut').textContent)&&__P[0][1].json===false),'vertaling');
// 7 compat
await mock({onderdelen:{'Onbekende pod':['Geekvape Wenax M2','Bestaat niet']}});await E(()=>gmComp());
ok(await E(()=>GM.list.length===1),'compat: 1');await E(()=>gmApplyAll());ok(await E(()=>podinv[0].dv&&podinv[0].dv[0]===11),'gekoppeld');
// annuleren
await E(()=>{gText=async()=>{throw new Error('Geannuleerd')};GM.list=[];gmDup()});await p.waitForTimeout(100);ok(await E(()=>GM.list.length===0),'annuleren veilig');
ok(errs.length===0,'fouten '+errs.join('|'));
console.log('v172:',bad?'FAILS '+bad:'NO ERRORS');await b.close()})();
