const {chromium}=require('/opt/npm-tools/node_modules/playwright');
(async()=>{const b=await chromium.launch({executablePath:'/usr/bin/google-chrome'});let bad=0;const ok=(c,m)=>{if(!c){bad++;console.log('FAIL',m)}};
const errs=[];const p=await (await b.newContext({viewport:{width:393,height:873}})).newPage();p.on('pageerror',e=>errs.push(e.message));
await p.addInitScript(()=>{if(localStorage.getItem('seed'))return;localStorage.setItem('seed','1');
 localStorage.setItem('vape_inv_master',JSON.stringify([{id:1,name:'Super Aromas - Cola',ml:10,size:10,price:0},{id:2,name:'TPA - Cola',ml:10,size:10}]))});
await p.goto('file://'+process.argv[2]);await p.waitForTimeout(1500);const E=fn=>p.evaluate(fn);
await E(()=>{NAT._ok=true;window.CALLS=[];natGet=async u=>{CALLS.push(u);
 if(/nomnomz\.co\.uk\/search\/suggest\.json/.test(u))return JSON.stringify({resources:{results:{products:[{title:'Cola - Super Aromas',url:'/products/cola-super-aromas?_pos=1',price:'1.99',available:true},{title:'Cola Longfill - Pixie Juice',url:'/products/cola-longfill',price:'5.99',available:false}]}}});
 if(/products\/cola-super-aromas\.js/.test(u))return JSON.stringify({variants:[{title:'10ml',price:199,available:true},{title:'30ml',price:499,available:true}]});
 if(/esmokingspain/.test(u))return '<html><body><div class="p"><a href="/cola-aroma-p-12.html">Aroma Cola Super</a><span>4,50 €</span></div><div class="p"><a href="/vanille-p-3.html">Vanille</a><span>3,00 €</span></div><div class="p"><a href="/cola-xl-p-13.html" title="Cola XL 30ml"><img alt=""></a><b>€ 9,90</b></div></body></html>';
 throw new Error('onverwacht '+u)}});
ok(await E(()=>psShops().length===3&&psShops()[2].id==='lv'&&psShops()[0].cur==='£'&&psShops()[1].cur==='€'),'standaardwinkels');
ok(await E(()=>psQuery(inventory[0])==='Super Aromas Cola'&&psQuery(inventory[1])==='TPA Cola'),'zoekterm '+await E(()=>psQuery(inventory[0])));
ok(await E(()=>psNum('1.299,50')===1299.5&&psNum('4,50')===4.5&&psNum('£1.99')===1.99&&psNum('1,299.50')===1299.5),'psNum');
await E(()=>{switchTab('inv');editIdx=0;renderInventory()});ok(await E(()=>!!$('psBox-0')),'knop in aroma-editor');
await E(()=>psOpen(0));await p.waitForTimeout(1500);
const r=await E(()=>PS.res[0].map(x=>({s:x.sh.id,n:x.r.length,t:x.r.map(y=>y.t+'|'+y.p)})));
ok(r.length===3&&r[0].n===2&&r[0].t[0]==='Cola - Super Aromas|1.99','nomnomz '+JSON.stringify(r));
ok(r[1].n===2&&r[1].t.some(t=>/Aroma Cola Super\|4.5/.test(t))&&r[1].t.some(t=>/Cola XL 30ml\|9.9/.test(t))&&!r[1].t.some(t=>/Vanille/.test(t)),'spanje '+JSON.stringify(r[1]));
const html=await E(()=>$('psOut-0')?$('psOut-0').textContent:'(geen box)');
ok(/£1,99 ≈ €2,29/.test(html),'omrekening in lijst '+html.slice(0,200));
ok(/€4,50/.test(html)&&!/€4,50 ≈/.test(html),'euro zonder omrekening');
// Shopify: varianten kiezen
await E(()=>psPick(0,'nn',0));await p.waitForTimeout(500);
ok(await E(()=>/30ml/.test($('psV-0-nn-0').textContent)&&/£4,99 ≈ €5,74/.test($('psV-0-nn-0').textContent)),'varianten '+await E(()=>$('psV-0-nn-0').textContent));
await E(()=>psApply(0,'nn',0,1));
const a=await E(()=>({p:inventory[0].price,s:inventory[0].size,sh:inventory[0].pshop,u:inventory[0].purl}));
ok(a.p===5.74&&a.s===30&&a.sh==='Nom Nomz'&&/products\/cola-super-aromas$/.test(a.u),'toegepast '+JSON.stringify(a));
// Spanje direct
await E(()=>psPick(0,'es',0));
ok(await E(()=>inventory[0].price===4.5&&inventory[0].pshop==='eSmokingSpain'),'spanje toegepast');
// koers aanpassen
await E(()=>{psShopSet(0,'rate','1,20');return 1});
ok(await E(()=>psShops()[0].rate===1.2&&psEur(psShops()[0],10)===12),'koers aanpassen');
await E(()=>psCur(1,'£'));ok(await E(()=>psShops()[1].cur==='£'&&psShops()[1].rate>0&&psShops()[1].rate!==1),'munt wijzigen');
await E(()=>psCur(1,'€'));ok(await E(()=>psShops()[1].rate===1),'terug naar euro');
// meerdere flesjes: geen overschrijving
await E(()=>{inventory[1].fl=[{ml:10,price:3},{ml:30,price:8}];psSet(1,psShops()[0],{u:'x'},2,'');});
ok(await E(()=>!inventory[1].purl&&inventory[1].fl[0].price===3),'fl niet overschreven');
// koers ophalen
await E(()=>{natGet=async u=>{if(/frankfurter/.test(u))return JSON.stringify({rates:{EUR:1.1634}});throw 1}});
await E(()=>psOpen(0));await E(()=>psRate(0,0));ok(await E(()=>psShops()[0].rate===1.1634),'actuele koers');
// zonder apk
await E(()=>{NAT._ok=false;psOpen(0)});
ok(errs.length===0,'fouten '+errs.join('|'));
console.log('v158:',bad?'FAILS '+bad:'NO ERRORS');await b.close()})();
