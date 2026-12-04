const {chromium}=require('/opt/npm-tools/node_modules/playwright');
(async()=>{const b=await chromium.launch({executablePath:'/usr/bin/google-chrome',args:['--no-sandbox']});const pg=await (await b.newContext({viewport:{width:360,height:800}})).newPage();const e=[];pg.on('console',m=>console.log('PG',m.text().slice(0,200)));pg.on('pageerror',x=>e.push(x.message));pg.on('dialog',d=>d.accept());
await pg.goto('file://'+process.argv[2]);await pg.waitForTimeout(900);await pg.addStyleTag({content:'#bkBar,#undoBar{display:none!important}'});const F=[],T=(c,m)=>{if(!c)F.push(m)};const ev=(f,a)=>pg.evaluate(f,a);
await ev(()=>{const N=Date.now();liquids.length=0;liquids.push({id:N+1,name:'Liq A',ml:10,nic:3,vg:70,flavors:[],note:'🤖 oud',ai2:1},{id:N+2,name:'Liq B',ml:20,nic:6,vg:50,flavors:[]},{id:N+3,name:'Liq C',ml:30,nic:0,vg:70,flavors:[]});blend=[{id:N+3,ml:5}];svLiq();
 saved.length=0;saved.push({id:N+11,name:'Rec A',targetMl:60,targetNic:3,targetVg:70,flavors:[]},{id:N+12,name:'Rec B',targetMl:30,targetNic:6,targetVg:50,flavors:[]});store('vape_saved_recipes',saved);
 steep.length=0;steep.push({id:N+21,name:'St A',date:'x',start:N,days:7,rating:0,notes:''},{id:N+22,name:'St B',date:'x',start:N,days:7,rating:0,notes:''});
 renderLiquids();renderSaved();renderSteep();qeInit()});
console.log('A');let r=await ev(()=>({bars:['liq','rec','st'].map(k=>!!$('qeBar-'+k)),btn:[$('liqs'),$('saved'),$('steep')].map(x=>x.querySelectorAll('button[title="Snel bewerken"]').length)}));
T(r.bars.every(Boolean)&&r.btn[0]===3&&r.btn[1]===2&&r.btn[2]===2,'knoppen '+JSON.stringify(r));
console.log('B');
r=await ev(()=>{$('liqs').querySelectorAll('button[title="Snel bewerken"]')[0].click();console.log(JSON.stringify(QE.open),$('liqs').innerHTML.includes('data-qp'));const p=$('liqs').querySelector('[data-qp=liq]');const set=(f,v)=>p.querySelector('[data-qf='+f+']').value=v;set('name','<b>Nieuw</b>');set('ml','12,5');set('nic','3.5');set('vg','150');set('note','mijn notitie');set('room','Zolder');set('case','Kast 1');set('brand','Merk X');p.querySelector('.b1').click();const l=liquids[0];return{name:l.name,ml:l.ml,nic:l.nic,vg:l.vg,note:l.note,ai2:l.ai2,room:l.room,case:l.case,brand:l.brand,esc:$('liqs').innerHTML.includes('&lt;b&gt;Nieuw')&&!$('liqs').innerHTML.includes('<b>Nieuw</b>'),closed:!$('liqs').querySelector('[data-qp]')}});
T(r.name==='<b>Nieuw</b>'&&r.ml===12.5&&r.nic===3.5&&r.vg===100&&r.note==='mijn notitie'&&r.ai2===undefined&&r.room==='Zolder'&&r.case==='Kast 1'&&r.brand==='Merk X'&&r.esc&&r.closed,'liquid '+JSON.stringify(r));
r=await ev(()=>{$('liqs').querySelectorAll('button[title="Snel bewerken"]')[1].click();const p=$('liqs').querySelector('[data-qp=liq]');p.querySelector('[data-qf=name]').value='  ';p.querySelector('.b1').click();return[liquids[1].name,/naam is verplicht/.test($('toast').textContent),!!$('liqs').querySelector('[data-qp]')]});T(r[0]==='Liq B'&&r[1]&&r[2],'lege naam '+r);
r=await ev(()=>{qeTog('liq',1);const p=$('liqs').querySelector('[data-qp=liq]');p.querySelector('[data-qf=ml]').value='abc';p.querySelector('[data-qf=nic]').value='-5';p.querySelector('.b1').click();return[liquids[1].ml,liquids[1].nic]});T(r[0]===20&&r[1]===0,'ongeldig getal '+r);
console.log('C');
r=await ev(()=>{const btn=$('saved').querySelectorAll('button[title="Snel bewerken"]');const row=[...$('saved').querySelectorAll('.it')].find(x=>x.textContent.includes('Rec B'));row.querySelector('button[title="Snel bewerken"]').click();const p=$('saved').querySelector('[data-qp=rec]');p.querySelector('[data-qf=name]').value='Rec B2';p.querySelector('[data-qf=targetMl]').value='45';p.querySelector('[data-qf=targetNic]').value='4,5';p.querySelector('[data-qf=desc]').value='lekker';p.querySelector('.b1').click();const s=saved[1];return[s.name,s.targetMl,s.targetNic,s.desc,saved[0].name,JSON.parse(localStorage.getItem('vape_saved_recipes'))[1].name]});
T(r[0]==='Rec B2'&&r[1]===45&&r[2]===4.5&&r[3]==='lekker'&&r[4]==='Rec A'&&r[5]==='Rec B2','recept '+JSON.stringify(r));
console.log('D');
r=await ev(()=>{$('steep').querySelectorAll('button[title="Snel bewerken"]')[0].click();const p=$('steep').querySelector('[data-qp=st]');p.querySelector('[data-qf=name]').value='St A2';p.querySelector('[data-qf=days]').value='14';p.querySelector('[data-qf=notes]').value='fruitig';p.querySelector('.b1').click();return[steep[0].name,steep[0].days,steep[0].notes,steep[1].days]});T(r[0]==='St A2'&&r[1]===14&&r[2]==='fruitig'&&r[3]===7,'steep '+JSON.stringify(r));
// selectiemodus liquids
r=await ev(()=>{qeMode('liq');const cb=$('liqs').querySelectorAll('input[type=checkbox]');const n=cb.length;cb[1].checked=true;cb[1].dispatchEvent(new Event('change'));cb[2].checked=true;cb[2].dispatchEvent(new Event('change'));const c=$('qeN-liq').textContent;$('qeA1').value='Kelder';$('qeA2').value='';qeApply('liq');return{n,c,l:liquids.map(l=>l.room||'-'),sel:QE.sel.liq.size}});
T(r.n===3&&r.c==='2 gekozen'&&r.l[1]==='Kelder'&&r.l[2]==='Kelder'&&r.l[0]==='Zolder','bulk liq '+JSON.stringify(r));
r=await ev(()=>{qeAll('liq',0);qeApply('liq');const a=$('toast').textContent;qeAll('liq',1);const n=QE.sel.liq.size;qeDel('liq');return{a,n,left:liquids.length,blend:blend.length,sel:QE.sel.liq.size}});
T(/minstens één/.test(r.a)&&r.n===3&&r.left===0&&r.blend===0&&r.sel===0,'bulk wis liq '+JSON.stringify(r));
r=await ev(()=>{qeMode('liq');return[QE.mode.liq,$('liqs').querySelectorAll('input[type=checkbox]').length]});T(r[0]===0&&r[1]===0,'modus uit '+r);
// recepten bulk
r=await ev(()=>{qeMode('rec');qeAll('rec',1);$('qeA1').value='1';qeApply('rec');const f=saved.map(x=>!!x.fav);$('qeA1').value='';qeApply('rec');return{f,t:/Kies een waarde/.test($('toast').textContent)}});T(r.f.every(Boolean)&&r.t,'bulk rec '+JSON.stringify(r));
// steep bulk
r=await ev(()=>{qeMode('st');qeAll('st',1);$('qeA1').value='0';qeApply('st');const bad=/minstens 1/.test($('toast').textContent);$('qeA1').value='10';qeApply('st');return{bad,d:steep.map(x=>x.days)}});T(r.bad&&r.d.every(x=>x===10),'bulk steep '+JSON.stringify(r));
r=await ev(()=>{qeAll('st',1);qeDel('st');return[steep.length,undoSt?undoSt.length>0:true]});T(r[0]===0,'bulk wis steep '+r);
// bestaande functies nog intact
r=await ev(()=>{liquids.push({id:777,name:'Z',ml:5,nic:3,vg:70,flavors:[]});renderLiquids();updLiq(0,'8');return[liquids[0].ml,typeof liqEdit,typeof rmLiq]});T(r[0]===8&&r[1]==='function','bestaand '+r);
console.log(JSON.stringify(F),e.length?e:'');console.log(F.length||e.length?'FAIL':'NO ERRORS');await b.close()})();
