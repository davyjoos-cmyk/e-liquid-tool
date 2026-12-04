const {chromium}=require('/opt/npm-tools/node_modules/playwright');
(async()=>{const b=await chromium.launch({executablePath:'/usr/bin/google-chrome',args:['--no-sandbox']});
const ctx=await b.newContext({viewport:{width:390,height:844},deviceScaleFactor:2});const pg=await ctx.newPage();const errs=[];pg.on('pageerror',e=>errs.push('PAGE '+e.message));pg.on('console',m=>m.type()==='error'&&!/vibrate/.test(m.text())&&errs.push(m.text()));
await pg.goto('file://'+process.argv[2]);await pg.waitForTimeout(500);
const ev=(n,f,a)=>pg.evaluate(f,a).catch(e=>{errs.push(n+': '+e.message.slice(0,200))});
const show=r=>r&&r.rows.map(x=>`${x.disp}=${x.pct}${x.mi>=0?'(has)':'(new)'}${x.cat?'['+x.cat+']':''}`).join(' | ')+' || '+r.name+' mg'+r.mg+' vg'+r.vg+' st'+r.steep+' skip'+r.skipped.length;
const T={
erl:'Strawberry Milkshake by Boogenshizzle \nSupporter\nGravatar - by Boogenshizzle, Jan 6. 2017, 17:52\n\nIngredient\tml\tDrops\tGrams\t%\nNicotine juice (18 mg)\t3.3\t\t\t\nPG dilutant\t5\t\t\t\nStrawberry (Ripe) (TPA)\t1.8\t36\t1.9\t3.00\nBavarian Cream (TPA)\t1.2\t24\t1.3\t2\nSweet Strawberry (CAP)\t2.4\t48\t2.6\t4\nVG dilutant\t20\nTotals\nStrength: 3 mg\nPG/VG-ratio: 30/70\nFlavor total: 5.4 ml (9%)\nNotes\nGreat 5% stuff',
atf1:'Strawberries and cream\nI have come a long way.\nCreated: October 16, 2019\n% Vendor Flavor\n(FLV) Alpine Strawberry\n(FLV) Cream\n(TPA) Strawberry (ripe)\n(CAP) Vanilla Custard\nTotal flavoring: 7.51% Steep Days: 12 Best VG: 70% Temperature: 0',
atf2:'Flavoring Ingredients\nVendor | Name | % | Actions |\nCAP | Super Sweet | 1 | |\nCAP | Sweet Strawberry | 3 | |\nFA | Red Touch (strawberry) | 4 | |\nTPA | Watermelon | 2 | |\nConditioning Time: 3 Days Total Flavor: | 18% |',
inl:'TFA Strawberry Ripe - 5% TFA Bavarian Cream - 3% TFA Graham Cracker Clear - 2%',
forum:'Orange Absinthe\nStrength: 3 mg\nPG/VG-ratio: 30/70\nFlavor total: 3.3 ml (11%)\nAbsinthe (TPA) - 0.4ml (2%)\nMenthol (TPA) - 0.06ml (0.3%)\nOrange Cream (TPA) - 2ml (10%)',
cell:'Twig Recipe\nIngredient\nml\nDrops\nGrams\n%\nWatermelon (FW)\n2\n40\n2\n3.5\nBavarian Cream (TPA)\n1\n20\n1\n2 %\nPG dilutant\n4\nStrength: 6 mg',
misc:'Apple Cinnana\nBanana Cream (TFA) @ 8%\nCinnamon Red Hot (TFA) @0.5%\nCAP Vanilla Custard V2 - 3%\nFA Coconut- 2%\nAcetyl Pyrazine 0.5 %\n10% Peppermint\nHoneysuckle (TPA) 3\nflavor West Watermelon 2%\nWatermelon 3%\n70vg / 30pg'};
for(const k in T){P(k,await ev(k,t=>{const r=impParse(t);return JSON.stringify({rows:r.rows.map(x=>x.disp+'='+x.pct+(x.mi>=0?' (has)':' (new)')+(x.cat?'['+x.cat+']':'')),name:r.name,mg:r.mg,vg:r.vg,st:r.steep,skip:r.skipped.length})},T[k]))}
function P(l,v){console.log(l,v)}
// toepassen
const n0=await ev('a',()=>inventory.length);
await ev('a',t=>{switchTab('saved');$('impIn').value=t;impGo()},T.erl);P('preview',await ev('a',()=>$('impOut').innerText.replace(/\n/g,' | ').slice(0,450)));
await ev('a',()=>impApply('calc'));
P('calc',await ev('a',()=>JSON.stringify({n:inventory.length,name:$('recipeName').value,nic:$('targetNic').value,vg:$('targetVg').value,fl:flavors,wish:inventory.filter(i=>i.wish).map(i=>i.name+'/'+i.cat)})));
// dubbel plakken mag niet dupliceren
await ev('a',t=>{switchTab('saved');$('impIn').value=t;impGo()},T.erl);await ev('a',()=>impApply('save'));
P('save',await ev('a',()=>JSON.stringify({n:inventory.length,saved:saved[saved.length-1].name+' '+saved[saved.length-1].flavors.length})));
await ev('a',t=>{$('impIn').value=t;impGo();impApply('add')},T.atf1);P('add',await ev('a',()=>inventory.length+' '+inventory.slice(-4).map(i=>i.name).join(', ')));
// undo
await ev('a',()=>undoDo());P('undo',await ev('a',()=>inventory.length));
// catalogus
P('cat',await ev('c',()=>{catData();return CATL.length+' / '+catRows('straw','',5).n}));
await ev('c',()=>{catAdd(CATL.findIndex(e=>e.d==='TPA - Pear'))});P('catAdd',await ev('c',()=>inventory.some(i=>i.name==='TPA - Pear')+' dl:'+($('aromaDL').options.length)));
P('today',await ev('c',()=>{switchTab('dash');return $('today').innerText.includes('TPA - Pear')}));
await ev('s',()=>{switchTab('saved');$('impIn').value='TPA Bavarian Cream 3%\n(CAP) Sweet Strawberry 4%\nNieuw Ding (INW) 1%';impGo()});await pg.waitForTimeout(300);await pg.screenshot({path:'v53_imp.png'});
console.log(errs.length?errs.join('\n'):'NO ERRORS');await b.close()})();
