const {chromium}=require('/opt/npm-tools/node_modules/playwright');
(async()=>{const b=await chromium.launch({executablePath:'/usr/bin/google-chrome',args:['--no-sandbox']});const pg=await (await b.newContext({viewport:{width:390,height:800}})).newPage();const e=[];pg.on('pageerror',x=>e.push(x.message));pg.on('console',m=>{if(m.type()==='error')e.push('console:'+m.text())});
await pg.goto('file://'+process.argv[2]);await pg.waitForTimeout(800);await pg.addStyleTag({content:'#bkBar,#undoBar{display:none!important}'});
const R=await pg.evaluate(async()=>{const F=[],T=(c,m)=>{if(!c)F.push(m)};
 const has=(l,re)=>l.some(x=>re.test(x.t.replace(/<[^>]*>/g,'')));
 // recept-check
 let k=recCheck({targetMl:60,targetNic:3,targetVg:95,nicType:'freebase',flavors:[{name:'Zwaar fruit',pct:2}]});
 T(has(k,/Zeer hoge VG/),'hoge VG');
 k=recCheck({targetMl:60,targetNic:3,targetVg:10,flavors:[]});T(has(k,/Zeer lage VG/),'lage VG');
 k=recCheck({targetMl:60,targetNic:25,targetVg:70,flavors:[]});T(has(k,/EU-limiet/)&&k.some(x=>x.l==='e'),'nicotine >20');
 k=recCheck({targetMl:60,targetNic:15,targetVg:70,nicType:'freebase',flavors:[]});T(has(k,/keel/),'freebase 15');
 k=recCheck({targetMl:60,targetNic:3,targetVg:70,flavors:[{name:'Onbekend X',pct:20},{name:'Onbekend X',pct:1},{name:'Y',pct:-1},{name:'Z',pct:0}]});
 T(has(k,/zeer hoog voor dit type/),'standaardgrens');T(has(k,/twee keer/),'dubbel');T(has(k,/ongeldig/),'negatief');T(has(k,/geen percentage/),'geen pct');T(has(k,/Totaal aroma/),'totaal');
 inventory.push({name:'Test Aroma',ml:10,max:4,rec:2,kind:'aroma'});
 k=recCheck({targetMl:60,targetNic:3,targetVg:70,flavors:[{name:'Test Aroma',pct:5}]});T(has(k,/boven je maximum van 4%/),'eigen max');
 k=recCheck({targetMl:60,targetNic:3,targetVg:70,flavors:[{name:'Test Aroma',pct:5}]},1);T(!has(k,/maximum/),'live sla over (bestaande melding)');
 inventory.pop();
 k=recCheck({targetMl:60,targetNic:3,targetVg:70,flavors:[{name:'Strawberry',pct:5}]});T(!k.length||!has(k,/zeer hoog/),'normaal recept ok');
 // database-check
 saved.push({id:1,name:'Extreem',targetMl:60,targetNic:3,targetVg:99,flavors:[{name:'Q',pct:40}]});switchTab('saved');rcRun();
 T(/Extreem/.test($('rcOut').textContent)&&/met opmerkingen/.test($('rcOut').textContent),'database-check toont recept');saved.pop();
 // flestype
 liquids.push({id:777,name:'T-liq',ml:50,vg:70,nic:3,nt:'freebase',flavors:[]});switchTab('liq');
 const lv=$('lvL');lv.innerHTML='<option value="777">T-liq</option>';lv.value='777';$('lvM').value='mm';lvSel();
 T($('lvBg').style.display!=='none','fleskeuze zichtbaar bij hoogte');
 $('lvBt').value='cg60';$('lvCap').value='';lvBt();
 const h=+$('lvHf').value;T(Math.abs(h-(60/(Math.PI*(30.2*Math.PI/(2*Math.PI)-1)**2/1000)+4))<0.2&&h>60,'hoogte automatisch '+h);
 T(+$('lvCap').value===60,'inhoud automatisch');
 $('lvCap').value='50';lvBt();T(+$('lvHf').value<h,'hoogte volgt inhoud');
 liquids.pop();
 return F});
// herstelpunten
await pg.evaluate(async()=>{window.__t=[]});
const R2=await pg.evaluate(async()=>{const F=[],T=(c,m)=>{if(!c)F.push(m)};
 const idb=indexedDB.deleteDatabase('eliquid_rp');await new Promise(r=>{idb.onsuccess=idb.onerror=idb.onblocked=r});RP.db=null;RP.last=0;
 for(let i=1;i<=7;i++){saved.push({id:5000+i,name:'RP'+i,targetMl:10,targetNic:1,targetVg:70,flavors:[]});store('vape_saved_recipes',saved);await rpSnap('stap '+i,true)}
 const all=await rpAll();T(all.length===5,'max 5 herstelpunten: '+all.length);
 T(all[0].label==='stap 7'&&all[4].label==='stap 3','nieuwste eerst');
 // terugzetten naar stap 3 (bevat RP1..RP3)
 const target=all[4];switchTab('bkp');await rpRender();T(/Terugzetten/.test($('rpList').textContent),'lijst zichtbaar');
 await rpRestore(target.id);await rpRestore(target.id);await new Promise(r=>setTimeout(r,800));
 T(saved.some(x=>x.name==='RP3')&&!saved.some(x=>x.name==='RP4'),'teruggezet: '+saved.filter(x=>/^RP/.test(x.name)).map(x=>x.name));
 T(JSON.parse(localStorage.getItem('vape_saved_recipes')).every(x=>x.name!=='RP4'),'localStorage ook teruggezet');
 return F});
console.log(JSON.stringify(R),JSON.stringify(R2),e.length?e:'NO ERRORS');await b.close()})();
