const {chromium}=require('/opt/npm-tools/node_modules/playwright');
(async()=>{const b=await chromium.launch({executablePath:'/usr/bin/google-chrome',args:['--no-sandbox']});const pg=await (await b.newContext({viewport:{width:360,height:800}})).newPage();const e=[];pg.on('pageerror',x=>e.push(x.message));
await pg.goto('file://'+process.argv[2]);await pg.waitForTimeout(800);await pg.addStyleTag({content:'#bkBar,#undoBar{display:none!important}'});const F=[],T=(c,m)=>{if(!c)F.push(m)};const ev=f=>pg.evaluate(f);
await ev(()=>{liquids.length=0;liquids.push({id:1,t:1,date:'x',name:'Straw SF',ml:50,nic:0,vg:70,nt:'freebase',flavors:[],kind:'short',bottle:60,brand:'Merk',note:'🤖 aardbei room'},{id:2,t:2,date:'x',name:'Eigen',ml:10,nic:3,vg:50,nt:'freebase',flavors:[{name:'A',pct:5}]});svLiq();renderLiquids()});
let r=await ev(()=>({sh:document.querySelectorAll('#liqs button[onclick^="leShort"]').length,cl:document.querySelectorAll('#liqs button[onclick^="leClone"]').length,chip:$('leTools').innerText.includes('Etiket lezen')&&$('leTools').innerText.includes('Lade-etiket')}));
T(r.sh===1&&r.cl===1&&r.chip,'knoppen '+JSON.stringify(r));
r=await ev(async()=>{leShort(0);await new Promise(x=>setTimeout(x,500));return{pane:document.querySelector('.pane.on').id,c:$('sfC').value,b:$('sfB').value,vg:$('sfVg').value,n:$('sfName').value,out:$('sfOut').innerText.slice(0,80)}});
T(r.c==='50'&&r.b==='60'&&r.vg==='70'&&r.n==='Straw SF'&&/nicshot/i.test(r.out),'nicshots '+JSON.stringify(r));
r=await ev(async()=>{window._g=null;gGo=function(){window._g={mode:gMode,w:$('gTxt').value}};leClone(0);await new Promise(x=>setTimeout(x,600));return window._g});
T(r&&r.mode==='clone'&&/Merk - Straw SF: aardbei room/.test(r.w),'kloon '+JSON.stringify(r));
// etiket lezen: nieuw
r=await ev(async()=>{gText=async()=>({merk:'Vampire Vape',naam:'Heisenberg',soort:'ready',inhoud_ml:30,flesgrootte_ml:30,nicotine_mg_ml:3,vg_procent:50,nt:'salts',notities:'tabak en vanille'});const n=liquids.length;await lqLabel();const l=liquids.find(x=>x.name==='Heisenberg');return{d:liquids.length-n,l:l&&[l.brand,l.ready,l.bottle,l.nic,l.vg,l.nt,l.ml,l.ai,l.note],open:LE.open===(l&&l.id),panel:!!$('lePn')}});
T(r.d===1&&JSON.stringify(r.l)==='["Vampire Vape",true,30,3,50,"salts",30,true,"🤖 tabak en vanille"]'&&r.open&&r.panel,'etiket nieuw '+JSON.stringify(r));
// bestaand aanvullen
r=await ev(async()=>{gText=async()=>({merk:'Merk',naam:'Straw SF',soort:'long',flesgrootte_ml:100,steep_dagen:7,notities:'x'});const n=liquids.length;await lqLabel();const l=liquids.find(x=>x.name==='Straw SF');return{d:liquids.length-n,brand:l.brand,kind:l.kind,bottle:l.bottle,steep:l.steepDays,note:l.note}});
T(r.d===0&&r.brand==='Merk'&&r.kind==='short'&&r.bottle===60&&r.steep===7&&r.note==='🤖 aardbei room','etiket bestaand '+JSON.stringify(r));
// geen naam
r=await ev(async()=>{gText=async()=>({merk:'X'});const n=liquids.length;await lqLabel();return liquids.length-n});T(r===0,'geen naam');
// snelkoppeling
r=await ev(async()=>{devs.length=0;devs.push({id:'d1',name:'Wenax M2',type:'Pod',pods:[{t:Date.now()-3*864e5}]});podRender();window.confirm=()=>true;natAct('podswap');await new Promise(x=>setTimeout(x,900));const d=devs[0];return{pods:d.pods.length,end:!!d.pods[0].end,pane:document.querySelector('.pane.on').id}});
T(r.pods===2&&r.end&&r.pane==='tab-today','snelkoppeling '+JSON.stringify(r));
r=await ev(async()=>{devs.push({id:'d2',name:'B',type:'Pod',pods:[{t:Date.now()-864e5}]});podRender();window.confirm=()=>{throw new Error('geen confirm')};const n=devs[0].pods.length;natAct('podswap');await new Promise(x=>setTimeout(x,900));return{same:devs[0].pods.length===n}});T(r.same,'meerdere toestellen');
console.log(JSON.stringify(F),e.length?e:'');console.log(F.length||e.length?'FAIL':'NO ERRORS');await b.close()})();
