const {chromium}=require('/opt/npm-tools/node_modules/playwright');
(async()=>{const b=await chromium.launch({executablePath:'/usr/bin/google-chrome'});let bad=0;const ok=(c,m)=>{if(!c){bad++;console.log('FAIL',m)}};
const errs=[];const p=await (await b.newContext({viewport:{width:393,height:873}})).newPage();p.on('pageerror',e=>errs.push(e.message));
await p.goto('file://'+process.argv[2]);await p.waitForTimeout(2500);const E=(f,a)=>p.evaluate(f,a);
await E(()=>{
 inventory.length=0;inventory.push(
  {id:1,name:'Flavour Art - Tobacco',ml:10,size:10},
  {id:2,name:'Vanille',ml:10,size:10,brand:'Capella',rec:4,steep:3},
  {id:3,name:'vanille',ml:5,size:10},
  {id:4,name:'Menthol',ml:10,size:10,steep:0},
  {id:5,name:'Fles',ml:8,size:10,brand:'TPA',wh:[{t:1,g:30,tare:0,ml:10},{t:2,g:20.5,tare:0,ml:1}]});
 saved.length=0;saved.push({id:77,name:'Mijn Mix',targetMl:30,targetNic:6,targetVg:70,nicType:'salts',flavors:[],steep:5});
 liquids.length=0;liquids.push(
  {id:11,t:1,name:'Mijn Mix',ml:30,nic:6,vg:70,nt:'freebase',flavors:[],date:'x'},
  {id:12,t:1,name:'Los',ml:30,nic:3,vg:70,nt:'freebase',flavors:[{name:'Vanille',pct:5},{name:'Menthol',pct:2}],date:'x'},
  {id:13,t:1,name:'Vampire Vape - Heisenberg',ml:30,nic:3,vg:70,nt:'freebase',kind:'ready',flavors:[],date:'x'});
 switchTab('inv');grpSet('inv','manage');aaDraw()});
ok(await E(()=>!!$('aaCard')&&!!$('aaBox')),'kaart aanwezig');
await E(()=>aaRun());
const P=await E(()=>AA.pr.map(p=>p.k+'|'+p.t+'|'+p.txt));console.log(P.join('\n'));
ok(await E(()=>AA.pr.some(p=>p.k==='brand'&&p.o.name==='Flavour Art - Tobacco'&&p.set.brand==='Flavour Art')),'1 merk uit aroma-naam');
ok(await E(()=>AA.pr.some(p=>p.k==='brand'&&p.t==='liq'&&p.set.brand==='Vampire Vape')),'1 merk uit liquid-naam');
ok(await E(()=>AA.pr.filter(p=>p.k==='same'&&p.o.name==='vanille').length===3),'2 zelfde aroma: merk, aanbevolen, steep');
ok(await E(()=>AA.pr.some(p=>p.k==='rec'&&p.o.id===11&&p.set.recId===77&&p.set.nt==='salts'&&p.set.steepDays===5)),'5 liquid uit recept: link, type, steep');
ok(await E(()=>AA.pr.some(p=>p.k==='lsteep'&&p.o.id===12&&p.set.steepDays===3)),'6 steep uit aroma\'s (langste 3, 0 telt mee)');
ok(await E(()=>!AA.pr.some(p=>p.k==='lsteep'&&p.o.id===11)),'6 niet dubbel met recept-regel');
ok(await E(()=>AA.pr.some(p=>p.k==='tare'&&Math.abs(p.set.tare-19.4)<0.2)),'7 tarra uit twee wegingen: '+await E(()=>JSON.stringify(AA.pr.filter(p=>p.k==='tare').map(p=>p.set))));
// niets verandert zonder toepassen
ok(await E(()=>inventory[0].brand===undefined&&liquids[0].recId===undefined),'niets gewijzigd voor bevestiging');
// deselecteer merk uit liquid
await E(()=>{const q=AA.pr.find(p=>p.k==='brand'&&p.t==='liq');delete AA.sel[q.id]});
await E(()=>aaApply());
ok(await E(()=>inventory[0].brand==='Flavour Art'&&inventory[2].brand==='Capella'&&inventory[2].rec===4&&inventory[2].steep===3),'toegepast aroma');
ok(await E(()=>liquids[0].recId===77&&liquids[0].nt==='salts'&&liquids[0].steepDays===5&&liquids[1].steepDays===3),'toegepast liquid');
ok(await E(()=>liquids[2].brand===undefined),'gedeselecteerd blijft ongewijzigd');
ok(await E(()=>Math.abs(inventory[4].tare-19.4)<0.2),'tarra ingevuld '+await E(()=>inventory[4].tare));
// opnieuw scannen: niets meer te doen behalve de gedeselecteerde
ok(await E(()=>AA.pr.every(p=>p.k==='brand'&&p.t==='liq')),'na toepassen alleen nog het overgeslagen voorstel');
// undo
ok(await E(()=>/Dubbele aroma/.test($('aaBox').textContent)),'dubbelenregel getoond');
ok(errs.length===0,'geen pagina-fouten: '+errs.join(' | '));
console.log(bad?'FAILED '+bad:'OK');await b.close();process.exit(bad?1:0)})();
