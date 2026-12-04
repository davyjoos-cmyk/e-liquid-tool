const {chromium}=require('/opt/npm-tools/node_modules/playwright');
(async()=>{const b=await chromium.launch({executablePath:'/usr/bin/google-chrome',args:['--no-sandbox']});const pg=await (await b.newContext({viewport:{width:360,height:800}})).newPage();const e=[];pg.on('pageerror',x=>e.push(x.message));
await pg.goto('file://'+process.argv[2]);await pg.waitForTimeout(800);await pg.addStyleTag({content:'#bkBar,#undoBar{display:none!important}'});const F=[],T=(c,m)=>{if(!c)F.push(m)};
// 1 lege flessen
let r=await pg.evaluate(()=>{localStorage.setItem('vape_emptybt',JSON.stringify({l:[{s:60,n:2,min:1},{s:10,n:0,min:2}]}));ebRender();const a=document.getElementById('ebBox').textContent;liquids.length=0;$('lmName').value='T';$('lmMl').value=60;$('lmV').value=60;$('lmNic').value=3;lmAdd();const o=ebLoad();const ord=repData('order').rows.filter(x=>x[0]==='Lege flessen').map(x=>x[1]);return{a,n60:o.l[0].n,ord,liq:liquids.length,ls:/vape_emptybt/.test(Object.keys(lsAll()).join())}});
T(/60 ml/.test(r.a)&&r.liq===1&&r.n60===1&&r.ord.includes('Lege fles 10 ml'),'lege flessen '+JSON.stringify(r));
// 2 proefalarm
r=await pg.evaluate(()=>{steep.length=0;const end=new Date();end.setHours(3,0,0,0);end.setDate(end.getDate()+1);const days=1;steep.push({id:1,name:'S',start:end.getTime()-864e5,days:1});store('vape_taste_at',{on:0,time:'19:00'});const a=tasteAt(steep[0])===steepEnd(steep[0]);store('vape_taste_at',{on:1,time:'19:00'});const t=new Date(tasteAt(steep[0]));tasteRender();return{a,h:t.getHours(),sameDay:t.getDate()===end.getDate(),txt:$('tsBox').textContent.includes('proeven')}});
T(r.a&&r.h===19&&r.sameDay&&r.txt,'proefmoment '+JSON.stringify(r));
r=await pg.evaluate(()=>{steep.length=0;steep.push({id:2,name:'N',start:Date.now()-864e5-3e5,days:1});store('vape_taste_at',{on:1,time:'23:59'});const early=new Date().getHours()<23||new Date().getMinutes()<58;steepCheck();const n1=steep[0].notified;store('vape_taste_at',{on:0,time:'19:00'});steepCheck();return{early,n1:!!n1,n2:!!steep[0].notified}});
T(r.n2&&(!r.early||!r.n1),'steepCheck volgt proefmoment '+JSON.stringify(r));
// 3 import
r=await pg.evaluate(()=>{inventory.length=0;const t='Naam;Merk;Voorraad;Prijs;Aanbevolen\nStrawberry;Capella;30;4,5;5\nVanilla;FA;10;3;3\nStrawberry;Capella;5;1;1';xiParse(t);const m=JSON.stringify(IMP.map);xiGo();return{m,n:inventory.length,p:inventory[0].price,rec:inventory[0].rec,name:inventory[0].name}});
T(r.n===2&&r.p===4.5&&r.rec===5&&/Capella - Strawberry/.test(r.name),'import aroma '+JSON.stringify(r));
r=await pg.evaluate(()=>{saved.length=0;xiParse('Recept;ml;nic;vg;aroma\nMijn mix;60;3;70;"Strawberry 5; Vanilla 2.5%"');impKind('recipe');xiGo();return saved.map(s=>({n:s.name,f:s.flavors,ml:s.targetMl}))});
T(r.length===1&&r[0].f.length===2&&r[0].f[1].pct===2.5&&r[0].ml===60,'import recept '+JSON.stringify(r));
// 4 terugrekenen
r=await pg.evaluate(()=>{$('trV').value=60;$('trNic').value=3;$('trVg').value=70;$('trAp').value=8;$('trBm').value=20;$('trBv').value=50;const a=trA();const t=$('trOutA').textContent;trToRecipe();const lm=lmRecipe();TRB.length=0;TRB.push({n:'s',ml:50,vg:70,nic:0,ar:1},{n:'n',ml:10,vg:50,nic:18,ar:0});trBRender();return{t,lmNic:lm.nicMl,vg:lm.vgMl,B:$('trOutB').textContent}});
T(/9\.00 ml/.test(r.t)&&/4\.80 ml/.test(r.t)&&Math.abs(r.lmNic-9)<.01&&/3\.00 mg\/ml/.test(r.B)&&/66\.7/.test(r.B),'terugrekenen '+JSON.stringify(r));
// 5 wegen
r=await pg.evaluate(()=>{inventory.length=0;inventory.push({id:5,name:'Test',ml:20,size:30,price:1,dens:1.04});wgFill();$('wgSel').value='0';$('wgTare').value=20;$('wgG').value=72;wgSaveTare();wgCalc();const t=$('wgOut').textContent;wgApply();return{t,ml:inventory[0].ml,tare:inventory[0].tare}});
T(r.ml===50&&r.tare===20&&/50\.0 ml/.test(r.t),'wegen '+JSON.stringify(r));
// 6 quiz
r=await pg.evaluate(()=>{QS.i=0;QS.sc={};for(let i=0;i<10;i++)qzPick(0);return{top:QS.top,txt:$('qzBox').textContent.slice(0,120),btn:$('qzBox').querySelectorAll('button').length}});
T(r.top&&r.top.length>0&&r.btn>=2,'quiz '+JSON.stringify(r));
r=await pg.evaluate(()=>{inventory.length=0;QS.top=['fruit'];try{qzGen()}catch(x){return 'err '+x.message}return{sel:[...tasteSel]}});
T(r&&r.sel&&r.sel.includes('fruit'),'quiz startrecept '+JSON.stringify(r));
T(await pg.evaluate(()=>document.documentElement.scrollWidth<=360),'geen overflow');
console.log(JSON.stringify(F),e.length?e:'NO ERRORS');await b.close()})();
