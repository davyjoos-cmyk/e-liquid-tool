const {chromium}=require('/opt/npm-tools/node_modules/playwright');
(async()=>{const b=await chromium.launch({executablePath:'/usr/bin/google-chrome'});let bad=0;const ok=(c,m)=>{if(!c){bad++;console.log('FAIL',m)}};
const errs=[];const p=await (await b.newContext({viewport:{width:393,height:873}})).newPage();p.on('pageerror',e=>errs.push(e.message));
await p.goto('file://'+process.argv[2]);await p.waitForTimeout(2500);const E=(f,a)=>p.evaluate(f,a);
await E(()=>{inventory.length=0;inventory.push({id:1,name:'TPA - Bavarian Cream',ml:10});store('vape_inv_master',inventory)});
// ook als de oude tabs eerst bezocht worden
for(const t of ['inv','insights','auto','inv','insights','auto'])await E(t=>switchTab(t),t);
const r=await E(()=>{const ids=['aaCard','cmCard','bpCard','gBulkCard','gCard','gmCard'];return ids.map(i=>[i,document.querySelectorAll('#'+i).length,($(i)&&$(i).closest('#tab-auto')?1:0)])});console.log(JSON.stringify(r));
r.forEach(([i,n,inA])=>{ok(n===1,i+' precies één keer');ok(inA===1,i+' staat in de nieuwe tab')});
ok(await E(()=>document.querySelector('.pane.on').id==='tab-auto'),'tab geopend');
ok(await E(()=>navOrder().includes('auto')&&NAVALL.some(t=>t[0]==='auto')),'tab in navigatie');
ok(await E(()=>{const c=$('cmCard');return c&&c.offsetParent!==null}),'communitykaart zichtbaar');
ok(await E(()=>{grpSet('auto','ai');const c=$('gCard');return c&&c.offsetParent!==null&&$('cmCard').offsetParent===null}),'groep Gemini toont Gemini, verbergt aanvullen');
// oude plekken zijn leeg van die kaarten
ok(await E(()=>!document.querySelector('#tab-inv #cmCard,#tab-inv #aaCard,#tab-inv #bpCard,#tab-inv #gBulkCard,#tab-insights #gCard,#tab-insights #gmCard')),'niet meer op de oude plekken');
// Meer-menu toont de tab
ok(await E(()=>{navMore();const r=/AI & aanvullen/.test($('nvBody').textContent);navClose();return r}),'naam zichtbaar in Meer-menu');
// functies werken nog vanuit de nieuwe tab
ok(await E(()=>{switchTab('auto');grpSet('auto','fill');aaDraw();cmDraw();return /Communitydata/.test($('cmCard').textContent)&&!!$('aaBox')}),'kaarten blijven werken');
ok(errs.length===0,'geen JS-fouten: '+errs.join(' | '));
console.log(bad?bad+' FOUT(EN)':'ALLES OK');await b.close();process.exit(bad?1:0)})();
