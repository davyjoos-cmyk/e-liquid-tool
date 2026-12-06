const {chromium}=require('/opt/npm-tools/node_modules/playwright');
(async()=>{const b=await chromium.launch({executablePath:'/usr/bin/google-chrome'});let bad=0;const ok=(c,m)=>{if(!c){bad++;console.log('FAIL',m)}};
const errs=[];const ctx=await b.newContext({viewport:{width:393,height:873}});const p=await ctx.newPage();p.on('pageerror',e=>errs.push(e.message));
await p.addInitScript(()=>{if(localStorage.getItem('seed'))return;localStorage.setItem('seed','1');const n=(id,mg,vg,ml,buy,open)=>({id,kind:'nic',name:'Nic '+mg+'mg '+vg+'VG/'+(100-vg)+'PG',ml,vg,mg,nt:'freebase',...(buy?{buy}:{}),...(open?{open}:{})});
 localStorage.setItem('vape_bases',JSON.stringify([{id:1,kind:'vg',name:'VG',ml:500},n(10,20,70,10,1000),n(11,20,70,10,3000),n(12,20,70,6,2000,1500),n(13,18,50,10),{id:14,kind:'nic',name:'Nic 20mg 70VG/30PG',ml:10,vg:70,mg:20,nt:'salts'}]))});
await p.goto('file://'+process.argv[2]);await p.waitForTimeout(1200);const E=fn=>p.evaluate(fn);
let r=await E(()=>({n:bases.filter(x=>x.kind==='nic').length,m:bases.find(x=>x.mg===20&&x.vg===70&&x.nt==='freebase')}));
ok(r.n===3&&r.m.ml===26&&r.m.size===10&&r.m.buy===3000&&r.m.open===1500,'samengevoegd '+JSON.stringify(r));
ok(await E(()=>/3 flesjes van 10 ml/.test($('bases').innerText)),'flesjes-regel '+await E(()=>$('bases').innerText.slice(0,300)));
// levering
await E(()=>{const i=bases.findIndex(x=>x.mg===20&&x.vg===70&&x.nt==='freebase');$('bq'+i).value=5;bDeliver(i)});
r=await E(()=>bases.find(x=>x.mg===20&&x.vg===70&&x.nt==='freebase'));ok(r.ml===76&&r.size===10&&r.buy>1e9,'levering 5x10 '+JSON.stringify(r));
// toevoegformulier: bestaand samenstelling bijvullen
await E(()=>{$('bKind').value='nic';bKindUI();$('bMl').value=10;$('bQty').value=3;$('bVg').value=70;$('bMg').value=20;bSetNt('freebase');addBase()});
r=await E(()=>({n:bases.filter(x=>x.kind==='nic').length,ml:bases.find(x=>x.mg===20&&x.vg===70&&x.nt==='freebase').ml,vis:$('bQty').style.display}));
ok(r.n===3&&r.ml===106,'bijgevuld ipv nieuwe regel '+JSON.stringify(r));
// nieuwe sterkte = nieuwe regel, qty vermenigvuldigt
await E(()=>{$('bMl').value=10;$('bQty').value=4;$('bVg').value=50;$('bMg').value=12;addBase()});
r=await E(()=>bases.find(x=>x.mg===12));ok(r&&r.ml===40&&r.size===10,'nieuwe sterkte '+JSON.stringify(r));
// opgeslagen en geen tweede samenvoeging
{const c=await E(()=>({ls:JSON.parse(localStorage.getItem('vape_bases')).filter(x=>x.kind==='nic').length,flag:localStorage.getItem('vape_nicmerged'),again:bMergeNic()}));ok(c.ls===4&&c.flag==='1'&&c.again===0,'bewaard en stabiel '+JSON.stringify(c))}
ok(errs.length===0,'fouten '+errs.join('|'));
console.log('v149:',bad?'FAILS '+bad:'NO ERRORS');await b.close()})();
