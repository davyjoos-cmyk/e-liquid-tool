const {chromium}=require('/opt/npm-tools/node_modules/playwright');
(async()=>{const b=await chromium.launch({executablePath:'/usr/bin/google-chrome',args:['--no-sandbox']});
const pg=await (await b.newContext({viewport:{width:400,height:820}})).newPage();const e=[];pg.on('pageerror',x=>e.push(x.message));
await pg.goto('file://'+process.argv[2]);await pg.waitForTimeout(700);await pg.screenshot({path:'/tmp/g_dark.png'});
await pg.evaluate(()=>document.documentElement.setAttribute('data-theme','light'));await pg.waitForTimeout(400);await pg.screenshot({path:'/tmp/g_light.png'});console.log(e.join('|')||'NO ERRORS');await b.close()})();
