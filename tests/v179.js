const {chromium}=require('/opt/npm-tools/node_modules/playwright');
(async()=>{const b=await chromium.launch({executablePath:'/usr/bin/google-chrome'});let bad=0;const ok=(c,m)=>{if(!c){bad++;console.log('FAIL',m)}};
const errs=[];const p=await (await b.newContext({viewport:{width:393,height:873}})).newPage();p.on('pageerror',e=>errs.push(e.message));
await p.goto('file://'+process.argv[2]);await p.waitForTimeout(1800);const E=f=>p.evaluate(f);
const K=(t,sz)=>ebLoad().l.find(x=>x.t===t&&(!sz||x.s===sz)).id;
const SEED=()=>{ebSave({l:[{s:30,n:3,min:1,t:'Chubby Gorilla Unicorn V3',w:11.4},{s:30,n:2,min:1,t:'Glas druppelflesje',w:25},{s:60,n:2,min:1,t:'Shortfill-fles (kegeldop)',w:18.2},{s:10,n:0,min:0,t:'Capella aromafles',w:9.9,nw:1}]});ebRender();lmEbFill();invBtFill()};
await E(SEED);
// --- 2: type kiezen bij toevoegen liquid
ok(await E(()=>!!$('lmEb')&&$('lmEb').options.length===4),'lmEb zonder aromafles: '+await E(()=>$('lmEb').options.length));
await E(()=>{$('lmB').value='60';lmEbAuto()});
ok(await E(()=>$('lmEb').value===ebLoad().l.find(x=>x.t==='Shortfill-fles (kegeldop)').id),'auto bij unieke maat 60: '+await E(()=>$('lmEb').value));
await E(()=>{$('lmB').value='30';$('lmEb').value='';lmEbAuto()});
ok(await E(()=>$('lmEb').value===''),'niet gokken bij 2 types van 30');
await E(()=>{$('lmEb').value=ebLoad().l.find(x=>x.t==='Glas druppelflesje').id;lmEbPick()});
ok(await E(()=>$('lmB').value==='30'),'grootte volgt type');
// liquid toevoegen met type
await E(()=>{liquids.length=0;$('lmName').value='Test Longfill';$('lmMl').value='20';$('lmV').value='20';$('lmNic').value='0';lmEbFill();$('lmEb').value=ebLoad().l.find(x=>x.t==='Glas druppelflesje').id;$('lmB').value='30';lmAdd()});
ok(await E(()=>liquids.length===1&&liquids[0].bt===ebLoad().l.find(x=>x.t==='Glas druppelflesje').id),'bt opgeslagen: '+await E(()=>JSON.stringify(liquids[0]&&liquids[0].bt)));
// --- 3: aftrekken op type
ok(await E(()=>{const o=ebLoad();return o.l[1].n===1&&o.l[0].n===3}),'glas -1, gorilla ongemoeid: '+await E(()=>JSON.stringify(ebLoad().l.map(x=>x.n))));
await E(()=>{const l={bottle:30,ml:30};ebUsed(l)});
ok(await E(()=>ebLoad().l[0].n===2&&ebLoad().l[1].n===1),'zonder type: eerste van maat 30 (met melding)');
ok(await E(()=>/Klopt dat niet/.test(document.getElementById('toast')?document.getElementById('toast').textContent:document.body.textContent)),'melding bij twijfel');
await E(()=>{ebUsed({bottle:60,ml:50})});
ok(await E(()=>ebLoad().l[2].n===1),'unieke maat 60 -1');
// --- 2: liquid bewerken
await E(()=>{switchTab('liq');renderLiquids();LE.open=liquids[0].id;renderLiquids()});
ok(await E(()=>!!$('leEb')&&$('leEb').value===ebLoad().l.find(x=>x.t==='Glas druppelflesje').id),'edit-paneel toont type: '+await E(()=>$('leEb')&&$('leEb').value));
await E(()=>{$('leEb').value=ebLoad().l.find(x=>x.t==='Chubby Gorilla Unicorn V3').id;leSave(0)});
ok(await E(()=>liquids[0].bt===ebLoad().l.find(x=>x.t==='Chubby Gorilla Unicorn V3').id),'type bewerkt');
await E(()=>{LE.open=liquids[0].id;renderLiquids();$('leEb').value='';leSave(0)});
ok(await E(()=>liquids[0].bt===undefined),'type gewist');
// --- 2: aroma toevoegen/bewerken
await E(()=>{inventory.length=0;switchTab('inv');$('invName').value='Capella - Mango';$('invSize').value='10';invBtFill();$('invBt').value=ebLoad().l.find(x=>x.t==='Capella aromafles').id;addInv()});
ok(await E(()=>inventory.length===1&&inventory[0].bt===ebLoad().l.find(x=>x.t==='Capella aromafles').id),'aroma bt via toevoegen: '+await E(()=>JSON.stringify(inventory[0])));
await E(()=>setInvF(0,'bt',ebLoad().l.find(x=>x.t==='Glas druppelflesje').id));ok(await E(()=>inventory[0].bt===ebLoad().l.find(x=>x.t==='Glas druppelflesje').id),'aroma bt via setInvF');
await E(()=>setInvF(0,'bt',''));ok(await E(()=>inventory[0].bt===undefined),'aroma bt gewist');
// --- 1: geometrie gekoppeld aan fleslijst
await E(()=>{bottles.length=0;switchTab('calc');ebFill();const j=ebLoad().l.findIndex(x=>x.t==='Chubby Gorilla Unicorn V3');$('fEb').value=String(j);ebPick();$('fName').value='Unicorn 60';$('fC').value='95';$('fW').value='1';$('fB').value='4';$('fMax').value='60';fSave()});
ok(await E(()=>bottles.length===1&&bottles[0].eb===ebLoad().l.find(x=>x.t==='Chubby Gorilla Unicorn V3').id),'meting gekoppeld: '+await E(()=>JSON.stringify(bottles[0])));
await E(()=>{switchTab('inv');ebRender()});
ok(await E(()=>/Ø 30,2 mm/.test($('ebBox').textContent)&&/wand 1/.test($('ebBox').textContent)),'geometrie zichtbaar: '+await E(()=>$('ebBox').textContent.slice(0,200)));
await E(()=>{$('fC').value='';$('fW').value='';fSave})
await E(()=>{switchTab('calc');ebFill();$('fEb').value='1';ebPick();$('fC').value='';ebMeasure&&0;const j=ebLoad().l.findIndex(x=>x.t==='Chubby Gorilla Unicorn V3');$('fEb').value=String(j);ebPick()});
ok(await E(()=>Math.abs(+$('fC').value-95)<.01&&+$('fT').value===11.4),'kiezen vult afmetingen + gewicht: '+await E(()=>$('fC').value+'|'+$('fT').value));
// --- 4: controle bij wegen
await E(()=>{inventory.length=0;inventory.push({id:501,name:'Capella - Mango',ml:8,size:10,price:2,tare:9.9});switchTab('inv');wgFill();$('wgSel').value='0';$('wgTare').dataset.it='';$('wgTare').value='9.9';$('wgG').value='9.0';wgCalc()});
ok(await E(()=>/niet meer dan de lege fles/.test($('wgOut').textContent)),'waarschuwing volle < lege');
await E(()=>{inventory[0].ml=8;wgApply()});
ok(await E(()=>inventory[0].ml===8),'niet toegepast bij g<=tarra');
await E(()=>{$('wgG').value='60';wgCalc()});
ok(await E(()=>/in een fles van 10 ml/.test($('wgOut').textContent)),'waarschuwing meer dan flesinhoud');
await E(()=>{$('wgG').value='17';wgCalc()});
ok(await E(()=>!/⚠️ (Dat is|De volle)/.test($('wgOut').textContent)),'geen waarschuwing bij normale weging');
await E(()=>{liquids.length=0;liquids.push({id:7,name:'SF',ml:50,bottle:60,vg:70,nic:0,nt:'freebase',flavors:[],date:today(),cpm:0});v69WlFill();$('lwSel').value='0';$('lwTare').dataset.k='';$('lwTare').value='18';$('lwG').value='10';v69WlCalc()});
ok(await E(()=>/niet meer dan de lege fles/.test($('lwOut').textContent)),'liquid: waarschuwing');
await E(()=>{$('lwG').value='';v69WlApply()});
await E(()=>{$('lwG').value='10';v69WlApply()});
ok(await E(()=>liquids[0].ml===50),'liquid: niet toegepast bij g<=tarra');
ok(errs.length===0,'geen JS-fouten '+errs.join('|'));
console.log(bad?'FAILS '+bad:'OK');await b.close();process.exit(bad?1:0)})();
