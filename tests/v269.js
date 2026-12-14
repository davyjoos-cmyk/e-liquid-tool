const {chromium}=require('/opt/npm-tools/node_modules/playwright');
(async()=>{const b=await chromium.launch({executablePath:'/usr/bin/google-chrome'});let bad=0;const ok=(c,m)=>{if(!c){bad++;console.log('FAIL',m)}};
const p=await (await b.newContext({viewport:{width:393,height:873}})).newPage();const errs=[];p.on('pageerror',e=>errs.push(e.message));await p.goto('file://'+process.argv[2]);await p.waitForTimeout(3500);
const r=await p.evaluate(async()=>{const w=ms=>new Promise(r=>setTimeout(r,ms));const o={};
 switchTab('bkp');await w(400);o.card=!!document.getElementById('autoCard');o.sw=document.querySelectorAll('#autoCard input[type=checkbox]').length;
 // #189
 inventory.push({id:'s1',name:'Capella - TestAroma',ml:0.5,rec:5,max:12,cat:'fruit'},{id:'s2',name:'Capella - Alt Aroma',ml:30,rec:5,max:12,cat:'fruit'});
 flavors=[{name:'Capella - TestAroma',pct:6}];$('targetMl').value=60;renderFlavors();
 autoSet('sub',true);switchTab('calc');calculate();await w(700);o.off=!!document.getElementById('subBox')&&document.getElementById('subBox').innerText.length>0;o.txt=(document.getElementById('subBox')||{innerText:''}).innerText.slice(0,120);
 autoSet('sub',false);await w(100);o.gone=!document.getElementById('subBox');
 // #191
 autoSet('scale',true);const opts=[...document.querySelectorAll('#cbSel option')].filter(x=>x.value);o.opts=opts.length;
 if(opts.length){$('cbSel').value=opts[0].value;saved.push({name:'ScT',targetMl:5,targetNic:3,targetVg:70,flavors:[],blend:[]});applyR(saved[saved.length-1]);await w(200);o.t=$('targetMl').value;saved.pop()}
 // #190
 const gd=Date.prototype.getDay;Date.prototype.getDay=()=>5;localStorage.removeItem('vape_frid');switchTab('today');autoSet('fri',true);await w(300);o.fri=!!document.getElementById('friCard');Date.prototype.getDay=gd;
 inventory=inventory.filter(x=>!/^s[12]$/.test(x.id));autoSet('scale',false);autoSet('fri',false);return o});
console.log(JSON.stringify(r));
ok(r.card&&r.sw===5,'automatiseringskaart met 5 schakelaars');ok(r.off,'vervanger voorgesteld: '+r.txt);ok(/TestAroma|Alt Aroma/.test(r.txt),'noemt aroma');ok(r.gone,'uit = weg');ok(!r.opts||r.t!=='5','geschaald naar fles');ok(r.fri,'vrijdagkaart zichtbaar');ok(errs.length===0,'errs '+errs);
console.log(bad?'FOUT':'ALLES OK');await b.close()})();
