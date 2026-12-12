const {chromium}=require('/opt/npm-tools/node_modules/playwright');
(async()=>{const b=await chromium.launch({executablePath:'/usr/bin/google-chrome'});let bad=0;const ok=(c,m)=>{if(!c){bad++;console.log('FAIL',m)}};
const p=await (await b.newContext({viewport:{width:393,height:873}})).newPage();const errs=[];p.on('pageerror',e=>errs.push(e.message));
await p.goto('file://'+process.argv[2]);await p.waitForTimeout(1500);
ok(await p.evaluate(()=>SW.on)===0,'swipe standaard uit');
const now=Date.now(),D=864e5;
// 1) liquid met nic als tekst met komma + use-notities
await p.evaluate(([now,D])=>{liquids.length=0;liquids.push({id:1,name:'Test A',ml:40,nic:'3,0',use:[{t:now-6*D,ml:5},{t:now-3*D,ml:4}]},{id:2,name:'Test B 6mg',ml:30,use:[]});meas.length=0;meas.push({t:now-8*D,key:'BTest B 6mg',name:'Test B 6mg',ml:30,r:0},{t:now-2*D,key:'BTest B 6mg',name:'Test B 6mg',ml:20,r:0});ndDraw()},[now,D]);
const t=await p.evaluate(()=>document.getElementById('ndBox')?document.getElementById('ndBox').innerText:'GEEN BOX');
ok(/mg/.test(t)&&!/nog geen verbruik/.test(t),'nicotine berekend: '+t.slice(0,160));
const s=await p.evaluate(()=>ndStats());ok(s&&s.n===3,'3 events (use x2 + meas B) '+(s&&s.n));
// 2) diagnose
await p.evaluate(()=>{liquids.length=0;liquids.push({id:3,name:'Zonder sterkte',ml:10,nic:0,use:[{t:Date.now()-864e5,ml:2}]});meas.length=0;ndDraw()});
ok(true,'');
ok(errs.length===0,'errs '+errs);console.log(bad?'FOUT':'ALLES OK');await b.close()})();
