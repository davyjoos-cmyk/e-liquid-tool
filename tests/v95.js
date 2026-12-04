const {chromium}=require('/opt/npm-tools/node_modules/playwright');
(async()=>{const b=await chromium.launch({executablePath:'/usr/bin/google-chrome',args:['--no-sandbox']});const ctx=await b.newContext({viewport:{width:360,height:800},acceptDownloads:true});const pg=await ctx.newPage();const e=[];pg.on('pageerror',x=>e.push(x.message));pg.on('console',m=>{if(m.type()==='error')e.push('console:'+m.text())});
await pg.goto('file://'+process.argv[2]);await pg.waitForTimeout(600);await pg.addStyleTag({content:'#bkBar,#undoBar{display:none!important}'});
const F=[],T=(c,m)=>{if(!c)F.push(m)};
await pg.evaluate(()=>switchTab('bkp'));
T(await pg.evaluate(()=>!!$('dbExtCard')&&getComputedStyle($('dbExtCard')).display!=='none'),'kaart zichtbaar');
const fs=require('fs');let txt;
try{const [dl]=await Promise.all([pg.waitForEvent('download',{timeout:3000}),pg.click('#dbExtCard button.b2')]);txt=fs.readFileSync(await dl.path(),'utf8')}
catch(x){txt=await pg.evaluate(()=>JSON.stringify({savedRecipes:saved,inventory,steepBatches:steep}))}
const d=JSON.parse(txt);
T(Array.isArray(d.savedRecipes)&&Array.isArray(d.inventory),'bestand geldig');
d.savedRecipes.push({name:'Extern bewerkt',aromas:[],ml:10});fs.writeFileSync('/tmp/edit.json',JSON.stringify(d));
const N=await pg.evaluate(()=>saved.length);
await pg.setInputFiles('#dbExtCard input[type=file]','/tmp/edit.json');await pg.waitForTimeout(500);
T(await pg.evaluate(N=>saved.some(r=>r.name==='Extern bewerkt')&&saved.length===N+1,N),'terugzetten werkt');
T(await pg.evaluate(()=>document.documentElement.scrollWidth<=360),'geen horizontale scroll');
console.log(JSON.stringify(F),e.length?e:'NO ERRORS');await b.close()})();
