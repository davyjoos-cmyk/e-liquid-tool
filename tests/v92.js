const {chromium}=require('/opt/npm-tools/node_modules/playwright');
const INIT=`(function(){window.__calls=[];window.__upd='ok';
 const R={'LocalNotifications.checkPermissions':()=>({display:'granted'}),'LocalNotifications.checkExactNotificationSetting':()=>({exact_alarm:'granted'}),
  'CapacitorHttp.request':a=>String(a.url).includes('raw.githubusercontent')?({status:200,data:'const V="eliquid-lab-v9.9.9"'}):({status:200,data:'<html><title>x</title></html>'}),
  'AppUpdate.install':()=>window.__upd==='perm'?{needPermission:true}:window.__upd==='same'?{installed:false,version:'5.29.0'}:{installed:true,version:'9.9.9'},
  'Ocr.recognize':()=>({text:'TFA Strawberry Ripe\\n10 ml 0% nicotine\\n£1.79'}),
  'ElabCalendar.requestAccess':()=>({granted:true}),'ElabCalendar.status':()=>({granted:true}),'ElabCalendar.add':()=>({id:String(100+window.__calls.filter(c=>c[1]==='add').length)}),
  'LabelPrint.printPage':()=>({}),'LabelPrint.printImage':()=>({})};
 const mk=n=>new Proxy({},{get:(t,m)=>{if(m==='then')return undefined;if(m==='addListener')return async()=>({remove(){}});return async a=>{window.__calls.push([n,m,a]);const f=R[n+'.'+m];return f?f(a):{}}}});
 window.Capacitor={isNativePlatform:()=>true,registerPlugin:n=>mk(n)}})();`;
