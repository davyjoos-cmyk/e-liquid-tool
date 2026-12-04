const {chromium}=require('/opt/npm-tools/node_modules/playwright');
(async()=>{const b=await chromium.launch({executablePath:'/usr/bin/google-chrome',args:['--no-sandbox']});
const ctx=await b.newContext({viewport:{width:420,height:900}});const pg=await ctx.newPage();const e=[];pg.on('pageerror',x=>e.push(x.message));
await pg.goto('file://'+process.argv[2]);await pg.waitForTimeout(600);
const A=await pg.evaluate(async()=>{const o={};
 devs.length=0;devs.push({id:1,name:'W A',type:'Pod',pods:[{t:Date.now()-864e5}],fills:[{t:Date.now(),ml:1.5}]});podinv.length=0;podinv.push({id:9,name:'T',qty:3,min:1,price:2});
 liquids.push({id:55,name:'LQ',ml:20,nic:3,vg:70,nt:'freebase',flavors:[{name:'A',pct:5}]});svLiq();store('vape_devs',devs);store('vape_podinv',podinv);
 store('vape_bkint',0);store('vape_ntquiet',0);store('vape_podlead',0);store('vape_dgoal',2.5);
 o.rawBefore=['vape_bkint','vape_ntquiet','vape_podlead','vape_dgoal'].map(k=>localStorage.getItem(k));o.bkDaysBefore=bkDays();
 let cap=null;const oo=window.outFile;window.outFile=async(n,bl)=>{cap=await bl.text()};exportBackup();await new Promise(r=>setTimeout(r,100));window.outFile=oo;
 const J=JSON.parse(cap);o.settingsKeys=Object.keys(J.settings).filter(k=>/bkint|ntquiet|podlead|dgoal/.test(k));
 o.arrays=['inventory','steepBatches','savedRecipes','mixLog','bases','liquids','bottles','devices','podinv','meas'].map(k=>k+':'+(J[k]||[]).length).join(' ');
 window.__cap=cap;return {o,cap}});
console.log(JSON.stringify(A.o));
// wissen, herladen, importeren
await pg.evaluate(()=>{localStorage.clear()});await pg.goto('file://'+process.argv[2]);await pg.waitForTimeout(600);
await pg.evaluate(c=>{importBackup({target:{files:[new Blob([c],{type:'application/json'})]}})},A.cap);await pg.waitForTimeout(2500);
const B=await pg.evaluate(()=>({raw:['vape_bkint','vape_ntquiet','vape_podlead','vape_dgoal'].map(k=>localStorage.getItem(k)),bk:bkDays(),dev:devs.length,pod:podinv.length,liq:liquids.some(l=>l.id===55),fills:(devs[0]||{}).fills?.length}));
console.log('na import:',JSON.stringify(B));
// kapotte bestanden
const C=await pg.evaluate(async()=>{const o={};const st=()=>JSON.stringify({d:devs.length,l:liquids.length,p:podinv.length});
 const bad=async(txt)=>{const before=st();importBackup({target:{files:[new Blob([txt])]}});await new Promise(r=>setTimeout(r,300));return st()===before};
 o.junk=await bad('{niet json');o.empty=await bad('{}');o.wrongTypes=await bad('{"liquids":"x","devices":5,"inventory":{"a":1}}');o.nullArr=await bad('{"liquids":null,"devices":null}');return o});
console.log('kapot:',JSON.stringify(C));
console.log(e.slice(0,5).join('|')||'NO ERRORS');await b.close()})();
