const {chromium}=require('/opt/npm-tools/node_modules/playwright');
(async()=>{const b=await chromium.launch({executablePath:'/usr/bin/google-chrome',args:['--no-sandbox']});
const run=async(qs,fn)=>{const pg=await (await b.newContext({viewport:{width:360,height:800}})).newPage();const e=[];pg.on('pageerror',x=>e.push(x.message));pg.on('console',m=>{if(m.type()==='error')e.push('console:'+m.text())});pg.on('dialog',d=>d.accept());
 await pg.goto('file://'+process.argv[2]+qs);await pg.waitForTimeout(1500);const r=await pg.evaluate(fn);return{r,e}};
const o={};
let x=await run('?title='+encodeURIComponent('TPA Citrus Punch Flavor Concentrate 10ml (nº120) | Esmokingspain')+'&text='+encodeURIComponent('Pomelo Lima Limón 10ml Porcentaje: 10% Tiempo Maceración: 15-20 días\n2,49€')+'&url='+encodeURIComponent('https://www.esmokingspain.es/aromas-10ml-aroma-citrus-punch-10ml-n120-p-902.html'),()=>{const T=[];if(!document.getElementById('tab-inv').classList.contains('on'))T.push('tab');if(!wsR)T.push('geen wsR');else{if(wsR.name!=='Citrus Punch')T.push('naam '+wsR.name);if(wsR.rec!==10||wsR.steep!==20||wsR.price!==2.49)T.push('data '+JSON.stringify(wsR));if(!/esmokingspain\.es/.test(wsR.url))T.push('url '+wsR.url)}
 if(location.search)T.push('query niet gewist');wsAdd();const it=inventory.find(i=>/Citrus Punch/.test(i.name));if(!it||!/Link: https:\/\/www\.esmokingspain/.test(it.desc||''))T.push('link niet bewaard '+JSON.stringify(it));return T});
o.share_rijk=x.r.length?x.r:'ok';if(x.e.length)o.e1=x.e;
x=await run('?title='+encodeURIComponent('Strawberry Ripe - TFA')+'&url='+encodeURIComponent('https://nomnomz.co.uk/products/strawberry-ripe-tfa'),()=>{const T=[];if(!wsR||wsR.name!=='Strawberry Ripe'||wsR.brand!=='TFA')T.push('naam '+JSON.stringify(wsR));if(!/nomnomz\.co\.uk/.test(wsR.url))T.push('url');return T});
o.share_titel=x.r.length?x.r:'ok';if(x.e.length)o.e2=x.e;
x=await run('',()=>{return wsShareIn()===false&&!wsR?[]:['zonder params']});o.zonder=x.r.length?x.r:'ok';if(x.e.length)o.e3=x.e;
const fs=require('fs');if(process.argv[3]){const m=JSON.parse(fs.readFileSync(process.argv[3],'utf8'));o.manifest=m.share_target&&m.share_target.params.text==='text'&&m.share_target.method==='GET'?'ok':'FOUT'}
console.log(JSON.stringify(o));await b.close()})();
