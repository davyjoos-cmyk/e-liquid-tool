const {chromium}=require('/opt/npm-tools/node_modules/playwright');
(async()=>{const b=await chromium.launch({executablePath:'/usr/bin/google-chrome'});let bad=0;const ok=(c,m)=>{if(!c){bad++;console.log('FAIL',m)}};
const errs=[];const p=await (await b.newContext({viewport:{width:393,height:873}})).newPage();p.on('pageerror',e=>errs.push(e.message));
await p.goto('file://'+process.argv[2]);await p.waitForTimeout(2500);const E=(f,a)=>p.evaluate(f,a);
await E(()=>{NAT._ok=true;store('vape_cm_gap',3);inventory.length=0;['TPA - A1','TPA - A2','TPA - A3','TPA - A4','TPA - A5','TPA - A6'].forEach((n,i)=>inventory.push({id:i+1,name:n,ml:10}));store('vape_inv_master',inventory);switchTab('inv');cmInit();window.CALLS=[]});
// directe pagina geeft steeds een echte fout (time-out): twee fouten, stop; de volgende run begint bij de volgende aroma's
await E(()=>{cmTO=200;window.natGet=u=>{CALLS.push(u);return new Promise(()=>{})}});
await E(()=>cmRun(5));let r=await E(()=>({m:CMD.msg,n:CALLS.length,err:inventory.map(i=>i.cm&&i.cm.atfErr?1:0).join('')}));console.log(JSON.stringify(r));
ok(/twee fouten/.test(r.m),'stopt na twee fouten');ok(r.err==='110000','twee aroma\'s als fout gemarkeerd: '+r.err);
await E(()=>{window.CALLS=[]});await E(()=>cmRun(5));
const next=await E(()=>CALLS.map(u=>u.replace(/^.*flavor\//,'')));console.log(next.join(' '));
ok(next.length>0&&/a3/.test(next[0]),'volgende run begint bij het volgende aroma: '+next[0]);ok(!next.some(u=>/a1|a2/.test(u)),'A1/A2 niet opnieuw');
// opnieuw proberen wist ook de foutmarkering
await E(()=>cmRetry());ok(await E(()=>inventory.every(i=>!(i.cm&&i.cm.atfErr))),'opnieuw proberen wist fouten');
// geen directe kandidaat (merk zonder bruikbare naam) en zoeken staat uit: niet gevonden i.p.v. fout
await E(()=>{inventory.length=0;inventory.push({id:1,name:'A&L - Alucard Sweet Edition',ml:10},{id:2,name:'A&L - Ryan USA Limited',ml:10});store('vape_cm_nosearch',1);window.CALLS=[];window.natGet=async u=>{CALLS.push(u);throw new Error('HTTP 500')}});
const d=await E(()=>inventory.map(i=>cmDirect(i)));console.log(JSON.stringify(d));ok(d[0].length>0&&d[0].some(u=>/a-and-l-alucard-sweet-edition|al-alucard/.test(u)),'A&L krijgt toch een directe link: '+JSON.stringify(d[0]));
await E(()=>cmRun(5));r=await E(()=>({m:CMD.msg,miss:inventory.map(i=>i.cm&&i.cm.atfMiss?1:0).join('')}));console.log(JSON.stringify(r));
ok(/Klaar/.test(r.m)&&r.miss==='11','500 overal: beide als niet gevonden, geen stop: '+JSON.stringify(r));
ok(errs.length===0,'geen JS-fouten: '+errs.join(' | '));
console.log(bad?bad+' FOUT(EN)':'ALLES OK');await b.close();process.exit(bad?1:0)})();
