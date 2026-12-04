const {chromium}=require('/opt/npm-tools/node_modules/playwright');
(async()=>{const b=await chromium.launch({executablePath:'/usr/bin/google-chrome',args:['--no-sandbox']});
const pg=await (await b.newContext({viewport:{width:360,height:800}})).newPage();const e=[];pg.on('pageerror',x=>e.push(x.message));pg.on('console',m=>{if(m.type()==='error')e.push('console:'+m.text())});
await pg.goto('file://'+process.argv[2]);await pg.waitForTimeout(500);
const R=await pg.evaluate(async()=>{const o={},T=(c,m)=>{if(!c)(o.FAIL=o.FAIL||[]).push(m)},set=(id,v)=>{$(id).value=v},d10=n=>dqD(Date.now()-n*864e5);
 switchTab('gear');disp.length=0;dispu.length=0;gear.length=0;podinv.length=0;devs.length=0;dpRender();T($('dpForm').innerHTML.includes('dpf-brand'),'form');
 const add=f=>{Object.entries(f).forEach(([k,v])=>set('dpf-'+k,v));dpAdd()};
 dpAdd();T(disp.length===0,'leeg geweigerd');
 add({brand:'Elf Bar',name:'Blueberry',puffs:'600',nic:'20',ml:'2',mah:'550',rech:'1',price:'6',qty:'5',min:'2',sup:'Vapeshop',buy:d10(10)});
 add({brand:'Lost Mary',name:'Mint',puffs:'600',price:'5',qty:'1',min:'2'});
 const[E,L]=disp;T(E.qty===5&&E.puffs===600&&E.nic===20&&E.ml===2&&E.mah===550&&E.rech==='1'&&E.sup==='Vapeshop'&&dqD(E.buy)===d10(10),'velden');T($('dpForm').innerHTML.includes('dpf-brand'),'form opnieuw');
 // aanbreken met eerdere datum
 set('dpd-'+E.id,d10(8));dpOpenU(E.id);const U=dispu[0];T(E.qty===4&&dispu.length===1&&dqD(U.t0)===d10(8)&&U.p===6&&U.n==='Elf Bar Blueberry','aanbreken');
 T($('dpOpen').innerHTML.includes('8 dagen in gebruik'),'dagen in gebruik');
 // leeg
 set('dpe-'+U.id,d10(1));set('dpr-'+U.id,'4');dpEnd(U.id);T(dqD(U.t1)===d10(1)&&U.r===4,'leeg+rating');T(!$('dpOpen').innerHTML.includes('In gebruik'),'niet meer in gebruik');T($('dpHist').innerHTML.includes('Leeg gemaakt'),'historiek');
 const st=dpStats(E);T(st&&st.n===1&&Math.abs(st.days-7)<.2&&st.rt===4&&Math.abs(st.perDay-6/st.days)<1e-6,'stats');T($('dpTypes').textContent.includes('per dag')&&$('dpTypes').textContent.includes('per ml'),'tekst stats');
 // einddatum voor start
 dpOpenU(E.id);const U2=dispu[0];set('dpe-'+U2.id,d10(30));const n=U2.t1;dpEnd(U2.id);T(!U2.t1,'einddatum voor start geweigerd');
 dpUSet(U2.id,'t0',d10(3));T(dqD(U2.t0)===d10(3),'start aanpassen');dpURate(U.id,'5');T(U.r===5,'rating wijzigen');dpReopen(U.id);T(!U.t1&&!U.r,'heropenen');dpEnd(U.id);
 // voorraad 0 -> niet negatief
 L.qty=0;dpOpenU(L.id);T(L.qty===0&&dispu.length===3,'geen negatieve voorraad');
 // bewerken via gzSet
 gzSet('x:'+E.id,'price','7','n');T(E.price===7,'edit price');gzSet('x:'+E.id,'rech','','sel');T(!E.rech,'edit sel');gzSet('x:'+E.id,'buy',d10(20),'d');T(dqD(E.buy)===d10(20),'edit datum');
 // bestellijst
 E.qty=1;L.qty=0;dpRender();const G=gzOrder();T(G.some(g=>g[0]==='Vapeshop'&&g[1].some(x=>x.k==='disp'&&x.x.id===E.id)),'in bestellijst met leverancier');
 T(G.some(g=>g[0]===''&&g[1].some(x=>x.x.id===L.id)),'zonder leverancier');const it=G.find(g=>g[0]==='Vapeshop')[1].find(x=>x.k==='disp');T(it.q===5&&it.perMl>0,'aantal en per ml '+it.q+' '+it.perMl);
 T($('gzOrd').innerHTML.includes('Elf Bar Blueberry'),'label in lijst');T(gzOrdTxt(0).includes('Elf Bar Blueberry')||gzOrdTxt(1).includes('Elf Bar Blueberry'),'kopie label');T(gzAlerts().some(x=>x.includes('Lost Mary')),'alert');
 // verwijderen en undo
 const nU=dispu.length;dpUDel(dispu[0].id);T(dispu.length===nU-1,'unit del');undoDo();T(dispu.length===nU,'undo unit');
 dpDel(L.id);T(!dpGet(L.id),'type del');undoDo();T(!!dpGet(L.id),'undo type');
 // backup
 const snap={disp:JSON.parse(JSON.stringify(disp)),dispu:JSON.parse(JSON.stringify(dispu))};disp.length=0;dispu.length=0;store('vape_disp',disp);store('vape_dispu',dispu);
 importBackup({target:{files:[new File([JSON.stringify(snap)],'b.json')]}});await new Promise(r=>setTimeout(r,500));T(disp.length===snap.disp.length&&dispu.length===snap.dispu.length&&JSON.parse(localStorage.vape_disp).length===2&&JSON.parse(localStorage.vape_dispu).length===snap.dispu.length,'import');
 const vw=innerWidth,ov=[];document.querySelectorAll('#dpCard *').forEach(x=>{const r=x.getBoundingClientRect();if(r.width&&r.right>vw+1)ov.push(x.tagName+'.'+x.className)});T(!ov.length,'overflow '+ov.slice(0,3));
 o.counts=[disp.length,dispu.length];return o});
console.log(JSON.stringify(R));console.log(e.join('|')||'NO ERRORS');await pg.screenshot({path:'/tmp/disp.png',fullPage:false});await b.close()})();
