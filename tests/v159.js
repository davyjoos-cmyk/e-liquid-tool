const {chromium}=require('/opt/npm-tools/node_modules/playwright');
(async()=>{const b=await chromium.launch({executablePath:'/usr/bin/google-chrome'});let bad=0;const ok=(c,m)=>{if(!c){bad++;console.log('FAIL',m)}};
const errs=[];const p=await (await b.newContext({viewport:{width:393,height:873}})).newPage();p.on('pageerror',e=>errs.push(e.message));
await p.addInitScript(()=>{if(localStorage.getItem('seed'))return;localStorage.setItem('seed','1');
 localStorage.setItem('vape_inv_master',JSON.stringify([{id:1,name:'TPA - Cola',ml:10,size:10,price:4},{id:2,name:'Capella - Kaal',ml:10,size:10}]));
 localStorage.setItem('vape_liquids',JSON.stringify([{id:5,name:'Mijn mix',ml:30,flavors:[{name:'TPA - Cola',pct:5}],date:'2026-01-01'}]))});
await p.goto('file://'+process.argv[2]);await p.waitForTimeout(1500);const E=fn=>p.evaluate(fn);
// 3 waarschuwing
let w=await E(()=>{NB2.on=true;NB2.share=60;NB2.x=[{t:'salts',mg:20,vg:50,share:70}];const w=[];nbxWarn({nicMl:1,nm:[{ml:1},{ml:1},{ml:1}]},w);return w.map(x=>x[1])});
ok(w.some(t=>/samen 130%/.test(t)),'>100 '+JSON.stringify(w));
w=await E(()=>{NB2.share=60;NB2.x=[{t:'salts',mg:20,vg:50,share:40}];const w=[];nbxWarn({nicMl:1,nm:[{ml:1},{ml:1},{ml:1}]},w);return w.map(x=>x[1])});
ok(w.some(t=>/geen nicotine/.test(t)),'=100 '+JSON.stringify(w));
w=await E(()=>{NB2.share=30;NB2.x=[];const w=[];nbxWarn({nicMl:1,nm:[{ml:1},{ml:1}]},w);return w.map(x=>x[1])});
ok(w.length===0,'30% geen waarschuwing '+JSON.stringify(w));
await E(()=>{NB2.on=false;NB2.x=[]});
// 6 invullen
await E(()=>{GOV.open='Aprice';govRender()});
ok(await E(()=>!!$('gv-Aprice-1')&&!$('gv-Aprice-0')),'invoer alleen bij ontbrekend aroma');
await E(()=>govSet('A','price',1,'4,5'));
ok(await E(()=>inventory[1].price===4.5&&!govData().A.price),'prijs ingevuld en uit lijst');
await E(()=>govSet('A','price',1,'-3'));ok(await E(()=>inventory[1].price===4.5),'ongeldig geweigerd');
await E(()=>govSet('A','use',1,'MTL'));await E(()=>govSet('A','cat',1,'frisdrank'));await E(()=>govSet('A','brand',1,'Capella'));
ok(await E(()=>inventory[1].use==='MTL'&&inventory[1].cat==='frisdrank'&&inventory[1].brand==='Capella'),'select/tekst aroma');
await E(()=>{GOV.open='Lnic';govRender()});ok(await E(()=>!!$('gv-Lnic-0')),'liquid-invoer');
await E(()=>{govSet('L','nic',0,'0');govSet('L','vg',0,'120');govSet('L','vg',0,'70');govSet('L','bottle',0,'60');govSet('L','soort',0,'ready');govSet('L','brand',0,'Eigen');govSet('L','steep',0,'7');govSet('L','nt',0,'salts');govSet('L','desc',0,'lekker');govSet('L','rv',0,'ok')});
const l=await E(()=>({...liquids[0]}));
ok(l.nic===0&&l.vg===70&&l.bottle===60&&l.ready===true&&l.brand==='Eigen'&&l.steepDays===7&&l.nt==='salts'&&l.note==='lekker'&&l.rv==='ok','liquid velden '+JSON.stringify(l));
ok(await E(()=>gLqMissing(liquids[0]).length===0),'liquid volledig '+await E(()=>gLqMissing(liquids[0])));
// 7 samengevoegde kaarten
const ids=['mgWgA','mgWgL','mgRef','mgDisc','mgAna'];
const h=await E(()=>['mgWgA','mgWgL','mgRef','mgDisc','mgAna'].map(i=>{const e=$(i);return e?e.querySelectorAll('.mgin').length:-1}));
ok(JSON.stringify(h)==='[2,2,2,3,2]','hosts '+JSON.stringify(h));
ok(await E(()=>$('mgWgA').contains($('wgCard'))&&$('mgWgL').contains($('lwCard'))&&$('mgDisc').contains($('spfCard'))&&$('mgDisc').contains($('dsCard'))),'kaarten in host');
await E(()=>{srOpen();$('srQ').value='aroma wegen';srRun('aroma wegen')});
ok(await E(()=>{const el=[...$('srRes').querySelectorAll('.it')].find(x=>/Aroma wegen/.test(x.textContent));if(!el)return false;el.click();return true}),'functiezoeker vindt samengevoegde kaart');
await p.waitForTimeout(900);
ok(await E(()=>!$('wgCard').classList.contains('mgh')&&$('wgCard').offsetParent!==null),'tab geselecteerd na zoeken');
ok(errs.length===0,'fouten '+errs.join('|'));
console.log('v159:',bad?'FAILS '+bad:'NO ERRORS');await b.close()})();
