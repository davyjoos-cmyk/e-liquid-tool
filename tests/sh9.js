const {chromium}=require('/opt/npm-tools/node_modules/playwright');
(async()=>{const b=await chromium.launch({executablePath:'/usr/bin/google-chrome',args:['--no-sandbox']});const pg=await b.newPage({viewport:{width:360,height:800}});await pg.goto('file://'+process.argv[2]);await pg.waitForTimeout(1500);
await pg.evaluate(()=>{const x=document.querySelector('.qiB');x.scrollIntoView({block:'center'})});await pg.waitForTimeout(300);await pg.screenshot({path:'/tmp/qi.png'});await b.close()})();
