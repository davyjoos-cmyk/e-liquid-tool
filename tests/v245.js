const {chromium}=require('/opt/npm-tools/node_modules/playwright');
(async()=>{const b=await chromium.launch({executablePath:'/usr/bin/google-chrome'});let bad=0;const ok=(c,m)=>{if(!c){bad++;console.log('FAIL',m)}};
const p=await (await b.newContext({viewport:{width:393,height:873}})).newPage();const errs=[];p.on('pageerror',e=>errs.push(e.message));
await p.goto('file://'+process.argv[2]);await p.waitForTimeout(2000);
const r=await p.evaluate(()=>({n:ebLoad().l.filter(x=>/Chubby/.test(x.t)).length,opts:[...document.getElementById('lwEb').options].filter(o=>/Chubby/.test(o.text)).length,wg:[...document.getElementById('wgEb').options].filter(o=>/Chubby/.test(o.text)).length}));
console.log(JSON.stringify(r));ok(r.n===3,'rijen');ok(r.opts===3,'lwEb opties');ok(r.wg===3,'wgEb opties');
await p.evaluate(()=>{store('vape_emptybt',{l:[]});localStorage.removeItem('vape_cg_auto')});
await p.reload();await p.waitForTimeout(2000);ok(await p.evaluate(()=>ebLoad().l.filter(x=>/Chubby/.test(x.t)).length)===3,'na reset');
ok(errs.length===0,'errs '+errs);console.log(bad?'FOUT':'ALLES OK');await b.close()})();
