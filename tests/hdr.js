const {chromium}=require('/opt/npm-tools/node_modules/playwright');
(async()=>{const b=await chromium.launch({executablePath:'/usr/bin/google-chrome',args:['--no-sandbox']});
const pg=await (await b.newContext()).newPage();await pg.goto('file://'+process.argv[2]);await pg.waitForTimeout(400);
console.log(JSON.stringify(await pg.evaluate(()=>ITF.filter(f=>f[2]==='s').map(f=>[f[1],(itfOpts(f)||[]).map(o=>o[1])]).concat([['HEADER',['Naam',...ITF.map(f=>f[1])]]]))));await b.close()})();
