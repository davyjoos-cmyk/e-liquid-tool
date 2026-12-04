const {chromium}=require('/opt/npm-tools/node_modules/playwright');
(async()=>{const b=await chromium.launch({executablePath:'/usr/bin/google-chrome',args:['--no-sandbox']});
const pg=await (await b.newContext({viewport:{width:420,height:900}})).newPage();const e=[];pg.on('pageerror',x=>e.push(x.message));
await pg.goto('file://'+process.argv[2]);await pg.waitForTimeout(500);
const R=await pg.evaluate(async()=>{devs.length=0;liquids.length=0;liquids.push({id:1,name:'Mint',ml:10,nic:0,vg:50,nt:'freebase',flavors:[]});switchTab('today');const o={};
 o.empty=$('podBody').textContent.slice(0,60);
 $('paName').value='Wenax M2';$('paN').value='2';podAddDev();o.devs=devs.map(d=>d.name+':'+(d.pods||[]).length);
 const A=devs[0],B=devs[1];
 // A: pod van 12 dagen oud, levensduur 14 => bijna
 A.pods[0].t=Date.now()-12*864e5;store('vape_devs',devs);podRender();o.sA=podState(A).k;
 A.pods[0].t=Date.now()-15*864e5;o.sA2=podState(A).k;o.alert=podAlerts();
 // vervangen met reden en eerdere datum (10 dagen geleden)
 const d=new Date(Date.now()-1*864e5).toISOString().slice(0,10);$('pd-'+A.id).value=d;$('pr-'+A.id).value='smaak';podSwap(A.id);
 o.afterA={n:A.pods.length,end:!!A.pods[0].end,reason:A.pods[0].reason,cur:podState(A).k,avg:+podAvg(A).toFixed(1)};
 // ongeldige datum (voor start)
 const before=A.pods.length;$('pd-'+A.id).value=new Date(Date.now()-30*864e5).toISOString().slice(0,10);podSwap(A.id);o.blocked=A.pods.length===before;
 // levensduur, prijs, vulling
 podSet(A.id,'life','10');podSet(A.id,'podPrice','3.5');podSet(A.id,'liq','1');o.set=[A.life,A.podPrice,A.liq];
 // B apart houden
 o.B=podState(B).k+':'+(B.pods.length);
 podUndo(A.id);o.undo=A.pods.length+':'+(!A.pods[0].end);
 o.html=$('podBody').textContent.replace(/\s+/g,' ').slice(0,200);
 o.dash=(typeof renderDash==='function');
 return o});
console.log(JSON.stringify(R));console.log(e.join('|')||'NO ERRORS');await b.close()})();
