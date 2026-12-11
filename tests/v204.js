const {chromium}=require('/opt/npm-tools/node_modules/playwright');
(async()=>{const b=await chromium.launch({executablePath:'/usr/bin/google-chrome'});let bad=0;const ok=(c,m)=>{if(!c){bad++;console.log('FAIL',m)}};
const errs=[];const p=await (await b.newContext({viewport:{width:393,height:873}})).newPage();p.on('pageerror',e=>errs.push(e.message));
await p.goto('file://'+process.argv[2]);await p.waitForTimeout(2500);const E=(f,a)=>p.evaluate(f,a);
await E(()=>{NAT._ok=true;store('vape_cm_gap',3);inventory.length=0;inventory.push({id:1,name:'TPA - Bavarian Cream',ml:10},{id:2,name:'FA - Apple',ml:3},{id:3,name:'FA - Pear',ml:3});store('vape_inv_master',inventory);switchTab('inv');cmInit()});
ok(await E(()=>/Test met 1 aroma/.test($('cmCard').textContent)),'testknop aanwezig');
// 1. lege zoekpagina (JS-shell): meteen stoppen, niets als niet gevonden markeren, duidelijke melding + logboek
await E(()=>{window.CALLS=[];window.natGet=async u=>{CALLS.push(u);if(/alltheflavors\.com\/flavor\//.test(u))throw new Error('HTTP 404');return '<html><head><title>AllTheFlavors</title></head><body><div id="app"></div><script>x()</script></body></html>'}});
await E(()=>cmRun(5));
let r=await E(()=>({m:CMD.msg,c:CALLS.length,run:CMD.run,miss:inventory.some(i=>i.cm&&i.cm.atfMiss),log:CMD.log.join('|'),txt:$('cmOut').textContent}));console.log(JSON.stringify(r).slice(0,500));
ok(/geen lijst met aroma/.test(r.m),'melding bij lege zoekpagina');
ok(r.c<=6,'beperkt aantal aanvragen: '+r.c);
ok(!r.run,'run afgelopen');ok(!r.miss,'niets als niet gevonden gemarkeerd');
ok(/0 aromalinks/.test(r.log)&&/AllTheFlavors/.test(r.log),'logboek toont aantal links en paginatitel');
ok(/Logboek/.test(r.txt),'logboek zichtbaar in de kaart');
// 2. hangende aanvraag: time-out, na twee fouten stoppen
await E(()=>{cmTO=300;window.CALLS=[];window.natGet=u=>{CALLS.push(u);return new Promise(()=>{})}});
let t0=Date.now();await E(()=>cmRun(5));let dt=Date.now()-t0;
r=await E(()=>({m:CMD.msg,c:CALLS.length,run:CMD.run,log:CMD.log.join('|')}));console.log(JSON.stringify(r),dt);
ok(!r.run,'na time-out niet blijven hangen');ok(/Time-out/.test(r.log),'time-out in logboek');ok(/twee fouten/.test(r.m),'stopt na twee fouten: '+r.m);
// 3. stoppen onderbreekt de pauze
await E(()=>{cmTO=25000;store('vape_cm_gap',60);window.natGet=async u=>'<html><body><a href="/flavors/fa-other">Other</a></body></html>'});
const pr=E(()=>cmRun(3));await p.waitForTimeout(600);t0=Date.now();await E(()=>cmStop());await pr;dt=Date.now()-t0;console.log('stop na',dt);
ok(dt<2500,'stoppen werkt direct, niet na de pauze: '+dt);
// 4. "opnieuw proberen" tijdens een run overschrijft de voortgang niet
await E(()=>{store('vape_cm_gap',5);window.natGet=async u=>{await new Promise(r=>setTimeout(r,1500));return '<html><body><a href="/flavors/fa-other">Other</a></body></html>'}});
const pr2=E(()=>cmRun(1));await p.waitForTimeout(300);await E(()=>{cmRetry()});
ok(await E(()=>CMD.run&&CMD.prog.length>0&&!/staan weer in de wachtrij/.test($('cmOut').textContent)),'voortgang blijft zichtbaar tijdens run');
await pr2;
// 5. normale route blijft werken (zie v203)
ok(errs.length===0,'geen JS-fouten: '+errs.join(' | '));
console.log(bad?bad+' FOUT(EN)':'ALLES OK');await b.close();process.exit(bad?1:0)})();
