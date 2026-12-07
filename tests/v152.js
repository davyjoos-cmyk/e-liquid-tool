const {chromium}=require('/opt/npm-tools/node_modules/playwright');
(async()=>{const b=await chromium.launch({executablePath:'/usr/bin/google-chrome'});let bad=0;const ok=(c,m)=>{if(!c){bad++;console.log('FAIL',m)}};
const errs=[];const ctx=await b.newContext({viewport:{width:393,height:873}});const p=await ctx.newPage();p.on('pageerror',e=>errs.push(e.message));
await p.goto('file://'+process.argv[2]);await p.waitForTimeout(1500);const E=fn=>p.evaluate(fn);
const H={mgAI2:2,mgImp:3,mgOrd:4,mgPods:2,mgFix:4,mgFixA:3,mgUse:3,mgWk:2,mgTm:2,mgShare:4,mgBottle:4,mgBatch:2,mgLiqAdd:2};
const r=await E(h=>Object.fromEntries(Object.keys(H).map(k=>{const e=document.getElementById(k);return[k,e?e.querySelectorAll('.mgbar>*').length:-1]})),H).catch(()=>null);
const rr=await p.evaluate(H=>Object.fromEntries(Object.keys(H).map(k=>{const e=document.getElementById(k);return[k,e?e.querySelector('.mgbar').children.length:-1]})),H);
for(const k in H)ok(rr[k]===H[k],'host '+k+' tabs '+rr[k]+' verwacht '+H[k]);
const ids=['imCard','lkCard','fxCard','shCard','ftCard','tpCard','tmCard','adCard','rmCard','vzCard','auCard','mtCard','fcCard','wvCard','wkCard','shopCard','gzOrdCard','ordCard','gCard','gBulkCard','podCard','piCard','msCard','tsCard','lmCard','rbCard'];
const miss=await p.evaluate(ids=>ids.filter(i=>{const e=document.getElementById(i);return !e||!e.closest('.mgin')}),ids);ok(miss.length===0,'kaarten niet in host: '+miss);
// elke host: wisselen toont precies 1 paneel
const sw=await p.evaluate(H=>Object.keys(H).map(k=>{const h=document.getElementById(k),bs=[...h.querySelector('.mgbar').children],out=[];bs.forEach((bt,i)=>{bt.click();out.push([...h.querySelector('.mgps').children].filter(q=>!q.classList.contains('mgh')).length)});return out.every(x=>x===1)}),H);
ok(sw.every(Boolean),'wisselen toont 1 paneel '+sw);
// geen dubbele ids
const d=await E(()=>{const m={};document.querySelectorAll('[id]').forEach(e=>m[e.id]=(m[e.id]||0)+1);return Object.keys(m).filter(k=>m[k]>1)});ok(d.length===0,'dubbele ids '+d);
// verplaatste kaarten zitten in het juiste tabblad
const pn=await E(()=>({ord:document.getElementById('ordCard').closest('.pane').id,gb:document.getElementById('gBulkCard').closest('.pane').id,tp:document.getElementById('tpCard').closest('.pane').id,fx:document.getElementById('ftCard').closest('.pane').id}));
ok(pn.ord==='tab-inv'&&pn.gb==='tab-insights'&&pn.tp==='tab-insights'&&pn.fx==='tab-saved','panen '+JSON.stringify(pn));
ok(errs.length===0,'fouten '+errs.join('|'));
console.log('v152:',bad?'FAILS '+bad:'NO ERRORS');await b.close()})();
