const {chromium}=require('/opt/npm-tools/node_modules/playwright');
(async()=>{const b=await chromium.launch({executablePath:'/usr/bin/google-chrome',args:['--no-sandbox']});
const ctx=await b.newContext({viewport:{width:420,height:900}});const pg=await ctx.newPage();const e=[];pg.on('pageerror',x=>e.push(x.message));
await pg.goto('file://'+process.argv[2]);await pg.waitForTimeout(500);
const R=await pg.evaluate(async()=>{devs.length=0;podinv.length=0;liquids.length=0;log.length=0;liquids.push({id:1,name:'Mint',ml:10,nic:0,vg:50,nt:'freebase',flavors:[]});log.push({t:Date.now(),ml:100,cost:20,r:{name:'x'}});switchTab('today');const o={};
 $('paName').value='Wenax M2';$('paN').value='2';podAddDev();const A=devs[0],B=devs[1];
 podSet(A.id,'liq','1');pfAdd(A.id);pfAdd(A.id);o.liqMl=liquids[0].ml;o.f=A.fills.map(x=>x.dl);
 pfUndo(A.id);o.liqAfterUndo=liquids[0].ml;
 // dagdoel
 pfCfg('vape_dgoal','2');o.goalTxt=$('podBody').textContent.includes('van 2 ml');pfAdd(B.id);const tc=document.querySelector('#toast,.toast');o.toast=(tc?tc.textContent:'').slice(0,160);
 // leeg raken
 liquids[0].ml=1;pfAdd(A.id);o.empty=liquids[0].ml;o.dl=A.fills.slice(-1)[0].dl;
 // verbruik uit vullingen: vullingen over 5 dagen
 A.fills=[];B.fills=[];for(let i=0;i<5;i++){A.fills.push({t:Date.now()-(5-i)*864e5,ml:1.5});A.fills.push({t:Date.now()-(5-i)*864e5+1000,ml:1.5})}
 store('vape_devs',devs);const r=pfRate();o.rate=r&&+r.rate.toFixed(2);
 pfCfg('vape_fillauto',1);o.pDay=price.day;
 // levensduur in ml
 podSet(A.id,'life','14');pfSet(A.id,'lifeMl','5');A.pods[0].t=Date.now()-1*864e5;store('vape_devs',devs);o.stMl=podState(A).k+':'+podState(A).r.toFixed(2);o.alert=podAlerts();
 // voorraad + type + swap + statistiek
 $('piN').value='Pod 0,8';$('piQ').value='3';$('piM').value='1';$('piP').value='4';piAdd();
 $('piN').value='Pod 1,2';$('piQ').value='1';$('piM').value='1';$('piP').value='3';piAdd();
 const T1=podinv[0],T2=podinv[1];pfSet(A.id,'podType',T1.id);pfSet(B.id,'podType',T2.id);
 A.fills=[];A.pods=[{t:Date.now()-10*864e5}];B.pods=[{t:Date.now()-4*864e5}];
 for(let i=0;i<4;i++)A.fills.push({t:Date.now()-(9-i)*864e5,ml:1.5});
 await new Promise(r=>setTimeout(r,5));podSwap(A.id);podSwap(B.id);
 o.types=[A.pods[0].type==T1.id,A.pods[1].type==T1.id,B.pods[0].type==T2.id,T1.qty,T2.qty];
 const st=piStats(T1);o.stat=[st.n,+st.days.toFixed(1),+st.ml.toFixed(1),+st.nf.toFixed(1),+st.perDay.toFixed(2)];
 // slimme drempel (dagen)
 pfCfg('vape_podlead','60');o.lowDays=[piLow(T1),piLow(T2)];pfCfg('vape_podlead','0');o.lowQty=[piLow(T1),piLow(T2)];
 const ord=piOrder();o.order=ord.replace(/\n/g,' | ');o.ordBtn=$('piBody').textContent.includes('Bestellijst kopiëren');
 // kosten en week
 const K=ksCost();o.cost=[+K.podD.toFixed(3),+K.liqD.toFixed(3),+K.tot.toFixed(3)];o.wk=$('wkBody').textContent.replace(/\s+/g,' ').slice(0,200);
 // snel loggen
 const nb=A.fills.length+B.fills.length;qfOpen();o.dlg=!!$('qfDlg');document.querySelector('#qfBody button').click();o.afterQf=A.fills.length+B.fills.length-nb;qfClose();o.closed=!$('qfDlg');
 o.btn=!!$('qf');
 // backup en settings
 o.set=Object.keys(backupSettings()).filter(k=>/podlead|dgoal|fillauto/.test(k)).length;
 // undo/ongedaan zonder fouten
 o.dash=typeof renderDash==='function';
 return o});
console.log(JSON.stringify(R,null,1));
// URL-act
const p2=await ctx.newPage();p2.on('pageerror',x=>e.push('p2 '+x.message));await p2.goto('file://'+process.argv[2]+'?act=fill');await p2.waitForTimeout(300);
const r2=await p2.evaluate(()=>{devs.length=0;devs.push({id:77,name:'Solo',type:'Pod',pods:[{t:Date.now()}]});store('vape_devs',devs);return devs.length});
await p2.goto('file://'+process.argv[2]+'?act=fill');await p2.waitForTimeout(2200);
console.log('act=fill:',JSON.stringify(await p2.evaluate(()=>({n:(devs[0].fills||[]).length,url:location.search}))));
console.log(e.join('|')||'NO ERRORS');await b.close()})();
