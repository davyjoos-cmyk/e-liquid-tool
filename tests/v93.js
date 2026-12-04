const {chromium}=require('/opt/npm-tools/node_modules/playwright');
const HTML=`<html><head><title>Mijn recept</title><script type="application/ld+json">{"@context":"https://schema.org","@type":"Recipe","name":"Aardbei Custard","recipeIngredient":["TPA Bavarian Cream 3%","Capella Sweet Strawberry 6%","Inawera Custard 4%"]}</script></head><body><p>x</p></body></html>`;
const INIT=`(function(){window.__calls=[];window.__files=[];
 const R={'LocalNotifications.checkPermissions':()=>({display:'granted'}),'LocalNotifications.checkExactNotificationSetting':()=>({exact_alarm:'granted'}),
  'CapacitorHttp.request':a=>String(a.url).includes('raw.githubusercontent')?({status:200,data:'const V="eliquid-lab-v9.9.9"'}):({status:200,data:${JSON.stringify(HTML)}}),
  'FolderBackup.readAll':()=>({files:window.__files})};
 const mk=n=>new Proxy({},{get:(t,m)=>{if(m==='then')return undefined;if(m==='addListener')return async()=>({remove(){}});return async a=>{window.__calls.push([n,m,a]);const f=R[n+'.'+m];return f?f(a):{}}}});
 window.Capacitor={isNativePlatform:()=>true,registerPlugin:n=>mk(n)}})();`;
