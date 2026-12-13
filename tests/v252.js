const {chromium}=require('/opt/npm-tools/node_modules/playwright');
(async()=>{const b=await chromium.launch({executablePath:'/usr/bin/google-chrome'});let bad=0;const ok=(c,m)=>{if(!c){bad++;console.log('FAIL',m)}};
const p=await (await b.newContext({viewport:{width:393,height:873},hasTouch:true})).newPage();const errs=[];p.on('pageerror',e=>errs.push(e.message));await p.goto('file://'+process.argv[2]);await p.waitForTimeout(1500);
const r=await p.evaluate(()=>{
 inventory.length=0;inventory.push({id:11,name:'A - Eén',ml:8,size:10,wh:[{t:1,g:30,ml:5}]},{id:12,name:'A - Twee',ml:8,size:10,tare:12,wh:[{t:1,g:30,ml:5}]});
 liquids.length=0;liquids.push({id:21,name:'Ryan',bottle:250,ml:250,vg:70,nic:0,kind:'mix',flavors:[],lv:[],wh:[{t:1,g:300,ml:200}],use:[],tp:[]},{id:22,name:'Ryan',bottle:230,ml:120,vg:70,nic:0,kind:'mix',flavors:[],lv:[],wh:[],use:[],tp:[]},{id:23,name:'Ryan',bottle:230,ml:100,vg:70,nic:0,kind:'mix',flavors:[],lv:[],wh:[],use:[],tp:[]});
 const C=zcChecks();const nt=C.find(c=>c.k==='notare'),ln=C.find(c=>c.k==='liqname');
 return {nt:nt&&nt.rows.map(x=>x.id),ln:ln&&ln.rows.map(x=>x.sug)}});
console.log(JSON.stringify(r));
ok(r.nt&&r.nt.includes('a:11')&&r.nt.includes('l:21')&&!r.nt.includes('a:12'),'notare rijen');
ok(r.ln&&r.ln.length===3&&r.ln.includes('Ryan 250 ml')&&r.ln.includes('Ryan 230 ml #1')&&r.ln.includes('Ryan 230 ml #2'),'suggesties '+JSON.stringify(r.ln));
const r2=await p.evaluate(()=>{const html=zcRow({k:'notare'},{id:'a:11',label:'x'});const box=document.createElement('div');box.innerHTML=html;box.querySelector('[data-f=tare]').value='12,5';zcAct0('notare','tare','a:11',box);
 const hasA=zcChecks().find(c=>c.k==='notare').rows.map(x=>x.id);
 const b2=document.createElement('div');b2.innerHTML=zcRow({k:'liqname'},{id:22,label:'x',sug:'Ryan 230 ml #1'});zcAct0('liqname','lqn',22,b2);
 return {tare:inventory[0].tare,src:inventory[0].tsrc,left:hasA,name:liquids[1].name}});
console.log(JSON.stringify(r2));ok(r2.tare===12.5&&r2.src==='eigen tarra','tarra opgeslagen');ok(!r2.left.includes('a:11'),'rij verdwijnt');ok(r2.name==='Ryan 230 ml #1','hernoemd');
// dubbeltikken
await p.evaluate(()=>{switchTab('liq');renderLiquids();window.__q=0;window.qeTog=function(){window.__q++}});await p.waitForTimeout(300);
await p.evaluate(()=>{const it=document.querySelector('#liqs>.it');const t=it.querySelector('b');t.dispatchEvent(new MouseEvent('dblclick',{bubbles:true}))});
ok(await p.evaluate(()=>window.__q)===1,'dblclick opent snel bewerken');
await p.evaluate(()=>{const it=document.querySelector('#liqs>.it');const t=it.querySelector('b');const mk=(ty)=>{const tc=new Touch({identifier:1,target:t,clientX:50,clientY:50});t.dispatchEvent(new TouchEvent(ty,{bubbles:true,changedTouches:[tc],touches:[]}))};mk('touchend');mk('touchend')});
ok(await p.evaluate(()=>window.__q)===2,'dubbeltik (touch) opent');
await p.evaluate(()=>{const it=document.querySelector('#liqs>.it');const inp=it.querySelector('input[type=number]');inp.dispatchEvent(new MouseEvent('dblclick',{bubbles:true}))});
ok(await p.evaluate(()=>window.__q)===2,'dubbelklik op invoerveld doet niets');
ok(await p.evaluate(()=>FAMCOL.fruit==='#fb7185'),'FAMCOL');
ok(errs.length===0,'errs '+errs);console.log(bad?'FOUT':'ALLES OK');await b.close()})();
