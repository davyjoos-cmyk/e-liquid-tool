const {chromium}=require('/opt/npm-tools/node_modules/playwright');
(async()=>{const b=await chromium.launch({executablePath:'/usr/bin/google-chrome'});let bad=0;const ok=(c,m)=>{if(!c){bad++;console.log('FAIL',m)}};
const p=await (await b.newContext({viewport:{width:393,height:873}})).newPage();const errs=[];p.on('pageerror',e=>errs.push(e.message));await p.goto('file://'+process.argv[2]);await p.waitForTimeout(4500);
const r=await p.evaluate(async()=>{const o={both:0,vis:0,tog:null};
 for(const t of ['calc','saved','inv','liq','insights'])switchTab(t),await new Promise(r=>setTimeout(r,300));
 document.querySelectorAll('.card>.ch').forEach(h=>{const f=h.querySelector(':scope>button.inf'),i=h.querySelector(':scope>button.ixi');if(f&&i){o.both++;if(f.getClientRects().length)o.vis++}});
 // ⓘ opent ook de lange uitleg
 for(const t of ['calc','saved','inv','liq','insights']){switchTab(t);await new Promise(r=>setTimeout(r,400));
  const h=[...document.querySelectorAll('.pane.on .card>.ch')].find(h=>h.querySelector(':scope>button.inf.dd')&&h.querySelector(':scope>button.ixi')&&h.querySelector(':scope>.ixi').getClientRects().length&&h.parentNode.querySelector(':scope>p.note.nth'));
  if(h){const c=h.parentNode,p=c.querySelector(':scope>p.note.nth');h.querySelector('.ixi').click();o.tog=[!!c.querySelector(':scope>.ixt'),p.classList.contains('on')];h.querySelector('.ixi').click();o.tog.push(p.classList.contains('on'));o.tab=t;break}}
 return o});
console.log(JSON.stringify(r));
ok(r.vis===0,'geen dubbele zichtbare knoppen '+r.vis);ok(r.both>0?(r.tog&&r.tog[0]):true,'ⓘ toont uitleg');ok(r.both>0?(r.tog&&r.tog[1]===true&&r.tog[2]===false):true,'lange uitleg volgt ⓘ');ok(errs.length===0,'errs '+errs);
console.log(bad?'FOUT':'ALLES OK');await b.close()})();
