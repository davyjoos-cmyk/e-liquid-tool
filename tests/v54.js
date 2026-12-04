const {chromium}=require('/opt/npm-tools/node_modules/playwright');
(async()=>{const b=await chromium.launch({executablePath:'/usr/bin/google-chrome',args:['--no-sandbox']});
const ctx=await b.newContext({viewport:{width:390,height:844},deviceScaleFactor:2});const pg=await ctx.newPage();const errs=[];pg.on('pageerror',e=>errs.push('PAGE '+e.message));pg.on('console',m=>m.type()==='error'&&!/vibrate/.test(m.text())&&errs.push(m.text()));
await pg.goto('file://'+process.argv[2]);await pg.waitForTimeout(500);
const ev=(n,f,a)=>pg.evaluate(f,a).catch(e=>{errs.push(n+': '+e.message.slice(0,200))});
const P=(l,v)=>console.log(l,v);
P('nav',await ev('n',()=>[...document.querySelectorAll('#nav button')].map(b=>b.innerText.replace(/\n/g,'')).join(' | ')));
const vis=()=>pg.evaluate(()=>{const on=[...document.querySelectorAll('.pane.on')].map(p=>p.id);const sec=['liq','steep','fles','label','correct','backup'].filter(k=>{const e=document.getElementById('sec-'+k);return e&&e.offsetParent!==null});return on.join(',')+' sec:'+sec.join(',')});
for(const t of ['calc','today','saved','suggest','inv','liq','dash','steep','fles','label','correct','backup']){await ev('s',t=>switchTab(t),t);await pg.waitForTimeout(150);P('tab '+t,await vis())}
// cards per pane
P('cards',await ev('c',()=>[...document.querySelectorAll('.pane')].map(p=>p.id.replace('tab-','')+':'+[...p.querySelectorAll('.ct')].length).join(' ')));
// shortfill
await ev('s',()=>{switchTab('liq');liqSec('liq');$('sfName').value='Test Shortfill';$('sfC').value=50;$('sfB').value=60;$('sfTg').value=3;$('sfCalc')&&0;sfCalc()});P('short',await ev('s',()=>$('sfOut').innerText.replace(/\n/g,' | ')));
await ev('s',()=>{$('sfTg').value=6;sfCalc()});P('short6',await ev('s',()=>$('sfOut').innerText.replace(/\n/g,' | ')));
await ev('s',()=>{sfType('long');$('sfC').value=30;$('sfB').value=120;$('sfV').value=120;$('sfTg').value=3;$('sfFl').value=25;$('sfP').value=9;sfCalc()});P('long',await ev('s',()=>$('sfOut').innerText.replace(/\n/g,' | ')));
await ev('s',()=>{$('sfName').value='Test Longfill';sfAdd()});P('liquids',await ev('s',()=>JSON.stringify(liquids.slice(0,1).map(l=>[l.name,l.kind,l.ml,l.bottle,l.vg,l.cpm]))+' | '+$('liqs').innerText.replace(/\n/g,' ').slice(0,160)));
await ev('s',()=>{sfType('short');$('sfName').value='Test Shortfill';sfAdd();switchTab('calc');addBlend()});P('blend',await ev('s',()=>$('blend').innerText.replace(/\n/g,' ').slice(0,100)));
// import meta
const T='Strawberry Milkshake by Boogenshizzle \nSupporter\nGravatar - by Boogenshizzle, Jan 6. 2017, 17:52\nThis is the best strawberry milkshake I have ever made, rated 4.5 of 5 (12 reviews).\nIngredient\tml\tDrops\tGrams\t%\nStrawberry (Ripe) (TPA)\t1.8\t36\t1.9\t3.00\nBavarian Cream (TPA)\t1.2\t24\t1.3\t2\nStrength: 3 mg\nPG/VG-ratio: 30/70\nNotes\nSteep a week, it gets much better with time.\nComments\n#28 by WarInPeace, Jun 7. 2018, 04:53\nOh no, i have no Vienna Cream. Can I sub it with Sweet Cream?\n#39 by Akshay Pai, Jun 18. 2019, 20:37\nMade it, loved it.';
await ev('i',t=>{switchTab('saved');$('impIn').value=t;impGo()},T);P('meta',await ev('i',()=>JSON.stringify(imp.meta)));
P('prev',await ev('i',()=>$('impOut').innerText.replace(/\n/g,' | ').slice(0,420)));
await ev('i',()=>impApply('save'));P('saved',await ev('i',()=>{const r=saved[saved.length-1];return r.name+' '+r.score+' '+r.votes+' '+r.author+' '+(r.comments||[]).length+' '+(r.desc||'').length}));
await ev('i',()=>{metaOpen=saved.length-1;renderSaved()});P('row',await ev('i',()=>$('saved').innerText.replace(/\n/g,' | ').slice(-500)));
await ev('i',()=>{const i=saved.length-1;loadSaved(i);saveRecipe()});P('resave',await ev('i',()=>{const r=saved[saved.length-1];return r.name+' '+r.score+' '+(r.comments||[]).length}));
await ev('i',()=>{$('q').value='best strawberry';renderSaved()});P('search',await ev('i',()=>$('saved').innerText.includes('Strawberry Milkshake')));
await ev('i',()=>{$('q').value='';renderSaved();switchTab('dash')});P('dash log',await ev('i',()=>!!$('log')&&1));
await pg.evaluate(()=>{switchTab('liq');liqSec('liq')});await pg.waitForTimeout(300);await pg.screenshot({path:'v54_liq.png'});
console.log(errs.length?errs.join('\n'):'NO ERRORS');await b.close()})();
