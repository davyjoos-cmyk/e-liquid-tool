const {chromium}=require('/opt/npm-tools/node_modules/playwright');
(async()=>{const b=await chromium.launch({executablePath:'/usr/bin/google-chrome',args:['--no-sandbox']});
const p=await b.newPage({viewport:{width:393,height:800}});const errs=[];p.on('pageerror',e=>errs.push(e.message));
await p.goto('file://'+process.argv[2]);await p.waitForTimeout(1500);
const r=await p.evaluate(()=>({a:imParse("Mother's Unicorn Milk : https://e-liquid-recipes.com/recipe/121795/Mother%27s%2%20Unicorn%20Milk\n\n 4.00%  Bavarian Cream (TPA)\n5.00% Cheesecake (Graham Crust) (TPA)\n10.00% Strawberry Ripe (TPA)"),
b:imParse("https://e-liquid-recipes.com/recipe/1/Mother%27s%20Unicorn%20Milk\n4% Bavarian Cream (TPA)"),
c:imParse("Mijn Mix\n4% Bavarian Cream (TPA)"),d:imParse("Naam - https://x.com/a\n4% Sweet Cream (TPA)")}));
let f=0;const ok=(c,m)=>{if(!c){console.log('FAIL',m);f++}};
ok(r.a.name==="Mother's Unicorn Milk",'a '+r.a.name);ok(r.a.fl.length===3,'3 aroma');ok(/Unicorn Milk/.test(r.b.name),'b '+r.b.name);ok(r.c.name==='Mijn Mix','c');ok(r.d.name==='Naam','d '+r.d.name);ok(!errs.length,''+errs);
console.log(f?'FOUT':'ALLES OK');await b.close();process.exit(f?1:0)})();
