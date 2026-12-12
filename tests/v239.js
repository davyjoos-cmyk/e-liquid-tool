const {chromium}=require('/opt/npm-tools/node_modules/playwright');
(async()=>{const b=await chromium.launch({executablePath:'/usr/bin/google-chrome'});let bad=0;const ok=(c,m)=>{if(!c){bad++;console.log('FAIL',m)}};
const p=await (await b.newContext({viewport:{width:393,height:873}})).newPage();const errs=[];p.on('pageerror',e=>errs.push(e.message));
await p.goto('file://'+process.argv[2]);await p.waitForTimeout(1500);
// gegevens komen pas NA het opstarten binnen (zoals bij terugzetten) en Trends wordt pas daarna geopend
await p.evaluate(()=>{const D=864e5,n=Date.now(),F=[];for(let i=0;i<30;i++)F.push({t:n-i*D*1.2,ml:1.5,lq:21});liquids.length=0;liquids.push({id:21,name:'L',ml:30,nic:3});devs.length=0;devs.push({id:1,name:'Pod',pods:[],fills:F});switchTab('insights');const c=document.getElementById('mgPat');const g=c.closest('.grp');grpSet('insights',g.dataset.g)});
await p.waitForTimeout(300);
const t=await p.evaluate(()=>{[...document.querySelectorAll('#mgPat .mgbar .chip')][1].click();return document.getElementById('trBody').innerText.length});
ok(t>50,'Trends gevuld na openen tab: '+t);
ok(errs.length===0,'errs '+errs);console.log(bad?'FOUT':'ALLES OK');await b.close()})();
