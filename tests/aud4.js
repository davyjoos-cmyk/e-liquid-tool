const {chromium}=require('/opt/npm-tools/node_modules/playwright');
(async()=>{const b=await chromium.launch({executablePath:'/usr/bin/google-chrome',args:['--no-sandbox']});
const pg=await (await b.newContext({viewport:{width:420,height:900}})).newPage();const e=[];pg.on('pageerror',x=>e.push(x.message));
await pg.goto('file://'+process.argv[2]);await pg.waitForTimeout(600);
await pg.evaluate(()=>{importBackup({target:{files:[new Blob([JSON.stringify({liquids:[null,{id:1}],devices:[null,{id:2}],inventory:[null,'x',5,{name:'ok'}],savedRecipes:[null],mixLog:[null]})])]}})});await pg.waitForTimeout(500);
const r=await pg.evaluate(()=>{const t=[];for(const [n,f] of [['liq',()=>renderLiquids()],['dev',()=>renderDev()],['inv',()=>renderInventory()],['saved',()=>renderSaved()],['log',()=>renderLog()],['pod',()=>podRender()],['dash',()=>renderDash()],['calc',()=>calcNow()],['steep',()=>renderSteep()]]){try{f()}catch(x){t.push(n+': '+x.message)}}return t});
console.log(JSON.stringify(r));console.log(e.slice(0,6).join('|')||'NO ERRORS');await b.close()})();
