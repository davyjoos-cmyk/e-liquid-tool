const {chromium}=require('/opt/npm-tools/node_modules/playwright');
(async()=>{const b=await chromium.launch({executablePath:'/usr/bin/google-chrome'});let bad=0;const ok=(c,m)=>{if(!c){bad++;console.log('FAIL',m)}};
const p=await (await b.newContext({viewport:{width:393,height:873}})).newPage();const errs=[];p.on('pageerror',e=>errs.push(e.message));
await p.goto('file://'+process.argv[2]);await p.waitForTimeout(1500);
const r=await p.evaluate(()=>{liquids.length=0;liquids.push({id:1,name:'Ryan USA Limited',bottle:250,ml:250,vg:70,nic:0,date:'01/10/2026'},{id:2,name:'Ryan USA Limited',bottle:230,ml:120.5,vg:70,nic:0,date:'05/11/2026'},{id:3,name:'Uniek',bottle:60,ml:60,vg:70,nic:0});v69WlFill();return [...$('lwSel').options].map(o=>o.text)});
console.log(JSON.stringify(r));ok(/#1\/2/.test(r[1])&&/#2\/2/.test(r[2]),'nummering');ok(/nu 120,?5? ml|nu 120.5 ml/.test(r[2]),'niveau');ok(r[3]==='Uniek (60 ml)','uniek ongewijzigd');ok(errs.length===0,'errs '+errs);console.log(bad?'FOUT':'ALLES OK');await b.close()})();
