const {chromium}=require('/opt/npm-tools/node_modules/playwright');
(async()=>{const b=await chromium.launch({executablePath:'/usr/bin/google-chrome',args:['--no-sandbox']});const pg=await (await b.newContext({viewport:{width:390,height:844},deviceScaleFactor:2})).newPage();
await pg.goto('file://'+process.argv[2]);await pg.waitForTimeout(500);
await pg.evaluate(()=>{const now=Date.now(),D=864e5;liquids.push({id:1,name:'Aardbei Room',ml:40,nic:3,vg:70,flavors:[{name:'Strawberry (Ripe)',pct:7},{name:'Sweet Cream',pct:3}]},{id:2,name:'Mint Ice',ml:20,nic:3,vg:70,flavors:[{name:'Menthol',pct:2},{name:'Blueberry (Wild)',pct:5}]},{id:3,name:'Cola',ml:30,nic:6,vg:50,flavors:[{name:'Cola',pct:5}]});
for(let i=0;i<8;i++)log.push({t:now-(i*7+1)*D,ml:60,cost:6+i%3,r:{flavors:[{name:'Strawberry (Ripe)',pct:10}]}});inventory.push({name:'Strawberry (Ripe)',ml:6});disp.push({id:21,brand:'Elf',name:'Mint',qty:1,price:6,ml:2});for(let i=0;i<4;i++)dispu.push({id:900+i,type:21,n:'Elf Mint',t0:now-(i*10+3)*D,t1:now-(i*10)*D,p:6,ml:2});price.day=3;switchTab('dash');});
await pg.evaluate(()=>$('wvCard').scrollIntoView());await pg.waitForTimeout(300);await pg.screenshot({path:'/tmp/s1.png'});
await pg.evaluate(()=>$('tmCard').scrollIntoView());await pg.waitForTimeout(300);await pg.screenshot({path:'/tmp/s2.png'});
await pg.evaluate(()=>{switchTab('saved')});await pg.waitForTimeout(300);await pg.screenshot({path:'/tmp/s3.png'});await b.close()})();
