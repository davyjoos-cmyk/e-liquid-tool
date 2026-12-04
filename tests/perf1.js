const {chromium}=require('/opt/npm-tools/node_modules/playwright');
(async()=>{const b=await chromium.launch({executablePath:'/usr/bin/google-chrome',args:['--no-sandbox']});
const pg=await (await b.newContext({viewport:{width:420,height:900}})).newPage();const e=[];pg.on('pageerror',x=>e.push(x.message));
const t0=Date.now();await pg.goto('file://'+process.argv[2]);await pg.waitForLoadState('load');const load=Date.now()-t0;
const R=await pg.evaluate(async()=>{const o={};const T=(n,f,k=5)=>{const t=performance.now();for(let i=0;i<k;i++)f();o[n]=+((performance.now()-t)/k).toFixed(1)};
 devs.length=0;podinv.length=0;switchTab('today');podRender();
 for(let i=0;i<6;i++){devs.push({id:100+i,name:'Dev '+i,type:'Pod',pods:Array.from({length:40},(_,j)=>({t:Date.now()-(40-j)*864e5,end:Date.now()-(39-j)*864e5,reason:'op',type:1})).concat([{t:Date.now()}]),fills:Array.from({length:4000},(_,j)=>({t:Date.now()-j*20*6e4,ml:1.5,nc:6}))});devs[i].fills.sort((a,b)=>a.t-b.t)}
 podinv.push({id:1,name:'T1',qty:5,min:2,price:4},{id:2,name:'T2',qty:5,min:2,price:4});store('vape_devs',devs);
 for(let i=0;i<150;i++)liquids.push({id:1000+i,name:'Liquid '+i,ml:30,nic:3,vg:70,nt:'freebase',flavors:[{name:'A',pct:5},{name:'B',pct:3}],lv:[{t:Date.now()-864e5,ml:30}]});svLiq();
 T('podRender',()=>podRender());T('piRender',()=>piRender());T('wkRender',()=>wkRender());T('trRender',()=>trRender());T('ntSnap',()=>ntSnap(),3);
 T('pfAdd',()=>pfAdd(100,true),3);T('store devs',()=>store('vape_devs',devs));
 T('calcNow',()=>calcNow());T('renderLiquids',()=>renderLiquids(),3);T('renderDash',()=>renderDash(),3);T('renderInventory',()=>renderInventory(),3);
 o.lsBytes=Object.keys(localStorage).reduce((s,k)=>s+k.length+localStorage.getItem(k).length,0);o.devsBytes=localStorage.getItem('vape_devs').length;
 return o});
console.log('load ms',load);console.log(JSON.stringify(R));console.log(e.slice(0,3).join('|')||'NO ERRORS');await b.close()})();
