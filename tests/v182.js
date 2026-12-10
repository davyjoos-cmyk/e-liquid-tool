const {chromium}=require('/opt/npm-tools/node_modules/playwright');
(async()=>{const b=await chromium.launch({executablePath:'/usr/bin/google-chrome'});let bad=0;const ok=(c,m)=>{if(!c){bad++;console.log('FAIL',m)}};
const errs=[];const p=await (await b.newContext({viewport:{width:393,height:873}})).newPage();p.on('pageerror',e=>errs.push(e.message));
await p.goto('file://'+process.argv[2]);await p.waitForTimeout(1800);const E=f=>p.evaluate(f);
await E(()=>{ebSave({l:[{id:'g1',s:10,n:0,min:0,t:'Capella aromafles',w:10,nw:1},{id:'g2',s:10,n:0,min:0,t:'TPA aromafles',w:9.5,nw:1}]});
 inventory.length=0;inventory.push({id:1,name:'Capella - Mango',ml:9,size:10,price:2,bt:'g1'},{id:2,name:'TPA - Vanilla',ml:8,size:10,price:2},{id:3,name:'Inawera - Cola',ml:7,size:10,price:2},{id:4,name:'Wens - X',ml:0,size:10,price:2,wish:true});renderInventory();switchTab('inv')});
// weeggeschiedenis
await E(()=>{wgFill();$('wgSel').value='0';$('wgTare').dataset.it='';wgCalc();$('wgG').value='19';wgCalc();if($('wgNext'))$('wgNext').checked=false;wgApply()});
ok(await E(()=>inventory[0].wh&&inventory[0].wh.length===1&&inventory[0].wh[0].ml===+((19-10)/wgDens(inventory[0])).toFixed(1)),'weging bewaard: '+await E(()=>JSON.stringify(inventory[0].wh)));
ok(await E(()=>/Laatste wegingen/.test($('wgOut').textContent)),'geschiedenis zichtbaar');
// verbruik berekenen met nagemaakte oudere wegingen
await E(()=>{const d=864e5;inventory[0].wh=[{t:Date.now()-20*d,g:20,tare:10,ml:10},{t:Date.now()-10*d,g:15,tare:10,ml:5},{t:Date.now(),g:12.5,tare:10,ml:2.5}];inventory[0].ml=2.5});
const st=await E(()=>whStats(inventory[0]));
ok(Math.abs(st.rate-.375)<.01,'verbruik 0,375 ml/dag: '+JSON.stringify(st));
ok(await E(()=>/^leeg rond/.test(whTag(inventory[0]))),'tag leeg rond: '+await E(()=>whTag(inventory[0])));
await E(()=>{renderInventory()});
ok(await E(()=>/leeg rond/.test($('inv').textContent)),'tag in voorraadlijst');
// bijvullen: stijgend -> nieuwe reeks
await E(()=>{const d=864e5;inventory[0].wh=[{t:Date.now()-20*d,g:20,tare:10,ml:10},{t:Date.now()-10*d,g:12,tare:10,ml:2},{t:Date.now(),g:19,tare:10,ml:9}]});
ok(await E(()=>whStats(inventory[0]).rate===0),'na bijvullen geen onzin-verbruik');
ok(await E(()=>whStats({wh:[{t:1,ml:5}]})===null),'één weging: geen stats');
// liquid
await E(()=>{liquids.length=0;liquids.push({id:7,name:'SF',ml:50,bottle:60,vg:70,nic:0,nt:'freebase',flavors:[],date:today(),cpm:0});ebSave({l:[{id:'g9',s:60,n:1,min:1,t:'Shortfill',w:18}]});v69WlFill();$('lwSel').value='0';$('lwTare').dataset.k='';v69WlCalc();$('lwG').value='60';v69WlCalc();v69WlApply()});
ok(await E(()=>liquids[0].wh&&liquids[0].wh.length===1),'liquid-weging bewaard');
// inventarisronde
await E(()=>{inventory[0].wh=[];inventory[0].ml=9;inventory[1].ml=8;inventory[2].ml=7;ebSave({l:[{id:'g1',s:10,n:0,min:0,t:'Capella aromafles',w:10,nw:1},{id:'g2',s:10,n:0,min:0,t:'TPA aromafles',w:9.5,nw:1}]});switchTab('inv');$('irOrd').value='name';irStart()});
ok(await E(()=>IR.list.length===3&&!!$('irG')),'ronde start, wensen overgeslagen: '+await E(()=>IR.list.length));
ok(await E(()=>/Capella - Mango/.test($('irBox').textContent)),'eerste aroma op naam: '+await E(()=>$('irBox').textContent.slice(0,80)));
ok(await E(()=>/Capella aromafles/.test($('irBox').textContent)),'tarra uit fles-type getoond');
await E(()=>{$('irG').value='17';irLive()});
ok(await E(()=>/Inhoud/.test($('irOut').textContent)&&$('irOut').textContent.indexOf(((17-10)/wgDens(inventory[0])).toFixed(1).replace('.',','))>=0),'live inhoud: '+await E(()=>$('irOut').textContent));
await E(()=>irNext());
ok(await E(()=>IR.i===1&&/Inawera/.test($('irBox').textContent)),'volgende aroma (Inawera)');
ok(await E(()=>$('irT').placeholder==='verplicht'),'tarra verplicht als onbekend');
await E(()=>{$('irG').value='15';$('irT').value='9';irLive();irNext()});
ok(await E(()=>IR.i===2&&/TPA/.test($('irBox').textContent)&&/TPA aromafles/.test($('irBox').textContent)),'TPA: tarra automatisch via merk');
await E(()=>{irSkip()});
ok(await E(()=>IR.sum===1&&/Overzicht van de ronde/.test($('irBox').textContent)),'overzicht na laatste');
ok(await E(()=>document.querySelectorAll('#irBox .irC').length===2),'2 gewogen in overzicht: '+await E(()=>document.querySelectorAll('#irBox .irC').length));
await E(()=>{[...document.querySelectorAll('#irBox .irC')].find(e=>e.dataset.k==='3').checked=false;irApply()});
ok(await E(()=>Math.abs(inventory[0].ml-(17-10)/wgDens(inventory[0]))<.11&&inventory[0].wh.length===1),'toegepast op Capella: '+await E(()=>inventory[0].ml));
ok(await E(()=>inventory[2].ml===7&&!(inventory[2].wh&&inventory[2].wh.length)),'uitgevinkt (Inawera) blijft ongemoeid');
ok(await E(()=>inventory[1].ml===8),'overgeslagen (TPA) ongemoeid');
ok(await E(()=>IR.on===0&&$('irBox').innerHTML===''),'ronde afgesloten');
// stoppen midden in de ronde
await E(()=>{irStart();$('irG').value='15';irLive();irStop()});
ok(await E(()=>/Overzicht/.test($('irBox').textContent)),'stoppen toont overzicht');
await E(()=>irCancel());
ok(errs.length===0,'geen JS-fouten '+errs.join('|'));
console.log(bad?'FAILS '+bad:'OK');await b.close();process.exit(bad?1:0)})();
