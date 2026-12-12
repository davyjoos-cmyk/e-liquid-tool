const {chromium}=require('/opt/npm-tools/node_modules/playwright');
(async()=>{const b=await chromium.launch({executablePath:'/usr/bin/google-chrome'});let bad=0;const ok=(c,m)=>{if(!c){bad++;console.log('FAIL',m)}};
const errs=[];const p=await (await b.newContext({viewport:{width:393,height:873}})).newPage();p.on('pageerror',e=>errs.push(e.message));
await p.goto('file://'+process.argv[2]);await p.waitForTimeout(2200);const E=f=>p.evaluate(f);
// instellingenzoeker
await E(()=>{switchTab('bkp');$('stzQ').value='back-up';stzRun()});
let t=await E(()=>$('stzOut').textContent);
ok(await E(()=>document.querySelectorAll('#stzOut button').length>=1),'zoeken op back-up vindt kaarten: '+t.slice(0,150));
ok(await E(()=>[...document.querySelectorAll('#stzOut button')].every(x=>!/Instellingen zoeken/.test(x.textContent))),'zoekkaart zelf staat niet in de resultaten');
await E(()=>{$('stzQ').value='xyzqwv';stzRun()});ok(await E(()=>/Niets gevonden in de instellingen/.test($('stzOut').textContent)&&/Zoek in alle kaarten/.test($('stzOut').textContent)),'niets gevonden met link naar alles');
await E(()=>{$('stzQ').value='a';stzRun()});ok(await E(()=>$('stzOut').innerHTML===''),'te korte zoekterm: niets');
await E(()=>{$('stzQ').value='aroma wegen';stzAll(1)});ok(await E(()=>document.querySelectorAll('#stzOut button').length>=1&&/Wegen|wegen/.test($('stzOut').textContent)),'alles zoeken vindt kaart in ander tabblad: '+await E(()=>$('stzOut').textContent.slice(0,200)));
ok(await E(()=>$('stzAllB').classList.contains('on')),'schakelaar zichtbaar actief');
await E(()=>{document.querySelector('#stzOut button').click()});await p.waitForTimeout(400);
ok(await E(()=>!/bkp/.test((document.querySelector('.pane.on')||{}).id||'')),'tikken op resultaat springt naar het tabblad');
await E(()=>{stzAll(0);switchTab('bkp');$('stzQ').value='aroma wegen';stzRun()});ok(await E(()=>/Niets gevonden/.test($('stzOut').textContent)),'in instellingen alleen: aroma wegen staat daar niet');
// eenvoudige modus
await E(()=>{switchTab('liq');smdSet('on',1)});await p.waitForTimeout(200);
ok(await E(()=>(document.querySelector('.pane.on')||{}).id==='tab-calc'),'huidig tabblad verborgen: terug naar Mixen: '+await E(()=>(document.querySelector('.pane.on')||{}).id));
const vis=await E(()=>['calc','saved','inv','liq','today','insights','rep'].map(t=>getComputedStyle(document.querySelector('#nav button[data-tab="'+t+'"]')).display!=='none'));
ok(JSON.stringify(vis)==='[true,false,true,false,false,false,false]','alleen Mixen en Voorraad: '+JSON.stringify(vis));
await E(()=>smdSet('rec',1));ok(await E(()=>getComputedStyle(document.querySelector('#nav button[data-tab="saved"]')).display!=='none'),'recepten ook tonen');
ok(await E(()=>JSON.parse(localStorage.getItem('vape_simple')).on===1),'modus bewaard');
await E(()=>smdSet('on',0));const vis2=await E(()=>['calc','saved','inv','liq','today','insights','rep'].map(t=>getComputedStyle(document.querySelector('#nav button[data-tab="'+t+'"]')).display!=='none'));
ok(vis2.every(Boolean),'uitzetten toont alles: '+JSON.stringify(vis2));
ok(await E(()=>{switchTab('bkp');return(document.querySelector('.pane.on')||{}).id==='tab-bkp'}),'instellingen blijven bereikbaar');
await E(()=>smdSet('on',1));await E(()=>{switchTab('bkp');smdApply()});ok(await E(()=>(document.querySelector('.pane.on')||{}).id==='tab-bkp'),'in eenvoudige modus blijft Instellingen open');
await E(()=>smdSet('on',0));
// dagboek
await E(()=>{DGB.length=0;switchTab('calc');switchTab('bkp');elAdd('test','Voorbeeldfout');$('dgbTxt').value='  De knop deed niets  ';dgbAdd()});
ok(await E(()=>DGB.length===1&&DGB[0].txt==='De knop deed niets'&&/^8\.\d+\.\d+/.test(DGB[0].v)&&DGB[0].tab==='calc'),'notitie met context: '+await E(()=>JSON.stringify(DGB[0])));
ok(await E(()=>DGB[0].err.includes('Voorbeeldfout')),'laatste fouten meegenomen');
ok(await E(()=>/De knop deed niets/.test($('dgbList').textContent)&&$('dgbTxt').value===''),'lijst toont notitie en veld leeg');
ok(await E(()=>/dagboek \(v8\.\d+\.\d+\)/.test(dgbText())&&/Voorbeeldfout/.test(dgbText())),'tekst voor delen');
await E(()=>{$('dgbTxt').value='  ';dgbAdd()});ok(await E(()=>DGB.length===1),'lege notitie wordt geweigerd');
await E(()=>dgbDel(0));ok(await E(()=>DGB.length===0&&JSON.parse(localStorage.getItem('vape_diary')).length===0),'verwijderen');
ok(await E(()=>!!$('stzCard')&&!!$('smdCard')&&!!$('dgbCard')),'kaarten bestaan');
ok(errs.length===0,'geen JS-fouten '+errs.join('|'));
console.log(bad?'FAILS '+bad:'OK');await b.close();process.exit(bad?1:0)})();
