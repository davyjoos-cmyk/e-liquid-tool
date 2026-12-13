const {chromium}=require('/opt/npm-tools/node_modules/playwright');
(async()=>{const b=await chromium.launch({executablePath:'/usr/bin/google-chrome'});let bad=0;const ok=(c,m)=>{if(!c){bad++;console.log('FAIL',m)}};
const p=await (await b.newContext({viewport:{width:393,height:873}})).newPage();const errs=[];p.on('pageerror',e=>errs.push(e.message));await p.goto('file://'+process.argv[2]);await p.waitForTimeout(1500);
const r=await p.evaluate(()=>{liquids.length=0;for(let i=0;i<5;i++)liquids.push({id:i+1,name:'Liq '+i,ml:100,bottle:10,vg:70,nic:0,kind:'short',flavors:[],lv:[],wh:[],use:[],tp:[]});svLiq();
V69.miss=1;V69.soort='mix';V69.lowOn=1;V69.lowml=1;renderLiquids();const before=[...document.querySelectorAll('#liqs .it')].filter(e=>e.style.display!=='none').length;
chkOpen(2);const pn=document.getElementById('lePn');return {before,pn:!!pn,vis:pn?pn.getClientRects().length>0:false,soort:V69.soort,low:V69.lowOn,inb:pn?/Liq 2/.test(pn.parentElement.textContent):false}});
console.log(JSON.stringify(r));ok(r.before===0,'filter verbergt alles');ok(r.pn&&r.vis,'paneel zichtbaar');ok(r.soort==='mix'&&r.low===1,'filters van de gebruiker blijven staan');ok(r.inb,'paneel bij juiste liquid');
ok(errs.length===0,'errs '+errs);console.log(bad?'FOUT':'ALLES OK');await b.close()})();
