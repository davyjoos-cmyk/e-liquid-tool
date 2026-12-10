const {chromium}=require('/opt/npm-tools/node_modules/playwright');
(async()=>{const b=await chromium.launch({executablePath:'/usr/bin/google-chrome'});let bad=0;const ok=(c,m)=>{if(!c){bad++;console.log('FAIL',m)}};
const errs=[];const p=await (await b.newContext({viewport:{width:393,height:873}})).newPage();p.on('pageerror',e=>errs.push(e.message));
await p.goto('file://'+process.argv[2]);await p.waitForTimeout(2500);const E=(f,a)=>p.evaluate(f,a);
ok(await E(()=>psShops().some(x=>x.id==='lv'&&x.cur==='€'&&/\{q\}/.test(x.url))),'Le Vapoteur Discount staat standaard in de lijst');
ok(await E(()=>load('vape_shops_lv',0)===1),'migratie eenmalig');
// verwijderen blijft verwijderd na herladen
await E(()=>{const i=psShops().findIndex(x=>x.id==='lv');psShopDel(i,0)});
ok(await E(()=>!psShops().some(x=>x.id==='lv')),'verwijderd');
await p.reload();await p.waitForTimeout(2000);
ok(await E(()=>!psShops().some(x=>x.id==='lv')),'komt niet terug na herstart');
// toevoegen
await E(()=>{inventory.length=0;inventory.push({id:1,name:'Kiwi',ml:5,size:10});switchTab('inv');renderInventory();const d=document.createElement('div');d.id='psOut-0';document.body.appendChild(d);psShopsUI(0)});
ok(await E(()=>!!$('psNewN')&&!!document.querySelector('input[type=url]')),'toevoegformulier en url-veld aanwezig');
await E(()=>{$('psNewN').value='Test Shop';$('psNewU').value='https://shop.example/zoek?query={q}';psShopAdd(0)});
ok(await E(()=>psShops().some(x=>x.name==='Test Shop'&&x.url.includes('{q}'))),'winkel toegevoegd');
await E(()=>{$('psNewN').value='Slecht';$('psNewU').value='https://shop.example/zoek';psShopAdd(0)});
ok(await E(()=>!psShops().some(x=>x.name==='Slecht')),'link zonder {q} geweigerd');
// zoeken via nieuwe winkel (nep-netwerk, algemene parser)
await E(()=>{window.natGet=async u=>'<html><body><div class="p"><a href="/p/kiwi-10ml">Kiwi aroma 10ml</a><span>€ 3,95</span></div></body></html>'});
const r=await E(async()=>{const sh=psShops().find(x=>x.name==='Test Shop');return JSON.stringify(await psSearchShop(sh,'Kiwi'))});
ok(/Kiwi aroma/.test(r)&&/3.95/.test(r),'zoeken via nieuwe winkel geeft treffer: '+r);
// url bewerken
await E(()=>{const n=psShops().findIndex(x=>x.name==='Test Shop');psShopSet(n,'url','https://shop.example/s?q={q}')});
ok(await E(()=>psShops().find(x=>x.name==='Test Shop').url==='https://shop.example/s?q={q}'),'zoeklink aanpasbaar');
ok(errs.length===0,'geen pagina-fouten: '+errs.join(' | '));
console.log(bad?'FAILED '+bad:'OK');await b.close();process.exit(bad?1:0)})();
