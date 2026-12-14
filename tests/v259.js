const {chromium}=require('/opt/npm-tools/node_modules/playwright');
(async()=>{const b=await chromium.launch({executablePath:'/usr/bin/google-chrome'});let bad=0;const ok=(c,m)=>{if(!c){bad++;console.log('FAIL',m)}};
const p=await (await b.newContext({viewport:{width:393,height:873}})).newPage();const errs=[];p.on('pageerror',e=>errs.push(e.message));await p.goto('file://'+process.argv[2]);await p.waitForTimeout(2500);
const r=await p.evaluate(()=>{const o={};const m={};document.querySelectorAll('[id]').forEach(e=>m[e.id]=(m[e.id]||0)+1);o.dups=Object.keys(m).filter(k=>m[k]>1);
 o.tar=!!document.getElementById('tarCard')&&!!document.getElementById('tzSel')&&!!document.getElementById('tzOut');
 o.tarInMg=!!document.getElementById('tarCard')&&!!document.getElementById('tarCard').closest('.mgin');
 o.smk=!!document.getElementById('tpCard')&&!!document.getElementById('tpSel')&&!!document.getElementById('tpOut');
 o.allObj=typeof tpAll==='function'&&!Array.isArray(tpAll());
 // smaakkaart opslaan en terugvinden
 saved.push({name:'Test recept',flavors:[],targetMl:10});tpInit();const s=document.getElementById('tpSel');s.value='Test recept';tpRender();document.getElementById('tp-zoet')&&0;
 const prev=localStorage.getItem('vape_tpro');tpSave();const raw=JSON.parse(localStorage.getItem('vape_tpro')||'{}');o.save=!Array.isArray(raw)&&!!raw['Test recept'];
 o.tzFn=['tzEst','tzDraw','tzItem','tzAll','tzUse'].every(f=>typeof window[f]==='function');return o});
console.log(JSON.stringify(r));
ok(r.dups.length===0,'dubbele ids '+r.dups);ok(r.tar,'tarra-kaart bestaat met eigen velden');ok(r.tarInMg,'tarra zit in samengevoegde kaart');ok(r.smk,'smaakkaart-kaart intact');ok(r.allObj,'tpAll geeft object (smaakkaart)');ok(r.save,'smaakkaart-profiel opslaan werkt');ok(r.tzFn,'tarra-functies onder tz-namen');ok(errs.length===0,'errs '+errs);
console.log(bad?'FOUT':'ALLES OK');await b.close()})();
