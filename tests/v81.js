const {chromium}=require('/opt/npm-tools/node_modules/playwright');
(async()=>{const b=await chromium.launch({executablePath:'/usr/bin/google-chrome',args:['--no-sandbox']});
const pg=await (await b.newContext({viewport:{width:360,height:800}})).newPage();const e=[];pg.on('pageerror',x=>e.push(x.message));pg.on('console',m=>{if(m.type()==='error')e.push('console:'+m.text())});
await pg.goto('file://'+process.argv[2]);await pg.waitForTimeout(500);
const R=await pg.evaluate(async()=>{const o={},T=(c,m)=>{if(!c)(o.FAIL=o.FAIL||[]).push(m)},set=(id,v)=>{$(id).value=v};
 switchTab('gear');gear.length=0;gear.push({id:1,k:'bat',uid:'B1',name:'Samsung 30Q',cdr:15});bcInit();
 T($('bcBat').options.length===2,'batterij-lijst');
 set('bcMat','Kanthal A1');set('bcAwg','28');set('bcId','3');set('bcWr','6');set('bcLeg','0');bcCalc();
 const r=bc.r;T(r&&Math.abs(bc.o.d-0.3211)<.002,'diameter 28AWG '+(bc.o&&bc.o.d));T(r&&r.R>1.0&&r.R<1.25,'R ~1.1 '+(r&&r.R));
 T(/Ω/.test($('bcOut').textContent),'uitvoer');
 // dual halveert
 const R1=r.R;set('bcNc','2');bcCalc();T(Math.abs(bc.r.R-R1/2)<1e-6,'dual parallel');set('bcNc','1');
 // lage weerstand + CDR
 set('bcWr','2');set('bcP','80');set('bcBat','1');bcCalc();T($('bcOut').textContent.includes('Onder 0,1')||$('bcOut').textContent.includes('Heel lage')||bc.r.R>.15,'lage R waarschuwing');
 set('bcAwg','24');set('bcWr','5');set('bcP','100');bcCalc();T($('bcOut').textContent.includes('CDR'),'cdr melding');
 // solve
 set('bcAwg','28');set('bcWr','6');set('bcP','');bcCalc();set('bcTgt','0.5');bcSolve();T($('bcOut').textContent.includes('wraps nodig'),'solve');
 const n=+$('bcOut').textContent.match(/±([\d,]+) wraps/)[1].replace(',','.');set('bcWr',n);bcCalc();T(Math.abs(bc.r.R-.5)<.03,'solve klopt '+bc.r.R);
 // save
 set('bcName','Test build');const g0=gear.length;bcSave();T(gear.length===g0+1&&gear[gear.length-1].k==='rba'&&gear[gear.length-1].ohm>0,'opslaan rba');
 // ohm
 ['ohV','ohA','ohR','ohW'].forEach(i=>set(i,''));set('ohV','3.7');set('ohR','0.5');ohCalc();T(Math.abs(+$('ohA').value-7.4)<.01&&Math.abs(+$('ohW').value-27.38)<.05,'ohm V,R '+$('ohA').value+' '+$('ohW').value);
 ohClear();set('ohW','50');set('ohR','0.8');ohCalc();T(Math.abs(+$('ohV').value-6.325)<.01,'ohm P,R');
 return o});
console.log(JSON.stringify(R),e.length?e:'NO ERRORS');await b.close()})();
