const {chromium}=require('/opt/npm-tools/node_modules/playwright');
(async()=>{const b=await chromium.launch({executablePath:'/usr/bin/google-chrome',args:['--no-sandbox']});
const pg=await (await b.newContext({viewport:{width:360,height:740},hasTouch:true})).newPage();
await pg.goto('file://'+process.argv[2]);await pg.waitForTimeout(500);
await pg.evaluate(()=>{devs.length=0;podinv.length=0;switchTab('today');podRender();$('paName').value='W';$('paN').value='2';podAddDev();$('piN').value='T';$('piQ').value='4';piAdd();podRender()});
const tabs=await pg.evaluate(()=>[...document.querySelectorAll('.pane')].map(p=>p.id.replace('tab-','')));const out={};
for(const t of tabs){await pg.evaluate(t=>switchTab(t),t);await pg.waitForTimeout(200);
 const r=await pg.evaluate(()=>[...document.querySelectorAll('.pane.on button, .pane.on select, .pane.on input:not([type=checkbox]):not([type=radio]):not([type=range])')].map(el=>{const r=el.getBoundingClientRect();return{t:(el.textContent||el.id||el.placeholder||el.tagName).trim().slice(0,26),h:Math.round(r.height),w:Math.round(r.width)}}).filter(x=>x.h>0&&x.w>0&&x.h<32));
 if(r.length)out[t]=r.slice(0,8)}
console.log(JSON.stringify(out));await b.close()})();
