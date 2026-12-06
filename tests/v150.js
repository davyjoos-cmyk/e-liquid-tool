const {chromium}=require('/opt/npm-tools/node_modules/playwright');
(async()=>{const b=await chromium.launch({executablePath:'/usr/bin/google-chrome'});let bad=0;const ok=(c,m)=>{if(!c){bad++;console.log('FAIL',m)}};
const errs=[];const ctx=await b.newContext({viewport:{width:393,height:873}});const p=await ctx.newPage();p.on('pageerror',e=>errs.push(e.message));
await p.addInitScript(()=>{if(localStorage.getItem('seed'))return;localStorage.setItem('seed','1');
 localStorage.setItem('vape_bases',JSON.stringify([{id:1,kind:'vg',name:'VG',ml:500},{id:21,kind:'nic',name:'Nic 18mg 50VG/50PG',ml:30,vg:50,mg:18,nt:'freebase'},{id:22,kind:'nic',name:'Nic salt 20mg 50VG/50PG',ml:30,vg:50,mg:20,nt:'salts'},{id:23,kind:'nic',name:'Nic 12mg 70VG/30PG',ml:20,vg:70,mg:12,nt:'freebase'},{id:24,kind:'nic',name:'Nic salt 10mg 50VG/50PG',ml:20,vg:50,mg:10,nt:'salts'}]));localStorage.setItem('vape_nicmerged','1')});
await p.goto('file://'+process.argv[2]);await p.waitForTimeout(1200);const E=fn=>p.evaluate(fn);
// mix aan: shot1 freebase 18/50, shot2 salt 20/50
await E(()=>{setNicType('freebase');$('nicBaseMg').value=18;$('nicBaseVg').value=50;$('nb2On').checked=true;nb2Toggle();$('nb2m1').value=18;$('nb2v1').value=50;$('nb2t').value='salts';$('nb2m2').value=20;$('nb2v2').value=50;nb2In()});
let r=await E(()=>({s1:$('nicSel').value,s2:$('nicSel2').value,o1:[...$('nicSel').options].map(o=>o.text),o2:[...$('nicSel2').options].map(o=>o.text),inBox:!!$('nicSel').closest('#nbxS1'),lab:$('nicSel').closest('.fg').querySelector('label').textContent}));
ok(r.s1==='21'&&r.s2==='22','auto-match shots '+JSON.stringify(r));
ok(r.o1.length===3&&r.o1.every(t=>!/salt/i.test(t)),'shot1-lijst alleen freebase '+r.o1);
ok(r.o2.length===3&&r.o2.every(t=>/salt/i.test(t)||t.startsWith('Geen')),'shot2-lijst alleen salt '+r.o2);
ok(r.inBox&&/nicotineshot 1/.test(r.lab),'shot1-keuze onder shot1-velden '+r.lab);
// sterkte shot 2 aanpassen naar 10 -> andere base
await E(()=>{$('nb2m2').value=10;nb2In()});
ok(await E(()=>$('nicSel2').value)==='24','shot2 volgt sterkte 10');
await E(()=>{$('nb2m2').value=15;nb2In()});
ok(await E(()=>$('nicSel2').value)==='','geen match = Geen');
// keuze in lijst vult velden
await E(()=>{$('nicSel2').value='22';nb2Pick2()});
r=await E(()=>({m:$('nb2m2').value,v:$('nb2v2').value,t:$('nb2t').value,s:$('nicSel2').value}));ok(r.m==='20'&&r.v==='50'&&r.t==='salts'&&r.s==='22','pick2 vult velden '+JSON.stringify(r));
// shot 1 keuze: Handmatig mag mg1 niet overschrijven
await E(()=>{$('nicSel').value='';pickNic()});
r=await E(()=>({mg1:NB2.mg1,mg2:NB2.mg2}));ok(r.mg1===18,'Handmatig laat mg1 staan '+JSON.stringify(r));
// shot 1 kiezen uit lijst
await E(()=>{$('nicSel').value='21';pickNic()});
r=await E(()=>({mg1:NB2.mg1,vg1:NB2.vg1,s:$('nicSel').value}));ok(r.mg1===18&&r.vg1===50&&r.s==='21','pick1 '+JSON.stringify(r));
// type-knop in mix: freebase->salt filtert lijst
await E(()=>setNicType('salts'));
r=await E(()=>({o:[...$('nicSel').options].map(o=>o.text),s:$('nicSel').value}));ok(r.o.slice(1).every(t=>/salt/i.test(t)),'shot1 lijst na type-wissel '+r.o);
// mix uit -> volledige lijst, terug op oorspronkelijke plek
await E(()=>{$('nb2On').checked=false;nb2Toggle()});
r=await E(()=>({n:$('nicSel').options.length,home:!!$('nicSel').closest('.g2')&&!$('nicSel').closest('#nbxS1'),lab:$('nicSel').closest('.fg').querySelector('label').textContent}));
ok(r.n===5&&r.home&&r.lab==='Nicotine uit voorraad','mix uit herstelt '+JSON.stringify(r));
// gewone modus: typen van sterkte kiest voorraad automatisch
await E(()=>{setNicType('freebase');$('nicBaseMg').value=12;$('nicBaseVg').value=70;$('nicBaseVg').dispatchEvent(new Event('input',{bubbles:true}))});
ok(await E(()=>$('nicSel').value)==='23','gewone modus auto-match 12mg/70');
await E(()=>{$('nicBaseMg').value=13;$('nicBaseMg').dispatchEvent(new Event('input',{bubbles:true}))});
ok(await E(()=>$('nicSel').value)==='','geen match -> handmatig');
ok(errs.length===0,'fouten '+errs.join('|'));
console.log('v150:',bad?'FAILS '+bad:'NO ERRORS');await b.close()})();
