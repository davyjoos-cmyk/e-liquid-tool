const {chromium}=require('/opt/npm-tools/node_modules/playwright');
(async()=>{const b=await chromium.launch({executablePath:'/usr/bin/google-chrome'});let bad=0;const ok=(c,m)=>{if(!c){bad++;console.log('FAIL',m)}};
const p=await (await b.newContext({viewport:{width:393,height:873}})).newPage();const errs=[];p.on('pageerror',e=>errs.push(e.message));
await p.goto('file://'+process.argv[2]);await p.waitForTimeout(1500);
await p.evaluate(()=>{inventory.length=0;inventory.push({id:1,name:'Capella - Sweet Strawberry',ml:50,size:10},{id:2,name:'Capella - Vanilla',ml:30,size:10},{id:3,name:'TPA - Watermelon',ml:5,size:10});store('vape_inv_master',inventory);switchTab('inv');renderInventory()});await p.waitForTimeout(500);
ok(await p.evaluate(()=>document.querySelectorAll('#inv .nbr').length)===3,'merknaam grijs');
ok(await p.evaluate(()=>document.querySelector('#inv .it b').textContent)==='Capella - Sweet Strawberry','tekst intact');
await p.evaluate(()=>bgTog());await p.waitForTimeout(300);
ok(await p.evaluate(()=>document.querySelectorAll('#inv .gh').length)===2,'2 merkkoppen');
await p.evaluate(()=>document.querySelector('#inv .gh').click());await p.waitForTimeout(300);
ok(await p.evaluate(()=>[...document.querySelectorAll('#inv .it')].filter(x=>x.style.display==='none').length)===2,'inklappen');
await p.evaluate(()=>bgTog());await p.waitForTimeout(300);ok(await p.evaluate(()=>document.querySelectorAll('#inv .gh').length)===0,'groepering uit');
// bewerken: meer velden
await p.evaluate(()=>{editIdx=0;renderInventory()});await p.waitForTimeout(300);ok(await p.evaluate(()=>!!document.querySelector('#inv details.mr')),'meer velden');editIdxReset=await p.evaluate(()=>{editIdx=-1;renderInventory()});
// stappers + chips + validatie
await p.evaluate(()=>switchTab('calc'));await p.waitForTimeout(300);
ok(await p.evaluate(()=>document.querySelectorAll('.stp').length)>=3,'stappers');
await p.evaluate(()=>{const b=document.querySelector('#targetMl').parentNode.querySelectorAll('button')[1];b.click()});ok(await p.evaluate(()=>$('targetMl').value)==='70','+ = 70 ('+await p.evaluate(()=>$('targetMl').value)+')');
await p.evaluate(()=>{$('targetMl').value='-5';$('targetMl').dispatchEvent(new Event('input',{bubbles:true}))});ok(await p.evaluate(()=>$('targetMl').classList.contains('bad')&&!!document.querySelector('.inerr')),'rode rand');
await p.evaluate(()=>{$('targetMl').value='30';$('targetMl').dispatchEvent(new Event('change',{bubbles:true}))});ok(await p.evaluate(()=>!$('targetMl').classList.contains('bad')),'rand weg');
ok(await p.evaluate(()=>!!document.querySelector('#lv-targetMl span')),'snelwaarde-chip');
// mixbalk + terugpil
await p.evaluate(()=>scrollTo(0,600));await p.waitForTimeout(400);ok(await p.evaluate(()=>getComputedStyle($('mixBar')).display)==='flex','mixbalk');
await p.evaluate(()=>{scrollTo(0,0);switchTab('inv')});await p.waitForTimeout(600);ok(/Calc|Mix|‹/.test(await p.evaluate(()=>$('backPill').textContent))&&await p.evaluate(()=>getComputedStyle($('backPill')).display)==='block','terugpil '+await p.evaluate(()=>$('backPill').textContent));
await p.evaluate(()=>$('backPill').click());await p.waitForTimeout(300);ok(await p.evaluate(()=>document.querySelector('.pane.on').id)==='tab-calc','terug naar calc');
ok(errs.length===0,'errs '+errs);console.log(bad?'FOUT':'ALLES OK');await b.close()})();
