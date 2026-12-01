const {chromium}=require('/opt/npm-tools/node_modules/playwright');
(async()=>{const b=await chromium.launch({executablePath:'/usr/bin/google-chrome',args:['--no-sandbox']});const pg=await (await b.newContext({viewport:{width:360,height:800}})).newPage();const e=[];pg.on('pageerror',x=>e.push(x.message));
await pg.goto('file://'+process.argv[2]);await pg.waitForTimeout(800);await pg.addStyleTag({content:'#bkBar,#undoBar{display:none!important}'});const F=[],T=(c,m)=>{if(!c)F.push(m)};const ev=f=>pg.evaluate(f);
// 1 zonder mix ongewijzigd
let r=await ev(()=>{flavors.length=0;$('targetMl').value=100;$('targetNic').value=6;$('targetVg').value=70;$('nicBaseMg').value=20;$('nicBaseVg').value=50;const c=calc();return{n:c.nicMl,v:c.vgMl,p:c.pgMl,nm:!!c.nm}});
T(Math.abs(r.n-30)<1e-6&&Math.abs(r.v-55)<1e-6&&!r.nm,'zonder mix '+JSON.stringify(r));
// 2 mix aanzetten via UI
r=await ev(()=>{$('nb2On').checked=true;nb2Toggle();$('nb2m2').value=20;$('nb2v2').value=100;$('nb2s').value=50;nb2In();const c=calc();return{n:c.nicMl,v:c.vgMl,p:c.pgMl,nm:c.nm&&c.nm.map(x=>[x.t,+x.ml.toFixed(3)]),vis:$('nicBaseMg').closest('.g2').style.display,eff:$('nicBaseMg').value+'/'+$('nicBaseVg').value}});
T(Math.abs(r.n-30)<1e-6&&Math.abs(r.v-(70-22.5))<1e-6&&Math.abs(r.p-22.5)<1e-6&&r.nm[0][1]===15&&r.nm[1][0]==='salts'&&r.vis==='none','mix 20/20 '+JSON.stringify(r));
// 3 verschillende sterkte
r=await ev(()=>{$('nb2m2').value=40;nb2In();const c=calc();return{n:c.nicMl,a:c.nm[0].ml,b:c.nm[1].ml,mgTot:c.nm[0].ml*20+c.nm[1].ml*40,sum:c.nicMl+c.flMl+c.vgMl+c.pgMl}});
T(Math.abs(r.n-22.5)<1e-4&&Math.abs(r.a-15)<1e-4&&Math.abs(r.b-7.5)<1e-4&&Math.abs(r.mgTot-600)<1e-3&&Math.abs(r.sum-100)<1e-6,'mix 20/40 '+JSON.stringify(r));
// 4 weergave
r=await ev(()=>{calcNow();return{out:$('nb2Out').textContent,sheet:(()=>{let t='';const o=copy;window.copy=(x)=>{t=x};copySheet();window.copy=o;return t})(),steps:mixList().filter(s=>s.k==='nic').map(s=>[s.mg,+s.ml.toFixed(2),s.vgf])}});
T(/Nic salt 40 mg\/ml/.test(r.out)&&/Freebase 20 mg\/ml/.test(r.out)&&r.steps.length===2&&r.steps[1][0]===40&&r.steps[1][2]===1,'weergave '+JSON.stringify(r).slice(0,300));
// 5 recept opslaan en laden
r=await ev(()=>{const cr=curRecipe();const a={has:!!cr.nb2&&cr.nb2.mg2===40};$('nb2On').checked=false;nb2Toggle();a.off=!NB2.on&&$('nicBaseMg').value==='20';applyR(cr);a.on=NB2.on===1&&NB2.mg2===40&&$('nb2m2').value==='40';a.n=+calc().nicMl.toFixed(2);const plain=Object.assign({},cr);delete plain.nb2;applyR(plain);a.offAgain=NB2.on===0&&$('nicBaseMg').value==='20'&&!calc().nm;return a});
T(r.has&&r.off&&r.on&&r.n===22.5&&r.offAgain,'recept opslaan/laden '+JSON.stringify(r));
// 6 voorraad aftrekken
r=await ev(()=>{bases.length=0;bases.push({id:1,kind:'nic',name:'FB',ml:100,mg:20,vg:50,nt:'freebase'},{id:2,kind:'nic',name:'SALT',ml:100,mg:40,vg:100,nt:'salts'});applyR(Object.assign(curRecipe(),{nb2:{mg1:20,vg1:50,t2:'salts',mg2:40,vg2:100,share:50}}));$('nicSel').innerHTML='<option value=""></option><option value="1">FB</option>';$('nicSel').value='1';nb2Stock();$('nicSel2').value='2';const miss=[];useBases(miss);return{a:bases[0].ml,b:bases[1].ml,miss}});
T(Math.abs(r.a-85)<.01&&Math.abs(r.b-92.5)<.01&&r.miss.length===0,'voorraad aftrekken '+JSON.stringify(r));
// 7 lmFromRecipe
r=await ev(()=>{lmFromRecipe();return{mx:$('lmMx').checked,bm2:$('lmBm2').value,bm:$('lmBm').value}});
T(r.mx&&r.bm2==='40'&&r.bm==='20','naar liquid toevoegen '+JSON.stringify(r));
T(await ev(()=>document.documentElement.scrollWidth<=360),'geen overflow');
console.log(JSON.stringify(F),e.length?e:'NO ERRORS');await b.close()})();
