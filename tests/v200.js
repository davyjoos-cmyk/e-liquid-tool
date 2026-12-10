const {chromium}=require('/opt/npm-tools/node_modules/playwright');
(async()=>{const b=await chromium.launch({executablePath:'/usr/bin/google-chrome'});let bad=0;const ok=(c,m)=>{if(!c){bad++;console.log('FAIL',m)}};
const errs=[];const p=await (await b.newContext({viewport:{width:393,height:873}})).newPage();p.on('pageerror',e=>errs.push(e.message));
await p.goto('file://'+process.argv[2]);await p.waitForTimeout(2500);const E=(f,a)=>p.evaluate(f,a);
// nieuw recept
await E(()=>{switchTab('calc');$('recipeName').value='Oud';$('targetMl').value=60;$('targetNic').value=3;$('targetVg').value=70;flavors=[{name:'X',pct:5}];renderFlavors()});
await E(()=>nrReset());
ok(await E(()=>$('recipeName').value===''&&$('targetMl').value==='120'&&$('targetNic').value==='10'&&$('targetVg').value==='50'&&$('vgSlider').value==='50'&&flavors.length===0),'nieuw recept standaard 10/50/120');
ok(await E(()=>$('nicBaseMg').value==='20'),'nic shot blijft staan');
// eigen standaard
await E(()=>{$('nrNic').value='6';$('nrVg').value='60';$('nrMl').value='100';nrDefSave();nrReset()});
ok(await E(()=>$('targetNic').value==='6'&&$('targetVg').value==='60'&&$('targetMl').value==='100'),'eigen standaard wordt gebruikt');
ok(await E(()=>{const n=nrDef();return n.nic===6&&n.vg===60&&n.ml===100}),'nrDef');
// op basis van
await E(()=>{saved.length=0;saved.push({id:5,name:'Basis',targetMl:30,targetNic:3,targetVg:70,nicType:'freebase',flavors:[{name:'A',pct:4}]});nrBase(0)});
ok(await E(()=>$('recipeName').value===''&&flavors.length===1&&flavors[0].name==='A'&&$('targetMl').value==='30'),'nieuw recept op basis van');
// liquid leegmaken
await E(()=>{switchTab('liq');$('lmName').value='X';$('lmMl').value='10';$('lmSteep').value='3';LM.rows=[{name:'A',pct:5}];lmRowsRender();lmClear()});
ok(await E(()=>$('lmName').value===''&&$('lmMl').value===''&&$('lmSteep').value===''&&$('lmNic').value==='6'&&$('lmVg').value==='60'&&LM.rows.length===1&&LM.rows[0].name===''),'liquid leegmaken');
// aroma toevoegen: bewaar bestelling
await E(()=>{inventory.length=0;switchTab('inv');$('invName').value='Eerste';$('invMl').value='10';$('invSize').value='10';$('invPrice').value='3';$('invBuy').value='2026-12-01';$('invKeep').checked=true;addInv()});
ok(await E(()=>$('invName').value===''&&$('invMl').value===''&&$('invSize').value==='10'&&$('invBuy').value==='2026-12-01'),'volgend aroma: grootte en datum blijven');
await E(()=>{$('invName').value='Tweede';$('invMl').value='10';$('invKeep').checked=false;addInv()});
ok(await E(()=>$('invSize').value===''&&$('invBuy').value===''&&inventory.length===2),'zonder vinkje alles leeg');
// keer selectie om
await E(()=>{inventory.length=0;inventory.push({id:1,name:'a',ml:5},{id:2,name:'b',ml:5},{id:3,name:'c',ml:5});selSet.clear();selSet.add(0);selInv()});
ok(await E(()=>!selSet.has(0)&&selSet.has(1)&&selSet.has(2)),'keer om (aroma)');
await E(()=>{liquids.length=0;liquids.push({id:11,t:1,name:'L1',ml:5,nic:0,vg:70,flavors:[],date:'x'},{id:12,t:1,name:'L2',ml:5,nic:0,vg:70,flavors:[],date:'x'});QE.mode.liq=true;QE.sel.liq.clear();QE.sel.liq.add('11');qeInv('liq')});
ok(await E(()=>!QE.sel.liq.has('11')&&QE.sel.liq.has('12')),'keer om (liquids)');
// wis filters
await E(()=>{switchTab('liq');$('lq').value='zzz';renderLiquids()});
ok(await E(()=>/Wis filters/.test($('liqLoc').textContent)),'wis-filters chip bij liquids');
await E(()=>wfLiq());
ok(await E(()=>$('lq').value===''&&!/Wis filters/.test($('liqLoc').textContent)),'liquid-filter gewist');
await E(()=>{switchTab('saved');$('q').value='abc';renderSaved()});
ok(await E(()=>!!$('wfRecB')&&/Wis filters/.test($('wfRecB').textContent)),'wis-filters chip bij recepten');
await E(()=>wfRec());
ok(await E(()=>$('q').value===''&&$('wfRecB').textContent===''),'recept-filter gewist');
await E(()=>{switchTab('inv');invFilter='out';renderInventory()});
ok(await E(()=>/Wis filters/.test($('invF').textContent)),'wis-filters chip bij voorraad');
await E(()=>wfInv());
ok(await E(()=>invFilter==='all'),'voorraad-filter gewist');
// weging: volgend aroma
await E(()=>{inventory.length=0;inventory.push({id:1,name:'W1',ml:5,size:10,tare:10},{id:2,name:'W2',ml:5,size:10,wish:true},{id:3,name:'W3',ml:5,size:10});switchTab('correct');try{grpSet('calc','correct')}catch{}wgFill();$('wgSel').value='0'});
ok(await E(()=>!!$('wgNext')&&$('wgNext').checked),'wgNext aanwezig');
await E(()=>{$('wgTare').value='10';$('wgG').value='20';wgApply()});
ok(await E(()=>$('wgSel').value==='2'&&$('wgG').value===''),'doorgeschoven naar volgend aroma (wens overgeslagen)');
// flessen zonder gewicht
await E(()=>{localStorage.setItem('vape_emptybt',JSON.stringify({l:[{id:'e1',s:30,n:2,min:1,t:'Test'},{id:'e2',s:60,n:2,min:1,t:'Met',w:20}]}));wgFill();$('wgSel').value='0';wgEbFill();lwEbFill(null);ebFill()});
ok(await E(()=>[...$('wgEb').options].some(o=>/gewicht onbekend/.test(o.textContent))),'wgEb toont type zonder gewicht');
ok(await E(()=>[...$('lwEb').options].some(o=>/gewicht onbekend/.test(o.textContent))),'lwEb toont type zonder gewicht');
ok(await E(()=>[...$('fEb').options].some(o=>/gewicht onbekend/.test(o.textContent))),'fEb toont type zonder gewicht');
await E(()=>{$('wgEb').value='0';wgEbPick()});
ok(await E(()=>inventory[0].bt==='e1'),'keuze zonder gewicht koppelt het type');
await E(()=>{$('wgTare').value='15.5';wgSaveTare()});
ok(await E(()=>ebLoad().l[0].w===15.5),'gewicht bij dat type bewaard');
ok(errs.length===0,'geen pagina-fouten: '+errs.join(' | '));
console.log(bad?'FAILED '+bad:'OK');await b.close();process.exit(bad?1:0)})();