(async()=>{const b=await chromium.launch({executablePath:'/usr/bin/google-chrome',args:['--no-sandbox']});
const mkpg=async(native)=>{const pg=await (await b.newContext({viewport:{width:390,height:844}})).newPage();const e=[];pg.on('pageerror',x=>e.push(x.message));pg.on('console',m=>{if(m.type()==='error')e.push('console:'+m.text())});if(native)await pg.addInitScript(INIT);await pg.goto('file://'+process.argv[2]);await pg.addStyleTag({content:'#bkBar,#undoBar{display:none!important}'});await pg.waitForTimeout(native?4200:700);return{pg,e}};
const F=[];const T=(c,m)=>{if(!c)F.push(m)};
// ---- autocomplete (gewone browser)
{const{pg,e}=await mkpg(false);
 await pg.evaluate(()=>{inventory[0].room='Zolder';inventory[0].shop='Vapor-Shop';liquids.push({id:9,t:1,name:'Banaan Custard',ml:30,nic:3,vg:70,nt:0,flavors:[],note:'',date:'',cpm:0})});
 const inp=pg.locator('#flavors input[placeholder=Aroma]').first();await inp.click();await inp.fill('');await inp.type('bavar',{delay:20});
 T(await pg.evaluate(()=>getComputedStyle($('axPop')).display==='block'&&AX.items.length>0&&AX.items.every(s=>/bavar/i.test(s))),'aroma-lijst');
 T(await pg.evaluate(()=>!document.querySelector('#flavors input').hasAttribute('list')),'list-attr weg');
 const first=await pg.evaluate(()=>AX.items[0]);await pg.locator('#axPop div').first().click();
 T(await pg.evaluate(f=>flavors[0].name===f&&document.querySelector('#flavors input').value===f,first),'aroma gekozen en doorgegeven');
 T(await pg.evaluate(()=>getComputedStyle($('axPop')).display==='none'),'lijst dicht na keuze');
 await pg.evaluate(()=>{switchTab('liq');liqSec('liq')});
 const lq=pg.locator('#lq');await lq.click();await lq.type('bana');T(await pg.evaluate(()=>AX.items.includes('Banaan Custard')),'liquid-zoekveld');
 await pg.keyboard.press('Escape');T(await pg.evaluate(()=>getComputedStyle($('axPop')).display==='none'),'escape sluit');
 // handmatig brandveld/ kamer / eigenaar
 await pg.evaluate(()=>{const d=document.createElement('div');d.className='fg';d.innerHTML='<label>Kamer</label><input id="tRoom" type="text">';document.body.appendChild(d);const d2=document.createElement('div');d2.className='fg';d2.innerHTML='<label>Webshop</label><input id="tShop" type="text"><input id="tOwn" data-ac="owner" type="text">';document.body.appendChild(d2)});
 await pg.locator('#tRoom').click();T(await pg.evaluate(()=>getComputedStyle($('axPop')).display==='block'&&AX.items.includes('Zolder')),'kamer toont bestaande waarden');
 await pg.locator('#tShop').click();T(await pg.evaluate(()=>AX.items.includes('Vapor-Shop')),'shop-label herkend');
 await pg.locator('#tOwn').click();await pg.keyboard.type('Davy');await pg.locator('#tRoom').click();
 await pg.waitForTimeout(300);
 await pg.evaluate(()=>{$('tOwn').value=''});await pg.locator('#tOwn').click();await pg.waitForTimeout(100);T(await pg.evaluate(()=>AX.items.includes('Davy')),'geschiedenis onthouden');
 await pg.evaluate(()=>{switchTab('calc')});const nm=pg.locator('#targetMl');await nm.click();T(await pg.evaluate(()=>getComputedStyle($('axPop')).display==='none'),'geen lijst bij getalveld');
 await pg.evaluate(()=>{const d=document.createElement('input');d.id='tx';d.type='text';document.body.appendChild(d);d.focus()});T(await pg.evaluate(()=>getComputedStyle($('axPop')).display==='none'),'geen lijst bij onbekend veld');
 console.log('AC',JSON.stringify(F),e.length?e:'NO ERRORS');await pg.close()}
// ---- apk-stubs
{const{pg,e}=await mkpg(true);const A=[];const T2=(c,m)=>{if(!c)A.push(m)};
 T2(await pg.evaluate(()=>NAT.ok),'native');
 // update
 await pg.evaluate(async()=>{await updManual()});await pg.waitForTimeout(100);
 T2(await pg.evaluate(()=>/9\.9\.9/.test($('elBody').textContent)&&!!$('updPg')),'update-dialoog');
 await pg.evaluate(async()=>{await updGo()});T2(await pg.evaluate(()=>/bevestig de installatie van v9\.9\.9/.test($('updPg').textContent)),'installeren');
 T2(await pg.evaluate(()=>{const c=__calls.filter(x=>x[0]==='AppUpdate'&&x[1]==='install').pop();return c&&c[2].url===UPD_APK&&/^\d+\.\d+\.\d+$/.test(c[2].current)}),'install-parameters');
 await pg.evaluate(async()=>{__upd='perm';await updGo()});T2(await pg.evaluate(()=>/onbekende apps/.test($('updPg').textContent)),'toestemming');
 await pg.evaluate(async()=>{__upd='same';await updGo()});T2(await pg.evaluate(()=>/nog niet klaar/.test($('updPg').textContent)),'zelfde versie');
 // ocr
 const ocr=await pg.evaluate(async()=>{const c=document.createElement('canvas');c.width=200;c.height=100;c.getContext('2d').fillRect(0,0,200,100);const b=await new Promise(r=>c.toBlob(r,'image/png'));const t=await ocrFile(new File([b],'a.png',{type:'image/png'}));const k=__calls.filter(x=>x[0]==='Ocr').pop();return{t,len:k[2].data.length}});
 T2(/Strawberry Ripe/.test(ocr.t)&&ocr.len>100,'ocr-tekst');
 await pg.evaluate(()=>{switchTab('inv')});await pg.locator('#lsFile').setInputFiles({name:'e.png',mimeType:'image/png',buffer:Buffer.from('iVBORw0KGgoAAAANSUhEUgAAAAEAAAABCAYAAAAfFcSJAAAADUlEQVR42mNkYPhfDwAChwGA60e6kgAAAABJRU5ErkJggg==','base64')});await pg.waitForTimeout(600);
 T2(await pg.evaluate(()=>/Strawberry Ripe/.test($('lsTxt').value)),'etiket-snelvuller via ocr');
 // afdrukken
 await pg.evaluate(()=>{print();});await pg.waitForTimeout(80);T2(await pg.evaluate(()=>__calls.some(x=>x[0]==='LabelPrint'&&x[1]==='printPage')),'print -> native');
 await pg.evaluate(()=>{lbPrint()});await pg.waitForTimeout(80);T2(await pg.evaluate(()=>document.body.classList.contains('lbprint')&&__calls.filter(x=>x[1]==='printPage').length>=2),'lbPrint houdt klasse');
 await pg.evaluate(()=>{Object.defineProperty(document,'hidden',{get:()=>window.__h||false,configurable:true});window.__h=true;document.dispatchEvent(new Event('visibilitychange'));window.__h=false;document.dispatchEvent(new Event('visibilitychange'))});T2(await pg.evaluate(()=>!document.body.classList.contains('lbprint')),'lbPrint klasse weg na terugkeer');
 await pg.evaluate(async()=>{await printLabel()});T2(await pg.evaluate(()=>{const c=__calls.filter(x=>x[1]==='printImage').pop();return c&&c[2].data.length>200&&c[2].wmm>0&&c[2].hmm>0}),'printLabel -> printImage');
 // agenda
 const cal=await pg.evaluate(async()=>{steep.length=0;steep.push({id:7,name:'Testmix',start:Date.now(),days:5});store('vape_alarms',[{id:1,t:'Mix proeven',at:Date.now()+864e5}]);await calEnable();const add=()=>__calls.filter(c=>c[0]==='ElabCalendar'&&c[1]==='add').map(c=>c[2]);const a1=add();
  store('vape_alarms',[{id:1,t:'Mix proeven',at:Date.now()+2*864e5}]);await calSync(true);const rem=__calls.filter(c=>c[0]==='ElabCalendar'&&c[1]==='remove').map(c=>c[2]);const a2=add();
  store('vape_alarms',[]);await calSync(true);const rem2=__calls.filter(c=>c[0]==='ElabCalendar'&&c[1]==='remove').length;return{a1:a1.map(x=>x.title),a2:a2.length,rem:rem.length,rem2,map:Object.keys(calMap())}});
 T2(cal.a1.length===2&&cal.a1.some(t=>/Steep klaar/.test(t))&&cal.a1.some(t=>/Mix proeven/.test(t)),'agenda: 2 afspraken '+JSON.stringify(cal));T2(cal.rem===1&&cal.a2===3,'agenda: verplaatst alarm vervangen');T2(cal.rem2===2&&cal.map.length===1,'agenda: verwijderd alarm weg');
 // widgets
 const wd=await pg.evaluate(async()=>{inventory.length=0;inventory.push({id:1,name:'TPA - Vanilla',ml:2,size:10},{id:2,name:'Capella - X',ml:30,size:30});natWidgets();const c=__calls.filter(x=>x[0]==='WidgetBridge'&&x[1]==='setData').pop();return c&&c[2]});
 T2(wd&&/Testmix · nog [4-5] d/.test(wd.steep)&&/TPA - Vanilla · 2/.test(wd.stock)&&!/Capella/.test(wd.stock),'widgetdata '+JSON.stringify(wd));
 T2(await pg.evaluate(()=>{natAct('inv');return $('tab-inv').classList.contains('on')}),'natAct inv');
 T2(await pg.evaluate(()=>/App-update/.test($('apkBody').textContent)&&/Agenda/.test($('apkBody').textContent)),'apk-kaart extra');
 T2(await pg.evaluate(()=>$('wsNat').style.display===''&&/Foto van aroma-etiket/.test($('wsNat').textContent)),'foto-knop ws');
 console.log('APK',JSON.stringify(A),e.length?e:'NO ERRORS');await pg.close()}
// ---- niveau voorstellen
{const{pg,e}=await mkpg(false);const P=[];
 const r=await pg.evaluate(()=>{const cv=document.createElement('canvas');cv.width=800;cv.height=1000;const c=cv.getContext('2d');c.fillStyle='rgb(205,205,210)';c.fillRect(0,0,800,1000);c.fillStyle='rgb(236,238,240)';c.fillRect(300,150,200,750);c.fillStyle='rgb(150,60,110)';c.fillRect(304,560,192,336);c.strokeStyle='rgb(90,90,90)';c.lineWidth=4;c.strokeRect(300,150,200,750);
  switchTab('liq');liqSec('fles');phToggle();$('phRefMm').value=85.6;phSet(cv);ph.p=[[50,50],[478,50],[300,700],[500,700],[400,900]];$('fMax').value='';phAuto();return{p:ph.p.length,y:ph.p[5]&&ph.p[5][1],x:ph.p[5]&&ph.p[5][0],txt:$('phRes').innerText.replace(/\n/g,' ')}});
 console.log('PH',JSON.stringify(r));
 if(!(r.p===6&&Math.abs(r.y-560)<14&&Math.abs(r.x-400)<3))P.push('niveau fout');
 console.log('PH',JSON.stringify(P),e.length?e:'NO ERRORS');await b.close()}
await b.close().catch(()=>{})})();
