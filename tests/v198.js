const {chromium}=require('/opt/npm-tools/node_modules/playwright');
(async()=>{const b=await chromium.launch({executablePath:'/usr/bin/google-chrome'});let bad=0;const ok=(c,m)=>{if(!c){bad++;console.log('FAIL',m)}};
const errs=[];const p=await (await b.newContext({viewport:{width:393,height:873}})).newPage();p.on('pageerror',e=>errs.push(e.message));
await p.goto('file://'+process.argv[2]);await p.waitForTimeout(2500);const E=(f,a)=>p.evaluate(f,a);
// A7 merk-keuzelijst in bewerkformulier
await E(()=>{inventory.length=0;inventory.push({id:1,name:'A',ml:5,size:10,brand:'MerkA'});saved.length=0;saved.push({id:77,name:'Recept X',targetMl:30,targetNic:3,targetVg:70,nicType:'salts',flavors:[]});
liquids.length=0;liquids.push({id:11,t:Date.now(),name:'Liq1',brand:'MerkL',ml:30,nic:3,vg:70,flavors:[],date:'01/01/2026',kind:'long',recId:77},{id:12,t:Date.now(),name:'Liq2',ml:30,nic:3,vg:70,flavors:[],date:'01/01/2026'});
switchTab('liq');renderLiquids()});
// bewerkformulier openen
const opened=await E(()=>{try{leTog(0)}catch(e){return 'err '+e.message}return $('leBr')?'ok':'geen leBr'});
console.log('edit form:',opened);
if(opened==='ok'){
 ok(await E(()=>$('leBr').getAttribute('list')==='dlAc_brand'),'A7 leBr heeft keuzelijst');
 ok(await E(()=>{acFill('brand');return [...$('dlAc_brand').children].map(o=>o.value).includes('MerkA')&&[...$('dlAc_brand').children].map(o=>o.value).includes('MerkL')}),'A7 lijst bevat merken van aroma en liquid');
 ok(await E(()=>!!$('leRc')&&$('leRc').value==='77'),'A2 receptkeuze toont gekoppeld recept');
 ok(await E(()=>[...$('leKd').options].map(o=>o.value).join()===',ready,long,short'),'A13 soortlijst gedeeld');
 await E(()=>{$('leSt').value='0';$('leRc').value='';leSave(0)});
 ok(await E(()=>liquids[0].steepDays===0&&liquids[0].recId===undefined),'A8 steep 0 bewaard + koppeling gewist');
}
// A8 ontbrekend: 0 telt niet als ontbrekend, leeg wel
ok(await E(()=>{const f=gLqMissing(liquids[0]);return !f.includes('steep')}),'A8 steep 0 is geen ontbrekend gegeven');
ok(await E(()=>{const f=gLqMissing(liquids[1]);return f.includes('steep')}),'A8 leeg blijft ontbrekend');
// A13 add-formulier soorten
ok(await E(()=>[...$('lmKind').options].map(o=>o.value).join()===',ready,long,short'),'A13 lmKind gedeeld');
// A2 recept toont liquids
await E(()=>{liquids[1].recId=77;switchTab('saved');QE.open.rec=0;renderSaved()});
ok(await E(()=>{const e=document.querySelector('[data-qp="rec"]');return !!e&&/Liq2/.test(e.textContent)}),'A2 recept toont gekoppelde liquid');
// A12 winkel
ok(await E(()=>GFLD.dev.some(f=>f[0]==='sup')&&GFLD.bat.some(f=>f[0]==='sup')&&GADD.dev.includes('sup')),'A12 winkelveld bij apparaat en batterij');
await E(()=>{devs.length=0;devs.push({id:31,name:'Mod1',type:'Mod',sup:'Vapeshop',buy:Date.now()});store('vape_devs',devs)});
// A14 corrigeer-modus voor basis/apparaat/materiaal
await E(()=>{bases.length=0;bases.push({id:21,kind:'vg',name:'VG Basis',ml:500});gear.length=0;gear.push({id:41,k:'acc',name:'Draadsnijder',brand:'',qty:1});store('vape_bases',bases);store('vape_gear',gear)});
ok(await E(()=>{const c=crmCands('VG Basis');return c.length===1&&c[0].t==='base'}),'A14 basis herkend');
ok(await E(()=>{const c=crmCands('Mod1');return c.length===1&&c[0].t==='dev'}),'A14 apparaat herkend');
ok(await E(()=>{const c=crmCands('Draadsnijder');return c.length===1&&c[0].t==='gear'}),'A14 materiaal herkend');
await E(()=>crmEdit('gear',0));
ok(await E(()=>!!$('crmN')&&!!$('crmB')),'A14 correctiescherm met naam en merk');
await E(()=>{$('crmN').value='Draadsnijder Pro';$('crmB').value='Geekvape';crmEditSave('gear',0)});
ok(await E(()=>gear[0].name==='Draadsnijder Pro'&&gear[0].brand==='Geekvape'),'A14 materiaal gecorrigeerd');
await E(()=>crmEdit('base',0));await E(()=>{$('crmN').value='VG Premium';crmEditSave('base',0)});
ok(await E(()=>bases[0].name==='VG Premium'),'A14 basis gecorrigeerd');
ok(errs.length===0,'geen pagina-fouten: '+errs.join(' | '));
console.log(bad?'FAILED '+bad:'OK');await b.close();process.exit(bad?1:0)})();
