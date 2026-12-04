const {chromium}=require('/opt/npm-tools/node_modules/playwright');
(async()=>{const b=await chromium.launch({executablePath:'/usr/bin/google-chrome',args:['--no-sandbox']});const ctx=await b.newContext({viewport:{width:360,height:800}});const pg=await ctx.newPage();const e=[];pg.on('pageerror',x=>e.push(x.message));
const open=async()=>{await pg.goto('file://'+process.argv[2]);await pg.waitForTimeout(800);await pg.addStyleTag({content:'#bkBar,#undoBar{display:none!important}'})};
await open();const F=[],T=(c,m)=>{if(!c)F.push(m)};const ev=f=>pg.evaluate(f);
// 86
let r=await ev(()=>{const o={};o.a=humErr('❌ Back-up mislukt: Failed to fetch');o.b=humErr('❌ Synchroniseren mislukt: NetworkError when attempting');o.c=humErr('⚠️ Kopiëren mislukt');o.d=humErr('✅ Opgeslagen');o.e=humErr('⚠️ Geef een naam');o.f=humErr('❌ Dit is geen geldig back-upbestand');o.g=humErr('❌ Scannen mislukt: NotAllowedError');o.h=humErr('❌ Gemini: quota exceeded');toast('❌ Foto lezen mislukt: timeout');o.t=$('toast').textContent;toast('✅ ok');o.u=$('toast').textContent;o.n=humErr(5);return o});
T(/geen internetverbinding/.test(r.a)&&/toestemming voor opslag/.test(r.a),'a '+r.a);T(/geen internetverbinding/.test(r.b)&&/Controleer je internetverbinding/.test(r.b),'b '+r.b);T(/kopieer hem zelf/.test(r.c),'c '+r.c);
T(r.d==='✅ Opgeslagen'&&r.e==='⚠️ Geef een naam','onaangeroerd '+r.d+'|'+r.e);T(/eerder uit deze app/.test(r.f),'f '+r.f);T(/toestemming geweigerd/.test(r.g)&&/scherper/.test(r.g),'g '+r.g);T(/Gemini: de opslag is vol|Gemini:/.test(r.h)&&/API-sleutel/.test(r.h),'h '+r.h);T(/het duurde te lang/.test(r.t)&&/scherper/.test(r.t),'toast '+r.t);T(r.u==='✅ ok'&&r.n===5,'ok/niet-tekst');
// 87
r=await ev(()=>{liquids.length=0;liquids.push({id:1,t:1,date:'x',name:'A',ml:10,nic:3,vg:50,nt:'freebase',flavors:[{name:'X',pct:5}],note:'notitie'});svLiq();switchTab('liq');renderLiquids();const sub=()=>{const s=document.querySelector('#liqs .it .sub');return s?getComputedStyle(s).display:'none-el'};const o={chips:document.querySelectorAll('.dnc').length,before:sub(),pad0:getComputedStyle(document.querySelector('#liqs .it')).paddingTop};dnSet(1);o.on=document.body.classList.contains('cmp');o.after=sub();o.pad1=getComputedStyle(document.querySelector('#liqs .it')).paddingTop;o.chipOn=[...document.querySelectorAll('.dnc .chip.on')].map(x=>x.textContent).join();o.st=localStorage.getItem('vape_dens');return o});
T(r.chips===3&&r.before!=='none'&&r.on&&r.after==='none'&&parseFloat(r.pad1)<parseFloat(r.pad0)&&r.st==='1'&&/Compact/.test(r.chipOn),'compact '+JSON.stringify(r));
await pg.reload();await pg.waitForTimeout(900);
r=await ev(()=>({cmp:document.body.classList.contains('cmp')}));T(r.cmp,'compact blijft na herladen');
r=await ev(()=>{dnSet(0);return document.body.classList.contains('cmp')});T(!r,'terug naar ruim');
// 88
r=await ev(()=>{switchTab('saved');const pane=$('tab-saved'),btn=pane.querySelector('.clrow button');const cards=()=>[...pane.querySelectorAll('.grp:not(.off) .card')];const n=cards().length;const o={n,btn:!!btn};pane.querySelectorAll('.card').forEach(c=>c.classList.remove('cl'));btn.click();o.closed=cards().filter(c=>c.classList.contains('cl')).length;btn.click();o.open=cards().filter(c=>c.classList.contains('cl')).length;btn.click();o.closed2=cards().filter(c=>c.classList.contains('cl')).length;o.st=JSON.parse(localStorage.getItem('vape_cardcl')||'[]').length;return o});
T(r.btn&&r.n>=2&&r.closed===r.n&&r.open===0&&r.closed2===r.n&&r.st>=r.n,'alles inklappen '+JSON.stringify(r));
r=await ev(()=>{const n=[...document.querySelectorAll('.clrow')].length;const p=['calc','saved','inv','liq','today','insights'].every(x=>$('tab-'+x).querySelector(':scope>.clrow'));return{n,p}});T(r.n===6&&r.p,'knop in 6 tabs '+JSON.stringify(r));
// 89
r=await ev(()=>{clAll('saved');switchTab('saved');renderSaved();const s=$('savedSort');s.value='name';s.dispatchEvent(new Event('change'));setInvFilter('out');setKind('add');return{ls:JSON.parse(localStorage.getItem('vape_listpref'))}});T(r.ls.savedSort==='name'&&r.ls.invFilter==='out'&&r.ls.invKind==='add','opslaan '+JSON.stringify(r));
await pg.reload();await pg.waitForTimeout(900);
r=await ev(()=>{switchTab('saved');renderSaved();switchTab('inv');renderInventory();return{sort:$('savedSort').value,f:invFilter,k:invKind,chip:[...document.querySelectorAll('#invF .chip.on')].map(x=>x.textContent).join()}});
T(r.sort==='name'&&r.f==='out'&&r.k==='add'&&/Op/.test(r.chip),'herstellen '+JSON.stringify(r));
r=await ev(()=>{localStorage.setItem('vape_listpref',JSON.stringify({savedSort:'weg',invFilter:'xx',invKind:'??'}));return 1});await pg.reload();await pg.waitForTimeout(900);
r=await ev(()=>{switchTab('saved');renderSaved();return{sort:$('savedSort').value,f:invFilter,k:invKind}});T(r.sort===''&&r.f==='all'&&r.k==='','ongeldige voorkeur genegeerd '+JSON.stringify(r));
await pg.evaluate(()=>{localStorage.setItem('vape_listpref','kapot')});await pg.reload();await pg.waitForTimeout(900);r=await ev(()=>invFilter);T(r==='all','kapotte voorkeur '+r);
console.log(JSON.stringify(F),e.length?e:'');console.log(F.length||e.length?'FAIL':'NO ERRORS');await b.close()})();
