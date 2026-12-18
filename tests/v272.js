const {chromium}=require('/opt/npm-tools/node_modules/playwright');
(async()=>{const b=await chromium.launch({executablePath:'/usr/bin/google-chrome'});let bad=0;const ok=(c,m)=>{if(!c){bad++;console.log('FAIL',m)}};
const ctx=await b.newContext({viewport:{width:393,height:873}});const p=await ctx.newPage();const errs=[];p.on('pageerror',e=>errs.push(e.message));
await p.addInitScript(()=>{if(!localStorage.getItem('vape_seenv'))localStorage.setItem('vape_seenv','"8.70.0"')});
await p.goto('file://'+process.argv[2]);await p.waitForTimeout(5000);
const r=await p.evaluate(async()=>{const w=ms=>new Promise(r=>setTimeout(r,ms));const o={};
 o.chg=!!document.getElementById('chgDlg');if(o.chg){const t=document.getElementById('chgDlg').innerText;o.chgTxt=/8\.79\.0/.test(t)&&/Instellingen in vier blokken/.test(t);chgClose()}o.seen=localStorage.getItem('vape_seenv');
 switchTab('bkp');await w(500);const chips=[...document.querySelectorAll('#tab-bkp>.secbar .chip')].map(x=>x.textContent.trim());o.chips=chips;
 const where=id=>{const e=document.getElementById(id);return e&&e.closest('.grp')?e.closest('.grp').dataset.g:null};
 o.sy=where('syCard');o.ab=where('abCard');o.auto=where('autoCard');o.nt=where('ntOvCard');o.apk=where('apkCard');
 grpSet('bkp','auto');await w(300);o.vis=!!document.getElementById('ntOvCard').getClientRects().length;o.rows=document.querySelectorAll('#ntOvBox .it').length;
 grpSet('bkp','bkp');await w(200);o.abVis=!!document.getElementById('abCard').getClientRects().length;
 // vandaag korter
 switchTab('today');await w(400);const cl=[...document.querySelectorAll('#tab-today .card.cl')].length;o.cl=cl;o.keepOpen=!document.getElementById('today').closest('.card').classList.contains('cl');
 // autofill
 localStorage.setItem('vape_auto',JSON.stringify({afill:true}));localStorage.removeItem('vape_afilllast');NAT._ok=true;let called=0,arg=0;window.cmRun=async n=>{called++;arg=n};window.cmCands=()=>[{}];autoFillRun();await w(100);o.af=[called,arg];
 localStorage.setItem('vape_auto',JSON.stringify({wfill:true}));localStorage.removeItem('vape_wfilllast');called=0;autoFillRun();await w(100);o.wf=[called,arg];
 called=0;autoFillRun();await w(100);o.noRepeat=called===0;
 return o});
console.log(JSON.stringify(r));
ok(r.chg&&r.chgTxt,'wat-is-er-nieuw getoond na update');ok(r.seen==='"8.80.4"','versie onthouden');
ok(r.chips.length===4,'4 chips '+r.chips);ok(r.sy==='inst'&&r.ab==='bkp'&&r.auto==='auto'&&r.nt==='auto','kaarten in juiste blok '+[r.sy,r.ab,r.auto,r.nt]);ok(r.vis&&r.rows>=5,'meldingenoverzicht zichtbaar');ok(r.abVis,'back-upblok zichtbaar');
ok(r.cl>=1&&r.keepOpen,'Vandaag: sommige kaarten ingeklapt, Vandaag open ('+r.cl+')');ok(r.af[0]===1&&r.af[1]===5,'dagelijks aanvullen 5');ok(r.wf[0]===1&&r.wf[1]===20,'wekelijks 20');ok(r.noRepeat,'niet herhaald');ok(errs.length===0,'errs '+errs);
console.log(bad?'FOUT':'ALLES OK');await b.close()})();
