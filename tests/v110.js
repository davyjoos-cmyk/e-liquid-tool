const {chromium}=require('/opt/npm-tools/node_modules/playwright');
(async()=>{const b=await chromium.launch({executablePath:'/usr/bin/google-chrome',args:['--no-sandbox']});const pg=await (await b.newContext({viewport:{width:360,height:800}})).newPage();const e=[];pg.on('pageerror',x=>e.push(x.message));
await pg.goto('file://'+process.argv[2]);await pg.waitForTimeout(800);await pg.addStyleTag({content:'#bkBar,#undoBar{display:none!important}'});const F=[],T=(c,m)=>{if(!c)F.push(m)};
const ev=(f,a)=>pg.evaluate(f,a);
// 1 aantal, merk, soort, dubbelcheck
let r=await ev(()=>{liquids.length=0;localStorage.setItem('vape_emptybt',JSON.stringify({l:[{s:60,n:5,min:1}]}));$('lmName').value='Strawberry';$('lmBrand').value='Vampire Vape';$('lmKind').value='ready';$('lmMl').value=60;$('lmB').value=60;$('lmV').value=60;$('lmNic').value=3;$('lmQty').value=3;$('lmRoom').value='Zolder';lmAdd();const a={n:liquids.length,b:liquids[0].brand,rd:liquids[0].ready,eb:ebLoad().l[0].n,ids:new Set(liquids.map(l=>l.id)).size};
$('lmName').value='Strawberry';$('lmBrand').value='Vampire Vape';$('lmKind').value='ready';$('lmB').value=60;$('lmMl').value=60;lmAdd();a.n2=liquids.length;lmAdd();a.n3=liquids.length;return a});
T(r.n===3&&r.b==='Vampire Vape'&&r.rd===true&&r.eb===2&&r.ids===3,'aantal/merk/soort '+JSON.stringify(r));
T(r.n2===3&&r.n3===4,'dubbelcheck vraagt bevestiging '+JSON.stringify(r));
// 2 schatten
r=await ev(()=>{liquids.length=0;$('lmName').value='Est';$('lmB').value=30;$('lmV').value='';lmEstSet(.5);const a={ml:$('lmMl').value,v:$('lmV').value};lmAdd();a.est=liquids[0].est;a.txt=$('liqs').textContent.includes('geschat');a.dis=liquids[0].ml;return a});
T(r.ml==='15'&&r.v==='30'&&r.est===true&&r.txt,'schatten '+JSON.stringify(r));
// 3 opslaan en volgende
r=await ev(()=>{liquids.length=0;$('lmName').value='A1';$('lmBrand').value='X';$('lmB').value=10;$('lmNic').value=6;$('lmVg').value=50;$('lmRoom').value='Kelder';$('lmMl').value=10;lmAddNext();return{n:liquids.length,name:$('lmName').value,b:$('lmB').value,nic:$('lmNic').value,room:$('lmRoom').value,br:$('lmBrand').value,prog:$('lmProg').textContent}});
T(r.n===1&&r.name===''&&r.b==='10'&&r.nic==='6'&&r.room==='Kelder'&&r.br==='X'&&/Totaal: 1/.test(r.prog),'opslaan en volgende '+JSON.stringify(r));
// 4 sjablonen
r=await ev(()=>{$('lmTplN').value='Merk X';v69TplSave();$('lmB').value='';$('lmNic').value=0;$('lmTplSel').value='Merk X';v69TplUse();const a={b:$('lmB').value,nic:$('lmNic').value,room:$('lmRoom').value};$('lmTplSel').value='Merk X';v69TplDel();a.left=Object.keys(v69TplLoad()).length;return a});
T(r.b==='10'&&r.nic==='6'&&r.room==='Kelder'&&r.left===0,'sjabloon '+JSON.stringify(r));
// 5 plakken
r=await ev(()=>{$('lmPaste').value='Merk: Dinner Lady\nLemon Tart\nVG/PG 70/30\n50ml shortfill\n3 mg nic salt';lmPasteGo();return{n:$('lmName').value,br:$('lmBrand').value,vg:$('lmVg').value,nic:$('lmNic').value,b:$('lmB').value,k:$('lmKind').value,nt:LM.nt}});
T(r.n==='Lemon Tart'&&r.br==='Dinner Lady'&&r.vg==='70'&&r.nic==='3'&&r.b==='50'&&r.k==='short'&&r.nt==='salts','plakken '+JSON.stringify(r));
// 6 filters, sorteren, op
r=await ev(()=>{liquids.length=0;const mk=(n,ml,o)=>Object.assign({id:Math.random(),t:Date.now(),date:'x',name:n,ml,nic:3,vg:70,nt:'freebase',flavors:[{name:'a',pct:5}],room:'Z',bottle:60},o);liquids.push(mk('B',40,{}),mk('A',5,{ready:true}),mk('C',20,{kind:'long',nt:'salts'}));renderLiquids();
 const vis=()=>[...$('liqs').children].filter(x=>x.style.display!=='none'&&x.classList.contains('it')).map(x=>x.querySelector('b').textContent);const a={all:vis()};
 V69.soort='ready';renderLiquids();a.ready=vis();V69.soort='';V69.nt='salts';renderLiquids();a.salt=vis();V69.nt='';V69.sort='naam';renderLiquids();a.naam=vis();V69.sort='low';renderLiquids();a.low=vis();V69.sort='';V69.lowOn=1;V69.lowml=10;renderLiquids();a.lowf=vis();V69.lowOn=0;
 V69.compact=1;renderLiquids();a.cls=$('liqs').classList.contains('v69c');V69.compact=0;renderLiquids();a.status=/in gebruik/.test($('liqs').textContent);
 const i=liquids.findIndex(l=>l.name==='B');v69Empty(i);a.op=liquids[i].ml;return a});
T(r.all.length===3&&r.ready.join()==='A'&&r.salt.join()==='C'&&r.naam.join()==='A,B,C'&&r.low.join()==='A,C,B'&&r.lowf.join()==='A'&&r.cls&&r.status&&r.op===0,'filters '+JSON.stringify(r));
// 7 barcode
r=await ev(()=>{liquids[0].bc='999';V69.bc='';scanSt={mode:'liqfind',idx:0};scanDone('999');const a={bc:V69.bc,n:[...$('liqs').children].filter(x=>x.style.display!=='none'&&x.classList.contains('it')).length};scanSt={mode:'liqfind'};scanDone('111');a.unk=V69.bc;a.fld=$('lmBc').value;V69.bc='';renderLiquids();return a});
T(r.bc==='999'&&r.n===1&&r.unk===''&&r.fld==='111','barcode '+JSON.stringify(r));
// 8 wegen
r=await ev(()=>{liquids.length=0;liquids.push({id:1,t:Date.now(),date:'x',name:'W',ml:10,nic:3,vg:100,nt:'freebase',flavors:[],bottle:60,room:'Z'});v69WlFill();$('lwSel').value='0';v69WlCalc();$('lwTare').value=20;$('lwG').value=20+30*1.26;v69WlCalc();const t=$('lwOut').textContent;v69WlTareSave();v69WlApply();return{t,ml:liquids[0].ml,tare:load('vape_bttare',{})[60]}});
T(/30\.0 ml/.test(r.t)&&r.ml===30&&r.tare===20,'liquid wegen '+JSON.stringify(r));
// 9 zelfcontrole
r=await ev(()=>{inventory.length=0;saved.length=0;inventory.push({id:1,name:'Cap - Straw',ml:5,size:30},{id:2,name:'cap straw',ml:1,size:10});saved.push({id:3,name:'R',flavors:[{name:'Onbekend X',pct:5}]});liquids.length=0;steep.length=0;steep.push({id:9,name:'Zonder',days:5,start:Date.now()});const I=scRun();scShow();return{t:I.map(x=>x.t.slice(0,25)),box:$('zcBox').textContent.length}});
T(r.t.some(x=>/Aroma's in recepten/.test(x))&&r.t.some(x=>/Voorraad: aroma's met/.test(x))&&r.t.some(x=>/Steepbatches/.test(x))&&r.box>50,'zelfcontrole '+JSON.stringify(r));
// 10 functiezoeker
r=await ev(()=>{srOpen();$('srQ').value='wegen';srRun('wegen');const t=$('srRes').textContent;const hasFn=/Functies/.test(t)&&/Aroma wegen/.test(t);const el=[...$('srRes').querySelectorAll('.it')].find(x=>/Aroma wegen/.test(x.textContent));el.click();return{hasFn,pane:document.querySelector('.pane.on').id}});
T(r.hasFn&&r.pane==='tab-inv','functiezoeker '+JSON.stringify(r));
// 11 inklappen
r=await ev(()=>{const c=$('laCard'),ch=c.querySelector(':scope>.ch');ch.click();const a={x:c.classList.contains('v69x'),vis:c.querySelector('.v69b').offsetParent===null};v69All(0);a.after=c.classList.contains('v69x');ch.click();ch.click();return a});
T(r.x&&r.vis&&!r.after,'inklappen '+JSON.stringify(r));
T(await ev(()=>document.documentElement.scrollWidth<=360),'geen overflow');
console.log(JSON.stringify(F),e.length?e:'NO ERRORS');await b.close()})();
