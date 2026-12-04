const {chromium}=require('/opt/npm-tools/node_modules/playwright');
(async()=>{const b=await chromium.launch({executablePath:'/usr/bin/google-chrome',args:['--no-sandbox']});
const pg=await (await b.newContext({viewport:{width:360,height:800}})).newPage();const e=[];pg.on('pageerror',x=>e.push(x.message));pg.on('console',m=>{if(m.type()==='error')e.push('console:'+m.text())});
await pg.goto('file://'+process.argv[2]);await pg.waitForTimeout(500);
const R=await pg.evaluate(async()=>{const o={},T=(c,m)=>{if(!c)(o.FAIL=o.FAIL||[]).push(m)},set=(id,v)=>{$(id).value=v};
 // Wilson
 T(wlScore(0,0)===0,'w0');T(wlScore(1,1)<wlScore(9,10),'wilson: 1/1 < 9/10');T(wlScore(10,10)>.69&&wlScore(10,10)<.75,'w10 '+wlScore(10,10));
 steep.length=0;steep.push({id:1,name:'A',rating:5},{id:2,name:'B',rating:5},{id:3,name:'B',rating:4},{id:4,name:'B',rating:5},{id:5,name:'B',rating:4});
 saved.length=0;saved.push({id:1,name:'B',targetMl:30,targetNic:3,targetVg:70,nicType:'freebase',flavors:[{name:'Capella - Sweet Strawberry',pct:6},{name:'TPA - Bavarian Cream',pct:3}]});
 switchTab('saved');const rw=wlRows();T(rw[0].name==='B','ranking B boven A');T($('wlOut').textContent.includes('B'),'ranking render');
 // forum export
 fxInit();const t=fxText('0','tabel');T(/Sweet Strawberry \(Capella\) \| 6/.test(t)&&/Flavor total: 9%/.test(t)&&/PG\/VG: 30\/70/.test(t),'forum tabel '+t);
 const l=fxText('0','lijst');T(/6% Sweet Strawberry \(Capella\)/.test(l),'forum lijst');T($('fxOut').textContent.includes('Strength'),'fx toont');
 // mixblad
 let printed='';window.print=()=>{printed='yes'};set('fxSel','0');mbRun();T(printed==='yes'&&$('pa')&&$('pa').innerHTML.includes('Totaal')&&$('pa').innerHTML.includes('☐'),'mixblad');
 // aroma-kaart
 switchTab('inv');akInit();const ix=inventory.findIndex(i=>i.name==='Capella - Sweet Strawberry');set('akSel',ix);akRender();T($('akOut').textContent.includes('Gebruikt in recepten'),'kaart');T($('akOut').textContent.includes('1'),'kaart count');
 akSet(ix,'rate','4');T(+inventory[ix].rate===4&&$('akSel').value==String(ix),'rate opgeslagen, selectie blijft');akSet(ix,'note','test notitie');T(inventory[ix].note==='test notitie','note');
 // vervanger
 set('vzIn','Capella - Sweet Strawberry');set('vzPct','6');vzRun();T($('vzOut').textContent.length>10,'vervanger uitvoer: '+$('vzOut').textContent.slice(0,80));
 set('vzIn','');set('vzCat','fruit');vzRun();T($('vzOut').querySelectorAll('.it').length>=0,'cat fallback');
 // remix: 30ml 3mg 70vg -> 50ml 6mg 70vg, shot 20mg 0vg: a=(300-90)/20=10.5 ; g=35-21-0=14 ; p=20-10.5-14=-4.5 negatief
 set('rmMl',30);set('rmNic',3);set('rmVg',70);set('rmTMl',50);set('rmTNic',3);set('rmTVg',70);set('rmS',20);set('rmSv',0);set('rmF',10);rmCalc();
 // a=(150-90)/20=3 ; g=35-21=14 ; p=20-3-14=3
 const tx=$('rmOut').textContent;T(/3,00 ml/.test(tx)&&/14,00 ml/.test(tx),'remix cijfers '+tx);T(/6,00%/.test(tx),'smaak daalt 10->6');
 set('rmTNic',1);rmCalc();T($('rmOut').textContent.includes('al sterker'),'te sterk waarschuwing');
 set('rmTMl',20);rmCalc();T($('rmOut').textContent.includes('groter'),'volume kleiner geweigerd');
 set('rmAMl',10);set('rmANic',6);set('rmAVg',70);set('rmBMl',30);set('rmBNic',0);set('rmBVg',50);rmMix();T(/40,0 ml/.test($('rmOut2').textContent)&&/1,5 mg\/ml/.test($('rmOut2').textContent)&&/55,0% VG/.test($('rmOut2').textContent),'twee flessen '+$('rmOut2').textContent);
 // coil status
 switchTab('gear');gear.length=0;devs.length=0;const D=864e5,N=Date.now();
 gear.push({id:7,k:'coil',name:'Coil X',qty:5,min:1});
 devs.push({id:1,name:'Testmod',status:'act',coils:[{c:7,n:'Coil X',t:N-20*D,end:N-10*D},{c:7,n:'Coil X',t:N-10*D,end:N-0.1*D},{c:7,n:'Coil X',t:N-9*D}]});
 csRender();T($('csOut').textContent.includes('Testmod'),'coil kaart');T(/bijna|vervang|in orde|nog geen/.test($('csOut').textContent),'coil status '+$('csOut').textContent.slice(0,150));
 devs.length=0;csRender();T($('csOut').textContent.includes('coil in gebruik'),'leeg');
 return o});
console.log(JSON.stringify(R),e.length?e:'NO ERRORS');await b.close()})();
