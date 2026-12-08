const {chromium}=require('/opt/npm-tools/node_modules/playwright');
(async()=>{const b=await chromium.launch({executablePath:'/usr/bin/google-chrome'});let bad=0;const ok=(c,m)=>{if(!c){bad++;console.log('FAIL',m)}};
const errs=[];const p=await (await b.newContext({viewport:{width:393,height:873}})).newPage();p.on('pageerror',e=>errs.push(e.message));
await p.addInitScript(()=>{if(localStorage.getItem('seed'))return;localStorage.setItem('seed','1');const T=Date.now(),D=864e5;
 localStorage.setItem('vape_inv_master',JSON.stringify([{id:1,name:'TPA - Cola',ml:10,size:10,price:3,fl:[{id:1,ml:10,size:10,price:4,buy:T-90*D}],ph:[{t:T-30*D,p:3.5,s:'Nom Nomz'},{t:T-90*D,p:4},{t:T-2*D,p:3}]},{id:2,name:'TPA - Vanilla',ml:5,size:10,price:6}]));
 localStorage.setItem('vape_saved_recipes',JSON.stringify([
 {id:1,name:'Fav',targetMl:60,targetNic:3,targetVg:70,nicType:'freebase',flavors:[{name:'TPA - Cola',pct:5},{name:'TPA - Vanilla',pct:2}]},
 {id:2,name:'Nieuw',targetMl:60,targetNic:6,targetVg:60,nicType:'freebase',flavors:[{name:'TPA - Cola',pct:6},{name:'Capella - Mango',pct:3}]}]));
 localStorage.setItem('vape_steep_master',JSON.stringify([{id:1,name:'Fav',date:'2026-12-01',start:T-5*D,days:7,rating:5,notes:''}]));
 localStorage.setItem('vape_log',JSON.stringify([{t:T-3*D,ml:60,cost:6,r:{name:'Fav',targetVg:70,targetNic:3,flavors:[{name:'TPA - Cola',pct:5},{name:'TPA - Vanilla',pct:2}]}},{t:T-20*D,ml:100,cost:5,r:{name:'X',flavors:[]}},{t:T-45*D,ml:40,cost:2,r:{name:'Y',flavors:[]}}]));
 localStorage.setItem('vape_devs',JSON.stringify([{id:11,name:'Dev',status:'act',bt:'18650',bn:1,pods:[]}]))});
await p.goto('file://'+process.argv[2]);await p.waitForTimeout(1500);const E=fn=>p.evaluate(fn);
// prijsverloop in bestaand scherm
const h=await E(()=>phList(inventory[0]).map(x=>[Math.round(x.price*100)/100,x.s||'']));
ok(h.length===3&&h[0][0]===4&&h[1][0]===3.5&&h[1][1]==='Nom Nomz'&&h[2][0]===3,'phList samengevoegd '+JSON.stringify(h));
ok(await E(()=>phList(inventory[1]).length===1),'item zonder historiek: 1 regel');
await E(()=>{PHI=String(inventory[0].id);prRender?.()});
// maandvergelijking
await E(()=>{switchTab('today');wkRender()});await p.waitForTimeout(200);
const t=await E(()=>$('wkBody')?$('wkBody').textContent:'');ok(/Laatste 30 dagen/.test(t)&&/Kosten per dag/.test(t)&&/Liquid \(ml\)/.test(t),'maandblok '+t.slice(0,60));
const w=await E(()=>{const n=Date.now();const a=wkWin(n-30*864e5,n+1);return a.cost});ok(w!==undefined,'wkWin cost beschikbaar');
// favoriet
await E(()=>switchTab('insights'));await p.waitForTimeout(300);
ok(await E(()=>!!$('fvCard')&&!!$('fvSel')),'favorietkaart');
await E(()=>{$('fvSel').value='1';fvRender()});const f=await E(()=>$('fvOut').textContent);
ok(/Nieuw/.test(f)&&/tegenover/.test(f)&&/TPA - Cola/.test(f)&&/6,0% \/ 5,0%/.test(f)&&/＋ Capella - Mango/.test(f)&&/－ TPA - Vanilla/.test(f)&&/VG: 60% → 70%/.test(f)&&/Nicotine: 6 mg → 3 mg/.test(f),'verschillen '+f);
await E(()=>{$('fvSel').value='0';fvRender()});ok(await E(()=>/Dezelfde aroma/.test($('fvOut').textContent)),'identiek');
ok(errs.length===0,'fouten '+errs.join('|'));
console.log('v173:',bad?'FAILS '+bad:'NO ERRORS');await b.close()})();
