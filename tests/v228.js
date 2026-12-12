const {chromium}=require('/opt/npm-tools/node_modules/playwright');
(async()=>{const b=await chromium.launch({executablePath:'/usr/bin/google-chrome'});let bad=0;const ok=(c,m)=>{if(!c){bad++;console.log('FAIL',m)}};
const p=await (await b.newContext({viewport:{width:393,height:873}})).newPage();const errs=[];p.on('pageerror',e=>errs.push(e.message));
await p.goto('file://'+process.argv[2]);await p.waitForTimeout(1500);
// lege schermen
await p.evaluate(()=>{inventory.length=0;liquids.length=0;saved.length=0;switchTab('inv');renderInventory();renderLiquids();renderSaved()});
ok(await p.evaluate(()=>/Nog geen aroma/.test($('inv').innerText)),'leeg aroma');ok(await p.evaluate(()=>/Nog geen liquids/.test($('liqs').innerText)),'leeg liquid');ok(await p.evaluate(()=>/Nog geen recepten/.test($('saved').innerText)),'leeg recept');
// odd waarden
await p.evaluate(()=>{inventory.length=0;inventory.push({id:5,name:'Slecht - Een',ml:5,size:10,price:-3,max:45,steep:120},{id:6,name:'Goed - Twee',ml:5,size:10,price:2,max:10,steep:3});liquids.length=0;liquids.push({id:9,name:'Te vol',ml:80,bottle:60,nic:3,vg:70,nt:'freebase',flavors:[],date:'2026-12-01'})});
const C=await p.evaluate(()=>zcChecks().map(c=>c.k+':'+c.rows.length));ok(C.includes('invodd:1')&&C.includes('liqbig:1'),'checks '+C);
await p.evaluate(()=>{const box=document.createElement('div');box.innerHTML='<input data-f="price" value="2"><input data-f="max" value="20"><input data-f="steep" value="7">';zcAct0('invodd','odd',5,box)});
ok(await p.evaluate(()=>inventory[0].price===2&&inventory[0].max===20&&inventory[0].steep===7),'fix invodd');
await p.evaluate(()=>{const box=document.createElement('div');box.innerHTML='<input data-f="ml" value="50"><input data-f="bottle" value="60">';zcAct0('liqbig','big',9,box)});
ok(await p.evaluate(()=>liquids[0].ml===50),'fix liqbig');
// invoer
await p.evaluate(()=>{switchTab('mix')});await p.waitForTimeout(300);
const im=await p.evaluate(()=>{const c=document.createElement('div');c.className='card';c.innerHTML='<input type=number id=ta step=0.1><input type=number id=tb>';document.body.appendChild(c);ta.focus();const r=ta.getAttribute('inputmode')+'/'+ta.getAttribute('enterkeyhint');return r});ok(/decimal/.test(im)&&/next/.test(im),'inputmode '+im);
await p.evaluate(()=>{ta.focus()});await p.keyboard.press('Enter');ok(await p.evaluate(()=>document.activeElement.id)==='tb','enter -> volgend veld');
ok(errs.length===0,'errs '+errs);console.log(bad?'FOUT':'ALLES OK');await b.close()})();
