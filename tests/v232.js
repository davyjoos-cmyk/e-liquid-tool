const {chromium}=require('/opt/npm-tools/node_modules/playwright');
(async()=>{const b=await chromium.launch({executablePath:'/usr/bin/google-chrome'});let bad=0;const ok=(c,m)=>{if(!c){bad++;console.log('FAIL',m)}};
const p=await (await b.newContext({viewport:{width:393,height:873}})).newPage();const errs=[];p.on('pageerror',e=>errs.push(e.message));
await p.goto('file://'+process.argv[2]);await p.waitForTimeout(1500);
// categorie-max
await p.evaluate(()=>{inventory.length=0;inventory.push({id:1,name:'Capella - Sweet Strawberry',ml:50,size:10},{id:2,name:'TPA - Watermelon',ml:50,size:10});store('vape_inv_master',inventory);store('vape_catmax',{fruit:8})});
const w1=await p.evaluate(()=>comboWarn([{name:'Capella - Sweet Strawberry',pct:5},{name:'TPA - Watermelon',pct:5}]).join('|'));ok(/boven je eigen grens van 8%/.test(w1),'catmax warn '+w1);
await p.evaluate(()=>store('vape_catmax',{}));ok(!(await p.evaluate(()=>comboWarn([{name:'Capella - Sweet Strawberry',pct:5},{name:'TPA - Watermelon',pct:5}]).join('|'))).includes('eigen grens'),'zonder grens geen melding');
await p.evaluate(()=>switchTab('bkp'));ok(await p.evaluate(()=>document.querySelectorAll('#cmxIn input').length)===8,'8 velden');
await p.evaluate(()=>cmxSet('fruit','9'));ok(await p.evaluate(()=>load('vape_catmax',{}).fruit)===9,'cmxSet');
// batch met basis
await p.evaluate(()=>{switchTab('mix');showMax()});await p.waitForTimeout(300);
ok(await p.evaluate(()=>!!document.getElementById('maxBaseIn')),'invoerveld');
const t=await p.evaluate(()=>{const i=document.getElementById('maxBaseIn');i.value='100';mbUpd();return document.getElementById('maxBaseOut').innerText});ok(/maximaal \d+ ml/.test(t)||/Vul eerst/.test(t),'uitkomst '+t);
ok(errs.length===0,'errs '+errs);console.log(bad?'FOUT':'ALLES OK');await b.close()})();
