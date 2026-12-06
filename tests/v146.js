const {chromium}=require('/opt/npm-tools/node_modules/playwright');
(async()=>{const b=await chromium.launch({executablePath:'/usr/bin/google-chrome'});let bad=0;const ok=(c,m)=>{if(!c){bad++;console.log('FAIL',m)}};
const errs=[];const p=await (await b.newContext({viewport:{width:393,height:873},hasTouch:true})).newPage();p.on('pageerror',e=>errs.push(e.message));
await p.goto('file://'+process.argv[2]);await p.waitForTimeout(900);const E=fn=>p.evaluate(fn);
// tab-overgang
await E(()=>switchTab('inv'));ok(await E(()=>document.querySelector('.pane.on').classList.contains('tabIn')),'tabIn class');
// confetti via toast
await E(()=>toast('✅ Back-up in de browser opgeslagen'));ok(await E(()=>!!document.querySelector('.cfW span')),'confetti');
await p.waitForTimeout(1900);await E(()=>toast('📉 3 aroma(\'s) afgetrokken · steep gestart'));ok(await E(()=>!!document.querySelector('.cfW span')),'funkeling bij mix');
await E(()=>toast('ℹ️ gewoon'));await p.waitForTimeout(1900);ok(await E(()=>!document.querySelector('.cfW')),'confetti weg');
// begroeting
await E(()=>{steep.length=0;steep.push({id:1,name:'Klaar',date:'x',start:Date.now()-9*864e5,days:3,rating:0,notes:''});renderToday()});
ok(await E(()=>/Goede(nacht|morgen|middag|navond|avond) 👋/.test($('today').innerText)&&/1 liquid klaar/.test($('today').innerText)),'begroeting '+await E(()=>$('today').innerText.slice(0,80)));
// maandgrafiek
await E(()=>{const f=[];for(let i=0;i<4;i++){f.push({t:Date.now()-i*31*864e5,ml:10+i*5,nic:3,vg:70,cost:1})}if(!devs.length)devs.push({id:1,name:'D',fills:f});else devs[0].fills=f;try{mtRender()}catch(e){window.__e=e.message}});
const r=await E(()=>({svg:!!document.getElementById('mtChart'),avg:/gem\./.test(document.getElementById('mtBody').innerHTML),e:window.__e||''}));
ok(r.svg&&r.avg,'maandgrafiek '+JSON.stringify(r));
// steepring amber
await E(()=>{steep.length=0;steep.push({id:2,name:'Bijna',date:'x',start:Date.now()-2*864e5,days:3,rating:0,notes:''});renderSteep()});
ok(await E(()=>/var\(--am\)/.test(document.querySelector('#steep .ring').getAttribute('style'))),'ring amber');
// pull-to-refresh
await E(()=>{window.scrollTo(0,0)});
await E(()=>ptrDo());ok(await E(()=>/Vernieuwd/.test($('toast').textContent)),'ptr toast');
ok(errs.length===0,'fouten '+errs.join('|'));
console.log('v146:',bad?'FAILS '+bad:'NO ERRORS');await b.close()})();
