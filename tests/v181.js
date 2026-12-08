const {chromium}=require('/opt/npm-tools/node_modules/playwright');
(async()=>{const b=await chromium.launch({executablePath:'/usr/bin/google-chrome'});let bad=0;const ok=(c,m)=>{if(!c){bad++;console.log('FAIL',m)}};
const errs=[];const p=await (await b.newContext({viewport:{width:393,height:873}})).newPage();p.on('pageerror',e=>errs.push(e.message));
await p.goto('file://'+process.argv[2]);await p.waitForTimeout(1800);const E=f=>p.evaluate(f);
// sync: lege flessen in back-up en samenvoegen
await E(()=>{ebSave({l:[{id:'x1',s:30,n:2,min:1,t:'Glas A',w:20}]})});
ok(await E(()=>rpObj().emptyBottles.length===1&&rpObj().emptyBottles[0].id==='x1'),'back-up bevat lege flessen');
const m=await E(()=>syMerge({emptyBottles:[{id:'x1',s:30,n:2,min:1,t:'Glas A',w:20},{id:'x2',s:60,n:1,min:1,t:'Shortfill',w:18}]}));
ok(m.added===1,'samenvoegen voegt 1 nieuwe fles toe: '+JSON.stringify(m));
ok(await E(()=>ebLoad().l.length===2&&ebLoad().l.some(x=>x.id==='x2')),'fles x2 erbij');
ok(await E(()=>Array.isArray(JSON.parse(localStorage.getItem('vape_emptybt')).l)&&!Array.isArray(JSON.parse(localStorage.getItem('vape_emptybt')))),'opslagvorm blijft {l:[...]}');
const m2=await E(()=>syMerge({emptyBottles:[{id:'x2',s:60,n:1,min:1,t:'Shortfill',w:18}]}));
ok(m2.added===0,'tweede keer niets nieuws');
const m3=await E(()=>syMerge({inventory:[{id:99,name:'Test',ml:1,size:10,price:1}]}));
ok(m3.added===1&&await E(()=>!!findInv('Test')),'andere collecties werken nog');
// wijziging van flessen telt mee voor back-upmelding
ok(await E(()=>typeof CHGK!=='undefined'?CHGK.includes('vape_emptybt'):true),'lege flessen tellen als wijziging');
// calculator-meldingen
await E(()=>{switchTab('calc');$('targetMl').value='0';$('targetMl').dispatchEvent(new Event('input',{bubbles:true}));calculate()});await p.waitForTimeout(500);
ok(await E(()=>/Vul een volume in/.test($('tab-calc').innerText)),'melding bij volume 0');
await E(()=>{$('targetMl').value='';calculate()});await p.waitForTimeout(500);
ok(await E(()=>/Vul een volume in/.test($('tab-calc').innerText)),'melding bij leeg volume');
await E(()=>{$('targetMl').value='-50';calculate()});await p.waitForTimeout(500);
ok(await E(()=>/Vul een volume in/.test($('tab-calc').innerText)),'melding bij negatief volume');
await E(()=>{$('targetMl').value='60';$('targetNic').value='3';$('nicBaseMg').value='0';calculate()});await p.waitForTimeout(500);
ok(await E(()=>/sterkte van de nicotineshot is 0 of leeg/.test($('tab-calc').innerText)),'melding bij sterkte 0');
ok(await E(()=>!/Vul een volume in/.test($('tab-calc').innerText)),'geen volume-melding bij geldig volume');
await E(()=>{$('nicBaseMg').value='20';calculate()});await p.waitForTimeout(500);
ok(await E(()=>!/sterkte van de nicotineshot is 0 of leeg/.test($('tab-calc').innerText)),'geen sterkte-melding bij 20 mg/ml');
await E(()=>{$('targetNic').value='0';$('nicBaseMg').value='0';calculate()});await p.waitForTimeout(500);
ok(await E(()=>!/sterkte van de nicotineshot is 0 of leeg/.test($('tab-calc').innerText)),'geen sterkte-melding zonder nicotine');
ok(errs.length===0,'geen JS-fouten '+errs.join('|'));
console.log(bad?'FAILS '+bad:'OK');await b.close();process.exit(bad?1:0)})();
