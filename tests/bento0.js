const {chromium}=require('/opt/npm-tools/node_modules/playwright');
(async()=>{const b=await chromium.launch({executablePath:'/usr/bin/google-chrome',args:['--no-sandbox']});
const pg=await (await b.newContext({viewport:{width:420,height:900}})).newPage();
await pg.goto('file://'+process.argv[2]);await pg.waitForTimeout(500);
const tabs=await pg.evaluate(()=>[...document.querySelectorAll('.pane')].map(p=>p.id.replace('tab-','')));
for(const t of tabs){await pg.evaluate(t=>switchTab(t),t);await pg.waitForTimeout(150);
 const r=await pg.evaluate(()=>[...document.querySelectorAll('.pane.on > *')].map(el=>(el.id?'#'+el.id:'')+'.'+el.className.split(' ')[0]+':'+((el.querySelector('.ct')||{}).textContent||'').trim().slice(0,20)+':'+Math.round(el.getBoundingClientRect().height)));
 console.log(t,'=>',r.join(' | '))}
await b.close()})();
