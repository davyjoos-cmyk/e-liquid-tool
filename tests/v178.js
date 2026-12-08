const {chromium}=require('/opt/npm-tools/node_modules/playwright');
(async()=>{const b=await chromium.launch({executablePath:'/usr/bin/google-chrome'});let bad=0;const ok=(c,m)=>{if(!c){bad++;console.log('FAIL',m)}};
const errs=[];const p=await (await b.newContext({viewport:{width:393,height:873}})).newPage();p.on('pageerror',e=>errs.push(e.message));
await p.goto('file://'+process.argv[2]);await p.waitForTimeout(1500);const E=f=>p.evaluate(f);
// aroma's van meer dan 30 ml krijgen ook een fles per merk
await E(()=>{inventory.length=0;inventory.push({id:911,name:'Capella - Mango',ml:50,size:50,price:2},{id:912,name:'TPA - Vanilla',ml:5,size:10,price:2});ebSave({l:[]});ebBrands()});
ok(await E(()=>ebLoad().l.map(x=>x.s+'|'+x.t).sort().join(';')==='10|TPA aromafles;50|Capella aromafles'),'aromafles 50 ml: '+await E(()=>JSON.stringify(ebLoad().l)));
// aroma onthoudt gekozen fles
await E(()=>{const o=ebLoad();o.l.forEach(x=>x.w=x.s===50?24.5:9.9);o.l.push({s:50,n:0,min:0,t:'Glas pipetflesje',w:60});ebSave(o);ebRender();switchTab('inv');wgFill();$('wgSel').value='0';$('wgTare').dataset.it='';wgCalc()});
ok(await E(()=>+$('wgTare').value===24.5),'auto per merk: '+await E(()=>$('wgTare').value));
await E(()=>{const j=ebLoad().l.findIndex(x=>x.t==='Glas pipetflesje');$('wgEb').value=String(j);wgEbPick()});
ok(await E(()=>+$('wgTare').value===60&&inventory[0].bt===ebLoad().l.find(x=>x.t==='Glas pipetflesje').id),'gekozen fles onthouden: '+await E(()=>inventory[0].bt));
await E(()=>{$('wgTare').dataset.it='';$('wgTare').value='';wgCalc()});
ok(await E(()=>+$('wgTare').value===60),'onthouden fles komt terug');
// liquids: shortfill 60 ml met type
await E(()=>{liquids.length=0;liquids.push({id:7001,name:'Bombo Shortfill',ml:50,bottle:60,vg:70,nic:0,nt:'freebase',flavors:[],date:today(),cpm:0},{id:7002,name:'Longfill X',ml:10,bottle:30,vg:50,nic:0,nt:'freebase',flavors:[],date:today(),cpm:0});ebSave({l:[{s:60,n:1,min:1,t:'Shortfill-fles (kegeldop)',w:18.2},{s:30,n:1,min:1,t:'Chubby Gorilla Unicorn V3',w:11.4},{s:30,n:1,min:1,t:'Glas druppelflesje',w:25}]});ebRender();v69WlFill();$('lwSel').value='0';$('lwTare').dataset.k='';v69WlCalc()});
ok(await E(()=>[...$('lwEb').options].length===4),'keuzelijst liquid wegen: '+await E(()=>$('lwEb').options.length));
ok(await E(()=>+$('lwTare').value===18.2),'tarra auto op grootte 60: '+await E(()=>$('lwTare').value));
await E(()=>{$('lwSel').value='1';$('lwTare').dataset.k='';v69WlCalc()});
ok(await E(()=>$('lwTare').value===''||+$('lwTare').value===0),'twee types van 30 ml: niet gokken: '+await E(()=>$('lwTare').value));
await E(()=>{const j=ebLoad().l.findIndex(x=>x.t==='Chubby Gorilla Unicorn V3');$('lwEb').value=String(j);lwEbPick()});
ok(await E(()=>+$('lwTare').value===11.4&&liquids[1].bt===ebLoad().l.find(x=>x.t==='Chubby Gorilla Unicorn V3').id),'liquid onthoudt type');
await E(()=>{$('lwSel').value='0';v69WlCalc();$('lwSel').value='1';$('lwTare').dataset.k='';v69WlCalc()});
ok(await E(()=>+$('lwTare').value===11.4),'terug naar liquid met gekozen type');
await E(()=>{$('lwG').value='25';v69WlCalc()});
ok(await E(()=>/Inhoud/.test($('lwOut').textContent)),'inhoud berekend');
// big shot-tekening
await E(()=>{ebSave({l:[{s:250,n:1,min:1,t:'Nom Bongo Neo Shot',w:48},{s:200,n:1,min:1,t:'Big Shot-fles (puntdop)',w:41},{s:60,n:1,min:1,t:'Chubby Gorilla Unicorn V3',w:16}]});ebRender()});
ok(await E(()=>ebLoad().l.map(x=>ebStyle(x.t)).join()==='bigshot,bigshot,unicorn'),'stijl bigshot');
ok(await E(()=>$('ebBox').querySelectorAll('svg').length===3&&$('ebBox').querySelectorAll('svg')[0].innerHTML!==$('ebBox').querySelectorAll('svg')[2].innerHTML),'bigshot tekening verschilt');
ok(await E(()=>/Big Shot-fles/.test($('ebTypes').innerHTML)),'type in lijst');
ok(errs.length===0,'geen JS-fouten '+errs.join('|'));
console.log(bad?'FAILS '+bad:'OK');await b.close();process.exit(bad?1:0)})();
