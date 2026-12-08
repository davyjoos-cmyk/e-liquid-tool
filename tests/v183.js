const {chromium}=require('/opt/npm-tools/node_modules/playwright');
(async()=>{const b=await chromium.launch({executablePath:'/usr/bin/google-chrome'});let bad=0;const ok=(c,m)=>{if(!c){bad++;console.log('FAIL',m)}};
const errs=[];const p=await (await b.newContext({viewport:{width:393,height:873}})).newPage();p.on('pageerror',e=>errs.push(e.message));
await p.goto('file://'+process.argv[2]);await p.waitForTimeout(1800);const E=f=>p.evaluate(f);
// ---- flesniveau
await E(()=>{ebSave({l:[{id:'u1',s:60,n:1,min:1,t:'Chubby Gorilla Unicorn V3',w:16},{id:'bs',s:250,n:1,min:1,t:'Big Shot-fles (puntdop)',w:48}]});
 inventory.length=0;inventory.push({id:1,name:'Capella - Mango',ml:5,size:10,price:2},{id:2,name:'TPA - Vanilla',ml:0.5,size:10,price:2},{id:3,name:'Leeg',ml:0,size:10,price:2},{id:4,name:'Vol',ml:10,size:10,price:2,bt:'u1'});
 liquids.length=0;liquids.push({id:11,name:'Bombo',ml:30,bottle:60,vg:70,nic:3,nt:'freebase',flavors:[],date:today(),cpm:0,bt:'u1'},{id:12,name:'Zonder fles',ml:20,vg:70,nic:3,nt:'freebase',flavors:[],date:today(),cpm:0});
 switchTab('inv');renderInventory();switchTab('liq');renderLiquids()});
await p.waitForTimeout(300);
ok(await E(()=>document.querySelectorAll('#inv .lvs svg').length===4),'4 aroma-rijen met tekening: '+await E(()=>document.querySelectorAll('#inv .lvs svg').length));
await E(()=>switchTab('inv'));
const lv=await E(()=>[...document.querySelectorAll('#inv .lvs svg rect.lvr')].map(r=>{const cp=document.getElementById(r.dataset.cp).querySelector('path').getBBox();return+(((+r.getAttribute('height'))/cp.height).toFixed(2))}));
ok(JSON.stringify(lv)==='[0.5,0.05,0,1]','niveaus 50%,5%,0%,100%: '+JSON.stringify(lv));
const cols=await E(()=>[...document.querySelectorAll('#inv .lvs svg rect.lvr')].map(r=>r.getAttribute('fill')));
ok(cols[0]==='var(--ok)'&&cols[1]==='#fb7185'&&cols[3]==='var(--ok)','kleuren: '+cols.join(','));
ok(await E(()=>document.querySelectorAll('#liqs .lvs svg').length===1),'alleen liquid met flesgrootte krijgt tekening: '+await E(()=>document.querySelectorAll('#liqs .lvs svg').length));
await E(()=>{renderInventory();renderInventory()});
ok(await E(()=>document.querySelectorAll('#inv .lvs').length===4),'geen dubbele tekeningen na opnieuw tekenen');
ok(await E(()=>ebSvg({s:250,t:'Big Shot'},40,.4).includes('lvr')&&!ebSvg({s:250,t:'Big Shot'},40).includes('lvr')),'ebSvg niveau optioneel');
// ---- mixen met bijsturen
await E(()=>{switchTab('calc');flavors.length=0;flavors.push({name:'Capella - Mango',pct:5});blend.length=0;$('targetMl').value='100';$('targetNic').value='3';$('targetVg').value='70';$('nicBaseMg').value='20';$('nicBaseVg').value='100';calcNow();mxLoad()});
ok(await E(()=>MX.rows.map(r=>r.k).join()==='nic,a0,vg,pg'),'rijen: '+await E(()=>MX.rows.map(r=>r.k).join()));
const base=await E(()=>mxPlan().P.V);
ok(Math.abs(base-100)<1e-6,'zonder invoer blijft volume '+base);
// nicotineshot: 15 ml gepland (3*100/20); te veel -> 17 ml
const nicMl=await E(()=>MX.rows[0].ml);
ok(Math.abs(nicMl-15)<.05,'nic 15 ml gepland: '+nicMl);
await E(()=>{$('mxG_nic').value=String(+(17*D.NIC).toFixed(3));mxCalc()});
const pl=await E(()=>{const p=mxPlan();return{V:p.P.V,ok:p.P.ok,sc:p.scaled,nic:p.out.nic}});
ok(pl.ok&&pl.V>=100,'plan haalbaar '+JSON.stringify(pl));
ok(await E(()=>/Eindvolume/.test($('mxOut').textContent)&&/mg\/ml/.test($('mxOut').textContent)),'uitvoer getoond');
ok(await E(()=>/doel nu/.test($('mxT_vg').textContent)&&/doel nu/.test($('mxT_pg').textContent)),'VG/PG krijgen nieuw doel');
// extreem te veel nicotine: niet meer bij te sturen met zelfde volume -> groter volume
await E(()=>{$('mxG_nic').value=String(+(30*D.NIC).toFixed(3));mxCalc()});
const pl2=await E(()=>{const p=mxPlan();return{V:p.P.V,sc:p.scaled,ok:p.P.ok}});
ok(pl2.sc===true&&pl2.V>100,'te veel nicotine: grotere batch voorgesteld '+JSON.stringify(pl2));
ok(await E(()=>/Maak er/.test($('mxOut').textContent)),'uitleg groter volume');
// premix -> niet ondersteund
await E(()=>{blend.push({id:11,ml:10});mxLoad()});
ok(await E(()=>/geen bijsturing/.test($('mxBox').textContent)),'melding bij gemengde liquids');
await E(()=>{blend.length=0});
// ---- nicotine per dag
const D1=864e5;
await E(()=>{meas.length=0;liquids.length=0;liquids.push({id:11,name:'Bombo',ml:30,bottle:60,vg:70,nic:6,nt:'freebase',flavors:[],date:today(),cpm:0});
 meas.push({t:Date.now()-10*864e5,key:'L11',name:'Bombo',ml:40,r:0},{t:Date.now(),key:'L11',name:'Bombo',ml:30,r:0});ndDraw()});
const nd=await E(()=>ndStats());
ok(nd&&Math.abs(nd.perDay-6)<1.2,'10 ml in 10 dagen met 6 mg/ml = ~6 mg/dag: '+JSON.stringify(nd&&nd.perDay));
ok(await E(()=>/mg/.test($('ndBox').textContent)&&/Gemiddeld per dag/.test($('ndBox').textContent)),'kaart toont gemiddelde');
await E(()=>{meas.length=0;liquids[0].wh=[];ndDraw()});
ok(await E(()=>/nog geen verbruik/.test($('ndBox').textContent)),'lege toestand');
await E(()=>{const d=864e5;liquids[0].wh=[{t:Date.now()-14*d,ml:50,g:0,tare:0},{t:Date.now(),ml:36,g:0,tare:0}];ndDraw()});
ok(await E(()=>Math.abs(ndStats().perDay-6)<1.2),'ook via weeggeschiedenis: '+await E(()=>ndStats().perDay));
await E(()=>{liquids[0].wh=[{t:Date.now()-14*864e5,ml:10,g:0,tare:0},{t:Date.now(),ml:50,g:0,tare:0}];ndDraw()});
ok(await E(()=>ndStats()===null),'bijvullen telt niet als verbruik');
ok(errs.length===0,'geen JS-fouten '+errs.join('|'));
console.log(bad?'FAILS '+bad:'OK');await b.close();process.exit(bad?1:0)})();
