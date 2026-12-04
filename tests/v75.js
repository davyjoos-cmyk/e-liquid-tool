const {chromium}=require('/opt/npm-tools/node_modules/playwright');
(async()=>{const b=await chromium.launch({executablePath:'/usr/bin/google-chrome',args:['--no-sandbox']});
const pg=await (await b.newContext({viewport:{width:390,height:844}})).newPage();const e=[];pg.on('pageerror',x=>e.push(x.message));pg.on('console',m=>{if(m.type()==='error')e.push('console:'+m.text())});
await pg.goto('file://'+process.argv[2]);await pg.waitForTimeout(500);
const R=await pg.evaluate(async()=>{const o={},d10=n=>dqD(Date.now()-n*864e5),set=(id,v)=>{$(id).value=v};
 // --- basen
 switchTab('inv');set('bKind','vg');set('bName','VG test');set('bMl','500');set('bBuy',d10(60));set('bOpen',d10(30));addBase();const B0=bases[bases.length-1];
 o.base=[dqD(B0.buy)===d10(60),dqD(B0.open)===d10(30),$('bBuy').value===''];renderBases();o.baseTxt=$('bases').textContent.includes('Aangebroken sinds 30 dagen');
 bSetD(bases.length-1,'open','');o.baseClr=!bases[bases.length-1].open;bSetD(bases.length-1,'open',d10(5));o.baseSet=dqD(bases[bases.length-1].open)===d10(5);
 // --- aroma
 set('invName','Test Aroma X');set('invMl','10');set('invBuy',d10(90));set('invOpen',d10(20));addInv();let it=inventory.find(x=>x.name==='Test Aroma X');o.aroma=[dqD(it.buy)===d10(90),dqD(it.open)===d10(20)];
 set('invName','Test Aroma X');set('invMl','10');set('invSize','10');set('invBuy',d10(10));addInv();o.aromaFl=it.fl&&it.fl.length===2&&dqD(it.fl[0].buy)===d10(90)&&dqD(it.fl[1].buy)===d10(10);
 const ix=inventory.indexOf(it);flSetD(ix,1,'open',d10(3));o.flOpen=dqD(it.fl[1].open)===d10(3);
 set('invName','Test Aroma Y');set('invMl','5');addInv();const iy=inventory.findIndex(x=>x.name==='Test Aroma Y');itSetD(iy,'open',d10(7));o.itOpen=dqD(inventory[iy].open)===d10(7);
 try{const html=invFlHTML(inventory[iy],iy);o.itHtml=html.includes('itSetD')}catch(x){o.itHtml='ERR '+x.message}
 try{const html=invFlHTML(it,ix);o.flHtml=html.includes('flSetD')&&html.includes('flB'+ix)}catch(x){o.flHtml='ERR '+x.message}
 // --- gear
 switchTab('gear');o.pane=document.querySelector('#tab-gear').classList.contains('on');
 const add=(k,nm,f={})=>{set('gzK',k);gzFormUI();set('gzN',nm);Object.entries(f).forEach(([i,v])=>{if(i==='dv')document.querySelectorAll('#gzDv input').forEach(x=>x.checked=v.includes(x.value));else set(i,v)});gzAdd()};
 devs.length=0;podinv.length=0;gear.length=0;gzRender();
 add('dev','Wenax M2',{gzS1:'12',gzT2:'Intern',gzP:'30'});add('dev','Zeus Mod',{gzT:'RDL',gzT2:'18650',gzQ:'2',gzS1:'60'});
 const [A,Z]=devs;o.devs=[devs.length,A.bt,A.bn,Z.bt,Z.bn];
 add('pod','M2 pod 0,8',{gzQ:'4',gzMin:'2',dv:[String(A.id)]});add('pod','Universal pod',{gzQ:'3'});
 add('coil','Zeus mesh 0,15',{gzS1:'0.15',gzS2:'10',gzQ:'3',gzMin:'1',dv:[String(Z.id)]});add('coil','Alles-coil',{gzQ:'1'});
 add('tank','Zeus tank',{gzS1:'4',dv:[String(Z.id)]});
 add('bat','Samsung 30Q',{gzQ:'3',gzS1:'3000',gzS2:'20',gzD:d10(100)});add('acc','Oplader',{});
 o.counts=[podinv.length,gear.filter(x=>x.k==='coil').length,gear.filter(x=>x.k==='bat').length,gear.filter(x=>x.k==='bat')[2].name,gear.filter(x=>x.k==='bat')[0].cyc,gear.filter(x=>x.k==='bat')[0].bt,dqD(gear.filter(x=>x.k==='bat')[0].buy)===d10(100)];
 o.devNoPods=!('pods' in Z);
 // pods filter in pfSetBlock for A en Z
 const optA=pfSetBlock(A),optZ=pfSetBlock(Z);o.podFilter=[optA.includes('M2 pod 0,8')&&optA.includes('Universal pod'),!optZ.includes('M2 pod 0,8')&&optZ.includes('Universal pod')];
 // batterijen
 const bats=gear.filter(x=>x.k==='bat');gzRender();$('gbs-'+Z.id).value=bats[0].id;gzBatIn(Z.id);$('gbs-'+Z.id).value=bats[1].id;gzBatIn(Z.id);o.bats=gzBats(Z).length;
 $('gbs-'+Z.id).value=bats[2].id;gzBatIn(Z.id);o.over=gzDevWarn(Z).some(x=>x.includes('slot'));
 gzBatOut(bats[2].id);o.out=gzBats(Z).length===2&&!bats[2].in;
 gzCharge(bats[0].id);gzCharge(bats[0].id);o.cyc=bats[0].cyc;
 A.bt='18650';gzBatIn&&($('gbs-'+A.id)&&($('gbs-'+A.id).value=bats[2].id));A.bt='Intern';
 bats[1].bt='21700';o.mismatch=gzDevWarn(Z).some(x=>x.includes('past niet'));bats[1].bt='18650';
 // coils
 const cz=gear.find(x=>x.name==='Zeus mesh 0,15');gzRender();$('gcs-'+Z.id).value=cz.id;gzSwap(Z.id);o.swap=[cz.qty,gzCur(Z).c===cz.id,(Z.coils||[]).length];
 const sel=$('gcs-'+Z.id).innerHTML;o.coilOptsZ=sel.includes('Zeus mesh')&&sel.includes('Alles-coil');o.coilOptsA=!$('gcs-'+A.id).innerHTML.includes('Zeus mesh');
 $('gcd-'+Z.id).value=d10(0);$('gcs-'+Z.id).value=cz.id;gzSwap(Z.id);o.swap2=[cz.qty,Z.coils.length,!!Z.coils[0].end,gzCur(Z).t>=Z.coils[0].end];
 const ac=gear.find(x=>x.name==='Alles-coil');$('gcs-'+Z.id).value=ac.id;gzSwap(Z.id);o.lowStock=gzAlerts().some(x=>x.includes('Voorraad laag')||x.includes('laatste'))||ac.qty===0;
 // tank
 const tk=gear.find(x=>x.k==='tank');gzTank(Z.id,tk.id);o.tank=String(Z.tank)===String(tk.id);o.tankA=!$('gzDevs').innerHTML.includes('value="'+tk.id+'"><option')&&true;
 // matrix
 gzTog('p',podinv[1].id,Z.id);o.mx=[(podinv[1].dv||[]).map(String).includes(String(Z.id)),$('gzMx').innerHTML.includes('gzx on')];gzTog('p',podinv[1].id,Z.id);o.mx2=podinv[1].dv.length===0;
 // qty en edit
 gzQty('p:'+podinv[0].id,-1);o.qty=podinv[0].qty;gzSet('d:'+Z.id,'brand','Geekvape','s');o.brand=Z.brand;gzSet('d:'+Z.id,'buy',d10(200),'d');o.buy=dqD(Z.buy)===d10(200);gzSet('g:'+cz.id,'ohm','0.2','n');o.ohm=cz.ohm;
 gzSet('d:'+Z.id,'name','','s');o.nameKeep=Z.name==='Zeus Mod';
 o.stats=$('gzStats').textContent.replace(/\s+/g,' ').slice(0,100);
 // alerts in Vandaag & bento
 switchTab('today');o.bento=$('bnBody').textContent.includes('Gear');
 // verwijderen + undo
 const zid=Z.id;gzDelDev(zid);o.del=[devs.length,!gear.some(x=>String(x.in)===String(zid)),!cz.dv.map(String).includes(String(zid))];undoDo();o.undo=[devs.length,gear.length>0,gear.filter(x=>x.in).length];
 // backup roundtrip
 const snap={gear:JSON.parse(JSON.stringify(gear)),devices:JSON.parse(JSON.stringify(devs)),podinv:JSON.parse(JSON.stringify(podinv))};
 gear.length=0;store('vape_gear',gear);const f=new File([JSON.stringify(snap)],'b.json');importBackup({target:{files:[f]}});await new Promise(r=>setTimeout(r,500));o.import=[gear.length===snap.gear.length,JSON.parse(localStorage.vape_gear).length===snap.gear.length];
 o.persist=JSON.parse(localStorage.vape_gear).length>0;
 return o});
console.log(JSON.stringify(R,null,0));console.log(e.join('|')||'NO ERRORS');await pg.screenshot({path:'/tmp/gear0.png'});await b.close()})();
