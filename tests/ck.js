const {chromium}=require('/opt/npm-tools/node_modules/playwright');
(async()=>{const b=await chromium.launch({executablePath:'/usr/bin/google-chrome',args:['--no-sandbox']});
const pg=await (await b.newContext({viewport:{width:400,height:860}})).newPage();
await pg.goto('file://'+process.argv[2]);await pg.waitForTimeout(500);
await pg.evaluate(()=>{switchTab('calc');ckOpen();ckTog(0,true);ckTog(1,true)});await pg.waitForTimeout(400);
console.log(await pg.evaluate(()=>{const o=$('chkOv'),w=o.firstElementChild;const r=x=>{const q=x.getBoundingClientRect();return [q.top,q.height,x.scrollTop].map(v=>Math.round(v)).join('/')};return 'ov '+r(o)+' wrap '+r(w)+' win '+innerHeight+' ovStyle '+getComputedStyle(o).display+' '+getComputedStyle(o).position+' '+getComputedStyle(o).overflow}));
await pg.screenshot({path:'/tmp/s4.png'});await b.close()})();
