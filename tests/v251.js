const {chromium}=require('/opt/npm-tools/node_modules/playwright');
(async()=>{const b=await chromium.launch({executablePath:'/usr/bin/google-chrome'});let bad=0;const ok=(c,m)=>{if(!c){bad++;console.log('FAIL',m)}};
for(const w of [360,393,430]){
const p=await (await b.newContext({viewport:{width:w,height:800}})).newPage();const errs=[];p.on('pageerror',e=>errs.push(e.message));await p.goto('file://'+process.argv[2]);await p.waitForTimeout(1800);
const r=await p.evaluate(()=>{const bs=[...document.querySelectorAll('header>button')].filter(e=>e.offsetParent!==null);const hs=bs.map(e=>{const r=e.getBoundingClientRect();return [Math.round(r.width),Math.round(r.height),Math.round(r.top)]});
const h=document.querySelector('header').getBoundingClientRect();const over=bs.some(e=>e.getBoundingClientRect().right>h.right+1);
const nb=[...document.querySelectorAll('#nav button')].filter(e=>e.offsetParent!==null).slice(0,4).map(e=>Math.round(e.getBoundingClientRect().width));
const t=document.querySelector('header .bt');return {hs,over,nb,btClip:t.scrollWidth>t.clientWidth+1,sw:document.documentElement.scrollWidth}});
console.log(w,JSON.stringify(r));
const same=new Set(r.hs.map(x=>x.join(','))).size;ok(r.hs.length>=4&&new Set(r.hs.map(x=>x[0]+'x'+x[1])).size===1,'knoppen even groot '+w);ok(new Set(r.hs.map(x=>x[2])).size===1,'knoppen op één lijn '+w);ok(!r.over,'geen overflow header '+w);ok(!r.btClip,'titel niet afgekapt '+w);ok(r.sw<=w,'geen horizontale scroll '+w);ok(new Set(r.nb).size===1,'navknoppen even breed '+w);ok(errs.length===0,'errs');await p.close()}
console.log(bad?'FOUT':'ALLES OK');await b.close()})();
