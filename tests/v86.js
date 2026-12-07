const {chromium}=require('/opt/npm-tools/node_modules/playwright');
(async()=>{const b=await chromium.launch({executablePath:'/usr/bin/google-chrome',args:['--no-sandbox']});
const pg=await (await b.newContext({viewport:{width:360,height:800}})).newPage();const e=[];pg.on('pageerror',x=>e.push(x.message));pg.on('console',m=>{if(m.type()==='error')e.push('console:'+m.text())});pg.on('dialog',d=>d.accept());
await pg.goto('file://'+process.argv[2]);await pg.waitForTimeout(500);
const R=await pg.evaluate(async()=>{const o={},T=(c,m)=>{if(!c)(o.FAIL=o.FAIL||[]).push(m)};
 $('nicBaseMg').value=20;$('nicBaseVg').value=100;
 inventory.length=0;inventory.push(
  {id:1,name:'Strawberry Cream',ml:20,size:10,price:5,shop:'S0',rec:5,base:'PG'},{id:2,name:'Banana',ml:10,size:10,price:4,shop:'S0',rec:2,base:'PG'},
  {id:3,name:'Peppermint',ml:10,size:10,price:4,shop:'S0',rec:1,base:'PG'},{id:4,name:'Vanilla Custard',ml:10,size:10,price:4,shop:'S0',rec:3,base:'PG'},{id:5,name:'Watermelon',ml:10,size:10,price:4,shop:'S0',rec:4,base:'PG'},
  {id:11,name:'Wishy',ml:0,size:10,price:5,shop:'S1',wish:true},{id:12,name:'Mid',ml:20,size:10,price:8,shop:'S1'},{id:13,name:'Big',ml:20,size:10,price:20,shop:'S1'});
 saved.length=0;saved.push({name:'Testmix',targetMl:10,targetNic:3,targetVg:70,nicType:'freebase',flavors:[{name:'Strawberry Cream',pct:5},{name:'Banana',pct:2}],blend:[]});
 switchTab('saved');
 T($('lbSelect').options.length===2,'lb opties');lbSet('sel','0');const t=$('lbOut').textContent;T(/70VG\/30PG/.test(t),'label '+t.slice(0,80));T(/1 nicshot/.test(t)&&/3 mg\/ml in 60 ml/.test(t),'shortfill '+t.slice(-150));
 rsSel='0';rsSet('mode','0.1');rsSet('ml',30);let R2=rsCalcRows();T(Math.abs(R2.tot-30)<.15&&Math.abs(R2.nic-3)<.05,'schaal 30 '+R2.tot+' '+R2.nic);T(R2.rows.find(w=>w.k==='nic').y===4.5,'nic 4,5');
 rsSet('ml',7);R2=rsCalcRows();T(Math.abs(R2.nic-3)>.01,'afronding verandert nic '+R2.nic);T(/Na afronding/.test($('rsOut').textContent),'rs tekst');
 rsSet('mode','0');R2=rsCalcRows();T(Math.abs(R2.nic-3)<1e-6&&Math.abs(R2.tot-7)<1e-6,'niet afronden exact');
 rsSet('mode','dr');T(/dr \(/.test($('rsOut').textContent),'druppels');
 rsSet('ml',30);rsGo();T($('targetMl').value==='30'&&$('recipeName').value==='Testmix','naar calculator '+$('targetMl').value);
 // doelsmaak
 switchTab('suggest');T($('dsSl').querySelectorAll('input[type=range]').length===CATS.length,'schuiven per familie');dsSet(0,10);dsSet(4,3);T(dsRes.length>0&&dsRes.length<=5,'combos '+dsRes.length);T(dsRes[0].fl.some(x=>/Strawberry|Watermelon/.test(x.name)),'fruit in top: '+JSON.stringify(dsRes[0]));
 const top=dsRes[0].fl.map(x=>x.name).join();dsLoad(0);T(flavors.map(x=>x.name).join()===top&&$('tab-calc').classList.contains('on'),'laden');
 dsV=[0,0,0,0,0,0,0];dsCalc();T(/schuiven/.test($('dsOut').textContent),'leeg doel');
 // maand + heatmap
 liquids.length=0;liquids.push({id:101,name:'Liq A',ml:30,nic:6,vg:50,nt:'freebase',flavors:[],note:'',date:'x',cpm:.2});devs.length=0;devs.push({id:1,name:'Pod A',status:'act',fillMl:2,fills:[]});
 const now=Date.now();for(let i=0;i<40;i++)devs[0].fills.push({t:now-i*36e5*13-5e5,ml:1.5,nc:6,lq:101,dl:0});
 switchTab('today');T(/ml\/dag/.test($('mtBody').textContent),'maandtabel');T(/Liq A/.test($('mtBody').textContent),'top liquid');T($('hmBody').querySelectorAll('rect').length===168,'heatmap 168 '+$('hmBody').querySelectorAll('rect').length);T(/Drukste momenten/.test($('hmBody').textContent),'drukste');
 hmSet('m','ml');hmSet('p','all');T($('hmBody').querySelectorAll('rect').length===168,'hm ml/all');
 devs[0].fills=devs[0].fills.slice(0,3);hmRender();T(/Na een week/.test($('hmBody').textContent),'te weinig');
 devs[0].fills=[];mtRender();T(/Log je vullingen/.test($('mtBody').textContent),'mt leeg');
 // verzendtip
 shopFree('S1',15);switchTab('inv');shopRender();let sh=$('shopBody').textContent;T(/Big/.test(sh)&&/gratis/.test(sh),'tip Big '+sh.slice(-250));
 shipCost('S1',4);shopRender();T(/netto/.test($('shopBody').textContent),'netto');
 shopFree('S1',100);shopRender();T(/dekken de resterende/.test($('shopBody').textContent),'niet haalbaar');
 shopFree('S1',3);shopRender();T(!/Voeg/.test($('shopBody').textContent),'al gratis');
 return o});
console.log(JSON.stringify(R),e.length?e:'NO ERRORS');await b.close()})();
