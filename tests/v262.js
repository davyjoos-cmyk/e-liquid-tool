const {chromium}=require('/opt/npm-tools/node_modules/playwright');
(async()=>{const b=await chromium.launch({executablePath:'/usr/bin/google-chrome'});let bad=0;const ok=(c,m)=>{if(!c){bad++;console.log('FAIL',m)}};
const p=await (await b.newContext({viewport:{width:393,height:873}})).newPage();const errs=[];p.on('pageerror',e=>errs.push(e.message));await p.goto('file://'+process.argv[2]);await p.waitForTimeout(3500);
const r=await p.evaluate(async()=>{const o={};const d=document.createElement('div');d.id='tstH';document.body.appendChild(d);d.innerHTML='<p class="note">Nog geen toestellen. Voeg je eerste toe.</p><p class="note">Gewone uitleg over iets.</p><p class="note">Nog geen x <button>b</button></p>';
 await new Promise(r=>setTimeout(r,400));const n=d.querySelectorAll('p');o.a=n[0].classList.contains('empn');o.ic=n[0].dataset.ic;o.b=n[1].classList.contains('empn');o.c=n[2].classList.contains('empn');
 // lege recepten-knop
 const sv=saved.length;o.panes0=document.querySelectorAll('.pane.on').length;switchTab('calc');o.panes1=document.querySelectorAll('.pane.on').length;
 const btn=[...document.querySelectorAll('#saved .emp button')][0];o.btn=btn?btn.getAttribute('onclick'):null;return o});
console.log(JSON.stringify(r));
ok(r.a&&r.ic==='🔋','Nog geen → empn met icoon');ok(!r.b,'gewone note blijft');ok(!r.c,'note met knop blijft');ok(r.panes1===1,'één actieve pane');ok(!r.btn||/calc/.test(r.btn),'knop gaat naar calc');ok(errs.length===0,'errs '+errs);
console.log(bad?'FOUT':'ALLES OK');await b.close()})();
