const {chromium}=require('/opt/npm-tools/node_modules/playwright');
(async()=>{const b=await chromium.launch({executablePath:'/usr/bin/google-chrome'});let bad=0;const ok=(c,m)=>{if(!c){bad++;console.log('FAIL',m)}};
const p=await (await b.newContext({viewport:{width:393,height:873}})).newPage();const errs=[];p.on('pageerror',e=>errs.push(e.message));
await p.goto('file://'+process.argv[2]);await p.waitForTimeout(1500);
// fuzzy
ok(await p.evaluate(()=>fzHit('Capella - Mango','Capela')&&fzHit('Capella - Mango','mangoo')&&!fzHit('Capella - Mango','tabak')&&fzHit('Tropical Kabuki','kabuky')),'fzHit');
await p.evaluate(()=>{inventory.length=0;inventory.push({id:1,name:'Capella - Sweet Strawberry',ml:5,size:10,price:2},{id:2,name:'TPA - Vanilla',ml:5,size:10,price:2});store('vape_inv_master',inventory);invQ='Capela';switchTab('inv');renderInventory()});
ok(await p.evaluate(()=>$('inv').innerText.includes('Sweet Strawberry')&&!$('inv').innerText.includes('Vanilla')),'zoeken met typefout');await p.evaluate(()=>{invQ='';renderInventory()});
// invoerwaarschuwing
await p.evaluate(()=>updInv(0,'500'));ok(await p.evaluate(()=>!!$('oddSheet')),'odd sheet');await p.evaluate(()=>oddAns(0));ok(await p.evaluate(()=>inventory[0].ml)===5,'terugzetten');
await p.evaluate(()=>updInv(0,'8'));ok(await p.evaluate(()=>!$('oddSheet')),'normaal geen vraag');
// inzichten
const t0=Date.now();await p.evaluate(t=>{log.length=0;for(let i=0;i<12;i++)log.push({t:t-i*7*864e5*0.6,ml:30,r:{name:'M',flavors:[{name:'Capella - Sweet Strawberry',pct:6},{name:'TPA - Vanilla Custard',pct:3}]}});store('vape_log',log);switchTab('insights')},t0);
await p.waitForTimeout(500);const x=await p.evaluate(()=>{xiInit();xiDraw();return $('xiBox').innerText});
ok(/Smaakwiel/.test(x)&&/Trends/.test(x)&&/Mix-frequentie/.test(x)&&/Uitgaven per merk/.test(x)&&/Voorraadwaarde/.test(x),'inzichten secties');
ok(await p.evaluate(()=>/\d+%/.test($('xiBox').querySelector('details').innerText)),'wiel percentages');
ok(await p.evaluate(()=>/mixen, gemiddeld/.test($('xiBox').innerText)),'frequentie');
ok(await p.evaluate(()=>/€\d+/.test($('xiBox').innerText)),'uitgaven/waarde');
// zelftest
await p.evaluate(()=>{switchTab('bkp')});await p.evaluate(()=>stRun());await p.waitForTimeout(500);ok(await p.evaluate(()=>/Opslag: schrijven en lezen/.test($('stOut').innerText)&&/✅/.test($('stOut').innerText)),'zelftest');
// A-Z
await p.evaluate(()=>{inventory.length=0;for(let i=0;i<60;i++)inventory.push({id:i+1,name:String.fromCharCode(65+Math.floor(i/3))+'merk - Aroma '+i,ml:5,size:10});store('vape_inv_master',inventory);switchTab('inv');try{grpSet('inv','aroma')}catch{}renderInventory()});
await p.waitForTimeout(1800);const az=await p.evaluate(()=>{const b=document.getElementById('azBar');return b&&getComputedStyle(b).display!=='none'?b.innerText.replace(/\s/g,'').length:0});ok(az>5,'A-Z balk '+az);
ok(errs.length===0,'errs '+errs);console.log(bad?'FOUT':'ALLES OK');await b.close()})();
