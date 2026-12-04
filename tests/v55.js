const {chromium}=require('/opt/npm-tools/node_modules/playwright');
(async()=>{const b=await chromium.launch({executablePath:'/usr/bin/google-chrome',args:['--no-sandbox']});
const ctx=await b.newContext({viewport:{width:390,height:844},deviceScaleFactor:2});const pg=await ctx.newPage();const errs=[];pg.on('pageerror',e=>errs.push('PAGE '+e.message));pg.on('console',m=>m.type()==='error'&&!/vibrate/.test(m.text())&&errs.push(m.text()));
await pg.goto('file://'+process.argv[2]);await pg.waitForTimeout(500);
const ev=(n,f,a)=>pg.evaluate(f,a).catch(e=>{errs.push(n+': '+e.message.slice(0,200))});
const P=(l,v)=>console.log(l,v);
// additief-herkenning
P('guess',await ev('g',()=>['Sucralose','TPA - Sweetener (Sucralose)','Capella - Super Sweet','Koolada','WS-23','Malic Acid','Ethyl Maltol','TPA - Sweet Cream','Capella - Sweet Strawberry','Cooling Mint','FLV - Sweetness'].map(n=>n+'='+addGuess(n)).join(' ; ')));
// toevoegen via formulier
await ev('a',()=>{switchTab('inv');$('invName').value='Koolada 10%';$('invMl').value=5;addInv()});await ev('a',()=>{$('invName').value='Test Aroma Z';$('invMl').value=10;$('invKindSel').value='add';addInv();$('invKindSel').value=''});
P('add',await ev('a',()=>JSON.stringify(inventory.slice(-2).map(i=>[i.name,i.kind,i.addType]))));
// chips en filter
P('chips',await ev('f',()=>$('invF').innerText.replace(/\n/g,' | ')));
await ev('f',()=>setKind('add'));P('filter add',await ev('f',()=>$('inv').innerText.replace(/\n/g,' ').slice(0,200)));await ev('f',()=>setKind(''));
// detailpaneel
await ev('d',()=>{const i=inventory.findIndex(x=>x.name==='Koolada 10%');window.__i=i;detIdx=i;renderInventory()});
P('panel',await ev('d',()=>$('inv').innerText.replace(/\n/g,' | ').match(/Identiteit.*?Smaak/)?.[0].slice(0,420)));
await ev('d',()=>{const i=window.__i;setInvX(i,'dil',10);setInvX(i,'cas','2509-67-1'.replace('2509-67-1','74-95-3'));setInvX(i,'carrier','PG');setInvX(i,'dk','vrij');setInvX(i,'exp','2026-12-10');setInvX(i,'rec','0.5');setInvX(i,'max',1);setInvX(i,'desc','Koelend zonder menthol.');setInvX(i,'rate',4)});
P('fields',await ev('d',()=>JSON.stringify(inventory[window.__i])));
P('row',await ev('d',()=>$('inv').innerText.replace(/\n/g,' | ').match(/Koolada 10%.{0,160}/)?.[0]));
// recept-gebruik
await ev('d',()=>{const n=inventory.find(i=>i.kind!=='add');window.__n=n.name;saved.push({id:5,name:'T1',targetMl:60,targetNic:3,targetVg:70,flavors:[{name:n.name,pct:2}]},{id:6,name:'T2',targetMl:60,targetNic:3,targetVg:70,flavors:[{name:n.name,pct:5}]});detIdx=inventory.indexOf(n);renderInventory()});
P('used',await ev('d',()=>$('inv').innerText.match(/Uit je[^\n]*/)?.[0]));
await ev('d',()=>useRange(detIdx));P('range',await ev('d',()=>{const n=findInv(window.__n);return n.recLo+'-'+n.rec}));
// aromagegevens plakken
const T='Capella Vanilla Custard V2 Flavor Concentrate\nVendor: Capella\nA rich and creamy custard with a smooth vanilla finish, great as a base for desserts and bakery blends.\nRecommended use: 3-6%\nMax 10%\nSteep: 7-14 days\nPG based\nDensity: 1.04 g/ml\nSize: 10ml  Price: €3.95\nIngredients: Propylene Glycol, natural and artificial flavors. Diacetyl free.\nSuitable for MTL and DTL\nCAS no 57-55-6\n5412345678905';
P('aiParse',await ev('p',t=>JSON.stringify(aiParse(t)),T));
await ev('p',t=>{switchTab('inv');$('aiIn').value=t;aiGo()},T);P('aiShow',await ev('p',()=>$('aiOut').innerText.replace(/\n/g,' | ').slice(0,420)));
const n0=await ev('p',()=>inventory.length);await ev('p',()=>aiApply());P('aiApply',n0+' -> '+await ev('p',()=>{const i=inventory[inventory.length-1];return inventory.length+' '+JSON.stringify(i)}));
// op bestaand item toepassen
await ev('p',t=>{$('aiIn').value=t;aiGo();$('aiTgt').value=String(inventory.findIndex(i=>i.name==='Koolada 10%'));aiApply()},'Max 2%\nRecommended 0.2-0.8%');P('aiExisting',await ev('p',()=>{const i=findInv('Koolada 10%');return i.max+' '+i.recLo+' '+i.rec}));
// CSV rondje
await ev('c',()=>{window.__before=JSON.stringify(inventory.map(i=>[i.name,i.kind,i.addType,i.rec,i.max,i.dil,i.carrier,i.dk,i.exp,i.desc,i.cat]))});
const csv=await ev('c',()=>{const cols=[['name','Naam'],...ITF.map(f=>[f[0],f[1]])],lab=(f,v)=>{if(f&&f[2]==='s'){const o=(itfOpts(f)||[]).find(x=>String(x[0])===String(v));return o?o[1]:v}return v};return [cols.map(c=>c[1])].concat(inventory.map(it=>cols.map(([k])=>{const v=k==='name'?it.name:it[k];return v==null?'':lab(ITFM[k],v)}))).map(r=>r.map(csvEsc).join(';')).join('\r\n')});
P('csv header',csv.split('\r\n')[0].slice(0,200));
const nCols=csv.split('\r\n')[0].split(';').length;P('cols',nCols);
await ev('c',()=>{window.__len=inventory.length});
await ev('c',t=>{inventory.forEach(i=>{delete i.rec;delete i.max;delete i.dil;delete i.carrier;delete i.dk;delete i.exp;delete i.desc;delete i.kind;delete i.addType});renderInventory();$('csvPaste').value=t;csvIn(t)},csv);
P('csvPrev',await ev('c',()=>$('csvPrev').innerText.replace(/\n/g,' | ')));
await ev('c',()=>csvApply());
P('roundtrip',await ev('c',()=>(JSON.stringify(inventory.map(i=>[i.name,i.kind,i.addType,i.rec,i.max,i.dil,i.carrier,i.dk,i.exp,i.desc,i.cat]))===window.__before)+' len '+inventory.length+'/'+window.__len));
// nieuwe csv
await ev('c',()=>{const t='Aroma;Voorraad ml;Soort;Type additief;Aanbevolen tot (%);Dragerstof;Houdbaar tot\n"Nieuw; Aroma";12,5;Additief;Zuur;1,5;Water;2027-01-01\nTPA - Peppermint;;;;3;;';csvIn(t);csvApply()});
P('csv new',await ev('c',()=>JSON.stringify([findInv('Nieuw; Aroma'),findInv('TPA - Peppermint').rec])));
// import van recept met additief
await ev('r',()=>{switchTab('saved');$('impIn').value='TPA Bavarian Cream 3%\nTPA Sweetener (Sucralose) 0.5%\nKoolada 10% in PG 0.3%\nMalic Acid 0.2%';impGo()});P('imp',await ev('r',()=>imp.rows.map(r=>r.disp+'['+r.addT+']').join(' | ')));
await ev('r',()=>impApply('add'));P('imp items',await ev('r',()=>JSON.stringify(inventory.filter(i=>i.wish).map(i=>[i.name,i.kind,i.addType]))));
// vandaag houdbaarheid
await ev('t',()=>{switchTab('today')});P('today',await ev('t',()=>$('today').innerText.replace(/\n/g,' | ').slice(0,300)));
await ev('t',()=>{switchTab('inv');detIdx=window.__i;renderInventory()});await pg.waitForTimeout(300);await pg.evaluate(()=>document.getElementById('inv').scrollIntoView());await pg.waitForTimeout(300);await pg.screenshot({path:'v55_inv.png'});
// calc: radar met additief
await ev('k',()=>{switchTab('calc');flavors=[{name:'TPA - Bavarian Cream',pct:3},{name:'TPA - Sweetener (Sucralose)',pct:0.5}];renderFlavors();calculate()});
console.log(errs.length?errs.join('\n'):'NO ERRORS');await b.close()})();
