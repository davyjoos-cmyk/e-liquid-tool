const {chromium}=require('/opt/npm-tools/node_modules/playwright');
(async()=>{const b=await chromium.launch({executablePath:'/usr/bin/google-chrome'});let bad=0;const ok=(c,m)=>{if(!c){bad++;console.log('FAIL',m)}};
const p=await (await b.newContext({viewport:{width:393,height:873}})).newPage();const errs=[];p.on('pageerror',e=>errs.push(e.message));await p.goto('file://'+process.argv[2]);await p.waitForTimeout(3500);
const r=await p.evaluate(async()=>{const o={};const w=ms=>new Promise(r=>setTimeout(r,ms));
 switchTab('today');await w(500);const q=document.getElementById('qaCard');o.has=!!q;o.def=q?q.querySelectorAll('.qa .chip').length:0;
 const first=q.querySelector('.qa .chip');first.click();await w(300);o.after=document.querySelector('.pane.on').id;
 switchTab('today');await w(300);pinMode();await w(300);o.pb=document.querySelectorAll('.pinb').length;
 switchTab('insights');await w(500);const btn=[...document.querySelectorAll('.pane.on .card>.ch>.pinb')].find(x=>x.getClientRects().length);o.vis=!!btn;
 const title=btn.parentNode.querySelector('.ct').textContent.trim();btn.click();await w(200);o.stored=JSON.parse(localStorage.getItem('vape_pins')||'[]').length;
 switchTab('today');await w(400);pinMode();await w(300);o.chips=[...document.querySelectorAll('#qaCard .qa .chip')].map(x=>x.textContent.trim());o.title=title;
 document.querySelector('#qaCard .qa .chip').click();await w(600);o.go=document.querySelector('.pane.on').id;
 // verwijderen
 switchTab('today');await w(300);pinMode();await w(200);pinRm(0);pinMode();await w(200);o.back=document.querySelectorAll('#qaCard .qa .chip').length;return o});
console.log(JSON.stringify(r));
ok(r.has&&r.def===3,'3 standaardknoppen');ok(r.after==='tab-calc','standaard gaat naar calc');ok(r.pb>0,'📍 zichtbaar in aanpasmodus');ok(r.vis,'📍 op kaart');ok(r.stored===1,'opgeslagen');ok(r.chips.length===1&&r.chips[0]===r.title,'chip = vastgezette kaart');ok(r.go==='tab-insights','chip opent juiste tab');ok(r.back===3,'terug naar standaard na verwijderen');ok(errs.length===0,'errs '+errs);
console.log(bad?'FOUT':'ALLES OK');await b.close()})();
