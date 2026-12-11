const {chromium}=require('/opt/npm-tools/node_modules/playwright');const fs=require('fs');
(async()=>{const b=await chromium.launch({executablePath:'/usr/bin/google-chrome',args:['--no-sandbox']});
const pg=await (await b.newContext({viewport:{width:420,height:900}})).newPage();const e=[];pg.on('pageerror',x=>e.push(x.message));
await pg.exposeFunction('__resp',(p)=>{const rec=n=>({recepten:[{naam:n,uitleg:'U',verhaal:'V',nicotine_mg:3,vg_procent:70,aromas:[{naam:'Capella - Sweet Strawberry',procent:4}]}]});
 if(/smaakbouwstenen/.test(p))return JSON.stringify(rec('Omgekeerd'));
 if(/vond dit recept/.test(p))return JSON.stringify({naam:'Vertaald',uitleg:'U',vervangingen:[{origineel:'FA Cheesecake',vervanger:'TPA - Bavarian Cream',reden:'romig'},{origineel:'Onbekend',vervanger:null,reden:'niets'}],nicotine_mg:3,vg_procent:70,aromas:[{naam:'Capella - Sweet Strawberry',procent:4},{naam:'TPA - Bavarian Cream',procent:2}]});return '{}'});
await pg.goto('file://'+process.argv[2]);await pg.waitForTimeout(500);
await pg.evaluate(()=>{setInterval(async()=>{const d=document.getElementById('gDlg');if(!d||d.dataset.d)return;d.dataset.d=1;document.getElementById('gA').value=await window.__resp(document.getElementById('gP').value);document.getElementById('gOkB').click()},100)});
const w=ms=>pg.waitForTimeout(ms);const R={};
await pg.evaluate(()=>{inventory.length=0;liquids.length=0;for(let i=0;i<14;i++)inventory.push({id:i+1,name:'Merk - Aroma nummer '+i,ml:10+i,size:10,price:3,room:i<8?'Zolder':'Keuken',case:i<8?'Koffer 1':'Lade A',steep:i==0?10:0});
 inventory.push({id:99,name:'Capella - Sweet Strawberry',ml:20,size:10,price:4,max:5},{id:98,name:'TPA - Bavarian Cream',ml:20,size:10,price:4});
 saved.length=0;steep.length=0;steep.push({id:1,name:'Oud',start:Date.now()-20*864e5,days:7,notes:''},{id:2,name:'Nieuw',start:Date.now()-3*864e5,days:7},{id:3,name:'Zeer oud',start:Date.now()-120*864e5,days:7});
 flavors=[{name:'Capella - Sweet Strawberry',pct:7},{name:'Merk - Aroma nummer 0',pct:2}];renderFlavors();$('recipeName').value='Test';$('targetNic').value='3';calculate();switchTab('suggest')});await w(400);
for(const [m,t] of [['rev','room en fruit'],['learn','Cheesecake 3%, Onbekend 2%']]){await pg.evaluate(([m])=>{switchTab('auto');grpSet('auto','ai');gMode=m;gModes()},[m]);await pg.fill('#gTxt',t);await pg.click('#gIn button.b1');await w(600);R[m]=await pg.evaluate(()=>$('gOut').textContent.replace(/\s+/g,' ').slice(0,200))}
// opvolging
R.fu=await pg.evaluate(()=>{switchTab('today');fuRender();const a=fuDue().map(b=>b.name),shown=$('fuCard').style.display!=='none';fuAns(1,'goed');const after=fuDue().map(b=>b.name);fuAns(3,'slecht');return{a,shown,after,fu:steep[0].fu.length}});
// lade-etiket
R.la=await pg.evaluate(()=>{switchTab('inv');laInit();const opts=[...$('laSel').options].map(o=>o.textContent);$('laSel').selectedIndex=1;laRender();return{opts,info:$('laInfo').textContent}});
const png=await pg.evaluate(()=>{const[r,c]=JSON.parse($('laSel').value);const sp=labelSpec();window._d=laDraw(r,c,1400,1000);return window._d.cv.toDataURL()});fs.writeFileSync('/tmp/qr/lade.png',Buffer.from(png.split(',')[1],'base64'));
R.laExp=await pg.evaluate(()=>{const[r,c]=JSON.parse($('laSel').value);return laItems(r,c).length});
// dubbelcheck
R.chk=await pg.evaluate(()=>{switchTab('saved');updateLabel();return null});await w(500);
R.chk=await pg.evaluate(()=>labIssues().map(x=>x[0]+':'+x[1].slice(0,60)));
R.panel=await pg.evaluate(()=>$('lblCheck').textContent.slice(0,80));
R.guard=await pg.evaluate(()=>{$('targetNic').value='25';calculate();const a=labGuard(),b=labGuard();$('targetNic').value='3';calculate();return[a,b,labGuard()]});
console.log(JSON.stringify(R));console.log(e.join('|')||'NO ERRORS');await b.close()})();
