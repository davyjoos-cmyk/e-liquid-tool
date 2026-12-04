const {chromium}=require('/opt/npm-tools/node_modules/playwright');
(async()=>{const b=await chromium.launch({executablePath:'/usr/bin/google-chrome',args:['--no-sandbox']});
const pg=await (await b.newContext({viewport:{width:420,height:900}})).newPage();const e=[];pg.on('pageerror',x=>e.push(x.message));
await pg.goto('file://'+process.argv[2]);await pg.waitForTimeout(500);
const R=await pg.evaluate(async()=>{
 let seed=12345;const rnd=()=>{seed=(seed*1664525+1013904223)%4294967296;return seed/4294967296};
 const bad=[],stat={n:0,clean:0,warned:0,nanCases:0,silent:0};
 liquids.length=0;blend.length=0;
 for(let i=0;i<4000;i++){
  const ext=rnd()<.25; // extreme waarden
  const ml=ext?[0,1,5,500,-10][Math.floor(rnd()*5)]:Math.round(10+rnd()*190);
  const nic=ext?[0,50,-3,100][Math.floor(rnd()*4)]:+(rnd()*20).toFixed(1);
  const vg=ext?[0,100,120,-10][Math.floor(rnd()*4)]:Math.round(rnd()*100);
  $('targetMl').value=ml;$('targetNic').value=nic;$('targetVg').value=vg;$('nicBaseMg').value=[10,18,20,50,0][Math.floor(rnd()*5)];$('nicBaseVg').value=[0,50,100,120][Math.floor(rnd()*4)];
  flavors.length=0;const nf=Math.floor(rnd()*4);for(let k=0;k<nf;k++)flavors.push({name:'F'+k,pct:ext?[0,30,-2,150][Math.floor(rnd()*4)]:+(rnd()*8).toFixed(1)});
  blend.length=0;$('mixSel').value='';
  let c;try{c=calc()}catch(x){bad.push('THROW '+x.message);continue}
  stat.n++;
  const vals=[c.nicMl,c.flMl,c.vgMl,c.pgMl,c.mixMl,c.vN,c.pN];
  if(vals.some(v=>!isFinite(v))){stat.nanCases++;bad.push('NONFINITE '+JSON.stringify({ml,nic,vg,bm:c.bm,bv:num('nicBaseVg')}));continue}
  const tot=c.nicMl+c.flMl+c.bMl+c.mixMl+c.vgMl+c.pgMl,vgFin=(c.nicMl*num('nicBaseVg')/100+c.vgMl+c.mixMl*0)/ (c.ml||1);
  const volOk=Math.abs(tot-c.ml)<.01,neg=[c.vgMl,c.pgMl,c.nicMl,c.flMl].some(v=>v<-1e-9);
  calcNow();const warn=$('calcWarn').textContent;
  const err=/⚠️/.test(warn);
  if(volOk&&!neg){stat.clean++}else{stat.warned++;if(!err&&c.ml>0&&c.vg>=0&&c.vg<=100&&c.flPct>=0&&c.nic>=0&&num('nicBaseVg')<=100){stat.silent++;if(bad.length<8)bad.push('SILENT '+JSON.stringify({ml,nic,vg,tot:+tot.toFixed(2),flPct:c.flPct,vN:+c.vN.toFixed(2),pN:+c.pN.toFixed(2)}))}}
 }
 return{stat,bad:bad.slice(0,12)}});
console.log(JSON.stringify(R,null,1));console.log(e.join('|')||'NO ERRORS');await b.close()})();
