const {chromium}=require('/opt/npm-tools/node_modules/playwright');
(async()=>{const b=await chromium.launch({executablePath:'/usr/bin/google-chrome',args:['--no-sandbox']});
const p=await b.newPage({viewport:{width:393,height:800}});const errs=[];p.on('pageerror',e=>errs.push(e.message));
await p.goto('file://'+process.argv[2]);await p.waitForTimeout(1500);
const r=await p.evaluate(()=>{
localStorage.removeItem('vape_shops');localStorage.removeItem('vape_shops_x');
const d=psShops().map(x=>x.id);
store('vape_shops',[{id:'nn',name:'Nom Nomz',url:'https://nomnomz.co.uk/search?q={q}',cur:'£',rate:1.15,shopify:true,on:true}]);localStorage.removeItem('vape_shops_x');
const a=psShops().map(x=>x.id),a2=psShops().map(x=>x.id);
const f=SF_F.p.find(x=>x.k==='pr');const o={id:1,name:'x'};const set=f.set(o,{pr:'12,5'}),bad=f.set({id:2},{pr:'onbekend'});
return {d,a,a2,has:!!f,set,v:o.sfx&&o.sfx.pr,bad,hasP:f.has({price:3}),ask:f.ask}});
let n=0;const ok=(c,m)=>{if(!c){console.log('FAIL',m,JSON.stringify(r));n++}};
ok(r.d.includes('dn'),'standaard');ok(r.a.includes('dn')&&r.a.length===19,'migratie');ok(r.a2.length===19,'maar 1x');ok(r.has&&r.v===12.5,'gemini prijs');ok(!r.bad,'onbekend negeren');ok(r.hasP===true,'prijs bekend overslaan');ok(!errs.length,''+errs);
console.log(n?'FOUT':'ALLES OK');await b.close();process.exit(n?1:0)})();
