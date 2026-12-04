const {chromium}=require('/opt/npm-tools/node_modules/playwright');
(async()=>{const b=await chromium.launch({executablePath:'/usr/bin/google-chrome',args:['--no-sandbox']});
const ctx=await b.newContext({viewport:{width:420,height:900}});const pg=await ctx.newPage();const e=[];pg.on('pageerror',x=>e.push(x.message));
await pg.addInitScript(()=>{window.__sh=[];window.__nt=[];
 Object.defineProperty(navigator,'canShare',{value:()=>true,configurable:true});Object.defineProperty(navigator,'share',{value:async(d)=>{window.__sh.push(d.files[0].name)},configurable:true});
 window.Notification=function(t,o){window.__nt.push(t+'|'+(o&&o.body))};Notification.permission='default';Notification.requestPermission=async()=>{Notification.permission='granted';return 'granted'};});
await pg.goto('file://'+process.argv[2]);await pg.waitForTimeout(500);
const R=await pg.evaluate(async()=>{devs.length=0;podinv.length=0;liquids.length=0;log.length=0;liquids.push({id:1,name:'Mint',ml:30,nic:6,vg:50,nt:'freebase',flavors:[]});log.push({t:Date.now(),ml:100,cost:20,r:{name:'x'}});switchTab('today');const o={};
 $('paName').value='Wenax M2';$('paN').value='2';podAddDev();const A=devs[0],B=devs[1];podSet(A.id,'liq','1');
 // 1. gezondheid
 A.pods=[{t:Date.now()-3*864e5}];store('vape_devs',devs);podRender();o.h1=phScore(A).sc;o.hLine=$('podBody').textContent.includes('Gezondheid pod');
 A.pods=[{t:Date.now()-30*864e5,end:Date.now()-20*864e5,reason:'smaak'},{t:Date.now()-20*864e5,end:Date.now()-11*864e5,reason:'lek'},{t:Date.now()-11*864e5}];
 const h2=phScore(A);o.h2=[h2.sc,h2.note.slice(0,60)];
 // 2. redenen
 $('piN').value='Pod X';$('piQ').value='5';$('piM').value='1';$('piP').value='3';piAdd();const T=podinv[0];A.pods.forEach(p=>{if(p.end)p.type=T.id});
 A.pods.push({t:Date.now()-40*864e5,end:Date.now()-30*864e5,reason:'lek',type:T.id});A.pods.push({t:Date.now()-50*864e5,end:Date.now()-40*864e5,reason:'op',type:T.id});store('vape_devs',devs);podRender();
 o.rs=$('piBody').textContent.replace(/\s+/g,' ').match(/Waarom gestopt:[^⚠]*⚠️[^)]*\)/)?.[0]||$('piBody').textContent.replace(/\s+/g,' ').match(/Waarom gestopt:[^·]*·[^·]*/)?.[0];o.rsCard=$('piBody').textContent.includes('Waarom pods stoppen (4 gewisseld)');
 // 14. nicotine
 A.fills=[];B.fills=[];pfSet(B.id,'podType','');pfAdd(A.id,true);pfAdd(A.id,true);pfAdd(B.id,true);
 const w=wkWin(pfDay0(),Date.now()+1);o.nic=[w.mg,w.unk,A.fills[0].nc];o.nicTxt=$('wkBody').textContent.replace(/\s+/g,' ').match(/Nicotine Vandaag[^.]*\./)?.[0]||$('wkBody').textContent.replace(/\s+/g,' ').slice(0,260);
 // 16/17. trends met historie
 const rnd=n=>Math.floor((Math.sin(n*7.3)+1)*3)+1;A.fills=[];for(let d=0;d<75;d++){for(let k=0;k<rnd(d);k++)A.fills.push({t:Date.now()-d*864e5-k*36e5*(1+k%3),ml:1.5,nc:6})}A.fills.sort((x,y)=>x.t-y.t);store('vape_devs',devs);
 trRender();o.svg=document.querySelectorAll('#trBody svg').length;o.rects=document.querySelectorAll('#trBody svg:first-of-type rect').length;
 trSet('m','kost');o.kost=$('trBody').textContent.includes('gemiddeld');trSet('m','nic');trSet('r','m');o.months=document.querySelectorAll('#trBody svg:first-of-type rect').length;trSet('m','n');
 o.wh=$('trBody').textContent.replace(/\s+/g,' ').match(/Drukste dag:[^]*?u/)?.[0];pfCfg('vape_dgoal','3');trRender();o.goalDays=$('trBody').textContent.includes('boven je dagdoel');
 // 18. meldingen
 o.supp=ntSup();o.offBefore=ntOn();await ntEnable();o.on=ntOn();o.testNt=window.__nt.slice();
 window.__nt.length=0;A.pods=[{t:Date.now()-20*864e5}];store('vape_devs',devs);podLife(A);
 const oh2=Date.prototype.getHours;Date.prototype.getHours=()=>12;const n1=await ntCheck();const n2=await ntCheck();Date.prototype.getHours=oh2;o.checks=[n1,n2,window.__nt.length];o.ntTxt=window.__nt.slice(0,3);
 // stille uren
 const oh=Date.prototype.getHours;Date.prototype.getHours=()=>2;o.quiet=ntQuiet();Date.prototype.getHours=oh;
 const items=ntItems();o.items=items.length;await ntSnap();const c=await caches.open('eliquid-alerts').catch(()=>null);o.snap=c?!!(await c.match('snap')):'nocache';
 ntOff();o.offAfter=ntOn();
 // 20. Drive
 bkDrive();await new Promise(r=>setTimeout(r,200));o.share=window.__sh.slice();
 o.btn=document.body.innerHTML.includes('bkDrive()');
 o.set=Object.keys(backupSettings()).filter(k=>/ntf|ntquiet/.test(k)).length;
 return o});
console.log(JSON.stringify(R,null,1));console.log(e.join('|')||'NO ERRORS');await b.close()})();
