const {chromium}=require('/opt/npm-tools/node_modules/playwright');
(async()=>{const b=await chromium.launch({executablePath:'/usr/bin/google-chrome'});let bad=0;
const p=await (await b.newContext({viewport:{width:393,height:873}})).newPage();
await p.goto('file://'+process.argv[2]);await p.waitForTimeout(1500);
const r=await p.evaluate(()=>{const t=document.getElementById('fTab');if(!t)return 'geen';t.innerHTML='<div>'+[10,20,30,40,50,60,70,80,90,100,110,120].map(v=>'<span class="pill" style="margin:3px">'+v+' ml: <b>12.0 mm</b></span>').join('')+'</div>';
const ps=[...t.querySelectorAll('.pill')];const s=getComputedStyle(ps[0]);return s.display+'|'+s.whiteSpace+'|'+ps.every(x=>x.getClientRects().length===1)});
console.log(r);if(r!=='inline-block|nowrap|true'){bad=1;console.log('FAIL')}console.log(bad?'FOUT':'ALLES OK');await b.close()})();
