const {chromium}=require('/opt/npm-tools/node_modules/playwright');
(async()=>{const b=await chromium.launch({executablePath:'/usr/bin/google-chrome',args:['--no-sandbox']});const pg=await (await b.newContext({viewport:{width:360,height:800}})).newPage();const e=[];pg.on('pageerror',x=>e.push(x.message));
await pg.goto('file://'+process.argv[2]);await pg.waitForTimeout(800);await pg.addStyleTag({content:'#bkBar,#undoBar{display:none!important}'});const F=[],T=(c,m)=>{if(!c)F.push(m)};const ev=(f,a)=>pg.evaluate(f,a);
// mixRef
let r=await ev(()=>({a:mixRef({rec:5},1),b:mixRef({rec:5},2),c:mixRef({rec:5},4),d:mixRef({rec:5,recMix:2},3),e:mixRef({},2),f:mixRef(null,2),g:mixRef({rec:1},3),t:mixTxt({rec:5}),t2:mixTxt({rec:5,recMix:2}),t3:mixTxt({})}));
T(r.a===5&&r.b===3.3&&r.c===1.6&&r.d===2&&r.e===0&&r.f===0&&r.g===0.4&&r.t==='solo 5% · mix ≈3.3%'&&r.t2==='solo 5% · mix 2%'&&r.t3==='','mixRef '+JSON.stringify(r));
const W=async fl=>{await ev(fl=>{inventory.length=0;inventory.push({id:1,name:'A - Een',ml:10,size:10,rec:5,max:12},{id:2,name:'B - Twee',ml:10,size:10,rec:5},{id:3,name:'C - Drie',ml:10,size:10,rec:4,recMix:1});store('vape_inv_master',inventory);switchTab('calc');applyR({name:'T',targetMl:60,targetNic:3,targetVg:70,nicType:'freebase',flavors:fl,blend:[]});calculate()},fl);await pg.waitForTimeout(450);return ev(()=>$('calcWarn').textContent)};
let t=await W([{name:'A - Een',pct:8}]);T(/ruim boven het aanbevolen 5%/.test(t)&&!/in een mix/.test(t),'solo warn '+t);
t=await W([{name:'A - Een',pct:5}]);T(!/ruim boven/.test(t),'solo ok '+t);
t=await W([{name:'A - Een',pct:4},{name:'B - Twee',pct:4}]);T(!/ruim boven/.test(t)&&!/Samen zijn/.test(t),'mix ok '+t);
t=await W([{name:'A - Een',pct:6},{name:'B - Twee',pct:6}]);T(/in een mix \(solo 5%\)/.test(t)&&/≈ 2,4×/.test(t),'mix te hoog '+t);
t=await W([{name:'A - Een',pct:3},{name:'C - Drie',pct:2.5}]);T(/C - Drie: 2.5% is ruim boven het aanbevolen ≈1% in een mix/.test(t),'eigen mix % '+t);
t=await W([{name:'A - Een',pct:13}]);T(/boven het maximum van 12%/.test(t),'max blijft '+t);
t=await W([{name:'Onbekend',pct:30},{name:'A - Een',pct:1}]);T(true,'onbekend geen crash');
// formulier + weergave in voorraad
r=await ev(()=>{switchTab('inv');renderInventory();return /solo 5% · mix ≈3\.3%/.test(document.body.innerHTML)});T(r,'tag in lijst');
r=await ev(()=>{akInit();$('akSel').value='0';akRender();const f=$('akOut').querySelector('[onchange*="recMix"]');const labs=[...$('akOut').querySelectorAll('label')].map(l=>l.textContent);return{ph:f&&f.getAttribute('placeholder'),labs:labs.slice(0,3)}});
T(r.ph==='3.3'&&r.labs[0]==='Aanbevolen % solo (enkel dit aroma)'&&/in een mix/.test(r.labs[1])&&/nooit boven/.test(r.labs[2]),'formulier '+JSON.stringify(r));
r=await ev(()=>{akSet(0,'recMix','1.5');return inventory[0].recMix});T(r===1.5,'recMix opslaan '+r);
// short/long kaart
r=await ev(()=>{switchTab('calc');const ids=['sfC','sfB','sfP','sfVg','sfFl','sfSm','sfSg','sfSv','sfTg','sfV','sfTv'];const lab=id=>{const l=$(id).closest('.fg').querySelector('label');return l.textContent};return{all:ids.every(i=>!!$(i)),labs:ids.map(lab)}});
T(r.all&&r.labs[0]==='Inhoud product (ml)'&&r.labs[3]==='VG % van het product zelf'&&r.labs[6]==='Sterkte shot (mg/ml)'&&r.labs[8]==='Gewenste sterkte (mg/ml)'&&r.labs[10]==='Gewenste VG % na mengen','labels '+r.labs);
r=await ev(()=>{$('sfC').value=50;$('sfB').value=60;$('sfTg').value=3;$('sfSm').value=10;$('sfSg').value=20;$('sfVg').value=70;$('sfFl').value=10;sfType('short');return $('sfOut').textContent});
T(/Rekenregel: 50 ml shortfill \+ 1 × 10 ml shot = 60 ml/.test(r)&&/20 mg\/ml/.test(r)&&/smaak ≈ 8\.3%/.test(r)&&/na mengen/.test(r),'short '+r);
r=await ev(()=>{sfType('long');$('sfC').value=10;$('sfV').value=60;$('sfTv').value=70;$('sfFl').value=20;sfCalc();return[$('sfLf').style.display,$('sfOut').textContent]});
T(r[0]===''&&/Na mengen: 60 ml · 3 mg\/ml/.test(r[1])&&/Smaak % na mengen ≈ 3\.3%/.test(r[1])&&/mg\/ml, ≈/.test(r[1]),'long '+JSON.stringify(r));
r=await ev(()=>{const x=$('trV').closest('.fg').textContent+'|'+$('trBm').closest('.fg').textContent+'|'+$('trRows').textContent+'|'+document.getElementById('trRows').innerHTML.includes('mg/ml');return x});T(/na mengen/.test(r)&&/Sterkte van de nicshot/.test(r)&&/mg\/ml/.test(r),'terugrekenen '+r.slice(0,300));
console.log(JSON.stringify(F),e.length?e:'');console.log(F.length||e.length?'FAIL':'NO ERRORS');await b.close()})();
