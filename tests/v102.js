const {chromium}=require('/opt/npm-tools/node_modules/playwright');
(async()=>{const b=await chromium.launch({executablePath:'/usr/bin/google-chrome',args:['--no-sandbox']});const pg=await (await b.newContext({viewport:{width:390,height:800}})).newPage();const e=[];pg.on('pageerror',x=>e.push(x.message));
await pg.goto('file://'+process.argv[2]);await pg.waitForTimeout(800);const F=[];
await pg.addStyleTag({content:'#bkBar,#undoBar{display:none!important}'});
const pub=await pg.evaluate(()=>typeof sfShow==='function');
if(pub){await pg.evaluate(()=>{switchTab('bkp');exportBackup()});await pg.waitForTimeout(500);
 const r=await pg.evaluate(()=>{const o=document.getElementById('sfBox');return o?{n:(document.getElementById('sfTx').value||'').length}:null});
 if(!r||r.n<50)F.push('geen fallback-venster bij download');else{await pg.click('#sfCl');if(await pg.evaluate(()=>!!document.getElementById('sfBox')))F.push('venster sluit niet')}}
console.log(JSON.stringify(F),e.length?e:'NO ERRORS','pub='+pub);await b.close()})();
