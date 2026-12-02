const {chromium}=require('/opt/npm-tools/node_modules/playwright');
(async()=>{const b=await chromium.launch({executablePath:'/usr/bin/google-chrome',args:['--no-sandbox']});const pg=await (await b.newContext({viewport:{width:360,height:800}})).newPage();const e=[];pg.on('pageerror',x=>e.push(x.message));
await pg.goto('file://'+process.argv[2]);await pg.waitForTimeout(800);await pg.addStyleTag({content:'#bkBar,#undoBar{display:none!important}'});const F=[],T=(c,m)=>{if(!c)F.push(m)};const ev=f=>pg.evaluate(f);
await ev(()=>{localStorage.removeItem('vape_dupok');localStorage.removeItem('vape_lqign');LT.ign=null;liquids.length=0;liquids.push({id:1,t:1,date:'x',name:'Heis',ml:30,nic:3,vg:50,nt:'salts',flavors:[],brand:'V',ready:true,bottle:30},{id:2,t:2,date:'x',name:'Heis',ml:20,nic:3,vg:50,nt:'salts',flavors:[],brand:'V',ready:true,bottle:30,price:9},{id:3,t:3,date:'x',name:'Leeg',ml:0,nic:0,vg:70,nt:'freebase',flavors:[],kind:'short',bottle:60},{id:4,t:4,date:'x',name:'Fout',ml:80,nic:4,vg:70,nt:'freebase',flavors:[{name:'A',pct:45}],kind:'short',bottle:60});blend.length=0;blend.push({id:2,ml:5});svLiq();renderLiquids()});
let r=await ev(()=>({dup:dupGroups().length,issues:lqAllIssues().map(x=>x.x.c).sort(),chips:$('leTools').innerText}));
T(r.dup===1,'dubbelen '+JSON.stringify(r));T(JSON.stringify(r.issues)==='["fl40","over","sfnic"]','controle '+JSON.stringify(r.issues));T(/Dubbelen \(1\)/.test(r.chips)&&/Controle \(3\)/.test(r.chips),'chips '+r.chips);
// samenvoegen
r=await ev(()=>{ltTog('dup');const html=$('leTools').innerText;lqDupMerge(dupGroups()[0].k);const h=liquids.find(l=>l.name==='Heis');return{n:liquids.length,ml:h.ml,price:h.price,blend:blend[0].id===h.id,txt:/Samenvoegen/.test(html)}});
T(r.n===3&&r.ml===50&&r.price===9&&r.blend&&r.txt,'samenvoegen '+JSON.stringify(r));
// houd beide
r=await ev(()=>{liquids.push({id:9,t:9,date:'x',name:'Heis',ml:10,nic:3,vg:50,nt:'salts',flavors:[],brand:'V',ready:true,bottle:30});renderLiquids();const a=dupGroups().length;dupKeep(dupGroups()[0].k);return{a,b:dupGroups().length}});T(r.a===1&&r.b===0,'houd beide '+JSON.stringify(r));
// negeer
r=await ev(()=>{const n=lqAllIssues().length;const x=lqAllIssues()[0];chkIgn(x.l.id,x.x.c);return{n,m:lqAllIssues().length}});T(r.n===4&&r.m===3,'negeer '+JSON.stringify(r));
// archief
r=await ev(()=>{const i=liquids.findIndex(l=>l.name==='Leeg');leArch(i,true);const hid=[...document.querySelectorAll('#liqs>.it')].filter(x=>x.style.display!=='none').map(x=>x.innerText.split('\n')[0]);const cnt=$('liqCount').innerText;const j=liquids.findIndex(l=>l.name==='Heis');leArch(j,true);const still=!liquids[j].arch;leF('arch');const arch=[...document.querySelectorAll('#liqs>.it')].filter(x=>x.style.display!=='none').length;leF0();return{hidLeeg:!hid.includes('Leeg'),cnt,still,arch,after:[...document.querySelectorAll('#liqs>.it')].filter(x=>x.style.display!=='none').length}});
T(r.hidLeeg&&/in archief/.test(r.cnt)&&r.still&&r.arch===1,'archief '+JSON.stringify(r));
r=await ev(()=>{const i=liquids.findIndex(l=>l.name==='Leeg');leF('arch');leArch(i,false);leF0();return{back:!liquids[i].arch}});T(r.back,'terugzetten');
// opnieuw bestellen
r=await ev(()=>{const i=liquids.findIndex(l=>l.name==='Heis'&&l.price);leReorder(i);const d=repData('order');const row=d.rows.find(x=>x[0]==='Liquid opnieuw');const had=!!row;const cp=liquids.length;leCopy(i);return{had,row:row&&row.join('|'),foot:d.foot,flag:liquids.filter(l=>l.reorder).length,cp:liquids.length-cp}});
T(r.had&&/Heis \(V\) 30 ml/.test(r.row)&&/€9,00/.test(r.row)&&r.flag===0&&r.cp===1,'bestellen '+JSON.stringify(r));
r=await ev(()=>{const i=liquids.findIndex(l=>l.name==='Heis');leTog(i);$('leSh').value='Dampwinkel';leSave(i);const l=liquids[i];leReorder(i);const row=repData('order').rows.find(x=>x[0]==='Liquid opnieuw');return{shop:l.shop,row:row&&row[3]}});T(r.shop==='Dampwinkel'&&r.row==='Dampwinkel','winkel '+JSON.stringify(r));
// bulk archief
r=await ev(()=>{liquids.forEach(l=>{delete l.arch});liquids.find(l=>l.name==='Leeg').ml=0;leSel(1);leAll(1);leArchSel();const n=liquids.filter(l=>l.arch).length;leSel(0);return{n}});T(r.n>=1,'bulk archief '+JSON.stringify(r));
// vandaag telt archief niet
r=await ev(()=>{liquids.length=0;liquids.push({id:1,name:'A',ml:0,flavors:[],arch:true},{id:2,name:'B',ml:0,flavors:[]});renderToday();return /1 liquid op/.test($('today').innerText)});T(r===true,'vandaag archief');
console.log(JSON.stringify(F),e.length?e:'');console.log(F.length||e.length?'FAIL':'NO ERRORS');await b.close()})();
