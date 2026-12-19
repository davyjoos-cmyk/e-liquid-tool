const {chromium}=require('/opt/npm-tools/node_modules/playwright');
(async()=>{const b=await chromium.launch({executablePath:'/usr/bin/google-chrome',args:['--no-sandbox']});
const p=await b.newPage({viewport:{width:393,height:800}});const errs=[];p.on('pageerror',e=>errs.push(e.message));
await p.goto('file://'+process.argv[2]);await p.waitForTimeout(1500);
const r=await p.evaluate(async()=>{
const L=[];for(let i=1;i<=10;i++)L.push({id:'q'+i,t:'q'+i,name:'Liq '+i,ml:10,nic:0,vg:70,flavors:[],note:'',date:'2026-12-01'});
liquids.length=0;L.forEach(x=>liquids.push(x));svLiq();
devs.length=0;devs.push({id:'d1',name:'Dev1',liq:'q1',fills:[{lq:'q1',ml:1,t:1},{lq:'q2',ml:1,t:2},{lq:'q2',ml:1,t:3},{lq:'q3',ml:1,t:4},{lq:'q4',ml:1,t:5}]},{id:'d2',name:'Dev2',fills:[]});store('vape_devs',devs);
localStorage.removeItem('vape_qf_pins');
const out={};out.auto=qfFavs().map(l=>l.id).join(',');
qfOpen(true);QF.liq='q9';qfDraw();out.btn=document.querySelector('#qfBody').textContent.includes('Bij favorieten zetten');
qfPinTog();out.p1=qfPins().join(',');
for(const id of ['q5','q6','q7','q8','q10']){QF.liq=id;qfPinTog()}
out.n=qfPins().length;QF.liq='q4';qfPinTog();out.n9=qfPins().length;out.has2=!qfPins().includes('q4');
out.favs=qfFavs().length;QF.liq='q9';qfDraw();out.off=document.querySelector('#qfBody').textContent.includes('Uit favorieten halen');
qfPinTog();out.rm=qfPins().includes('q9');
qfPinsReset();out.reset=qfPins()===null&&qfFavs().length===3;
return out});
let n=0;const ok=(c,m)=>{if(!c){console.log('FAIL',m,JSON.stringify(r));n++}};
ok(r.auto==='q2,q1,q3','auto');ok(r.btn,'knop');ok(r.p1==='q2,q1,q3,q9','seed+pin');ok(r.n===8,'max 8');ok(r.n9===8&&r.has2,'9e geweigerd');ok(r.favs===8,'8 getoond');ok(r.off,'label');ok(r.rm===false,'verwijderen');ok(r.reset,'reset');ok(!errs.length,'fouten '+errs.join(';'));
console.log(n?'FOUT':'ALLES OK');await b.close();process.exit(n?1:0)})();
