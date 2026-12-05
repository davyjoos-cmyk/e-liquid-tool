const {chromium}=require('/opt/npm-tools/node_modules/playwright');
(async()=>{const f=process.argv[2];const b=await chromium.launch({executablePath:'/usr/bin/google-chrome'});let bad=0;const ok=(c,m)=>{if(!c){bad++;console.log('FAIL',m)}};
const errs=[];const p=await (await b.newContext({viewport:{width:393,height:873}})).newPage();p.on('pageerror',e=>errs.push(e.message));
await p.goto('file://'+f);await p.waitForTimeout(900);const E=fn=>p.evaluate(fn);
const ids=['mgTaste','mgOver','mgIdeas','mgBase','mgAro','mgBottle','mgAI'];
for(const i of ids)ok(await E(`!!document.getElementById('${i}')`),'bestaat '+i);
await E(()=>switchTab('bkp'));await p.waitForTimeout(400);ok(await E(()=>!!document.getElementById('mgBkp')),'mgBkp');
// elke samengevoegde kaart: eerste paneel zichtbaar, rest verborgen; klik wisselt
for(const i of ids.concat(['mgBkp'])){const r=await E(`(()=>{const h=document.getElementById('${i}');const ps=[...h.querySelector('.mgps').children];const bs=[...h.querySelector('.mgbar').children];return{n:ps.length,vis:ps.map(q=>!q.classList.contains('mgh')),nb:bs.length}})()`);
 ok(r.n>=2&&r.n===r.nb&&r.vis.filter(Boolean).length===1,i+' panelen '+JSON.stringify(r));
 await E(`document.getElementById('${i}').querySelector('.mgbar').lastElementChild.click()`);
 const r2=await E(`(()=>{const h=document.getElementById('${i}');return [...h.querySelector('.mgps').children].map(q=>!q.classList.contains('mgh'))})()`);
 ok(r2[r2.length-1]&&r2.filter(Boolean).length===1,i+' wissel '+JSON.stringify(r2))}
// originele element-ID's nog aanwezig
for(const i of ['myTaste','mtBody','fcCard','log','cook','suggestions','baseCount','pNic','invCount','inv','fmCard','fG','gKey','bvSt','abOut','inst2'])ok(await E(`!!document.getElementById('${i}')`),'id '+i);
// geen dubbele ids, geen losse .card met oude titel
ok(await E(()=>{const t=[...document.querySelectorAll('.card>.ch>.ct')].map(e=>e.textContent.trim());return !t.includes('💖 Jouw smaak')&&!t.includes('🧴 Basisvoorraad')}),'oude kaarten weg');
// alles inklappen raakt panelen niet
await E(()=>{document.querySelectorAll('.card').forEach(c=>c.classList.add('cl'))});
ok(await E(()=>document.querySelectorAll('.mgin.cl').length===0),'inner niet ingeklapt');
ok(errs.length===0,'fouten '+errs.join('|'));
console.log('v144:',bad?'FAILS '+bad:'NO ERRORS');await b.close();})();
