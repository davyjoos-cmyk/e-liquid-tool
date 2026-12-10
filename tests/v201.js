const {chromium}=require('/opt/npm-tools/node_modules/playwright');
(async()=>{const b=await chromium.launch({executablePath:'/usr/bin/google-chrome'});let bad=0;const ok=(c,m)=>{if(!c){bad++;console.log('FAIL',m)}};
const errs=[];const p=await (await b.newContext({viewport:{width:393,height:873}})).newPage();p.on('pageerror',e=>errs.push(e.message));
await p.goto('file://'+process.argv[2]);await p.waitForTimeout(2500);const E=(f,a)=>p.evaluate(f,a);
const PNG='iVBORw0KGgoAAAANSUhEUgAAAAEAAAABCAYAAAAfFcSJAAAADUlEQVR42mNkYPhfDwAChwGA60e6kgAAAABJRU5ErkJggg==';
const HTML=`<html><head><title>Capella Vanilla Custard 10ml</title><meta property="og:image" content="//cdn.example.com/v.jpg"></head><body><main><h1>Capella Vanilla Custard 10 ml</h1><del>€ 5,00</del><span>Brand: Capella</span><p>Recommended: 4% Max 8%. Steep 3 days. PG based</p></main>
<script type="application/ld+json">{"@type":"Product","name":"Capella Vanilla Custard 10ml","brand":{"name":"Capella"},"image":"https://cdn.example.com/v.jpg","offers":{"price":"3.95","priceCurrency":"EUR"}}</script></body></html>`;
// wsHtmlToText zijkanaal
const t=await E(h=>{const x=wsHtmlToText(h);return JSON.stringify({x:WSX,t:x.slice(0,80)})},HTML);console.log(t);
ok(await E(h=>{wsHtmlToText(h);return WSX.was===5&&/cdn\.example\.com/.test(WSX.img)},HTML),'oude prijs en afbeelding gelezen');
// pwCheck met nep-netwerk
await E(h=>{NAT._ok=true;window.natGet=async()=>h;window.natP=()=>({request:async()=>({status:200,headers:{'Content-Type':'image/png'},data:'PNGB64'}),schedule:async()=>{}});
 inventory.length=0;inventory.push({id:1,name:'Capella Vanilla Custard',ml:5,size:10});
 store('vape_pw',[{id:99,name:'Capella Vanilla Custard (Capella)',url:'https://x.example/p',cur:'€',hist:[{t:1,p:4.5}]}])},HTML);
await E(png=>{window.natP=()=>({request:async()=>({status:200,headers:{'Content-Type':'image/png'},data:png}),schedule:async()=>{}})},PNG);
await E(()=>pwCheck(true));
ok(await E(()=>{const w=pwList()[0];return w.sale&&w.sale.was===5&&w.sale.now===3.95}),'actie bewaard: '+await E(()=>JSON.stringify(pwList()[0])));
ok(await E(()=>{const w=pwList()[0];return w.hist.length===2&&w.hist[1].pm>0}),'prijs per ml in historiek');
ok(await E(()=>!!imgGet('99')&&/^data:image\/jpeg/.test(imgGet('99'))&&imgGet('99').length<40000),'miniatuur bewaard (jpeg, klein)');
ok(await E(()=>{pwRender&&0;switchTab('inv');grpSet('inv','manage');pwRender();const e=$('pwBody');return !!e&&/Actie/.test(e.textContent)&&/per ml/.test(e.textContent)&&!!e.querySelector('img')}),'lijst toont actie, prijs per ml en plaatje');
// aanvullen uit pagina
ok(await E(()=>{const w=pwList()[0];return w.x&&w.x.brand==='Capella'}),'gegevens uit pagina bewaard: '+await E(()=>JSON.stringify(pwList()[0].x)));
await E(()=>{aaRun()});
ok(await E(()=>AA.pr.some(p=>p.k==='page'&&p.o.name==='Capella Vanilla Custard'&&p.set.brand==='Capella')),'voorstel uit productpagina');
await E(()=>aaApply());
ok(await E(()=>inventory[0].brand==='Capella'),'toegepast na bevestiging');
// plaatje in aroma-paneel
ok(await E(()=>{const h=invMixHTML(inventory[0],0);return /<img src="data:image\/jpeg/.test(h)}),'plaatje in aroma-paneel (gekoppeld op naam)');
ok(await E(()=>!/<img/.test(invMixHTML({name:'Onbekend'},0))),'geen plaatje zonder koppeling');
// liquid weging: volgende
await E(()=>{liquids.length=0;liquids.push({id:1,t:1,name:'L1',ml:5,nic:0,vg:70,bottle:10,flavors:[],date:'x'},{id:2,t:1,name:'L2',ml:5,nic:0,vg:70,bottle:10,flavors:[],date:'x'});switchTab('correct');try{grpSet('calc','correct')}catch{}try{v69WlFill&&v69WlFill()}catch{}});
ok(await E(()=>!!$('lwNext')&&$('lwNext').checked),'lwNext aanwezig');
await E(()=>{const s=$('lwSel');s.innerHTML='<option value="0">L1</option><option value="1">L2</option>';s.value='0';$('lwTare').value='10';$('lwG').value='20';v69WlApply()});
ok(await E(()=>$('lwSel').value==='1'&&$('lwG').value===''),'doorgeschoven naar volgende liquid');
// back-up optie
ok(await E(()=>!('vape_img' in lsAll())),'plaatjes standaard niet in back-up');
await E(()=>pwImgBk(true));
ok(await E(()=>'vape_img' in lsAll()),'plaatjes in back-up na keuze');
ok(errs.length===0,'geen pagina-fouten: '+errs.join(' | '));
console.log(bad?'FAILED '+bad:'OK');await b.close();process.exit(bad?1:0)})();
