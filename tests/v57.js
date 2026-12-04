const {chromium}=require('/opt/npm-tools/node_modules/playwright');
(async()=>{const b=await chromium.launch({executablePath:'/usr/bin/google-chrome',args:['--no-sandbox']});
const pg=await (await b.newContext({viewport:{width:400,height:900}})).newPage();const e=[];pg.on('pageerror',x=>e.push(x.message));
await pg.goto('file://'+process.argv[2]);await pg.waitForTimeout(600);
const R=await pg.evaluate(async()=>{const w=ms=>new Promise(r=>setTimeout(r,ms));const o={};
 window.print=()=>{o.printed=($('pa')||{}).innerHTML.length};
 inventory.length=0;
 inventory.push({id:1,name:'TPA - Strawberry (Ripe)',ml:30,size:30,price:4,room:'Zolder',case:'Koffer 1'},
  {id:2,name:'TPA - Strawberry (Ripe)',ml:10,size:10,price:3,brand:'TPA'},
  {id:3,name:'Capella - Sweet Strawberry',ml:3,size:10,price:4,room:'Zolder',case:'Koffer 1'},
  {id:4,name:'FA - Red Touch (strawberry)',ml:20,size:10,price:5,room:'Keuken',case:'Koffer 2'},
  {id:5,name:'TPA - Bavarian Cream',ml:0,size:10,price:4});
 liquids.length=0;liquids.push({id:21,name:'Liq Een',ml:30,nic:3,vg:70,nt:'freebase',flavors:[],room:'Zolder',case:'Koffer 1'});
 saved.length=0;saved.push({id:1,name:'Aardbei Room',targetMl:60,targetNic:3,targetVg:70,nicType:'freebase',flavors:[{name:'TPA - Strawberry (Ripe)',pct:4},{name:'TPA - Bavarian Cream',pct:3}],fav:true},{id:2,name:'aardbei room',targetMl:60,targetNic:3,targetVg:70,nicType:'freebase',flavors:[{name:'TPA - Strawberry (Ripe)',pct:4},{name:'TPA - Bavarian Cream',pct:3}]},{id:3,name:'Duur',targetMl:60,targetNic:6,targetVg:50,nicType:'freebase',flavors:[{name:'FA - Red Touch (strawberry)',pct:10}]});
 steep.length=0;steep.push({id:9,name:'Aardbei Room',date:today(),start:Date.now()-5*864e5,days:14,rating:0,notes:''});
 switchTab('inv');renderInventory();
 // locatie-overzicht
 o.loc=$('locBox').textContent.replace(/\s+/g,' ').slice(0,200);
 const zi=LOCL.findIndex(x=>x.r==='Zolder'&&x.c==='Koffer 1');locPack(zi);o.pack=o.printed;
 let cp='';const oc=window.copy;window.copy=(t)=>{cp=t};locCopy(zi);o.copy=cp.split('\n').slice(0,5).join('|');
 locShow(zi);o.filt=[...document.querySelectorAll('#inv .it b')].map(x=>x.textContent).filter(x=>/TPA|Capella|FA/.test(x)).join(',');roomF='';caseF='';renderInventory();
 // selecteren + bulk
 selToggle();selTog(0,true);selTog(1,true);o.panel=$('selPanel').style.display;$('sbRoom').value='Kelder';$('sbCase').value='Koffer 9';selApply();
 o.bulk=inventory.slice(0,2).map(x=>x.room+'/'+x.case).join(',');selToggle();
 // dubbelen
 dupScan();o.dupA=DUP.a.length;o.dupR=DUP.r.length;o.dupUI=$('dupOut').textContent.includes('Bewaar deze');
 const keepIdx=DUP.a[0].findIndex(x=>x.id===1);dupMerge(0,keepIdx);o.merged=inventory.filter(x=>/Strawberry \(Ripe\)/.test(x.name)).map(x=>x.ml+'ml '+x.brand).join(',');o.dupA2=DUP.a.length;
 const kr=DUP.r[0].findIndex(r=>r.fav);dupKeepRec(0,kr);o.recs=saved.length;
 // alternatief
 inventory.push({id:6,name:'Flavorah - Strawberry',ml:20,size:10,price:3});renderInventory();
 const ci=inventory.findIndex(x=>x.name==='Capella - Sweet Strawberry');altI=ci;renderInventory();o.alt=$('inv-'+ci).textContent.includes('Alternatieven');o.altN=(altCore(catOf('Capella - Sweet Strawberry'),inventory[ci],false)).map(x=>x.x.name).join(',');
 // cook + rating
 steep[0].rating=5;renderCook();o.cook=$('cook').textContent.includes('★5');
 // checklist
 calculate();ckOpen();o.ck=document.querySelectorAll('#chkOv input[type=checkbox]').length;const n=CK.st.length;for(let i=0;i<n;i++)ckTog(i,true);o.ckBtn=$('chkOv').textContent.includes('Trek voorraad af');ckClose();
 // gewogen
 LB.steps=mixList();LB.i=0;let cum=0;LB.steps.forEach(s=>{s.g=s.ml*s.d;cum+=s.g;s.cumG=cum});document.body.insertAdjacentHTML('beforeend','<b id="lwgR"></b>');labWeigh(String(LB.steps[0].cumG));o.weigh=$('lwgR').textContent;labWeigh('0.01');o.weigh2=$('lwgR').textContent;
 // proefmomenten
 switchTab('steep');tmTog(0);$('tmD').value='3';$('tmR').value='3';$('tmN').value='ok';tmAdd(0);$('tmD').value='10';$('tmR').value='5';tmAdd(0);o.tm=steep[0].tm.length+'/'+steep[0].rating+'/'+!!document.querySelector('#steep svg title');
 // radar per recept + favoriet
 switchTab('saved');renderSaved();radI=0;renderSaved();o.radR=document.querySelectorAll('#saved svg polygon').length>3;
 switchTab('dash');favRad();o.fav=$('favRad').textContent.slice(0,60);favSetTarget();o.radT=Array.isArray(radT)&&radT.length===7;
 // damp
 switchTab('liq');liqSec('liq');vpTog(0);vpSet(0,'hit','4');vpSet(0,'n','droge keel bij 40W');vpTog(0);o.vp=$('liqs').textContent.includes('Throat 4')&&$('liqs').textContent.includes('40W');
 // zoeken
 srOpen();srSet('type','inv');$('srQ').value='koffer';srRun('koffer');o.sr1=document.querySelectorAll('#srRes .it').length;srSet('room','Keuken');o.sr2=document.querySelectorAll('#srRes .it').length;srSet('room','');srSet('type','');srSet('min',1);$('srQ').value='';srRun('');o.sr3=[...document.querySelectorAll('#srRes .it b')].map(x=>x.textContent).join('|');srSet('min',0);srClose();
 // kosten
 switchTab('saved');price.shop=8;renderSaved();o.cost=$('saved').textContent.includes('€')&&/goedkoper|duurder/.test($('saved').textContent);
 $('savedSort').value='cost';renderSaved();o.sortFirst=$('saved').querySelector('.it b').textContent.trim();$('savedSort').value='costd';renderSaved();o.sortLast=$('saved').querySelector('.it b').textContent.trim();
 return o});
console.log(JSON.stringify(R,null,0),e.join('|')||'NO ERRORS');await b.close()})();
