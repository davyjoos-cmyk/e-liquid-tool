const {chromium}=require('/opt/npm-tools/node_modules/playwright');
(async()=>{const b=await chromium.launch({executablePath:'/usr/bin/google-chrome',args:['--no-sandbox']});
const pg=await (await b.newContext({viewport:{width:360,height:800}})).newPage();const e=[];pg.on('pageerror',x=>e.push(x.message));pg.on('console',m=>{if(m.type()==='error')e.push('console:'+m.text())});pg.on('dialog',d=>d.accept());
await pg.goto('file://'+process.argv[2]);await pg.waitForTimeout(500);
const R=await pg.evaluate(()=>{const o={},T=(c,m)=>{if(!c)(o.FAIL=o.FAIL||[]).push(m)};
 const P=wsParse;
 let r=P(`Flavor Concentrate TPA Citrus Punch 10ml (nº120)
TPA
(1) 4,00 /5,00
Pomelo Lima Limón 10ml Porcentaje: 10% Tiempo Maceración: 15-20 días
2,49€ Add to Cart
TPA Citrus Punch Flavor Concentrate 10ml
Recommended dosage: 10%.
Maceration time: 15-20 days`);
 T(r.name==='Citrus Punch'&&r.brand==='TPA'&&r.ml===10&&r.price===2.49&&r.cur==='€'&&r.rec===10&&r.steep===20&&r.kind==='aroma'&&r.shop==='esmokingspain','tpa '+JSON.stringify(r));
 r=P(`Flavor Concentrate Fresh Cream FA Flavor Artisan 10ml (nº20)
FA Flavor Artisan
Dulces Crema Nata 10ml Porcentaje: 2-3% Tiempo Maceración: 20-30 días
2,36€ 2,99€ Add to Cart`);
 T(r.name==='Fresh Cream'&&r.brand==='FA'&&r.price===2.36&&r.rec===2.5&&r.max===3&&r.steep===30,'fa '+JSON.stringify(r));
 r=P(`Flavor Concentrate A&L Ultimate Sweet Edition Ragnarok 10ml (nº1)
A&L Arome
10ml
-21%
Features
Size: 10ml
Recommended Dilution: 5%
Recommended Steeping Time: 2 to 3 weeks`);
 T(r.brand==='A&L'&&/Ragnarok/.test(r.name)&&r.rec===5&&r.steep===21&&r.ml===10,'al '+JSON.stringify(r));
 r=P(`Flavor Concentrate Signature Route 66 Drops All In 10ml
Includes 10ml of premium concentrate in a 60ml bottle.
Characteristics: Format: 10ml of premium concentrate Bottle capacity: 60ml Nicotine strength: 3mg 10mg, 20mg (nicotine salts) Steady time: 7 to 15 days Flavor: Virginia tobacco, nuts
5,95€ Add to Cart`);
 T(r.brand==='Drops'&&/Signature Route 66/.test(r.name)&&r.ml===10&&r.bot===60&&r.steep===15&&r.nics.join()==='3,10,20'&&r.kind==='aroma','drops '+JSON.stringify(r));
 r=P(`Title: "Strawberry Ripe - TFA"
Brand/Vendor: "The Flavor Apprentice"
Price: "£1.79"
Size options: "10ml", "30ml", "60ml", "120ml"
Water soluble.
Ingredients: Artificial flavors, Propylene Glycol.
Requires mixing with Propylene Glycol and Vegetable Glycerine.
Do NOT vape neat!`);
 T(r.name==='Strawberry Ripe'&&r.brand==='TFA'&&r.price===1.79&&r.cur==='£'&&r.ml===10&&r.carrier==='PG'&&r.shop==='Nom Nomz','tfa '+JSON.stringify(r));
 r=P(`Dewy Glow Longfill - Nom Nomz
£4.49
50% PG / 50% VG
20ml/60ml`);
 T(r.name==='Dewy Glow'&&r.price===4.49&&r.ml===20&&r.bot===60&&r.vg===50&&r.kind==='aroma'&&r.brand==='Nom Nomz','longfill '+JSON.stringify(r));
 r=P(`Blue Razz Shortfill 50ml 70VG/30PG
£9.99
Nicotine strength: 3mg and 6mg`);
 T(r.kind==='liquid'&&r.ml===50&&r.vg===70&&r.price===9.99&&r.nics.join()==='3,6','short '+JSON.stringify(r));
 T(P('')===null,'leeg');
 // UI-flow
 switchTab('inv');inventory.length=0;liquids.length=0;
 $('wsTxt').value=`Flavor Concentrate TPA Citrus Punch 10ml (nº120)
Porcentaje: 10% Tiempo Maceración: 15-20 días
2,49€ Add to Cart`;wsRun();T($('wsN').value==='Citrus Punch'&&$('wsP').value==='2.49','velden '+$('wsP').value);
 wsAdd();let it=inventory.find(x=>/Citrus Punch/.test(x.name));T(it&&it.name==='Citrus Punch (TPA)'&&it.rec===10&&it.steep===20&&it.shop==='esmokingspain'&&it.size===10&&it.price===2.49,'toegevoegd '+JSON.stringify(it));T($('wsOut').innerHTML==='','gewist');
 $('wsTxt').value=`Flavor Concentrate TPA Citrus Punch 10ml (nº120)
Porcentaje: 10%
2,49€`;wsRun();wsAdd();T(inventory.filter(x=>/Citrus Punch/.test(x.name)).length===1&&(inventory[0].fl||[]).length>=1,'tweede flesje bij bestaand '+JSON.stringify(inventory[0]).slice(0,200));
 $('wsTxt').value=`Dewy Glow Longfill - Nom Nomz
£4.49
50% PG / 50% VG
20ml/60ml`;wsRun();T($('wsRate'),'koers veld');wsRate(1.2);T($('wsP').value==='5.39','koers '+$('wsP').value);wsAdd();it=inventory.find(x=>/Dewy/.test(x.name));T(it&&it.price===5.39&&/60 ml/.test(it.desc||'')&&it.shop==='Nom Nomz','longfill item '+JSON.stringify(it));
 $('wsTxt').value=`Blue Razz Shortfill 50ml 70VG/30PG
£9.99`;wsRun();T($('wsK').value==='liquid','soort liquid');wsAdd();const L=liquids.find(x=>/Blue Razz/.test(x.name));T(L&&L.ml===50&&L.vg===70&&L.nic===0&&Math.abs(L.cpm-(9.99*1.2/50))<.001,'liquid '+JSON.stringify(L));
 renderInventory();T(/Citrus Punch/.test(document.body.innerHTML),'zichtbaar');
 wsRun();T(/Plak eerst|Herkend/.test($('wsOut').textContent),'run leeg');
 return o});
console.log(JSON.stringify(R),e.length?e:'NO ERRORS');await b.close()})();
