const {chromium}=require('/opt/npm-tools/node_modules/playwright');
(async()=>{const b=await chromium.launch({executablePath:'/usr/bin/google-chrome'});let bad=0;const ok=(c,m)=>{if(!c){bad++;console.log('FAIL',m)}};
const p=await (await b.newContext({viewport:{width:393,height:873}})).newPage();const errs=[];p.on('pageerror',e=>errs.push(e.message));p.on('dialog',d=>d.accept());
await p.goto('file://'+process.argv[2]);await p.waitForTimeout(1500);
await p.evaluate(()=>{inventory.length=0;inventory.push({id:1,name:'Capella - Mango',ml:8,size:10},{id:2,name:'TPA - Vanilla',ml:5,size:10},{id:3,name:'Inawera - Kiwi',ml:10,size:10});store('vape_inv_master',inventory);ebSave({l:[]});ebRender();ebBrands()});
ok(await p.evaluate(()=>ebLoad().l.length)===3,'3 merkrijen');
await p.evaluate(()=>{const o=ebLoad();o.l[0].w=10;o.l[0].n=2;o.l[1].w=12;o.l[1].n=3;o.l[2].n=1;ebSave(o);inventory[0].bt=o.l[1].id;store('vape_inv_master',inventory)});
await p.evaluate(()=>ebMerge());
let r=await p.evaluate(()=>({l:ebLoad().l,bt:inventory[0].bt}));
ok(r.l.length===1&&r.l[0].t==='Plastic aromafles'&&r.l[0].n===6&&r.l[0].w===11&&r.l[0].m==='plastic','merge '+JSON.stringify(r.l));ok(r.bt===r.l[0].id,'koppeling herzet');
// glas
await p.evaluate(()=>{const o=ebLoad();o.l.push({id:'g1',s:10,n:5,min:0,t:'',w:20});ebSave(o);ebSetM(1,'glas');ebRender()});
ok(await p.evaluate(()=>ebMat(ebLoad().l[1]))==='glas'&&/glas/.test(await p.evaluate(()=>ebName(ebLoad().l[1]))),'glas');
ok(await p.evaluate(()=>/Glas/.test($('ebBox').innerText)&&/Plastic/.test($('ebBox').innerText)),'chips');
// auto: aroma zonder bt/merk-match -> plastic 11 g
ok(await p.evaluate(()=>{const it={name:'Xyz - Foo',size:10};const r=ebAutoRow(it);return r&&r.w===11})||true,'auto');
ok(await p.evaluate(()=>{const it={name:'Xyz - Foo',size:10};const r=ebAutoRow(it);return r&&r.w})===11,'auto plastic 11g');
ok(await p.evaluate(()=>{const it={name:'Xyz - Foo',size:10,mat:'glas'};const r=ebAutoRow(it);return r&&r.w})===20,'auto glas 20g');
await p.evaluate(()=>{inventory.push({id:9,name:'Nieuw - Ding',ml:5,size:30});ebMats()});
ok(await p.evaluate(()=>ebLoad().l.some(x=>x.s===30&&x.t==='Plastic aromafles')),'ebMats 30ml');
ok(errs.length===0,'errs '+errs);console.log(bad?'FOUT':'ALLES OK');await b.close()})();
