const {chromium}=require('/opt/npm-tools/node_modules/playwright');
(async()=>{const b=await chromium.launch({executablePath:'/usr/bin/google-chrome',args:['--no-sandbox']});const pg=await b.newPage();await pg.goto('file://'+process.argv[2]);await pg.waitForTimeout(800);
console.log(await pg.evaluate(()=>({wg:!!$('wgCard'),n:document.querySelectorAll('.dnc').length,dnInit:typeof dnInit,html:($('wgCard')||{}).outerHTML})));await b.close()})();
