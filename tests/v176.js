const {chromium}=require('/opt/npm-tools/node_modules/playwright');
(async()=>{const b=await chromium.launch({executablePath:'/usr/bin/google-chrome'});let bad=0;const ok=(c,m)=>{if(!c){bad++;console.log('FAIL',m)}};
const errs=[];const p=await (await b.newContext({viewport:{width:393,height:873}})).newPage();p.on('pageerror',e=>errs.push(e.message));
await p.addInitScript(()=>{if(localStorage.getItem('seed'))return;localStorage.setItem('seed','1');localStorage.setItem('vape_cg_auto','true');localStorage.setItem('vape_emptybt',JSON.stringify({l:[{s:30,n:3,min:2},{s:60,n:1,min:2}]}))});
await p.goto('file://'+process.argv[2]);await p.waitForTimeout(1500);const E=f=>p.evaluate(f);
await E(()=>{switchTab('inv');ebRender()});
ok(await E(()=>$('ebBox').querySelectorAll('input[list=ebTypes]').length===2),'type-veld per rij');
// oude data blijft werken
ok(await E(()=>ebName(ebLoad().l[0])==='30 ml'),'oude data zonder type');
await E(()=>{ebType(0,'Chubby Gorilla Unicorn');ebW(0,'14,25')});
ok(await E(()=>{const x=ebLoad().l[0];return x.t==='Chubby Gorilla Unicorn'&&x.w===14.25}),'type en gewicht opgeslagen');
ok(await E(()=>[...$('fEb').options].some(o=>/Unicorn.*14,25 g/.test(o.textContent))),'keuzelijst bij wegen toont fles met gewicht');
ok(await E(()=>[...$('fEb').options].some(o=>/^60 ml.*gewicht onbekend/.test(o.textContent))),'fles zonder gewicht staat erbij als onbekend');
// nieuwe fles met type, zelfde grootte
await E(()=>{$('ebS').value='30';$('ebT').value='Glas druppelflesje';$('ebW').value='18.5';ebNew()});
ok(await E(()=>ebLoad().l.filter(x=>x.s===30).length===2),'zelfde grootte, ander type toegestaan');
await E(()=>{$('ebS').value='30';$('ebT').value='Glas druppelflesje';ebNew()});
ok(await E(()=>ebLoad().l.filter(x=>x.s===30).length===2),'duplicaat type+grootte geweigerd');
// kiezen vult gewicht
await E(()=>{switchTab('calc');const o=[...$('fEb').options].find(o=>/Glas/.test(o.textContent));$('fEb').value=o.value;ebPick()});
ok(await E(()=>+$('fT').value===18.5&&+$('fMax').value===30),'gewicht en max ingevuld');
// verbruik: eerst een fles met voorraad
await E(()=>{const o=ebLoad();o.l.forEach(x=>{if(x.s===30)x.n=x.t==='Glas druppelflesje'?2:0});ebSave(o);ebUsed({bottle:30,ml:30})});
ok(await E(()=>{const o=ebLoad();return o.l.find(x=>x.t==='Glas druppelflesje').n===1&&o.l.find(x=>x.t==='Chubby Gorilla Unicorn').n===0}),'verbruik pakt fles met voorraad');
ok(errs.length===0,'fouten '+errs.join('|'));
console.log('v176:',bad?'FAILS '+bad:'NO ERRORS');await b.close()})();
