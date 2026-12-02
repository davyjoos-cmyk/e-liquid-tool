const {chromium}=require('/opt/npm-tools/node_modules/playwright');
(async()=>{const b=await chromium.launch({executablePath:'/usr/bin/google-chrome',args:['--no-sandbox']});const pg=await (await b.newContext({viewport:{width:360,height:800}})).newPage();const e=[];pg.on('pageerror',x=>e.push(x.message));
await pg.goto('file://'+process.argv[2]);await pg.waitForTimeout(800);await pg.addStyleTag({content:'#bkBar,#undoBar{display:none!important}'});const F=[],T=(c,m)=>{if(!c)F.push(m)};const ev=f=>pg.evaluate(f);
await ev(()=>{window.confirm=()=>true;saved.length=0;inventory.length=0;
 inventory.push({id:1,name:'Aardbei',ml:30,size:30,price:3,fl:[{id:11,size:10,ml:10,price:3,buy:Date.now()-200*864e5},{id:12,size:10,ml:10,price:4,buy:Date.now()-20*864e5}]},{id:2,name:'Room',ml:20,size:30,price:6},{id:3,name:'Vanille',ml:0,size:10,price:2},{id:4,name:'Munt',ml:10});store('vape_inv_master',inventory);
 liquids.length=0;liquids.push({id:1,t:1,date:'x',name:'L1',ml:10,nic:3,vg:50,nt:'freebase',flavors:[{name:'Aardbei',pct:5},{name:'Kokos',pct:2}]},{id:2,t:2,date:'x',name:'L2',ml:10,nic:3,vg:50,nt:'freebase',flavors:[{name:'Aardbei',pct:6},{name:'Kokos',pct:3},{name:'Room',pct:2}]});svLiq();
 saved.push({id:1,name:'Aardbeiroom',targetMl:60,targetNic:3,targetVg:70,nicType:'freebase',fav:true,flavors:[{name:'Aardbei',pct:6},{name:'Room',pct:3}]},{id:2,name:'Vanillecake',targetMl:60,targetNic:3,targetVg:70,nicType:'freebase',flavors:[{name:'Vanille',pct:4},{name:'Room',pct:2}]},{id:3,name:'Muntfris',targetMl:60,targetNic:0,targetVg:50,nicType:'freebase',flavors:[{name:'Munt',pct:20}]});store('vape_saved_recipes',saved);switchTab('saved');renderSaved()});
// 39
let r=await ev(()=>{const t=$('remBody').innerText;return{t,can:remList().filter(x=>!x.miss.length&&x.mx>=5).map(x=>x.r.name)}});
T(JSON.stringify(r.can)==='["Aardbeiroom","Muntfris"]'&&/tot 500 ml/.test(r.t)&&/tot 50 ml/.test(r.t)&&/mist: Vanille/.test(r.t)&&!/Muntfris[\s\S]*mist/.test(r.t.split('Bijna')[1]||''),'restanten '+JSON.stringify(r));
// 36
r=await ev(()=>{loadSaved(0);$('recipeName').value='Aardbeiroom';flavors[0].pct=5;renderFlavors();calculate();saveRecipeV();const x=saved[0];return{n:saved.length,ver:x.ver&&x.ver.length,pct:x.flavors[0].pct,old:x.ver&&x.ver[0].flavors[0].pct,fav:x.fav,btn:!!document.querySelector('#saved button[title=Versies]'),panel:/Versies van/.test($('saved').innerText)}});
T(r.n===3&&r.ver===1&&r.pct===5&&r.old===6&&r.fav===true&&r.btn&&r.panel,'versie '+JSON.stringify(r));
r=await ev(()=>{const same=()=>{saveRecipeV();return saved[0].ver.length};return same()});T(r===1,'zelfde geen nieuwe versie '+r);
r=await ev(()=>{verNote(0,-1,'te zoet');verNote(0,0,'eerste');const d=verDiff(saved[0].ver[0],saved[0]);verRestore(0,0);const x=saved[0];return{d,pct:x.flavors[0].pct,ver:x.ver.length,vn:x.vnote,oldp:x.ver[0].flavors[0].pct,oldn:x.ver[0].note}});
T(/Aardbei 6→5%/.test(r.d)&&r.pct===6&&r.ver===1&&r.vn==='eerste'&&r.oldp===5&&r.oldn==='te zoet','herstel '+JSON.stringify(r));
r=await ev(()=>{$('recipeName').value='Aardbeiroom';window.confirm=()=>false;flavors[0].pct=4;calculate();const n=saved.length;saveRecipeV();window.confirm=()=>true;return saved.length-n});T(r===1,'annuleren = apart recept '+r);
// 40
r=await ev(()=>{switchTab('inv');renderInventory();return $('prBody').innerText});T(/Aardbei/.test(r)&&/0,300\/ml/.test(r)&&/0,400\/ml/.test(r)&&/▲ \+33%/.test(r)&&/🏆/.test(r),'prijs '+r.replace(/\n/g,'|'));
// 41
r=await ev(()=>{EXI='2';exRender();$('exD').value=new Date(Date.now()+30*864e5).toISOString().slice(0,10);exSave();EXI='1';exRender();$('exD').value=new Date(Date.now()-3*864e5).toISOString().slice(0,10);exSave();const t=$('exBody').innerText;return{t,order:inventory.filter(i=>i.exp).map(i=>i.name),st:JSON.parse(localStorage.getItem('vape_inv_master')).filter(i=>i.exp).length}});
T(r.st===2&&/verlopen/.test(r.t)&&r.t.indexOf('Aardbei')<r.t.indexOf('Room',r.t.indexOf('Eerst')),'houdbaar '+JSON.stringify(r));
r=await ev(()=>{EXI='1';exRender();exSave(1);return inventory[0].exp});T(r===undefined,'datum wissen');
// 49
r=await ev(()=>{switchTab('calc');flavors.length=0;flavors.push({name:'Aardbei',pct:5});renderFlavors();const t=$('cmbBox').innerText;const p=cmbPairs(['Aardbei']);return{t,p:p.map(x=>[x.name,x.n,x.pct])}});
T(/Kokos · 2×/.test(r.t)&&/Room · 3×/.test(r.t),'combi '+JSON.stringify(r));
r=await ev(()=>{const p=cmbPairs(['Aardbei']),i=p.findIndex(x=>x.name==='Kokos');cmbAdd(i);return flavors.map(f=>f.name+':'+f.pct).join()});T(/Kokos:2\.5/.test(r)||/Kokos:2/.test(r),'combi toevoegen '+r);
// 50
r=await ev(()=>{switchTab('saved');scEd=0;scMl=10;store('vape_scstep',0.5);const h=scaleBody(saved[0]);return h.replace(/<[^>]*>/g,' ').replace(/\s+/g,' ')});
T(/Afgerond/.test(r)&&/Aardbei 6% 0\.50 ml/.test(r)&&/⚠️/.test(r),'afronden '+r);
r=await ev(()=>{store('vape_scstep',0.05);scMl=100;const h=scaleBody(saved[0]).replace(/<[^>]*>/g,' ').replace(/\s+/g,' ');return h.includes('6,00')||/Aardbei 6% 6\.00 ml/.test(h)||/6\.00 ml/.test(h)});T(r,'afronden fijn');
console.log(JSON.stringify(F),e.length?e:'');console.log(F.length||e.length?'FAIL':'NO ERRORS');await b.close()})();
