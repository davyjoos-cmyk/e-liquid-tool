const {chromium}=require('/opt/npm-tools/node_modules/playwright');
(async()=>{const b=await chromium.launch({executablePath:'/usr/bin/google-chrome',args:['--no-sandbox']});const pg=await (await b.newContext({viewport:{width:360,height:800}})).newPage();const e=[];pg.on('pageerror',x=>e.push(x.message));
await pg.goto('file://'+process.argv[2]);await pg.waitForTimeout(800);await pg.addStyleTag({content:'#bkBar,#undoBar{display:none!important}'});const F=[],T=(c,m)=>{if(!c)F.push(m)};const ev=f=>pg.evaluate(f);
let r=await ev(()=>{localStorage.removeItem('vape_gn');inventory.length=0;for(let i=1;i<=12;i++)inventory.push({id:'x'+i,name:'Aroma '+i,ml:5,kind:'aroma'});gTried.clear();gBulkInfo();window._P=[];gText=async(p,o)=>{window._P.push(p);const m=/\[("[^\]]*)\]/.exec(p);const names=JSON.parse('['+m[1]+']');const o2={};names.forEach(n=>o2[n]={brand:'Cap',rec:8,max:12,steep:3,desc:'fruitig'});return o2};return{gn:GN(),btn:$('gBulk').innerText.includes('Volgende 5'),inp:$('gnIn').value}});
T(r.gn===5&&r.btn&&r.inp==='5','standaard 5 '+JSON.stringify(r));
r=await ev(async()=>{await gBulkNext();const used=inventory.filter(x=>x.brand).length;return{used,p:window._P.length,nm:(/\[("[^\]]*)\]/.exec(window._P[0])[1].match(/Aroma/g)||[]).length}});
T(r.used===5&&r.nm===5,'5 per keer '+JSON.stringify(r));
r=await ev(()=>{gnSet(3);return{gn:GN(),btn:$('gBulk').innerText.includes('Volgende 3')}});T(r.gn===3&&r.btn,'instelbaar 3');
r=await ev(async()=>{gnSet(99);const a=GN();gnSet(0);return[a,GN()]});T(r[0]===25&&r[1]===5,'clamp '+r);
// afgekapt: laatste ontbreekt, wordt opnieuw aangeboden
r=await ev(async()=>{gnSet(4);inventory.forEach(x=>{delete x.brand;delete x.rec;delete x.max;delete x.steep;delete x.desc;delete x.ai});gTried.clear();gText=async(p,o)=>{window._gFix=1;return{'Aroma 1':{brand:'A',rec:8,max:12,steep:3,desc:'x'},'Aroma 2':{brand:'B',rec:8,max:12,steep:3,desc:'x'},'Aroma 3':{brand:'C',rec:8,max:12,steep:3,desc:'half'}}};await gBulkNext();return{b:inventory.slice(0,4).map(x=>x.brand||null),todo:gTodo().slice(0,2).map(x=>x.it.name),miss:window._gMiss}});
T(JSON.stringify(r.b)==='["A","B",null,null]'&&r.todo[0]==='Aroma 3'&&r.miss===2,'afgekapt '+JSON.stringify(r));
// liquids
r=await ev(async()=>{liquids.length=0;gTriedL.clear();gnSet(5);for(let i=1;i<=7;i++)liquids.push({id:100+i,name:'Liq '+i,ml:50,nic:i===1?3:undefined,vg:70,nt:'freebase',flavors:[],note:i===2?'eigen notitie':''});liquids[1].brand='Eigen';gBulkInfo();
 window._LP=[];gText=async(p,o)=>{window._LP.push(p);const ids=(/"id":"(\d)"/g);const o2={};for(let k=1;k<=5;k++)o2[String(k)]={brand:'Vampire Vape',soort:'ready',bottle:60,vg:50,nic:9,nt:'salts',steep:2,desc:'room en tabak'};return o2};
 const txt=$('gBulkL').innerText;await gBulkNextL();const L=liquids;return{txt:/7 liquid/.test(txt),n:window._LP.length,b0:L[0].brand,r0:L[0].ready,bt:L[0].bottle,nic0:L[0].nic,vg0:L[0].vg,nt0:L[0].nt,note1:L[1].note,brand1:L[1].brand,note0:L[0].note,l5:L[5].brand||null,steep:L[0].steepDays,ai:L[0].ai}});
T(r.txt&&r.n===1&&r.b0==='Vampire Vape'&&r.r0===true&&r.bt===60&&r.nic0===3&&r.vg0===70&&r.nt0==='freebase'&&r.note1==='eigen notitie'&&r.brand1==='Eigen'&&/room/.test(r.note0)&&r.l5===null&&r.steep===2&&r.ai,'liquids '+JSON.stringify(r));
r=await ev(async()=>{const k=liquids.filter(l=>!l.brand).length;return{left:k,todo:gLqTodo().length}});T(r.left===2&&r.todo===2,'rest '+JSON.stringify(r));
console.log(JSON.stringify(F),e.length?e:'');console.log(F.length||e.length?'FAIL':'NO ERRORS');await b.close()})();
