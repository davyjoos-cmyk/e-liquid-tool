const {chromium}=require('/opt/npm-tools/node_modules/playwright');
(async()=>{const b=await chromium.launch({executablePath:'/usr/bin/google-chrome'});let bad=0;const ok=(c,m)=>{if(!c){bad++;console.log('FAIL',m)}};
const p=await (await b.newContext({viewport:{width:393,height:873}})).newPage();const errs=[];p.on('pageerror',e=>errs.push(e.message));
await p.goto('file://'+process.argv[2]);await p.waitForTimeout(1500);
const r=await p.evaluate(()=>{const D=864e5,n=Date.now();liquids.length=0;liquids.push({id:11,name:'Gewone liquid',ml:30,nic:6},{id:12,name:'👜 Zakflesje',ml:10,nic:3,pocket:true,cap:30,mix:{}});meas.length=0;
 devs.length=0;devs.push({id:1,name:'Pod',pods:[],fills:[{t:n-D,ml:1.5,lq:11},{t:n-2*D,ml:1.0,lq:12},{t:n-3*D,ml:1.0,lq:12},{t:n-4*D,ml:2,nc:4}]});
 const s=ndStats();ndDraw();return{n:s&&s.n,perDay:s&&s.perDay,txt:document.getElementById('ndBox').innerText}});
ok(r.n===4,'4 vullingen als events '+r.n);ok(r.perDay>0,'verbruik > 0: '+r.perDay);ok(/mg/.test(r.txt),'toont mg: '+r.txt.slice(0,80));
// vulling zonder liquid -> diagnose
const t=await p.evaluate(()=>{devs[0].fills=[{t:Date.now()-864e5,ml:1.5}];ndDraw();return document.getElementById('ndBox').innerText});ok(/zonder|geen liquid/.test(t)||/podvullingen/.test(t),'diagnose vulling: '+t.slice(0,150));
ok(errs.length===0,'errs '+errs);console.log(bad?'FOUT':'ALLES OK');await b.close()})();
