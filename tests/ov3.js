const {chromium}=require('/opt/npm-tools/node_modules/playwright');
(async()=>{const b=await chromium.launch({executablePath:'/usr/bin/google-chrome',args:['--no-sandbox']});const pg=await (await b.newContext({viewport:{width:360,height:800}})).newPage();
await pg.goto('file://'+process.argv[2]);await pg.waitForTimeout(600);
console.log(await pg.evaluate(()=>{switchTab('liq');grpSet('liq','steep');const e=[...document.querySelectorAll('.pane.on button.x')].find(x=>x.getBoundingClientRect().right>361);return e?e.parentElement.outerHTML.slice(0,700)+' || style:'+getComputedStyle(e.parentElement).display+getComputedStyle(e.parentElement).flexWrap:'none'}));await b.close()})();
