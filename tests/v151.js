const {chromium}=require('/opt/npm-tools/node_modules/playwright');
(async()=>{const b=await chromium.launch({executablePath:'/usr/bin/google-chrome'});let bad=0;const ok=(c,m)=>{if(!c){bad++;console.log('FAIL',m)}};
const errs=[];const ctx=await b.newContext({viewport:{width:393,height:873}});const p=await ctx.newPage();p.on('pageerror',e=>errs.push(e.message));
await p.addInitScript(()=>{if(localStorage.getItem('seed'))return;localStorage.setItem('seed','1');
 localStorage.setItem('vape_bases',JSON.stringify([{id:1,kind:'vg',name:'VG',ml:500},{id:2,kind:'pg',name:'PG',ml:500},{id:21,kind:'nic',name:'Nic 18mg 50VG/50PG',ml:30,vg:50,mg:18,nt:'freebase'},{id:22,kind:'nic',name:'Nic salt 20mg 50VG/50PG',ml:30,vg:50,mg:20,nt:'salts'},{id:23,kind:'nic',name:'Nic 12mg 70VG/30PG',ml:20,vg:70,mg:12,nt:'freebase'},{id:24,kind:'nic',name:'Nic salt 10mg 50VG/50PG',ml:20,vg:50,mg:10,nt:'salts'}]));localStorage.setItem('vape_nicmerged','1')});
await p.goto('file://'+process.argv[2]);await p.waitForTimeout(1200);const E=fn=>p.evaluate(fn);
await E(()=>{$('targetMl').value=120;$('targetNic').value=9.5;$('targetVg').value=50;setNicType('freebase');$('nb2On').checked=true;nb2Toggle();$('nb2m1').value=18;$('nb2v1').value=50;$('nb2t').value='salts';$('nb2m2').value=20;$('nb2v2').value=50;$('nb2s').value=30;nb2In()});
ok(await E(()=>!!$('nb2X')&&/Nicotineshot toevoegen/i.test($('nb2X').innerText)),'knop toevoegen');
await E(()=>nb2AddShot());
await E(()=>{$('nbxt0').value='freebase';$('nbxm0').value=12;$('nbxv0').value=70;$('nbxs0').value=20;nb2xIn()});
let r=await E(()=>{const c=calc();return{n:c.nm.length,sel:[$('nicSel').value,$('nicSel2').value,$('nicSelX0').value],mg:c.nm.reduce((a,p)=>a+p.ml*p.mg,0),tot:num('targetNic')*num('targetMl'),ml:c.nm.map(p=>+p.ml.toFixed(2)),sum:c.nm.reduce((a,p)=>a+p.ml,0),nic:c.nicMl,x:[...$('nicSelX0').options].map(o=>o.text)}});
ok(r.n===3&&r.sel.join()==='21,22,23','3 shots + auto-match '+JSON.stringify(r));
ok(Math.abs(r.mg-r.tot)<.05,'nicotine-som klopt '+r.mg+' vs '+r.tot);
ok(Math.abs(r.sum-r.nic)<.01,'ml-som = nicMl');
ok(r.x.length===3&&r.x.every(t=>!/salt/i.test(t)),'lijst shot3 freebase '+r.x);
await p.waitForTimeout(400);
ok(await E(()=>/Aandeel nicotine per shot: 50% · 30% · 20%/.test($('nb2Out').innerText)),'aandelen '+await E(()=>$('nb2Out').innerText));
// stock aftrekken
await E(()=>bases.forEach(x=>{if(x.kind==='nic')x.ml=100}));
const before=await E(()=>bases.filter(x=>x.kind==='nic').map(x=>x.ml));
await E(()=>{const miss=[];const c=calc();nbxDeduct(c,miss)});
const after=await E(()=>bases.filter(x=>x.kind==='nic').map(x=>+x.ml.toFixed(2)));
const exp=await E(()=>{const c=calc();return c.nm.map(p=>+p.ml.toFixed(2))});
ok(Math.abs((before[0]-after[0])-exp[0])<.02&&Math.abs((before[1]-after[1])-exp[1])<.02&&Math.abs((before[2]-after[2])-exp[2])<.02,'aftrekken 3 bases '+JSON.stringify({before,after,exp}));
// flesjes-invoer shot 3
await E(()=>{$('nb2n1').value=2;$('nb2n2').value=1;$('nb2n3').value=1;nb2Bot()});
r=await E(()=>({n:NB2.x[0].share,s2:NB2.share,nic:+num('targetNic').toFixed(3)}));
ok(Math.abs(r.n-12/(36+20+12)*100)<.01&&Math.abs(r.nic-(10*68/120))<.01,'flesjes 3 shots '+JSON.stringify(r));
// recept bewaart extra shots
const rc=await E(()=>curRecipe().nb2);ok(rc.x&&rc.x.length===1&&rc.x[0].mg===12,'recept bewaart x '+JSON.stringify(rc));
// shot 3 verwijderen
await E(()=>nb2DelShot(0));ok(await E(()=>calc().nm.length)===2&&await E(()=>!$('nicSelX0')),'verwijderd');
// afronden met extra shot geeft melding, geen fout
await E(()=>nb2AddShot());await E(()=>roundShots());
ok(errs.length===0,'fouten '+errs.join('|'));
console.log('v151:',bad?'FAILS '+bad:'NO ERRORS');await b.close()})();
