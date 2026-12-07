const {chromium}=require('/opt/npm-tools/node_modules/playwright');
(async()=>{const b=await chromium.launch({executablePath:'/usr/bin/google-chrome'});let bad=0;const ok=(c,m)=>{if(!c){bad++;console.log('FAIL',m)}};
const errs=[];const p=await (await b.newContext({viewport:{width:393,height:873}})).newPage();p.on('pageerror',e=>errs.push(e.message));
await p.addInitScript(()=>{if(localStorage.getItem('seed'))return;localStorage.setItem('seed','1');
 localStorage.setItem('vape_inv_master',JSON.stringify([{id:1,name:'TPA - Cola',ml:10,size:10,price:4},{id:2,name:'Capella - X',ml:10,size:10,price:3}]))});
await p.goto('file://'+process.argv[2]);await p.waitForTimeout(1500);const E=fn=>p.evaluate(fn);
// prijsverloop
await E(()=>{setInvF(0,'price','3.2')});await E(()=>{setInvF(0,'price','3.2')});
let ph=await E(()=>inventory[0].ph);
ok(ph&&ph.length===2&&ph[0].p===4&&ph[1].p===3.2,'verloop via invoer '+JSON.stringify(ph));
await E(()=>psSet(0,{name:'Nom Nomz',rate:1.15,cur:'£'},{u:'x'},2.5,'10ml'));
ph=await E(()=>inventory[0].ph);ok(ph.length===3&&ph[2].s==='Nom Nomz'&&ph[2].p===2.88,'verloop via winkel '+JSON.stringify(ph[2]));
const h=await E(()=>phHTML(inventory[0]));ok(/Prijsverloop/.test(h)&&/▼/.test(h)&&/Nom Nomz/.test(h),'weergave '+h.slice(0,120));
ok(await E(()=>phHTML(inventory[1])===''),'geen verloop zonder wijziging');
await E(()=>{editIdx=0;renderInventory()});ok(await E(()=>/Prijsverloop/.test(document.getElementById('psBox-0').parentElement.textContent)),'verloop in editor');
// foutenlogboek
await E(()=>{setTimeout(()=>{throw new Error('testfout één')},0);console.error('console fout twee');Promise.reject(new Error('belofte drie'))});await p.waitForTimeout(400);
const L=await E(()=>ELG.map(x=>x.s+':'+x.m));
ok(L.some(x=>/testfout één/.test(x))&&L.some(x=>/console fout twee/.test(x))&&L.some(x=>/belofte drie/.test(x)),'logt 3 soorten '+JSON.stringify(L));
await E(()=>console.error('dubbel'));await E(()=>console.error('dubbel'));ok(await E(()=>ELG[ELG.length-1].n===2),'dubbele samengevoegd');
for(let i=0;i<60;i++)await E(()=>console.error('x'+Math.random()));ok(await E(()=>ELG.length===50),'maximaal 50');
await E(()=>switchTab('bkp'));await p.waitForTimeout(400);
ok(await E(()=>!!$('elCard')&&/Foutenlogboek/.test($('elCard').textContent)&&$('elOut').querySelectorAll('.sub').length===20),'kaart toont 20');
ok(await E(()=>elTxt().split('\n').length===50),'tekst voor kopiëren');
await E(()=>elClear());ok(await E(()=>ELG.length===0&&/Geen fouten/.test($('elOut').textContent)&&JSON.parse(localStorage.getItem('vape_errlog')).length===0),'wissen');
// knoppen
const sm=await E(()=>{const t=document.createElement('button');t.className='b2 sm';t.textContent='✖';document.body.appendChild(t);const r=t.getBoundingClientRect();return[r.width,r.height]});
ok(sm[1]>=36,'knop minimaal 36px '+JSON.stringify(sm));
ok(errs.filter(e=>!/testfout|belofte/.test(e)).length===0,'onverwachte fouten '+errs.join('|'));
console.log('v165:',bad?'FAILS '+bad:'NO ERRORS');await b.close()})();
