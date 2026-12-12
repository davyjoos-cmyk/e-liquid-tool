const {chromium}=require('/opt/npm-tools/node_modules/playwright');
(async()=>{const b=await chromium.launch({executablePath:'/usr/bin/google-chrome'});let bad=0;const ok=(c,m)=>{if(!c){bad++;console.log('FAIL',m)}};
const p=await (await b.newContext({viewport:{width:393,height:873}})).newPage();const errs=[];p.on('pageerror',e=>errs.push(e.message));
await p.goto('file://'+process.argv[2]);await p.waitForTimeout(1500);
const t=await p.evaluate(()=>{const D=864e5,n=Date.now(),F=[];for(let i=0;i<30;i++)F.push({t:n-i*D*.9,ml:1.5,lq:21});devs.length=0;devs.push({id:1,name:'Pod',pods:[],fills:F});hmSet('p','30');const a=document.getElementById('hmBody').innerText;hmSet('m','ml');const b2=document.getElementById('hmBody').innerText;hmSet('p','all');return{a,b2}});
ok(/Totaal in deze weergave: 30 vullingen/.test(t.a),'totaal vullingen: '+t.a.slice(-200));ok(/\b45 ml/.test(t.b2),'totaal ml 45: '+t.b2.slice(-260));ok(/minder dan 30 dagen/.test(t.a),'uitleg alles=30');ok(/bijna even groot/.test(t.b2),'uitleg ml=vullingen');
ok(errs.length===0,'errs '+errs);console.log(bad?'FOUT':'ALLES OK');await b.close()})();
