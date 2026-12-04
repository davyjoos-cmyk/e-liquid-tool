const {chromium}=require('/opt/npm-tools/node_modules/playwright');
(async()=>{const b=await chromium.launch({executablePath:'/usr/bin/google-chrome',args:['--no-sandbox']});
const pg=await (await b.newContext({viewport:{width:420,height:900}})).newPage();const e=[];pg.on('pageerror',x=>e.push(x.message));
await pg.goto('file://'+process.argv[2]);await pg.waitForTimeout(500);
const R=await pg.evaluate(async()=>{const o={};devs.length=0;podinv.length=0;liquids.length=0;log.length=0;log.push({t:Date.now(),ml:100,cost:20,r:{name:'x'}});switchTab('today');
 $('paName').value='W';$('paN').value='1';podAddDev();const A=devs[0];$('piN').value='T';$('piQ').value='5';$('piM').value='1';$('piP').value='4';piAdd();const T=podinv[0];pfSet(A.id,'podType',T.id);
 // normaal: 3 pods van ~10 dagen
 A.pods=[{t:Date.now()-31*864e5,end:Date.now()-21*864e5,reason:'op',type:T.id},{t:Date.now()-21*864e5,end:Date.now()-11*864e5,reason:'op',type:T.id},{t:Date.now()-11*864e5}];
 const norm={avg:+podAvg(A).toFixed(2),days:Math.round(piDays(T)),cost:+ksCost().podD.toFixed(3)};o.norm=norm;
 // twee keer per ongeluk snel na elkaar op "Pod vervangen" tikken
 await new Promise(r=>setTimeout(r,5));podSwap(A.id);await new Promise(r=>setTimeout(r,5));podSwap(A.id);
 o.afterDouble={pods:A.pods.length,avg:+podAvg(A).toFixed(3),days:piDays(T)==null?null:+piDays(T).toFixed(2),cost:+ksCost().podD.toFixed(2),low:piLow(T),stats:(()=>{const s=piStats(T);return s&&[s.n,+s.days.toFixed(3),s.perDay&&+s.perDay.toFixed(2)]})(),qty:T.qty};
 // voorraad 0: wissel
 T.qty=0;await new Promise(r=>setTimeout(r,5));podSwap(A.id);o.qty0=[T.qty,A.pods.slice(-1)[0].inv==null];
 // undo na verwijderen type
 T.qty=3;await new Promise(r=>setTimeout(r,5));podSwap(A.id);const last=A.pods.slice(-1)[0];o.hasInv=last.inv==T.id;piDel(T.id);podUndo(A.id);o.afterDelUndo=podinv.length;
 // vulling met verwijderde liquid
 A.liq='999';pfAdd(A.id,true);o.fillMissingLiq=A.fills.slice(-1)[0].nc===undefined;
 // ongeldige invoer
 podSet(A.id,'life','0');podSet(A.id,'life','-3');podSet(A.id,'life','abc');o.life=A.life;pfSet(A.id,'lifeMl','-5');o.lifeMl=A.lifeMl;pfSet(A.id,'fillMl','0');o.fillMl=fillMl(A);
 return o});
console.log(JSON.stringify(R,null,1));console.log(e.slice(0,4).join('|')||'NO ERRORS');await b.close()})();
