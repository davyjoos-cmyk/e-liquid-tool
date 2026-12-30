const {chromium}=require('/opt/npm-tools/node_modules/playwright');
(async()=>{const b=await chromium.launch({executablePath:'/usr/bin/google-chrome',args:['--no-sandbox']});let n=0;const ok=(c,m)=>{if(!c){console.log('FAIL',m);n++}};
const p=await b.newPage({viewport:{width:1280,height:800}});const e=[];p.on('pageerror',x=>e.push(x.message));let dlg=[];p.on('dialog',d=>{dlg.push(d.message());d.accept()});await p.goto('file://'+process.argv[2]);await p.waitForTimeout(1200);
const R=await p.evaluate(()=>{const r={};try{tourClose()}catch{};const DAY=864e5;
 inventory=[{id:1,name:'Aroma A',ml:20,size:30,price:3,tare:20,room:'Kast 1'},{id:2,name:'Aroma B',ml:10,size:30,price:3,tare:20,wh:[{t:Date.now()-2*DAY,g:30,tare:20,ml:10}]}];store('vape_inv_master',inventory);
 liquids=[{id:21,t:1,date:'x',name:'Custard',ml:40,nic:3,vg:70,nt:'freebase',flavors:[],bottle:60,cpm:0,note:''},{id:22,t:2,date:'x',name:'Zak',ml:7,nic:3,vg:70,nt:'freebase',flavors:[],pocket:true,cap:10,bottle:10,cpm:0}];svLiq();
 switchTab('ivx');IV.auto=false;
 // laatst gewogen filter
 IV.f='old';ivDraw();r.old=[...document.querySelectorAll('#ivList .ivr b')].map(x=>x.textContent).join('|');IV.f='all';ivDraw();
 // flesjes aroma
 ivSel('1');ivSplit();r.fl1=inventory[0].fl.length;$('ivFs').value='30';$('ivFm').value='15';ivFlAdd();r.fl2=inventory[0].fl.length;r.tot=inventory[0].ml;
 ivFlSet(1,'ml','5');r.tot2=inventory[0].ml;ivFlSet(0,'loc','Lade 2');r.loc=inventory[0].fl[0].loc;
 IV.loc='Lade 2';ivDraw();r.locF=document.querySelectorAll('#ivList .ivr').length;IV.loc='';ivDraw();
 ivSel('1');r.sel=!!document.querySelector('#ivDet select option');
 // wegen op flesje 2
 IV.bt=1;ivDetail();$('ivT').value='20';$('ivG').value='40';ivCalc();ivWApply();r.b2=inventory[0].fl[1].ml;r.tot3=inventory[0].ml;
 ivFlDel(1);r.del=inventory[0].fl.length;
 // liquid flesjes + externe wijziging
 IV.k='l';IV.sel=null;ivDraw();ivSel('21');ivSplit();ivFlAdd0=0;$('ivFs').value='20';$('ivFm').value='20';ivFlAdd();r.lf=liquids[0].fl.map(x=>x.ml).join(',');r.lml=liquids[0].ml;
 liquids[0].ml=30;ivItems();r.ext=liquids[0].fl.reduce((s,x)=>s+x.ml,0);
 ivAdj(-10);r.adj=liquids[0].ml;r.adjfl=liquids[0].fl.reduce((s,x)=>s+x.ml,0);
 // notitie + zakflesje
 $('ivNote').value='te zoet';$('ivNote').dispatchEvent(new Event('change'));r.note=liquids[0].note;
 IV.f='pk';ivDraw();r.pk=[...document.querySelectorAll('#ivList .ivr b')].map(x=>x.textContent).join('|');ivSel('22');r.pkTxt=$('ivDet').textContent.includes('nog 3 ml vrij');
 // cijferpaneel
 IV.f='all';IV.k='a';IV.sel=null;ivDraw();ivSel('2');r.pad=!!document.querySelector('.ivpad');IV.fld='ivG';['5','0',',','5'].forEach(ivKey);r.g=$('ivG').value;ivKey('⌫');r.g2=$('ivG').value;ivKey('⏭');r.fld=IV.fld;
 // afwijking
 IV.fld='ivG';$('ivG').value='80';$('ivT').value='20';ivCalc();r.warn=$('ivWo').textContent.includes('wijkt');
 return r});
console.log(JSON.stringify(R));
ok(R.old==='Aroma A','filter lang niet gewogen: '+R.old);ok(R.fl1===1&&R.fl2===2&&R.tot===35,'aroma flesjes toevoegen');ok(R.tot2===25,'flesje aanpassen telt door');ok(R.loc==='Lade 2'&&R.locF===1,'locatie + filter');ok(R.sel,'flesje kiezen bij wegen');
ok(R.b2===19.2&&R.tot3===39.2,'wegen op flesje 2');ok(R.del===1,'flesje verwijderen');
ok(R.lf==='40,20'&&R.lml===60,'liquid flesjes');ok(R.ext===30,'externe wijziging reconcilieert');ok(R.adj===20&&R.adjfl===20,'liquid aanpassen met flesjes');
ok(R.note==='te zoet','notitie');ok(R.pk==='Zak'&&R.pkTxt,'zakflesje filter + vrij');ok(R.pad&&R.g==='50,5'&&R.g2==='50,'&&R.fld==='ivT','cijferpaneel');ok(R.warn,'afwijking-waarschuwing');ok(!e.length,'fouten '+e.join(';'));
console.log(n?'FOUT':'ALLES OK');await b.close();process.exit(n?1:0)})();
