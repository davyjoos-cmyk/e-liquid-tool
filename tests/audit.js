const {chromium}=require('/opt/npm-tools/node_modules/playwright');const fs=require('fs');
(async()=>{const f=process.argv[2];const src=fs.readFileSync(f,'utf8');
const names=new Set();for(const m of src.matchAll(/on(?:click|change|input|keyup|focus|blur|submit)=\\?["']([^"']*)/g)){for(const c of m[1].matchAll(/(?<![\w.$])([A-Za-z_$][\w$]*)\s*\(/g))names.add(c[1])}
const b=await chromium.launch({executablePath:'/usr/bin/google-chrome',args:['--no-sandbox']});const pg=await b.newPage();const e=[];pg.on('pageerror',x=>e.push(x.message));
await pg.goto('file://'+f);await pg.waitForTimeout(800);
const miss=await pg.evaluate(n=>n.filter(x=>{try{const v=eval('typeof '+x);return v==='undefined'}catch{return true}}),[...names]);
const KW=new Set(['if','for','while','switch','return','function','catch','alert','confirm','prompt','event','this','Math','Date','JSON','parseFloat','parseInt','Number','String','Array','Object','encodeURIComponent','decodeURIComponent','setTimeout','event','stopPropagation','preventDefault','remove','click','focus','select','reset','toFixed','replace','trim','stop','closest','querySelector','scrollIntoView','add','toggle','forEach','map','filter','Boolean','isNaN','getElementById']);
console.log('handlers:',names.size,'missing:',JSON.stringify(miss.filter(x=>!KW.has(x))),'errors:',e.length);
const sz=await pg.evaluate(()=>{const o=[];for(let i=0;i<localStorage.length;i++){const k=localStorage.key(i);o.push([k,localStorage.getItem(k).length])}return o.sort((a,b)=>b[1]-a[1]).slice(0,5)});console.log(JSON.stringify(sz));await b.close()})();
