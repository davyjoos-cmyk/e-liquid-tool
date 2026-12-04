const {chromium}=require('/opt/npm-tools/node_modules/playwright');
(async()=>{
 const b=await chromium.launch({executablePath:'/usr/bin/google-chrome',args:['--no-sandbox']});
 const pg=await b.newPage({viewport:{width:420,height:900}});
 pg.on('console',m=>{if(m.type()==='error')console.log('E',m.text().slice(0,60))});
 await pg.goto('file://'+process.argv[2]);await pg.waitForTimeout(500);
 console.log('after load nan?',await pg.evaluate(()=>$('bottle').innerHTML.includes('NaN')));
 console.log('seg',await pg.evaluate(()=>{const c=calc();return JSON.stringify([c.vgMl,c.pgMl,c.mixMl,c.bMl,c.flMl,c.nicMl])}));
 console.log('--- trigger draw');await pg.evaluate(()=>drawBottle());
 console.log('--- trigger calc');await pg.evaluate(()=>calcNow());await pg.waitForTimeout(200);
 console.log('--- tab fles');await pg.evaluate(()=>switchTab('fles'));await pg.waitForTimeout(200);
 await b.close();})();
