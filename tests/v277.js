const {chromium}=require('/opt/npm-tools/node_modules/playwright');
(async()=>{const b=await chromium.launch({executablePath:'/usr/bin/google-chrome',args:['--no-sandbox']});
const p=await b.newPage({viewport:{width:393,height:800}});const errs=[];p.on('pageerror',e=>errs.push(e.message));p.on('dialog',d=>d.accept());
await p.goto('file://'+process.argv[2]);await p.waitForTimeout(1500);
const r=await p.evaluate(async()=>{
const n0=podinv.length;gear.push({id:7100,k:'coil',name:'Kruis X',xf:{ohm:1}});podinv.push({id:7101,name:'Kruis X',qty:1,min:1,price:0,xf:{ohm:1}});{const L=xpIssues().filter(q=>q.o.name==='Kruis X');var cross={n:L.length,dub:L.some(q=>q.iss.includes('dubbel')),also:L.every(q=>q.also&&q.also.length)}}
podinv.push({id:7001,name:'M2 0.8 ohm',qty:2,min:1,price:3,xf:{ohm:0.8,wLo:14,wHi:16}});
podinv.push({id:7002,name:'M2 0.8 ohm',qty:3,min:1,price:0,sup:'Shop',xf:{ohm:0.8,cap:2}});
setups.push({id:8001,name:'S',dev:1,coil:7002,st:'act'});
const box=$('xpBox');box.innerHTML=xpHTML();
const btns=box.querySelectorAll('button[onclick^="xpMerge"]').length;
const idx=window._xpL.findIndex(q=>q.o.id===7001||q.o.id===7002);
xpMerge(idx);await new Promise(r=>setTimeout(r,100));
const L=podinv.filter(o=>o.name==='M2 0.8 ohm');
return {cross,btns,n:L.length,qty:L[0]&&L[0].qty,sup:L[0]&&L[0].sup,cap:L[0]&&L[0].xf&&L[0].xf.cap,wHi:L[0]&&L[0].xf&&L[0].xf.wHi,ref:setups.find(s=>s.id===8001).coil,id:L[0]&&L[0].id,tot:podinv.length-n0}});
let f=0;const ok=(c,m)=>{if(!c){console.log('FAIL',m,JSON.stringify(r));f++}};
ok(r.btns>=2,'knoppen');ok(r.n===1,'1 over');ok(r.qty===5,'qty opgeteld');ok(r.sup==='Shop','aanvullen');ok(r.cap===2&&r.wHi===16,'xf samengevoegd');ok(r.ref===r.id,'setup verwezen');ok(r.cross.n===2&&!r.cross.dub&&r.cross.also,'kruis-lijst niet als dubbel');ok(!errs.length,''+errs);
console.log(f?'FOUT':'ALLES OK');await b.close();process.exit(f?1:0)})();
