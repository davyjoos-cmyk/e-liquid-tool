const {chromium}=require('/opt/npm-tools/node_modules/playwright');
(async()=>{const b=await chromium.launch({executablePath:'/usr/bin/google-chrome',args:['--no-sandbox']});
const pg=await (await b.newContext()).newPage();const e=[];pg.on('pageerror',x=>e.push(x.message));
await pg.goto('file://'+process.argv[2]);await pg.waitForTimeout(500);
const R=await pg.evaluate(async()=>{inventory.length=0;liquids.length=0;inventory.push({id:9,name:'Gemengd Ding',ml:5,size:5,price:2,desc:'Reeds gemengd, 6 mg'},{id:1,name:'Capella - Strawberry',ml:10,size:10,price:4,desc:'Aardbei aroma'},{id:2,name:'Vampire Vape Heisenberg',ml:50,size:50,price:15,desc:'E-liquid 3 mg, 70/30 shortfill'},{id:3,name:'Ready Liquid X',ml:30,size:30,price:9,desc:'Liquid 70% VG, 6mg nic salt'});
 switchTab('inv');lqScan();const a=$('lqOut').textContent.slice(0,30);lqMove();return{a,inv:inventory.map(i=>i.name),liq:liquids.map(l=>[l.name,l.ml,l.nic,l.vg,l.nt,+l.cpm.toFixed(2)]),msg:$('lqOut').textContent}});
console.log(JSON.stringify(R));console.log(e.join('|')||'NO ERRORS');await b.close()})();
