const {chromium}=require('/opt/npm-tools/node_modules/playwright');const fs=require('fs'),cp=require('child_process');
(async()=>{const F=[],T=(c,m)=>{if(!c)F.push(m)};
const b0=await chromium.launch({executablePath:'/usr/bin/google-chrome',args:['--no-sandbox']});const p0=await (await b0.newContext()).newPage();await p0.goto('file://'+process.argv[2]);await p0.waitForTimeout(400);
const payload='EL1|R|Scan Test|3|70|60|f||Strawberry (Ripe)~6;Vanilla Swirl~2;Cola~1.5';
const png=await p0.evaluate((pl)=>{const m=qrMatrix(pl,'L'),s=8,q=4,N=m.length,c=document.createElement('canvas');c.width=c.height=(N+2*q)*s;const x=c.getContext('2d');x.fillStyle='#fff';x.fillRect(0,0,c.width,c.height);x.fillStyle='#000';m.forEach((r,y)=>r.forEach((v,i)=>{if(v)x.fillRect((i+q)*s,(y+q)*s,s,s)}));return c.toDataURL('image/png').split(',')[1]},payload);
fs.writeFileSync('/tmp/qr.png',Buffer.from(png,'base64'));
// decode varianten met jsQR (versies 1-10, schaal, rotatie)
const dec=await p0.evaluate(()=>{const out=[];for(const [len,scale,rot] of [[5,6,0],[40,5,0],[100,4,0],[150,4,0.12],[220,3,0],[265,3,0.05]]){const t=(len+'|').padEnd(len,'x'),m=qrMatrix(t,'L');if(!m){out.push([len,'nomatrix']);continue}const q=4,N=m.length,S=(N+2*q)*scale,c=document.createElement('canvas');c.width=c.height=Math.round(S*1.4);const x=c.getContext('2d');x.fillStyle='#fff';x.fillRect(0,0,c.width,c.height);if(rot){x.translate(c.width/2,c.height/2);x.rotate(rot);x.translate(-S/2,-S/2)}else x.translate(Math.round((c.width-S)/2),Math.round((c.height-S)/2));x.fillStyle='#000';m.forEach((r,y)=>r.forEach((v,i)=>{if(v)x.fillRect((i+q)*scale,(y+q)*scale,scale,scale)}));out.push([len,qsDecodeCanvas(c)===t])}return out});
dec.forEach(d=>T(d[1]===true,'jsQR decode '+JSON.stringify(d)));
await b0.close();
// y4m van de QR voor nepcamera
cp.execSync('ffmpeg -y -loglevel error -loop 1 -i /tmp/qr.png -vf "scale=360:360,pad=640:480:140:60:white,format=yuv420p" -t 3 -r 15 /tmp/qr.y4m');
const b=await chromium.launch({executablePath:'/usr/bin/google-chrome',args:['--no-sandbox','--use-fake-device-for-media-stream','--use-fake-ui-for-media-stream','--use-file-for-fake-video-capture=/tmp/qr.y4m']});
const ctx=await b.newContext({viewport:{width:390,height:800},permissions:['camera']});const pg=await ctx.newPage();const e=[];pg.on('pageerror',x=>e.push(x.message));pg.on('console',m=>{if(m.type()==='error')e.push('console:'+m.text())});
await pg.goto('file://'+process.argv[2]);await pg.waitForTimeout(500);
await pg.evaluate(()=>{delete window.BarcodeDetector;switchTab('saved')});
// 1) foto-pad
await pg.evaluate(()=>{$('qsOv').style.display='flex'});await pg.setInputFiles('#qsFile',{name:'qr.png',mimeType:'image/png',buffer:fs.readFileSync('/tmp/qr.png')});await pg.waitForTimeout(800);
let r=await pg.evaluate(()=>[$('elDlg').style.display,$('elBody').textContent.includes('Scan Test'),$('qsOv').style.display]);T(r[0]==='flex'&&r[1]&&r[2]==='none','foto-scan '+JSON.stringify(r));
await pg.evaluate(()=>{elClose()});
// 2) live camera-pad met jsQR
await pg.evaluate(()=>qsOpen());await pg.waitForTimeout(3500);
r=await pg.evaluate(()=>[$('elDlg').style.display,$('elBody').textContent,$('qsOv').style.display,!!qsx.stream,$('qsMsg').textContent]);T(r[0]==='flex'&&r[1].includes('Scan Test')&&r[1].includes('Cola')&&r[2]==='none'&&!r[3],'live scan '+JSON.stringify(r).slice(0,300));
// 3) foto zonder QR
await pg.evaluate(()=>{elClose();$('qsOv').style.display='flex'});const blank=await pg.evaluate(()=>{const c=document.createElement('canvas');c.width=c.height=300;c.getContext('2d').fillRect(0,0,300,300);return c.toDataURL('image/png').split(',')[1]});
await pg.setInputFiles('#qsFile',{name:'b.png',mimeType:'image/png',buffer:Buffer.from(blank,'base64')});await pg.waitForTimeout(600);T(await pg.evaluate(()=>$('elDlg').style.display!=='flex'),'geen QR: geen dialoog');
// 4) zonder jsQR en zonder BarcodeDetector: nette melding
r=await pg.evaluate(()=>{const o=window.jsQR;window.jsQR=undefined;qsClose();qsOpen();const m=$('qsMsg').textContent;window.jsQR=o;qsClose();return m});T(/kan QR-codes niet zelf lezen/.test(r),'zonder lezer melding');
console.log(JSON.stringify({FAIL:F.length?F:undefined}));console.log(e.join('|')||'NO ERRORS');await b.close()})();
