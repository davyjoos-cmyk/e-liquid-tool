const {chromium}=require('/opt/npm-tools/node_modules/playwright');
(async()=>{const b=await chromium.launch({executablePath:'/usr/bin/google-chrome',args:['--no-sandbox']});
const pg=await (await b.newContext()).newPage();const e=[];pg.on('pageerror',x=>e.push(x.message));
await pg.exposeFunction('__resp',(p)=>{const rec=n=>({recepten:[{naam:n,uitleg:'U',verhaal:'Regen op het raam.',nicotine_mg:3,vg_procent:70,aromas:[{naam:'Capella - Sweet Strawberry',procent:4}]}]});
 if(/nabootsen/.test(p))return JSON.stringify(rec('Kloon'));if(/seizoen/.test(p))return JSON.stringify(rec('Winter'));if(/stemming/.test(p))return JSON.stringify(rec('Regen'));
 if(/etiket/.test(p))return JSON.stringify({merk:'Flavorah',naam:'Cheesecake',inhoud_ml:10,aanbevolen_pct:3,max_pct:6,steep_dagen:5,drager:'PG'});return '{}'});
await pg.goto('file://'+process.argv[2]);await pg.waitForTimeout(500);
await pg.evaluate(()=>{setInterval(async()=>{const d=document.getElementById('gDlg');if(!d||d.dataset.d)return;d.dataset.d=1;document.getElementById('gA').value=await window.__resp(document.getElementById('gP').value);document.getElementById('gOkB').click()},100)});
const w=ms=>pg.waitForTimeout(ms);const R={};
await pg.evaluate(()=>{inventory.length=0;inventory.push(
 {id:6,name:'Fruit Extra Strawberry',ml:20,size:10,price:4},{id:1,name:'Capella - Sweet Strawberry',ml:20,size:10,price:4,rate:5,max:6,shop:'ShopA'},{id:2,name:'TPA - Bavarian Cream',ml:3,size:10,price:5,shop:'ShopA'},{id:3,name:'TPA Bavarian Cream',ml:5,size:10,price:5,desc:'romig',rec:4},{id:4,name:'Wensdingen XYZ',ml:0,size:10,price:6,wish:true},{id:5,name:'Fris Mint Menthol',ml:10,size:10,price:2});
 saved.length=0;saved.push({id:1,name:'Eén',targetMl:60,targetNic:6,targetVg:70,nicType:'freebase',flavors:[{name:'Capella - Sweet Strawberry',pct:6},{name:'TPA Bavarian Cream',pct:3}]});
 steep.length=0;[1,2,3].forEach(i=>steep.push({id:i,name:'Eén',start:Date.now()-5*864e5,days:7,rating:3,notes:i<3?'droge keel, scherp':'ok'}));
 applyR(saved[0]);switchTab('suggest')});await w(500);
R.noten=await pg.evaluate(()=>$('nNoten').textContent.replace(/\s+/g,' ').slice(0,200));
R.keel=await pg.evaluate(()=>$('nKeel').textContent.slice(0,200));
R.meer=await pg.evaluate(()=>{$('nDir').value='meer';$('nCat').value='fruit';nSteer();const a=$('nOut').textContent.slice(0,40);nApply();return a+'|'+flavors.map(f=>f.name+f.pct).join(',')});
R.nieuw=await pg.evaluate(()=>{switchTab('suggest');$('nDir').value='meer';$('nCat').value='fris';nSteer();return $('nOut').textContent.slice(0,50)});
R.minder=await pg.evaluate(()=>{$('nDir').value='minder';$('nCat').value='fruit';nSteer();return $('nOut').textContent.slice(0,60)});
// Gemini-modi
for(const [m,txt] of [['clone','fruitige room'],['season',''],['mood','regen'],['lab','']]){await pg.evaluate(([m])=>{switchTab('auto');grpSet('auto','ai');gMode=m;gModes()},[m]);if(txt)await pg.fill('#gTxt',txt);await pg.click('#gIn button.b1');await w(600);R[m]=await pg.evaluate(()=>$('gOut').textContent.slice(0,90))}
R.labItem=await pg.evaluate(()=>JSON.stringify(inventory.find(i=>i.name==='Flavorah - Cheesecake')));
// inkoop
R.shop=await pg.evaluate(()=>{switchTab('inv');shopRender();shopFree('ShopA',20);shopRender();return $('shopBody').textContent.replace(/\s+/g,' ').slice(0,300)});
// dubbelen
R.dup=1;
// backup
R.bk=await pg.evaluate(()=>{switchTab('backup');bkSet(1);const a=$('bkInfo').textContent;bkSet(0);return a+'|'+bkDays()+'|'+(($('bkInt')||{}).value)});
console.log(JSON.stringify(R,null,0));console.log(e.join('|')||'NO ERRORS');await b.close()})();
