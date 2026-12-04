const {chromium}=require('/opt/npm-tools/node_modules/playwright');
(async()=>{const b=await chromium.launch({executablePath:'/usr/bin/google-chrome',args:['--no-sandbox']});
const pg=await (await b.newContext({viewport:{width:420,height:900}})).newPage();const e=[];pg.on('pageerror',x=>e.push(x.message));
await pg.goto('file://'+process.argv[2]);await pg.waitForTimeout(500);
const R=await pg.evaluate(async()=>{devs.length=0;podinv.length=0;liquids.length=0;switchTab('today');const o={};
 $('paName').value='Wenax M2';$('paN').value='2';podAddDev();const A=devs[0],B=devs[1];
 o.noInv=$('piBody').textContent.slice(0,40);
 // vullingen
 pfAdd(A.id);pfAdd(A.id);pfAdd(B.id);o.fills=[A.fills.length,B.fills.length,A.fills[0].ml];
 o.row=$('podBody').textContent.replace(/\s+/g,' ').match(/Vandaag[^·]*·[^·]*/)[0];
 o.total=$('podBody').textContent.includes('vandaag 3× opgevuld (4,5 ml)');
 pfSet(A.id,'fillMl','2');pfAdd(A.id);o.ml2=A.fills[2].ml;pfUndo(A.id);o.afterUndo=A.fills.length;pfSet(A.id,'fillMl','');o.reset=fillMl(A);
 // voorraad
 $('piN').value='M2 pod 0,8 ohm';$('piQ').value='3';$('piM').value='2';$('piP').value='4.5';piAdd();
 $('piN').value='m2 pod 0,8 OHM';piAdd();o.dup=podinv.length;
 const T=podinv[0];o.inv=[T.name,T.qty,T.min,T.price];
 pfSet(A.id,'podType',T.id);pfSet(B.id,'podType',T.id);o.link=[A.podType==T.id,B.podType==T.id];
 o.low0=podAlerts();
 // wissel A: voorraad 3 -> 2 (=min -> laag)
 A.pods[0].t=Date.now()-5*864e5;store('vape_devs',devs);
 $('pd-'+A.id).value=new Date().toISOString().slice(0,10);podSwap(A.id);
 o.afterSwap=[T.qty,A.pods.length,A.pods[0].inv==T.id,A.pods[1].inv==T.id];o.alert=podAlerts();
 o.days=Math.round(piDays(T));
 // undo van de pod-actie geeft voorraad terug
 podUndo(A.id);o.afterUndo2=[T.qty,A.pods.length];
 // start-teller verbruikt niets
 A.pods=[];podSwap(A.id);o.startNoUse=T.qty;
 // ongedaan-knop (undoDo) herstelt voorraad
 piQty(T.id,5);o.qty8=T.qty;await new Promise(r=>setTimeout(r,5));podSwap(B.id);const q=T.qty;o.q=q;
 const bk=JSON.stringify({d:1});o.snap=undoSnap().includes('podinv');
 undoDo();o.afterUndoDo=podinv[0].qty;
 // backup
 let blobTxt='';const oo=window.outFile;window.outFile=(n,bl)=>{blobTxt=bl;};exportBackup();window.outFile=oo;
 o.backup=(blobTxt&&blobTxt.size>0);
 piSet(podinv[0].id,'qty','7');piSet(podinv[0].id,'price','5');o.set=[podinv[0].qty,podinv[0].price];
 piDel(podinv[0].id);o.del=[podinv.length,devs[0].podType];
 o.html=$('piBody').textContent.slice(0,60);o.dash=typeof renderDash==='function';
 return o});
console.log(JSON.stringify(R,null,1));console.log(e.join('|')||'NO ERRORS');await b.close()})();
