const {chromium}=require('/opt/npm-tools/node_modules/playwright');
(async()=>{const b=await chromium.launch({executablePath:'/usr/bin/google-chrome',args:['--no-sandbox']});
const pg=await (await b.newContext({viewport:{width:400,height:860}})).newPage();const e=[];pg.on('pageerror',x=>e.push(x.message));
await pg.goto('file://'+process.argv[2]);await pg.waitForTimeout(500);
await pg.evaluate(()=>{inventory.push({id:31,name:'TPA - Test',ml:3,size:10,price:3,room:'Zolder',case:'Koffer 1'},{id:32,name:'Capella - Test',ml:20,size:10,price:3,room:'Keuken',case:'Koffer 2'});switchTab('inv');selToggle();selTog(0,true);renderInventory()});
await pg.waitForTimeout(300);await pg.evaluate(()=>$('selBar').scrollIntoView());await pg.screenshot({path:'/tmp/s1.png'});
await pg.evaluate(()=>{$('locCard').scrollIntoView()});await pg.waitForTimeout(200);await pg.screenshot({path:'/tmp/s2.png'});
await pg.evaluate(()=>{switchTab('calc');ckOpen();ckTog(0,true)});await pg.waitForTimeout(300);await pg.screenshot({path:'/tmp/s3.png'});
console.log(e.join('|')||'NO ERRORS');await b.close()})();
