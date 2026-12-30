const {chromium}=require('/opt/npm-tools/node_modules/playwright');
const INIT=`(function(){window.__calls=[];
 const R={'LocalNotifications.checkPermissions':()=>({display:'granted'}),'LocalNotifications.checkExactNotificationSetting':()=>({exact_alarm:'granted'}),
  'FolderBackup.readAll':()=>window.__dr('read'),'FolderBackup.write':a=>window.__dr('write',a)};
 const mk=n=>new Proxy({},{get:(t,m)=>{if(m==='then')return undefined;if(m==='addListener')return async()=>({remove(){}});return async a=>{window.__calls.push([n,m,a&&a.name]);const f=R[n+'.'+m];return f?f(a):{}}}});
 window.Capacitor={isNativePlatform:()=>true,registerPlugin:n=>mk(n)}})();`;
const drive=new Map();
(async()=>{const b=await chromium.launch({executablePath:'/usr/bin/google-chrome',args:['--no-sandbox']});
const mk=async(label)=>{const ctx=await b.newContext({viewport:{width:393,height:800}});const pg=await ctx.newPage();const e=[];pg.on('pageerror',x=>e.push(label+':'+x.message));pg.__dlg=[];pg.on('dialog',d=>{pg.__dlg.push(d.message());d.dismiss()});
 await pg.exposeFunction('__dr',(op,a)=>{if(op==='read')return{files:[...drive.entries()].filter(([n])=>n.startsWith('eliquid-sync-')).map(([name,data])=>({name,data}))};drive.set(a.name,a.data);return{}});
 await pg.addInitScript(INIT);await pg.goto('file://'+process.argv[2]);await pg.waitForTimeout(1500);await pg.evaluate(()=>{try{tourClose()}catch{}store('vape_natbk',{on:1,name:'Drive',t:0});store('vape_sy2on',1);window.__noAuto=1});return{pg,e}};
const A=await mk('A'),B=await mk('B');const R={},sleep=ms=>new Promise(r=>setTimeout(r,ms));
const inv=(P,arr)=>P.pg.evaluate(a=>{if(a){inventory=a;store('vape_inv_master',inventory);renderInventory()}return inventory.map(i=>i.name+':'+i.ml).join('|')},arr||null);
const run=P=>P.pg.evaluate(async()=>{SY2A.busy=false;await sy2Run(true);return sy2().msg});
// A heeft gegevens, B is leeg
await inv(A,[{id:1,name:'Alpha',ml:10},{id:2,name:'Beta',ml:5}]);await inv(B,[]);await sleep(60);
R.a1=await run(A);R.fileA=[...drive.keys()].some(k=>k.startsWith('eliquid-sync-'));await sleep(60);
R.b1=await run(B);R.b1inv=await inv(B);await sleep(60);
// A wijzigt en verwijdert, B volgt
await A.pg.evaluate(()=>{inventory[0].ml=7;inventory.splice(1,1);store('vape_inv_master',inventory)});await sleep(60);
await A.pg.evaluate(()=>sy2Push());await sleep(60);
R.b2=await run(B);R.b2inv=await inv(B);
R.snap=[...drive.keys()].some(k=>k.startsWith('eliquid-backup-voorsync-'));
// zonder wijzigingen: niets schrijven
const w0=await B.pg.evaluate(()=>__calls.filter(c=>c[1]==='write').length);await sleep(60);await run(B);R.noWrite=(await B.pg.evaluate(()=>__calls.filter(c=>c[1]==='write').length))===w0;
// beide gewijzigd -> samenvoegen
await A.pg.evaluate(()=>{inventory[0].ml=3;store('vape_inv_master',inventory)});await sleep(60);
await B.pg.evaluate(()=>{inventory.push({id:9,name:'Gamma',ml:4});store('vape_inv_master',inventory)});await sleep(60);
await B.pg.evaluate(()=>sy2Push());await sleep(60);
R.a3=await run(A);R.a3inv=await inv(A);
// veiligheidsrem: andere kant veel kleiner
await B.pg.evaluate(()=>{SY2A.apply=true;inventory=Array.from({length:30},(_,i)=>({id:100+i,name:'X'+i,ml:1}));store('vape_inv_master',inventory);SY2A.apply=false});
await sleep(60);await A.pg.evaluate(()=>{inventory=[{id:1,name:'Alpha',ml:3}];store('vape_inv_master',inventory)});await sleep(60);await A.pg.evaluate(()=>sy2Push());await sleep(60);
R.guard=await run(B);R.guardInv=(await inv(B)).split('|').length;R.dlg=B.pg.__dlg.length;
// ui
R.ui=await A.pg.evaluate(()=>{switchTab('bkp');return/Slim synchroniseren/.test($('syBox').textContent)});
const errs=[...A.e,...B.e];let n=0;const ok=(c,m)=>{if(!c){console.log('FAIL',m,JSON.stringify(R));n++}};
ok(R.fileA,'A zet eerste bestand');ok(/Alpha:10/.test(R.b1inv)&&/Beta:5/.test(R.b1inv),'B krijgt A-gegevens bij eerste keer');
ok(R.b2inv==='Alpha:7'&&/overgenomen/.test(R.b2),'wijziging en verwijdering gaan mee');ok(R.snap,'back-up vóór overname');ok(R.noWrite,'geen wijzigingen = niets schrijven');
ok(/samengevoegd/.test(R.a3)&&/Gamma:4/.test(R.a3inv)&&/Alpha:3/.test(R.a3inv),'beide gewijzigd: samenvoegen, eigen waarde blijft');
ok(/geannuleerd/.test(R.guard)&&R.guardInv===30&&R.dlg===1,'veiligheidsrem bij veel minder gegevens');ok(R.ui,'instelling zichtbaar');ok(!errs.length,'fouten '+errs.join(';'));
console.log(n?'FOUT':'ALLES OK');await b.close();process.exit(n?1:0)})();
