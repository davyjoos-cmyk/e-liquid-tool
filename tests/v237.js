const {chromium}=require('/opt/npm-tools/node_modules/playwright');
(async()=>{const b=await chromium.launch({executablePath:'/usr/bin/google-chrome'});let bad=0;const ok=(c,m)=>{if(!c){bad++;console.log('FAIL',m)}};
const p=await (await b.newContext({viewport:{width:393,height:873}})).newPage();const errs=[];p.on('pageerror',e=>errs.push(e.message));
await p.goto('file://'+process.argv[2]);await p.waitForTimeout(1500);
const r=await p.evaluate(()=>{const D=864e5,n=Date.now(),F=[];for(let i=0;i<40;i++)F.push({t:n-i*D*1.3,ml:1.5,lq:21});liquids.length=0;liquids.push({id:21,name:'L',ml:30,nic:3});devs.length=0;devs.push({id:1,name:'Pod',pods:[],fills:F});
 const out={};for(const f of ['piRender','wkRender','trRender','bnRender','ntSnap']){try{window[f]();out[f]='ok'}catch(e){out[f]='ERR '+e.message}}
 out.tr=(document.getElementById('trBody')||{innerText:'GEEN'}).innerText.slice(0,120);return out});
console.log(JSON.stringify(r));
ok(Object.values(r).every(v=>!String(v).startsWith('ERR')),'functies zonder fout');ok(/ml|Vullingen|Verbruik/i.test(r.tr)&&!/Voeg een toestel/.test(r.tr),'trends gevuld');
ok(errs.length===0,'errs '+errs);console.log(bad?'FOUT':'ALLES OK');await b.close()})();
