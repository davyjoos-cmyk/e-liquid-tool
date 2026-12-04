const {chromium}=require('/opt/npm-tools/node_modules/playwright');
(async()=>{const b=await chromium.launch({executablePath:'/usr/bin/google-chrome',args:['--no-sandbox']});
const ctx=await b.newContext({viewport:{width:360,height:780}});const pg=await ctx.newPage();const e=[];pg.on('pageerror',x=>e.push(x.message));pg.on('console',m=>{if(m.type()==='error')e.push('console:'+m.text())});
await pg.goto('file://'+process.argv[2]);await pg.waitForTimeout(500);
const F=await pg.evaluate(async()=>{const F=[],T=(c,m)=>{if(!c)F.push(m)},D=864e5,now=Date.now();
 // ---- QR + payload
 const m=qrMatrix('EL1|L|Test|3|70|60|f||A~5;B~2','L');T(m&&m.length>=21,'qr matrix');T(qrSvg('hallo','L',100).includes('<svg'),'qr svg');T(qrSvg('x'.repeat(400),'L')==='','te lang -> leeg');
 liquids.length=0;saved.length=0;steep.length=0;log.length=0;inventory.length=0;devs.length=0;gear.length=0;disp.length=0;dispu.length=0;
 const L={id:11,t:now-5*D,name:'Blue|Berry~Mix;',ml:60,nic:3,vg:70,nt:'freebase',flavors:[{name:'Blueberry (Wild)',pct:6},{name:'Vanilla Swirl',pct:2}]};
 liquids.push(L);const p=elEnc('L',L);T(!/Blue\|Berry/.test(p)&&p.startsWith('EL1|L|Blue Berry Mix'),'sanitize '+p);
 let o=elParse(p);T(o&&o.k==='L'&&o.nic===3&&o.vg===70&&o.ml===60&&o.flavors.length===2&&o.flavors[0].pct===6,'parse '+JSON.stringify(o));
 o=elParse('https://x.y/app/#el1='+encodeURIComponent(p));T(o&&o.name==='Blue Berry Mix','parse link');T(elParse('onzin')===null&&elParse('EL1|X|a')===null,'ongeldig');
 // ---- dialog + opslaan
 elHandle('https://x.y/#el1='+encodeURIComponent(elEnc('R',{name:'Cola Mix',nic:6,vg:50,ml:30,nt:'salts',flavors:[{name:'Cola',pct:4}]})));
 T($('elDlg').style.display==='flex'&&$('elBody').textContent.includes('Cola Mix'),'dialoog');elSaveRec();T(saved.length===1&&saved[0].targetMl===30&&saved[0].nicType==='salts'&&JSON.parse(localStorage.vape_saved_recipes).length===1,'recept bewaard');
 elHandle(p);elAddLiq();T(liquids.length===2&&liquids[0].ml===60,'liquid toegevoegd');liquids.shift();
 elHandle(p);elLoad();T($('recipeName').value==='Blue Berry Mix'&&+$('targetNic').value===3,'laden');
 // batterij
 gear.push({id:501,k:'bat',uid:'B-001',name:'30Q',brand:'Samsung',cdr:15,cap:3000,cyc:320,wr:'ok'});elHandle('EL1|B|B-001|30Q');T($('elBody').textContent.includes('Samsung')&&$('elBody').textContent.includes('320'),'batterij info');elHandle('EL1|B|B-999|x');T($('elBody').textContent.includes('niet in jouw Gear'),'onbekende batterij');elClose();
 // ---- delen
 switchTab('saved');T([...$('shSel').options].length===2,'shSel opties');$('shSel').value='L0';const x=shPayload();T(x&&x.p.includes('Blue Berry Mix'),'payload');shQr();T($('qrOv').style.display==='flex'&&$('qrBody').innerHTML.includes('<svg'),'qr overlay');$('qrOv').style.display='none';
 // ---- labels
 lbOpen();T($('lbOv').style.display==='block'&&document.querySelectorAll('.lbL').length===1&&document.querySelectorAll('.lbB').length===1,'label lijst');document.querySelectorAll('.lbB').forEach(c=>c.checked=true);lbMake();T(document.querySelectorAll('.lbl').length===2&&document.querySelectorAll('.lbl svg').length===2&&$('lbSheet').textContent.includes('Bevat nicotine'),'labels '+document.querySelectorAll('.lbl svg').length);
 // lange recepten: QR met minder aroma's
 const big={name:'Groot',nic:3,vg:70,ml:60,nt:'f',flavors:Array.from({length:12},(_,i)=>({name:'Aroma nummer '+i+' lang',pct:1.5}))};T(lbQr(big,'L').includes('<svg'),'lange QR fallback');
 lbClose();
 // ---- label parser
 const t1=lsParse('VAPE BRAND\nNicotine Shot\n20 mg/ml\n50VG/50PG\n10 ml');T(t1.mg===20&&t1.vg===50&&t1.pg===50&&t1.ml===10&&t1.brand==='VAPE BRAND','parser1 '+JSON.stringify(t1));
 const t2=lsParse('Elf Bar BC5000\nBlue Razz Ice\n5000 puffs · 650mAh · 20mg/ml · 13ml');T(t2.puffs===5000&&t2.mah===650&&t2.mg===20&&t2.ml===13,'parser2 '+JSON.stringify(t2));
 const t3=lsParse('Nicotine 1,8% PG/VG 30/70 Inhoud 50 ml');T(t3.mg===18&&t3.pg===30&&t3.vg===70&&t3.ml===50,'parser3 '+JSON.stringify(t3));T(Object.keys(lsParse('niets bijzonders')).length<=2,'parser leeg');
 $('lsTxt').value='Nic 12 mg/ml 70VG/30PG 10 ml';lsRun();T($('lsOut').textContent.includes('12'),'lsRun');lsToBase();T($('bKind').value==='nic'&&+$('bMg').value===12&&+$('bVg').value===70&&+$('bMl').value===10,'lsToBase '+$('bKind').value);
 // ---- voorspelling
 inventory.push({name:'Strawberry',ml:3,min:0},{name:'Vanilla Swirl',ml:40},{name:'Nooit gebruikt',ml:5});
 for(let i=0;i<8;i++)log.push({t:now-(i*7+1)*D,ml:60,cost:6,r:{flavors:[{name:'Strawberry',pct:10},{name:'Vanilla Swirl',pct:2}]}});
 gear.push({id:601,k:'coil',name:'Coil 0.8',qty:2,min:0,ohm:.8},{id:602,k:'coil',name:'Zonder data',qty:1});
 devs.push({id:1,brand:'Geek',model:'Wenax',coils:[{c:601,n:'a',t:now-60*D,end:now-45*D},{c:601,n:'b',t:now-45*D,end:now-30*D},{c:601,n:'c',t:now-30*D,end:now-14*D},{c:601,n:'d',t:now-14*D}]});
 disp.push({id:21,brand:'Elf',name:'Mint',qty:1,min:0,price:6,ml:2});for(let i=0;i<4;i++)dispu.push({id:900+i,type:21,n:'Elf Mint',t0:now-(i*10+3)*D,t1:now-(i*10)*D,p:6,ml:2});
 const R=fcRows();const st=R.find(r=>r.name==='Strawberry');T(st&&st.kind==='aroma'&&st.days>0&&st.days<10,'aroma voorspelling '+(st&&st.days));T(!R.some(r=>r.name==='Nooit gebruikt'),'ongebruikt niet voorspeld');
 const co=R.find(r=>r.kind==='coil');T(co&&co.ref.id===601&&co.days>0,'coil voorspelling');T(!R.some(r=>r.ref&&r.ref.id===602),'coil zonder data');T(R.some(r=>r.kind==='disp'),'disp voorspelling');T(R[0].days<=R[R.length-1].days,'gesorteerd');
 switchTab('dash');T($('fcBody').textContent.includes('Strawberry')&&$('wvBody').innerHTML.includes('<svg')&&$('tmBody').textContent.length>10,'dash kaarten');
 fcSetLead(10);T(fcLead()===10&&$('fcLead').value==='10','levertijd');fcAuto();T(thr(inventory[0])>5&&gear[1].min>=1||+gear[0].min>0,'auto min '+inventory[0].min+'/'+gear[0].min+'/'+disp[0].min);T(+disp[0].min>=1,'disp min');undoDo();T(!(+gear[0].min>0)&&!(+disp[0].min>0),'undo auto min');
 // ---- planning
 liquids.length=0;liquids.push({id:1,name:'Rest',ml:10,nic:3,vg:70,flavors:[]});price.day=3;gear[0].cyc=undefined;gear.push({id:502,k:'bat',uid:'B-002',name:'VTC6',cyc:460,wr:'ok'});
 dispu.push({id:950,type:21,n:'Elf Mint',t0:now-9*D});
 const sm=smItems().map(i=>i.t).join('\n');T(/nieuwe batch/.test(sm),'plan batch');T(/Coil in/.test(sm)&&/Wenax/.test(sm),'plan coil');T(/460 laadcycli/.test(sm),'plan batterij');T(/dagen open/.test(sm),'plan wegwerp');T(/Bestel/.test(sm),'plan bestel');
 switchTab('today');T($('smBody').innerHTML.includes('Start nu')||$('smBody').textContent.length>20,'plan render');
 // ---- smaakprofiel
 steep.length=0;saved.length=0;const mk=(n,fl,r,d)=>{saved.push({id:n,name:n,targetMl:60,targetNic:3,targetVg:70,flavors:fl});steep.push({id:n+'',name:n,start:now-30*D,days:d,rating:r})};
 mk('Mix A',[{name:'Strawberry (Ripe)',pct:6},{name:'Sweet Cream',pct:3}],5,14);mk('Mix B',[{name:'Strawberry (Ripe)',pct:5},{name:'Menthol',pct:1}],4,10);mk('Mix C',[{name:'Cola',pct:4},{name:'Menthol',pct:2}],2,7);mk('Mix D',[{name:'Cola',pct:6}],1,7);
 const P=spfPlan();T(P&&P.fl.length>=2&&P.fl.some(f=>/Strawberry/.test(f.name))&&!P.fl.some(f=>f.name==='Cola'),'topmix '+JSON.stringify(P&&P.fl));T(P&&P.days>=10&&P.nic===3,'topmix instellingen');
 switchTab('suggest');T($('spfBody').textContent.includes('Strawberry'),'profiel render');spfLoad();T($('recipeName').value==='Jouw topmix','profiel laden');
 steep.length=2;T(spfData().length===2&&(spfRender(),$('spfBody').textContent.includes('minstens 3')),'te weinig data');
 // ---- smaakkaart
 liquids.length=0;liquids.push({id:1,name:'Fruit',ml:30,flavors:[{name:'Strawberry (Ripe)',pct:8}]},{id:2,name:'Room',ml:30,flavors:[{name:'Sweet Cream',pct:6}]},{id:3,name:'Fruit 2',ml:30,flavors:[{name:'Blueberry (Wild)',pct:6}]});switchTab('dash');tmRender();T($('tmBody').innerHTML.includes('<polygon')&&/fris|tabak|drank/i.test($('tmBody').textContent),'smaakkaart');
 // ---- weekoverzicht
 wvRender();T($('wvBody').textContent.includes('goedkoper')||$('wvBody').textContent.includes('goedkoper per ml'),'vergelijking '+$('wvBody').textContent.slice(0,200));
 // ---- layout
 const ov=[];for(const [tab,sel] of [['today','#smCard'],['dash','#wvCard,#fcCard,#tmCard'],['suggest','#spfCard'],['saved','#shCard'],['inv','#lsCard']]){switchTab(tab);document.querySelectorAll(sel+' *').forEach(x=>{const r=x.getBoundingClientRect();if(r.width&&r.right>innerWidth+1)ov.push(tab+':'+x.tagName+'.'+x.className)})}T(!ov.length,'overflow '+ov.slice(0,4));
 return F});
// hash bij laden
const pg2=await ctx.newPage();await pg2.goto('file://'+process.argv[2]+'#el1='+encodeURIComponent('EL1|R|Via Link|3|70|30|f||Cola~4'));await pg2.waitForTimeout(1600);
const hv=await pg2.evaluate(()=>[$('elDlg').style.display,$('elBody').textContent.includes('Via Link'),location.hash]);if(!(hv[0]==='flex'&&hv[1]&&hv[2]===''))F.push('hash '+JSON.stringify(hv));
// print css
await pg.evaluate(()=>{document.body.classList.add('lbprint');$('lbOv').style.display='block';$('lbSheet').innerHTML='<div class="lbl">x</div>'});await pg.emulateMedia({media:'print'});
const pv=await pg.evaluate(()=>{const vis=[...document.body.children].filter(x=>getComputedStyle(x).display!=='none'&&x.tagName!=='SCRIPT').map(x=>x.id||x.tagName);return vis});if(pv.join()!=='lbOv')F.push('print '+pv.join());
console.log(JSON.stringify({FAIL:F.length?F:undefined}));console.log(e.join('|')||'NO ERRORS');await b.close()})();
