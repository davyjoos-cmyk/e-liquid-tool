const {chromium}=require('/opt/npm-tools/node_modules/playwright');
(async()=>{const b=await chromium.launch({executablePath:'/usr/bin/google-chrome'});let bad=0;const ok=(c,m)=>{if(!c){bad++;console.log('FAIL',m)}};
const errs=[];const p=await (await b.newContext({viewport:{width:393,height:873}})).newPage();p.on('pageerror',e=>errs.push(e.message));
await p.goto('file://'+process.argv[2]);await p.waitForTimeout(1800);const E=f=>p.evaluate(f);
// standaard-basis
await E(()=>{saved.length=0;switchTab('calc');flavors.length=0;flavors.push({name:'Capella - Strawberry Ripe',pct:5});renderFlavors();$('recipeName').value='Basis test';$('nicBaseMg').value='18';$('nicBaseVg').value='50';calculate();saveRecipeV()});
ok(await E(()=>saved.length===1&&saved[0].base&&saved[0].base.mg===18&&saved[0].base.vg===50),'basis onthouden bij opslaan: '+await E(()=>JSON.stringify(saved[0]&&saved[0].base)));
await E(()=>{$('nicBaseMg').value='20';$('nicBaseVg').value='100';calculate();bsrRender()});
ok(await E(()=>/Onthouden voor dit recept: 18 mg · 50% VG/.test($('bsrBox').textContent)&&!$('bsrBox').querySelectorAll('button')[1].disabled),'verschil getoond, herstel actief: '+await E(()=>$('bsrBox').textContent));
await E(()=>bsrBack());ok(await E(()=>$('nicBaseMg').value==='18'&&$('nicBaseVg').value==='50'),'herstel zet basis terug');
await E(()=>{$('nicBaseMg').value='20';$('nicBaseVg').value='100';applyR(saved[0])});
ok(await E(()=>$('nicBaseMg').value==='18'&&$('nicBaseVg').value==='50'),'recept laden herstelt basis');
await E(()=>{$('nicBaseMg').value='12';bsrKeep()});ok(await E(()=>saved[0].base.mg===12),'onthoud nu overschrijft');
await E(()=>{$('recipeName').value='Niet opgeslagen';bsrRender()});ok(await E(()=>/Sla het recept op/.test($('bsrBox').textContent)),'melding voor onopgeslagen recept');
// sjablonen
await E(()=>{TPL.length=0;$('targetMl').value='100';$('targetNic').value='6';$('targetVg').value='50';$('nicBaseMg').value='20';$('nicBaseVg').value='100';$('tplName').value='Groot';tplSave()});
ok(await E(()=>TPL.length===1&&TPL[0].ml===100&&TPL[0].nic===6&&TPL[0].vg===50),'sjabloon opgeslagen');
ok(await E(()=>JSON.parse(localStorage.getItem('vape_tpl')).length===1),'sjabloon in localStorage');
await E(()=>{$('targetMl').value='30';flavors.length=0;flavors.push({name:'X',pct:1});tplApply(0,true)});
ok(await E(()=>$('targetMl').value==='100'&&$('targetNic').value==='6'&&$('recipeName').value==='Nieuw recept'&&flavors.length===0),'nieuw recept met sjabloon');
await E(()=>{$('targetMl').value='30';tplApply(0,false)});ok(await E(()=>$('targetMl').value==='100'),'toepassen zonder recept te wissen');
await E(()=>{$('tplName').value='Groot';$('targetMl').value='120';tplSave()});ok(await E(()=>TPL.length===1&&TPL[0].ml===120),'zelfde naam overschrijft');
await E(()=>tplDel(0));ok(await E(()=>TPL.length===0),'sjabloon verwijderd');
// receptketen
await E(()=>{saved.length=0;['A','B','C'].forEach(n=>saved.push({name:n,targetMl:60,flavors:[{name:'Capella - Strawberry Ripe',pct:5}],blend:[]}));switchTab('saved');RK.i=0;rkRender();$('rkAdd').value='1';rkAdd();RK.i=1;rkRender();$('rkAdd').value='2';rkAdd();RK.i=0;rkRender()});
let t=await E(()=>$('rkBox').textContent);ok(/Reeks: A → B → C/.test(t),'reeks A → B → C: '+t);
ok(await E(()=>rkPrev(saved[1]).map(x=>x.name).join()==='A'),'daarvoor van B is A');
await E(()=>{RK.i=1;rkRender()});ok(await E(()=>/Daarvoor[^]*A/.test($('rkBox').textContent)),'daarvoor zichtbaar');
await E(()=>{RK.i=0;rkAdd();rkDel(0);rkRender()});ok(await E(()=>!saved[0].next&&/Nog niets gekoppeld/.test($('rkBox').textContent)),'ontkoppelen');
await E(()=>{saved[0].next=['Bestaat niet'];rkRender()});ok(await E(()=>/bestaat niet meer/.test($('rkBox').textContent)),'verwijderd recept in keten gemarkeerd');
// eerste indruk
await E(()=>{steep.length=0;steep.push({id:1,name:'S1',date:today(),start:Date.now(),days:7,rating:0,notes:''});switchTab('liq');renderSteep()});
ok(await E(()=>!!document.querySelector('#steep input[placeholder^="Eerste indruk"]')),'invoerveld eerste indruk');
await E(()=>{const i=document.querySelector('#steep input[placeholder^="Eerste indruk"]');i.value='Fris, weinig zoet';i.dispatchEvent(new Event('change'))});
ok(await E(()=>steep[0].first==='Fris, weinig zoet'&&JSON.parse(localStorage.getItem('vape_steep_master'))[0].first==='Fris, weinig zoet'),'eerste indruk bewaard apart van notities');
await E(()=>renderSteep());ok(await E(()=>document.querySelector('#steep input[placeholder^="Eerste indruk"]').value==='Fris, weinig zoet'),'blijft staan na hertekenen');
// cadeaus
await E(()=>{liquids.length=0;liquids.push({id:11,name:'Bombo',ml:30,vg:70,nic:3,flavors:[],date:today()});GF.length=0;switchTab('liq');gfFill();$('gfLiq').value='0';$('gfTo').value='Piet';$('gfMl').value='10';gfAdd()});
ok(await E(()=>liquids[0].ml===20&&GF.length===1&&GF[0].ded===1&&GF[0].to==='Piet'),'cadeau trekt 10 ml af: '+await E(()=>liquids[0].ml));
ok(await E(()=>/Piet 10 ml/.test($('gfList').textContent)&&/van voorraad af/.test($('gfList').textContent)),'lijst toont cadeau');
await E(()=>{$('gfLiq').value='0';$('gfDed').checked=false;$('gfTo').value='Els';$('gfMl').value='5';gfAdd()});
ok(await E(()=>liquids[0].ml===20&&GF.length===2),'zonder vinkje blijft voorraad staan');
await E(()=>{$('gfLiq').value='';$('gfName').value='Oude liquid';$('gfTo').value='Jan';$('gfMl').value='15';gfAdd()});
ok(await E(()=>GF[0].name==='Oude liquid'&&!GF[0].ded),'losse liquid noteren');
await E(()=>{$('gfTo').value='';gfAdd()});ok(await E(()=>GF.length===3),'zonder naam of ontvanger geen cadeau');
await E(()=>gfDel(0));ok(await E(()=>GF.length===2&&liquids[0].ml===20),'cadeau verwijderen telt niet terug');
// seizoen
const sd=await E(()=>{const U=(y,m,d)=>Date.UTC(y,m-1,d,12);log.length=0;const L=(t,n)=>log.push({t,ml:60,cost:1,r:{name:n,flavors:[]}});L(U(2025,12,5),'Winterlief');L(U(2025,12,6),'Winterlief');L(U(2026,12,1),'Winterlief');L(U(2026,7,1),'Zomerlief');L(U(2025,11,20),'Herfstig');return szData(U(2026,12,8))});
ok(sd.cur==='winter'&&sd.T[0].n==='Winterlief'&&sd.T[0].c===3,'winterfavoriet: '+JSON.stringify(sd.T));
ok(sd.T.every(x=>x.n!=='Zomerlief'),'zomerrecept niet in winter');
ok(sd.N2.length===1&&sd.N2[0][0]==='Herfstig','rond deze tijd vorig jaar: '+JSON.stringify(sd.N2));
await E(()=>{log.length=0;szRender()});ok(await E(()=>/Zodra je batches/.test($('szBox').textContent)),'lege logboek-melding');
await E(()=>{log.push({t:Date.now()-864e5,ml:50,cost:1,r:{name:'Vandaag',flavors:[]}});szRender()});ok(await E(()=>/Vandaag · 1×/.test($('szBox').textContent)),'seizoenslijst met recent recept');
ok(await E(()=>['bsrCard','tplCard','rkCard','gfCard','szCard'].every(id=>!!$(id))),'alle kaarten bestaan');
ok(await E(()=>!!document.querySelector('#gfCard .ixi')&&!!document.querySelector('#szCard .ixi')),'ⓘ bij nieuwe kaarten');
ok(errs.length===0,'geen JS-fouten '+errs.join('|'));
console.log(bad?'FAILS '+bad:'OK');await b.close();process.exit(bad?1:0)})();
