const {chromium}=require('/opt/npm-tools/node_modules/playwright');
(async()=>{const b=await chromium.launch({executablePath:'/usr/bin/google-chrome',args:['--no-sandbox']});let n=0;const ok=(c,m)=>{if(!c){console.log('FAIL',m);n++}};
const p=await b.newPage({viewport:{width:1280,height:800}});const e=[];p.on('pageerror',x=>e.push(x.message));p.on('dialog',d=>d.accept());await p.goto('file://'+process.argv[2]);await p.waitForTimeout(1200);
const R=await p.evaluate(async()=>{const r={};try{tourClose()}catch{};const DAY=864e5;
 inventory=[{id:1,name:'Aroma A',ml:20,size:30,price:3},{id:2,name:'Aroma B',ml:0.5,size:30,price:3}];store('vape_inv_master',inventory);
 saved=[{id:5,name:'Mix 1',targetMl:60,targetNic:3,targetVg:70,flavors:[{name:'Aroma A',pct:5},{name:'Aroma B',pct:4},{name:'Ontbreekt',pct:1}],ver:[{flavors:[],note:'eerste'}]},{id:6,name:'Mix 2',targetMl:30,targetNic:6,targetVg:50,flavors:[{name:'Aroma A',pct:2}]}];store('vape_saved_recipes',saved);renderSaved();
 liquids=[{id:21,t:1,date:'1/1/2026',name:'Custard',ml:40,nic:3,vg:70,nt:'freebase',flavors:[{name:'Aroma A',pct:5}],bottle:60,cpm:0,note:'lekker'}];svLiq();renderLiquids();
 steep=[{id:1,name:'Batch X',date:'x',start:Date.now()-3*DAY,days:14,notes:'n1'}];store('vape_steep_master',steep);renderSteep();
 r.wrap=!!document.querySelector('#rcDet')&&!!document.querySelector('#lqDet')&&!!document.querySelector('#stDet');
 switchTab('saved');const row=[...document.querySelectorAll('#saved .it')].find(x=>/Mix 1/.test(x.textContent));row.querySelector('b').click();
 r.rc=$('rcDet').textContent;r.rcSel=!!document.querySelector('#saved .it.sv2on');
 switchTab('liq');document.querySelector('#liqs .it b').click();r.lq=$('lqDet').textContent;
 steep=load('vape_steep_master',[]);switchTab('liq');
 switchTab('liq');SV.st=-1;document.querySelector('#steep .it b').click();r.stSel=$('stDet').textContent.includes('Batch X');
 SV.st=0;stDraw();stRate(0,4);r.rate=steep[0].rating;stNote(0,'nieuwe notitie');r.note=steep[0].notes;
 // conflicten
 SYC.length=0;const remote={inventory:[{...inventory[0],ml:5,price:9}],savedRecipes:[]};syMerge(remote);r.conf=SYC.length;r.df=(SYC[0]||{}).df;syCOpen();r.dlg=!!$('syCDlg')&&$('syCDlg').textContent.includes('Aroma A');
 syCRes(0,1);r.take=inventory[0].ml+'/'+inventory[0].price;r.left=SYC.length;
 syMerge({inventory:[{...inventory[0],ml:77}]});r.conf2=SYC.length;syCRes(0,0);r.keep=inventory[0].ml;
 // bolletje
 store("vape_sync",1);NAT._ok=true;syDot();r.dotHidden=getComputedStyle($("stDot")).display;r.dbg=[typeof NAT.ok,String(!!$("stBtn")),String(sy2On())].join();
 // toetsen
 switchTab('ivx');ivDraw();ivSel('1');document.dispatchEvent(new KeyboardEvent('keydown',{key:'ArrowDown',bubbles:true}));r.key=IV.sel;
 document.dispatchEvent(new KeyboardEvent('keydown',{key:'2',altKey:true,bubbles:true}));r.alt=document.querySelector('.pane.on').id;
 document.body.classList.add('tbt');await new Promise(x=>setTimeout(x,500));r.touch=getComputedStyle(document.querySelector('button.b1')).minHeight;
 return r});
console.log(JSON.stringify(R));
ok(R.wrap,'detailpanelen aangemaakt');ok(R.rc.includes('Mix 1')&&R.rc.includes('Aroma A')&&R.rc.includes('niet in voorraad')&&R.rc.includes('eerste')&&R.rcSel,'recept-detail');
ok(R.lq.includes('Custard')&&R.lq.includes('lekker')&&R.lq.includes('40 ml'),'liquid-detail');ok(R.stSel,'steep-rij selecteren');ok(R.rate===4&&R.note==='nieuwe notitie','steep detail acties');
ok(R.conf===1&&R.df.includes('ml')&&R.dlg,'conflict gedetecteerd en getoond');ok(R.take==='5/9'&&R.left===0,'andere nemen');ok(R.conf2===1&&R.keep===5,'lokaal houden');
ok(R.dotHidden==='block','sync-bolletje zichtbaar');ok(R.key==='2','pijl omlaag = volgende');ok(R.alt==='tab-calc'||R.alt==='tab-saved'||R.alt.startsWith('tab-'),'alt+cijfer wisselt tab');
ok(R.touch==='44px','grotere knoppen bij touch');ok(!e.length,'fouten '+e.join(';'));
console.log(n?'FOUT':'ALLES OK');await b.close();process.exit(n?1:0)})();
