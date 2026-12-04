const {chromium}=require('/opt/npm-tools/node_modules/playwright');
(async()=>{const b=await chromium.launch({executablePath:'/usr/bin/google-chrome',args:['--no-sandbox']});const pg=await (await b.newContext({viewport:{width:390,height:800}})).newPage();await pg.goto('file://'+process.argv[2]);await pg.waitForTimeout(800);await pg.addStyleTag({content:'#bkBar,#undoBar{display:none!important}'});
await pg.evaluate(()=>{const g=$('sfC').closest('.grp');switchTab(g.dataset.p);if(g.dataset.g)grpSet(g.dataset.p,g.dataset.g);sfType('short');$('sfFl').value=10;sfCalc();$('sfC').closest('.card').scrollIntoView({block:'start'})});
await pg.waitForTimeout(400);await pg.screenshot({path:'/tmp/sf1.png'});await b.close()})();
