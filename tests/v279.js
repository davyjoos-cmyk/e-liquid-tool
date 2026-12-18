const {chromium}=require('/opt/npm-tools/node_modules/playwright');
(async()=>{const b=await chromium.launch({executablePath:'/usr/bin/google-chrome',args:['--no-sandbox']});
const p=await b.newPage({viewport:{width:393,height:800}});const errs=[];p.on('pageerror',e=>errs.push(e.message));
await p.goto('file://'+process.argv[2]);await p.waitForTimeout(1500);
const r=await p.evaluate(async()=>{
liquids.unshift({id:9001,t:9001,name:'👜 Zakflesje',ml:3,nic:3,vg:70,nt:'freebase',flavors:[],note:'x',date:'',cpm:0,pocket:true,cap:10,mix:{}});
liquids.unshift({id:9002,t:9002,name:'👜 Zakflesje 2',ml:0,nic:0,vg:0,nt:'freebase',flavors:[],note:'x',date:'',cpm:0,pocket:true,cap:10,mix:{}});
let el=document.getElementById('pkOut');if(!el){el=document.createElement('div');el.id='pkOut';document.body.appendChild(el)}
pkRender();
const has=!!document.getElementById('pkRn-9001');
document.getElementById('pkRn-9001').value='Zakflesje donker';pkRen('9001');
document.getElementById('pkRn-9002').value='Zakflesje transparant';pkRen('9002');
document.getElementById('pkRn-9002').value='   ';pkRen('9002');
return {has,a:liquids.find(l=>l.id===9001).name,b:liquids.find(l=>l.id===9002).name,shown:el.innerText.includes('Zakflesje transparant')}});
let f=0;const ok=(c,m)=>{if(!c){console.log('FAIL',m,JSON.stringify(r));f++}};
ok(r.has,'invoerveld');ok(r.a==='Zakflesje donker','naam 1');ok(r.b==='Zakflesje transparant','naam 2 (leeg negeren)');ok(r.shown,'getoond');ok(!errs.length,''+errs);
console.log(f?'FOUT':'ALLES OK');await b.close();process.exit(f?1:0)})();
