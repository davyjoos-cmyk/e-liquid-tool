const {chromium}=require('/opt/npm-tools/node_modules/playwright');const fs=require('fs');
(async()=>{const b=await chromium.launch({executablePath:'/usr/bin/google-chrome',args:['--no-sandbox']});
const pg=await (await b.newContext({viewport:{width:420,height:900}})).newPage();const e=[];pg.on('pageerror',x=>e.push(x.message));
await pg.goto('file://'+process.argv[2]);await pg.waitForTimeout(500);
// 1) encoder: verschillende groottes naar PNG
const sizes=[5,17,40,80,120,200,300,420];const out=await pg.evaluate((sizes)=>sizes.map(n=>{let t='';for(let i=0;i<n;i++)t+=String.fromCharCode(97+(i*7)%26);if(n===120)t='é ü € 日本 '+t;const r=QR.make(t);if(!r)return null;const px=6,c=document.createElement('canvas');c.width=c.height=(r.n+8)*px;const x=c.getContext('2d');x.fillStyle='#fff';x.fillRect(0,0,c.width,c.height);x.fillStyle='#000';for(let y=0;y<r.n;y++)for(let k=0;k<r.n;k++)if(r.M[y][k])x.fillRect((k+4)*px,(y+4)*px,px,px);return{t,ver:r.ver,ecl:r.ecl,png:c.toDataURL()}}),sizes);
fs.mkdirSync('/tmp/qr',{recursive:true});out.forEach((o,i)=>{if(o){fs.writeFileSync('/tmp/qr/e'+i+'.png',Buffer.from(o.png.split(',')[1],'base64'));fs.writeFileSync('/tmp/qr/e'+i+'.txt',o.t)}});
console.log(JSON.stringify(out.map(o=>o&&[o.ver,o.ecl])));
// 2) etiket met QR
await pg.evaluate(()=>{inventory.length=0;flavors=[{name:'Capella - Sweet Strawberry',pct:6},{name:'TPA - Bavarian Cream',pct:3},{name:'Aroma drie',pct:1}];renderFlavors();$('recipeName').value='Aardbei Room';$('targetNic').value='3';calculate();switchTab('saved');$('lblQr').checked=true});await pg.waitForTimeout(600);
for(const k of ['full','short']){await pg.evaluate(k=>{$('lblQrC').value=k;const sp=labelSpec();window._u=drawLabel(sp.W,sp.H,$('lblMode').value).toDataURL()},k);const u=await pg.evaluate(()=>window._u);fs.writeFileSync('/tmp/qr/label_'+k+'.png',Buffer.from(u.split(',')[1],'base64'));
 const sp=await pg.evaluate(()=>{const s=labelSpec();return[s.mw,s.mh,s.W,s.H]});console.log(k,JSON.stringify(sp))}
fs.writeFileSync('/tmp/qr/expect_full.txt',await pg.evaluate(()=>qrText('full')));fs.writeFileSync('/tmp/qr/expect_short.txt',await pg.evaluate(()=>qrText('short')));
console.log(e.join('|')||'NO ERRORS');await b.close()})();
