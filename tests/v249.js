const {chromium}=require('/opt/npm-tools/node_modules/playwright');
(async()=>{const b=await chromium.launch({executablePath:'/usr/bin/google-chrome'});let bad=0;const ok=(c,m)=>{if(!c){bad++;console.log('FAIL',m)}};
const p=await (await b.newContext({viewport:{width:393,height:873}})).newPage();const errs=[];p.on('pageerror',e=>errs.push(e.message));await p.goto('file://'+process.argv[2]);await p.waitForTimeout(1500);
await p.evaluate(()=>{liquids.length=0;for(let i=0;i<60;i++)liquids.push({id:i+1,name:'Liq '+i,ml:100,bottle:120,vg:70,nic:0,kind:'mix',flavors:[],lv:[],wh:[],use:[],tp:[]});svLiq();switchTab('inv')});await p.waitForTimeout(500);
await p.evaluate(()=>{chkOpen(liquids.findIndex(l=>l.name==='Liq 40'))});await p.waitForTimeout(900);
const r=await p.evaluate(()=>{const e=document.getElementById('lePn');const t=e.getBoundingClientRect().top;return {y:scrollY,top:t,onliq:document.getElementById('tab-liq').classList.contains('on'),own:/Liq 40/.test(e.parentElement.textContent)}});
console.log(JSON.stringify(r));ok(r.onliq,'op tab liquids');ok(r.y>1000,'niet naar boven gescrold');ok(r.top>0&&r.top<600,'paneel in beeld');ok(r.own,'juiste liquid');ok(errs.length===0,'errs '+errs);console.log(bad?'FOUT':'ALLES OK');await b.close()})();
