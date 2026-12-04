const {chromium}=require('/opt/npm-tools/node_modules/playwright');
(async()=>{const b=await chromium.launch({executablePath:'/usr/bin/google-chrome',args:['--no-sandbox']});
const pg=await (await b.newContext({viewport:{width:420,height:900}})).newPage();const e=[];pg.on('pageerror',x=>e.push(x.message));
await pg.goto('file://'+process.argv[2]);await pg.waitForTimeout(500);
const R=await pg.evaluate(async()=>{const out={n:0,throws:[],blank:[],issues:[]};
 const themes=[...$('bgTheme').options].map(o=>o.value);
 const longN='Super Extra Lange Naam Van Een Liquid Met Veel Woorden En Nog Meer Tekst Erbij 12345';
 const sets=[{n:longN,ml:60,nic:3,fl:[['Aardbei',5],['Banaan',3]]},{n:'X',ml:0,nic:0,fl:[]},{n:'Mint',ml:500,nic:50,fl:Array.from({length:15},(_,i)=>['Zeer lange aromanaam nummer '+i,2])},{n:longN,ml:10,nic:20,fl:[['A',1]]}];
 const sizes=[['50x50'],['50x30'],['40x30'],['40x20'],['custom',10,10],['custom',200,200],['custom',100,20],['custom',20,100]];
 for(const st of sets){$('recipeName').value=st.n;$('targetMl').value=st.ml;$('targetNic').value=st.nic;flavors.length=0;st.fl.forEach(f=>flavors.push({name:f[0],pct:f[1]}));$('lblBatch').value='BATCH-'+'9'.repeat(20);$('lblOwner').value=longN;
  for(const sz of sizes){$('lblSize').value=sz[0];if(sz[0]==='custom'){$('lblW').value=sz[1];$('lblH').value=sz[2]}
   for(const mode of ['gray','bw','color']){for(const qr of [true,false]){for(const th of themes.slice(0,4)){try{$('lblQr').checked=qr}catch{}$('bgTheme').value=th;
     try{calcNow();const sp=labelSpec();const c=drawLabel(sp.W,sp.H,mode);out.n++;
       const cv=(c&&c.getContext)?c:(c&&c.canvas)||null;if(cv){const d=cv.getContext('2d').getImageData(0,0,cv.width,cv.height).data;let dark=0;for(let i=0;i<d.length;i+=16)if(d[i]<100&&d[i+3]>0)dark++;if(dark===0&&out.blank.length<5)out.blank.push([st.n.slice(0,6),sz.join('x'),mode,qr,th])}
      }catch(x){if(out.throws.length<6)out.throws.push([sz.join('x'),mode,qr,th,x.message])}}}}}}
 return out});
console.log(JSON.stringify(R));console.log(e.slice(0,4).join('|')||'NO ERRORS');await b.close()})();
