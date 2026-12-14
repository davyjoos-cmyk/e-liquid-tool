const {chromium}=require('/opt/npm-tools/node_modules/playwright');
(async()=>{const b=await chromium.launch({executablePath:'/usr/bin/google-chrome'});let bad=0;const ok=(c,m)=>{if(!c){bad++;console.log('FAIL',m)}};
const p=await (await b.newContext({viewport:{width:393,height:873}})).newPage();const errs=[];p.on('pageerror',e=>errs.push(e.message));p.on('dialog',d=>d.accept());
await p.goto('file://'+process.argv[2]);await p.waitForTimeout(1500);
ok(await p.evaluate(()=>!!document.getElementById('tarCard')),'kaart bestaat');
const R=await p.evaluate(()=>{const n=Date.now(),H=36e5;
 inventory.length=0;inventory.push({id:1,name:'Capella - Sweet Strawberry',ml:8,size:10,dens:1.0,wh:[{t:n-3*H,g:22.2,tare:0,ml:0},{t:n-2*H,g:12,tare:0,ml:0}],tp:[{t:n,g:21.5,ml:10}]},{id:2,name:'TPA - Vanilla',ml:5,size:10});
 liquids.length=0;liquids.push({id:7,name:'Mijn liquid',vg:70,bottle:30,ml:20,wh:[{t:n-5*H,g:50,tare:0,ml:25},{t:n-4*H,g:40,tare:0,ml:20},{t:n-3*H,g:30,tare:0,ml:15}],lv:[{t:n-5*H+1000,ml:25},{t:n-4*H+1000,ml:20},{t:n-3*H+1000,ml:15}]});
 const ea=tzEst('a:1',inventory[0]),el=tzEst('l:7',liquids[0]);return{ea:{n:ea.n,tare:ea.tare,sd:ea.sd},el:{n:el.n,tare:el.tare,reg:!!el.reg}}});
console.log(JSON.stringify(R));
// aroma: punten 12 (leeg-ml<=0.3 -> g=12), 22.2 (ml 0 → g=22.2), handmatig 21.5-10*1=11.5
ok(R.ea.n===3,'aroma 3 punten '+R.ea.n);
// liquid: lv-paren verschillen niet van wh-ml → geen punten (zelfde ml) => n=0
ok(R.el.n===0,'liquid: identieke ml geeft geen punt '+R.el.n);
// liquid met onafhankelijke niveaumeting
const E=await p.evaluate(()=>{const n=Date.now(),H=36e5,rho=v69WlDens(liquids[0]);liquids[0].wh=[{t:n-5*H,g:0,tare:0,ml:0}];liquids[0].wh=[];const L=liquids[0];L.tp=[{t:n,g:12+ 20*rho,ml:20},{t:n,g:12+10*rho,ml:10},{t:n,g:12+5*rho,ml:5}];const e=tzEst('l:7',L);return{n:e.n,tare:e.tare,sd:e.sd,reg:!!e.reg}});
ok(E.n===3&&Math.abs(E.tare-12)<.05&&E.sd<.01,'liquid tarra 12 uit 3 punten '+JSON.stringify(E));ok(E.reg,'regressie actief');
// UI + gebruiken + eb
await p.evaluate(()=>{switchTab('inv');tzDraw();TZ.k='a:1';tzDraw()});
const t=await p.evaluate(()=>document.getElementById('tzOut').innerText);ok(/Geschatte tarra/.test(t),'toont schatting');
await p.evaluate(()=>{tzUse()});ok(await p.evaluate(()=>inventory[0].tare>0&&/schatting uit 3/.test(inventory[0].tsrc)),'tarra opgeslagen');
await p.evaluate(()=>{document.getElementById('tpBr').value='Capella';document.getElementById('tpTy').value='aromafles';document.getElementById('tpMat').value='glas';document.getElementById('tpSz').value='10';tzSaveEb()});
const eb=await p.evaluate(()=>{const o=ebLoad(),r=o.l.find(x=>/Capella aromafles/.test(x.t||''));return r?{s:r.s,m:r.m,w:r.w,linked:inventory[0].bt===ebKey(r)}:null});
ok(eb&&eb.s===10&&eb.m==='glas'&&eb.w>0&&eb.linked,'lege-flessen rij aangemaakt en gekoppeld '+JSON.stringify(eb));
ok(await p.evaluate(()=>tareFor(inventory[0]).w>0),'tareFor werkt');
ok(await p.evaluate(()=>{liquids[0].tare=14;return v69WlTare(liquids[0])})===14,'liquid eigen tarra');
await p.evaluate(()=>{tzBulkDraw()});
ok(errs.length===0,'errs '+errs);console.log(bad?'FOUT':'ALLES OK');await b.close()})();