(async()=>{const b=await chromium.launch({executablePath:'/usr/bin/google-chrome',args:['--no-sandbox']});
const mkpg=async(native)=>{const pg=await (await b.newContext({viewport:{width:390,height:844}})).newPage();const e=[];pg.on('pageerror',x=>e.push(x.message));pg.on('console',m=>{if(m.type()==='error')e.push('console:'+m.text())});if(native)await pg.addInitScript(INIT);await pg.goto('file://'+process.argv[2]);await pg.addStyleTag({content:'#bkBar,#undoBar{display:none!important}'});await pg.waitForTimeout(native?4200:700);return{pg,e}};
const F=[];const T=(c,m)=>{if(!c)F.push(m)};
{const{pg,e}=await mkpg(false);
 // 3. drager
 const d=await pg.evaluate(()=>{const it=inventory[0];const nm=it.name;flavors=[{name:nm,pct:10}];$('targetMl').value=100;$('targetNic').value=0;$('targetVg').value=70;const out={};
  const run=()=>{const c=calc();return{vg:c.vgMl,pg:c.pgMl,fl:c.flMl,nic:c.nicMl,sum:c.vgMl+c.pgMl+c.flMl+c.nicMl}};
  delete it.carrier;delete it.dil;it.base='PG';out.a=run();out.avg0=aVg(nm);
  it.carrier='VG';it.dil=50;out.b=run();out.avg1=aVg(nm);
  it.carrier='H2O';it.dil=50;out.c=run();out.aw=aW(nm);
  it.carrier='';delete it.dil;it.base='VG';out.d=run();out.avg2=aVg(nm);return out});
 T(d.avg0===0&&Math.abs(d.avg1-.5)<1e-9&&d.avg2===1&&Math.abs(d.aw-.5)<1e-9,'aVg/aW '+JSON.stringify([d.avg0,d.avg1,d.avg2,d.aw]));
 T(Math.abs(d.a.sum-100)<.02&&Math.abs(d.b.sum-100)<.02&&Math.abs(d.c.sum-100)<.02&&Math.abs(d.d.sum-100)<.02,'som blijft totaal '+JSON.stringify([d.a.sum,d.b.sum,d.c.sum,d.d.sum]));
 T(Math.abs((d.a.vg-d.b.vg)-5)<.02&&Math.abs((d.a.vg-d.d.vg)-10)<.02,'VG-aandeel van aroma wordt afgetrokken '+JSON.stringify([d.a.vg,d.b.vg,d.d.vg]));
 // 2. herbouwen
 const rb=await pg.evaluate(()=>{const s=(id,v)=>{$(id).value=v};s('rbMl',30);s('rbNic',6);s('rbVg',70);s('rbAr',8);s('rbTMl',60);s('rbTNic',3);s('rbTVg',70);s('rbTAr',8);rbRun();const p={V:30,n0:6,v0:70,a0:8,nT:3,vT:70,aT:8};const r=rbSolve(p,60);const t1=$('rbOut').textContent;
  s('rbTMl',30);rbRun();const t2=$('rbOut').textContent;s('rbNic',0);s('rbTMl',60);s('rbTNic',3);s('rbAr',0);s('rbTAr',0);rbRun();const r2=rbSolve({V:30,n0:0,v0:70,a0:0,nT:3,vT:70,aT:0},60);const c=calc();
  return{r,t1,t2,r2,bm:c.bm,sum:r.nic+r.ar+r.vg+r.pg,sum2:r2.nic+r2.ar+r2.vg+r2.pg}});
 T(Math.abs(rb.r.nic)<1e-9&&Math.abs(rb.r.ar-2.4)<1e-9&&Math.abs(rb.r.vg-21)<1e-9&&Math.abs(rb.r.pg-6.6)<1e-9,'herbouw verdunnen '+JSON.stringify(rb.r));
 T(Math.abs(rb.sum-30)<1e-9&&Math.abs(rb.sum2-30)<1e-9,'herbouw som = bij te voegen volume');
 T(Math.abs(rb.r2.nic-180/rb.bm)<1e-9,'herbouw nicotine bijvoegen');
 T(/Toevoegen: 30\.00 ml/.test(rb.t1)&&!/vanaf/.test(rb.t1),'herbouw tekst haalbaar '+rb.t1.slice(0,80));
 T(/Zo kan het niet/.test(rb.t2),'herbouw onmogelijk gemeld '+rb.t2.slice(0,100));
 // 6. bouwsteen
 const sb=await pg.evaluate(()=>{flavors=[];renderFlavors();sbRender();$('sbSel').value='0';sbInfo();const S=saved[0].flavors.reduce((a,f)=>a+f.pct,0);$('sbPct').value=4.5;$('sbPct').dataset.t=1;sbAdd();const a=flavors.map(f=>[f.name,f.pct]);sbAdd();return{S,a,b:flavors.map(f=>f.pct),opts:$('sbSel').options.length,info:$('sbInfo').textContent}});
 T(sb.S===9&&sb.a.length===2&&Math.abs(sb.a[0][1]-3)<1e-9&&Math.abs(sb.a[1][1]-1.5)<1e-9&&Math.abs(sb.b[0]-6)<1e-9,'bouwsteen verhouding '+JSON.stringify(sb));
 // 17. link (gewone browser: fetch)
 const lk=await pg.evaluate(async(H)=>{window.fetch=async()=>({text:async()=>H});$('lkUrl').value='https://x.test/r';await lkGo();const n=imp?imp.rows.length:0;const tt=lkText('<html><body><h1>Tabel</h1><table><tr><td>TPA Bavarian Cream</td><td>3</td></tr><tr><td>Capella Strawberry</td><td>6</td></tr></table></body></html>');return{n,names:imp?imp.rows.map(r=>r.disp):[],tt}},HTML);
 T(lk.n===3,'link: 3 aroma\'s '+JSON.stringify(lk));T(/Bavarian Cream \| 3\n/.test(lk.tt),'tabelrij naar " | " '+JSON.stringify(lk.tt));
 const lk2=await pg.evaluate(async()=>{window.fetch=async()=>{throw new Error('cors')};const t=$('toast');$('lkUrl').value='https://x.test/r';await lkGo();return t.textContent});T(/browser mag deze site niet/.test(lk2),'link: foutmelding zonder apk '+lk2);
 // 18. bestanden
 const fi=pg.locator('#lkCard input[type=file]');
 const nS=await pg.evaluate(()=>saved.length);
 await fi.setInputFiles({name:'r.json',mimeType:'application/json',buffer:Buffer.from(JSON.stringify({recipes:[{name:'R1',nicotine:3,vg:70,flavors:[{name:'Bavarian Cream',vendor:'TPA',percentage:3},{name:'Strawberry',percentage:5}]},{name:'R2',flavors:[{name:'Custard X',pct:2}]}]}))});await pg.waitForTimeout(200);
 T(await pg.evaluate(()=>fiList.length===2&&fiList[0].mg===3&&fiList[0].vg===70&&fiList[0].rows[0].name==='TPA Bavarian Cream'),'json: 2 recepten');
 await pg.evaluate(()=>fiAll());T(await pg.evaluate(n=>saved.length===n+2&&saved.some(r=>r.name==='R1'&&r.targetNic===3&&r.flavors.length===2),nS),'json: alles opgeslagen');
 await fi.setInputFiles({name:'a.csv',mimeType:'text/csv',buffer:Buffer.from('recipe;flavor;vendor;percent;nic\nAard;Custard;Inawera;4;6\nAard;Strawberry;Capella;6;6\nBan;Banana;TPA;5;3\n')});await pg.waitForTimeout(200);
 T(await pg.evaluate(()=>fiList.length===2&&fiList[0].name==='Aard'&&fiList[0].rows.length===2&&fiList[0].mg===6),'csv recepten');
 await pg.evaluate(()=>fiOne(0));T(await pg.evaluate(()=>imp&&imp.name==='Aard'&&imp.mg===6&&imp.rows.length===2&&/Aard/.test($('impOut').innerHTML)),'bekijk in importkaart');
 const nI=await pg.evaluate(()=>inventory.length);
 await fi.setInputFiles({name:'s.csv',mimeType:'text/csv',buffer:Buffer.from('Name,Brand,SG,Price,Stock\nFoo Bar,TPA,"1,03","4,5",10\nBaz,Capella,1.04,3,0\n')});await pg.waitForTimeout(200);
 T(await pg.evaluate(n=>{const a=inventory.find(i=>i.name==='TPA - Foo Bar'),b=inventory.find(i=>i.name==='Capella - Baz');return inventory.length===n+2&&a&&a.ml===10&&a.price===4.5&&a.d===1.03&&b&&b.wish&&!a.wish},nI),'csv voorraad');
 await fi.setInputFiles({name:'x.json',mimeType:'application/json',buffer:Buffer.from('{"a":1}')});await pg.waitForTimeout(150);T(await pg.evaluate(()=>/Geen recepten/.test($('toast').textContent)),'onbekend bestand netjes gemeld');
 // 20. samenvoegen
 const sy=await pg.evaluate(()=>{const n0=saved.length,i0=inventory.length;const mod=structuredClone(saved[0]);mod.name='ANDERS';const m=syMerge({savedRecipes:[{id:555,name:'Nieuw',targetMl:60,targetNic:3,targetVg:70,flavors:[]},mod],inventory:[{id:888,name:'Z - New',ml:5}]});
  const m2=syMerge({savedRecipes:[{id:555,name:'Nieuw',targetMl:60,targetNic:3,targetVg:70,flavors:[]}]});
  return{m,m2,n:saved.length-n0,i:inventory.length-i0,keep:saved[0].name!=='ANDERS',ls:JSON.parse(localStorage.getItem('vape_saved_recipes')).some(r=>r.id===555)}});
 T(sy.m.added===2&&sy.m.conf===1&&sy.n===1&&sy.i===1&&sy.keep&&sy.ls&&sy.m2.added===0,'samenvoegen '+JSON.stringify(sy));
 await pg.evaluate(()=>switchTab('bkp'));T(await pg.evaluate(()=>/Nu synchroniseren/.test($('syBox').textContent)&&/alleen in de apk/.test($('syBox').textContent)),'sync-kaart (browser)');
 await pg.locator('#syBox input[type=file]').setInputFiles({name:'b.json',mimeType:'application/json',buffer:Buffer.from(JSON.stringify({inventory:[{id:991,name:'Y - File',ml:1}],savedRecipes:[]}))});await pg.waitForTimeout(200);
 T(await pg.evaluate(()=>inventory.some(i=>i.id===991)),'samenvoegen met bestand');
 console.log('BROWSER',JSON.stringify(F),e.length?e:'NO ERRORS');await pg.close()}
{const{pg,e}=await mkpg(true);const A=[];const T2=(c,m)=>{if(!c)A.push(m)};
 const r=await pg.evaluate(async(H)=>{const out={};$('lkUrl').value='https://x.test/r';await lkGo();out.n=imp?imp.rows.length:0;
  store('vape_natbk',{on:1,name:'Telefoon/Sync',t:0});const me=SY_PFX+syDev()+'.json';
  window.__files=[{name:'eliquid-sync-zzz.json',data:JSON.stringify({inventory:[{id:777,name:'Q - Remote',ml:3}],savedRecipes:[]})},{name:me,data:'{"inventory":[{"id":1234,"name":"eigen-oud"}]}'}];
  await syRun();const w=__calls.filter(c=>c[0]==='FolderBackup'&&c[1]==='write').pop();out.q=inventory.some(i=>i.id===777);out.own=inventory.some(i=>i.id===1234);out.wname=w&&w[2].name===me;out.wdata=w&&/Q - Remote/.test(w[2].data);out.rd=__calls.some(c=>c[1]==='readAll'&&c[2].prefix==='eliquid-sync-');out.t=!!load('vape_synct',0);
  // automatisch
  store('vape_sync',1);store('vape_synct',0);window.__files=[];const w0=__calls.filter(c=>c[1]==='write').length;await syRun(true);out.auto=__calls.filter(c=>c[1]==='write').length===w0+1;
  switchTab('bkp');out.ui=/Map: Telefoon\/Sync/.test($('syBox').textContent);return out},HTML);
 T2(r.n===3,'native link '+r.n);T2(r.q&&!r.own&&r.wname&&r.wdata&&r.rd&&r.t,'sync apk '+JSON.stringify(r));T2(r.auto&&r.ui,'sync auto/ui '+JSON.stringify(r));
 console.log('NATIVE',JSON.stringify(A),e.length?e:'NO ERRORS');await pg.close()}
await b.close()})();
