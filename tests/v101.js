const {chromium}=require('/opt/npm-tools/node_modules/playwright');
(async()=>{const b=await chromium.launch({executablePath:'/usr/bin/google-chrome',args:['--no-sandbox']});const pg=await (await b.newContext({viewport:{width:390,height:800}})).newPage();const e=[];pg.on('pageerror',x=>e.push(x.message));
await pg.goto('file://'+process.argv[2]);await pg.waitForTimeout(800);const F=[];
await pg.evaluate(async()=>{const d=await rpDb();await new Promise(r=>{const t=d.transaction('p','readwrite');t.objectStore('p').clear();t.oncomplete=r});RP.last=0});
for(let i=0;i<4;i++){await pg.evaluate(i=>{liquids.push({id:9000+i,name:'T'+i,ml:1,nic:0,vg:70,nt:'freebase',flavors:[],date:'x',cpm:0});undoPush('Wijziging '+i)},i);await pg.waitForTimeout(5400)}
const n=await pg.evaluate(()=>rpAll().then(a=>a.length));if(n!==4)F.push('verwacht 4 punten, kreeg '+n);
console.log(JSON.stringify(F),e.length?e:'NO ERRORS');await b.close()})();
