const {chromium}=require('/opt/npm-tools/node_modules/playwright');
(async()=>{const b=await chromium.launch({executablePath:'/usr/bin/google-chrome'});let bad=0;const ok=(c,m)=>{if(!c){bad++;console.log('FAIL',m)}};
const errs=[];const p=await (await b.newContext({viewport:{width:393,height:873}})).newPage();p.on('pageerror',e=>errs.push(e.message));
await p.addInitScript(()=>{if(localStorage.getItem('seed'))return;localStorage.setItem('seed','1');
 localStorage.setItem('vape_radT',JSON.stringify([.5,.4,.3,.2,.1,.6,.7]));
 localStorage.setItem('vape_inv_master',JSON.stringify([{id:1,name:'TPA - Cola',ml:10,size:10,price:4,cat:'drank'},{id:2,name:'Capella - Cherry Cola',ml:10,size:10,price:4},{id:3,name:'FA - Espresso',ml:10,size:10,price:4},{id:4,name:'Inawera - Pepsi',ml:10,size:10,price:4,cmix:{drank:1}},{id:5,name:'Capella - Sweet Strawberry',ml:10,size:10,price:4}]))});
await p.goto('file://'+process.argv[2]);await p.waitForTimeout(1500);const E=fn=>p.evaluate(fn);
ok(await E(()=>CATS.length===8&&CATS[7][0]==='frisdrank'&&CATS[7][2]==='🥤'),'familie toegevoegd');
const c=await E(()=>({cola:catOf('TPA - Cola'),cher:catOf('Capella - Cherry Cola'),esp:catOf('FA - Espresso'),sod:catOf('Some Soda'),lem:catOf('Lemonade'),pep:catOf('Inawera - Pepsi')}));
ok(c.cola&&c.cola.frisdrank===1,'cola = frisdrank '+JSON.stringify(c.cola));
ok(c.cher&&c.cher.frisdrank>0&&c.cher.fruit>0,'cherry cola mix '+JSON.stringify(c.cher));
ok(c.esp&&c.esp.drank===1&&!c.esp.frisdrank,'espresso blijft drank '+JSON.stringify(c.esp));
ok(c.sod&&c.sod.frisdrank===1&&c.lem&&c.lem.frisdrank>0,'soda/lemonade');
const m=await E(()=>({a:inventory[0].cat,b:inventory[3].cmix,flag:localStorage.getItem('vape_catfd')}));
ok(m.a==='frisdrank'&&m.b.frisdrank===1&&!m.b.drank&&m.flag==='1','migratie '+JSON.stringify(m));
// profiel met cola
const pr=await E(()=>catProfile([{name:'TPA - Cola',pct:5},{name:'Capella - Sweet Strawberry',pct:2}]));ok(pr.frisdrank>.5&&Math.abs(Object.values(pr).reduce((a,x)=>a+x,0)-1)<1e-9,'profiel '+JSON.stringify(pr));
// radar: 8 punten en radT aangevuld
const rd=await E(()=>{flavors=[{name:'TPA - Cola',pct:5},{name:'Capella - Sweet Strawberry',pct:2}];renderFlavors();drawRadar();return{t:radT.length,poly:$('radar').innerHTML.match(/<polygon/g)?.length,lab:/Frisdrank/.test($('radar').innerText)||/🥤/.test($('radar').innerHTML)}});
ok(rd.t===8&&rd.poly>0&&rd.lab,'radar '+JSON.stringify(rd));
// illustratie
ok(await E(()=>/svg/.test(catSvg('frisdrank',40))&&catSvg('frisdrank',40).includes('aria-label="Frisdrank"')),'illustratie');
// categorie-keuze bij aroma
await E(()=>nInit());ok(await E(()=>[...$('nCat').options].some(o=>o.value==='frisdrank')),'keuzelijst bevat frisdrank');
// alle kaarten die per familie iets tonen zonder fouten
await E(()=>{['today','calc','saved','inv','liq','insights'].forEach(t=>{try{switchTab(t)}catch{}});try{invMapRender&&invMapRender()}catch{}});
ok(errs.length===0,'fouten '+errs.join('|'));
console.log('v156:',bad?'FAILS '+bad:'NO ERRORS');await b.close()})();
