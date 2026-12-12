const {chromium}=require('/opt/npm-tools/node_modules/playwright');
(async()=>{const f=process.argv[2]||'/mnt/user-data/outputs/eliquid-lab-v3.html';const b=await chromium.launch({executablePath:'/usr/bin/google-chrome'});let bad=0;const ok=(c,m)=>{if(!c){bad++;console.log('FAIL',m)}};
const errs=[];const c=await b.newContext({viewport:{width:393,height:873},hasTouch:true,isMobile:true});const p=await c.newPage();p.on('pageerror',e=>errs.push(e.message));
await p.goto('file://'+f);await p.waitForTimeout(900);
const E=fn=>p.evaluate(fn);
// sprongbalk
await E(()=>switchTab('liq'));await p.waitForTimeout(400);
let n=await E(()=>document.querySelectorAll('#tab-liq>.jmp .chip').length);ok(n>=3,'sprongbalk chips '+n);
await E(()=>{document.querySelectorAll('#tab-liq .grp:not(.off) .card').forEach(c=>c.classList.add('cl'))});
const r=await E(()=>{jbGo('liq',2);return JB.liq[2].classList.contains('cl')});ok(r===false,'sprongbalk klapt open');
// snelstart
await E(()=>snOpen());ok(await E(()=>document.getElementById('snOv').classList.contains('on')&&document.querySelectorAll('#snBody .b2').length>=6),'snelstart open');
await E(()=>snGo('inv'));await p.waitForTimeout(300);ok(await E(()=>document.getElementById('tab-inv').classList.contains('on')&&!document.getElementById('snOv').classList.contains('on')),'snelstart actie');
await E(()=>{snOpen();snEdit();snTog('today',true);snEdit()});ok(await E(()=>SN.act.includes('today')),'snelstart aanpassen');
await E(()=>snClose());
// terugknop
await E(()=>switchTab('calc'));await E(()=>switchTab('liq'));
await E(()=>srOpen());await p.evaluate(()=>history.back());await p.waitForTimeout(300);
ok(await E(()=>!document.getElementById('srOv').classList.contains('on')),'terug sluit zoeken');
ok(await E(()=>document.getElementById('tab-liq').classList.contains('on')),'nog op liq');
await p.evaluate(()=>history.back());await p.waitForTimeout(300);
ok(await E(()=>document.getElementById('tab-calc').classList.contains('on')),'terug naar vorig tabblad');
let got=false;for(let k=0;k<8&&!got;k++){await p.evaluate(()=>history.back());await p.waitForTimeout(250);got=await E(()=>/Druk nogmaals/.test(document.getElementById('toast').textContent))}
ok(got,'toast afsluiten na terugloop');
// vegen
await E(()=>switchTab('today'));await p.waitForTimeout(200);
const sw=async(dx)=>p.evaluate(dx=>{const t=document.querySelector('#tab-today .card')||document.body;const mk=(x,y)=>new Touch({identifier:1,target:t,clientX:x,clientY:y});t.dispatchEvent(new TouchEvent('touchstart',{touches:[mk(250,300)],bubbles:true,cancelable:true}));t.dispatchEvent(new TouchEvent('touchend',{touches:[],changedTouches:[mk(250+dx,305)],bubbles:true,cancelable:true}))},dx);
await E(()=>{SW.on=1});await sw(-200);await p.waitForTimeout(300);ok(await E(()=>navActive())!=='today','veeg wisselt tab '+await E(()=>navActive()));
// naar boven
await E(()=>{switchTab('inv')});await p.waitForTimeout(300);
await E(()=>{document.body.style.minHeight='4000px';scrollTo(0,1500)});await p.waitForTimeout(400);await E(()=>scrollTo(0,1400));await p.waitForTimeout(400);
ok(await E(()=>document.getElementById('goTop').classList.contains('on')),'naar-boven zichtbaar');
await E(()=>gtClick());await p.waitForTimeout(900);ok(await E(()=>scrollY<50),'naar boven');
await p.waitForTimeout(200);ok(await E(()=>document.getElementById('goTop').dataset.m==='2'),'terug-naar-plek knop');
// steep zoeken
ok(await E(()=>!!document.getElementById('stQ')),'steep zoekveld');
ok(errs.length===0,'fouten '+errs.join('|'));
console.log('v140:',bad?'FAILS '+bad:'NO ERRORS');await b.close();})();
