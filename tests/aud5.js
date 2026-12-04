const {chromium}=require('/opt/npm-tools/node_modules/playwright');const fs=require('fs');
(async()=>{const b=await chromium.launch({executablePath:'/usr/bin/google-chrome',args:['--no-sandbox']});
const pg=await (await b.newContext({viewport:{width:420,height:900}})).newPage();const e=[];pg.on('pageerror',x=>e.push(x.message));
await pg.goto('file://'+process.argv[2]);await pg.waitForTimeout(500);
const R=await pg.evaluate(()=>{let seed=777;const rnd=()=>{seed=(seed*1664525+1013904223)%4294967296;return seed/4294967296};
 const alpha='abcdefghijklmnopqrstuvwxyz ABCDEFGHIJKLMNOPQRSTUVWXYZ0123456789:.%,-/\n+ éèëïü€°µ';const out=[];
 const lens=[1,2,5,10,17,26,32,40,60,80,100,130,160,200,250,300,400,500,600,700,800,900,1100];
 for(const L of lens){for(let k=0;k<4;k++){let t='';while(t.length<L)t+=alpha[Math.floor(rnd()*alpha.length)];t=t.slice(0,L);
   const r=QR.make(t);if(!r){out.push({len:L,bytes:new TextEncoder().encode(t).length,null:true});continue}
   const sc=6,q=(r.n+8)*sc,cv=document.createElement('canvas');cv.width=cv.height=q;const x=cv.getContext('2d');x.fillStyle='#fff';x.fillRect(0,0,q,q);x.fillStyle='#000';
   for(let y=0;y<r.n;y++)for(let c=0;c<r.n;c++)if(r.M[y][c])x.fillRect((4+c)*sc,(4+y)*sc,sc,sc);
   out.push({text:t,len:L,bytes:new TextEncoder().encode(t).length,n:r.n,png:cv.toDataURL('image/png').split(',')[1]})}}
 return out});
fs.writeFileSync('/tmp/qrfuzz.json',JSON.stringify(R));console.log(R.length,'cases',R.filter(x=>x.null).length,'null');console.log(e.join('|')||'NO ERRORS');await b.close()})();
