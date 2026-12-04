const {chromium}=require('/opt/npm-tools/node_modules/playwright');
(async()=>{const b=await chromium.launch({executablePath:'/usr/bin/google-chrome',args:['--no-sandbox']});
const pg=await (await b.newContext({viewport:{width:360,height:800}})).newPage();const e=[];pg.on('pageerror',x=>e.push(x.message));pg.on('console',m=>{if(m.type()==='error')e.push('console:'+m.text())});pg.on('dialog',d=>d.accept());
await pg.goto('file://'+process.argv[2]);await pg.waitForTimeout(500);
const R=await pg.evaluate(async()=>{const o={},T=(c,m)=>{if(!c)(o.FAIL=o.FAIL||[]).push(m)},set=(id,v)=>{$(id).value=v};
 saved.length=0;saved.push({id:1,name:'R1',targetMl:30,targetNic:3,targetVg:70,flavors:[{name:'Capella - Sweet Strawberry',pct:6},{name:'TPA - Bavarian Cream',pct:2}]},{id:2,name:'R2',targetMl:30,targetNic:3,targetVg:70,flavors:[{name:'Capella - Sweet Strawberry',pct:4}]},{id:3,name:'R3',targetMl:30,targetNic:3,targetVg:70,flavors:[{name:'Menthol',pct:2}]});
 // 2 smaakkaart
 switchTab('saved');tpInit();set('tpSel','R1');tpRender();T($('tp-zoet')!==null,'sliders');set('tp-zoet',5);set('tp-fris',1);set('tp-romig',4);set('tp-fruit',4);set('tp-body',3);set('tp-keel',2);tpSave();T(tpDim('R1').zoet===5,'tp opgeslagen');
 set('tpSel','R2');tpRender();['zoet','fris','romig','fruit','body','keel'].forEach((k,i)=>set('tp-'+k,[5,1,3,4,3,2][i]));tpSave();set('tpSel','R3');tpRender();['zoet','fris','romig','fruit','body','keel'].forEach((k,i)=>set('tp-'+k,[0,5,0,0,1,5][i]));tpSave();
 set('tpSel','R1');tpRender();T($('tpOut').textContent.includes('R2')&&$('tpOut').textContent.indexOf('R2')<($('tpOut').textContent.indexOf('R3')+1||1e9),'lijkt op R2 eerst');
 // 3 versies
 set('targetNic',3);set('targetVg',70);set('targetMl',30);flavors=[{name:'Capella - Sweet Strawberry',pct:6},{name:'TPA - Bavarian Cream',pct:2}];renderFlavors();set('recipeName','R1');vsInit();set('vsSel','R1');set('vsNote','start');vsSave();
 flavors=[{name:'Capella - Sweet Strawberry',pct:5},{name:'TPA - Bavarian Cream',pct:2},{name:'Menthol',pct:0.5}];renderFlavors();set('vsNote','minder aardbei, beetje fris');vsSave();
 const L=vsAll().R1;T(L.length===2&&L[1].v===2,'2 versies');const d=vsDiff(L[0],L[1]);T(d.some(x=>x.includes('Sweet Strawberry')&&x.includes('→'))&&d.some(x=>x.includes('➕ Menthol')),'diff '+JSON.stringify(d));
 vsSave();T(vsAll().R1.length===2,'identiek niet dubbel');T($('vsOut').textContent.includes('v2'),'render versies');
 vsLoad('R1',0);T(flavors.length===2&&+flavors[0].pct===6,'versie laden');
 // 4 dosering leren
 steep.length=0;steep.push({id:1,name:'R1',rating:5},{id:2,name:'R2',rating:4},{id:3,name:'R3',rating:2});
 const lr=lrData();const sw=lr.find(x=>x.name==='Capella - Sweet Strawberry');T(sw&&sw.n===2&&Math.abs(sw.pct-(5*6+4*4)/9)<1e-6,'gewogen gem '+(sw&&sw.pct));T(!lr.some(x=>x.name==='Menthol'),'R3 (2 sterren) telt niet');
 switchTab('inv');lrRender();T($('lrOut').textContent.includes('Sweet Strawberry'),'lr render');const ix=inventory.findIndex(i=>i.name==='Capella - Sweet Strawberry');inventory[ix].rec=1;lrRender();lrUse(ix,5.1);T(inventory[ix].rec===5.1,'lrUse');
 // 10 coil dagboek
 switchTab('gear');devs.length=0;const D=864e5,N=Date.now();devs.push({id:1,name:'Mod A',status:'act',coils:[{c:7,n:'Coil X',t:N-20*D,end:N-10*D},{c:7,n:'Coil X',t:N-10*D}]});
 cdRender();T($('cdOut').textContent.includes('Mod A'),'dagboek');cdRate(1,0,5);T(devs[0].coils[0].q===5,'rating');cdRate(1,0,5);T(devs[0].coils[0].q===0,'rating toggle');cdRate(1,0,4);cdTag(1,0,'sm');cdTag(1,0,'lk');T((devs[0].coils[0].tg||[]).length===2,'tags');cdTag(1,0,'lk');T(devs[0].coils[0].tg.length===1,'tag uit');cdNote(1,0,'prima wicking');T(devs[0].coils[0].nt==='prima wicking','notitie');cdRender();T($('cdOut').textContent.includes('beste coils')||$('cdOut').textContent.includes('Jouw beste'),'samenvatting');
 // 11 tankvulling
 devs.length=0;const f=[];for(let i=0;i<6;i++)f.push({t:N-(6-i)*4*36e5-3*36e5,ml:2});devs.push({id:2,name:'Mod B',status:'act',fills:f});tfRender();T($('tfOut').textContent.includes('Mod B'),'tank kaart '+$('tfOut').textContent.slice(0,120));T(/aan de beurt|binnenkort|nog even/.test($('tfOut').textContent),'status');
 devs[0].fills=f.slice(0,2);tfRender();T($('tfOut').textContent.includes('minstens vier'),'te weinig data');
 // 15 snapshots
 await abSnap('test');const l=await abList();T(l.length>=1&&l.some(x=>x.label==='test'),'snapshot opgeslagen');T(l[0].d&&Object.keys(l[0].d).length>0,'snapshot inhoud');
 for(let i=0;i<10;i++){await abSnap('x'+i);await new Promise(r=>setTimeout(r,5))}const l2=await abList();T(l2.length<=8,'max 8 bewaard '+l2.length);
 await abRender();T($('abOut').textContent.includes('Terugzetten'),'ab lijst');
 localStorage.setItem('vape_testkey','VOOR');await abSnap('restore-test');localStorage.setItem('vape_testkey','NA');localStorage.setItem('vape_extra','weg');
 window.__rk=(await abList()).find(x=>x.label==='restore-test').k;
 return o});
await pg.evaluate(k=>{abRestore(k)},await pg.evaluate(()=>window.__rk));await pg.waitForLoadState('load');await pg.waitForTimeout(800);
const R2=await pg.evaluate(()=>({t:localStorage.getItem('vape_testkey'),x:localStorage.getItem('vape_extra')}));
if(R2.t!=='VOOR')(R.FAIL=R.FAIL||[]).push('restore waarde '+R2.t);if(R2.x!==null)(R.FAIL=R.FAIL||[]).push('extra sleutel niet verwijderd');
console.log(JSON.stringify(R),e.length?e:'NO ERRORS');await b.close()})();
