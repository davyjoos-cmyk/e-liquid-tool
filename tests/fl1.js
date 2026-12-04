const {chromium}=require('/opt/npm-tools/node_modules/playwright');
(async()=>{const b=await chromium.launch({executablePath:'/usr/bin/google-chrome',args:['--no-sandbox']});const pg=await (await b.newContext({viewport:{width:390,height:844}})).newPage();const e=[];pg.on('pageerror',x=>e.push(x.message));
await pg.goto('file://'+process.argv[2]);await pg.waitForTimeout(600);
await pg.evaluate(()=>{switchTab('liq');liqSec('fles');$('fCG').value='cg60';fCG();$('fH').value='40';fCalc()});await pg.waitForTimeout(300);
console.log(await pg.evaluate(()=>({chips:$('liqSecBar').innerText,vis:getComputedStyle($('sec-fles')).display,viz:$('fViz').innerHTML.length,res:$('fRes').innerText.slice(0,160)})));
await pg.screenshot({path:'fl1.png'});
await pg.evaluate(()=>{$('msCard').scrollIntoView()});await pg.screenshot({path:'fl2.png'});console.log(e);await b.close()})();
