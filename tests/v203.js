const {chromium}=require('/opt/npm-tools/node_modules/playwright');
(async()=>{const b=await chromium.launch({executablePath:'/usr/bin/google-chrome'});let bad=0;const ok=(c,m)=>{if(!c){bad++;console.log('FAIL',m)}};
const errs=[];const p=await (await b.newContext({viewport:{width:393,height:873}})).newPage();p.on('pageerror',e=>errs.push(e.message));
await p.goto('file://'+process.argv[2]);await p.waitForTimeout(2500);const E=(f,a)=>p.evaluate(f,a);
const SEARCH=`<html><body><table><tr><td><a href="/flavors/tpa-bavarian-cream">Bavarian Cream</a></td><td>TPA</td></tr><tr><td><a href="/flavors/fw-bavarian-cream">Bavarian Cream</a></td><td>FW</td></tr><tr><td><a href="/flavors/tpa-strawberry-ripe">Strawberry (Ripe)</a></td><td>TPA</td></tr></table></body></html>`;
const PAGE=`<html><head><meta name="description" content="Bavarian Cream by The Flavor Apprentice, a rich vanilla cream."></head><body><h1>(TPA) Bavarian Cream</h1><div>Average: 3.2%</div><div>Usage range: 1% - 6%</div><div>Used in 4,512 recipes</div><div>4.3 of 5 (88 reviews)</div><h2>Flavor Notes</h2><p>A sweet vanilla cream with a slight eggy custard note, great as a supporting cream.</p><p>Can get perfumey above 5 percent, best around 2 to 3 percent in bakery mixes.</p><h2>Recipes</h2><p>Some recipe list here that should not become a note at all really ok.</p><div>Total flavoring: 12.0%</div></body></html>`;
await E(([S,P])=>{NAT._ok=true;window.CALLS=[];window.natGet=async u=>{CALLS.push(u);if(/alltheflavors\.com\/flavor\//.test(u))throw new Error('HTTP 404');return /\/flavors\/tpa-bavarian/.test(u)?P:S};store('vape_cm_gap',3);
 inventory.length=0;inventory.push({id:1,name:'TPA - Bavarian Cream',ml:10},{id:2,name:'Capella - Unicorn Dust',ml:5},{id:3,name:'TPA - Strawberry (Ripe)',ml:5,rec:5});store('vape_inv_master',inventory);switchTab('inv');cmInit()},[SEARCH,PAGE]);
ok(await E(()=>!!$('cmCard')&&/volgende 5/.test($('cmCard').textContent)),'kaart aanwezig met knop per 5');
// parser
const d=await E(P=>cmParse(P),PAGE);console.log(JSON.stringify(d));
ok(d.avg===3.2&&d.lo===1&&d.hi===6&&d.n===4512&&d.score===4.3&&d.votes===88,'getallen herkend');
ok(d.notes&&d.notes.length===2&&/eggy/.test(d.notes[0]),'notities herkend, recepten niet als notitie');
// keuze tussen TPA en FW
const pk=await E(S=>{const L=cmLinks(S,'https://alltheflavors.com/flavors?name_like=x');return cmPick(L,inventory[0]).u},SEARCH);
ok(/tpa-bavarian-cream$/.test(pk),'juiste merk gekozen: '+pk);
// run met korte pauze
await E(()=>{window.cmGap=()=>10});
await E(()=>cmRun(5));
const st=await E(()=>({rows:CMD.rows.map(r=>r.it.name),msg:CMD.msg,miss:!!inventory[1].cm&&!!inventory[1].cm.atfMiss}));console.log(JSON.stringify(st));
ok(st.rows.includes('TPA - Bavarian Cream'),'Bavarian Cream gevonden');
ok(st.miss,'Unicorn Dust gemarkeerd als niet gevonden');
await E(()=>cmApplyAll());
const it=await E(()=>inventory[0]);ok(it.cm&&it.cm.atf&&it.cm.atf.avg===3.2&&it.rec===3.2&&it.max===6,'toegepast en lege velden ingevuld');
const it3=await E(()=>inventory[2]);ok(it3.rec===5,'bestaand aanbevolen % blijft staan');
ok(await E(()=>cmCands().length===0),'wachtrij leeg na import');
// naslag toont communityblok
await E(()=>{refI=0;renderInventory()});ok(await E(()=>/AllTheFlavors/.test($('inv').textContent)&&/Plak ELR-pagina/.test($('inv').textContent)),'naslag toont communitydata en ELR-knop');
// ELR plakken
await E(()=>{refI=2;cmPI=2;renderInventory();$('cmP-2').value='Strawberry (Ripe) (TPA)\nhttps://e-liquid-recipes.com/flavor/123\nAverage 4.1%\nUsed in 9,001 recipes\nFlavor notes\nJuicy ripe strawberry, a bit jammy, one of the classics for any fruit mix.';cmPaste(2)});
const e3=await E(()=>inventory[2].cm.elr);console.log(JSON.stringify(e3));ok(e3&&e3.avg===4.1&&e3.n===9001&&/flavor\/123/.test(e3.u),'ELR-plaktekst verwerkt');
// blokkade stopt meteen
await E(()=>{inventory.push({id:4,name:'FA - Apple',ml:3},{id:5,name:'FA - Pear',ml:3});window.CALLS=[];window.natGet=async u=>{CALLS.push(u);throw new Error('HTTP 429')};CMD.rows=[]});
await E(()=>cmRun(5));const bl=await E(()=>({m:CMD.msg,c:CALLS.length,r:CMD.run}));console.log(JSON.stringify(bl));
ok(/weigert/.test(bl.m)&&bl.c===1&&!bl.r,'stopt na eerste weigering');
ok(await E(()=>!(inventory[3].cm&&inventory[3].cm.atfMiss)),'geblokkeerde niet als "niet gevonden" gemarkeerd');
await E(()=>{window.natGet=async()=>'<html><body>You are blocked due to suspicious activity or abuse.</body></html>'});await E(()=>cmRun(5));
ok(/weigert/.test(await E(()=>CMD.msg)),'blokkadepagina herkend');
// niet in browser
await E(()=>{NAT._ok=false});const v=await E(()=>NAT.ok);if(!v){await E(()=>cmRun(5))}
ok(errs.length===0,'geen JS-fouten: '+errs.join(' | '));
console.log(bad?bad+' FOUT(EN)':'ALLES OK');await b.close();process.exit(bad?1:0)})();
