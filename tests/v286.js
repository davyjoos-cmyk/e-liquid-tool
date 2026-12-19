const {chromium}=require('/opt/npm-tools/node_modules/playwright');
(async()=>{const b=await chromium.launch({executablePath:'/usr/bin/google-chrome',args:['--no-sandbox']});
const p=await b.newPage();const errs=[];p.on('pageerror',e=>errs.push(e.message));
await p.goto('file://'+process.argv[2]);
await p.evaluate(()=>{localStorage.setItem('vape_shops',JSON.stringify([{id:'lv',name:'Le Vapoteur Discount',url:'https://www.levapoteur-discount.fr/mon-compte?query={q}',cur:'€',code:'EUR',rate:1,shopify:false,on:true}]));localStorage.removeItem('vape_lv_fix')});
await p.reload();await p.waitForTimeout(1200);
const u=await p.evaluate(()=>psShops().find(x=>x.id==='lv').url);
let n=0;if(u!=='https://www.levapoteur-discount.fr/recherche?controller=search&s={q}'){console.log('FAIL',u);n++}if(errs.length){console.log('FAIL fouten',errs);n++}
console.log(n?'FOUT':'ALLES OK');await b.close();process.exit(n?1:0)})();
