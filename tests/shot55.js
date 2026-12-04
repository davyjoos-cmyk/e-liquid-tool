const {chromium}=require('/opt/npm-tools/node_modules/playwright');
(async()=>{const b=await chromium.launch({executablePath:'/usr/bin/google-chrome',args:['--no-sandbox']});
const pg=await (await b.newContext({viewport:{width:390,height:844},deviceScaleFactor:2})).newPage();
await pg.goto('file://'+process.argv[2]);await pg.waitForTimeout(400);
await pg.evaluate(()=>{switchTab('inv');detIdx=1;renderInventory()});await pg.waitForTimeout(400);
const el=await pg.$('#inv-1');await el.screenshot({path:'v55_panel.png'});await b.close()})();
