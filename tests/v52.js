const {chromium}=require('/opt/npm-tools/node_modules/playwright');
(async()=>{const b=await chromium.launch({executablePath:'/usr/bin/google-chrome',args:['--no-sandbox']});
const ctx=await b.newContext({viewport:{width:390,height:844},deviceScaleFactor:2});const pg=await ctx.newPage();const errs=[];pg.on('pageerror',e=>errs.push('PAGE '+e.message));pg.on('console',m=>m.type()==='error'&&!/vibrate/.test(m.text())&&errs.push(m.text()));
await pg.addInitScript(()=>{if(!localStorage.getItem('vape_ntfinit')){localStorage.setItem('vape_ntfinit','1');localStorage.setItem('vape_steep_master',JSON.stringify([{id:1,name:'Klaar batch',date:'x',start:Date.now()-20*864e5,days:7,rating:0,notes:'',notified:true},{id:2,name:'Bijna batch',date:'x',start:Date.now()-6.5*864e5,days:7,rating:0,notes:'',notified:true}]))}});
await pg.goto('file://'+process.argv[2]+(process.argv[3]||''));await pg.waitForTimeout(500);
const ev=(n,f,a)=>pg.evaluate(f,a).catch(e=>{errs.push(n+': '+e.message.slice(0,170))});
const P=(l,v)=>console.log(l,v);
// nic
await ev('n',()=>{switchTab('calc');$('targetNic').value=3;$('targetVg').value=70;calculate()});await pg.waitForTimeout(300);
P('nic fb',await ev('n',()=>$('nicConv').innerText.replace(/\n/g,' | ').slice(0,200)));
await ev('n',()=>ncApply(10,50));P('nic after',await ev('n',()=>nicType+' '+$('targetNic').value+' '+$('targetVg').value));await pg.waitForTimeout(300);
P('nic back',await ev('n',()=>$('nicConv').innerText.replace(/\n/g,' | ').slice(0,140)));
await ev('n',()=>{ncSet(4)});P('salt x4 ->',await ev('n',()=>$('nicConv').innerText.match(/Wordt[^]*?mg/)?.[0].replace(/\n/g,' ')));
await ev('n',()=>{ncApply(3,70)});
// tegenhanger
await ev('t',()=>{flavors=[{name:'Capella - Sweet Strawberry',pct:6},{name:'TPA - Bavarian Cream',pct:3}];renderFlavors();calculate()});
await ev('t',()=>twinGo('fris'));P('twin fris',await ev('t',()=>$('twin').innerText.replace(/\n/g,' | ').slice(0,260)));
await ev('t',()=>twinLoad());P('twin loaded',await ev('t',()=>$('recipeName').value+' '+JSON.stringify(flavors)));
await ev('t',()=>twinGo('tabak'));P('twin tabak',await ev('t',()=>$('twin').innerText.replace(/\n/g,' | ').slice(0,120)));
// apparaat
await ev('d',()=>{$('dvName').value='Pod X';$('dvW').value=12;$('dvO').value=0.8;devAdd()});P('devs',await ev('d',()=>JSON.stringify(devs)));
await ev('d',()=>{devPick(String(devs[0].id));devW(14)});P('recDev',await ev('d',()=>JSON.stringify(recDev)));
await ev('d',()=>{$('recipeName').value='Dev Test';saveRecipe()});P('saved recipe dev',await ev('d',()=>{const r=saved[saved.length-1];return r.dev+' '+r.watt}));
await ev('d',()=>{recDev={id:'',w:0};switchTab('saved');renderSaved()});P('row sub',await ev('d',()=>$('saved').innerText.match(/⚙️[^\n]*/)?.[0]));
await ev('d',()=>loadSaved(saved.length-1));P('after load',await ev('d',()=>JSON.stringify(recDev)));
// proefkaart
await ev('s',()=>{switchTab('steep');tsTog(0)});await ev('s',()=>{tsSet(0,'zoet',4);tsSet(0,'body',2)});P('tc',await ev('s',()=>JSON.stringify(steep[0].tc)));
await ev('s',()=>tsTog(0));P('sum',await ev('s',()=>$('steep').innerText.match(/Zoetheid[^\n]*/)?.[0]));
await pg.evaluate(()=>$('steep').scrollIntoView());await pg.waitForTimeout(300);
// bestelling
await ev('o',()=>{switchTab('inv');$('ordIn').value='TPA - Bavarian Cream; 15; 3,50; 2\nNieuw Aroma X, 10, 4, 1\nkapotte regel';$('ordShip').value='3';ordPrev()});P('ord prev',await ev('o',()=>$('ordPrev').innerText.replace(/\n/g,' | ')));
const b0=await ev('o',()=>JSON.stringify([findInv('TPA - Bavarian Cream').ml,inventory.length]));await ev('o',()=>ordAdd());
P('ord add',b0+' ->'+await ev('o',()=>JSON.stringify([findInv('TPA - Bavarian Cream').ml,findInv('TPA - Bavarian Cream').fl.length,inventory.length,findInv('Nieuw Aroma X').ml,findInv('Nieuw Aroma X').price])));
// waarde
P('value',await ev('v',()=>$('invVal').innerText));
// undo
const n0=await ev('u',()=>inventory.length);await ev('u',()=>rmInv(inventory.length-1));P('undo del',n0+' -> '+await ev('u',()=>inventory.length+' bar:'+$('undoBar').style.display));await ev('u',()=>undoDo());P('undo back',await ev('u',()=>inventory.length+' '+inventory[inventory.length-1].name));
await ev('u',()=>undoDo());P('undo order',await ev('u',()=>inventory.length+' '+findInv('Nieuw Aroma X')));
await ev('u',()=>{const l=log.length;window.__l=l;switchTab('calc');flavors=[{name:'Capella - Sweet Strawberry',pct:5}];renderFlavors();calculate();deductInventory()});P('deduct',await ev('u',()=>log.length-window.__l+' log, steep '+steep.length));
await ev('u',()=>undoDo());P('undo deduct',await ev('u',()=>log.length-window.__l+' log, steep '+steep.length));
// vandaag
await ev('t',()=>switchTab('dash'));await pg.waitForTimeout(300);P('today',await ev('t',()=>$('today').innerText.replace(/\n/g,' | ').slice(0,420)));
await pg.screenshot({path:'v52_today.png'});
await ev('s',()=>{switchTab('calc')});await pg.evaluate(()=>$('twin').scrollIntoView({block:'start'}));await pg.waitForTimeout(400);await pg.screenshot({path:'v52_calc.png'});
console.log(errs.length?errs.join('\n'):'NO ERRORS');await b.close()})();
