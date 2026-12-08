const {chromium}=require('/opt/npm-tools/node_modules/playwright');
(async()=>{const b=await chromium.launch({executablePath:'/usr/bin/google-chrome'});let bad=0;const ok=(c,m)=>{if(!c){bad++;console.log('FAIL',m)}};
const errs=[];const p=await (await b.newContext({viewport:{width:393,height:873}})).newPage();p.on('pageerror',e=>errs.push(e.message));
await p.addInitScript(()=>{if(localStorage.getItem('seed'))return;localStorage.setItem('seed','1');const d=new Date().toISOString().slice(0,10),t=new Date(2026,6,15).getTime();
 localStorage.setItem('vape_inv_master',JSON.stringify([
 {id:1,name:'TPA - Cola',ml:10,size:10,price:4,cat:'frisdrank',fl:[{id:1,ml:10,size:10,price:4}]},
 {id:2,name:'TPA - Vanilla',ml:5,size:10,price:6,cat:'romig'},
 {id:3,name:'Capella - Mango',ml:20,size:10,price:5,brand:'Capella'},
 {id:4,name:'Nic Shot 20mg',ml:10}]));
 localStorage.setItem('vape_log',JSON.stringify([{t:t,ml:50,cost:3,r:{flavors:[{name:'TPA - Cola',pct:5},{name:'TPA - Vanilla',pct:2}]}},{t:t+1,ml:100,cost:3,r:{flavors:[{name:'TPA - Cola',pct:5}]}}]))});
await p.goto('file://'+process.argv[2]);await p.waitForTimeout(1500);const E=fn=>p.evaluate(fn);
await E(()=>switchTab('insights'));await p.waitForTimeout(400);
ok(await E(()=>!!$('ciCard')),'kaart aanwezig');
const u=await E(()=>{const{U,S}=ciUse();return{c:U[dmKey('TPA - Cola')].ml,v:U[dmKey('TPA - Vanilla')].ml,z:Object.keys(S.zomer).length,w:Object.keys(S.winter).length}});
ok(Math.abs(u.c-7.5)<1e-9&&Math.abs(u.v-1)<1e-9&&u.z===2&&u.w===0,'verbruik/seizoen '+JSON.stringify(u));
const B=await E(()=>ciBrands(ciUse().U).map(x=>[x.br,x.n,Math.round(x.val*100)/100,x.spent,Math.round(x.used*10)/10]));
ok(JSON.stringify(B.find(x=>x[0]==='TPA'))==='["TPA",2,7,4,8.5]','merk TPA '+JSON.stringify(B));
ok(!B.some(x=>/Nic/.test(x[0])),'nicotine overgeslagen');
const t=await E(()=>$('ciOut').textContent);
ok(/Per merk/.test(t)&&/Meest gebruikt/.test(t)&&/Nooit gemixt \(1\)/.test(t)&&/Capella - Mango/.test(t)&&/€0,60\/ml/.test(t)&&/Frisdrank1aroma/.test(t.replace(/\s/g,'')),'tekst '+t.slice(0,400));
ok(/Zomer/.test(t)&&/Cola/.test(t),'seizoen');
ok(errs.length===0,'fouten '+errs.join('|'));
console.log('v169:',bad?'FAILS '+bad:'NO ERRORS');await b.close()})();
