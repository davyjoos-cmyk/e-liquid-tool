const {chromium}=require('/opt/npm-tools/node_modules/playwright');
(async()=>{const b=await chromium.launch({executablePath:'/usr/bin/google-chrome'});let bad=0;const ok=(c,m)=>{if(!c){bad++;console.log('FAIL',m)}};
const errs=[];const p=await (await b.newContext({viewport:{width:393,height:873}})).newPage();p.on('pageerror',e=>errs.push(e.message));
await p.goto('file://'+process.argv[2]);await p.waitForTimeout(2500);const E=(f,a)=>p.evaluate(f,a);
await E(()=>{inventory.length=0;for(let i=0;i<40;i++)inventory.push({name:'Aroma '+i,ml:10,size:10});liquids.length=0;switchTab('insights');grpSet('insights','ideas');renderInventory();try{govRender()}catch(e){}});
await p.waitForTimeout(400);
const ids=await E(()=>[...document.querySelectorAll('#gOv [data-gk]')].map(x=>x.dataset.gk));
ok(ids.length>=3,'overzicht heeft titels: '+ids.length);
// open eerste, scroll naar de derde titel, klik die
await E(id=>govTog(id),ids[0]);await p.waitForTimeout(150);
const r=await E(ids=>{const t=document.querySelector('[data-gk="'+ids[2]+'"]');t.scrollIntoView({block:'center'});const y0=t.getBoundingClientRect().top;govTog(ids[2]);const t2=document.querySelector('[data-gk="'+ids[2]+'"]');return {y0,y1:t2.getBoundingClientRect().top,open:GOV.open}},ids);
ok(Math.abs(r.y0-r.y1)<2,'titel blijft op zijn plek bij openen (eerste lijst klapt dicht): '+JSON.stringify(r));
const r2=await E(ids=>{const t=document.querySelector('[data-gk="'+ids[2]+'"]');const y0=t.getBoundingClientRect().top;govTog(ids[2]);const t2=document.querySelector('[data-gk="'+ids[2]+'"]');return {y0,y1:t2.getBoundingClientRect().top,open:GOV.open}},ids);
ok(Math.abs(r2.y0-r2.y1)<2&&r2.open===null,'ook bij dichtklappen: '+JSON.stringify(r2));
ok(errs.length===0,'geen JS-fouten '+errs.join('|'));
console.log(bad?'FAILS '+bad:'OK');await b.close();process.exit(bad?1:0)})();
