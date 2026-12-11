const {chromium}=require('/opt/npm-tools/node_modules/playwright');
(async()=>{const b=await chromium.launch({executablePath:'/usr/bin/google-chrome'});let bad=0;const ok=(c,m)=>{if(!c){bad++;console.log('FAIL',m)}};
const errs=[];const p=await (await b.newContext({viewport:{width:393,height:873}})).newPage();p.on('pageerror',e=>errs.push(e.message));
await p.goto('file://'+process.argv[2]);await p.waitForTimeout(2500);const E=(f,a)=>p.evaluate(f,a);
await E(()=>{inventory.length=0;inventory.push({id:1,name:'TPA - Bavarian Cream',ml:10});store('vape_inv_master',inventory)});
const IDS=['aaCard','cmCard','bpCard','gCard','gmCard'];
const where=()=>E(ids=>ids.map(i=>[i,document.querySelectorAll('#'+i).length,$(i).closest('.pane').id]),IDS);
// in het begin staan de kaarten op hun oude plek
await E(()=>{switchTab('inv');switchTab('insights')});let r=await where();console.log(JSON.stringify(r));
ok(r.every(x=>x[1]===1),'elk precies één keer');ok(r.find(x=>x[0]==='cmCard')[2]==='tab-inv'&&r.find(x=>x[0]==='aaCard')[2]==='tab-inv'&&r.find(x=>x[0]==='bpCard')[2]==='tab-inv'&&r.find(x=>x[0]==='gCard')[2]==='tab-insights'&&r.find(x=>x[0]==='gmCard')[2]==='tab-insights','oude plekken bewaard');
// in de nieuwe tab staan dezelfde kaarten
await E(()=>switchTab('auto'));r=await where();ok(r.every(x=>x[1]===1&&x[2]==='tab-auto'),'in de nieuwe tab: '+JSON.stringify(r));
ok(await E(()=>{grpSet('auto','fill');return $('cmCard').offsetParent!==null&&$('aaCard').offsetParent!==null&&$('bpCard').offsetParent!==null}),'aanvulkaarten zichtbaar');
ok(await E(()=>{grpSet('auto','ai');return $('gCard').offsetParent!==null&&$('gmCard').offsetParent!==null&&$('cmCard').offsetParent===null}),'Gemini-groep zichtbaar, aanvullen verborgen');
// terug naar de oude tabs: weer op de oude plek, in dezelfde volgorde
await E(()=>switchTab('inv'));r=await where();ok(r.find(x=>x[0]==='cmCard')[2]==='tab-inv'&&r.find(x=>x[0]==='bpCard')[2]==='tab-inv'&&r.find(x=>x[0]==='aaCard')[2]==='tab-inv','terug onder Voorraad');
await E(()=>switchTab('insights'));r=await where();ok(r.find(x=>x[0]==='gCard')[2]==='tab-insights','Gemini terug onder Inzichten');
const o1=await E(()=>[...document.querySelectorAll('#sec-g-inv-manage>.card,#sec-g-inv-manage>.mgc')].map(e=>e.id).join());
for(let k=0;k<3;k++){await E(()=>switchTab('auto'));await E(()=>switchTab('inv'))}
const o2=await E(()=>[...document.querySelectorAll('#sec-g-inv-manage>.card,#sec-g-inv-manage>.mgc')].map(e=>e.id).join());ok(o1===o2,'volgorde onder Voorraad blijft gelijk');
await E(()=>switchTab('inv'));
ok(await E(()=>navOrder().includes('auto')&&NAVALL.some(t=>t[0]==='auto')),'tab in navigatie');
ok(await E(()=>{navMore();const r=/AI & aanvullen/.test($('nvBody').textContent);navClose();return r}),'naam zichtbaar in Meer-menu');
// werkt in beide plekken
await E(()=>{switchTab('auto');cmDraw();aaDraw()});ok(await E(()=>/Communitydata/.test($('cmCard').textContent)&&!!$('aaBox')),'kaarten werken in de nieuwe tab');
await E(()=>{switchTab('inv');grpSet('inv','manage')});ok(await E(()=>/Communitydata/.test($('cmCard').textContent)&&$('cmCard').offsetParent!==null),'en onder Voorraad');
ok(errs.length===0,'geen JS-fouten: '+errs.join(' | '));
console.log(bad?bad+' FOUT(EN)':'ALLES OK');await b.close();process.exit(bad?1:0)})();
