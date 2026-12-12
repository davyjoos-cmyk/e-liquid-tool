const {chromium}=require('/opt/npm-tools/node_modules/playwright');
(async()=>{const b=await chromium.launch({executablePath:'/usr/bin/google-chrome'});let bad=0;const ok=(c,m)=>{if(!c){bad++;console.log('FAIL',m)}};
const p=await (await b.newContext({viewport:{width:393,height:873}})).newPage();const errs=[];p.on('pageerror',e=>errs.push(e.message));
await p.goto('file://'+process.argv[2]);await p.waitForTimeout(1500);
const t=await p.evaluate(()=>{const D=864e5,n=Date.now();inventory.length=0;inventory.push({id:1,name:'Capella - Sweet Strawberry',ml:50},{id:2,name:'TPA - Bavarian Cream',ml:50});
 log.length=0;for(let i=0;i<40;i++)log.push({t:n-i*D,ml:30,r:{name:'M'+i,flavors:[{name:i<20?'Capella - Sweet Strawberry':'TPA - Bavarian Cream',pct:5}]}});xiDraw();return document.getElementById('xiBox').innerText});
ok(/Trends in je smaak/.test(t),'kaart er');ok(!/minstens 28 dagen/.test(t)&&/Vergelijking van de laatste 20 dagen|Je smaak bleef|procentpunt/.test(t),'trend berekend op 40 dagen: '+t.slice(t.indexOf('Trends'),t.indexOf('Trends')+200).replace(/\n/g,' '));
const t2=await p.evaluate(()=>{log.length=0;log.push({t:Date.now()-5*864e5,ml:30,r:{name:'x',flavors:[]}});xiDraw();return document.getElementById('xiBox').innerText});ok(/minstens 28 dagen/.test(t2)&&/Nog \d+ dagen/.test(t2),'uitleg bij te weinig data');
ok(errs.length===0,'errs '+errs);console.log(bad?'FOUT':'ALLES OK');await b.close()})();
