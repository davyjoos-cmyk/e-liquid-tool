const {chromium}=require('/opt/npm-tools/node_modules/playwright');
(async()=>{const b=await chromium.launch({executablePath:'/usr/bin/google-chrome'});let bad=0;const ok=(c,m)=>{if(!c){bad++;console.log('FAIL',m)}};
const errs=[];const ctx=await b.newContext({viewport:{width:393,height:873}});const p=await ctx.newPage();p.on('pageerror',e=>errs.push(e.message));
await p.addInitScript(()=>{if(localStorage.getItem('seed'))return;localStorage.setItem('seed','1');
 localStorage.setItem('vape_bases',JSON.stringify([{id:1,kind:'vg',name:'VG',ml:500},{id:21,kind:'nic',name:'Nic 18mg 50VG/50PG',ml:90,vg:50,mg:18,nt:'freebase'},{id:22,kind:'nic',name:'Nic salt 20mg 50VG/50PG',ml:90,vg:50,mg:20,nt:'salts'},{id:23,kind:'nic',name:'Nic 12mg 70VG/30PG',ml:90,vg:70,mg:12,nt:'freebase'}]));localStorage.setItem('vape_nicmerged','1')});
await p.goto('file://'+process.argv[2]);await p.waitForTimeout(1200);const E=fn=>p.evaluate(fn);
const vis=id=>p.evaluate(id=>{const e=document.getElementById(id);return !!e&&e.style.display!=='none'},id);
// 1: handmatig -> knoppen zichtbaar
await E(()=>{$('nicSel').value='';$('nicBaseMg').value=15;$('nicBaseVg').value=40;$('nicBaseMg').dispatchEvent(new Event('input',{bubbles:true}));calculate()});await p.waitForTimeout(300);
ok(await E(()=>$('btn-fb').parentNode.style.display!=='none'),'knoppen zichtbaar bij handmatig');
// 2: voorraadbase -> label, knoppen weg
await E(()=>{$('nicSel').value='22';pickNic()});await p.waitForTimeout(300);
let r=await E(()=>({tg:$('btn-fb').parentNode.style.display,lb:$('nicTypeLbl').innerText,t:nicType}));
ok(r.tg==='none'&&/nic salt/.test(r.lb)&&r.t==='salts','label uit voorraad '+JSON.stringify(r));
await E(()=>nbxManual());await p.waitForTimeout(200);
ok(await E(()=>$('btn-fb').parentNode.style.display!=='none'&&$('nicSel').value===''),'zelf kiezen toont knoppen');
// 3: mix -> knoppen weg, type per shot
await E(()=>{setNicType('freebase');$('targetMl').value=120;$('targetNic').value=9.5;$('nb2On').checked=true;nb2Toggle();$('nb2m1').value=18;$('nb2v1').value=50;$('nb2t').value='salts';$('nb2m2').value=20;$('nb2v2').value=50;$('nb2s').value=30;nb2In();nb2AddShot();$('nbxm0').value=12;$('nbxv0').value=70;$('nbxs0').value=20;nb2xIn()});await p.waitForTimeout(300);
ok(await E(()=>$('btn-fb').parentNode.style.display==='none'&&!!$('nb2t1')&&$('nb2t1').value==='freebase'),'mix: knoppen weg, type shot 1');
await E(()=>{$('nb2t1').value='salts';$('nb2t1').onchange()});ok(await E(()=>nicType==='salts'),'type shot 1 wijzigt nicType');
await E(()=>{$('nb2t1').value='freebase';$('nb2t1').onchange()});
// 4: label bij 3 shots
r=await E(()=>nicMix());ok(r.mix===1&&/% freebase, \d+% nic salt/.test(r.txt),'nicMix 3 shots '+JSON.stringify(r));
// 5: afronden met 3 shots geeft hele flesjes en klopt
await E(()=>roundShots());await p.waitForTimeout(300);
r=await E(()=>{const c=calc();return{whole:c.nm.every(p=>Math.abs(p.ml/10-Math.round(p.ml/10))<.01),n:c.nm.length,nic:+num('targetNic').toFixed(2)}});
ok(r.n===3&&r.whole,'afronden 3 shots hele flesjes '+JSON.stringify(r));
// 6: liquid maker neemt 3 shots over als 2 equivalente
await E(()=>lmFromRecipe());
r=await E(()=>({mx:$('lmMx').checked,m2:+$('lmBm2').value,v2:+$('lmBv2').value,sh:+$('lmSh').value}));
const c3=await E(()=>{const S=nb2Shots();const T=S.reduce((a,p)=>a+p.s,0);const R=S.slice(1);const sR=R.reduce((a,p)=>a+p.s,0);return sR/T*100});
ok(r.mx&&Math.abs(r.sh-c3)<.01&&r.m2>12&&r.m2<20,'lm samengevat '+JSON.stringify(r)+' '+c3);
ok(errs.length===0,'fouten '+errs.join('|'));
console.log('v153:',bad?'FAILS '+bad:'NO ERRORS');await b.close()})();
