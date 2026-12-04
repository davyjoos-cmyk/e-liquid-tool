const {chromium}=require('/opt/npm-tools/node_modules/playwright');
(async()=>{const b=await chromium.launch({executablePath:'/usr/bin/google-chrome',args:['--no-sandbox']});
const ctx=await b.newContext({viewport:{width:400,height:820}});const pg=await ctx.newPage();const e=[];pg.on('pageerror',x=>e.push(x.message));
await pg.goto('file://'+process.argv[2]);await pg.waitForTimeout(500);
const N=+process.argv[3]||1200;
const r=await pg.evaluate((N)=>{
 const T=(f)=>{const t=performance.now();f();return Math.round(performance.now()-t)};const out={};
 const base=curRecipe();
 for(let i=0;i<N;i++){const r=JSON.parse(JSON.stringify(base));r.name='Testliquid '+i+' '+['Mango','Aardbei','Custard','Tabak','Munt'][i%5];r.desc='Omschrijving '.repeat(8);r.flavors=[0,1,2,3].map(k=>({name:'Aroma '+((i+k)%300),pct:2+k}));r.t=Date.now()-i*1e5;saved.push(r)}
 for(let i=0;i<500;i++)log.push({t:Date.now()-i*1e5,ml:60,cost:5,r:{...saved[i%N]}});
 for(let i=0;i<800;i++)inventory.push({id:i+1e6,name:'Aroma '+i,ml:10,size:10,price:4,kind:i%9===0?'add':undefined});
 out.saveWrite=T(()=>{store('vape_saved_recipes',saved);store('vape_log',log);store('vape_inv_master',inventory)});
 out.bytes=Object.keys(localStorage).reduce((a,k)=>a+(localStorage[k].length*2),0);
 out.renderSaved=T(()=>renderSaved());out.renderInv=T(()=>renderInventory());out.renderLog=T(()=>renderLog());
 out.undoSnap=T(()=>undoSnap());out.undoPush=T(()=>undoPush('x'));
 $('q').value='mango';out.search=T(()=>renderSaved());$('q').value='';
 out.exportJSON=T(()=>JSON.stringify({inventory,saved,log},null,2));
 out.domNodes=document.querySelectorAll('*').length;
 return out},N);
const t0=Date.now();await pg.evaluate(()=>switchTab('saved'));const tab=Date.now()-t0;
const quota=await pg.evaluate(()=>{try{const s='x'.repeat(1024*1024);let n=0;for(;n<20;n++)localStorage.setItem('q'+n,s);return 'geen limiet <20MB'}catch(e){let n=0;while(localStorage.getItem('q'+n))n++;return 'limiet na ~'+n+' MB extra'}});
console.log(JSON.stringify(r),'tabwissel ms',tab,quota,e.join('|')||'NO ERRORS');await b.close()})();
