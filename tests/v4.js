const {chromium}=require('/opt/npm-tools/node_modules/playwright');
(async()=>{
 const b=await chromium.launch({executablePath:'/usr/bin/google-chrome',args:['--no-sandbox']});
 const ctx=await b.newContext({viewport:{width:390,height:844},isMobile:true,hasTouch:true,deviceScaleFactor:2});
 const pg=await ctx.newPage();const errs=[];pg.on('pageerror',e=>errs.push('PAGEERR '+e.message));pg.on('console',m=>{if(m.type()==='error')errs.push('CONSOLE '+m.text().slice(0,140))});
 const now=Date.now(),D=864e5,r=(n,f,bl)=>({name:n,targetMl:60,targetNic:3,targetVg:70,nicType:'freebase',flavors:f,blend:bl||[]});
 const demo=[];const fl1=[{name:'Capella - Sweet Strawberry',pct:6},{name:'TPA - Bavarian Cream',pct:3}],fl2=[{name:'Inawera - Custard',pct:4},{name:'TPA - Peppermint',pct:2}],fl3=[{name:'Capella - Sweet Strawberry',pct:5},{name:'TPA - Peppermint',pct:1}];
 for(let k=0;k<14;k++){const d=new Date(now-k*23*D);d.setHours(k===3?2:k===5?6:14);demo.push({t:d.getTime(),ml:k%3?60:100,cost:4.5+k*.1,r:r('Batch '+k,k%2?fl1:(k%3?fl2:fl3)),g:k%2===0})}
 await pg.addInitScript(d=>{if(!localStorage.getItem('vape_log'))localStorage.setItem('vape_log',JSON.stringify(d));if(!localStorage.getItem('vape_steep_master'))localStorage.setItem('vape_steep_master',JSON.stringify([{id:1,name:'Vanilla Strawberry Custard',date:'1/1',start:Date.now()-20*864e5,days:14,rating:5,notes:'Heerlijk romig na twee weken!'}]))},demo);
 await pg.goto('file://'+process.argv[2]);await pg.waitForTimeout(500);
 const ev=async(n,f,a)=>{try{return await pg.evaluate(f,a)}catch(e){errs.push('STEP '+n+': '+e.message.slice(0,160))}};
 // radar
 console.log('radar:',await ev('radar',()=>$('radTy').textContent+' | '+$('radNote').textContent+' | svg:'+!!$('radar').querySelector('svg')));
 await pg.evaluate(()=>{window.scrollTo(0,0)});const rc=await pg.$('#radar');await rc.scrollIntoViewIfNeeded();await pg.screenshot({path:'v4_radar.png'});
 // matcher
 await ev('suggest',()=>switchTab('suggest'));await pg.waitForTimeout(200);console.log('matcher:',await ev('m',()=>$('matcher').innerText.replace(/\n/g,' | ').slice(0,260)));
 await pg.evaluate(()=>{$('matcher').scrollIntoView()});await pg.screenshot({path:'v4_matcher.png'});
 const before=await ev('f',()=>flavors.length);await ev('add',()=>{const bt=$('matcher').querySelector('button');bt.click()});console.log('matcher add:',before,'->',await ev('f',()=>flavors.length),'cnt.match',await ev('c',()=>cnt.match));
 // lab mode ml
 await ev('tab',()=>switchTab('calc'));await ev('lab',()=>labStart());await pg.waitForTimeout(900);console.log('lab steps:',await ev('s',()=>LB.steps.map(s=>s.name+' '+s.ml.toFixed(2)).join(' ; ')));
 await pg.screenshot({path:'v4_lab1.png'});
 await ev('go',()=>{labGo(1);labGo(1)});await pg.waitForTimeout(900);await ev('g',()=>labUnit('g'));await pg.waitForTimeout(300);await pg.screenshot({path:'v4_lab_g.png'});
 console.log('gram step text:',await ev('t',()=>$('labBody').innerText.replace(/\n/g,' | ').slice(0,200)));
 // swipe
 const i0=await ev('i',()=>LB.i);await pg.evaluate(()=>{const o=$('labOv');const mk=(t,x)=>new TouchEvent(t,{touches:t==='touchend'?[]:[new Touch({identifier:1,target:o,clientX:x,clientY:300})],changedTouches:[new Touch({identifier:1,target:o,clientX:x,clientY:300})],bubbles:true});o.dispatchEvent(mk('touchstart',300));o.dispatchEvent(mk('touchend',100))});console.log('swipe left',i0,'->',await ev('i',()=>LB.i));
 await pg.keyboard.press('ArrowLeft');console.log('arrow left ->',await ev('i',()=>LB.i));
 await ev('end',()=>labGo(99));await pg.waitForTimeout(1000);await pg.screenshot({path:'v4_lab_end.png'});
 await ev('shake',()=>labShake());await pg.waitForTimeout(1300);console.log('timer:',await ev('t',()=>$('ltime').textContent));
 const L0=await ev('l',()=>log.length);await ev('ded',()=>labDeduct());console.log('log',L0,'->',await ev('l',()=>log.length),'g flag:',await ev('g',()=>log[0].g),'lab cnt',await ev('c',()=>cnt.lab),'badge lab:',await ev('b',()=>!!badgeSt.lab));
 await ev('close',()=>labClose());console.log('lab closed:',await ev('c',()=>!$('labOv').classList.contains('on')));
 // badges + wrapped
 await ev('dash',()=>switchTab('dash'));await pg.waitForTimeout(300);console.log('badges:',await ev('b',()=>$('badgeCount').textContent));
 await pg.evaluate(()=>{$('badges').scrollIntoView()});await pg.screenshot({path:'v4_badges.png'});
 await ev('wr',()=>wrOpenUI());await pg.waitForTimeout(1300);
 for(let i=0;i<9;i++){await ev('slide'+i,i=>{wrGo(i)},i);await pg.waitForTimeout(1300);const d=await pg.evaluate(()=>$('wrC').toDataURL('image/png').split(',')[1]);require('fs').writeFileSync(`v4_wr${i}.png`,Buffer.from(d,'base64'))}
 console.log('wrapped data:',await ev('w',()=>JSON.stringify({per:wrData.per,n:wrData.n,ml:wrData.ml,top:wrData.top[0]&&wrData.top[0].name,ty:wrData.ty,persona:wrData.persona,saved:+wrData.saved.toFixed(2),mi:wrData.mi,rated:wrData.rated&&wrData.rated.name})));
 await ev('share',()=>wrShare(true));await ev('wc',()=>wrClose());
 console.log(errs.length?errs.join('\n'):'NO ERRORS');await b.close();})();
