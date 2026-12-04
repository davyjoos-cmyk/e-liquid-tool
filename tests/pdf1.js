const {chromium}=require('/opt/npm-tools/node_modules/playwright');
(async()=>{const b=await chromium.launch({executablePath:'/usr/bin/google-chrome',args:['--no-sandbox']});const pg=await (await b.newContext({viewport:{width:390,height:800}})).newPage();
await pg.goto('file://'+process.argv[2]);await pg.waitForTimeout(800);
await pg.evaluate(()=>{inventory.length=0;for(let i=0;i<70;i++)inventory.push({name:'Capella - Aroma '+i,ml:i%30,size:30,price:6,rec:5,room:'Kelder',case:'A'});switchTab('rep');repPreset(0);window.print=()=>{};repPrint()});
await pg.screenshot({path:'/tmp/rep_screen.png'});
await pg.evaluate(()=>{});await pg.pdf({path:'/tmp/rep.pdf',preferCSSPageSize:true,printBackground:true});await b.close()})();
