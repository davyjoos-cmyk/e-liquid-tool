const {chromium}=require('/opt/npm-tools/node_modules/playwright');
(async()=>{const b=await chromium.launch({executablePath:'/usr/bin/google-chrome',args:['--no-sandbox']});
const p=await b.newPage({viewport:{width:393,height:800}});const errs=[];p.on('pageerror',e=>errs.push(e.message));
await p.goto('file://'+process.argv[2]);await p.waitForTimeout(2500);
const r=await p.evaluate(async()=>{try{bpInit()}catch(e){}try{ucDraw()}catch(e){}
const uc=document.getElementById('ucCard')||document.body;const s1=document.querySelector('#bpCard #bpGapS'),s2=[...document.querySelectorAll('select.cmgs')];
const g0=cmGap();
if(s2[0]){s2[0].value='30';s2[0].dispatchEvent(new Event('change'))}
const g1=cmGap();
if(s1){s1.value='5';s1.dispatchEvent(new Event('change'))}
return {bp:!!s1,uc:s2.length,g0,g1,bpg:bpGap(),sync:s2.every(e=>e.value==='30')}});
let f=0;const ok=(c,m)=>{if(!c){console.log('FAIL',m,JSON.stringify(r));f++}};
ok(r.bp,'prijzen-pauze');ok(r.uc>=1,'alles-ophalen-pauze');ok(r.g1===30000,'opgeslagen 30s');ok(r.bpg===5000,'prijs 5s');ok(r.sync,'sync');ok(!errs.length,''+errs);
console.log(f?'FOUT':'ALLES OK');await b.close();process.exit(f?1:0)})();
