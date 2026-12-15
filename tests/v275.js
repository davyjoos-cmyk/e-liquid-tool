const {chromium}=require('/opt/npm-tools/node_modules/playwright');
(async()=>{const b=await chromium.launch({executablePath:'/usr/bin/google-chrome',args:['--no-sandbox']});
const p=await b.newPage({viewport:{width:393,height:800}});const errs=[];p.on('pageerror',e=>errs.push(e.message));
await p.goto('file://'+process.argv[2]);await p.waitForTimeout(1500);
const r=await p.evaluate(async()=>{const w=ms=>new Promise(r=>setTimeout(r,ms));
const ids=['imTxt','impIn','aiIn','csvPaste','ordIn','lsTxt','wsTxt'];const have={};
for(const i of ids){const t=document.getElementById(i);have[i]=!!(t&&t.nextElementSibling&&t.nextElementSibling.classList.contains('clrb'))}
const t=document.getElementById('imTxt');t.value="X\n4% Sweet Cream (TPA)";t.dispatchEvent(new Event('input'));imRun();await w(100);
const before={out:document.getElementById('imOut').innerHTML.length,vis:!t.nextElementSibling.hidden};
t.nextElementSibling.click();await w(100);
return {have,before,val:t.value,out:document.getElementById('imOut').innerHTML,hid:t.nextElementSibling.hidden,ro:!!document.querySelector('#gPrompt+.clrb,#ftTx+.clrb')}});
let f=0;const ok=(c,m)=>{if(!c){console.log('FAIL',m);f++}};
for(const k in r.have)ok(r.have[k],'knop '+k);
ok(r.before.out>0&&r.before.vis,'voor');ok(r.val==='','leeg');ok(r.out==='','uitvoer gewist');ok(r.hid,'knop verborgen');ok(!r.ro,'geen knop bij readonly');ok(!errs.length,''+errs);
console.log(f?'FOUT':'ALLES OK');await b.close();process.exit(f?1:0)})();
