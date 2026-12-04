const {chromium}=require('/opt/npm-tools/node_modules/playwright');
(async()=>{const f=process.argv[2]||'/mnt/user-data/outputs/eliquid-lab-v3.html';const b=await chromium.launch({executablePath:'/usr/bin/google-chrome'});let bad=0;const ok=(c,m)=>{if(!c){bad++;console.log('FAIL',m)}};
const errs=[];const p=await (await b.newContext({viewport:{width:393,height:873}})).newPage();p.on('pageerror',e=>errs.push(e.message));
await p.goto('file://'+f);await p.waitForTimeout(900);const E=fn=>p.evaluate(fn);
await E(()=>{saved.push({name:'T1',flavors:[],targetMl:60,targetNic:3,targetVg:70,nicType:'freebase'});saved.push({name:'T2',flavors:[],targetMl:60,targetNic:3,targetVg:70,nicType:'freebase'});store('vape_saved',saved)});
await E(()=>switchTab('bkp'));await p.waitForTimeout(300);
ok(await E(()=>!!document.getElementById('bvCard')&&document.getElementById('bvSt').textContent.length>5),'kaart + status');
let r=await E(async()=>{const x=await bvSelf();return x&&x.v});ok(r==='ok','zelftest ok '+r);
ok(await E(()=>/✅/.test(document.getElementById('bvOut').textContent)),'uitkomst ✅');
// bestand met minder recepten
r=await E(()=>{const d={...rpObj(),exportDate:new Date().toISOString()};d.savedRecipes=d.savedRecipes.slice(0,1);return bvCheck(d,true)});
ok(r.v==='warn'&&r.w.some(x=>/minder dan nu/.test(x)),'minder = waarschuwing '+JSON.stringify(r.w));
r=await E(()=>{const d={...rpObj(),exportDate:new Date(Date.now()-9*864e5).toISOString()};return bvCheck(d,true)});
ok(r.v==='warn'&&r.w.some(x=>/dagen oud/.test(x)),'oud = waarschuwing');
r=await E(()=>bvCheck({foo:1},true));ok(r.v==='bad','onbekend = bad');
r=await E(()=>bvCheck([1,2],true));ok(r.v==='bad','array = bad');
// bestand via input
await p.setInputFiles('#bvFile',{name:'x.json',mimeType:'application/json',buffer:Buffer.from('geen json')});await p.waitForTimeout(400);
ok(await E(()=>/❌/.test(document.getElementById('bvOut').textContent)),'ongeldig bestand ❌');
const good=await E(()=>JSON.stringify({...rpObj(),exportDate:new Date().toISOString()}));
await p.setInputFiles('#bvFile',{name:'ok.json',mimeType:'application/json',buffer:Buffer.from(good)});await p.waitForTimeout(400);
ok(await E(()=>/✅/.test(document.getElementById('bvOut').textContent)),'geldig bestand ✅');
ok(await E(()=>saved.length)>=2,'niets gewijzigd');
ok(errs.length===0,'fouten '+errs.join('|'));
console.log('v141:',bad?'FAILS '+bad:'NO ERRORS');await b.close();})();
