const {chromium}=require('/opt/npm-tools/node_modules/playwright');
(async()=>{const b=await chromium.launch({executablePath:'/usr/bin/google-chrome',args:['--no-sandbox']});const pg=await (await b.newContext({viewport:{width:390,height:800}})).newPage();const e=[];pg.on('pageerror',x=>e.push(x.message));pg.on('console',m=>{if(m.type()==='error')e.push('console:'+m.text())});
await pg.goto('file://'+process.argv[2]);await pg.waitForTimeout(800);await pg.addStyleTag({content:'#bkBar,#undoBar{display:none!important}'});const F=[],T=(c,m)=>{if(!c)F.push(m)};
await pg.evaluate(()=>{inventory.length=0;inventory.push({name:'Super Aroma',ml:10,size:10,price:5,dens:1.2,dpm:30,fl:['irr','cry'],steep:7,shop:'Foodello'},{name:'Gewoon Aroma',ml:1,size:10,price:3,shop:'Foodello'},{name:'Wens Aroma',ml:0,size:10,price:4,wish:true,shop:'Vape.be'});saved.length=0;flavors.length=0;flavors.push({name:'Super Aroma',pct:0.25},{name:'Gewoon Aroma',pct:5});$('targetMl').value=60;renderFlavors();calculate()});await pg.waitForTimeout(300);
// A: druppels en decimalen
const A=await pg.evaluate(()=>({d:$('fd-0').value,p:$('fp-0').value,step:$('fp-0').step,d1:$('fd-1').value}));
T(A.step==='0.01','step 0.01');T(A.p==='0.25','pct 0.25 '+A.p);T(A.d==='4.5','drops 0.25% van 60 ml x 30 dr/ml = 4.5 dr, kreeg '+A.d);T(A.d1==='60','gewoon aroma 5% x 60 ml x 20 = 60 dr '+A.d1);
await pg.evaluate(()=>{const e=$('fd-0');e.value='9';e.dispatchEvent(new Event('input'))});await pg.waitForTimeout(250);
T(await pg.evaluate(()=>Math.abs(flavors[0].pct-0.5)<1e-9),'9 druppels = 0.5% '+await pg.evaluate(()=>flavors[0].pct));
await pg.evaluate(()=>{const e=$('fp-0');e.value='0.33';e.dispatchEvent(new Event('input'))});await pg.waitForTimeout(250);
T(await pg.evaluate(()=>flavors[0].pct===0.33&&$('fd-0').value==='5.9'),'0.33% blijft 2 decimalen, druppels bijgewerkt '+await pg.evaluate(()=>$('fd-0').value));
T(await pg.evaluate(()=>/dr\)/.test($('res').textContent)||/ dr/.test($('res').textContent)),'druppels in resultaat '+await pg.evaluate(()=>$('res').textContent.slice(0,160)));
T(await pg.evaluate(()=>/1\.2\d* g|0\.40 g|g$/.test($('res').textContent)),'gram in resultaat');
// opslaan/laden
await pg.evaluate(()=>{$('recipeName').value='Drop test';saveRecipe()});T(await pg.evaluate(()=>saved.length===1&&saved[0].flavors[0].pct===0.33),'recept bewaart 0.33');
// B: vlaggen
const W=await pg.evaluate(()=>recCheck(curRecipe(),1).map(x=>x.t).join('|'));T(/Super Aroma/.test(W)&&/irriterend/i.test(W)&&/kristalliseren/i.test(W),'vlaggen waarschuwing '+W);
await pg.evaluate(()=>{switchTab('inv');grpSet('inv','aroma');$('akSel').value='0';akRender()});T(await pg.evaluate(()=>/Mijn waarschuwingen/.test($('akOut').textContent)),'vlaggen-UI');
await pg.evaluate(()=>akFl(0,'col',true));T(await pg.evaluate(()=>inventory[0].fl.includes('col')),'vlag zetten');
// D: pdf + csv
await pg.evaluate(()=>{for(let i=0;i<90;i++)inventory.push({name:'Aroma lijst '+i,ml:i,size:10,price:3,rec:5});repPreset(1);REP.sec.aroma=1;repRender()});
const P=await pg.evaluate(async()=>{const bl=await repPdfBlob();const ab=new Uint8Array(await bl.arrayBuffer());const s=String.fromCharCode(...ab.slice(0,8)),tail=new TextDecoder().decode(ab.slice(-40));const txt=new TextDecoder('latin1').decode(ab);return{size:ab.length,head:s,tail,pages:(txt.match(/\/Type \/Page /g)||[]).length,xref:/startxref\n\d+\n%%EOF$/.test(tail.trim()+'')}});
T(P.head.startsWith('%PDF-1.4')&&P.size>20000&&P.pages>=2&&/%%EOF/.test(P.tail),'pdf '+JSON.stringify(P));
const C=await pg.evaluate(()=>repCsv());T(C.startsWith('﻿')&&/Bestellijst/.test(C)&&/Aromavoorraad/.test(C)&&/;/.test(C),'csv '+C.slice(0,80));
// E: bestellijst
const O=await pg.evaluate(()=>ordText());T(/Foodello:/.test(O)&&/Vape\.be:/.test(O)&&/Wens Aroma/.test(O)&&/Gewoon Aroma/.test(O),'bestellijst groepen '+O);
T(await pg.evaluate(()=>{switchTab('rep');repRender();return /Foodello/.test($('ordTx').value)}),'bestellijst card');
// F: forum
const FT1=await pg.evaluate(()=>{switchTab('saved');ftRender();$('ftSel').value='0';ftFmt('bb');return $('ftTx').value});T(/\[b\]Drop test\[\/b\]/.test(FT1)&&/\[list\]/.test(FT1)&&/0,33%/.test(FT1)&&/Steep: 7 dagen/.test(FT1),'forum bb '+FT1);
T(await pg.evaluate(()=>{ftFmt('md');return /\*\*Drop test\*\*/.test($('ftTx').value)&&/^- /m.test($('ftTx').value)}),'forum md');
// G: auto-backup
const G=await pg.evaluate(async()=>{let n=0;window.NAT={ok:true};window.natBkRun=()=>{n++};store('vape_natbk',{on:1,t:Date.now()});BKA.h=bkaState();BKA.t=0;bkaRun();const a=n;liquids.push({id:77,name:'Nieuw',ml:5,nic:0,vg:70,nt:'freebase',flavors:[],date:'x',cpm:0});store('vape_liquids',liquids);bkaRun();const b=n;bkaRun();const c=n;BKA.t=0;liquids.push({id:78,name:'Nieuw2',ml:5,nic:0,vg:70,nt:'freebase',flavors:[],date:'x',cpm:0});bkaRun();return{a,b,c,d:n}});
T(G.a===0&&G.b===1&&G.c===1&&G.d===2,'auto-backup '+JSON.stringify(G));
// C: coil bij toestel
const Cc=await pg.evaluate(()=>{devs.length=0;gear.length=0;const co={id:1,k:'coil',name:'GTX 0.4',qty:3,lf:10};gear.push(co);devs.push({id:5,name:'Mod A',type:'Mod',coils:[{c:1,t:Date.now()-9*864e5}]});const m=hwItems().find(i=>i.cat==='mod');return{coil:m.coil,tag:m.tag}});
T(/GTX 0.4/.test(Cc.coil||'')&&/vervanging/.test(Cc.tag||''),'coil bij toestel '+JSON.stringify(Cc));
T(await pg.evaluate(()=>document.documentElement.scrollWidth<=390),'geen overflow');
console.log(JSON.stringify(F),e.length?e:'NO ERRORS');await b.close()})();
