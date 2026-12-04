const {chromium}=require('/opt/npm-tools/node_modules/playwright');
(async()=>{const b=await chromium.launch({executablePath:'/usr/bin/google-chrome',args:['--no-sandbox']});
const pg=await (await b.newContext({viewport:{width:360,height:800}})).newPage();const e=[];pg.on('pageerror',x=>e.push(x.message));pg.on('console',m=>{if(m.type()==='error')e.push('console:'+m.text())});pg.on('dialog',d=>d.accept());
await pg.goto('file://'+process.argv[2]);await pg.waitForTimeout(500);
const R=await pg.evaluate(async()=>{const o={},T=(c,m)=>{if(!c)(o.FAIL=o.FAIL||[]).push(m)},set=(id,v)=>{$(id).value=v};
 liquids.length=0;devs.length=0;
 liquids.push({id:101,name:'Liquid A',ml:30,nic:6,vg:50,nt:'freebase',flavors:[{name:'Aroma1',pct:6}],note:'',date:'x',cpm:.2},{id:102,name:'Liquid B',ml:20,nic:12,vg:70,nt:'freebase',flavors:[{name:'Aroma1',pct:2},{name:'Aroma2',pct:4}],note:'',date:'x',cpm:.4},{id:103,name:'Salt C',ml:10,nic:20,vg:50,nt:'salts',flavors:[],note:'',date:'x',cpm:0});
 devs.push({id:1,name:'Pod A',status:'act',fillMl:2});
 switchTab('liq');pkRender();T($('pkOut').textContent.includes('aanmaken')||$('pkOut').textContent.includes('Aanmaken'),'formulier');
 set('pkName','Zakje 1');set('pkCap','10');pkNew();T(pkAll().length===1,'1 aangemaakt');
 await new Promise(r=>setTimeout(r,3));set('pkName','Zakje 2');set('pkCap','5');pkNew();T(pkAll().length===2,'2 aangemaakt');
 const P1=pkAll().find(x=>x.name==='Zakje 1'),P2=pkAll().find(x=>x.name==='Zakje 2');T(P1&&P2&&P1.id!==P2.id&&P2.cap===5,'twee verschillende');
 // standaardnaam als leeg
 set('pkName','');pkNew();T(pkAll().length===3&&pkAll().some(x=>/Zakflesje 3/.test(x.name)),'standaardnaam');pkDel(pkAll().find(x=>/Zakflesje 3/.test(x.name)).id);T(pkAll().length===2,'verwijderd');
 // vullen P1: A 6, B 2
 set('pkSrc-'+P1.id,101);set('pkMl-'+P1.id,6);pkAdd(P1.id);T(P1.ml===6&&P1.nic===6,'P1 na A');
 set('pkSrc-'+P1.id,102);set('pkMl-'+P1.id,2);pkAdd(P1.id);T(Math.abs(P1.nic-(6*6+2*12)/8)<.01&&P1.ml===8,'P1 mix '+P1.nic);T(/75% Liquid A/.test(P1.note),'note');
 // P2 onafhankelijk: alleen B 3 ml
 set('pkSrc-'+P2.id,102);set('pkMl-'+P2.id,3);pkAdd(P2.id);T(P2.ml===3&&P2.nic===12&&P2.vg===70,'P2 puur B '+P2.nic);T(P1.ml===8&&Math.abs(P1.nic-7.5)<.01,'P1 onaangeroerd');T(liq(102).ml===15,'B voorraad '+liq(102).ml);
 // cap P2 (5)
 set('pkSrc-'+P2.id,101);set('pkMl-'+P2.id,4);pkAdd(P2.id);T(P2.ml===5,'P2 cap '+P2.ml);
 // pod uit zakflesje 1, dan uit zakflesje 2
 pkRender();pkFill('1',P1.id);const d=devs[0];T(d.fills.length===1&&d.fills[0].lq===P1.id&&Math.abs(P1.ml-6)<1e-6,'fill uit P1');
 pkFill('1',P2.id);T(d.fills[1].lq===P2.id&&Math.abs(P2.ml-3)<1e-6&&Math.abs(P1.ml-6)<1e-6,'fill uit P2');T(!d.liq,'bron niet blijvend');
 pkRender();set('pkAlt',102);const b0=liq(102).ml;pkFillFrom('1');T(d.fills[2].lq===102&&liq(102).ml===+(b0-2).toFixed(2),'direct uit B');
 T($('pkOut').innerHTML.includes("pkFill('1','"+P1.id+"')")&&$('pkOut').innerHTML.includes("pkFill('1','"+P2.id+"')"),'knoppen per zakflesje');
 // leegmaken één, andere blijft
 pkEmpty(P1.id);T(P1.ml===0&&P2.ml>0,'leegmaken P1 enkel');
 // max 4
 for(let i=0;i<5;i++){await new Promise(r=>setTimeout(r,3));if($('pkName')){set('pkName','x'+i);pkNew()}}T(pkAll().length===4,'max 4 '+pkAll().length);
 podRender();T(document.body.innerHTML.includes('Zakje 1')&&document.body.innerHTML.includes('Zakje 2'),'beide als bron');
 return o});
console.log(JSON.stringify(R),e.length?e:'NO ERRORS');await b.close()})();
