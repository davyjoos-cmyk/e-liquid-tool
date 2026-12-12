const {chromium}=require('/opt/npm-tools/node_modules/playwright');
(async()=>{const b=await chromium.launch({executablePath:'/usr/bin/google-chrome'});let bad=0;const ok=(c,m)=>{if(!c){bad++;console.log('FAIL',m)}};
const p=await (await b.newContext()).newPage();const errs=[];p.on('pageerror',e=>errs.push(e.message));
await p.goto('file://'+process.argv[2]);await p.waitForTimeout(1500);
const r=await p.evaluate(()=>({s:psShops().map(x=>x.id+':'+x.on+':'+x.shopify),f:localStorage.vape_shops_sh3}));
ok(['vp','te','ev'].every(i=>r.s.some(x=>x.startsWith(i+':true:true'))),'3 nieuwe winkels '+r.s);ok(r.s.some(x=>x.startsWith('nn:')),'oude winkels blijven');ok(r.f==='1','vlag gezet');
await p.reload();await p.waitForTimeout(1200);ok(await p.evaluate(()=>psShops().filter(x=>x.id==='vp').length===1),'geen dubbele');
ok(errs.length===0,'geen fouten '+errs.join('|'));console.log(bad?bad+' FOUT(EN)':'ALLES OK');await b.close()})();
