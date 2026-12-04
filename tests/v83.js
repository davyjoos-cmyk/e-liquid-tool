const {chromium}=require('/opt/npm-tools/node_modules/playwright');
(async()=>{const b=await chromium.launch({executablePath:'/usr/bin/google-chrome',args:['--no-sandbox']});
const pg=await (await b.newContext({viewport:{width:360,height:800}})).newPage();const e=[];pg.on('pageerror',x=>e.push(x.message));pg.on('console',m=>{if(m.type()==='error')e.push('console:'+m.text())});
await pg.goto('file://'+process.argv[2]);await pg.waitForTimeout(500);
const R=await pg.evaluate(async()=>{const o={},T=(c,m)=>{if(!c)(o.FAIL=o.FAIL||[]).push(m)},set=(id,v)=>{$(id).value=v},W=()=>$('calcWarn').textContent;
 // --- VG-controle: normale gevallen mogen geen VG-fout geven
 const sc=[['30','3','70',[{name:'Capella - Sweet Strawberry',pct:6}]],['50','6','50',[{name:'TPA - Bavarian Cream',pct:3},{name:'Capella - Sweet Strawberry',pct:5}]],['10','12','80',[]],['100','0','100',[{name:'X',pct:10}]]];
 for(const[ml,nic,vg,fl] of sc){set('targetMl',ml);set('targetNic',nic);set('targetVg',vg);flavors=structuredClone(fl);renderFlavors();calculate();T(!/in plaats van/.test(W()),'vg fout vals alarm '+ml+'/'+nic+'/'+vg+': '+W().slice(0,120))}
 // VG-aroma
 const it=inventory.find(i=>i.name==='Capella - Sweet Strawberry');if(it){it.base='VG';set('targetMl',30);set('targetNic',3);set('targetVg',70);flavors=[{name:it.name,pct:6}];renderFlavors();calculate();T(!/in plaats van/.test(W()),'VG-aroma vals alarm '+W().slice(0,120));it.base='PG'}
 // --- steep schatting
 flavors=[{name:'Onbekend aroma zonder categorie',pct:3}];renderFlavors();calculate();
 flavors=[{name:'TPA - Bavarian Cream',pct:3}];const bc=inventory.find(i=>i.name==='TPA - Bavarian Cream');const old=bc.steep;bc.steep=0;renderFlavors();calculate();T(/Geschatte steep: \d+ dagen/.test(W())||recSteep>0,'steep schatting '+W().slice(0,150));bc.steep=old;
 // --- dichtheid
 const cal=calc();set('dnVG','1.3');set('dnPG','1.04');set('dnNIC','1.1');set('dnFL','1.04');dnSave();T(D.VG===1.3,'dens VG');dnReset();T(D.VG===1.26,'dens reset');
 if(it){it.dens=1.2;flavors=[{name:it.name,pct:6}];set('targetMl',30);renderFlavors();calculate();const a=mixList().find(x=>x.k==='aroma');T(a&&a.d===1.2,'aroma dichtheid in mixList');delete it.dens}
 // --- combineren
 saved.length=0;saved.push({id:1,name:'R1',targetMl:30,targetNic:3,targetVg:70,flavors:[{name:'Capella - Sweet Strawberry',pct:6},{name:'TPA - Bavarian Cream',pct:2}]},{id:2,name:'R2',targetMl:30,targetNic:3,targetVg:70,flavors:[{name:'Capella - Sweet Strawberry',pct:4},{name:'Menthol',pct:1}]});
 switchTab('saved');set('cbA','0');set('cbB','1');set('cbWa','50');set('cbWb','50');set('cbM','meng');cbRun();let m=cbMerge();
 const g=n=>(m.fl.find(f=>f.name===n)||{}).pct;T(Math.abs(g('Capella - Sweet Strawberry')-5)<1e-6&&Math.abs(g('TPA - Bavarian Cream')-1)<1e-6&&Math.abs(g('Menthol')-.5)<1e-6,'combineren mengen '+JSON.stringify(m.fl));
 set('cbM','som');m=cbMerge();T(Math.abs((m.fl.find(f=>f.name==='Capella - Sweet Strawberry')||{}).pct-10)<1e-6,'combineren optellen');
 cbLoad();T(flavors.length===3&&$('recipeName').value.includes('R1 + R2'),'combineren geladen '+$('recipeName').value);
 // --- aroma bijstellen: 30ml 6% -> 8%: x=30*2/92=0.652
 switchTab('inv');set('adV',30);set('adP',6);set('adQ',8);set('adN',3);adCalc();T(/0,65 ml/.test($('adOut').textContent)&&/2,94 mg/.test($('adOut').textContent),'bijstellen '+$('adOut').textContent);
 set('adQ',4);adCalc();T(/15,00 ml/.test($('adOut').textContent),'verdunnen y=30*2/4=15');
 // --- import
 const txt='Mijn Cream\nStrength: 3 mg/ml\nPG/VG: 30/70\nIngredient | %\n---|---\nSweet Strawberry (Capella) | 6\nBavarian Cream (TPA) | 2.5\nOnbekend Ding (XYZ) | 1\nFlavor total: 9.5%';
 let r=imParse(txt);T(r.name==='Mijn Cream'&&r.nic===3&&r.vg===70,'import kop '+JSON.stringify([r.name,r.nic,r.vg]));T(r.fl.length===3,'import 3 aroma '+r.fl.length);T(r.fl[0].name==='Capella - Sweet Strawberry'&&r.fl[0].found,'import match voorraad');T(!r.fl[2].found&&r.fl[2].name==='XYZ - Onbekend Ding','import onbekend');
 r=imParse('4% Banana (TPA)\n2% Vanilla (Capella)');T(r.fl.length===2&&r.fl[0].pct===4,'import 3% formaat');
 r=imParse('Banana (TPA)2\nCream (FA)1.5');T(r.fl.length===2&&r.fl[1].pct===1.5,'import ELR zonder spatie');
 r=imParse('Een grappige tekst zonder recept');T(r.fl.length===0,'import niets');
 switchTab('saved');set('imTxt',txt);imRun();T($('imOut').textContent.includes('Laad'),'import preview');imLoad();T(flavors.length===3&&+$('targetNic').value===3&&+$('targetVg').value===70,'import geladen');
 // --- taart + export
 fxInit();set('fxSel','0');fxShow();T($('fxPie').innerHTML.includes('<svg')&&$('fxPie').textContent.includes('Basis'),'taart');
 T(fxSheetHTML('0').includes('<svg')&&fxSheetHTML('0').includes('Capella')===false||fxSheetHTML('0').includes('Sweet Strawberry'),'blad');
 let pr='';window.print=()=>{pr='y'};fxPdf();T(pr==='y'&&$('pa').innerHTML.includes('svg'),'pdf print');
 let blobOK=false;const oo=window.outFile;window.outFile=async(n,bl)=>{blobOK=/\.xls$/.test(n)&&bl.size>100&&(await bl.text()).includes('Sweet Strawberry')};try{outFile=window.outFile}catch{}fxXls();await new Promise(r=>setTimeout(r,200));T(blobOK,'xls export');
 // --- mixblad kolom + mixlijst cumulatief
 set('fxSel','0');mbRun();T($('pa').innerHTML.includes('Fles leest'),'mixblad fles leest');
 ckOpen();T($('chkOv').textContent.includes('fles leest'),'mixlijst cumulatief');ckUnit('g');T(/fles leest [\d.]+ g/.test($('chkOv').textContent),'cum gram');ckClose();
 return o});
console.log(JSON.stringify(R),e.length?e:'NO ERRORS');await b.close()})();
