const {chromium}=require('/opt/npm-tools/node_modules/playwright');
(async()=>{const b=await chromium.launch({executablePath:'/usr/bin/google-chrome',args:['--no-sandbox']});const pg=await (await b.newContext({viewport:{width:390,height:800}})).newPage();const e=[];pg.on('pageerror',x=>e.push(x.message));pg.on('console',m=>{if(m.type()==='error')e.push('console:'+m.text())});
await pg.goto('file://'+process.argv[2]);await pg.waitForTimeout(600);
const R=await pg.evaluate(async()=>{const F=[],T=(c,m)=>{if(!c)F.push(m)};
 T(document.querySelectorAll('#nav button').length===12,'12 knoppen');
 const al={steep:['liq','steep'],fles:['calc','fles'],label:['saved','label'],correct:['calc','correct'],gear:['inv','gear'],suggest:['insights','ideas'],dash:['insights','stats']};
 for(const k in al){switchTab(k);T($('tab-'+al[k][0]).classList.contains('on')&&GRP[al[k][0]]===al[k][1],'alias '+k)}
 // elke groep zichtbaar bij selectie, rest verborgen
 for(const p of document.querySelectorAll('.pane[data-grps]')){const gs=JSON.parse(p.dataset.grps);for(const [g] of gs){switchTab(p.id.slice(4));grpSet(p.id.slice(4),g);const vis=[...p.querySelectorAll(':scope>.grp')].filter(x=>!x.classList.contains('off'));T(vis.length===1,'1 groep zichtbaar '+p.id+'/'+g+':'+vis.length)}}
 // instellingen
 $('stBtn').click();T($('tab-bkp').classList.contains('on'),'instellingen open');$('stBtn').click();T(!$('tab-bkp').classList.contains('on'),'terug');
 // inklapbaar bewaard
 switchTab('calc');const c=document.querySelector('#tab-calc .card.ch .ct, #tab-calc .ch>.ct');
 if(c){const card=c.closest('.card');c.click();const was=card.classList.contains('cl');T(was,'ingeklapt');T(!!localStorage.getItem('vape_cardcl'),'bewaard');c.click();T(!card.classList.contains('cl'),'weer open')}else T(false,'geen .ch kaart');
 // oude back-up importeren
 const old={inventory:[],steepBatches:[],savedRecipes:[{name:'Oud recept',aromas:[],ml:30}],mixLog:[],prices:{},bases:{},liquids:[],bottles:[],devices:[],podinv:[],gear:[],setups:[],disp:{},dispu:{},settings:{},badges:{},counters:{},meas:[]};
 T(typeof exportBackup==='function'&&typeof importBackup==='function','backupfuncties');
 return F});
console.log(JSON.stringify(R),e.length?e:'NO ERRORS');await b.close()})();
