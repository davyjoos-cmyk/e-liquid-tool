const {chromium}=require('/opt/npm-tools/node_modules/playwright');
(async()=>{const b=await chromium.launch({executablePath:'/usr/bin/google-chrome'});let bad=0;const ok=(c,m)=>{if(!c){bad++;console.log('FAIL',m)}};
const ctx=await b.newContext({viewport:{width:393,height:873},hasTouch:true,isMobile:true});const p=await ctx.newPage();const errs=[];p.on('pageerror',e=>errs.push(e.message));
await p.goto('file://'+process.argv[2]);await p.waitForTimeout(2800);const E=(f,a)=>p.evaluate(f,a);
ok(await E(()=>$('nvR').offsetParent!==null||getComputedStyle($('nvR')).display==='flex'),'rechterpijl zichtbaar');
ok(await E(()=>getComputedStyle($('nvL')).display==='none'),'linkerpijl verborgen aan het begin');
await E(()=>$('nvR').click());await p.waitForTimeout(700);let s=await E(()=>$('nav').scrollLeft);ok(s>100,'pijl rechts scrolt '+s);
ok(await E(()=>getComputedStyle($('nvL')).display==='flex'),'linkerpijl nu zichtbaar');
await E(()=>{$('nav').scrollLeft=9999});await p.waitForTimeout(500);ok(await E(()=>getComputedStyle($('nvR')).display==='none'),'rechterpijl weg aan het einde');
ok(await E(()=>[...document.querySelectorAll('#nav button')].some(x=>/AI & aanvullen/.test(x.textContent))),'AI-tab bestaat in de balk');
// echte veeg op de balk: eindigt rond dezelfde plek als zonder reserve (geen dubbel scrollen)
await E(()=>{$('nav').scrollLeft=0});await p.waitForTimeout(300);
const cdp=await ctx.newCDPSession(p),r=await E(()=>{const e=$('nav').getBoundingClientRect();return{y:Math.round(e.y+e.height/2)}});
const t=(type,x)=>cdp.send('Input.dispatchTouchEvent',{type,touchPoints:type==='touchEnd'?[]:[{x,y:r.y,id:1}]});
await t('touchStart',330);for(let x=330;x>=130;x-=20){await t('touchMove',x);await new Promise(q=>setTimeout(q,16))}await t('touchEnd');await p.waitForTimeout(900);
s=await E(()=>$('nav').scrollLeft);console.log('na veeg:',s);ok(s>150&&s<420,'veeg scrolt de balk redelijk ('+s+')');
// tikken op een tab werkt nog
await E(()=>{$('nav').scrollLeft=0});await p.waitForTimeout(300);await E(()=>document.querySelector('#nav button[data-tab="inv"]').click());await p.waitForTimeout(500);ok(await E(()=>document.querySelector('.pane.on').id==='tab-inv'),'tab tikken werkt');
ok(errs.length===0,'geen JS-fouten '+errs.join('|'));console.log(bad?bad+' FOUT(EN)':'ALLES OK');await b.close();process.exit(bad?1:0)})();
