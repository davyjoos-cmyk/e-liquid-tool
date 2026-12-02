const {chromium}=require('/opt/npm-tools/node_modules/playwright');
(async()=>{const b=await chromium.launch({executablePath:'/usr/bin/google-chrome',args:['--no-sandbox']});const pg=await (await b.newContext({viewport:{width:360,height:800}})).newPage();const e=[];pg.on('pageerror',x=>e.push(x.message));
await pg.goto('file://'+process.argv[2]);await pg.waitForTimeout(800);await pg.addStyleTag({content:'#bkBar,#undoBar{display:none!important}'});const F=[],T=(c,m)=>{if(!c)F.push(m)};const ev=f=>pg.evaluate(f);
await ev(()=>{localStorage.removeItem('vape_lmlast');liquids.length=0;liquids.push({id:1,t:1,date:'x',name:'Heisenberg',ml:30,nic:3,vg:50,nt:'salts',flavors:[],note:'',cpm:0,brand:'Vampire Vape',ready:true,bottle:30},{id:2,t:2,date:'x',name:'Mijn mix',ml:50,nic:6,vg:70,nt:'freebase',flavors:[{name:'A',pct:5}],note:''},{id:3,t:3,date:'x',name:'Zonder merk SF',ml:0,nic:0,vg:70,nt:'freebase',flavors:[],note:'',kind:'short',bottle:60},{id:4,t:4,date:'x',name:'Nog een',ml:20,nic:0,vg:70,nt:'freebase',flavors:[],note:''});svLiq();renderLiquids()});
let r=await ev(()=>{const btn=[...document.querySelectorAll('#liqs button')].filter(x=>/leTog/.test(x.getAttribute('onclick')||'')).length;const cp=[...document.querySelectorAll('#liqs button')].filter(x=>/leCopy/.test(x.getAttribute('onclick')||'')).length;return{btn,cp,chips:document.querySelectorAll('#lqF .chip').length,bar:!!$('leBar')}});
T(r.btn===4&&r.cp===4&&r.chips>=9&&r.bar,'knoppen '+JSON.stringify(r));
// paneel openen en opslaan
r=await ev(()=>{const i=liquids.findIndex(l=>l.id===2);leTog(i);const p=$('lePn');if(!p)return{open:false};$('leBr').value='Eigen merk';$('leKd').value='long';$('leBt').value='120';$('leSt').value='14';$('leNi').value='3';$('leVg').value='80';$('leNt').value='salts';$('lePr').value='12.5';$('leRm').value='Zolder';$('leCs').value='Koffer 1';$('leNo').value='lekker';$('leEs').checked=true;leSave(i);const l=liquids.find(x=>x.id===2);return{open:true,l:[l.brand,l.kind,l.bottle,l.steepDays,l.nic,l.vg,l.nt,l.price,l.room,l.case,l.note,l.est,l.meas&&l.meas.cap,l.flavors.length,l.ml,l.cpm>0],closed:!$('lePn')}});
T(r.open&&JSON.stringify(r.l)==='["Eigen merk","long",120,14,3,80,"salts",12.5,"Zolder","Koffer 1","lekker",true,120,1,50,true]'&&r.closed,'opslaan '+JSON.stringify(r));
// ready -> mix schakelen
r=await ev(()=>{const i=liquids.findIndex(l=>l.id===1);leTog(i);$('leKd').value='';leSave(i);const l=liquids[liquids.findIndex(x=>x.id===1)];return{ready:l.ready,kind:l.kind}});T(!r.ready&&!r.kind,'soort wissen '+JSON.stringify(r));
// kopie
r=await ev(()=>{const n=liquids.length,i=liquids.findIndex(l=>l.id===3);liquids[i].lv=[1];leCopy(i);const c=liquids[0];return{n:liquids.length-n,name:c.name,ml:c.ml,lv:c.lv,id:c.id!==3,kind:c.kind}});
T(r.n===1&&r.name==='Zonder merk SF'&&r.ml===60&&!r.lv&&r.id&&r.kind==='short','kopie '+JSON.stringify(r));
// meerdere
r=await ev(()=>{leSel(1);const n=document.querySelectorAll('#liqs input.lePk').length;leAll(1);const c=+$('leCnt').textContent;$('lbBr').value='Bulkmerk';$('lbKd').value='short';$('lbBt').value='60';$('lbRm').value='Kast';leApply();const ok=liquids.every(l=>l.brand==='Bulkmerk'&&l.kind==='short'&&l.bottle===60&&l.room==='Kast'&&!l.ready);return{n,c,ok,after:LE.pick.size}});
T(r.n===5&&r.c===5&&r.ok&&r.after===0,'bulk '+JSON.stringify(r));
r=await ev(()=>{leSel(1);const first=document.querySelector('#liqs input.lePk');first.checked=true;lePick(first.dataset.id,true);$('lbSt').value='7';leApply();const k=liquids.filter(l=>l.steepDays===7).length;const k14=liquids.filter(l=>l.steepDays===14).length;leSel(0);return{k,k14,sel:LE.sel}});T(r.k===1&&r.k14===1&&!r.sel,'bulk 1 '+JSON.stringify(r));
// filters
r=await ev(()=>{liquids.length=0;liquids.push({id:1,name:'A',ml:30,nic:0,vg:70,nt:'freebase',flavors:[],kind:'short',brand:'X'},{id:2,name:'B',ml:0,nic:0,vg:70,nt:'freebase',flavors:[]},{id:3,name:'C',ml:10,nic:0,vg:70,nt:'freebase',flavors:[],ready:true,brand:'Y',bottle:10,steepDays:3,note:'n'});renderLiquids();const vis=()=>[...document.querySelectorAll('#liqs>.it')].filter(x=>x.style.display!=='none').length;const a=vis();leF('soort','short');const s=vis();leF0();leF('empty');const em=vis();leF0();leF('stock');const st=vis();leF0();leF('nobrand');const nb=vis();leF0();leF('miss');const ms=vis();leF0();return{a,s,em,st,nb,ms,end:vis()}});
T(r.a===3&&r.s===1&&r.em===1&&r.st===2&&r.nb===1&&r.ms>=2&&r.end===3,'filters '+JSON.stringify(r));
// onthouden
r=await ev(()=>{liquids.length=0;$('lmName').value='T1';$('lmMl').value=60;$('lmB').value=60;$('lmNic').value=3;$('lmVg').value=55;$('lmBrand').value='Merk Z';$('lmKind').value='short';$('lmRoom').value='Kelder';lmCalc();lmAdd();return{n:liquids.length,b:$('lmBrand').value,k:$('lmKind').value,bt:$('lmB').value,nic:$('lmNic').value,vg:$('lmVg').value,room:$('lmRoom').value,name:$('lmName').value}});
T(r.n===1&&r.b==='Merk Z'&&r.k==='short'&&r.bt==='60'&&r.nic==='3'&&r.vg==='55'&&r.room==='Kelder'&&r.name==='','onthouden '+JSON.stringify(r));
r=await ev(()=>{$('lmRem').checked=false;lmRemSet(false);$('lmBrand').value='';$('lmName').value='T2';$('lmMl').value=10;lmCalc();lmAdd();return{n:liquids.length,b:$('lmBrand').value}});T(r.n===2&&r.b==='','onthouden uit '+JSON.stringify(r));
await ev(()=>{lmRemSet(true)});
// suggestielijsten
r=await ev(()=>{const t=document.createElement('input');t.id='steepName';t.type='text';document.body.appendChild(t);t.focus();t.dispatchEvent(new FocusEvent('focusin',{bubbles:true}));const d=$('dlAc_liq');const o1={liq:t.getAttribute('list'),n:d&&d.options.length};
 const h=document.createElement('input');h.id='hwNb';document.body.appendChild(h);h.dispatchEvent(new FocusEvent('focusin',{bubbles:true}));const d2=$('dlAc_brand');
 const x=document.createElement('input');x.setAttribute('onchange',"setInvF(3,'brand',this.value)");document.body.appendChild(x);x.dispatchEvent(new FocusEvent('focusin',{bubbles:true}));
 return{o1,brand:h.getAttribute('list'),bn:d2&&[...d2.options].map(o=>o.value).includes('Merk Z'),inv:x.getAttribute('list')}});
T(r.o1.liq==='dlAc_liq'&&r.o1.n>=2&&r.brand==='dlAc_brand'&&r.bn&&r.inv==='dlAc_brand','autocomplete '+JSON.stringify(r));
console.log(JSON.stringify(F),e.length?e:'');console.log(F.length||e.length?'FAIL':'NO ERRORS');await b.close()})();
