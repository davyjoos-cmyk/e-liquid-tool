const {chromium}=require('/opt/npm-tools/node_modules/playwright');
(async()=>{
 const b=await chromium.launch({executablePath:'/usr/bin/google-chrome',args:['--no-sandbox']});
 const pg=await b.newPage({viewport:{width:420,height:900}});
 pg.on('console',m=>{});
 await pg.goto('file://'+process.argv[2]);await pg.waitForTimeout(400);
 console.log(await pg.evaluate(()=>{const c=calc();return JSON.stringify({ml:c.ml,vg:c.vgMl,pg:c.pgMl,mix:c.mixMl,bMl:c.bMl,fl:c.flMl,nic:c.nicMl})}));
 await b.close();})();
