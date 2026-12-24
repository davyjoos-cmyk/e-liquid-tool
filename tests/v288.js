const {chromium}=require('/opt/npm-tools/node_modules/playwright');
(async()=>{const b=await chromium.launch({executablePath:'/usr/bin/google-chrome',args:['--no-sandbox']});
const p=await b.newPage();const errs=[];p.on('pageerror',e=>errs.push(e.message));
await p.route('https://api.frankfurter.dev/**',r=>r.fulfill({status:200,contentType:'application/json',headers:{'access-control-allow-origin':'*'},body:JSON.stringify({rates:{USD:1.069,GBP:0.83609}})}));
await p.goto('file://'+process.argv[2]);await p.waitForTimeout(500);
const r=await p.evaluate(async()=>{localStorage.removeItem('vape_fx');const f=await fxRefresh(true);const S=psShops();const hc=S.find(x=>x.id==='hc'),nn=S.find(x=>x.id==='nn'),dn=S.find(x=>x.id==='dn');
 const eur=psEur(hc,10);
 // handmatige koers blijft
 store('vape_shops',S);const n=psShops().findIndex(x=>x.id==='hc');psShopSet(n,'rate','0,5');const man=psShops().find(x=>x.id==='hc').rate;const fl=psShops().find(x=>x.id==='hc').fxManual;
 await fxNow(0).catch(()=>{});const back=psShops().find(x=>x.id==='hc').rate;
 return {f,hc:hc.rate,nn:nn.rate,dn:dn.rate,eur,man,fl,back}});
let n=0;const ok=(c,m)=>{if(!c){console.log('FAIL',m,JSON.stringify(r));n++}};
ok(Math.abs(r.f.USD-0.9355)<1e-3,'USD koers');ok(Math.abs(r.f.GBP-1.196)<2e-3,'GBP koers');ok(Math.abs(r.hc-0.9355)<1e-3,'HealthCabin live');ok(Math.abs(r.nn-1.196)<2e-3,'Nom Nomz live');ok(r.dn===1,'euro blijft 1');ok(Math.abs(r.eur-9.36)<0.02,'prijs 10$');ok(r.man===0.5&&r.fl===true,'handmatig blijft');ok(Math.abs(r.back-0.9355)<1e-3,'vernieuwen heft handmatig op');ok(!errs.length,'fouten '+errs.join(';'));
console.log(n?'FOUT':'ALLES OK');await b.close();process.exit(n?1:0)})();
