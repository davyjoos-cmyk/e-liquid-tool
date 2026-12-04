const {chromium}=require('/opt/npm-tools/node_modules/playwright');
(async()=>{const b=await chromium.launch({executablePath:'/usr/bin/google-chrome',args:['--no-sandbox']});const pg=await b.newPage();await pg.goto('file://'+process.argv[2]);await pg.waitForTimeout(800);
console.log(await pg.evaluate(()=>{inventory.length=0;inventory.push({id:3,name:'Cap - Dup',ml:5,size:10},{id:4,name:'cap dup',ml:5,size:10});const a=zcChecks().map(c=>c.k+c.rows.length);inventory.splice(1,1);return[a,zcChecks().map(c=>c.k),inventory.length,akey('Cap - Dup'),akey('cap dup')]}));await b.close()})();
