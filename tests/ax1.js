const {chromium}=require('/opt/npm-tools/node_modules/playwright');
(async()=>{const b=await chromium.launch({executablePath:'/usr/bin/google-chrome',args:['--no-sandbox']});const pg=await (await b.newContext({viewport:{width:390,height:844}})).newPage();const e=[];pg.on('pageerror',x=>e.push(x.message));
await pg.goto('file://'+process.argv[2]);await pg.waitForTimeout(600);
const r=await pg.evaluate(()=>{const out=[];switchTab('inv');const d=document.createElement('div');d.id='tmpDet';d.innerHTML=detPanel(inventory[0],0);$('tab-inv').appendChild(d);d.querySelectorAll('input').forEach(i=>{const k=axKind(i);if(k||axLabel(i))out.push((axLabel(i)||i.placeholder)+'→'+(k||'-'))});
 switchTab('gear');const g=[];document.querySelectorAll('#tab-gear input[type=text],#tab-gear input:not([type])').forEach(i=>{const k=axKind(i);g.push((axLabel(i)||i.placeholder||i.id)+'→'+(k||'-'))});return{inv:out,gear:g.slice(0,14)}});
console.log(JSON.stringify(r,null,0));
await pg.evaluate(()=>{switchTab('calc')});const inp=pg.locator('#flavors input[placeholder=Aroma]').first();await inp.click();await inp.fill('');await inp.type('van',{delay:30});await pg.waitForTimeout(200);await pg.screenshot({path:'ax1.png'});console.log(e);await b.close()})();
