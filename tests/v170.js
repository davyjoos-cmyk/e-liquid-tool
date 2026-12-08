const {chromium}=require('/opt/npm-tools/node_modules/playwright');
(async()=>{const b=await chromium.launch({executablePath:'/usr/bin/google-chrome'});let bad=0;const ok=(c,m)=>{if(!c){bad++;console.log('FAIL',m)}};
const errs=[];const p=await (await b.newContext({viewport:{width:393,height:873}})).newPage();p.on('pageerror',e=>errs.push(e.message));
await p.addInitScript(()=>{if(localStorage.getItem('seed'))return;localStorage.setItem('seed','1');
 localStorage.setItem('vape_inv_master',JSON.stringify([{id:1,name:'TPA - Cola',ml:10,size:10,price:4},{id:2,name:'TPA - Vanilla',ml:5,size:10,price:6},{id:3,name:'Capella - Mango',ml:20,size:10,price:5},{id:4,name:'TPA - Citroen',ml:5,size:10,price:2}]));
 localStorage.setItem('vape_saved_recipes',JSON.stringify([
 {id:1,name:'A',targetMl:60,targetNic:3,targetVg:70,nicType:'freebase',flavors:[{name:'TPA - Cola',pct:5},{name:'TPA - Vanilla',pct:2}]},
 {id:2,name:'B',targetMl:60,targetNic:3,targetVg:70,nicType:'freebase',flavors:[{name:'TPA - Cola',pct:5},{name:'TPA - Vanilla',pct:3}]},
 {id:3,name:'C',targetMl:60,targetNic:3,targetVg:70,nicType:'freebase',flavors:[{name:'TPA - Cola',pct:5},{name:'TPA - Citroen',pct:1}]}]));
 localStorage.setItem('vape_liquids',JSON.stringify([]));localStorage.setItem('vape_log','{kapot')});
await p.goto('file://'+process.argv[2]);await p.waitForTimeout(1500);const E=fn=>p.evaluate(fn);
// foutenlogboek: kapotte opslag
ok(await E(()=>ELG.some(x=>x.s==='laden'&&/vape_log/.test(x.m))),'laden-fout gelogd '+await E(()=>JSON.stringify(ELG)));
await E(()=>{const o=Storage.prototype.setItem;Storage.prototype.setItem=function(){throw new Error('vol')};store('vape_x',1);Storage.prototype.setItem=o});
ok(await E(()=>ELG.some(x=>x.s==='opslag'&&/vape_x/.test(x.m))),'opslag-fout gelogd');
// combinaties
const P=await E(()=>fcPairs().map(p=>[p.a,p.b,p.n]));ok(P[0][2]===2&&/Cola/.test(P[0][0]+P[0][1])&&/Vanilla/.test(P[0][0]+P[0][1]),'topcombinatie '+JSON.stringify(P));
await E(()=>{flavors=[{name:'TPA - Cola',pct:5}];renderFlavors()});
const t=await E(()=>$('fcSug').textContent);ok(/Vanilla/.test(t)&&/Citroen/.test(t)&&!/Cola/.test(t.replace('Past vaak erbij',''))&&!/Mango/.test(t),'suggesties '+t);
await E(()=>{[...document.querySelectorAll('#fcSug .chip')].find(c=>/Vanilla/.test(c.textContent)).click()});
ok(await E(()=>flavors.length===2&&flavors[1].name==='TPA - Vanilla'),'toevoegen');
ok(await E(()=>!/Vanilla/.test($('fcSug').textContent)),'al gekozen niet opnieuw');
await E(()=>{flavors=[{name:'Onbekend',pct:5}];renderFlavors()});ok(await E(()=>$('fcSug').textContent===''),'geen suggestie bij onbekend');
await E(()=>switchTab('insights'));await p.waitForTimeout(300);ok(await E(()=>/Favoriete combinaties/.test($('ciOut').textContent)&&/TPA - Cola \+ TPA - Vanilla|TPA - Vanilla \+ TPA - Cola/.test($('ciOut').textContent)),'in inzichten');
// aanmaken
await E(()=>{liquids.length=0;flavors=[{name:'TPA - Cola',pct:5}];renderFlavors();$('recipeName').value='Batch';$('targetMl').value=50;addLiquidFromBatch()});
ok(await E(()=>liquids[0].brand==='TPA'&&liquids[0].name==='Cola'),'nieuwe liquid krijgt merk+naam '+await E(()=>JSON.stringify([liquids[0].brand,liquids[0].name])));
await E(()=>{flavors=[{name:'TPA - Cola',pct:5},{name:'TPA - Vanilla',pct:2}];renderFlavors();$('recipeName').value='Twee';addLiquidFromBatch()});
ok(await E(()=>!liquids[0].brand&&liquids[0].name==='Twee'),'twee aroma\'s: niets');
ok(errs.length===0,'fouten '+errs.join('|'));
console.log('v170:',bad?'FAILS '+bad:'NO ERRORS');await b.close()})();
