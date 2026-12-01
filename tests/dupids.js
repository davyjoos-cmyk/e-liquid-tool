const {chromium}=require('/opt/npm-tools/node_modules/playwright');
(async()=>{const b=await chromium.launch({executablePath:'/usr/bin/google-chrome',args:['--no-sandbox']});const pg=await b.newPage();const e=[];pg.on('pageerror',x=>e.push(x.message));await pg.goto('file://'+process.argv[2]);await pg.waitForTimeout(800);
const r=await pg.evaluate(()=>{const ids={};document.querySelectorAll('[id]').forEach(x=>ids[x.id]=(ids[x.id]||0)+1);const dupIds=Object.keys(ids).filter(k=>ids[k]>1);
const src=[...document.scripts].map(s=>s.textContent).join('\n'),cnt={};src.split('\n').forEach(l=>{let m=l.match(/^(?:async\s+)?function\s+([A-Za-z_$][\w$]*)\s*\(/)||l.match(/^(?:const|let|var)\s+([A-Za-z_$][\w$]*)\s*=/);if(m)cnt[m[1]]=(cnt[m[1]]||0)+1});
return{dupIds,dupFns:Object.keys(cnt).filter(k=>cnt[k]>1).map(k=>k+'×'+cnt[k])}});
console.log(r.dupIds.length||r.dupFns.length?JSON.stringify(r):'[]',e.length?e:'NO ERRORS');await b.close()})();
