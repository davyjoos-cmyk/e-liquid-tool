const {chromium}=require('/opt/npm-tools/node_modules/playwright');
(async()=>{const b=await chromium.launch({executablePath:'/usr/bin/google-chrome'});let bad=0;const ok=(c,m)=>{if(!c){bad++;console.log('FAIL',m)}};
const errs=[];const p=await (await b.newContext({viewport:{width:393,height:873}})).newPage();p.on('pageerror',e=>errs.push(e.message));
await p.goto('file://'+process.argv[2]);await p.waitForTimeout(2500);
const r=await p.evaluate(()=>['Vaporesso - Résistances GTX-2 Mesh 0,8 Ohm','Vaporesso - Cartouches Luxe XR Max (MTL)','GeekVape - Résistances P Series 0.2 Ohm','Geekvape - Cartouches Wenax M1 Filter (x3) 0.80 Ohm','GeekVape - Kit Wenax M2 (Twilight Brown)','Capella - Sweet Strawberry','TPA - Bavarian Cream','FlavourArt - Kiwi','Inawera - Strawberry Ripe','Capella - Kit Kat'].map(n=>gSkip({name:n})));
console.log(JSON.stringify(r));ok(r.slice(0,5).every(x=>x),'onderdelen overgeslagen');ok(r.slice(5).every(x=>!x),'aroma\'s niet overgeslagen');
const g=await p.evaluate(()=>{inventory.length=0;inventory.push({id:1,name:'Vaporesso - Résistances GTX-2 Mesh 0,8 Ohm',ml:0},{id:2,name:'Capella - Sweet Strawberry',ml:5});return JSON.stringify(govData().A.cat||[]).includes('Résistances')});
ok(g===false,'onderdelen niet meer in "Familie ontbreekt"');ok(errs.length===0,'geen JS-fouten');console.log(bad?bad+' FOUT(EN)':'ALLES OK');await b.close();process.exit(bad?1:0)})();
