const {chromium}=require('/opt/npm-tools/node_modules/playwright');
(async()=>{const b=await chromium.launch({executablePath:'/usr/bin/google-chrome',args:['--no-sandbox']});
const ctx=await b.newContext({viewport:{width:390,height:844},deviceScaleFactor:2});const pg=await ctx.newPage();const errs=[];pg.on('pageerror',e=>errs.push('PAGE '+e.message));pg.on('console',m=>m.type()==='error'&&!/vibrate/.test(m.text())&&errs.push(m.text()));
const now=Date.now(),D=864e5,fl=[{name:'Capella - Sweet Strawberry',pct:6},{name:'TPA - Bavarian Cream',pct:3}];
const log=[0,1,2,3].map(k=>({t:now-k*20*D,ml:60,cost:6+k,r:{name:'Rec '+k,targetMl:60,flavors:fl,blend:[]},g:0}));
await pg.addInitScript(([l])=>{if(!localStorage.getItem('vape_log')){localStorage.setItem('vape_log',JSON.stringify(l));localStorage.setItem('vape_ntfinit','1');localStorage.setItem('vape_steep_master',JSON.stringify([{id:1,name:'Rec 0',date:'x',start:Date.now()-3*864e5,days:14,rating:0,notes:'',notified:true}]))}},[log]);
await pg.goto('file://'+process.argv[2]+(process.argv[3]||''));await pg.waitForTimeout(500);
const ev=(n,f,a)=>pg.evaluate(f,a).catch(e=>{errs.push(n+': '+e.message.slice(0,170))});
const P=(l,v)=>console.log(l,v);
P('url ?a=inv tab:',await ev('t',()=>document.querySelector('.pane.on')?.id));
// weegschaal
await ev('res',()=>{switchTab('calc');setMode('g');$('targetMl').value=10;flavors=[{name:'Capella - Sweet Strawberry',pct:0.5},{name:'TPA - Bavarian Cream',pct:5}];renderFlavors();resSet(0.1)});await pg.waitForTimeout(300);
P('res',await ev('r',()=>$('resNote').innerText.replace(/\n/g,' | ')));
P('rows g',await ev('r',()=>[...$('res').querySelectorAll('.rv')].map(x=>x.innerText).slice(0,3).join(' ; ')));
await ev('rb',()=>{$('resNote').querySelector('button')?.click()});await pg.waitForTimeout(300);P('after enlarge ml',await ev('m',()=>$('targetMl').value));
await ev('m',()=>{setMode('ml');resSet(0.01)});
// opbouw
await ev('b',()=>{flavors=[{name:'Capella - Sweet Strawberry',pct:6}];renderFlavors();calculate()});await pg.waitForTimeout(300);
P('note',await ev('n',()=>$('noteBox').innerText.replace(/\n/g,' | ').slice(0,200)));
P('miss',await ev('n',()=>$('radMiss').innerText.replace(/\n/g,' | ').slice(0,300)));
P('chart',await ev('n',()=>$('stCh').querySelectorAll('polyline').length+' lijnen'));
await ev('add',()=>{$('radMiss').querySelector('button')?.click()});await pg.waitForTimeout(300);P('after add',await ev('f',()=>JSON.stringify(flavors)));
await pg.evaluate(()=>$('noteBox').scrollIntoView());await pg.waitForTimeout(400);await pg.screenshot({path:'v51_build.png'});
// steep
await ev('st',()=>{switchTab('steep');stGrTog(0)});P('steep chart',await ev('s',()=>$('steep').querySelectorAll('polyline').length+' lijnen, nu: '+/nu/.test($('steep').innerHTML)));
await pg.evaluate(()=>$('steep').scrollIntoView());await pg.waitForTimeout(400);await pg.screenshot({path:'v51_steep.png'});
// kaart
await ev('s',()=>switchTab('suggest'));P('map',await ev('m',()=>$('invMap').innerText.replace(/\n/g,' | ').slice(0,260)));
// telmodus
await ev('c',()=>{switchTab('inv');cntTog()});P('count rows',await ev('c',()=>$('inv').querySelectorAll('.it').length));
const r=await ev('c',()=>{const i=inventory.findIndex(x=>/Custard/.test(x.name));const a=inventory[i].ml;cntAdj(i,-5);const b=inventory[i].ml;cntStep=10;cntAdj(i,10);return[a,b,inventory[i].ml]});P('adj',JSON.stringify(r));
const r2=await ev('c',()=>{const it=inventory[0];invToFl(it);it.fl=[{id:1,size:10,ml:4,price:5},{id:2,size:10,ml:10,price:5}];invSync(it);const a=it.ml;cntAdj(0,-6);const b=it.ml;cntAdj(0,3);return[a,b,it.ml,it.fl.map(x=>x.ml).join('/')]});P('adj fl',JSON.stringify(r2));
await ev('c',()=>cntTog());
// drempel
await ev('t',()=>{const i=inventory.findIndex(x=>/Custard/.test(x.name));inventory[i].min=100;setInvFilter('min')});P('min filter',await ev('m',()=>[...$('inv').querySelectorAll('.it>div>b')].map(x=>x.textContent).join(';')+' | '+$('inv').innerText.match(/Laag \(≤\d+ ml\)/)?.[0]));await ev('m',()=>setInvFilter('all'));
// scan
await ev('sc',()=>scanOpen('find'));await pg.waitForTimeout(300);P('scan msg',await ev('m',()=>$('scanMsg').innerText.slice(0,90)));
await ev('sc',()=>{$('scanManual').value='5400000000017';scanManualGo()});P('unknown',await ev('m',()=>$('scanMsg').innerText+' / '+!!$('scanSel')));
await ev('sc',()=>{$('scanSel').value=String(inventory.findIndex(x=>/Peppermint/.test(x.name)));scanLink('5400000000017')});P('linked + open',await ev('m',()=>inventory.find(x=>/Peppermint/.test(x.name)).barcode+' tab '+document.querySelector('.pane.on').id+' ref '+refI+' ov '+$('scanOv').style.display));
await ev('sc',()=>{scanOpen('find');$('scanManual').value='5400000000017';scanManualGo()});P('find again',await ev('m',()=>'ref '+refI+' ov '+$('scanOv').style.display));
await ev('sc',()=>{const i=inventory.findIndex(x=>/Banana|Custard/.test(x.name));scanOpen('link',i);$('scanManual').value='5400000000017';scanManualGo()});P('moved',await ev('m',()=>inventory.filter(x=>x.barcode).map(x=>x.name).join(',')));
// csv
await ev('csv',()=>{window.__o=[];window.outFile=(n,bl)=>bl.text().then(t=>window.__o.push([n,t]));csvOut('inv');csvOut('log');csvOut('rec');csvOut('steep')});await pg.waitForTimeout(200);
P('csv',JSON.stringify(await ev('o',()=>window.__o.map(x=>x[0]+' '+x[1].length+' '+JSON.stringify(x[1].split('\r\n').slice(0,2))))).slice(0,700));
// besparing
await ev('d',()=>{price.shop=6;store('vape_prices',price);$('cgPack').value=8;$('cgDay').value=0.5;cigSet();switchTab('dash')});await pg.waitForTimeout(300);P('save',await ev('s',()=>$('dSaveCh').innerText.replace(/\n/g,' | ').slice(0,420)));
// banner
await ev('bk',()=>{localStorage.removeItem('vape_lastbackup');bkCheck()});P('banner',await ev('b',()=>$('bkBar').style.display+' '+$('bkBar').innerText.slice(0,40)));
await ev('bk',()=>bkSnooze());P('snoozed',await ev('b',()=>$('bkBar').style.display));
console.log(errs.length?errs.join('\n'):'NO ERRORS');await b.close()})();
