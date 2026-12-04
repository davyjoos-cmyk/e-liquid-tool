const {chromium}=require('/opt/npm-tools/node_modules/playwright');
(async()=>{const b=await chromium.launch({executablePath:'/usr/bin/google-chrome',args:['--no-sandbox']});const pg=await b.newPage({viewport:{width:360,height:800}});await pg.goto('file://'+process.argv[2]);await pg.waitForTimeout(1500);
await pg.evaluate(()=>{switchTab('calc');coToggle(1)});await pg.waitForTimeout(500);await pg.addStyleTag({content:'#bkBar,#undoBar{display:none!important}'});await pg.screenshot({path:'/tmp/co.png'});await b.close()})();
