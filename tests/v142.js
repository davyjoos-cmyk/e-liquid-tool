const {chromium}=require('/opt/npm-tools/node_modules/playwright');
(async()=>{const f=process.argv[2]||'/mnt/user-data/outputs/eliquid-lab-v3.html';const b=await chromium.launch({executablePath:'/usr/bin/google-chrome'});let bad=0;const ok=(c,m)=>{if(!c){bad++;console.log('FAIL',m)}};
const errs=[];
for(const w of [360,393]){const p=await (await b.newContext({viewport:{width:w,height:873},hasTouch:true,isMobile:true})).newPage();p.on('pageerror',e=>errs.push(e.message));
await p.goto('file://'+f);await p.waitForTimeout(900);await p.evaluate(()=>switchTab('liq'));await p.waitForTimeout(400);
// smallere knoppen zoals op de telefoon: forceer smal lettertype
await p.addStyleTag({content:'#lmCard .b2.sm{font-size:.62rem!important;letter-spacing:0!important}'});await p.waitForTimeout(100);
const r=await p.evaluate(()=>{const bt=document.querySelector('button[onclick="lmAddNext()"]');const q=bt.getBoundingClientRect();return {mw:getComputedStyle(bt).minWidth,w:Math.round(q.width),h:Math.round(q.height)}});
ok(r.mw==='auto'&&r.w>=100,w+' b1 breedte '+JSON.stringify(r));ok(r.h<=48,w+' b1 hoogte '+r.h);
// ▲ pas zichtbaar bij omhoog scrollen
await p.evaluate(()=>{document.body.style.minHeight='4000px';scrollTo(0,1500)});await p.waitForTimeout(500);
await p.evaluate(()=>scrollTo(0,1400));await p.waitForTimeout(500);
ok(await p.evaluate(()=>document.getElementById('goTop').classList.contains('on')),w+' ▲ zichtbaar bij omhoog');
await p.waitForTimeout(3600);ok(await p.evaluate(()=>!document.getElementById('goTop').classList.contains('on')),w+' ▲ verdwijnt na stilstand');await p.close()}
ok(errs.length===0,'fouten '+errs.join('|'));console.log('v142:',bad?'FAILS '+bad:'NO ERRORS');await b.close();})();
