const {chromium}=require('/opt/npm-tools/node_modules/playwright');const fs=require('fs');
(async()=>{const b=await chromium.launch({executablePath:'/usr/bin/google-chrome',args:['--no-sandbox']});
const pg=await (await b.newContext({viewport:{width:420,height:900}})).newPage();const e=[];pg.on('pageerror',x=>e.push(x.message));
await pg.goto('file://'+process.argv[2]);await pg.waitForTimeout(500);
const imgs=await pg.evaluate(()=>{const out=[];const longN='Super Extra Lange Naam Van Een Liquid Met Veel Woorden Erbij';
 const cases=[['50x50',longN,15,50],['50x30',longN,15,20],['40x20',longN,6,3],['40x30','Mint Mojito',3,3]];
 for(const [sz,n,nf,nic] of cases){$('recipeName').value=n;$('targetMl').value=60;$('targetNic').value=nic;flavors.length=0;for(let i=0;i<nf;i++)flavors.push({name:'Aromanaam met lange tekst '+i,pct:2});$('lblSize').value=sz;$('lblMode').value='color';$('lblQr').checked=true;$('lblBatch').value='B-2026-11';calcNow();
  const sp=labelSpec();const c=drawLabel(sp.W,sp.H,'color');const cv=c&&c.toDataURL?c:(c&&c.canvas)||$('lblCanvas');out.push([sz,cv.toDataURL('image/png').split(',')[1]])}return out});
imgs.forEach(([n,d],i)=>fs.writeFileSync('/tmp/lbl'+i+'_'+n+'.png',Buffer.from(d,'base64')));console.log(imgs.length,e.join('|')||'NO ERRORS');await b.close()})();
