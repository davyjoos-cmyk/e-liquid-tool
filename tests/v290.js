const {chromium}=require('/opt/npm-tools/node_modules/playwright');
(async()=>{const b=await chromium.launch({executablePath:'/usr/bin/google-chrome',args:['--no-sandbox']});
let n=0;const ok=(c,m,x)=>{if(!c){console.log('FAIL',m,x===undefined?'':JSON.stringify(x));n++}};
// 1 nieuwe installatie: uitleg verschijnt, sluiten onthoudt het
let p=await b.newPage({viewport:{width:393,height:800}});const errs=[];p.on('pageerror',e=>errs.push(e.message));
await p.goto('file://'+process.argv[2]);await p.waitForTimeout(2600);
let r=await p.evaluate(()=>({box:!!$('tourBox'),t:$('tourCard')&&$('tourCard').textContent.slice(0,40)}));ok(r.box,'tour bij nieuw',r);
await p.evaluate(()=>{tourShow(6)});r=await p.evaluate(()=>({last:/Klaar/.test($('tourCard').textContent)}));ok(r.last,'laatste slide');
await p.evaluate(()=>tourClose());r=await p.evaluate(()=>({box:!!$('tourBox'),v:localStorage.getItem('vape_tour')}));ok(!r.box&&r.v==='1','sluiten',r);
await p.reload();await p.waitForTimeout(2600);r=await p.evaluate(()=>!!$('tourBox'));ok(!r,'niet opnieuw');
// 2 knop in instellingen
r=await p.evaluate(()=>{const c=$('tourCard0');return !!c&&c.parentNode.id==='sec-backup'&&c.parentNode.firstChild===c});ok(r,'kaart in instellingen eerst');
await p.evaluate(()=>tourShow(0));r=await p.evaluate(()=>!!$('tourBox'));ok(r,'handmatig openen');await p.evaluate(()=>tourClose());
// 3 bestaande gebruiker (met logboek) krijgt hem niet
await p.evaluate(()=>{localStorage.removeItem('vape_tour');store('vape_log',[{t:Date.now(),ml:10,cost:1,r:{name:'Test',flavors:[],blend:[]},g:false}])});await p.reload();await p.waitForTimeout(2600);
r=await p.evaluate(()=>!!$('tourBox'));ok(!r,'geen tour bij bestaande gebruiker');
// 4 back-upbalk staat direct na de koptekst
r=await p.evaluate(()=>{const h=document.querySelector('header');return h.nextSibling&&h.nextSibling.id==='bkBar'&&getComputedStyle($('bkBar')).position==='static'});ok(r,'bkBar na header');
ok(!errs.length,'fouten '+errs.join(';'));
console.log(n?'FOUT':'ALLES OK');await b.close();process.exit(n?1:0)})();
