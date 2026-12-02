const {chromium}=require('/opt/npm-tools/node_modules/playwright');
(async()=>{const b=await chromium.launch({executablePath:'/usr/bin/google-chrome',args:['--no-sandbox']});const pg=await (await b.newContext({viewport:{width:360,height:800}})).newPage();const e=[];pg.on('pageerror',x=>e.push(x.message));pg.on('console',m=>{if(m.type()==='error')e.push('console:'+m.text())});
await pg.goto('file://'+process.argv[2]);await pg.waitForTimeout(800);await pg.addStyleTag({content:'#bkBar,#undoBar{display:none!important}'});const F=[],T=(c,m)=>{if(!c)F.push(m)};
await pg.evaluate(()=>{inventory.length=0;inventory.push({name:'Capella - Sweet Strawberry',ml:20,size:30,price:6,rec:6,room:'Kelder',case:'A'},{name:'TPA - Bavarian Cream',ml:2,size:10,price:4},{name:'FA - Vanilla',ml:0,size:10,price:3,wish:true,shop:'Foodello'});liquids.length=0;liquids.push({id:1,t:Date.now(),date:'x',name:'Custard 1',ml:30,nic:3,vg:70,nt:'freebase',flavors:[{name:'A',pct:5}],cpm:0});saved.length=0;saved.push({id:5,name:'Mijn recept',targetMl:60,targetNic:3,targetVg:70,nicType:'freebase',flavors:[{name:'A',pct:5}]});devs.length=0;gear.length=0;podinv.length=0;disp.length=0;podinv.push({id:9,name:'Wenax pods',qty:1,min:2,price:8})});
T(await pg.evaluate(()=>document.querySelectorAll('#nav button').length===12),'12 knoppen (11 tabs + volgorde)');
await pg.evaluate(()=>switchTab('rep'));await pg.waitForTimeout(300);
T(await pg.evaluate(()=>$('tab-rep').classList.contains('on')&&!!$('repSheet').textContent.includes('Aromavoorraad')),'rapport zichtbaar');
const t=await pg.evaluate(()=>$('repSheet').textContent);
T(/Capella - Sweet Strawberry/.test(t)&&/TPA - Bavarian Cream/.test(t)&&!/FA - Vanilla/.test(t),'aroma-lijst zonder wishlist '+t.slice(0,120));
T(/Wenax pods/.test(t)&&/Hardware/.test(t),'hardware');
T(/Samenvatting/.test(t),'samenvatting');
// filter laag
await pg.evaluate(()=>{repSetF('aroma','stock','low');repRender()});
let t2=await pg.evaluate(()=>$('repSheet').textContent);T(/TPA - Bavarian Cream/.test(t2)&&!/Capella - Sweet/.test(t2),'filter bijna op');
// bestellijst
await pg.evaluate(()=>repPreset(1));t2=await pg.evaluate(()=>$('repSheet').textContent);T(/Bestellijst/.test(t2)&&/FA - Vanilla/.test(t2)&&/Foodello/.test(t2)&&/Wenax pods/.test(t2)&&/TPA - Bavarian/.test(t2),'bestellijst '+t2.slice(0,200));
// alles + paginas
await pg.evaluate(()=>{repPreset(5);REP.pb=true;repRender()});
const info=await pg.evaluate(()=>$('repInfo').textContent);T(/≈ \d+ pagina/.test(info),'pagina-info '+info);
const n1=+/\d+/.exec(info)[0];T(n1>=3,'nieuwe pagina per onderdeel geeft meerdere pagina\'s '+info);
// liggend + print
await pg.evaluate(()=>{window.__p=0;window.print=()=>{window.__p++};repOpt('o','l');repPrint()});
const pr=await pg.evaluate(()=>({p:window.__p,css:$('pgStyle').textContent.slice(0,60),pa:$('pa').textContent.length}));
T(pr.p===1&&/A4 landscape/.test(pr.css)&&pr.pa>100,'print '+JSON.stringify(pr));
// tekst
T(await pg.evaluate(()=>/== Aromavoorraad ==/.test(repText())),'tekst');
// geen overflow
T(await pg.evaluate(()=>document.documentElement.scrollWidth<=360),'geen overflow '+await pg.evaluate(()=>document.documentElement.scrollWidth));
// persist
T(await pg.evaluate(()=>JSON.parse(localStorage.getItem('vape_rep')).o==='l'),'bewaard');
console.log(JSON.stringify(F),e.length?e:'NO ERRORS');await b.close()})();
