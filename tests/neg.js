const {chromium}=require('/opt/npm-tools/node_modules/playwright');
(async()=>{const b=await chromium.launch({executablePath:'/usr/bin/google-chrome',args:['--no-sandbox']});
for(let run=0;run<6;run++){
const pg=await (await b.newContext({viewport:{width:390,height:844},deviceScaleFactor:2})).newPage();let bad=[];
await pg.addInitScript(()=>{window.__bad=[];const d=Object.getOwnPropertyDescriptor(Element.prototype,'innerHTML');Object.defineProperty(Element.prototype,'innerHTML',{set(v){if(/height="-/.test(v)){window.__bad.push(this.id+' :: '+(new Error().stack.split('\n').slice(2,5).join(' | '))+' :: '+(v.match(/<rect[^>]*height="-[^>]*>/)||[''])[0])}d.set.call(this,v)},get:d.get})});
await pg.goto('file://'+process.argv[2]);await pg.waitForTimeout(300);
const f=s=>pg.evaluate(s).catch(e=>console.log('ERR',e.message.slice(0,100)));
await f(()=>{switchTab('fles');$('fCG').value='cg120';fCG();$('fH').value=40;fCalc();$('fG').value=150;fCalc();$('fTarget').value=80;fCalc();fTopUp()});
await pg.waitForTimeout(150);
await f(()=>{labGo(1)});await pg.waitForTimeout(100);await f(()=>labClose());
console.log(run,JSON.stringify(await pg.evaluate(()=>window.__bad)));await pg.close()}
await b.close()})();
