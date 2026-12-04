const {chromium}=require('/opt/npm-tools/node_modules/playwright');
(async()=>{const b=await chromium.launch({executablePath:'/usr/bin/google-chrome',args:['--no-sandbox']});
const pg=await (await b.newContext({viewport:{width:390,height:844},deviceScaleFactor:2})).newPage();const errs=[];pg.on('pageerror',e=>errs.push(e.message));pg.on('console',m=>m.type()==='error'&&errs.push(m.text()));
await pg.goto('file://'+process.argv[2]);await pg.waitForTimeout(300);
await pg.evaluate(()=>switchTab('fles'));
console.log(await pg.evaluate(()=>{$('fCG').value='cg120';fCG();$('fH').value=60;fCalc();return [$('fD').value,$('fC').value,$('fMax').value,$('fStats').innerText.replace(/\n/g,' '),$('fTab').innerText.replace(/\n/g,' ').slice(0,200)].join(' || ')}));
console.log(await pg.evaluate(()=>{$('fC').value=100;fFromC();return $('fD').value}));
await pg.screenshot({path:'fles.png',fullPage:false});
console.log(errs.length?errs.join('\n'):'NO ERRORS');await b.close()})();
