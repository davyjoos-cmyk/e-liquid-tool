const {chromium}=require('/opt/npm-tools/node_modules/playwright');
(async()=>{const b=await chromium.launch({executablePath:'/usr/bin/google-chrome',args:['--no-sandbox']});
const pg=await (await b.newContext({viewport:{width:390,height:844}})).newPage();const e=[];pg.on('pageerror',x=>e.push(x.message));
await pg.goto('file://'+process.argv[2]);await pg.waitForTimeout(500);
const R=await pg.evaluate(async()=>{const o={},d10=n=>dqD(Date.now()-n*864e5);
 o.max=$('lDate').max===dqMax();
 // liquid terug in tijd
 $('lName2').value='Oud';$('lMl').value='30';$('lDate').value=d10(40);addLiquid();const L=liquids[0];o.liq=[L.name,L.date,dqD(L.t)===d10(40),$('lDate').value===''];
 liqEdit(0);o.editFill=$('lDate').value===d10(40);$('lDate').value=d10(20);addLiquid();o.edit=dqD(liquids[0].t)===d10(20)&&liquids.length>=1;
 const L0=liquids.find(l=>l.name==='Strawberry Bavarian Custard (voorbeeld)');o.oldFmt=L0?dqOf(L0):'-';
 // steep
 $('steepName').value='S';$('steepDays').value='7';$('steepDate').value=d10(10);addSteep();const S=steep[steep.length-1];o.steep=[dqD(S.start)===d10(10),S.notified===true];
 $('steepName').value='S2';$('steepDate').value=d10(2);addSteep();const S2=steep[steep.length-1];o.steep2=[!S2.notified,Math.ceil((steepEnd(S2)-Date.now())/864e5)];
 stDate(steep.indexOf(S2),d10(30));o.stDate=S2.notified===true&&dqD(S2.start)===d10(30);
 stDate(steep.indexOf(S2),'');o.stToday=!S2.notified&&Date.now()-S2.start<5000;
 // mix loggen
 const n0=log.length;$('mixDate').value=d10(15);switchTab('calc');$('recipeName').value='Past mix';deductInventory();const e1=log.find(l=>l.r&&l.r.name==='Past mix');o.mix=[!!e1,e1&&dqD(e1.t)===d10(15),steep.some(s=>s.name==='Past mix'&&dqD(s.start)===d10(15)),liquids.some(l=>l.name==='Past mix'&&dqD(l.t)===d10(15)),$('mixDate').value===''];
 const sl=log.map(l=>l.t);o.sorted=sl.every((t,i)=>!i||sl[i-1]>=t);
 // vulling van eerder
 devs.length=0;switchTab('today');podRender();$('paName').value='W';$('paN').value='1';podAddDev();const dv=devs[0];pfAdd(dv.id,true);
 const pt=new Date(Date.now()-3*864e5);const iso=dqD(pt)+'T08:30';podRender();const inp=$('pp-'+dv.id);o.ppExists=!!inp;inp.value=iso;pfAddPast(dv.id);
 o.fills=[dv.fills.length,dv.fills[0].t<dv.fills[1].t,Math.abs(dv.fills[0].t-new Date(iso).getTime())<1000];
 pfAddPast(dv.id);o.noRepeat=dv.fills.length===2;
 return o});
console.log(JSON.stringify(R));console.log(e.join('|')||'NO ERRORS');await b.close()})();
