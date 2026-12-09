const {chromium}=require('/opt/npm-tools/node_modules/playwright');
(async()=>{const b=await chromium.launch({executablePath:'/usr/bin/google-chrome'});let bad=0;const ok=(c,m)=>{if(!c){bad++;console.log('FAIL',m)}};
const errs=[];const p=await (await b.newContext({viewport:{width:393,height:873}})).newPage();p.on('pageerror',e=>errs.push(e.message));
await p.goto('file://'+process.argv[2]);await p.waitForTimeout(2500);const E=f=>p.evaluate(f);
await E(()=>{liquids.length=0;liquids.push({id:1,t:Date.now(),name:'Eigen mix',ml:60,nic:3,vg:70,flavors:[{name:'A',pct:3},{name:'B',pct:2}],date:'01/01/2026'},{id:2,t:Date.now(),name:'Shortfill X',ml:50,bottle:60,nic:0,vg:70,flavors:[],kind:'short',date:'01/01/2026'});renderLiquids()});
ok(await E(()=>!gLqMissing(liquids[0]).includes('brand')),'eigen mix: merk niet verplicht');
ok(await E(()=>gLqMissing(liquids[1]).includes('brand')),'shortfill: merk wel nodig');
ok(await E(()=>/Eigen mix ·/.test($('liqs').textContent)),'eigen mix heeft een label in de lijst');
ok(errs.length===0,'geen JS-fouten');console.log(bad?'FAILS '+bad:'OK');await b.close();process.exit(bad?1:0)})();
