const {chromium}=require('/opt/npm-tools/node_modules/playwright');
(async()=>{const b=await chromium.launch({executablePath:'/usr/bin/google-chrome',args:['--no-sandbox']});
const p=await b.newPage({viewport:{width:393,height:800}});const errs=[];p.on('pageerror',e=>errs.push(e.message));
await p.goto('file://'+process.argv[2]);await p.waitForTimeout(1500);
const r=await p.evaluate(async()=>{
NAT._ok=true;localStorage.removeItem('vape_shop_ok');
store('vape_shops',[{id:'a',name:'Goed',url:'https://goed.test/zoek?q={q}',cur:'€',code:'EUR',rate:1,shopify:false,on:false},{id:'b',name:'Leeg',url:'https://leeg.test/zoek?q={q}',cur:'€',code:'EUR',rate:1,shopify:false,on:true},{id:'c',name:'Kapot',url:'https://kapot.test/zoek?q={q}',cur:'€',code:'EUR',rate:1,shopify:false,on:true},{id:'d',name:'Cf',url:'https://cf.test/zoek?q={q}',cur:'€',code:'EUR',rate:1,shopify:false,on:true}]);
const calls=[];natGet=async function(u){calls.push(u);if(/goed/.test(u))return '<html><body><div><a href="/p/1" title="Vanilla Custard flavour">Vanilla Custard flavour</a> <span>€ 4,95</span></div></body></html>';if(/leeg/.test(u))return '<html><head><title>Zoeken</title></head><body>niets</body></html>';if(/cf\.test/.test(u))return '<html><head><title>Just a moment...</title></head></html>';throw new Error('HTTP 404')};
document.body.insertAdjacentHTML('beforeend','<div id="sec-g-auto-fill"></div>');wtInit();
await wtRun();
const R=WT.res,ok=load('vape_shop_ok',{});
const txt=$('wtOut').textContent;
wtOn('a',true);const on=psShops().find(x=>x.id==='a').on;
return {a:R.a,b:R.b,c:R.c,d:R.d,okA:ok.a,okB:ok.b,txt:txt.slice(0,600),on,q:calls[0],card:!!$('wtCard')}});
let n=0;const ok=(c,m)=>{if(!c){console.log('FAIL',m,JSON.stringify(r));n++}};
ok(r.a.st==='ok'&&r.a.n===1&&/Vanilla/.test(r.a.ex),'goed');ok(r.b.st==='none'&&!r.b.cf,'leeg');ok(r.c.st==='err'&&/404/.test(r.c.msg),'kapot');ok(r.d.st==='none'&&r.d.cf,'cloudflare');
ok(r.okA===1&&!r.okB,'bewezen teller');ok(/vanilla/.test(r.q),'zoekwoord');ok(/herkend/.test(r.txt)&&/bot-controle/.test(r.txt),'tekst');ok(r.on===true,'aanzetten');ok(r.card,'kaart');ok(!errs.length,'fouten '+errs.join(';'));
console.log(n?'FOUT':'ALLES OK');await b.close();process.exit(n?1:0)})();
