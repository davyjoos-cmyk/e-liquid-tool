const {chromium}=require('/opt/npm-tools/node_modules/playwright');
(async()=>{const b=await chromium.launch({executablePath:'/usr/bin/google-chrome',args:['--no-sandbox']});
const pg=await (await b.newContext({viewport:{width:390,height:844}})).newPage();const e=[];pg.on('pageerror',x=>e.push(x.message));pg.on('console',m=>{if(m.type()==='error')e.push('console:'+m.text())});
await pg.goto('file://'+process.argv[2]);await pg.waitForTimeout(500);
const R=await pg.evaluate(async()=>{const o={},T=(c,m)=>{if(!c)(o.FAIL=o.FAIL||[]).push(m)},set=(id,v)=>{$(id).value=v};
 switchTab('gear');devs.length=0;podinv.length=0;gear.length=0;setups.length=0;liquids.length=0;gzRender();
 const add=(k,f,ms)=>{set('gzK',k);gzFormUI();Object.entries(f).forEach(([i,v])=>set('gzf-'+i,v));Object.entries(ms||{}).forEach(([key,vals])=>document.querySelectorAll(`#gzf-ms-${key} input`).forEach(x=>x.checked=vals.map(String).includes(x.value)));gzAdd()};
 // families
 add('fam',{name:'Vaporesso GTX'});add('fam',{name:'Geekvape B'});const[GTX,GB]=gear.filter(x=>x.k==='fam');T(gear.filter(x=>x.k==='fam').length===2,'fam');
 add('fam',{name:'vaporesso gtx'});T(gzFams().length===2,'dup fam');
 // devices
 add('dev',{name:'Aegis',brand:'Geekvape',model:'Aegis Solo 3',type:'Mod',maxD:'25',bt:'21700',bn:'2',maxW:'200',eff:'90'});
 add('dev',{name:'Solo',type:'Mod',maxD:'24',bt:'18650',bn:'1',maxW:'80'});
 add('dev',{name:'Pod X',type:'Pod',bt:'Intern',maxW:'30'},{fam:[GTX.id]});
 const[A,S1,P]=devs;T(A.maxD===25&&A.bn===2&&A.maxW===200&&A.eff===90&&A.model==='Aegis Solo 3','dev fields');T(P.bn===0&&gzIn(P.fam,GTX.id)&&P.bt==='Intern','pod dev');
 // atomizers
 add('tank',{name:'RTA 24',at:'RTA',dia:'24',dt:'510',ml:'4'},{deck:['single']});add('tank',{name:'Big RDA',at:'RDA',dia:'30',dt:'810'},{deck:['single','dual']});add('tank',{name:'GTX Tank',at:'Tank',dia:'22',dt:'510'},{fam:[GTX.id]});
 const[RTA,RDA,GT]=gear.filter(x=>x.k==='tank');T(RTA.dia===24&&RTA.dt==='510'&&gzIn(RTA.deck,'single')&&RTA.at==='RTA','tank fields');
 // coils + rba
 add('coil',{name:'GTX 0.4',fam:GTX.id,ohm:'0.4',wmin:'40',wmax:'60',qty:'1',min:'2',price:'5',sup:'Vapeshop'});add('coil',{name:'B 0.2',fam:GB.id,ohm:'0.2',wmin:'30',wmax:'70',qty:'3',min:'2',price:'4'});
 add('rba',{name:'Dual clapton',wire:'Ni80',awg:'26',idm:'3',wraps:'6',ohm:'0.3',tcr:'0.00092',deck:'dual',wmin:'50',wmax:'90'});
 const[CG,CB]=gear.filter(x=>x.k==='coil'),RB=gear.find(x=>x.k==='rba');T(CG.wmin===40&&String(CG.fam)===String(GTX.id)&&RB.awg===26&&RB.tcr===0.00092&&RB.idm===3&&RB.wraps===6&&RB.wire==='Ni80','coil/rba fields');
 // batterijen
 add('bat',{name:'P42A',brand:'Molicel',bt:'21700',cdr:'45',ir:'8',qty:'3'});add('bat',{name:'30Q',brand:'Samsung',bt:'18650',cdr:'20',ir:'20',qty:'1'});
 const cells=gear.filter(x=>x.k==='bat'),[M1,M2,M3,Q]=cells;T(cells.length===4&&new Set(cells.map(c=>c.uid)).size===4&&M1.uid==='B-001'&&M1.ir===8&&M1.wr==='ok','bat uid');
 // sets
 const pair=ids=>{document.querySelectorAll('#gzPairL input').forEach(x=>x.checked=ids.map(String).includes(x.value));gzPair()};
 pair([M1.id]);T(!gear.some(x=>x.k==='set'),'1 cel');pair([M1.id,Q.id]);T(!gear.some(x=>x.k==='set'),'verschillend model');
 M1.cyc=5;pair([M1.id,M2.id]);const SET=gear.find(x=>x.k==='set');T(SET&&SET.cells.length===2&&M1.set===SET.id&&M2.cyc===5&&SET.uid==='S-001','set gemaakt');
 pair([M1.id,M3.id]);T(gear.filter(x=>x.k==='set').length===1,'cel al in set');
 // losse cel uit set blokkeren
 gzRender();T(![...$('gbs-'+A.id).options].some(x=>x.value===String(M1.id)),'set cel niet los');
 $('gbs-'+A.id).innerHTML+=`<option value="${M1.id}">x</option>`;$('gbs-'+A.id).value=M1.id;gzBatIn(A.id);T(!M1.in,'losse set-cel geblokkeerd');
 gzDelItem('g',M1.id);T(!!gzGet(M1.id),'cel in set niet verwijderbaar');
 // set toewijzen: past niet in bn1 toestel
 gzRender();$('gbs-'+S1.id).innerHTML+=`<option value="${SET.id}">s</option>`;$('gbs-'+S1.id).value=SET.id;gzBatIn(S1.id);T(!M1.in,'set in bn1 geblokkeerd');
 gzRender();$('gbs-'+A.id).value=SET.id;gzBatIn(A.id);T(String(M1.in)===String(A.id)&&String(M2.in)===String(A.id),'set in bn2');
 // cycli sync
 gzCharge(M2.id);T(M1.cyc===6&&M2.cyc===6,'laad sync cel');gzCharge(SET.id);T(M1.cyc===7&&M2.cyc===7,'laad sync set');gzSet('g:'+M1.id,'cyc','10','n');T(M2.cyc===10,'cyc sync edit');
 gzSet('g:'+M1.id,'cdr','45','n');
 // veiligheid
 o.amps=[gzAmps(150,2,90).toFixed(2),gzAmps(60,1,90).toFixed(2)];T(Math.abs(gzAmps(150,2,90)-150/(3.2*2*.9))<1e-9,'formule');
 A.w=150;T(gzDevSafe(A,150).lv==='ok','veilig ok');T(gzDevSafe(A,300).lv==='bad','veilig bad');T(gzDevSafe(A,250).lv==='warn'||gzDevSafe(A,250).lv==='bad','veilig warn');
 gzDevLive(A.id,'300');T($('gdv-'+A.id).innerHTML.includes('VEILIGHEIDSWAARSCHUWING'),'live rood');gzDevLive(A.id,'100');T(!$('gdv-'+A.id).innerHTML.includes('VEILIGHEIDSWAARSCHUWING'),'live terug');
 gzSet('d:'+A.id,'w','400','n');T(gzAlerts().some(x=>x.includes('CDR')),'alert CDR');gzSet('d:'+A.id,'w','150','n');
 // eff default
 T(gzEff(S1)===90&&gzEff({eff:80})===80,'eff default');
 // setups validatie
 const V=s=>gzVal(s),has=(s,lv,g,txt)=>V(s).some(x=>x.lv===lv&&(!g||x.g===g)&&(!txt||x.t.includes(txt)));
 const base={dev:A.id,st:'act',w:50};
 T(has({...base,at:'g:'+RDA.id},'warn','at','Overhang'),'overhang warn');T(!has({...base,at:'g:'+RTA.id},'warn','at','Overhang'),'geen overhang');
 T(has({...base,at:'g:'+GT.id,coil:CB.id},'err','coil'),'fam mismatch atomizer');T(!has({...base,at:'g:'+GT.id,coil:CG.id},'err','coil'),'fam ok');
 T(has({dev:P.id,st:'act',coil:CB.id},'err','coil','ondersteunt'),'fam mismatch toestel');T(!has({dev:P.id,st:'act',coil:CG.id},'err','coil'),'toestel fam ok');
 T(has({...base,at:'g:'+RTA.id,coil:RB.id},'err','coil','geen dual'),'deck mismatch');T(!has({...base,at:'g:'+RDA.id,coil:RB.id},'err','coil'),'deck ok');
 add('pod',{name:'Pod 0.8',qty:'4',min:'2',price:'3',sup:'Vapeshop'});const PD=podinv[0];
 T(has({dev:P.id,st:'act',at:'p:'+PD.id,coil:RB.id},'err','coil','Pods nemen'),'rba in pod');
 gzTog('p',PD.id,P.id);T(has({dev:A.id,st:'act',at:'p:'+PD.id},'err','at','compatibel'),'pod matrix blok');T(!has({dev:P.id,st:'act',at:'p:'+PD.id},'err','at'),'pod matrix ok');
 T(has({...base,coil:CG.id,w:80},'warn','w','buiten'),'W buiten coil');T(!has({...base,coil:CG.id,w:50},'warn','w'),'W binnen coil');T(has({...base,w:250},'warn','w','hoger'),'W>max');
 T(has({...base,bat:Q.id},'err','bat','nodig'),'1 cel in bn2');T(has({dev:S1.id,st:'act',bat:Q.id},'ok')||!has({dev:S1.id,st:'act',bat:Q.id},'err','bat'),'1 cel in bn1 ok');
 T(has({dev:S1.id,st:'act',bat:SET.id},'err','bat','past niet'),'set in bn1 err');
 T(has({dev:S1.id,st:'act',bat:M3.id},'err','bat','21700'),'21700 in 18650 mod');
 // adapter: 18650 cel in 21700 mod (bn1)
 add('dev',{name:'Mono21',type:'Mod',bt:'21700',bn:'1',maxW:'100'});const M21=devs[3];
 T(has({dev:M21.id,st:'act',bat:Q.id},'err','bat','adapter'),'18650 in 21700 zonder adapter');T(!has({dev:M21.id,st:'act',bat:Q.id,adp:1},'err','bat')&&has({dev:M21.id,st:'act',bat:Q.id,adp:1},'info','bat','adapter'),'met adapter');
 T(has({dev:M21.id,st:'act',bat:M3.id,w:60},'ok','safe')||has({dev:M21.id,st:'act',bat:M3.id,w:60},'info','safe'),'safe ok bij 21700');
 // safety in setup: Solo 18650 cdr20 w60 -> 20.83A
 T(has({dev:S1.id,st:'act',bat:Q.id,w:60},'bad','safe'),'setup rood bij I>CDR');T(has({dev:S1.id,st:'act',bat:Q.id,w:40},'ok','safe'),'setup ok');
 // wrap kapot
 M3.wr='dmg';T(has({dev:M21.id,st:'act',bat:M3.id},'bad','bat','wrap'),'wrap bad');$('gbs-'+M21.id)&&0;gzRender();T(![...$('gbs-'+M21.id).options].some(x=>x.value===String(M3.id)),'wrap kapot niet in lijst');
 $('gbs-'+M21.id).innerHTML+=`<option value="${M3.id}">x</option>`;$('gbs-'+M21.id).value=M3.id;gzBatIn(M21.id);T(!M3.in,'wrap kapot geblokkeerd');M3.wr='ok';
 // opslaan via UI: blokkeren
 gzSbUI();set('gsb-name','Fout');set('gsb-dev',A.id);gzSbUI();set('gsb-bat',Q.id);gzSbUI();const n0=setups.length;gzSbSave();T(setups.length===n0,'ui blokkeert');
 const opt=[...$('gsb-bat').options].find(x=>x.value===String(Q.id));T(opt&&opt.disabled,'ui optie disabled');
 set('gsb-bat',SET.id);set('gsb-at','g:'+RDA.id);gzSbUI();set('gsb-coil',CB.id);set('gsb-w','50');set('gsb-name','Goed');gzSbUI();gzSbSave();
 const SU=setups[0];T(setups.length===1&&SU.name==='Goed'&&SU.bat==SET.id&&SU.st==='act','ui opslaan');T(gzVal(SU).some(x=>x.t.includes('Overhang')),'overhang zichtbaar');
 // bewerken blokkeren
 gzSuSet(SU.id,'at','g:'+GT.id);T(SU.at==='g:'+RDA.id,'edit at blok (coil B)');
 gzSuSet(SU.id,'st','shelf');T(SU.st==='shelf'&&SU.stT>0,'status');gzSuSet(SU.id,'st','maint');T(SU.st==='maint','status maint');gzSuSet(SU.id,'st','act');
 gzSuSet(SU.id,'w','120');T(SU.w===120,'w edit');gzSuLive(SU.id,'300');T($('gsv-'+SU.id).innerHTML.includes('VEILIGHEIDSWAARSCHUWING'),'live setup rood');gzSuSet(SU.id,'w','50');
 // zelfde batterij in 2 actieve setups
 setups.push({id:99,name:'Tweede',dev:A.id,st:'act',bat:SET.id,w:50});T(has(setups[1],'warn','bat','ook in'),'dubbel gebruik');setups.pop();
 // coil swap blokkeert incompatibel
 gzTank(A.id,GT.id);gzRender();T(![...$('gcs-'+A.id).options].some(x=>x.value===String(CB.id)),'coil B niet in lijst (tank fam GTX)');
 $('gcs-'+A.id).innerHTML+=`<option value="${CB.id}">x</option>`;$('gcs-'+A.id).value=CB.id;const c0=(A.coils||[]).length;gzSwap(A.id);T((A.coils||[]).length===c0,'swap geblokkeerd');
 gzTank(A.id,RDA.id);T(gzDevWarn(A).some(x=>x.includes('Overhang')),'dev overhang');gzTank(A.id,'');
 // bestellijst
 const G=gzOrder();T(G.length>=1&&G[0][0]==='Vapeshop','groepering');const vs=G.find(g=>g[0]==='Vapeshop')[1];T(vs.some(x=>x.x.name==='GTX 0.4')&&vs.some(x=>x.x.name==='Pod 0.8'&&false)||vs.some(x=>x.x.name==='GTX 0.4'),'coil in lijst');
 const cl=vs.find(x=>x.x.name==='GTX 0.4');T(cl.q===5&&cl.sum===25,'hoeveelheid/prijs '+(cl&&cl.q));
 PD.qty=1;gzRender();const G2=gzOrder();T(G2.find(g=>g[0]==='Vapeshop')[1].some(x=>x.x.name==='Pod 0.8'),'pod in lijst');
 add('acc',{name:'Oplader',qty:'0',min:'1'});T(gzOrder().some(g=>g[0]===''&&g[1].some(x=>x.x.name==='Oplader'))&&gzOrder().slice(-1)[0][0]==='','zonder leverancier laatst');
 // kosten per ml
 devs[0].coils=[{c:CG.id,t:Date.now()-5*864e5,end:Date.now()-1*864e5}];devs[0].fills=[{t:Date.now()-3*864e5,ml:1.5},{t:Date.now()-2*864e5,ml:1.5}];T(gzCoilMl(CG)>0,'coil ml');T(gzOrder().find(g=>g[0]==='Vapeshop')[1].find(x=>x.x.name==='GTX 0.4').perMl>0,'per ml');
 const h=gzOrdHTML();T(h.includes('per ml')&&h.includes('Vapeshop')&&h.includes('Totaal'),'bestel html');T(gzOrdTxt(0).includes('Vapeshop'),'kopie tekst');
 // dissolve
 gzUnpair(SET.id);T(!!gzGet(SET.id),'eerste tik bevestigt niet');gzUnpair(SET.id);T(!!gzGet(SET.id),'in toestel blokkeert');gzBatOut(M1.id);T(!M1.in&&!M2.in,'hele set uit');gzUnpair(SET.id);T(!gzGet(SET.id)&&!M1.set,'set ontbonden');
 SU.bat&&(setups.forEach(s=>{if(s.bat==SET.id)delete s.bat}));
 // verwijderen fam
 gzDelItem('g',GTX.id);T(!gzGet(GTX.id)&&!P.fam,'fam delete cascade');T(!CG.fam,'coil fam gewist');
 // migratie
 gear.push({id:555,k:'bat',name:'Oud'});delete M3.uid;gzMig();T(!!gear.find(x=>x.id===555).uid&&!!M3.uid&&M3.uid!==gear.find(x=>x.id===555).uid,'migratie uid');
 // render alle + tab
 switchTab('today');switchTab('gear');T($('gzSu').innerHTML.length>0,'render');
 // undo/backup
 const nS=setups.length,nG=gear.length;gzDelDev(M21.id);undoDo();T(devs.some(d=>d.id===M21.id),'undo dev');
 const snap={gear:JSON.parse(JSON.stringify(gear)),setups:JSON.parse(JSON.stringify(setups)),devices:JSON.parse(JSON.stringify(devs)),podinv:JSON.parse(JSON.stringify(podinv))};setups.length=0;gear.length=0;store('vape_setups',setups);store('vape_gear',gear);
 importBackup({target:{files:[new File([JSON.stringify(snap)],'b.json')]}});await new Promise(r=>setTimeout(r,500));T(gear.length===snap.gear.length&&setups.length===snap.setups.length&&JSON.parse(localStorage.vape_setups).length===snap.setups.length,'import roundtrip');
 const ex=JSON.stringify({gear,setups});T(ex.includes('"setups"'),'export');
 o.counts=[gear.length,setups.length,devs.length];
 return o});
console.log(JSON.stringify(R));console.log(e.join('|')||'NO ERRORS');await pg.screenshot({path:'/tmp/gear2.png'});await b.close()})();
