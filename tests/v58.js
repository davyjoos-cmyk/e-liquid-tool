const {chromium}=require('/opt/npm-tools/node_modules/playwright');
(async()=>{const b=await chromium.launch({executablePath:'/usr/bin/google-chrome',args:['--no-sandbox']});
const ctx=await b.newContext({viewport:{width:400,height:900}});const pg=await ctx.newPage();const e=[];pg.on('pageerror',x=>e.push(x.message));
let mode429=false;const seen=[];
await ctx.route('**/generativelanguage.googleapis.com/**',async route=>{const req=route.request();const body=JSON.parse(req.postData()||'{}');const txt=(body.contents[0].parts[0].text)||'';const hasImg=body.contents[0].parts.length>1;seen.push({url:req.url(),key:req.headers()['x-goog-api-key'],img:hasImg,sys:!!body.systemInstruction});
 if(mode429)return route.fulfill({status:429,contentType:'application/json',body:JSON.stringify({error:{message:'quota'}})});
 let out;
 if(/Beoordeel dit/.test(txt))out={score:7,samenvatting:'Goed dessert.',smaak:'Romig aardbei',sterktes:['Mooie balans'],risicos:['Veel zoet'],verbeteringen:[{tekst:'Minder zoet',aromas:[{naam:'Capella - Sweet Strawberry',procent:3},{naam:'TPA - Bavarian Cream',procent:3},{naam:'Verzonnen - Aroma',procent:1}]}]};
 else if(/Bedenk maximaal 3/.test(txt))out={recepten:[{naam:'Aardbei Room',uitleg:'Klassiek',nicotine_mg:3,vg_procent:70,aromas:[{naam:'Capella - Sweet Strawberry',procent:5},{naam:'TPA - Bavarian Cream',procent:3}]}]};
 else if(/Pas dit recept aan/.test(txt))out={naam:'Salt versie',uitleg:'Sterkte lager',nicotine_mg:10,vg_procent:50,nicotine_type:'salts',aromas:[{naam:'Capella - Sweet Strawberry',procent:6}]};
 else if(/probleem met/.test(txt))out={samenvatting:'Waarschijnlijk te veel zoet',oorzaken:[{oorzaak:'Te hoog percentage',uitleg:'x',oplossing:'Verlaag naar 4%'}],tips:['Laat langer steepen']};
 else if(/namen en een korte/.test(txt))out={namen:['Rode Room','Fluweel','Zomerdessert'],omschrijving:'Romige aardbei.'};
 else if(/patronen/.test(txt))out={patronen:['Je scoort romig hoog'],favoriete_aromas:['TPA - Bavarian Cream'],minder_goed:[],tips:['Probeer meer custard']};
 else if(/Zet dit e-liquid recept/.test(txt)){return route.fulfill({status:200,contentType:'application/json',body:JSON.stringify({candidates:[{content:{parts:[{text:'Strawberry Milkshake\nStrength: 3 mg\nVG/PG: 70/30\nTPA - Strawberry (Ripe): 3%\nTPA - Bavarian Cream: 2%'}]}}]})})}
 else if(/bestelbon/.test(txt)){return route.fulfill({status:200,contentType:'application/json',body:JSON.stringify({candidates:[{content:{parts:[{text:'```\nTPA - Vanilla Swirl; 15; 3,50; 2\n```'}]}}]})})}
 else if(/smaakprofiel/.test(txt))out={'Mystery Aroma':{fruit:0.7,zoet:0.3}};
 else if(/bekende gegevens/.test(txt))out={'TPA - Bavarian Cream':{brand:'TPA',rec:5,max:8,steep:7,use:'DTL',carrier:'PG',cat:'romig',desc:'Zachte room',dk:'bevat',steep2:1},'Capella - Sweet Strawberry':{rec:'abc',cat:'nepcat'}};
 else if(/niet meer/.test(txt))out={alternatieven:[{naam:'TPA - Bavarian Cream',reden:'Romig'},{naam:'Bestaat Niet',reden:'x'}]};
 else out={};
 route.fulfill({status:200,contentType:'application/json',body:JSON.stringify({candidates:[{content:{parts:[{text:JSON.stringify(out)}]}}]})})});
await pg.goto('file://'+process.argv[2]);await pg.waitForTimeout(500);
const w=ms=>pg.waitForTimeout(ms);const R={};
await pg.evaluate(()=>{inventory.length=0;inventory.push({id:1,name:'Capella - Sweet Strawberry',ml:20,size:10,price:4,rate:5},{id:2,name:'TPA - Bavarian Cream',ml:15,size:10,price:4},{id:3,name:'Mystery Aroma',ml:5,size:10,price:3},{id:4,name:'TPA - Strawberry (Ripe)',ml:0,size:10,price:3});
 saved.length=0;saved.push({id:1,name:'Eén',targetMl:60,targetNic:3,targetVg:70,nicType:'freebase',flavors:[{name:'Capella - Sweet Strawberry',pct:6},{name:'TPA - Bavarian Cream',pct:3}]});
 steep.length=0;[1,2,3].forEach(i=>steep.push({id:i,name:'Eén',date:today(),start:Date.now()-5*864e5,days:7,rating:3+i%3,notes:'n'+i}));
 applyR(saved[0]);switchTab('suggest')});await w(300);
// zonder sleutel/toestemming
R.noKey=await pg.evaluate(async()=>{try{await gText('x')}catch(e){return e.message}});
await pg.evaluate(()=>{cfg.key='AIzaTEST';store('vape_cfg',cfg)});
R.noOk=await pg.evaluate(async()=>{try{await gText('x')}catch(e){return e.message}});
await pg.evaluate(()=>{$('gOk').checked=true;gSave()});
const run=async(mode,fn)=>{await pg.evaluate(([m])=>{switchTab('auto');grpSet('auto','ai');gMode=m;gModes()},[mode]);await fn();await w(500)};
await run('review',async()=>{await pg.click('#gIn button.b1')});
R.review=await pg.evaluate(()=>({score:$('gOut').textContent.includes('7/10'),load:!!document.querySelector('#gOut button.b2'),warnUnknown:$('gOut').textContent.includes('niet in voorraad'),foot:$('gOut').textContent.includes('AI-antwoord')}));
await pg.evaluate(()=>gLoad(0));R.loaded=await pg.evaluate(()=>flavors.map(f=>f.name+f.pct).join(',')+'|'+$('recipeName').value);await pg.evaluate(()=>switchTab('suggest'));
await run('idea',async()=>{await pg.fill('#gTxt','aardbei en room');await pg.click('#gIn button.b1')});R.idea=await pg.evaluate(()=>$('gOut').textContent.includes('Aardbei Room'));
await run('adjust',async()=>{await pg.fill('#gTxt','6 mg nicsalt');await pg.click('#gIn button.b1')});await pg.evaluate(()=>gLoad(0));R.adjust=await pg.evaluate(()=>$('targetNic').value+'/'+$('targetVg').value+'/'+nicType);await pg.evaluate(()=>switchTab('suggest'));
await run('fault',async()=>{await pg.fill('#gTxt','bitter');await pg.click('#gIn button.b1')});R.fault=await pg.evaluate(()=>$('gOut').textContent.includes('Verlaag naar 4%'));
await run('name',async()=>{await pg.click('#gIn button.b1')});await pg.evaluate(()=>{gUseName(1);gUseDesc()});R.name=await pg.evaluate(()=>$('recipeName').value+'|'+(recMeta&&recMeta.desc));
await run('notes',async()=>{await pg.click('#gIn button.b1')});R.notes=await pg.evaluate(()=>$('gOut').textContent.includes('romig hoog'));
await run('imp',async()=>{await pg.fill('#gTxt','recept tekst');await pg.click('#gIn button.b1')});await w(400);R.imp=await pg.evaluate(()=>({txt:$('impIn').value.split('\n')[0],rows:imp&&imp.rows.length,name:imp&&imp.name,mg:imp&&imp.mg,vg:imp&&imp.vg,tab:document.querySelector('.pane.on').id}));await pg.evaluate(()=>switchTab('suggest'));
const png=Buffer.from('iVBORw0KGgoAAAANSUhEUgAAAAEAAAABCAYAAAAfFcSJAAAADUlEQVR4nGP4z8BQDwAEgAF/Q2yW3wAAAABJRU5ErkJggg==','base64');
await run('bon',async()=>{await pg.setInputFiles('#gFile',{name:'bon.png',mimeType:'image/png',buffer:png});await pg.click('#gIn button.b1')});await w(600);R.bon=await pg.evaluate(()=>({ord:$('ordIn').value,prev:$('ordPrev').textContent.slice(0,60),img:true}));
R.imgSent=seen.some(x=>x.img);R.keyHeader=seen[0].key==='AIzaTEST';R.sys=seen.every(x=>x.sys);R.model=seen[0].url.includes('gemini-2.5-flash');
// categoriseren
R.cats=await pg.evaluate(async()=>{switchTab('calc');flavors=[{name:'Mystery Aroma',pct:3}];renderFlavors();calculate();await new Promise(r=>setTimeout(r,400));const btn=!!document.querySelector('#radAI button');await gCats();return{btn,cmix:JSON.stringify(inventory.find(i=>i.name==='Mystery Aroma').cmix),ai:inventory.find(i=>i.name==='Mystery Aroma').ai,known:!!catOf('Mystery Aroma')}});
// invullen
R.fill=await pg.evaluate(async()=>{const i=inventory.findIndex(x=>x.name==='TPA - Bavarian Cream');inventory[i].max=10;await gFill([i,inventory.findIndex(x=>x.name==='Capella - Sweet Strawberry')]);const a=inventory[i],c=inventory.find(x=>x.name==='Capella - Sweet Strawberry');return{rec:a.rec,max:a.max,use:a.use,cat:a.cat,steep:a.steep,ai:a.ai,badNum:c.rec,badCat:c.cat,extra:a.steep2}});
// alternatief
R.alt=await pg.evaluate(async()=>{const i=inventory.findIndex(x=>x.name==='TPA - Strawberry (Ripe)');altI=i;renderInventory();await gAlt(i);return $('gAltOut-'+i).textContent.slice(0,80)});
// fout 429
mode429=true;await run('review',async()=>{await pg.evaluate(()=>{applyR(saved[0]);switchTab('suggest')});await w(200);await pg.evaluate(()=>{gMode='review';gModes()});await pg.click('#gIn button.b1')});R.err=await pg.evaluate(()=>$('gOut').textContent.slice(0,90));
// backup bevat geen sleutel/toestemming
R.bk=await pg.evaluate(()=>{const s=backupSettings();return JSON.stringify(s.vape_cfg)});
console.log(JSON.stringify(R));console.log(e.join('|')||'NO ERRORS');await b.close()})();
