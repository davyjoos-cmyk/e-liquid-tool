const {chromium}=require('/opt/npm-tools/node_modules/playwright');
(async()=>{const b=await chromium.launch({executablePath:'/usr/bin/google-chrome'});let bad=0;const ok=(c,m)=>{if(!c){bad++;console.log('FAIL',m)}};
const errs=[];const p=await (await b.newContext({viewport:{width:393,height:873}})).newPage();p.on('pageerror',e=>errs.push(e.message));
await p.goto('file://'+process.argv[2]);await p.waitForTimeout(2500);const E=(f,a)=>p.evaluate(f,a);
const PAGE=`<html><head><meta name="description" content="Sweet Strawberry by The Flavor Apprentice."></head><body><h1>Sweet Strawberry</h1><div>Average: 4.1%</div><div>Usage range: 2% - 8%</div><div>Used in 9,100 recipes</div><div>4.4 of 5 (120 reviews)</div></body></html>`;
await E(()=>{NAT._ok=true;store('vape_cm_gap',3);inventory.length=0;inventory.push({id:1,name:'TPA - Sweet Strawberry',ml:10},{id:2,name:'Capella - Vanilla Custard V2',ml:5},{id:3,name:'Xyz - Strawberry (Ripe)',ml:5});store('vape_inv_master',inventory);switchTab('inv');cmInit()});
const urls=await E(()=>inventory.map(i=>cmDirect(i)));console.log(JSON.stringify(urls));
ok(urls[0][0]==='https://alltheflavors.com/flavor/the-flavor-apprentice-sweet-strawberry','TPA -> the-flavor-apprentice-sweet-strawberry: '+urls[0][0]);
ok(urls[1][0]==='https://alltheflavors.com/flavor/capella-vanilla-custard-v2','Capella-link: '+urls[1][0]);
ok(urls[2].some(u=>/xyz-strawberry-ripe$/.test(u)),'onbekend merk gebruikt eigen naam');
// rechtstreeks, zonder zoekpagina
await E(P=>{window.CALLS=[];window.natGet=async u=>{CALLS.push(u);if(/the-flavor-apprentice-sweet-strawberry/.test(u))return P;throw new Error('HTTP 404')}},PAGE);
await E(()=>cmRun(1));
let r=await E(()=>({rows:CMD.rows.map(x=>x.it.name),c:CALLS.slice(),msg:CMD.msg,d:CMD.rows[0]&&CMD.rows[0].d}));console.log(JSON.stringify(r).slice(0,400));
ok(r.rows[0]==='TPA - Sweet Strawberry','direct gevonden');ok(r.c.length===1&&!/\/flavors\?/.test(r.c[0]),'een aanvraag, geen zoekpagina');
ok(r.d&&r.d.avg===4.1&&r.d.hi===8&&r.d.n===9100&&r.d.score===4.4,'gegevens gelezen');
// 404 op eerste kandidaat: tweede proberen, daarna zoeken
await E(()=>{CMD.rows=[];window.CALLS=[];window.natGet=async u=>{CALLS.push(u);throw new Error('HTTP 404')}});
await E(()=>cmRun(1));r=await E(()=>({c:CALLS.slice(),m:CMD.msg,run:CMD.run}));
ok(r.c.length>=3&&r.c.some(u=>/\/flavors\?/.test(u)),'bij 404 valt het terug op zoeken: '+r.c.length);ok(!r.run,'klaar');
// 500 op de eerste kandidaat (site geeft 500 voor onbekende pagina): volgende naam proberen
await E(P=>{CMD.rows=[];window.CALLS=[];window.natGet=async u=>{CALLS.push(u);if(/the-perfumers-apprentice-sweet-strawberry/.test(u))return P;throw new Error('HTTP 500')}},PAGE);
await E(()=>cmRun(1));r=await E(()=>({rows:CMD.rows.map(x=>x.it.name),c:CALLS.length,m:CMD.msg}));
ok(r.rows[0]==='TPA - Sweet Strawberry'&&r.c===2,'na 500 de volgende naam geprobeerd: '+JSON.stringify(r));
// alles 500: geen valse "niet gevonden"-markering, wel nette fout
await E(()=>{CMD.rows=[];window.natGet=async u=>{throw new Error('HTTP 500')}});await E(()=>cmRun(1));
r=await E(()=>({m:CMD.msg,miss:inventory.some(i=>i.cm&&i.cm.atfMiss),run:CMD.run}));ok(!r.run&&!r.miss,'alles 500: niet gemarkeerd, run klaar: '+JSON.stringify(r));
// pagina geladen zonder herkenbare gegevens: stopt met duidelijke melding, niets gemarkeerd
await E(()=>{CMD.rows=[];inventory.forEach(i=>{if(i.cm)delete i.cm.atfMiss});window.natGet=async u=>'<html><body><div id="app">Loading</div></body></html>'});
await E(()=>cmRun(3));r=await E(()=>({m:CMD.msg,miss:inventory.some(i=>i.cm&&i.cm.atfMiss),log:CMD.log.join('|')}));console.log(r.m.slice(0,80));
ok(/herkent de gegevens niet/.test(r.m),'melding bij onleesbare pagina');ok(!r.miss,'niets gemarkeerd');ok(/Loading/.test(r.log),'logboek toont begin van de pagina');
ok(errs.length===0,'geen JS-fouten: '+errs.join(' | '));
console.log(bad?bad+' FOUT(EN)':'ALLES OK');await b.close();process.exit(bad?1:0)})();
