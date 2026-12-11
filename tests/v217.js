const {chromium}=require('/opt/npm-tools/node_modules/playwright');
(async()=>{const b=await chromium.launch({executablePath:'/usr/bin/google-chrome'});let bad=0;const ok=(c,m)=>{if(!c){bad++;console.log('FAIL',m)}};
const p=await (await b.newContext({viewport:{width:393,height:873}})).newPage();const errs=[];p.on('pageerror',e=>errs.push(e.message));
await p.addInitScript(()=>{if(localStorage.getItem('s'))return;localStorage.setItem('s','1');localStorage.setItem('vape_saved_recipes',JSON.stringify([{id:1,name:'A',targetMl:60,targetNic:3,targetVg:70,flavors:[{name:'TPA - X',pct:3}],tags:'fruit, zoet',stpD:7},{id:2,name:'B',targetMl:60,targetNic:3,targetVg:70,flavors:[{name:'TPA - Y',pct:3}],tags:['dessert']}]))});
await p.goto('file://'+process.argv[2]);await p.waitForTimeout(2500);
const r=await p.evaluate(()=>({a:saved[0].tags,ax:saved[0].xtags,b:saved[1].tags,nav:document.querySelectorAll('#nav button').length,ls:JSON.parse(localStorage.getItem('vape_saved_recipes'))[0]}));
ok(r.a===undefined&&r.ax==='fruit, zoet','tekst-tags verplaatst naar xtags');ok(Array.isArray(r.b)&&r.b[0]==='dessert','lijst-tags blijven');ok(r.nav>=13,'volledige balk');ok(r.ls.tags===undefined&&r.ls.xtags==='fruit, zoet','opgeslagen');
ok(await p.evaluate(()=>{try{autoTags({tags:'tekst',flavors:[]});return true}catch{return false}}),'autoTags crasht niet op tekst');
ok(errs.length===0,'geen JS-fouten '+errs.join('|'));console.log(bad?bad+' FOUT(EN)':'ALLES OK');await b.close();process.exit(bad?1:0)})();
