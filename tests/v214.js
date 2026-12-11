const {chromium}=require('/opt/npm-tools/node_modules/playwright');
(async()=>{const b=await chromium.launch({executablePath:'/usr/bin/google-chrome'});let bad=0;const ok=(c,m)=>{if(!c){bad++;console.log('FAIL',m)}};
const errs=[];const p=await (await b.newContext({viewport:{width:393,height:873}})).newPage();p.on('pageerror',e=>errs.push(e.message));
await p.goto('file://'+process.argv[2]);await p.waitForTimeout(2500);const E=(f,a)=>p.evaluate(f,a);
await E(()=>{switchTab('auto');grpSet('auto','fill')});await p.waitForTimeout(900);
ok(await E(()=>!!$('ucCard')&&$('ucCard').closest('#tab-auto')&&$('ucCard').offsetParent!==null),'kaart zichtbaar');
const names=await E(()=>[...document.querySelectorAll('#ucBox label b')].map(x=>x.textContent));console.log(names.join(','));
ok(names[0]==='AllTheFlavors'&&names.includes('Nom Nomz')&&names.length>=6,'bronnen: ATF + winkels');
ok(await E(()=>/Welke velden/.test($('ucBox').textContent)),'veldenlijst');
// bronnen kiezen
await E(()=>{ucTog('nn',false);ucTog('atf',true)});ok(await E(()=>!ucSel().has('nn')&&ucSel().has('atf')),'bron uitvinken');
await E(()=>ucTog('nn',true));
// run met mocks
await E(()=>{NAT._ok=true;inventory.length=0;for(let i=1;i<=3;i++)inventory.push({id:i,name:'TPA - Aroma '+i,ml:5,size:10});
 window.cmFindCalls=0;window.bpCalls=[];cmFind=async it=>{cmFindCalls++;return it.id===3?{empty:true}:{u:'https://atf/'+it.id,t:'x',avg:3,lo:1,hi:6,n:20,score:4.2,votes:10,tags:['fruit']}};
 bpFind=async(it,ids)=>{bpCalls.push([it.id,[...ids].sort().join()]);return it.id===2?{sh:{name:'Nom Nomz',cur:'£'},x:{u:'https://nn/p',t:'Aroma 2'},eur:4.5,ml:10,price:3.9,ppm:.45,vt:''}:null};
 psMoreIt=async()=>({tx:['merk X'],img:false,why:''});store('vape_cm_gap',3);UC.src=['atf','nn','cf'];UC.done.clear();UC.rows=[]});
await E(()=>ucRun(5));
let r=await E(()=>({calls:cmFindCalls,bp:bpCalls,rows:UC.rows.map(x=>[x.it.id,!!x.d,!!x.b]),msg:UC.msg}));console.log(JSON.stringify(r));
ok(r.calls===3,'ATF voor alle 3');ok(r.bp.length===3&&r.bp[0][1]==='cf,nn','winkels alleen gekozen bronnen: '+JSON.stringify(r.bp[0]));
ok(JSON.stringify(r.rows)==='[[1,true,false],[2,true,true]]','rijen: '+JSON.stringify(r.rows));
ok(await E(()=>inventory[2].cm&&inventory[2].cm.atfMiss>0),'niet gevonden gemarkeerd');
await E(()=>ucApplyAll());await p.waitForTimeout(300);
r=await E(()=>({a:inventory[0].cm.atf.avg,rec:inventory[0].rec,max:inventory[0].max,price:inventory[1].price,shop:inventory[1].pshop,rows:UC.rows.length}));
ok(r.a===3&&r.rec===3&&r.max===6&&r.price===4.5&&r.shop==='Nom Nomz'&&r.rows===0,'toegepast '+JSON.stringify(r));
// tweede run: niets meer te doen voor reeds gedane
await E(()=>ucRun(5));ok(await E(()=>/Geen aroma/.test(UC.msg)||UC.rows.length===0),'geen herhaling');
// ATF blokkade stopt alleen ATF
await E(()=>{inventory.length=0;for(let i=1;i<=2;i++)inventory.push({id:10+i,name:'TPA - B'+i,ml:5,size:10});UC.done.clear();UC.rows=[];cmFind=async()=>{throw new Error('BLOK')};bpFind=async()=>null});
await E(()=>ucRun(5));ok(await E(()=>/ATF gestopt|gestopt/i.test(UC.log.join(' '))&&!UC.run),'ATF-blokkade stopt niet de hele run');
ok(errs.length===0,'geen JS-fouten '+errs.join('|'));console.log(bad?bad+' FOUT(EN)':'ALLES OK');await b.close();process.exit(bad?1:0)})();
