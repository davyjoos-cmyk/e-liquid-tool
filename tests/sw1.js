const {chromium}=require('/opt/npm-tools/node_modules/playwright');
(async()=>{const b=await chromium.launch({executablePath:'/usr/bin/google-chrome',args:['--no-sandbox']});
const ctx=await b.newContext({viewport:{width:420,height:900},permissions:['notifications']});const pg=await ctx.newPage();const e=[];pg.on('pageerror',x=>e.push(x.message));
await pg.goto('http://localhost:8765/index.html');await pg.waitForTimeout(1500);
const o=await pg.evaluate(async()=>{const r={};const reg=await navigator.serviceWorker.ready;r.sw=!!reg.active;r.perm=Notification.permission;
 devs.length=0;podinv.length=0;devs.push({id:5,name:'Wenax M2 A',type:'Pod',pods:[{t:Date.now()-12*864e5}],life:14});store('vape_devs',devs);
 store('vape_ntf',1);await ntSnap();const c=await caches.open('eliquid-alerts');const m=await c.match('snap');r.snap=m?await m.json():null;
 r.items=r.snap&&r.snap.items.map(i=>i.t+'@'+(i.at<Date.now()?'due':'later'));
 await ntShow('Test','body','t1');r.direct=(await reg.getNotifications()).length;return r});
console.log(JSON.stringify(o));
// periodic sync via CDP
const cdp=await ctx.newCDPSession(pg);const regs=[];cdp.on('ServiceWorker.workerRegistrationUpdated',x=>regs.push(...x.registrations));await cdp.send('ServiceWorker.enable');await pg.waitForTimeout(500);
const rid=regs.length&&regs[regs.length-1].registrationId;console.log('regId',rid);
await pg.evaluate(async()=>{const reg=await navigator.serviceWorker.ready;for(const n of await reg.getNotifications())n.close()});
try{await cdp.send('ServiceWorker.dispatchPeriodicSyncEvent',{origin:'http://localhost:8765',registrationId:String(rid),tag:'eliquid-alerts'});await pg.waitForTimeout(800);
 console.log('after periodic:',JSON.stringify(await pg.evaluate(async()=>{const reg=await navigator.serviceWorker.ready;const n=await reg.getNotifications();return n.map(x=>x.title+'|'+x.body)})))}catch(x){console.log('CDP periodic fail',x.message.slice(0,120))}
console.log(e.join('|')||'NO ERRORS');await b.close()})();
