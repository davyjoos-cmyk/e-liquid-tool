const {chromium}=require('/opt/npm-tools/node_modules/playwright');
(async()=>{const b=await chromium.launch({executablePath:'/usr/bin/google-chrome',args:['--no-sandbox']});
const pg=await (await b.newContext({viewport:{width:420,height:900}})).newPage();const e=[];pg.on('pageerror',x=>e.push(x.message));
await pg.goto('file://'+process.argv[2]);await pg.waitForTimeout(500);
const R=await pg.evaluate(async()=>{liquids.length=0;liquids.push({id:1,name:'Grote Mix',ml:100,nic:3,vg:70,nt:'freebase',flavors:[{name:'A',pct:5}],date:'01/01/2026',cpm:.1,room:'Zolder',case:'K1',note:'oud',lv:[{t:Date.now()-5*864e5,ml:100}]});
 switchTab('liq');const o={};
 $('spL').value='1';SP.length=0;SP.push({n:5,ml:10});spRender();o.prev1=$('spPrev').textContent;
 spAdd();SP[1]={n:2,ml:15};spRender();o.prev2=$('spPrev').textContent;
 SP[1]={n:20,ml:15};spRender();o.over=$('spPrev').textContent.includes('⛔');const before=liquids.length;spGo();o.blocked=liquids.length===before;
 SP[1]={n:2,ml:15};spRender();spGo();
 o.names=liquids.map(l=>l.name+':'+l.ml);o.src=liq(1).ml;o.child={nic:liquids[1].nic,vg:liquids[1].vg,fl:liquids[1].flavors.length,room:liquids[1].room,lv:liquids[1].lv,parent:liquids[1].parentId,note:liquids[1].note};
 o.rst=liq(1).lv.slice(-1)[0].rst;o.rate=lvStats(liq(1)).used;
 // alles verdelen, grote fles weg
 liquids.length=0;liquids.push({id:7,name:'Klein Batchje',ml:30,nic:0,vg:50,nt:'freebase',flavors:[]});SP.length=0;SP.push({n:3,ml:10});spRender();$('spDrop').checked=true;spGo();o.after=liquids.map(l=>l.name+':'+l.ml);
 return o});
console.log(JSON.stringify(R));console.log(e.join('|')||'NO ERRORS');await b.close()})();
