const {chromium}=require('/opt/npm-tools/node_modules/playwright');
(async()=>{const b=await chromium.launch({executablePath:'/usr/bin/google-chrome',args:['--no-sandbox']});
const pg=await (await b.newContext()).newPage();const e=[];pg.on('pageerror',x=>e.push(x.message));
await pg.goto('file://'+process.argv[2]);await pg.waitForTimeout(500);
await pg.evaluate(()=>{setInterval(()=>{const d=document.getElementById('gDlg');if(!d||d.dataset.d)return;d.dataset.d=1;const p=document.getElementById('gP').value;window.__n=(window.__n||0)+1;const m=/\[("[^\]]*)\]/.exec(p);const names=JSON.parse('['+m[1]+']');const o={};names.forEach(n=>o[n]={rec:4,use:'MTL',cat:'fruit'});document.getElementById('gA').value=JSON.stringify(o);document.getElementById('gOkB').click()},100)});
const R=await pg.evaluate(async()=>{inventory.length=0;for(let i=0;i<30;i++)inventory.push({id:i+1,name:'Aroma '+i,ml:i<28?10:0,size:10,price:3,max:i==0?9:0});switchTab('inv');const a=$('gBulk').textContent.slice(0,40);await gBulkNext();await new Promise(r=>setTimeout(r,400));const t1=gTodo().length,f=inventory[3].rec+inventory[3].use+inventory[3].ai,keep=inventory[0].max;const info=$('gBulk').textContent.slice(0,60);return{a,t1,f,keep,info,calls:window.__n}});
console.log(JSON.stringify(R));console.log(e.join('|')||'NO ERRORS');await b.close()})();
