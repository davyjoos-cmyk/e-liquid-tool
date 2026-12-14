const {chromium}=require('/opt/npm-tools/node_modules/playwright');
(async()=>{const b=await chromium.launch({executablePath:'/usr/bin/google-chrome'});let bad=0;const ok=(c,m)=>{if(!c){bad++;console.log('FAIL',m)}};
const p=await (await b.newContext({viewport:{width:393,height:873}})).newPage();const errs=[];p.on('pageerror',e=>errs.push(e.message));await p.goto('file://'+process.argv[2]);await p.waitForTimeout(3500);
const r=await p.evaluate(async()=>{const w=ms=>new Promise(r=>setTimeout(r,ms));const o={};
 const h1='<html><body><div class="announcement-bar"><p>Use code <b>WINTER10</b> for 10% off your first order</p></div><script>var a="10% off nope"</script><p>Gewone tekst over aroma.</p></body></html>';
 const h2='<html><body><span>Envío gratis</span><p>Aprovecha un 15% dto en todo</p></body></html>';const h3='<html><body><p>Niets bijzonders hier.</p></body></html>';
 o.a=dcScan(h1);o.b=dcScan(h2);o.c=dcScan(h3);
 o.scriptIgnored=!dcScan(h1).some(x=>/nope/.test(x));
 // run met mock
 NAT._ok=true;let hits=0;window.natGet=async u=>{hits++;return /nomnomz/.test(u)?h1:h3};
 localStorage.removeItem('vape_dc');await dcRun(true);o.hits=hits;const d=JSON.parse(localStorage.getItem('vape_dc'));o.nnFound=(d.nn.found||[]).length;o.nnUnread=(d.nn.unread||[]).length;o.esFound=(d.es.found||[]).length;
 switchTab('today');await w(400);o.today=!!document.getElementById('dcTodayCard');
 await dcRun(true);const d2=JSON.parse(localStorage.getItem('vape_dc'));o.noDup=d2.nn.seen.length===d.nn.seen.length;
 dcSeen();await w(200);o.seen=!document.getElementById('dcTodayCard');
 switchTab('inv');await w(400);o.card=!!document.getElementById('dcCard');
 // fouten
 window.natGet=async()=>{throw new Error('HTTP 403')};await dcRun(true);o.err=!!JSON.parse(localStorage.getItem('vape_dc')).nn.err;return o});
console.log(JSON.stringify(r));
ok(r.a.length===1&&/WINTER10|10%/.test(r.a.join(' ')),'actie gevonden');ok(r.b.length>=1,'spaanse actie');ok(r.c.length===0,'niets gevonden bij gewone pagina');ok(r.scriptIgnored,'script genegeerd');ok(r.hits===2,'beide shops opgehaald');ok(r.nnFound>=1&&r.nnUnread>=1&&r.esFound===0,'opslag klopt');ok(r.today,'banner op Vandaag');ok(r.noDup,'geen dubbele meldingen');ok(r.seen,'Gezien verbergt');ok(r.card,'kaart in Bestellen');ok(r.err,'fout wordt getoond');ok(errs.length===0,'errs '+errs);
console.log(bad?'FOUT':'ALLES OK');await b.close()})();
