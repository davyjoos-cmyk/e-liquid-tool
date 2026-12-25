const {chromium}=require('/opt/npm-tools/node_modules/playwright');
(async()=>{const b=await chromium.launch({executablePath:'/usr/bin/google-chrome',args:['--no-sandbox']});
const p=await b.newPage({viewport:{width:393,height:800}});const errs=[],calls=[];p.on('pageerror',e=>errs.push(e.message));
await p.route('https://api.anthropic.com/**',async rt=>{const rq=rt.request();const cors={'access-control-allow-origin':'*','access-control-allow-headers':'*','access-control-allow-methods':'*'};
 if(rq.method()==='OPTIONS')return rt.fulfill({status:204,headers:cors});const bd=JSON.parse(rq.postData()||'{}');calls.push(bd);
 const u=JSON.stringify(bd.messages),sys=bd.system||'';let t='ok';
 if(/VOORRAAD/.test(sys))t='Je kunt een aardbeienmix maken.';
 else if(/actuele verkoopprijs/.test(u))t='{"1":{"prijs":4.5,"fles_ml":10,"winkel":"TestShop","url":"https://s.example/x"}}';
 else if(/Beoordeel dit e-liquid recept kort/.test(u))t='{"score":7,"samenvatting":"Ziet er goed uit","risicos":["Aroma wat hoog"],"tip":"Minder vanille"}';
 else if(/proeft zijn eigen e-liquid/.test(u))t='Na dag 7 wordt het romiger: steep minstens 10 dagen.';
 else if(/Lees het aroma-flesje/.test(u))t='{"merk":"Capella","naam":"Strawberry Ripe","inhoud_ml":10,"aanbevolen_pct":5}';
 else if(/Geef bekende gegevens over deze e-liquid aroma/.test(u))t='{"1":{"rec":5,"max":8,"steep":7,"src":"x.nl"}}';
 rt.fulfill({status:200,headers:cors,contentType:'application/json',body:JSON.stringify({content:[{type:'text',text:t}],usage:{input_tokens:500,output_tokens:80}})})});
await p.goto('file://'+process.argv[2]);await p.waitForTimeout(1500);await p.evaluate(()=>{try{tourClose()}catch{}});
const png=Buffer.from('iVBORw0KGgoAAAANSUhEUgAAAAIAAAACCAYAAABytg0kAAAAFUlEQVR4nGP8z8Dwn4EIwESMolGFxCsEAN/uAgwmyvBEAAAAAElFTkSuQmCC','base64');
const R={};
await p.evaluate(()=>{$('cqKey').value='sk-ant-TESTKEY';cqSave();inventory.length=0;inventory.push({id:1,name:'Oud aroma',ml:5,size:10,price:0});store('vape_inv_master',inventory);renderInventory()});
// 1 chat
await p.evaluate(async()=>{$('cqChatIn').value='Wat kan ik maken?';await cqChatSend();$('cqChatIn').value='En met room?';await cqChatSend()});
R.chat=await p.evaluate(()=>({n:CQC.h.length,last:CQC.h[CQC.h.length-1].content,log:$('cqChatLog').innerText}));
const chatCalls=calls.filter(c=>/VOORRAAD/.test(c.system||''));R.chat2=chatCalls.length===2&&chatCalls[1].messages.length===3&&/Oud aroma/.test(chatCalls[0].system);
// 4 prijzen
R.price=await p.evaluate(async()=>{await cqPrijzen();const it=inventory[0];return{p:it.price,s:it.pshop,u:it.purl}});
const pc=calls.filter(c=>/actuele verkoopprijs/.test(JSON.stringify(c.messages))).slice(-1)[0];R.web=!!(pc&&pc.tools&&pc.tools[0].name==='web_search');
// 2 auto-aanvullen
R.fill=await p.evaluate(async()=>{$('invName').value='Nieuw aroma';$('invMl').value='10';$('invSize').value='10';$('invPrice').value='3';addInv();await new Promise(r=>setTimeout(r,2200));const it=inventory.find(i=>i.name==='Nieuw aroma');return it&&{rec:it.rec,steep:it.steep}});
// uit
await p.evaluate(()=>{$('cqOFill').checked=false;cqOptSave()});const n0=calls.length;
await p.evaluate(async()=>{$('invName').value='Nog een';$('invMl').value='10';$('invSize').value='10';addInv();await new Promise(r=>setTimeout(r,1800))});
R.fillOff=calls.length===n0;await p.evaluate(()=>{$('cqOFill').checked=true;cqOptSave()});
// 5 check
R.rev=await p.evaluate(async()=>{await cqRev(true);return $('cqRevOut').innerText});
R.revAuto=await p.evaluate(async()=>{$('cqRevOut').textContent='';$('recipeName').value='Testmix';saveRecipeV();await new Promise(r=>setTimeout(r,1800));return $('cqRevOut').innerText});
// 6 tip
R.tip=await p.evaluate(async()=>{steep.length=0;steep.push({id:5,name:'Testmix',start:Date.now()-7*864e5,tm:[]});renderSteep();const d=document.createElement('div');d.innerHTML='<input id="tmD" value="7"><select id="tmR"><option value="4">4</option></select><input id="tmN" value="romig">';document.body.appendChild(d);tmAdd(0);await new Promise(r=>setTimeout(r,1800));d.remove();return{tip:steep[0].tip,panel:/🤖/.test(tmPanel(steep[0],0))}});
// 3 scan
await p.evaluate(()=>{const x=$('gOut');if(!x){const d=document.createElement('div');d.id='gOut';document.body.appendChild(d)}});
const sc=p.evaluate(()=>cqScanFles());await p.waitForSelector('#cqPh2',{state:'attached'});await p.setInputFiles('#cqPh2',[{name:'a.png',mimeType:'image/png',buffer:png}]);await sc;
R.scan=await p.evaluate(()=>{const it=inventory.find(i=>/Strawberry Ripe/.test(i.name));return it&&{rec:it.rec,size:it.size}});
let n=0;const ok=(c,m)=>{if(!c){console.log('FAIL',m,JSON.stringify(R));n++}};
ok(R.chat.n===4&&/aardbei/.test(R.chat.last)&&/Jij/.test(R.chat.log),'chat');ok(R.chat2,'chat met context en geschiedenis');
ok(R.price.p===4.5&&R.price.s==='TestShop'&&/^https/.test(R.price.u)&&R.web,'prijzen met internet');
ok(R.fill&&R.fill.rec===5&&R.fill.steep===7,'nieuw aroma automatisch aangevuld');ok(R.fillOff,'auto-aanvullen uit');
ok(/7\/10/.test(R.rev)&&/Minder vanille/.test(R.rev),'snelle check');ok(/7\/10/.test(R.revAuto),'check na opslaan');
ok(R.tip.tip&&/steep/.test(R.tip.tip)&&R.tip.panel,'proeftip');ok(R.scan&&R.scan.rec===5&&R.scan.size===10,'scan flesje');ok(!errs.length,'fouten '+errs.join(';'));
console.log(n?'FOUT':'ALLES OK');await b.close();process.exit(n?1:0)})();
