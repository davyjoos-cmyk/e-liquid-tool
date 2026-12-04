const {chromium}=require('/opt/npm-tools/node_modules/playwright');
(async()=>{const b=await chromium.launch({executablePath:'/usr/bin/google-chrome',args:['--no-sandbox']});
const pg=await (await b.newContext({viewport:{width:390,height:844},deviceScaleFactor:2,hasTouch:true})).newPage();const errs=[];pg.on('pageerror',e=>errs.push('PAGE '+e.message));pg.on('console',m=>m.type()==='error'&&errs.push(m.text()));
await pg.goto('file://'+process.argv[2]);await pg.waitForTimeout(400);
const ev=(n,f,a)=>pg.evaluate(f,a).catch(e=>{errs.push(n+': '+e.message.slice(0,160))});
// meerdere flesjes
await ev('inv',()=>{switchTab('inv');$('invName').value='Capella - Sweet Strawberry';$('invMl').value=30;$('invSize').value=30;$('invPrice').value=6;addInv();$('invName').value='capella - sweet strawberry';$('invMl').value=10;$('invSize').value=10;$('invPrice').value=3;addInv();$('invName').value='Capella - Sweet Strawberry';$('invMl').value=10;$('invSize').value=10;$('invPrice').value=3;addInv()});
console.log('fl',await ev('f',()=>{const it=findInv('Capella - Sweet Strawberry');return JSON.stringify(it.fl.map(b=>[b.size,b.ml]))+' tot '+it.ml+' €/ml '+(it.price/it.size).toFixed(3)}));
await ev('t',()=>{const it=findInv('Capella - Sweet Strawberry');invTake(it,4)});
console.log('take4',await ev('f',()=>JSON.stringify(findInv('Capella - Sweet Strawberry').fl.map(b=>[b.size,b.ml]))));
await ev('t2',()=>{invTake(findInv('Capella - Sweet Strawberry'),8)});
console.log('take8',await ev('f',()=>JSON.stringify(findInv('Capella - Sweet Strawberry').fl.map(b=>[b.size,b.ml]))+' tot '+findInv('Capella - Sweet Strawberry').ml));
await ev('ed',()=>{const i=inventory.indexOf(findInv('Capella - Sweet Strawberry'));editIdx=i;renderInventory();});
await pg.evaluate(()=>{$('inv').children[inventory.indexOf(findInv('Capella - Sweet Strawberry'))].scrollIntoView()});await pg.screenshot({path:'v44_inv.png'});
// eenheden + foutherstel + voorraad
await ev('calc',()=>{switchTab('calc');$('targetMl').value=60;calculate()});
const before=await ev('b',()=>findInv('Capella - Sweet Strawberry').ml);
await ev('lab',()=>{labStart();labGo(1);labUnit('d')});await pg.waitForTimeout(300);
console.log('drops',await ev('d',()=>$('labBody').innerText.replace(/\n/g,' | ').slice(0,150)));
await ev('cy',()=>labCycle());console.log('cycle',await ev('c',()=>LB.su[LB.i]));
await pg.screenshot({path:'v44_lab.png'});
await ev('fx',()=>{LB.su={};LB.unit='ml';labFixToggle();LB.fix.v='4.5';labFixApply('B')});
await ev('end',()=>{labGo(99);labDeduct()});
console.log('inv before/after',before,await ev('a',()=>findInv('Capella - Sweet Strawberry').ml),'expected -4.5 -> ',before-4.5,'; log',await ev('l',()=>log[0].ml+' ml'), 'target',await ev('t',()=>$('targetMl').value));
await ev('cl',()=>labClose());
// zoeken
await ev('sr',()=>{srOpen();$('srQ').value='straw';srRun('straw')});await pg.waitForTimeout(200);
console.log('search',await ev('s',()=>$('srRes').innerText.replace(/\n/g,' | ').slice(0,260)));
await pg.screenshot({path:'v44_search.png'});
await ev('go',()=>{$('srRes').querySelector('.it').click()});console.log('closed',await ev('c',()=>!$('srOv').classList.contains('on')));
console.log(errs.length?errs.join('\n'):'NO ERRORS');await b.close()})();
