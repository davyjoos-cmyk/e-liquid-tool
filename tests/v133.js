const {chromium}=require('/opt/npm-tools/node_modules/playwright');
(async()=>{const b=await chromium.launch({executablePath:'/usr/bin/google-chrome',args:['--no-sandbox']});const pg=await b.newPage({viewport:{width:360,height:800}});const e=[];pg.on('pageerror',x=>e.push(x.message));await pg.goto('file://'+process.argv[2]);await pg.waitForTimeout(1200);const F=[],T=(c,m)=>{if(!c)F.push(m)};const ev=(f,a)=>pg.evaluate(f,a);
let r=await ev(()=>{switchTab('rep');return new Promise(res=>setTimeout(()=>{const w=$('v86Wl');$('wlQ').value='shortfill';wlDraw();const n1=$('wlList').querySelectorAll('details').length;$('wlQ').value='zzzz';wlDraw();const n2=$('wlList').textContent;$('wlQ').value='';wlDraw();res({w:!!w,n1,n2,all:$('wlList').querySelectorAll('details').length,gls:GLS.length})},600))});
T(r.w&&r.n1>=1&&/Niets/.test(r.n2)&&r.all===r.gls,'woordenlijst '+JSON.stringify(r));
r=await ev(()=>{switchTab('calc');return new Promise(res=>setTimeout(()=>{qiScan();const bs=[...document.querySelectorAll('.qiB')];const first=bs[0];const labs=bs.map(x=>x.parentNode.querySelector('label').textContent.trim().slice(0,25));let t='';if(first){first.click();t=$('elBody').textContent.slice(0,40)}res({n:bs.length,labs:labs.slice(0,6),t,open:$('elDlg').style.display})},800))});
T(r.n>=3&&r.open==='flex'&&/ℹ️/.test(r.t),'uitleg '+JSON.stringify(r));
r=await ev(()=>{const n=document.querySelectorAll('.qiB').length;qiScan();qiScan();return[n,document.querySelectorAll('.qiB').length]});T(r[0]===r[1],'geen dubbele '+r);
r=await ev(()=>{qiShow(999);qiShow(0);elClose();return $('elDlg').style.display});T(r==='none','sluiten '+r);
console.log(JSON.stringify(F),e.length?e:'');console.log(F.length||e.length?'FAIL':'NO ERRORS');await b.close()})();
