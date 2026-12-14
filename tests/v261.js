const {chromium}=require('/opt/npm-tools/node_modules/playwright');
(async()=>{const b=await chromium.launch({executablePath:'/usr/bin/google-chrome'});let bad=0;const ok=(c,m)=>{if(!c){bad++;console.log('FAIL',m)}};
const p=await (await b.newContext({viewport:{width:393,height:873}})).newPage();const errs=[];p.on('pageerror',e=>errs.push(e.message));await p.goto('file://'+process.argv[2]);await p.waitForTimeout(3500);
const r=await p.evaluate(async()=>{const o={};const c=document.getElementById('gCard');o.pane=c.closest('.pane')&&c.closest('.pane').id;
 document.getElementById('gModes').innerHTML='';document.getElementById('gIn').innerHTML='';
 switchTab(o.pane.replace('tab-',''));await new Promise(r=>setTimeout(r,400));
 o.chips=document.querySelectorAll('#gModes .chip').length;o.btn=!!document.querySelector('#gIn button.b1');
 const vis=document.querySelector('#gModes .chip');o.visible=!!(vis&&vis.getClientRects().length);
 // ook via samengevoegd tabblad
 document.getElementById('gModes').innerHTML='';const h=document.getElementById('mgAI2');if(h){mgSel(h,1);mgSel(h,0);await new Promise(r=>setTimeout(r,300))}o.chips2=document.querySelectorAll('#gModes .chip').length;return o});
console.log(JSON.stringify(r));
ok(r.chips>=10,'modi-chips na openen tabblad '+r.chips);ok(r.btn,'knop Vraag Gemini');ok(r.visible,'chips zichtbaar');ok(r.chips2>=10,'ook na wisselen tab in samengevoegde kaart');ok(errs.length===0,'errs '+errs);
console.log(bad?'FOUT':'ALLES OK');await b.close()})();
