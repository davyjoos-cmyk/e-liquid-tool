const {chromium}=require('/opt/npm-tools/node_modules/playwright');
(async()=>{const b=await chromium.launch({executablePath:'/usr/bin/google-chrome',args:['--no-sandbox']});
for(const w of [360,390,412]){const pg=await (await b.newContext({viewport:{width:w,height:800}})).newPage();
await pg.goto('file://'+process.argv[2]);await pg.waitForTimeout(600);
console.log(w,JSON.stringify(await pg.evaluate(()=>{const W=document.documentElement.clientWidth;const bad=[];document.querySelectorAll('body *').forEach(e=>{const r=e.getBoundingClientRect();if(r.width&&r.right>W+1&&getComputedStyle(e).position!=='fixed')bad.push(e.tagName+'#'+e.id+'.'+e.className+' in '+(e.parentElement.id||e.parentElement.className)+':'+Math.round(r.right)+' '+(e.textContent||'').slice(0,20))});return {W,sw:document.documentElement.scrollWidth,hdr:[...document.querySelector('header').children].map(c=>c.id+':'+Math.round(c.getBoundingClientRect().right)),bad:bad.slice(0,12)}})))}
await b.close()})();
