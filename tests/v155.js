const {chromium}=require('/opt/npm-tools/node_modules/playwright');
(async()=>{const b=await chromium.launch({executablePath:'/usr/bin/google-chrome'});let bad=0;const ok=(c,m)=>{if(!c){bad++;console.log('FAIL',m)}};
const errs=[];const p=await (await b.newContext({viewport:{width:393,height:873}})).newPage();p.on('pageerror',e=>errs.push(e.message));
await p.addInitScript(()=>{if(localStorage.getItem('seed'))return;localStorage.setItem('seed','1');
 localStorage.setItem('vape_prices',JSON.stringify({nic:3,vg:15,pg:15,shop:5,day:3}));
 localStorage.setItem('vape_bases',JSON.stringify([{id:1,kind:'vg',name:'VG',ml:500},{id:21,kind:'nic',name:'Nic 18mg 50VG/50PG',ml:20,vg:50,mg:18,nt:'freebase',size:10},{id:22,kind:'nic',name:'Nic salt 20mg 50VG/50PG',ml:30,vg:50,mg:20,nt:'salts',size:10,pm:.5}]));localStorage.setItem('vape_nicmerged','1')});
await p.goto('file://'+process.argv[2]);await p.waitForTimeout(1200);const E=fn=>p.evaluate(fn);
// levering met prijs: oude 20 ml tegen globale .3, nieuwe 50 ml tegen .4
await E(()=>{const i=bases.findIndex(x=>x.id===21);$('bq'+i).value=5;$('bz'+i).value=10;$('bp'+i).value=4;bDeliver(i)});
let r=await E(()=>bases.find(x=>x.id===21));ok(r.ml===70&&Math.abs(r.pm-(20*.3+50*.4)/70)<1e-4,'gewogen gemiddelde '+JSON.stringify(r));
ok(await E(()=>/gemiddeld €3\.7\d per flesje/.test($('bases').innerText)),'weergave '+await E(()=>$('bases').innerText.slice(0,200)));
// levering zonder prijs laat pm staan
const pm0=r.pm;await E(()=>{const i=bases.findIndex(x=>x.id===21);$('bq'+i).value=1;bDeliver(i)});r=await E(()=>bases.find(x=>x.id===21));ok(r.pm===pm0&&r.ml===80,'zonder prijs ongewijzigd');
// kosten: 1 shot uit voorraad
await E(()=>{$('targetMl').value=100;$('targetNic').value=3;$('targetVg').value=70;flavors=[];blend=[];$('mixSel').value='';setNicType('freebase');$('nicBaseMg').value=18;$('nicBaseVg').value=50;$('nicBaseMg').dispatchEvent(new Event('input',{bubbles:true}))});
r=await E(()=>{const c=calc();return{sel:$('nicSel').value,cost:nbxNicCost(c),exp:c.nicMl*bases.find(x=>x.id===21).pm}});ok(r.sel==='21'&&Math.abs(r.cost-r.exp)<1e-9,'kosten 1 shot '+JSON.stringify(r));
// handmatig -> globale prijs
await E(()=>{$('nicSel').value=''});r=await E(()=>{const c=calc();return{cost:nbxNicCost(c),exp:c.nicMl*.3}});ok(Math.abs(r.cost-r.exp)<1e-9,'handmatig globale prijs '+JSON.stringify(r));
// mix van 2 shots, verschillende prijzen
await E(()=>{$('nb2On').checked=true;nb2Toggle();$('nb2m1').value=18;$('nb2v1').value=50;$('nb2t').value='salts';$('nb2m2').value=20;$('nb2v2').value=50;$('nb2s').value=40;nb2In()});
r=await E(()=>{const c=calc(),pm=id=>bases.find(x=>x.id===id).pm;return{sel:[$('nicSel').value,$('nicSel2').value],cost:nbxNicCost(c),exp:c.nm[0].ml*pm(21)+c.nm[1].ml*pm(22)}});ok(r.sel.join()==='21,22'&&Math.abs(r.cost-r.exp)<1e-9,'kosten 2 shots '+JSON.stringify(r));
await E(()=>{$('nb2On').checked=false;nb2Toggle()});
// toevoegformulier: nieuwe base met prijs, daarna bijvullen met andere prijs
await E(()=>{$('bKind').value='nic';bKindUI();$('bMl').value=10;$('bQty').value=2;$('bPrice').value=5;$('bVg').value=70;$('bMg').value=12;bSetNt('freebase');addBase()});
r=await E(()=>bases.find(x=>x.mg===12));ok(r&&Math.abs(r.pm-.5)<1e-9&&r.ml===20,'nieuwe base met prijs '+JSON.stringify(r));
await E(()=>{$('bMl').value=10;$('bQty').value=2;$('bPrice').value=3;$('bVg').value=70;$('bMg').value=12;addBase()});
r=await E(()=>bases.find(x=>x.mg===12));ok(Math.abs(r.pm-.4)<1e-9&&r.ml===40,'bijvullen weegt prijs '+JSON.stringify(r));
ok(await E(()=>getComputedStyle($('bPrice')).display!=='none'),'prijsveld zichtbaar bij nicotine');
// samenvoegen behoudt prijs
r=await E(()=>{bases.push({id:90,kind:'nic',name:'a',ml:10,vg:30,mg:6,nt:'freebase',pm:.4},{id:91,kind:'nic',name:'b',ml:10,vg:30,mg:6,nt:'freebase'});const n=bMergeNic();return{n,b:bases.find(x=>x.mg===6)}});ok(r.n===1&&Math.abs(r.b.pm-.35)<1e-9&&r.b.ml===20,'samenvoegen '+JSON.stringify(r));
ok(await E(()=>/pm/.test(JSON.stringify(lsAll()))&&/"pm"/.test(localStorage.getItem('vape_bases'))),'prijs in back-up');
ok(errs.length===0,'fouten '+errs.join('|'));
console.log('v155:',bad?'FAILS '+bad:'NO ERRORS');await b.close()})();
