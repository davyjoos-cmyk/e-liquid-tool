const {chromium}=require('/opt/npm-tools/node_modules/playwright');const fs=require('fs');
(async()=>{const b=await chromium.launch({executablePath:'/usr/bin/google-chrome',args:['--no-sandbox']});const res=[];
for(const [w,h] of [[360,740],[420,900],[768,1024],[1280,800]]){
 const pg=await (await b.newContext({viewport:{width:w,height:h}})).newPage();const e=[];pg.on('pageerror',x=>e.push(x.message));
 await pg.goto('file://'+process.argv[2]);await pg.waitForTimeout(500);
 // data: toestellen, voorraad, historie
 await pg.evaluate(()=>{devs.length=0;podinv.length=0;switchTab('today');podRender();$('paName').value='Wenax M2';$('paN').value='2';podAddDev();const A=devs[0],B=devs[1];
  $('piN').value='M2 pod 0,8 Ω met een lange naam';$('piQ').value='4';$('piM').value='2';$('piP').value='4.5';piAdd();pfSet(A.id,'podType',podinv[0].id);pfSet(B.id,'podType',podinv[0].id);
  for(let d=0;d<30;d++)for(let k=0;k<3;k++)(A.fills=A.fills||[]).push({t:Date.now()-d*864e5-k*36e5,ml:1.5,nc:6});A.fills.sort((x,y)=>x.t-y.t);store('vape_devs',devs);podRender()});
 const tabs=await pg.evaluate(()=>[...document.querySelectorAll('.pane')].map(p=>p.id.replace('tab-','')));
 for(const t of tabs){
  await pg.evaluate(t=>switchTab(t),t);await pg.waitForTimeout(250);
  const r=await pg.evaluate(()=>{const vw=document.documentElement.clientWidth,o=[];const pane=document.querySelector('.pane.on');
   const sw=document.documentElement.scrollWidth;
   pane.querySelectorAll('*').forEach(el=>{const r=el.getBoundingClientRect();if(r.width===0||r.height===0)return;const cs=getComputedStyle(el);if(cs.position==='fixed')return;
     if(r.right>vw+1&&o.length<4&&!el.closest('svg')&&!el.closest('[style*="overflow"]'))o.push((el.id||el.className||el.tagName).toString().slice(0,30)+':'+Math.round(r.right)+'>'+vw)});
   const small=[...pane.querySelectorAll('button,select,input:not([type=checkbox]):not([type=radio]),a')].filter(el=>{const r=el.getBoundingClientRect();return r.width>0&&r.height>0&&(r.height<28||r.width<28)&&getComputedStyle(el).visibility!=='hidden'}).length;
   const clip=[...pane.querySelectorAll('button,.b1,.b2')].filter(el=>el.scrollWidth>el.clientWidth+2&&getComputedStyle(el).overflow!=='visible').length;
   return{sw,vw,o,small,clip}});
  if(r.sw>r.vw+1||r.o.length||r.clip)res.push([w,t,JSON.stringify(r)]);
  if(t==='today'&&(w===360||w===1280))await pg.screenshot({path:`/tmp/today_${w}.png`,fullPage:true});
 }
 res.push([w,'errors',e.join('|')||'none']);await pg.close()}
res.forEach(r=>console.log(r.join(' | ')));await b.close()})();
