const {chromium}=require('/opt/npm-tools/node_modules/playwright');
(async()=>{const b=await chromium.launch({executablePath:'/usr/bin/google-chrome'});let bad=0;const ok=(c,m)=>{if(!c){bad++;console.log('FAIL',m)}};
const errs=[];const p=await (await b.newContext({viewport:{width:393,height:873}})).newPage();p.on('pageerror',e=>errs.push(e.message));
await p.goto('file://'+process.argv[2]);await p.waitForTimeout(2500);
const st=()=>p.evaluate(()=>((document.querySelector('.pane.on')||{}).id||'').slice(4)+'|'+(GRP[((document.querySelector('.pane.on')||{}).id||'').slice(4)]||''));
const back=async()=>{await p.evaluate(()=>history.back());await p.waitForTimeout(450);return st()};
const gs=await p.evaluate(()=>{switchTab('inv');return grpList('inv').map(x=>x[0])});await p.waitForTimeout(300);
await p.evaluate(g=>grpSet('inv',g[1]),gs);await p.waitForTimeout(150);await p.evaluate(g=>grpSet('inv',g[3]),gs);await p.waitForTimeout(150);
ok(await st()==='inv|'+gs[3],'start in laatste groep');
ok(await back()==='inv|'+gs[1],'terug naar vorige groep binnen Voorraad: '+await st());
ok(await back()==='inv|'+gs[0],'terug naar eerste groep: '+await st());
ok(await back()==='calc|calc','dan naar vorig tabblad: '+await st());
// tabs + groepen mengen
await p.evaluate(()=>{switchTab('saved')});await p.waitForTimeout(200);await p.evaluate(()=>{switchTab('insights')});await p.waitForTimeout(200);
const ig=await p.evaluate(()=>grpList('insights').map(x=>x[0]));await p.evaluate(g=>grpSet('insights',g[2]),ig);await p.waitForTimeout(200);
ok(await back()==='insights|'+ig[0],'terug naar eerste groep Inzichten: '+await st());
ok(await back()==='saved|saved','terug naar Recepten: '+await st());
ok(errs.length===0,'geen JS-fouten '+errs.join('|'));
// instellingen
await p.evaluate(()=>{switchTab('inv')});await p.waitForTimeout(200);await p.evaluate(()=>{switchTab('bkp')});await p.waitForTimeout(300);
const r=await back();ok(/^inv\|/.test(r),'uit instellingen terug naar Voorraad: '+r);
console.log(bad?'FAILS '+bad:'OK');await b.close();process.exit(bad?1:0)})();
