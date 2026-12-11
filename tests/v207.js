const {chromium}=require('/opt/npm-tools/node_modules/playwright');
(async()=>{const b=await chromium.launch({executablePath:'/usr/bin/google-chrome'});let bad=0;const ok=(c,m)=>{if(!c){bad++;console.log('FAIL',m)}};
const errs=[];const p=await (await b.newContext({viewport:{width:393,height:873}})).newPage();p.on('pageerror',e=>errs.push(e.message));
await p.goto('file://'+process.argv[2]);await p.waitForTimeout(2500);const E=(f,a)=>p.evaluate(f,a);
const S=await E(()=>psShops().map(x=>x.id+':'+x.cur+':'+x.shopify+':'+x.url));console.log(S.join('\n'));
for(const id of ['nn','es','lv','cf','fb','cp','fl'])ok(S.some(x=>x.startsWith(id+':')),'winkel '+id);
ok(await E(()=>psShops().filter(x=>['cf','fb','cp','fl'].includes(x.id)).every(x=>x.shopify&&/\{q\}/.test(x.url)&&x.on)),'nieuwe winkels shopify met {q}');
ok(await E(()=>load('vape_shops_sh2',0)===1),'migratie gemarkeerd');
// eenmalig: verwijderen blijft verwijderd na herladen
await E(()=>{const i=psShops().findIndex(x=>x.id==='fl');psShopDel(i,0)});await p.reload();await p.waitForTimeout(2000);
ok(await E(()=>!psShops().some(x=>x.id==='fl')&&psShops().length===6),'verwijderde winkel komt niet terug');
ok(errs.length===0,'geen JS-fouten: '+errs.join(' | '));
console.log(bad?bad+' FOUT(EN)':'ALLES OK');await b.close();process.exit(bad?1:0)})();
