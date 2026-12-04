const {chromium}=require('/opt/npm-tools/node_modules/playwright');
(async()=>{const b=await chromium.launch({executablePath:'/usr/bin/google-chrome',args:['--no-sandbox']});const pg=await b.newPage();pg.on('pageerror',x=>console.log('PAGEERR',x.stack.slice(0,500)));await pg.goto('file://'+process.argv[2]);await pg.waitForTimeout(1000);await b.close()})();
