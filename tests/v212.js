const {chromium}=require('/opt/npm-tools/node_modules/playwright');
(async()=>{const b=await chromium.launch({executablePath:'/usr/bin/google-chrome'});let bad=0;const ok=(c,m)=>{if(!c){bad++;console.log('FAIL',m)}};
const errs=[];const p=await (await b.newContext({viewport:{width:393,height:873}})).newPage();p.on('pageerror',e=>errs.push(e.message));
await p.goto('file://'+process.argv[2]);await p.waitForTimeout(2500);const E=(f,a)=>p.evaluate(f,a);
// 1 aroma-extra via mock Gemini
await E(()=>{inventory.length=0;inventory.push({id:1,name:'Capella - Sweet Strawberry',ml:10,size:10,price:4,rec:3},{id:2,name:'TPA - Bavarian Cream',ml:5,size:10,price:5});
 window.gText=async(pr)=>{window._pr=pr;return{'Capella - Sweet Strawberry':{fam:'fruit',tags:'aardbei, zoet, vers',prof:{zoet:8,zuur:2,fris:4,romig:0,rokerig:0},ph:{top:'sappig',mid:'jam',base:'zoet'},dos:{lo:1,mid:3,hi:6},stab:'kleurt licht',color:'ja',sweet:'hoog',safe:{diacetyl:'nee',ap:'nee',cinn:'nee',benz:'ja',vanil:'nee'},allerg:'geen',diet:{vegan:'ja',kosher:'ja',halal:'nee'},shelf:'2 jaar',maker:'Capella',country:'USA',pair:'Cream, Vanilla',avoid:'Menthol',like:'FA Strawberry',subs:'FA Strawberry Ripe'}}};
 xfTried.clear();});
await E(()=>xfRun());await p.waitForTimeout(300);
let it=await E(()=>inventory[0]);ok(it.xf&&it.xf.fam==='fruit','fam gevuld');ok(it.xf.prof.zoet===8,'prof');ok(it.xf.dos.hi===6,'dos');ok(it.xf.sweet==='hoog','sweet');ok(it.xf.safe.benz==='ja','safe');ok(it.pair==='Cream, Vanilla'&&it.like==='FA Strawberry','bestaande velden pair/like');ok(it.ai===true,'ai-vlag');
let h=await E(()=>xfHTML(inventory[0]));ok(/Familie/.test(h)&&/Smaakscore/.test(h)&&/benzaldehyde/.test(h)&&/Dieet/.test(h)&&/per 10 ml/.test(h),'weergave '+h.slice(0,80));
// niets overschrijven
await E(()=>{inventory[0].xf.fam='eigen';xfApply(inventory[0],{fam:'fruit',maker:'X'})});ok((await E(()=>inventory[0].xf.fam))==='eigen','bestaand niet overschreven');
// 2 shop-parse
let r=await E(()=>{const it={id:9,name:'x'};const o=xfShop('Product\nEAN: 8712345678901\nSKU: CAP-123\nIn stock\nVegan friendly\nMade in USA\nShelf life: 24 months',"https://www.nomnomz.co.uk/products/x",it);return{o,x:it.xf}});
ok(r.x.ean==='8712345678901'&&r.x.sku==='CAP-123'&&r.x.stock.v==='in'&&r.x.diet.vegan==='ja'&&r.x.country==='USA'&&/24/.test(r.x.shelf),'shop-parse '+JSON.stringify(r.x));
r=await E(()=>{const it={};xfShop('Sold out\nSKU: A1B2','https://shop.nl/p',it);return it.xf.stock.v});ok(r==='out','uitverkocht');
// 3 ATF-parse
r=await E(()=>{const L=['Strawberry','Tags: fruit, sweet, berry','Pairs well with: Cream, Vanilla','Similar flavors','FA Strawberry','Inawera Strawberry','Recipes','Berry Cake','Pink Lemonade'];return xfAtf(L,{})});
ok(r.tags&&r.tags.includes('fruit'),'atf tags');ok(r.pair&&r.pair.includes('Cream'),'atf pair');ok(r.sim&&r.sim.includes('FA Strawberry'),'atf sim');ok(r.recs&&r.recs.includes('Berry Cake'),'atf recs');
ok(await E(()=>cmHas({tags:['a']})),'cmHas tags');
// 4 recepten
await E(()=>{saved.length=0;saved.push({id:5,name:'Test',targetMl:60,targetNic:3,targetVg:70,flavors:[{name:'A',pct:3}]});window.gText=async()=>({'Test':{tags:'fruit, zoet',stpD:7,dvs:'DTL',vars:'minder zoet',notes:'laat steepen'}});xfRTried.clear()});
await E(()=>xfRecRun());let sv=await E(()=>saved[0]);ok(sv.xtags==='fruit, zoet'&&sv.stpD===7&&sv.dvs==='DTL'&&sv.vars&&sv.notes,'recept-meta');
ok(await E(()=>/steep 7 d/.test(metaHTML(saved[0],0))),'metaHTML toont extra');
ok(await E(()=>{const m=metaPick({xtags:'a',stpD:3,author:'x'});return m.xtags==='a'&&m.stpD===3&&m.author==='x'}),'metaPick');
// gLearn meta → gLoad
await E(()=>{GR.list=[{name:'L',flavors:[{name:'A',pct:2,ok:1}],meta:{author:'Piet',xtags:'dessert',stpD:5}}];gLoad(0)});
ok(await E(()=>recMeta&&recMeta.author==='Piet'&&recMeta.xtags==='dessert'&&recMeta.stpD===5),'gLoad draagt meta');
// 5 onderdelen
await E(()=>{gear.length=0;podinv.length=0;gear.push({id:7,k:'coil',name:'GTX 0.3',qty:1});window.gText=async()=>({'GTX 0.3':{ohm:0.3,typ:'mesh',wLo:18,wHi:25,use:'DTL',life:14,pr:3}});xfPTried.clear()});
await E(()=>xfPartRun());let g=await E(()=>gear[0]);ok(g.xf&&g.xf.typ==='mesh'&&g.xf.wHi===25&&g.ohm===0.3,'onderdeel-xf '+JSON.stringify(g));
// 6 basis
await E(()=>{xfBaseSet(0,'batch','B1');xfBaseSet(0,'exp','2020-01-01')});ok(await E(()=>bases[0].batch==='B1'&&/over datum/.test(xfBaseHTML())),'basis batch/THT');
// 7 kaart in AI-tab
await E(()=>{switchTab('auto');grpSet('auto','ai')});await p.waitForTimeout(900);
ok(await E(()=>!!$('xfCard')&&$('xfCard').closest('#tab-auto')&&$('xfCard').offsetParent!==null),'kaart zichtbaar in AI-tab');
ok(await E(()=>/Aroma's: volgende/.test($('xfBox').textContent)),'knoppen aanwezig');
ok(errs.length===0,'geen JS-fouten '+errs.join('|'));console.log(bad?bad+' FOUT(EN)':'ALLES OK');await b.close();process.exit(bad?1:0)})();
