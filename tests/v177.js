const {chromium}=require('/opt/npm-tools/node_modules/playwright');
(async()=>{const b=await chromium.launch({executablePath:'/usr/bin/google-chrome'});let bad=0;const ok=(c,m)=>{if(!c){bad++;console.log('FAIL',m)}};
const errs=[];const p=await (await b.newContext({viewport:{width:393,height:873}})).newPage();p.on('pageerror',e=>errs.push(e.message));
await p.goto('file://'+process.argv[2]);await p.waitForTimeout(1500);const E=f=>p.evaluate(f);
await E(()=>{switchTab('inv');ebRender()});
ok(await E(()=>!$('ebMr1')),'paneel standaard dicht');
await E(()=>ebMTog(1));
ok(await E(()=>!!$('ebMr1')&&/Typ de gewichten/.test($('ebMr1').textContent)),'paneel open met uitleg');
await E(()=>ebMIn(1,'16,2 16,4 16,0 16,2'));
ok(await E(()=>/4 flessen/.test($('ebMr1').textContent)&&/16,2 g/.test($('ebMr1').textContent)),'gemiddelde 16,2 van 4: '+await E(()=>$('ebMr1').textContent));
ok(await E(()=>!/Spreiding/.test($('ebMr1').textContent)),'geen waarschuwing bij kleine spreiding');
await E(()=>ebMIn(1,'16,2 16,4 9,1'));
ok(await E(()=>/Spreiding/.test($('ebMr1').textContent)),'waarschuwing bij grote spreiding');
await E(()=>ebMIn(1,'16.2 16.4 16.0'));
await E(()=>ebMUse(1));
ok(await E(()=>ebLoad().l[1].w===16.2),'gemiddelde opgeslagen: '+await E(()=>ebLoad().l[1].w));
ok(await E(()=>!$('ebMr1')),'paneel dicht na gebruiken');
ok(await E(()=>{ebMTog(0);ebMIn(0,'abc');return /Typ de gewichten/.test($('ebMr0').textContent)}),'ongeldige invoer geeft uitleg');
await E(()=>ebMUse(0));ok(await E(()=>!(ebLoad().l[0].w>0)),'niets opgeslagen bij lege invoer');

// tekeningen
await E(()=>{ebSave({l:[{s:30,n:1,min:1,t:'Chubby Gorilla Unicorn V3',w:9.1},{s:30,n:1,min:1,t:'Chubby Gorilla Stubby'},{s:120,n:1,min:1,t:'Shortfill-fles (kegeldop)'},{s:180,n:1,min:1,t:'Slanke PET-fles (draaidop)'},{s:10,n:1,min:1,t:'Glas druppelflesje'},{s:60,n:1,min:1}]});ebRender()});
ok(await E(()=>$('ebBox').querySelectorAll('svg').length===6),'tekening per rij');
ok(await E(()=>['unicorn','stubby','kegel','slank','glas','unicorn'].join()===ebLoad().l.map(x=>ebStyle(x.t)).join()),'stijl uit type: '+await E(()=>ebLoad().l.map(x=>ebStyle(x.t)).join()));
ok(await E(()=>new Set([...$('ebBox').querySelectorAll('svg')].map(s=>s.innerHTML)).size>=5),'tekeningen verschillen');
await E(()=>{switchTab('calc');$('fEb').value='0';ebPick()});
ok(await E(()=>!!$('ebPic').querySelector('svg')&&/9,1 g/.test($('ebPic').textContent)),'tekening bij het wegen');

// flesjes per merk + tarra bij aroma wegen
await E(()=>{inventory.length=0;inventory.push({id:901,name:'Capella - Mango',ml:8,size:10,price:2},{id:902,name:'TPA - Vanilla',ml:5,size:15,price:2},{id:903,name:'Inawera - Kiwi',ml:10,size:10},{id:904,name:'Capella - Cola',ml:10,size:10},{id:905,name:'Wens - Iets',ml:0,size:10,wish:true});store('vape_inv_master',inventory);ebSave({l:[{s:10,n:4,min:2}]});ebRender();ebBrands()});
ok(await E(()=>{const t=ebLoad().l.map(x=>x.s+'|'+(x.t||'')).sort().join(';');return t==='10|;10|Capella aromafles;10|Inawera aromafles;15|TPA aromafles'}),'per merk en maat aangemaakt, wens-aroma overgeslagen: '+await E(()=>ebLoad().l.map(x=>x.s+'|'+x.t).join(';')));
await E(()=>ebBrands());
ok(await E(()=>ebLoad().l.length===4),'niet dubbel');
ok(await E(()=>ebLoad().l.filter(x=>x.nw).every(x=>x.n===0&&x.nw===1))&&await E(()=>!/Capella|Inawera|TPA/.test($('ebWarn').textContent)),'geen waarschuwing/bestellijst voor aroma-flesjes');
await E(()=>{const o=ebLoad();o.l.find(x=>x.t==='Capella aromafles').w=11.4;ebSave(o);ebRender()});
ok(await E(()=>[...$('wgEb').options].some(o=>/Capella aromafles.*11,4 g/.test(o.textContent))),'keuzelijst bij aroma wegen');
await E(()=>{wgFill();$('wgSel').value='0';$('wgTare').dataset.it='';wgCalc()});
ok(await E(()=>+$('wgTare').value===11.4),'tarra automatisch via merk: '+await E(()=>$('wgTare').value));
await E(()=>{$('wgG').value='20.0';wgCalc()});
ok(await E(()=>/Inhoud/.test($('wgOut').textContent)),'inhoud berekend');
await E(()=>{$('wgSel').value='1';$('wgTare').dataset.it='';$('wgTare').value='';wgCalc()});
ok(await E(()=>$('wgTare').value===''),'geen automatische tarra zonder gewicht voor dat merk');
ok(errs.length===0,'fouten '+errs.join('|'));
console.log('v177:',bad?'FAILS '+bad:'NO ERRORS');await b.close()})();
