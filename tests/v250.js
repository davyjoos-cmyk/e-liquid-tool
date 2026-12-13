const {chromium}=require('/opt/npm-tools/node_modules/playwright');
(async()=>{const b=await chromium.launch({executablePath:'/usr/bin/google-chrome'});let bad=0;const ok=(c,m)=>{if(!c){bad++;console.log('FAIL',m)}};
const p=await (await b.newContext({viewport:{width:393,height:873}})).newPage();const errs=[];p.on('pageerror',e=>errs.push(e.message));await p.goto('file://'+process.argv[2]);await p.waitForTimeout(1500);
const r=await p.evaluate(()=>{
 const it={id:'c1',k:'coil',name:'TestCoil',lf:10};
 gear.length=0;gear.push(it);
 const mk=(ml)=>({t:Date.now()-5*864e5,u:ml});
 // gemiddeld 100 ml per afgesloten coil: patch gzCoilMl en gzUse
 const oM=gzCoilMl,oU=gzUse;
 gzCoilMl=()=>100;gzUse=()=>({days:9,ml:40});
 const a=gzCoilFr(it,gzUse());
 gzUse=()=>({days:2,ml:120});const b2=gzCoilFr(it,gzUse());
 gzCoilMl=()=>0;gzUse=()=>({days:5,ml:40});const c2=gzCoilFr(it,gzUse());
 gzCoilMl=oM;gzUse=oU;return {a,b2,c2}});
console.log(JSON.stringify(r));
ok(Math.abs(r.a-0.4)<1e-9,'vulling gaat voor tijd (9 van 10 dagen, 40 van 100 ml = 40%)');
ok(Math.abs(r.b2-1.2)<1e-9,'vulling 120 van 100 = 120%');
ok(Math.abs(r.c2-0.5)<1e-9,'zonder ml-gemiddelde val terug op tijd');
ok(errs.length===0,'errs '+errs);console.log(bad?'FOUT':'ALLES OK');await b.close()})();
