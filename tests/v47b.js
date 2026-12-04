const {chromium}=require('/opt/npm-tools/node_modules/playwright');
(async()=>{const b=await chromium.launch({executablePath:'/usr/bin/google-chrome',args:['--no-sandbox']});
const pg=await (await b.newContext({viewport:{width:390,height:844}})).newPage();const errs=[];pg.on('pageerror',e=>errs.push(e.message));
await pg.goto('file://'+process.argv[2]);await pg.waitForTimeout(300);
console.log(await pg.evaluate(()=>{flavors=[{name:'TPA - Peppermint',pct:8},{name:'Capella - Sweet Strawberry',pct:9},{name:'RY4 Tobacco',pct:6}];renderFlavors();calculate();return comboWarn(curList()).join(' | ')}));
console.log(errs.length?errs:'NO ERRORS');await b.close()})();
