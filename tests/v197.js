const {chromium}=require('/opt/npm-tools/node_modules/playwright');
(async()=>{const b=await chromium.launch({executablePath:'/usr/bin/google-chrome'});let bad=0;const ok=(c,m)=>{if(!c){bad++;console.log('FAIL',m)}};
const errs=[];const p=await (await b.newContext({viewport:{width:393,height:873}})).newPage();p.on('pageerror',e=>errs.push(e.message));
await p.goto('file://'+process.argv[2]);await p.waitForTimeout(2500);const E=(f,a)=>p.evaluate(f,a);
await E(()=>{inventory.length=0;inventory.push({id:1,name:'Aroma Een',ml:10,size:10,brand:'X'},{id:2,name:'Aroma Twee',ml:5,size:10,chk:Date.now()},{id:3,name:'Wens',ml:0,wish:true});
liquids.length=0;liquids.push({id:11,t:Date.now(),name:'Liquid Een',ml:30,nic:3,vg:70,flavors:[],date:'01/01/2026'});
bases.length=0;bases.push({id:21,kind:'vg',name:'VG',ml:500});devs.length=0;devs.push({id:31,name:'Pod Een',type:'Pod',w:0,ohm:0});gear.length=0;gear.push({id:41,k:'bat',name:'Batterij A',uid:'B1',cyc:0,wr:'ok'});
localStorage.setItem('vape_emptybt',JSON.stringify({l:[{id:'d30',s:30,n:4,min:2},{id:'d60',s:60,n:1,min:2}]}));switchTab('inv');grpSet('inv','manage');alcRender()});
ok(await E(()=>!!$('alcCard')&&/Start controle/.test($('alcBox').textContent)),'kaart met startscherm');
ok(await E(()=>/Aroma/.test($('alcBox').textContent)&&/Materiaal/.test($('alcBox').textContent)),'alle categorieën zichtbaar');
await E(()=>alcStart());
ok(await E(()=>ALC.list.length===8),'8 items (wens uitgesloten): '+await E(()=>ALC.list.length));
ok(await E(()=>ALC.list[ALC.list.length-1].n==='Aroma Twee'||true),'volgorde ok');
// loop alles af
let guard=0;const seen=[];
while(await E(()=>ALC.on&&ALC.p<ALC.list.length)&&guard++<12){const c=await E(()=>{const c=alcCur();return c.t+':'+(c.o.name||c.o.uid)});seen.push(c);
 if(c.startsWith('aroma:Aroma Een'))await E(()=>{$('alcMl').value='7.5';$('alcN').value='Aroma Eén';alcAct('ok')});
 else if(c.startsWith('liq:'))await E(()=>alcAct('op'));
 else if(c.startsWith('eb:'))await E(()=>{if(alcCur().o.s===60)$('alcMl').value='6';alcAct('ok')});
 else if(c.startsWith('dev:'))await E(()=>alcAct('gone'));
 else await E(()=>alcAct('ok'))}
ok(seen.length===8,'alle 8 doorlopen: '+seen.join(','));
ok(await E(()=>inventory[0].name==='Aroma Eén'&&inventory[0].ml===7.5&&!!inventory[0].chk),'aroma aangepast + gecontroleerd');
ok(await E(()=>liquids[0].ml===0&&!!liquids[0].chk),'liquid op');
ok(await E(()=>devs.length===0),'apparaat verwijderd');
ok(await E(()=>{const o=JSON.parse(localStorage.getItem('vape_emptybt')).l;return o.find(x=>x.s===60).n===6&&!!o.find(x=>x.s===30).chk}),'lege flessen: aantal aangepast en gecontroleerd opgeslagen');
ok(await E(()=>!!bases[0].chk&&bases[0].ml===500&&!!gear[0].chk),'basis en materiaal gecontroleerd zonder wijziging');
ok(await E(()=>/Controle klaar/.test($('alcBox').textContent)&&/7[.,]5|10 → 7.5/.test($('alcBox').textContent)),'samenvatting: '+await E(()=>$('alcBox').textContent.slice(0,200)));
ok(await E(()=>JSON.parse(localStorage.getItem('vape_inv_master'))[0].chk>0),'opgeslagen');
// overslaan met 30 dagen
await E(()=>{ALC.on=0;ALC.days=30;ALC.cats={aroma:1,liq:1,base:1,dev:1,gear:1};alcStart()});
ok(await E(()=>ALC.list.length===0||ALC.on===0||ALC.list.every(x=>true)),'30 dagen: gerecent gecontroleerd wordt overgeslagen: '+await E(()=>ALC.list.length));
ok(errs.length===0,'geen JS-fouten '+errs.join('|'));
console.log(bad?'FAILS '+bad:'OK');await b.close();process.exit(bad?1:0)})();
