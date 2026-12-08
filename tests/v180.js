const {chromium}=require('/opt/npm-tools/node_modules/playwright');
(async()=>{const b=await chromium.launch({executablePath:'/usr/bin/google-chrome'});let bad=0;const ok=(c,m)=>{if(!c){bad++;console.log('FAIL',m)}};
const errs=[];const ctx=await b.newContext({viewport:{width:393,height:873}});const p=await ctx.newPage();p.on('pageerror',e=>errs.push(e.message));
// oude opslag met tekstsleutels
await p.addInitScript(()=>{if(localStorage.getItem('__seeded'))return;localStorage.setItem('__seeded','1');
 localStorage.setItem('vape_emptybt',JSON.stringify({l:[{s:30,n:2,min:1,t:'Chubby Gorilla Unicorn V3',w:11.4},{s:30,n:1,min:1,t:'Glas druppelflesje',w:25},{s:60,n:1,min:1,t:'Shortfill-fles (kegeldop)',w:18.2}]}));
 localStorage.setItem('vape_inv_master',JSON.stringify([{id:1,name:'Capella - Mango',ml:8,size:10,price:2,bt:'30|glas druppelflesje'},{id:2,name:'TPA - Vanilla',ml:8,size:10,price:2,bt:'99|bestaat niet'}]));
 localStorage.setItem('vape_liquids',JSON.stringify([{id:11,name:'Bombo',ml:50,bottle:60,vg:70,nic:0,nt:'freebase',flavors:[],date:'1/1/2026',cpm:0,bt:'60|shortfill-fles (kegeldop)'},{id:12,name:'Lf',ml:20,bottle:30,vg:50,nic:0,nt:'freebase',flavors:[],date:'1/1/2026',cpm:0}]));
 localStorage.setItem('vape_bottles',JSON.stringify([{id:21,name:'Unicorn 60',C:95,W:1,B:4,Mx:60,eb:'30|chubby gorilla unicorn v3'},{id:22,name:'Glas 30 ml',C:70,W:1,B:3,Mx:30}]));});
await p.goto('file://'+process.argv[2]);await p.waitForTimeout(1800);const E=f=>p.evaluate(f);
// migratie
ok(await E(()=>ebLoad().l.every(x=>typeof x.id==='string'&&x.id.length>2)),'alle rijen hebben een id');
const ids=await E(()=>Object.fromEntries(ebLoad().l.map(x=>[x.t,x.id])));
ok(await E(()=>new Set(ebLoad().l.map(x=>x.id)).size===ebLoad().l.length),'ids uniek');
ok(await E(()=>inventory[0].bt===ebLoad().l.find(x=>x.t==='Glas druppelflesje').id),'aroma-koppeling omgezet naar id');
ok(await E(()=>liquids[0].bt===ebLoad().l.find(x=>x.t==='Shortfill-fles (kegeldop)').id),'liquid-koppeling omgezet');
ok(await E(()=>bottles[0].eb===ebLoad().l.find(x=>x.t==='Chubby Gorilla Unicorn V3').id),'opmeting-koppeling omgezet');
ok(await E(()=>inventory[1].bt==='99|bestaat niet'),'onbekende koppeling blijft staan voor zelfcontrole');
ok(await E(()=>JSON.parse(localStorage.getItem('vape_inv_master'))[0].bt===ebLoad().l.find(x=>x.t==='Glas druppelflesje').id),'omzetting bewaard');
// hernoemen breekt niets meer
await E(()=>{const j=ebLoad().l.findIndex(x=>x.t==='Glas druppelflesje');ebType(j,'Glazen druppelflesje 30 ml')});
ok(await E(()=>ebRowByKey(inventory[0].bt)&&ebRowByKey(inventory[0].bt).t==='Glazen druppelflesje 30 ml'),'koppeling blijft na hernoemen');
// tarra komt uit de fles
await E(()=>{switchTab('inv');wgFill();$('wgSel').value='0';$('wgTare').dataset.it='';$('wgTare').value='';wgCalc()});
ok(await E(()=>+$('wgTare').value===25),'aroma-tarra uit de fles: '+await E(()=>$('wgTare').value));
await E(()=>{const j=ebLoad().l.findIndex(x=>x.t==='Glazen druppelflesje 30 ml');ebW(j,'26,5');$('wgTare').dataset.it='';$('wgTare').value='';wgCalc()});
ok(await E(()=>+$('wgTare').value===26.5),'nieuw gewicht van de fles werkt meteen door');
await E(()=>{$('wgTare').value='27';wgSaveTare()});
ok(await E(()=>ebLoad().l.find(x=>x.t==='Glazen druppelflesje 30 ml').w===27&&!(inventory[0].tare>0)),'tarra opslaan schrijft naar de fles, niet naar het aroma');
await E(()=>{liquids.length;v69WlFill();$('lwSel').value='0';$('lwTare').dataset.k='';v69WlCalc()});
ok(await E(()=>+$('lwTare').value===18.2),'liquid-tarra uit de fles');
// zelfcontrole
await E(()=>{switchTab('bkp');scShow()});
ok(await E(()=>/Gekoppelde fles bestaat niet meer/.test($('zcBox').textContent)),'zelfcontrole vindt losse koppeling');
await E(()=>{ZC.open='ebq';zcDraw()});
ok(await E(()=>!!$('zcBox').querySelector('[data-sk="ebq"] select')),'zelfcontrole toont keuzelijst');
await E(()=>{const r=$('zcBox').querySelector('[data-sk="ebq"]');r.querySelector('select').value=ebLoad().l.find(x=>x.s===60).id;r.querySelector('[data-sa="ebset"]').click()});
ok(await E(()=>ebRowByKey(inventory[1].bt)!=null),'losse koppeling hersteld');
await E(()=>{inventory[1].bt='zzz';store('vape_inv_master',inventory);switchTab('bkp');scShow();ZC.open='ebq';zcDraw();$('zcBox').querySelector('[data-sk="ebq"] [data-sa="ebclr"]').click()});
ok(await E(()=>inventory[1].bt===undefined),'wis koppeling');
// koppelhulp
await E(()=>{liquids[1].bt&&delete liquids[1].bt;delete bottles[1].eb;inventory[0].bt&&delete inventory[0].bt;delete inventory[1].bt;switchTab('inv');EL.open=1;ebLinkDraw()});
ok(await E(()=>$('ebLinkBox').querySelectorAll('select').length>=3),'koppelhulp toont groepen: '+await E(()=>$('ebLinkBox').querySelectorAll('select').length));
ok(await E(()=>/Liquids van 30 ml/.test($('ebLinkBox').textContent)&&/Opmeting: Glas 30 ml/.test($('ebLinkBox').textContent)),'groepen: liquid + opmeting');
await E(()=>{const n=EL.g.findIndex(g=>g.kind==='l');$('ebLg'+n).value=ebLoad().l.find(x=>x.s===30&&/Gorilla/.test(x.t)).id;ebLinkDo(n)});
ok(await E(()=>liquids[1].bt===ebLoad().l.find(x=>/Gorilla/.test(x.t)).id),'koppelhulp koppelt liquids');
await E(()=>{const n=EL.g.findIndex(g=>g.kind==='m');$('ebLg'+n).value=ebLoad().l.find(x=>/Glaz/.test(x.t)).id;ebLinkDo(n)});
ok(await E(()=>bottles[1].eb===ebLoad().l.find(x=>/Glaz/.test(x.t)).id),'koppelhulp koppelt opmeting');
ok(errs.length===0,'geen JS-fouten '+errs.join('|'));
console.log(bad?'FAILS '+bad:'OK');await b.close();process.exit(bad?1:0)})();
