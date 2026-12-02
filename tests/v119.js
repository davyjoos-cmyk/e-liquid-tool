const {chromium}=require('/opt/npm-tools/node_modules/playwright');
(async()=>{const b=await chromium.launch({executablePath:'/usr/bin/google-chrome',args:['--no-sandbox']});const pg=await (await b.newContext({viewport:{width:360,height:800}})).newPage();const e=[];pg.on('pageerror',x=>e.push(x.message));
await pg.goto('file://'+process.argv[2]);await pg.waitForTimeout(800);await pg.addStyleTag({content:'#bkBar,#undoBar{display:none!important}'});const F=[],T=(c,m)=>{if(!c)F.push(m)};const ev=f=>pg.evaluate(f);
await ev(()=>{liquids.length=0;const mk=(id,n,ml,room,cs)=>liquids.push({id,t:id,date:'x',name:n,ml,nic:0,vg:70,nt:'freebase',flavors:[],room,case:cs});mk(1,'A',30,'Zolder','K1');mk(2,'B',20,'Zolder','K1');mk(3,'C',10,'Zolder','K1');mk(4,'D',5,'Kelder','K2');svLiq();LT.open='inv';renderLiquids()});
let r=await ev(()=>({opts:$('invSel').options.length,t:$('leTools').innerText.includes('Inventaris')}));T(r.opts===2&&r.t,'start '+JSON.stringify(r));
r=await ev(()=>{const s=$('invSel');const k=[...s.options].find(o=>/Zolder/.test(o.text)).value;s.value=k;invStart();const a=$('leTools').innerText.includes('1 van 3');$('invMl').value=12;invAct('ok');const l1=liquids.find(x=>x.id===INV.ids[0]);const first={ml:l1.ml,chk:!!l1.chk};invAct('miss');const l2=liquids.find(x=>x.id===INV.ids[1]);const sec={miss:l2.miss};invAct('op');const l3=liquids.find(x=>x.id===INV.ids[2]);return{a,first,sec,op:l3.ml,end:$('leTools').innerText,res:INV.res}});
T(r.a&&r.first.ml===12&&r.first.chk&&r.sec.miss&&r.op===0&&/Klaar/.test(r.end)&&/1 aanwezig · 1 op · 1 mist/.test(r.end),'flow '+JSON.stringify(r));
r=await ev(()=>{invStop();leF('lost');const v1=[...document.querySelectorAll('#liqs>.it')].filter(x=>x.style.display!=='none').length;leF0();leF('unck');const v2=[...document.querySelectorAll('#liqs>.it')].filter(x=>x.style.display!=='none').length;leF0();return{v1,v2,chips:$('lqF').innerText}});
T(r.v1===1&&r.v2===1&&/Mist \(1\)/.test(r.chips)&&/Niet gecontroleerd \(1\)/.test(r.chips),'filters '+JSON.stringify(r));
// terug
r=await ev(()=>{LT.open='inv';INV={on:true,ids:[1,2],i:1,key:'',res:{ok:0,miss:0,op:0,skip:0}};renderLiquids();invBack();return INV.i});T(r===0,'vorige '+r);
// rating
r=await ev(()=>{LT.open=null;renderLiquids();const i=liquids.findIndex(l=>l.id===4);leRate(i,4);const a=liquids[i].rate;leRate(i,4);const b=liquids[i].rate;leRate(i,5);leTagOpen(4);leTagTog(i,'lekker');leTagTog(i,'romig');const tags=liquids[i].tags.slice();leTagTog(i,'romig');const stars=document.querySelectorAll('#liqs span[onclick^="leRate"]').length;leF('fav');const fav=[...document.querySelectorAll('#liqs>.it')].filter(x=>x.style.display!=='none').length;leF0();return{a,b,r:liquids[i].rate,tags,t2:liquids[i].tags,stars,fav}});
T(r.a===4&&r.b===undefined&&r.r===5&&JSON.stringify(r.tags)==='["lekker","romig"]'&&JSON.stringify(r.t2)==='["lekker"]'&&r.stars===20&&r.fav===1,'rating '+JSON.stringify(r));
// QR-scan locatie
r=await ev(()=>{scanSt={mode:'x'};roomLF='';caseLF='';scanDone('Zolder › K1\nInhoud (E-Liquid Lab, 02-12):\nA 30 ml');return{r:roomLF,c:caseLF,pane:document.querySelector('.pane.on').id}});T(r.r==='Zolder'&&r.c==='K1'&&r.pane==='tab-liq','scan '+JSON.stringify(r));
r=await ev(()=>{roomLF='';caseLF='';return[...document.querySelectorAll('#leTools .chip')].map(x=>x.textContent)});T(r.some(x=>/Etiket/.test(x)),'etiket chip '+r);
console.log(JSON.stringify(F),e.length?e:'');console.log(F.length||e.length?'FAIL':'NO ERRORS');await b.close()})();
