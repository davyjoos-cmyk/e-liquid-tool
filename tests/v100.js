const {chromium}=require('/opt/npm-tools/node_modules/playwright');
(async()=>{const b=await chromium.launch({executablePath:'/usr/bin/google-chrome',args:['--no-sandbox']});const pg=await (await b.newContext({viewport:{width:390,height:800}})).newPage();const e=[];pg.on('pageerror',x=>e.push(x.message));pg.on('console',m=>{if(m.type()==='error')e.push('console:'+m.text())});
await pg.goto('file://'+process.argv[2]);await pg.waitForTimeout(800);await pg.addStyleTag({content:'#bkBar,#undoBar{display:none!important}'});
await pg.evaluate(()=>{const d=document.getElementById('lmMore');if(d)d.open=true});
const F=[],T=(c,m)=>{if(!c)F.push(m)};
await pg.evaluate(()=>{inventory.length=0;inventory.push({name:'Aroma A',ml:10,size:10,price:3},{name:'Aroma B',ml:10,size:10,price:3});saved.length=0;steep.length=0;liquids.length=0;switchTab('liq');grpSet('liq','liq')});
T(await pg.evaluate(()=>getComputedStyle($('lmCard')).display!=='none'&&$('lmRows').children.length===1),'kaart zichtbaar met 1 rij');
await pg.fill('#lmName','Mijn custard');await pg.fill('#lmMl','50');await pg.fill('#lmNic','3');await pg.fill('#lmVg','70');await pg.fill('#lmSteep','14');await pg.fill('#lmPrice','12.5');await pg.fill('#lmB','60');await pg.fill('#lmRoom','Keuken');
await pg.fill('#lmRows input[list]','Aroma A');await pg.fill('#lmRows input[type=number]','5');
await pg.click('#lmCard button:has-text("+ aroma")');
await pg.fill('#lmRows > div:nth-child(2) input[list]','Aroma B');await pg.fill('#lmRows > div:nth-child(2) input[type=number]','3');
const out=await pg.evaluate(()=>$('lmOut').textContent);
T(/Recept voor 50 ml/.test(out)&&/aroma 8\.0%/.test(out),'recept koptekst '+out.slice(0,80));
T(/Nicotineshot \(20 mg\/ml\)7\.50 ml/.test(out),'nicbase 7.5 ml '+out.slice(0,200));
T(/Aroma A2\.50 ml/.test(out)&&/Aroma B1\.50 ml/.test(out),'aroma ml');
// VG = 50*0.7 - 7.5*0.5 = 31.25 ; PG = 50-7.5-4-31.25=7.25
T(/VG31\.25 ml/.test(out)&&/PG7\.25 ml/.test(out),'VG/PG');
await pg.click('#lmNs');T(await pg.evaluate(()=>LM.nt==='salts'),'salts');await pg.click('#lmNf');
await pg.check('#lmStk');
await pg.click('#lmCard button.b1');await pg.waitForTimeout(300);
const R=await pg.evaluate(()=>{const l=liquids[0];return{n:liquids.length,l,s:saved.length,st:steep.length,a:inventory.map(i=>i.ml),ls:JSON.parse(localStorage.getItem('vape_liquids'))[0].name,sv:JSON.parse(localStorage.getItem('vape_saved_recipes')).length}});
T(R.n===1&&R.l.name==='Mijn custard'&&R.l.ml===50&&R.l.nic===3&&R.l.vg===70,'liquid opgeslagen');
T(R.l.flavors.length===2&&R.l.flavors[0].pct===5,'aroma\'s');T(R.l.rcp&&R.l.rcp.nicMl===7.5&&R.l.rcp.aroma.length===2,'volledig recept bewaard');
T(R.l.price===12.5&&Math.abs(R.l.cpm-0.25)<1e-6&&R.l.bottle===60&&R.l.meas.cap===60&&R.l.room==='Keuken'&&R.l.steepDays===14,'prijs, fles, kamer, steep');
T(R.s===1&&R.sv===1,'ook als recept');T(R.st===1,'steepkalender');T(R.a[0]===7.5&&R.a[1]===8.5,'voorraad afgetrokken '+R.a);T(R.ls==='Mijn custard','localStorage');
T(await pg.evaluate(()=>/Mijn custard/.test($('liqs').textContent)),'zichtbaar in lijst');
T(await pg.evaluate(()=>$('lmName').value===''&&$('lmRows').children.length===1),'formulier leeg');
// waarschuwingen
await pg.fill('#lmMl','50');await pg.fill('#lmVg','95');await pg.fill('#lmRows input[list]','Onbekend X');await pg.fill('#lmRows input[type=number]','25');
T(await pg.evaluate(()=>/Zeer hoge VG/.test($('lmOut').textContent)&&/Totaal aroma/.test($('lmOut').textContent)),'recept-check in formulier');
await pg.click('#lmCard button.b1');await pg.waitForTimeout(200);T(await pg.evaluate(()=>liquids.length===1),'zonder naam niet toegevoegd');
// van huidig recept
await pg.evaluate(()=>{switchTab('calc');$('recipeName').value='Van calc';flavors=[{name:'Aroma A',pct:4}];renderFlavors();calculate();switchTab('liq');grpSet('liq','liq');lmFromRecipe()});
T(await pg.evaluate(()=>$('lmName').value==='Van calc'&&LM.rows.some(r=>r.name==='Aroma A')),'van huidig recept');
T(await pg.evaluate(()=>document.documentElement.scrollWidth<=390),'geen horizontale scroll');
console.log(JSON.stringify(F),e.length?e:'NO ERRORS');await b.close()})();
