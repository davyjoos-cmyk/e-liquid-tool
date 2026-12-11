const {chromium}=require('/opt/npm-tools/node_modules/playwright');const zlib=require('zlib');
const content="BT /F1 12 Tf (Safety Data Sheet) Tj ET\nBT [(CAS-No.: 431)-3(-03-8 Diacetyl)] TJ ET\nBT (Relative density 1,05 g/cm3) Tj ET\nBT (Flash point 98 C) Tj ET\nBT (Vanillin 121-33-5 and bogus 123-45-6) Tj ET";
const pdf=Buffer.concat([Buffer.from('%PDF-1.4\n1 0 obj\n<< /Filter /FlateDecode >>\nstream\n'),zlib.deflateSync(Buffer.from(content)),Buffer.from('\nendstream\nendobj\n%%EOF')]);
(async()=>{const b=await chromium.launch({executablePath:'/usr/bin/google-chrome'});let bad=0;const ok=(c,m)=>{if(!c){bad++;console.log('FAIL',m)}};
const p=await (await b.newContext({viewport:{width:393,height:873}})).newPage();const errs=[];p.on('pageerror',e=>errs.push(e.message));
await p.goto('file://'+process.argv[2]);await p.waitForTimeout(1500);
const r=await p.evaluate(async(arr)=>{const u8=new Uint8Array(arr);const t=await pdfText(u8);return{t,p:sdsParse(t)}},[...pdf]);
ok(/Safety Data Sheet/.test(r.t)&&/431-03-8/.test(r.t),'pdf-tekst gelezen: '+r.t.slice(0,80));
ok(r.p.safe.diacetyl==='ja'&&r.p.safe.vanil==='ja'&&!r.p.safe.ap,'CAS herkend');ok(r.p.cas.length===2,'ongeldig CAS genegeerd '+r.p.cas);ok(r.p.dens===1.05&&r.p.flash===98,'dichtheid/vlampunt');
ok(await p.evaluate(()=>casOk('431-03-8')&&!casOk('123-45-6')),'checksum');
await p.evaluate((arr)=>{NAT._ok=true;inventory.length=0;inventory.push({id:1,name:'Capella - Custard',ml:10,size:10,price:3,purl:'https://shop.test/p/custard',xf:{safe:{diacetyl:'nee'}}},{id:2,name:'TPA - Vanilla',ml:0,wish:true,purl:'https://shop.test/p/v'});
window.natGet=async u=>{if(/products\.json/.test(u)){const pg=+(u.match(/page=(\d+)/)||[,1])[1];return JSON.stringify({products:pg>1?[]:[{title:'Strawberry',vendor:'Capella',handle:'strawberry',product_type:'Flavor Concentrate',variants:[{title:'10ml',price:'3.50',available:true,barcode:'1234567890123',sku:'CAP-S10'},{title:'30ml',price:'7.00',available:true,barcode:'1234567890123',sku:'CAP-S30'}]},{title:'Capella - Custard',vendor:'Capella',handle:'custard',variants:[{title:'10ml',price:'3',available:true,barcode:'999888777666',sku:'C1'}]},{title:'Empty Bottle 30ml',vendor:'Capella',handle:'bottle',variants:[{title:'30ml',price:'1',available:true}]}]})}return '<html><body><a href="/files/custard-sds.pdf">Safety Data Sheet</a></body></html>'};
window.sdsBin=async()=>new Uint8Array(arr);window.cmSleep=undefined},[...pdf]);
// psMoreIt hook gebruikt o.apply; test sdsRun direct
await p.evaluate(()=>{window.cmSleep=ms=>Promise.resolve()});
await p.evaluate(async()=>{await sdsRun()});
const a=await p.evaluate(()=>({x:inventory[0].xf,html:xfHTML(inventory[0])}));
ok(a.x.sds&&a.x.sds.cas.includes('431-03-8')&&a.x.safe.diacetyl==='ja'&&a.x.safe.vanil==='ja','SDS toegepast, nee -> ja: '+JSON.stringify(a.x).slice(0,150));ok(/Veiligheidsblad/.test(a.html)&&/SDS: echt/.test(a.html)&&/dichtheid 1.05/.test(a.html),'weergave');
ok(await p.evaluate(()=>inventory[0].dens===1.05),'dichtheid ingevuld');
// catalogus
await p.evaluate(()=>{const S=psShops();S.length=0;S.push({id:'t1',name:'TestShop',url:'https://shop.test/search?q={q}&type=product',cur:'£',code:'GBP',rate:1.15,shopify:true,on:true});store('vape_shops',S)});
await p.evaluate(async()=>{await catRun()});
const c=await p.evaluate(()=>({rows:EB.rows,xf:inventory[0].xf,msg:EB.msg}));
ok(c.rows.length===1&&c.rows[0].name==='Capella - Strawberry'&&c.rows[0].ml===30&&Math.abs(c.rows[0].price-8.05)<.01,'nieuwe aroma, fles/bestaande overgeslagen: '+JSON.stringify(c.rows));ok(c.xf.ean==='999888777666','EAN bij bestaand aroma');
await p.evaluate(()=>ebAddAll());ok(await p.evaluate(()=>{const w=inventory.find(i=>i.name==='Capella - Strawberry');return w&&w.wish&&w.size===30&&w.xf.ean==='1234567890123'}),'op wensenlijst');
// winkel testen
await p.evaluate(()=>{window.natGet=async u=>{if(/bad\.test/.test(u))throw new Error('HTTP 404');return JSON.stringify({products:[{}]})}});
await p.evaluate(async()=>{$('ebDom').value='https://www.good.test/x';await shopTest()});ok(await p.evaluate(()=>psShops().some(s=>/good\.test/.test(s.url)&&s.shopify)),'winkel toegevoegd');
await p.evaluate(async()=>{$('ebDom').value='bad.test';await shopTest()});ok(await p.evaluate(()=>!psShops().some(s=>/bad\.test/.test(s.url))&&/werkt niet/.test(EB.msg)),'slechte winkel geweigerd');
ok(await p.evaluate(()=>!!$('ebCard')),'kaart bestaat');
ok(errs.length===0,'geen fouten '+errs.join('|'));console.log(bad?bad+' FOUT(EN)':'ALLES OK');await b.close()})();
