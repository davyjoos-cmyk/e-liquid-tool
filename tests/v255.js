const {chromium}=require('/opt/npm-tools/node_modules/playwright');
(async()=>{const b=await chromium.launch({executablePath:'/usr/bin/google-chrome'});let bad=0;
const p=await (await b.newContext({viewport:{width:393,height:873}})).newPage();const errs=[];p.on('pageerror',e=>errs.push(e.message));await p.goto('file://'+process.argv[2]);await p.waitForTimeout(1500);
const vis=async id=>p.evaluate(id=>{const e=document.getElementById(id);return !!(e&&e.getClientRects().length)},id);
const R=[];
// liquid
await p.evaluate(()=>{liquids.push({id:'t1',name:'Cuspidis',ml:120,vg:50,nic:10,flavors:[],wh:[],lv:[],use:[]});svLiq();saved.push({name:'Bombo - cuspidis',flavors:[],vg:50,ml:10});inventory.push({id:'ti1',name:'Bombo - Cuspidis',ml:40,flavors:[]});
 // klap kaarten in
 document.querySelectorAll('#tab-liq .card,#tab-saved .card,#tab-inv .card').forEach(c=>c.classList.add('cl'))});
for(const [k,id] of [['L','lq'],['S','q'],['A','invQ']]){
 await p.evaluate(()=>{switchTab('today')});await p.waitForTimeout(200);
 await p.evaluate(([k])=>{const i=k==='L'?liquids.length-1:k==='S'?saved.length-1:inventory.length-1;gsGo(k,i)},[k]);await p.waitForTimeout(1000);
 const v=await vis(id);R.push([k,v]);if(!v){bad=1;console.log('FAIL niet zichtbaar',k)}}
console.log(JSON.stringify(R),errs);if(errs.length)bad=1;console.log(bad?'FOUT':'ALLES OK');await b.close()})();
