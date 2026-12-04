const {chromium}=require('/opt/npm-tools/node_modules/playwright');
(async()=>{const b=await chromium.launch({executablePath:'/usr/bin/google-chrome',args:['--no-sandbox']});
const pg=await (await b.newContext({viewport:{width:360,height:780}})).newPage();const e=[];pg.on('pageerror',x=>e.push(x.message));
await pg.goto('file://'+process.argv[2]);await pg.waitForTimeout(400);await pg.evaluate(()=>{switchTab('fles');phToggle();const c=document.createElement('canvas');c.width=800;c.height=600;c.getContext('2d').fillRect(0,0,800,600);phSet(c)});
await pg.evaluate(()=>$('phCv').scrollIntoView({block:'center'}));const bb=await (await pg.$('#phCv')).boundingBox();console.log(JSON.stringify(bb));
const k=bb.width/800;for(const [x,y] of [[80,100],[280,100],[400,300]]){await pg.mouse.move(bb.x+x*k,bb.y+y*k);await pg.mouse.down();await pg.mouse.up();console.log(await pg.evaluate(()=>JSON.stringify([ph.p,ph.drag])))}
console.log(e.join('|'));await b.close()})();
