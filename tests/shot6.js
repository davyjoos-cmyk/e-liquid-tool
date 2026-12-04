const {chromium}=require('/opt/npm-tools/node_modules/playwright');
(async()=>{const b=await chromium.launch({executablePath:'/usr/bin/google-chrome',args:['--no-sandbox']});
const pg=await (await b.newContext({viewport:{width:390,height:844}})).newPage();const e=[];pg.on('pageerror',x=>e.push(x.message));pg.on('console',m=>{if(m.type()==='error')e.push('c:'+m.text())});
await pg.goto('file://'+process.argv[2]);await pg.addStyleTag({content:'#bkBar,#undoBar{display:none!important}'});await pg.waitForTimeout(900);
for(const [n,id] of [['calc','calc'],['inv','inv'],['gear','gear'],['stats','dash'],['bkp','bkp']]){await pg.evaluate(i=>switchTab(i),id);await pg.waitForTimeout(500);await pg.screenshot({path:`/tmp/s_${n}.png`})}
console.log(e.length?e:'NO ERRORS');await b.close()})();
