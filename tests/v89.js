const {chromium}=require('/opt/npm-tools/node_modules/playwright');
const INIT=`(function(){window.__calls=[];window.__price='1.79';
 const html=()=>'<html><head><title>x</title><script type="application/ld+json">'+JSON.stringify({'@context':'https://schema.org','@type':'Product',name:'Strawberry Ripe - TFA',brand:{'@type':'Brand',name:'The Flavor Apprentice'},offers:{'@type':'Offer',price:window.__price,priceCurrency:'GBP'}})+'</script></head><body><nav>menu</nav><main><h1>Strawberry Ripe - TFA</h1><p>Water soluble.</p><p>Ingredients: Artificial flavors, Propylene Glycol.</p><p>Recommended dosage: 4%. Maceration time: 7 days</p></main><footer>foot</footer></body></html>';
 const R={'LocalNotifications.checkPermissions':()=>({display:'granted'}),'LocalNotifications.getPending':()=>({notifications:[]}),'LocalNotifications.checkExactNotificationSetting':()=>({exact_alarm:'granted'}),
  'CapacitorHttp.request':()=>({status:200,data:html()}),'Filesystem.getUri':()=>({uri:'file:///cache/x'}),'FolderBackup.status':()=>({set:true,name:'Drive'}),'FolderBackup.pick':()=>({name:'Drive/Backups',uri:'content://x'}),
  'BarcodeScanner.scan':()=>({barcodes:[{rawValue:'8712345678901'}]}),'BarcodeScanner.isGoogleBarcodeScannerModuleAvailable':()=>({available:true})};
 const mk=n=>new Proxy({},{get:(t,m)=>{if(m==='then')return undefined;return async a=>{window.__calls.push([n,m,a]);const f=R[n+'.'+m];return f?f(a):{}}}});
 window.Capacitor={isNativePlatform:()=>true,registerPlugin:n=>mk(n)}})();`;
