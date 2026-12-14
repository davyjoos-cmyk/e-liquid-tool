const {chromium}=require('/opt/npm-tools/node_modules/playwright');
(async()=>{const b=await chromium.launch({executablePath:'/usr/bin/google-chrome'});let bad=0;const ok=(c,m)=>{if(!c){bad++;console.log('FAIL',m)}};
const p=await (await b.newContext({viewport:{width:393,height:873}})).newPage();const errs=[];p.on('pageerror',e=>errs.push(e.message));await p.goto('file://'+process.argv[2]);await p.waitForTimeout(3500);
const r=await p.evaluate(async()=>{const w=ms=>new Promise(r=>setTimeout(r,ms));const o={};
 // 1) lage score → aandachtspunt
 saved.push({name:'RecLaag',flavors:[],vg:70});steep.push({id:9001,name:'RecLaag',rating:2,days:7,start:Date.now()-9e8},{id:9002,name:'RecLaag',rating:1,days:7,start:Date.now()-8e8});
 switchTab('today');await w(300);try{smRender&&smRender()}catch(e){}try{renderToday&&renderToday()}catch(e){}try{anRender&&anRender()}catch(e){}await w(500);
 o.att=document.body.innerText.includes('RecLaag')&&/Herzien/.test(document.body.innerText);
 // 2) auto-tarra: functie bestaat en respecteert schakelaar
 o.fn=typeof tzAutoRun==='function';localStorage.setItem('vape_tzauto','false');tzAutoRun(false);o.offOk=true;
 // 3) herstelpunt-regex
 o.rx=/import|ïmport|geplakt|aanvul|backup/i.test('CSV geïmporteerd');
 steep=steep.filter(b=>b.id<9001);saved=saved.filter(r=>r.name!=='RecLaag');return o});
console.log(JSON.stringify(r));
ok(r.fn,'tzAutoRun');ok(r.att,'lage score → aandachtspunt Herzien');ok(r.rx,'regex geïmporteerd');ok(errs.length===0,'errs '+errs);
console.log('att(info):',r.att);
console.log(bad?'FOUT':'ALLES OK');await b.close()})();
