const {chromium}=require('/opt/npm-tools/node_modules/playwright');
(async()=>{const b=await chromium.launch({executablePath:'/usr/bin/google-chrome',args:['--no-sandbox']});
const ctx=await b.newContext({viewport:{width:420,height:900},permissions:['notifications']});const pg=await ctx.newPage();
await pg.goto('http://localhost:8765/index.html');await pg.waitForTimeout(1500);
await pg.evaluate(async()=>{await navigator.serviceWorker.ready;devs.length=0;devs.push({id:5,name:'Wenax M2 A',type:'Pod',pods:[{t:Date.now()-12*864e5}],life:14});store('vape_devs',devs);store('vape_ntf',1);store('vape_ntquiet',0);await ntSnap()});
const cdp=await ctx.newCDPSession(pg);const regs=[];cdp.on('ServiceWorker.workerRegistrationUpdated',x=>x.registrations.forEach(r=>regs.push(r)));await cdp.send('ServiceWorker.enable');await pg.waitForTimeout(800);
console.log(JSON.stringify(regs));
for(const r of regs){try{await cdp.send('ServiceWorker.dispatchPeriodicSyncEvent',{origin:'http://localhost:8765',registrationId:r.registrationId,tag:'eliquid-alerts'})}catch(x){console.log('err',x.message.slice(0,100))}}
await pg.waitForTimeout(1500);
console.log(JSON.stringify(await pg.evaluate(async()=>{const reg=await navigator.serviceWorker.ready;const c=await caches.open('eliquid-alerts');const s=await c.match('sent');return{n:(await reg.getNotifications()).map(x=>x.title),sent:s?await s.json():null,h:new Date().getHours()}})));
await b.close()})();
