const {chromium}=require('/opt/npm-tools/node_modules/playwright');
(async()=>{const b=await chromium.launch({executablePath:'/usr/bin/google-chrome',args:['--no-sandbox']});
const ctx=await b.newContext({viewport:{width:390,height:844},deviceScaleFactor:2});const pg=await ctx.newPage();const errs=[];pg.on('pageerror',e=>errs.push('PAGE '+e.message));pg.on('console',m=>m.type()==='error'&&!/vibrate/.test(m.text())&&errs.push(m.text()));
await pg.addInitScript(()=>{if(!localStorage.getItem('vape_ntfinit')){localStorage.setItem('vape_ntfinit','1');localStorage.setItem('vape_steep_master',JSON.stringify([{id:1,name:'Oude klare batch',date:'x',start:Date.now()-20*864e5,days:7,rating:0,notes:''},{id:2,name:'Lopende batch',date:'1/1',start:Date.now()-2*864e5,days:7,rating:0,notes:''}]))}});
await pg.goto('file://'+process.argv[2]);await pg.waitForTimeout(2200);
const ev=(n,f,a)=>pg.evaluate(f,a).catch(e=>{errs.push(n+': '+e.message.slice(0,170))});
console.log('notified',await ev('n',()=>JSON.stringify(steep.map(b=>b.notified))));
console.log('toast',await ev('t',()=>document.querySelector('.toast,#toast')?.innerText||'?'));
await ev('s',()=>switchTab('steep'));await ev('s',()=>{window.__f=[];window.outFile=(n,bl)=>{bl.text().then(t=>window.__f.push([n,t]))};icsAll();icsOne(1)});await pg.waitForTimeout(200);
const f=await ev('f',()=>window.__f);console.log('ics',f.map(x=>x[0]+' '+x[1].split('\r\n').filter(l=>/SUMMARY|DTSTART|TRIGGER/.test(l)).join(' ; ')).join(' || '));
console.log('ntf',await ev('n',()=>$('steepNtf').innerText.slice(0,80)));
await pg.screenshot({path:'v48_steep.png'});
// schalen
await ev('sc',()=>{saved.length||saved.push({id:5,name:'Test Recept',targetMl:60,targetNic:3,targetVg:70,nicType:'freebase',flavors:[{name:'Capella - Sweet Strawberry',pct:6},{name:'TPA - Bavarian Cream',pct:4}],blend:[]});sv();switchTab('saved');scaleTog(0);scSet(120,0)});
console.log('scale',await ev('b',()=>$('scBody').innerText.replace(/\n/g,' | ')));
const n0=await ev('c',()=>saved.length);await ev('ss',()=>scSave(0));console.log('saved copy',await ev('c',()=>saved.length+' '+saved[saved.length-1].name+' '+saved[saved.length-1].targetMl));
await pg.waitForTimeout(900);await pg.evaluate(()=>$('saved').scrollIntoView());await pg.screenshot({path:'v48_scale.png'});
await ev('sl',()=>scLoad(0));console.log('loaded',await ev('l',()=>$('targetMl').value+' '+$('recipeName').value));
// vervanger
await ev('inv',()=>{const it=findInv('Capella - Sweet Strawberry');it.ml=0;if(it.fl)it.fl=[];inventory.push({id:Date.now(),name:'FA - Strawberry Ripe',ml:20,size:10,price:5,rec:5,max:0,steep:7,base:'PG',cat:''});renderInventory();findInv('Capella - Sweet Strawberry').ml=0;flavors=[{name:'Capella - Sweet Strawberry',pct:6}];renderFlavors();calculate()});
console.log('calcsub',await ev('h',()=>$('maxB').innerText.replace(/\n/g,' | ')));
await ev('cs',()=>{const a=$('maxB').querySelector('a');a.click()});console.log('after click',await ev('f',()=>JSON.stringify(flavors)));
await ev('ck',()=>{switchTab('suggest');cookF='all';renderCook()});
const ck=await ev('ck',()=>$('cook').innerText.replace(/\n/g,' | '));console.log('cook',(ck.match(/Vervang[^|]*/g)||[]).join(' ## ').slice(0,260));
await ev('cb',()=>{const rows=cookRows();const x=rows.find(r=>r.miss.some(m=>m.fi!=null&&/Strawberry/.test(m.n)));window.__x=x?x.r.name:null;if(x){const f=x.r.flavors[x.miss.find(m=>m.fi!=null).fi],s=subsFor(f,1,new Set());if(s[0])cookSub(x.src,x.i,x.miss.find(m=>m.fi!=null).fi,s[0].ix)}});
console.log('cookSub',await ev('r',()=>$('recipeName').value+' '+JSON.stringify(flavors)));
console.log(errs.length?errs.join('\n'):'NO ERRORS');await b.close()})();
