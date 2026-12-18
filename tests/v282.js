const {chromium}=require('/opt/npm-tools/node_modules/playwright');
(async()=>{const b=await chromium.launch({executablePath:'/usr/bin/google-chrome',args:['--no-sandbox']});
const p=await b.newPage({viewport:{width:393,height:800}});const errs=[];p.on('pageerror',e=>errs.push(e.message));
await p.goto('file://'+process.argv[2]);await p.waitForTimeout(1500);
const r=await p.evaluate(()=>{
const bar=pgBar('⏳ 3 / 12: Aroma x'),none=pgBar('klaar');
document.body.insertAdjacentHTML('beforeend','<div id="bpOut"><div class="sub">⏳ 5 / 10: iets</div></div>');pgFix();pgFix();
const nb=document.querySelectorAll('#bpOut .pgb').length,tx=(document.querySelector('#bpOut .pgt')||{}).textContent;
// winkellijst
localStorage.removeItem('vape_shops');localStorage.removeItem('vape_shops_x');localStorage.removeItem('vape_shop_ok');
const S=psShops();store('vape_shops',S);shopOk(S[0].id);shopOk(S[0].id);
document.body.insertAdjacentHTML('beforeend','<div id="psOut-0"></div>');psShopsUI(0);
const g=[...document.querySelectorAll('#psGrp>details')].map(d=>d.querySelector('summary').textContent.trim()),
okTxt=document.querySelector('#psGrp details:first-child')&&document.querySelector('#psGrp details:first-child').textContent.includes('prijs gevonden (2×)'),
all=document.querySelectorAll('#psGrp .it').length;
psFlt('darna',0);const vis=[...document.querySelectorAll('#psGrp .it')].map(x=>x.querySelector('b').textContent);
const fv=($('psFlt')||{}).value;
// instellingen werken nog na verplaatsen
psShopSet(0,'on',false);const off0=psShops()[0].on===false;
return {bar,none,nb,tx,g,okTxt,all,n:S.length,vis,fv,off0}});
let n=0;const ok=(c,m)=>{if(!c){console.log('FAIL',m,JSON.stringify(r));n++}};
ok(/width:25%/.test(r.bar)&&/3 van 12/.test(r.bar),'balk');ok(r.none==='','geen balk');ok(r.nb===1&&/5 van 10/.test(r.tx),'1 balk');
ok(r.g.length===3&&/Werkt bewezen/.test(r.g[0]),'groepen');ok(r.okTxt,'markering');ok(r.all===r.n,'alle winkels');
ok(r.vis.length===1&&/Darnashop/.test(r.vis[0]),'filter');ok(r.fv==='darna','zoekveld behouden');ok(r.off0,'instelling');ok(!errs.length,'fouten '+errs.join(';'));
console.log(n?'FOUT':'ALLES OK');await b.close();process.exit(n?1:0)})();
