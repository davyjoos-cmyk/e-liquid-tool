const {chromium}=require('/opt/npm-tools/node_modules/playwright');
(async()=>{const b=await chromium.launch({executablePath:'/usr/bin/google-chrome',args:['--no-sandbox']});
const p=await b.newPage({viewport:{width:393,height:800}});const errs=[];p.on('pageerror',e=>errs.push(e.message));
await p.goto('file://'+process.argv[2]);await p.waitForTimeout(1200);
const r=await p.evaluate(()=>{store('vape_qfask',0);liquids.length=0;liquids.push({id:1,t:1,date:'x',name:'Flesje A',ml:20,nic:3,vg:50,nt:'freebase',flavors:[]});svLiq();devs.length=0;devs.push({id:'d1',name:'M2',type:'Pod',liq:1,pods:[{t:Date.now()-864e5}],fills:[]});store('vape_devs',devs);podRender();qfOpen(true);const n0=devs[0].fills.length;qfFill();const a=!!$('qfDlg'),n1=devs[0].fills.length;const t1=$('qfBody').textContent.match(/vandaag (\d+)×/);qfFill();const n2=devs[0].fills.length;const t2=$('qfBody').textContent.match(/vandaag (\d+)×/);
 const sl=[...document.querySelectorAll('#qfDlg button')].find(x=>/Sluiten/.test(x.textContent));sl.click();return{open1:a,d1:n1-n0,d2:n2-n1,c1:t1&&+t1[1],c2:t2&&+t2[1],closed:!$('qfDlg')}});
let n=0;const ok=(c,m)=>{if(!c){console.log('FAIL',m,JSON.stringify(r));n++}};
ok(r.open1,'blijft open');ok(r.d1===1&&r.d2===1,'twee vullingen');ok(r.c2===r.c1+1,'teller loopt mee');ok(r.closed,'handmatig sluiten');ok(!errs.length,'fouten '+errs.join(';'));
console.log(n?'FOUT':'ALLES OK');await b.close();process.exit(n?1:0)})();
