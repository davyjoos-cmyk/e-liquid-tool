const {chromium}=require('/opt/npm-tools/node_modules/playwright');
(async()=>{const b=await chromium.launch({executablePath:'/usr/bin/google-chrome',args:['--no-sandbox']});const pg=await (await b.newContext({viewport:{width:360,height:800}})).newPage();const e=[];pg.on('pageerror',x=>e.push(x.message));
const t0=Date.now();await pg.goto('file://'+process.argv[2]);await pg.waitForFunction(()=>typeof renderLiquids==='function');const load=Date.now()-t0;
const r=await pg.evaluate(()=>{const out={};for(const N of [500,2000]){liquids.length=0;for(let i=0;i<N;i++)liquids.push({id:i+1,t:i,date:'x',name:'Liquid '+i,ml:10,nic:3,vg:50,nt:'freebase',flavors:[{name:'A'+(i%40),pct:5}],brand:'B'+(i%30)});
let t=performance.now();renderLiquids();out['render'+N]=Math.round(performance.now()-t);t=performance.now();try{renderToday()}catch{}out['today'+N]=Math.round(performance.now()-t)}return out});
console.log('load',load,JSON.stringify(r),e.length?e:'');await b.close()})();
