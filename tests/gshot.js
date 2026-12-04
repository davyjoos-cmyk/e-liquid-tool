const {chromium}=require('/opt/npm-tools/node_modules/playwright');
(async()=>{const b=await chromium.launch({executablePath:'/usr/bin/google-chrome',args:['--no-sandbox']});
for(const [w,h,n] of [[360,800,'m'],[1100,900,'d']]){const pg=await (await b.newContext({viewport:{width:w,height:h}})).newPage();await pg.goto('file://'+process.argv[2]);await pg.waitForTimeout(400);
await pg.evaluate(()=>{const d10=n=>dqD(Date.now()-n*864e5),set=(id,v)=>{$(id).value=v};switchTab('gear');devs.length=0;podinv.length=0;gear.length=0;
const add=(k,nm,f={})=>{set('gzK',k);gzFormUI();set('gzN',nm);Object.entries(f).forEach(([i,v])=>{if(i==='dv')document.querySelectorAll('#gzDv input').forEach(x=>x.checked=v.includes(x.value));else set(i,v)});gzAdd()};
add('dev','Wenax M2',{gzS1:'12',gzT:'Pod',gzT2:'Intern',gzP:'30',gzD:d10(120)});add('dev','Zeus RTA mod',{gzT:'RDL',gzT2:'18650',gzQ:'2',gzS1:'60',gzP:'45'});const[A,Z]=devs;
add('pod','M2 pod 0,8',{gzQ:'4',gzMin:'2',dv:[String(A.id)]});add('coil','Zeus mesh 0,15',{gzS1:'0.15',gzS2:'10',gzQ:'3',gzMin:'1',dv:[String(Z.id)]});add('tank','Zeus tank',{gzS1:'4',dv:[String(Z.id)]});add('bat','Samsung 30Q',{gzQ:'3',gzS1:'3000',gzS2:'20'});
const bs=gear.filter(x=>x.k==='bat');gzRender();$('gbs-'+Z.id).value=bs[0].id;gzBatIn(Z.id);$('gbs-'+Z.id).value=bs[1].id;gzBatIn(Z.id);$('gcs-'+Z.id).value=gear.find(x=>x.k==='coil').id;gzSwap(Z.id);gzTank(Z.id,gear.find(x=>x.k==='tank').id);gzOpen.add('d'+Z.id);gzRender()});
await pg.waitForTimeout(300);await pg.screenshot({path:`/tmp/gear_${n}.png`,fullPage:true});await pg.close()}
await b.close()})();
