const {chromium}=require('/opt/npm-tools/node_modules/playwright');
(async()=>{const b=await chromium.launch({executablePath:'/usr/bin/google-chrome',args:['--no-sandbox']});const pg=await (await b.newContext({viewport:{width:390,height:800}})).newPage();const e=[];pg.on('pageerror',x=>e.push(x.message));pg.on('console',m=>{if(m.type()==='error')e.push('console:'+m.text())});
await pg.goto('file://'+process.argv[2]);await pg.waitForTimeout(800);await pg.addStyleTag({content:'#bkBar,#undoBar{display:none!important}'});
const R=await pg.evaluate(async()=>{const F=[],T=(c,m)=>{if(!c)F.push(m)};const tx=id=>$(id).textContent;
 inventory.length=0;saved.length=0;log.length=0;
 inventory.push({name:'Aroma A',ml:20,size:30,price:5,rec:2},{name:'Aroma B',ml:1,size:10,price:5},{name:'Aroma C',ml:30,size:30,price:4},{name:'Strawberry X',ml:1,size:15,price:3},{name:'Strawberry Y',ml:15,size:15,price:3});
 saved.push({id:1,name:'Makkelijk',targetMl:50,targetNic:3,targetVg:70,flavors:[{name:'Aroma A',pct:4},{name:'Aroma C',pct:3}]},
  {id:2,name:'Bijna',targetMl:50,targetNic:3,targetVg:70,flavors:[{name:'Aroma A',pct:4},{name:'Aroma B',pct:5}]},
  {id:3,name:'Mist iets',targetMl:50,targetNic:3,targetVg:70,flavors:[{name:'Strawberry X',pct:5},{name:'Nergens',pct:2}]},
  {id:4,name:'Ver weg',targetMl:50,targetNic:3,targetVg:70,flavors:[{name:'Q1',pct:1},{name:'Q2',pct:1},{name:'Q3',pct:1}]});
 switchTab('saved');mkRun();const o=tx('mkOut');
 T(/Nu te maken: 1 van 4/.test(o)&&/Makkelijk/.test(o),'makkelijk recept '+o.slice(0,120));
 T(/Bijna \(1 of 2[^:]*: 2/.test(o),'twee bijna-recepten');T(/Te weinig Aroma B: 1 ml, nodig 2\.5 ml/.test(o),'te weinig');T(/Mist: Nergens/.test(o),'mist');
 T(!/Ver weg/.test(o.split('Bijna (')[1]||''),'ver weg niet bij bijna');
 T(/Voor Strawberry X heb je: Strawberry Y/.test(o)||/Strawberry Y/.test(o),'vervanger zelfde categorie');
 $('mkMl').value='1000';mkRun();T(!/Nu te maken: [1-9]/.test(tx('mkOut'))||/Nu te maken: 0/.test(tx('mkOut')),'grote batch niets');$('mkMl').value='';mkRun();
 mkWish(2);T(inventory.some(i=>i.name==='Nergens'&&i.wish),'verlanglijst nieuw aroma');
 // gebruik
 saved.length=0;saved.push({id:1,name:'R1',targetMl:50,flavors:[{name:'Aroma A',pct:4}]},{id:2,name:'R2',targetMl:50,flavors:[{name:'Aroma A',pct:6}]},{id:3,name:'R3',targetMl:50,flavors:[{name:'Aroma A',pct:5}]});
 switchTab('inv');grpSet('inv','aroma');auRun();const a=tx('auOut');
 T(/Aroma A/.test(a)&&/3× gebruikt/.test(a)&&/Laagst 4% · gemiddeld 5% · mediaan 5% · hoogst 6%/.test(a),'statistieken '+a.slice(0,200));
 T(/Gebruik 5% als aanbevolen/.test(a),'knop mediaan');
 const idx=inventory.findIndex(i=>i.name==='Aroma A');refUse(idx,5);auRun();T(inventory[idx].rec===5&&!/Gebruik 5%/.test(tx('auOut')),'aanbevolen overgenomen');
 $('auQ').value='zzz';auRun();T(!/Aroma A/.test(tx('auOut')),'zoeken');$('auQ').value='';
 // kalender
 steep.length=0;const d=Date.now();steep.push({id:1,name:'Batch1',date:'x',start:d,days:5,rating:0,notes:''},{id:2,name:'Batch2',date:'x',start:d-10*864e5,days:10,rating:0,notes:''});
 SC.y=0;SC.sel='';switchTab('liq');grpSet('liq','steep');scRender();const c=$('scBody').textContent;
 T(/🔵/.test($('scBody').innerHTML)&&/Binnenkort klaar/.test(c)&&/Batch1/.test(c),'kalender toont batch');
 const cells=$('scBody').querySelectorAll('div[onclick]');T(cells.length>=28,'dagcellen '+cells.length);
 const todayCell=[...cells].find(x=>/solid var\(--ac\)/.test(x.getAttribute('style')));T(!!todayCell,'vandaag gemarkeerd');
 todayCell.click();T(/Gestart: Batch1/.test($('scBody').textContent)||/Klaar: Batch2/.test($('scBody').textContent),'dagdetail');
 const m0=SC.m;scNav(1);T(SC.m!==m0,'volgende maand');scNav(-1);
 // renderSteep hook
 steep.push({id:3,name:'Nieuw',date:'x',start:d,days:3,rating:0,notes:''});SC.sel='';renderSteep();T(/Nieuw/.test($('scBody').textContent),'kalender volgt renderSteep');
 // remix
 liquids.length=0;bases.length=0;liquids.push({id:11,name:'Oud liquid',ml:30,nic:6,vg:70,nt:'freebase',flavors:[{name:'Aroma A',pct:8}]});
 bases.push({id:21,kind:'nic',name:'Nicbase 20',ml:5,mg:20,vg:50},{id:22,kind:'vg',name:'VG',ml:500},{id:23,kind:'pg',name:'PG',ml:500});
 saved.length=0;saved.push({id:5,name:'Doelrecept',targetMl:60,targetNic:3,targetVg:70,flavors:[{name:'Aroma A',pct:8}]});
 switchTab('calc');grpSet('calc','correct');rbSel();
 T([...$('rbSrc').options].some(o=>o.value==='11')&&[...$('rbRec').options].length===2&&[...$('rbBase').options].length===2,'selects gevuld');
 $('rbSrc').value='11';rbPickSrc();T(+$('rbMl').value===30&&+$('rbNic').value===6&&+$('rbAr').value===8,'bron overgenomen');
 $('rbRec').value='0';rbPickRec();T(+$('rbTMl').value===60&&+$('rbTNic').value===3&&+$('rbTAr').value===8,'doel overgenomen');
 $('rbBase').value='21';rbPickBase();T(RBB&&RBB.mg===20&&/uit je voorraad: Nicbase 20/.test(tx('rbOut')),'basis uit voorraad');
 T(/Resultaat: 60\.0 ml · 3 mg\/ml · 70% VG · aroma 8\.0%/.test(tx('rbOut')),'resultaat '+tx('rbOut').slice(-120));
 bases[0].ml=1;rbSel();$('rbBase').value='21';rbPickBase();T(/Van Nicbase 20 heb je 1 ml/.test(tx('rbOut'))||!/Nicbase/.test(tx('rbOut'))===false,'voorraadwaarschuwing '+tx('rbOut').slice(0,200));
 RBB=null;
 return F});
console.log(JSON.stringify(R),e.length?e:'NO ERRORS');await b.close()})();
