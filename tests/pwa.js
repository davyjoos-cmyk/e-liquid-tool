const {chromium}=require('/opt/npm-tools/node_modules/playwright');
(async()=>{
 const b=await chromium.launch({executablePath:'/usr/bin/google-chrome',args:['--no-sandbox']});
 const ctx=await b.newContext({viewport:{width:390,height:844},isMobile:true,hasTouch:true,deviceScaleFactor:2});
 const pg=await ctx.newPage();const errs=[];pg.on('pageerror',e=>errs.push('PAGEERR '+e.message));pg.on('console',m=>{if(m.type()==='error')errs.push('CONSOLE '+m.text().slice(0,120))});
 await pg.goto('http://localhost:8765/index.html');
 const reg=await pg.evaluate(async()=>{const r=await navigator.serviceWorker.ready;return r.active?.state});
 console.log('sw state:',reg);
 const mf=await pg.evaluate(async()=>{const r=await fetch(document.querySelector('link[rel=manifest]').href);const j=await r.json();return j.name+' | '+j.display+' | icons '+j.icons.length});console.log('manifest:',mf);
 await pg.waitForTimeout(800);
 console.log('cached:',await pg.evaluate(async()=>{const k=await caches.keys();const c=await caches.open(k[0]);return k[0]+' '+(await c.keys()).length+' items'}));
 await ctx.setOffline(true);await pg.reload();await pg.waitForTimeout(500);
 console.log('offline title:',await pg.title(),'| calc visible:',await pg.evaluate(()=>!!$('targetMl')));
 await pg.screenshot({path:'pwa_offline.png'});
 await pg.evaluate(()=>switchTab('label'));await pg.waitForTimeout(300);await pg.screenshot({path:'pwa_label.png'});
 console.log(errs.length?errs.join('\n'):'NO ERRORS');await b.close();})();
