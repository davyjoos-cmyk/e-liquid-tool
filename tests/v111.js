const {chromium}=require('/opt/npm-tools/node_modules/playwright');
(async()=>{const b=await chromium.launch({executablePath:'/usr/bin/google-chrome',args:['--no-sandbox']});const pg=await (await b.newContext({viewport:{width:360,height:800}})).newPage();const e=[];pg.on('pageerror',x=>e.push(x.message));
await pg.goto('file://'+process.argv[2]);await pg.waitForTimeout(800);await pg.addStyleTag({content:'#bkBar,#undoBar{display:none!important}'});const F=[],T=(c,m)=>{if(!c)F.push(m)};const ev=f=>pg.evaluate(f);
// 1 nicotinemix rekenen
let r=await ev(()=>{liquids.length=0;$('lmMl').value=100;$('lmV').value=100;$('lmNic').value=6;$('lmVg').value=70;$('lmBm').value=20;$('lmBv').value=50;$('lmMx').checked=true;$('lmBm2').value=20;$('lmBv2').value=100;$('lmSh').value=50;LM.rows=[{name:'X',pct:'10'}];lmRowsRender();lmCalc();
 const q=lmRecipe(),t=$('lmOut').textContent;return{n1:q.nicMl1,n2:q.nicMl2,vg:q.vgMl,pg:q.pgMl,t}});
T(Math.abs(r.n1-15)<1e-6&&Math.abs(r.n2-15)<1e-6&&Math.abs(r.vg-(70-7.5-15))<1e-6&&Math.abs(r.pg-(100-30-10-47.5))<1e-6&&/Nicotineshot 1/.test(r.t)&&/Nicotineshot 2/.test(r.t),'nicmix rekenen '+JSON.stringify(r));
// 2 opslaan en tonen en filteren
r=await ev(()=>{$('lmName').value='Mix';$('lmRoom').value='Z';$('lmB').value=100;lmNt('freebase');$('lmNt2').value='salts';lmAdd();const l=liquids[0];const a={nt:l.nt,nt2:l.nt2,sh:l.nb2&&l.nb2.share,m2:l.rcp&&l.rcp.nicMl2,off:!$('lmMx').checked,txt:$('liqs').textContent.includes('mix: freebase + salt')};
 V69.nt='salts';renderLiquids();a.fs=[...$('liqs').children].filter(x=>x.classList.contains('it')&&x.style.display!=='none').length;V69.nt='freebase';renderLiquids();a.ff=[...$('liqs').children].filter(x=>x.classList.contains('it')&&x.style.display!=='none').length;V69.nt='';renderLiquids();return a});
T(r.nt==='freebase'&&r.nt2==='salts'&&r.sh===50&&Math.abs(r.m2-15)<.01&&r.off&&r.txt&&r.fs===1&&r.ff===1,'nicmix opslaan/filter '+JSON.stringify(r));
// 3 zonder mix ongewijzigd
r=await ev(()=>{$('lmMx').checked=false;$('lmMl').value=100;$('lmV').value=100;$('lmNic').value=6;lmCalc();const q=lmRecipe();return{n:q.nicMl,mix:!!q.mix}});
T(Math.abs(r.n-30)<1e-6&&!r.mix,'zonder mix ongewijzigd '+JSON.stringify(r));
// 4 aroma hernoemen
r=await ev(()=>{inventory.length=0;saved.length=0;liquids.length=0;inventory.push({id:1,name:'Capella - Strawbery',ml:5,size:30},{id:2,name:'FA - Vanilla',ml:5,size:30});saved.push({id:3,name:'R',flavors:[{name:'Capella - Strawbery',pct:5}]});liquids.push({id:4,t:Date.now(),date:'x',name:'L',ml:10,nic:0,vg:70,nt:'freebase',flavors:[{name:'capella - strawbery',pct:4}],room:'Z'});
 editIdx=0;renderInventory();const has=!!$('v70rn');$('v70rn').value='Capella - Strawberry';v70Rename(0);const a={has,inv:inventory[0].name,rec:saved[0].flavors[0].name,liq:liquids[0].flavors[0].name,ls:JSON.parse(localStorage.getItem('vape_saved_recipes'))[0].flavors[0].name};
 $('v70rn').value='FA - vanilla';v70Rename(0);a.dupBlocked=inventory[0].name==='Capella - Strawberry';return a});
T(r.has&&r.inv==='Capella - Strawberry'&&r.rec==='Capella - Strawberry'&&r.liq==='Capella - Strawberry'&&r.ls==='Capella - Strawberry'&&r.dupBlocked,'hernoemen '+JSON.stringify(r));
// 5 namen koppelen
r=await ev(()=>{saved.length=0;liquids.length=0;saved.push({id:5,name:'R2',flavors:[{name:'Strawberry',pct:5},{name:'Totaal onbekend',pct:2}]});scShow();const txt=$('zcBox').textContent;const a={has:/Namen koppelen/.test(txt)};const btn=[...$('zcBox').querySelectorAll('button')].find(x=>/Capella - Strawberry/.test(x.textContent));a.btn=!!btn;if(btn)btn.click();a.rec=saved[0].flavors[0].name;a.other=saved[0].flavors[1].name;return a});
T(r.has&&r.btn&&r.rec==='Capella - Strawberry'&&r.other==='Totaal onbekend','namen koppelen '+JSON.stringify(r));
T(await ev(()=>document.documentElement.scrollWidth<=360),'geen overflow');
console.log(JSON.stringify(F),e.length?e:'NO ERRORS');await b.close()})();