(async()=>{const b=await chromium.launch({executablePath:'/usr/bin/google-chrome',args:['--no-sandbox']});
const newPg=async(qs)=>{const pg=await (await b.newContext({viewport:{width:360,height:800}})).newPage();const e=[];pg.on('pageerror',x=>e.push(x.message));pg.on('console',m=>{if(m.type()==='error')e.push('console:'+m.text())});pg.on('dialog',d=>d.accept());await pg.addInitScript(INIT);await pg.goto('file://'+process.argv[2]+(qs||''));return{pg,e}};
const o={};
{const{pg,e}=await newPg();await pg.waitForTimeout(4500);
 const R=await pg.evaluate(async()=>{const T=(c,m)=>{if(!c)(o.FAIL=o.FAIL||[]).push(m)},o={},C=()=>window.__calls,N=(n,m)=>C().filter(c=>c[0]===n&&c[1]===m);
  T(NAT.ok,'NAT.ok');T($('apkCard').style.display===''&&$('pwCard').style.display===''&&$('wsNat').style.display==='','kaarten zichtbaar');
  steep.length=0;steep.push({id:7,name:'Testmix',start:Date.now(),days:5});devs.length=0;devs.push({id:1,name:'Pod A',status:'act',fills:[{t:Date.now()-1e6,ml:1.5,nc:6,lq:null}]});
  store('vape_ntquiet',0);
  await natEnable();T(lsNum('vape_natnt',0)===1,'meldingen aan');let sc=N('LocalNotifications','schedule');T(sc.length>=1&&JSON.stringify(sc[sc.length-1][2]).includes('Steep klaar'),'steep gepland '+JSON.stringify(sc.map(x=>x[2])).slice(0,200));
  $('natDon').checked=true;$('natDt').value='20:30';natDaily();await new Promise(r=>setTimeout(r,200));sc=N('LocalNotifications','schedule');const last=JSON.stringify(sc[sc.length-1][2]);T(/910001/.test(last)&&/"hour":20/.test(last)&&/"minute":30/.test(last),'dagsamenvatting '+last.slice(0,200));
  T(N('LocalNotifications','cancel').length>=1,'oude ids geannuleerd');
  $('natAlT').value='Mix proeven';const d=new Date(Date.now()+864e5);$('natAlD').value=d.getFullYear()+'-'+String(d.getMonth()+1).padStart(2,'0')+'-'+String(d.getDate()).padStart(2,'0')+'T12:00';natAlarmAdd();await new Promise(r=>setTimeout(r,200));T(natAlarms().length===1,'alarm bewaard');sc=N('LocalNotifications','schedule');T(JSON.stringify(sc[sc.length-1][2]).includes('Mix proeven'),'alarm gepland');natAlarmDel(natAlarms()[0].id);T(natAlarms().length===0,'alarm weg');
  natStats();T(N('WidgetBridge','setStats').length>=1&&/ml/.test(N('WidgetBridge','setStats').pop()[2].line),'widget tekst');
  await natBkPick();const w=N('FolderBackup','write');T(w.length===1&&/^eliquid-backup-\d{4}-\d\d-\d\d\.json$/.test(w[0][2].name)&&w[0][2].keep===14&&JSON.parse(w[0][2].data).inventory!==undefined,'back-up geschreven '+JSON.stringify(w[0]&&w[0][2].name));T(load('vape_natbk',{}).t>0,'tijd bewaard');
  const nb=N('FolderBackup','write').length;await natBkRun(false);T(N('FolderBackup','write').length===nb,'niet dubbel binnen 20u');
  await outFile('x.json',new Blob(['{}']));const wf=N('Filesystem','writeFile');T(wf.length>=1&&wf[wf.length-1][2].data==='e30='&&wf[wf.length-1][2].directory==='CACHE','outFile via Filesystem');T(N('Share','share').length>=1&&N('Share','share')[0][2].files[0]==='file:///cache/x','share');
  inventory.length=0;inventory.push({id:1,name:'Banana (TPA)',ml:10,size:10,price:2.5,shop:'S',rec:3});await natShareInv();T(N('Filesystem','writeFile').pop()[2].path==='eliquid-voorraad.csv','csv');T(natInvCsv().includes('Banana (TPA)'),'csv inhoud');
  await natShareRec();T(N('Filesystem','writeFile').pop()[2].path==='eliquid-recepten.json','recepten');
  // shop ophalen
  switchTab('inv');$('wsUrl').value='https://nomnomz.co.uk/products/strawberry-ripe-tfa';await wsFetch();T(/Price: £1\.79/.test($('wsTxt').value),'tekst '+$('wsTxt').value.slice(0,120));T(wsR&&wsR.name==='Strawberry Ripe'&&wsR.price===1.79&&wsR.cur==='£'&&wsR.rec===4&&wsR.steep===7&&wsR.carrier==='PG'&&/nomnomz/.test(wsR.url),'parse '+JSON.stringify(wsR));
  wsAdd();T(pwList().length===1&&pwList()[0].hist[0].p===1.79,'prijs gevolgd '+JSON.stringify(pwList()));T(inventory.some(i=>/Strawberry Ripe/.test(i.name)&&/nomnomz/.test(i.url||'')),'url bij item');
  window.__price='1.49';await pwCheck(true);T(pwList()[0].hist.length===2&&pwList()[0].hist[1].p===1.49,'nieuwe prijs');T(JSON.stringify(N('LocalNotifications','schedule').pop()[2]).includes('Prijsdaling'),'prijsdaling melding');T(/-17%/.test($('pwBody').textContent),'prijs getoond '+$('pwBody').textContent.slice(0,120));
  window.__price='1.60';$('pwUrl').value='https://esmokingspain.es/x';await pwAddManual();T(pwList().length===2,'handmatig volgen');pwDel(pwList()[1].id);T(pwList().length===1,'niet meer volgen');
  // scanner
  inventory.length=0;inventory.push({id:5,name:'Banana',ml:10,size:10,price:1});scanSt={mode:'link',idx:0};await scanStart();T(inventory[0].barcode==='8712345678901','barcode gekoppeld');
  window.elHandle=t=>{window.__qr=t};await qsOpen();T(window.__qr==='8712345678901'&&N('BarcodeScanner','scan').pop()[2].formats[0]==='QrCode','qr native');
  natAct('today');T($('tab-today').classList.contains('on'),'natAct');
  apkRender();T(/Automatische back-up/.test($('apkBody').textContent),'apk-kaart');return o});
 console.log('A',JSON.stringify(R),e.length?e:'NO ERRORS');await pg.close()}
{const{pg,e}=await newPg('?title='+encodeURIComponent('Strawberry Ripe - TFA')+'&url='+encodeURIComponent('https://nomnomz.co.uk/products/strawberry-ripe-tfa'));await pg.waitForTimeout(3000);
 const t=await pg.evaluate(()=>({txt:$('wsTxt').value.slice(0,80),price:wsR&&wsR.price}));console.log('B',JSON.stringify(t),/Price: £1\.79/.test(t.txt)&&t.price===1.79?'ok':'FOUT',e.length?e:'NO ERRORS')}
await b.close()})();
