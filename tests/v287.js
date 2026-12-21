const {chromium}=require('/opt/npm-tools/node_modules/playwright');
(async()=>{const b=await chromium.launch({executablePath:'/usr/bin/google-chrome',args:['--no-sandbox']});
let n=0;const ok=(c,m)=>{if(!c){console.log('FAIL',m);n++}};
// 1 beschadigde opslag crasht de app niet
for(const val of ['123','{}','"x"','{"a":null}']){
 const p=await b.newPage({viewport:{width:360,height:800}});const errs=[];p.on('pageerror',e=>errs.push(e.message));
 await p.addInitScript(v=>{if(localStorage.getItem('__s'))return;['vape_devs','vape_steep','vape_log','vape_liquids','vape_inv_master','vape_saved'].forEach(k=>localStorage.setItem(k,v));localStorage.setItem('__s','1')},val);
 await p.goto('file://'+process.argv[2]);await p.waitForTimeout(1500);
 for(const t of ['calc','saved','inv','liq','today','insights'])await p.evaluate(t=>{try{switchTab(t)}catch(e){}},t);
 const e=errs.filter(x=>!/Cannot read properties of undefined \(reading 'length'\)/.test(x)||val!=='[1,null,2]');ok(!e.length,'opslag '+val+': '+e.join('|'));await p.close()}
// 2 load() geeft standaard bij verkeerd type
const p=await b.newPage();await p.goto('file://'+process.argv[2]);
const r=await p.evaluate(()=>{localStorage.setItem('t1','{"a":1}');localStorage.setItem('t2','"x"');localStorage.setItem('t3','[1,null,2]');localStorage.setItem('t4','[5]');localStorage.setItem('t5','{"a":1}');return [load('t1',[]),load('t2',{}),load('t3',[]),load('t4',[]),load('t5',{})]});
ok(Array.isArray(r[0])&&!r[0].length,'object->array');ok(JSON.stringify(r[1])==='{}','string->object');ok(JSON.stringify(r[2])==='[1,2]','null gefilterd');ok(JSON.stringify(r[3])==='[5]','array ok');ok(r[4].a===1,'object ok');
// 3 geen horizontale scroll op 360 px in alle tabs
const q=await b.newPage({viewport:{width:360,height:800}});await q.goto('file://'+process.argv[2]);await q.waitForTimeout(1200);
const w=await q.evaluate(()=>{const bad=[];for(const t of ['calc','saved','inv','liq','auto','rep','today','insights','bkp']){switchTab(t);(grpList(t)||[]).forEach(g=>{try{grpSet(t,g[0])}catch(e){}});if(document.documentElement.scrollWidth>document.documentElement.clientWidth+1)bad.push(t)}return bad});
ok(!w.length,'horizontale scroll in '+w.join(','));
// 4 tikdoelen: chips minstens 34 px hoog
const h=await q.evaluate(()=>{switchTab('calc');const c=document.querySelector('.pane.on .secbar .chip,.pane.on .chip');return c?c.getBoundingClientRect().height:99});ok(h>=34,'chip hoogte '+h);
console.log(n?'FOUT':'ALLES OK');await b.close();process.exit(n?1:0)})();
