const {chromium}=require('/opt/npm-tools/node_modules/playwright');
(async()=>{const b=await chromium.launch({executablePath:'/usr/bin/google-chrome'});let bad=0;const ok=(c,m)=>{if(!c){bad++;console.log('FAIL',m)}};
const p=await (await b.newContext({viewport:{width:393,height:873}})).newPage();const errs=[];p.on('pageerror',e=>errs.push(e.message));
await p.goto('file://'+process.argv[2]);await p.waitForTimeout(1500);
const r=await p.evaluate(async()=>{NAT._ok=true;window.cmSleep=()=>Promise.resolve();window.natGet=async()=>{throw new Error('Unable to resolve host "x.com": No address associated with hostname')};await shopCheckAll();return{msg:EB.msg,n:EB.chk.length,tot:psShops().length}});
ok(/Geen enkele winkel was bereikbaar/.test(r.msg),'offline-melding: '+r.msg);ok(r.n<r.tot&&r.n===3,'stopt na 3 netwerkfouten '+r.n+'/'+r.tot);
const r2=await p.evaluate(async()=>{let i=0;window.natGet=async()=>{i++;if(i===1)return JSON.stringify({products:[{title:'x'}]});throw new Error('HTTP 404')};await shopCheckAll();return EB.msg});
ok(/van \d+ winkels werken/.test(r2)&&!/Geen enkele/.test(r2),'normale melding: '+r2);
ok(errs.length===0,'errs '+errs);console.log(bad?'FOUT':'ALLES OK');await b.close()})();
