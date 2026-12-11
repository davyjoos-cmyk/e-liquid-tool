const {chromium}=require('/opt/npm-tools/node_modules/playwright');
(async()=>{const b=await chromium.launch({executablePath:'/usr/bin/google-chrome'});let bad=0;const ok=(c,m)=>{if(!c){bad++;console.log('FAIL',m)}};
const p=await (await b.newContext({viewport:{width:393,height:873}})).newPage();const errs=[];p.on('pageerror',e=>errs.push(e.message));
await p.goto('file://'+process.argv[2]);await p.waitForTimeout(1500);
await p.evaluate(()=>{inventory.length=0;inventory.push({id:1,name:'Capella - Sweet Strawberry',ml:10,size:10,price:3},{id:2,name:'TPA - Vanilla Custard',ml:10,size:10,price:3});
liquids.length=0;liquids.push({id:11,name:'Fruit Mix',ml:50,nic:3,vg:70,flavors:[{name:'Capella - Sweet Strawberry',pct:4}],date:'2026-01-01'},{id:12,name:'Custard Dream',ml:30,nic:3,vg:70,flavors:[],date:'2026-01-01'});
saved.length=0;saved.push({id:21,name:'Recept A',targetMl:60,targetNic:3,targetVg:70,flavors:[{name:'Capella - Sweet Strawberry',pct:4}]});
gear.length=0;gear.push({id:31,name:'GTX Mesh 0.3',k:'coil'});
grpSet('auto','ai');sfInit();sfDraw();
window.gText=async(pr)=>{window._pr=pr;return{'1':{rv:'Fris en zoet',prof:{zoet:8,zuur:3,fris:5,romig:1,rokerig:0},stars:'4.2',steep:'5',use:'DTL',tod:'dag',tags:'fruit, zoet',sim:'Custard Dream, Bestaat niet',tips:'Niet boven 5%',desc:'Zoete aardbei',pair:'TPA - Vanilla Custard, Onzin',recLo:2,rec:4,max:6,mat:'wordt ronder',alt:'TPA - Vanilla Custard',imp:'Minder zoet',vars:'Fruitiger',score:'7.5',why:'goed',note:'Past op mesh',life:'14 dagen'},'2':{rv:'Romig',stars:3}}}});
ok(await p.evaluate(()=>!!$('sfCard')&&$('sfBox').innerHTML.includes('Liquids')),'kaart bestaat');
for(const k of ['l','a','r','p']){await p.evaluate(k=>sfRun(k),k);await p.waitForTimeout(100)}
const r=await p.evaluate(()=>({l:liquids[0],l2:liquids[1],a:inventory[0],r:saved[0],g:gear[0],pend:sfPend().length,pr:window._pr,sim:liquids[0].sfx&&liquids[0].sfx.sim,pair:inventory[0].pair}));
ok(r.l.rv==='Fris en zoet'&&r.l.steepDays===5&&r.l.sfx.stars===4.2&&r.l.sfx.use==='DTL'&&r.l.sfx.prof.zoet===8,'liquid velden');
ok(r.sim==='Custard Dream','sim gefilterd op echte liquids: '+r.sim);
ok(r.a.tips==='Niet boven 5%'&&r.a.pair==='TPA - Vanilla Custard'&&r.a.rec===4&&r.a.sfx.alt==='TPA - Vanilla Custard'&&r.a.sfx.mat==='wordt ronder','aroma velden '+JSON.stringify(r.a));
ok(r.r.vars==='Fruitiger'&&r.r.stpD===5&&r.r.sfx.score.startsWith('7.5/10')&&r.r.sfx.imp,'recept velden');
ok(r.g.sfx&&r.g.sfx.note&&r.g.sfx.life,'onderdeel velden');
ok(r.pend>=4,'openstaand '+r.pend);
ok(await p.evaluate(()=>$('sfBox').innerHTML.includes('Te bevestigen (')&&document.getElementById('liqs').innerHTML.includes('Zachte AI-schatting')),'getoond in liquids + kaart');
// bevestigen
await p.evaluate(()=>sfOk('l',0));ok(await p.evaluate(()=>!(liquids[0].sfp||[]).length&&liquids[0].rv==='Fris en zoet'),'bevestigd');
// wissen
await p.evaluate(()=>sfNo('a',0));ok(await p.evaluate(()=>!inventory[0].tips&&!inventory[0].sfx&&!inventory[0].pair&&!(inventory[0].sfp||[]).length),'gewist');
await p.evaluate(()=>sfAll(false));ok(await p.evaluate(()=>sfPend().length===0&&!saved[0].vars&&!gear[0].sfx),'alles wissen');
// bestaande strikte velden blijven ongemoeid
await p.evaluate(()=>{inventory[1].tips='mijn eigen tip'});await p.evaluate(()=>sfRun('a'));
ok(await p.evaluate(()=>inventory[1].tips==='mijn eigen tip'),'bestaand veld niet overschreven');
// checkbox uit
await p.evaluate(()=>sfTog('r','score',false));ok(await p.evaluate(()=>!sfSel('r').includes('score')),'veld uitgezet');
await p.reload();await p.waitForTimeout(2500);console.log("ERRS",errs.join("|"));ok(await p.evaluate(()=>!sfSel('r').includes('score')&&liquids[0].sfx&&liquids[0].sfx.stars===4.2),'bewaard na herladen');
ok(errs.length===0,'geen fouten '+errs.join('|'));console.log(bad?bad+' FOUT(EN)':'ALLES OK');await b.close()})();
