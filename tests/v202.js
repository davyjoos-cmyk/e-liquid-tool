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
// rest van de productpagina overnemen
const PNG='iVBORw0KGgoAAAANSUhEUgAAAAEAAAABCAYAAAAfFcSJAAAADUlEQVR42mNkYPhfDwAChwGA60e6kgAAAABJRU5ErkJggg==';
const HTML=`<html><head><title>Capella Kiwi 10ml</title><meta property="og:image" content="https://cdn.example.com/k.jpg"></head><body><main><h1>Capella Kiwi 10 ml</h1><p>Brand: Capella</p><p>Recommended use: 3-6%. Steep time: 2 days. PG based</p></main><script type="application/ld+json">{"@type":"Product","name":"Capella Kiwi 10ml","brand":{"name":"Capella"},"offers":{"price":"3.50","priceCurrency":"EUR"}}</script></body></html>`;
await E(([h,png])=>{NAT._ok=true;window.natGet=async()=>h;window.natP=()=>({request:async()=>({status:200,headers:{'Content-Type':'image/png'},data:png}),schedule:async()=>{}});inventory.length=0;inventory.push({id:7,name:'Kiwi',ml:5,size:0,steep:0});store('vape_inv_master',inventory)},[HTML,PNG]);
await E(()=>psMore(0,'https://shop.example/p/kiwi'));
await p.waitForTimeout(400);
const o=await E(()=>JSON.stringify(inventory[0]));console.log(o);
ok(await E(()=>inventory[0].brand==='Capella'&&inventory[0].rec===4.5&&inventory[0].max===6),'merk, aanbevolen en maximum overgenomen');
ok(await E(()=>inventory[0].steep===0),'bestaande waarde (steep 0) niet overschreven');
ok(await E(()=>/^data:image\/jpeg/.test(imgGet('a7'))&&/<img/.test(aImg(inventory[0]))),'plaatje bij het aroma bewaard en getoond');
await E(()=>{inventory[0].brand='Eigen';inventory[0].rec=9;store('vape_inv_master',inventory)});
await E(()=>psMore(0,'https://shop.example/p/kiwi'));
ok(await E(()=>inventory[0].brand==='Eigen'&&inventory[0].rec===9),'ingevulde waarden blijven staan');
// bulkkaart: toepassen neemt ook de pagina over
await E(()=>{inventory.length=0;inventory.push({id:21,name:'Kiwi',ml:5,size:10},{id:22,name:'Kiwi2',ml:5,size:10});store('vape_inv_master',inventory);BP.gap=0;BP.rows=inventory.map(it=>({it,b:{eur:3.5,ml:10,price:3.5,sh:{name:'T',cur:'€'},x:{t:'Kiwi',u:'https://shop.example/p/k'+it.id}}}));bpInit();bpApplyAll()});
await p.waitForTimeout(1500);
ok(await E(()=>inventory.every(i=>i.price===3.5&&i.brand==='Capella'&&i.rec===4.5)),'bulk toepassen neemt ook pagina-gegevens over: '+await E(()=>JSON.stringify(inventory)));
await E(()=>{inventory.forEach(i=>{delete i.brand;delete i.rec;delete i.max});BP.rows=[{it:inventory[0],b:{eur:3.5,ml:10,price:3.5,sh:{name:'T',cur:'€'},x:{t:'Kiwi',u:'https://shop.example/p/k'}}}];$('bpMore').checked=false;bpApply(0)});
await p.waitForTimeout(600);
ok(await E(()=>inventory[0].brand===undefined),'met vinkje uit blijft het bij de prijs');
await E(()=>{BP.rows=[{it:inventory[0],b:{eur:3.5,ml:10,price:3.5,sh:{name:'T',cur:'€'},x:{t:'Kiwi',u:'https://shop.example/p/k'}}}];$('bpMore').checked=true;bpApply(0)});
await p.waitForTimeout(600);
ok(await E(()=>inventory[0].brand==='Capella'),'enkel toepassen neemt ook pagina-gegevens over');
ok(errs.length===0,'geen pagina-fouten: '+errs.join(' | '));
console.log(bad?'FAILED '+bad:'OK');await b.close();process.exit(bad?1:0)})();
