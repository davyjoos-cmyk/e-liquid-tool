const {chromium}=require('/opt/npm-tools/node_modules/playwright');
(async()=>{const b=await chromium.launch({executablePath:'/usr/bin/google-chrome',args:['--no-sandbox']});
for(const [w,h,n] of [[390,844,'m'],[1100,900,'d']]){
 const pg=await (await b.newContext({viewport:{width:w,height:h}})).newPage();const e=[];pg.on('pageerror',x=>e.push(x.message));
 await pg.goto('file://'+process.argv[2]);await pg.waitForTimeout(500);
 await pg.evaluate(()=>{devs.length=0;podinv.length=0;liquids.length=0;log.length=0;log.push({t:Date.now(),ml:100,cost:20,r:{name:'x'}});liquids.push({id:1,name:'Mint',ml:40,nic:6,vg:50,nt:'freebase',flavors:[]});svLiq();
  switchTab('today');podRender();$('paName').value='Wenax M2';$('paN').value='2';podAddDev();$('piN').value='M2 pod 0,8';$('piQ').value='3';$('piM').value='2';$('piP').value='4.5';piAdd();const A=devs[0],B=devs[1];pfSet(A.id,'podType',podinv[0].id);podSet(A.id,'liq','1');
  A.pods=[{t:Date.now()-12*864e5}];B.pods=[{t:Date.now()-3*864e5}];for(let d=0;d<40;d++)for(let k=0;k<3+d%3;k++)(A.fills=A.fills||[]).push({t:Date.now()-d*864e5-k*36e5,ml:1.5,nc:6});A.fills.sort((x,y)=>x.t-y.t);store('vape_devs',devs);pfCfg('vape_dgoal','6');podRender()});
 await pg.waitForTimeout(600);await pg.screenshot({path:`/tmp/bento_${n}.png`,fullPage:false});
 if(n==='d')await pg.screenshot({path:'/tmp/bento_d_full.png',fullPage:true});
 console.log(n,e.join('|')||'NO ERRORS');await pg.close()}
await b.close()})();
