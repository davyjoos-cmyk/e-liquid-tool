const {chromium}=require('/opt/npm-tools/node_modules/playwright');
(async()=>{const f=process.argv[2]||'/home/claude/e-liquid-tool/index.html';const b=await chromium.launch({executablePath:'/usr/bin/google-chrome'});let bad=0;const ok=(c,m)=>{if(!c){bad++;console.log('FAIL',m)}};
const errs=[];const p=await (await b.newContext({viewport:{width:393,height:873}})).newPage();p.on('pageerror',e=>errs.push(e.message));
await p.goto('file://'+f);await p.waitForTimeout(900);const E=fn=>p.evaluate(fn);
// romig profiel: geen "alleen fruit"
const g1=await E(()=>{flavors=[{name:'TPA - Bavarian Cream',pct:5},{name:'Capella - Vanilla Custard',pct:4},{name:'Capella - Sweet Strawberry',pct:2}];nicType='freebase';targetNic.value=10;try{NB2.on=0}catch{}calculate();return gemPrompt()});
ok(/Smaakprofiel/.test(g1),'smaakprofiel aanwezig');ok(/% romig/.test(g1),'romig in profiel: '+(g1.match(/Smaakprofiel[^\n]*/)||[''])[0]);
ok(/overwegend romige custard/.test(g1),'beeldthema romig eerst');ok(/NIET tot alleen fruit/.test(g1),'niet alleen fruit');
ok(/type freebase/.test(g1)&&!/verdeeld over twee soorten/.test(g1),'enkele nicotinesoort');
// mix van twee soorten
const g2=await E(()=>{NB2.on=1;NB2.t2='salts';NB2.share=50;calculate();return gemPrompt()});
ok(/10 mg\/ml nicotine \(50% freebase, 50% nic salt\)/.test(g2),'mix 50/50: '+(g2.match(/- Nicotine[^\n]*/)||[''])[0]);
const g3=await E(()=>{nicType='salts';NB2.t2='freebase';NB2.share=30;calculate();return gemPrompt()});
ok(/70% nic salt, 30% freebase/.test(g3),'mix 70/30: '+(g3.match(/- Nicotine[^\n]*/)||[''])[0]);
const g4=await E(()=>{NB2.t2='salts';nicType='salts';calculate();return gemPrompt()});
ok(!/verdeeld over twee soorten/.test(g4),'zelfde soort = geen mix');
// fruitrecept
const g5=await E(()=>{NB2.on=0;flavors=[{name:'Capella - Sweet Strawberry',pct:6},{name:'FA - Blueberry',pct:3}];nicType='freebase';calculate();return gemPrompt()});
ok(/% fruit/.test(g5)&&/overwegend sappig fruit/.test(g5),'fruit blijft fruit');
// etiket tekent mixtype
const lab=await E(()=>{NB2.on=1;NB2.t2='salts';NB2.share=50;nicType='freebase';calculate();return nicMix().short});ok(lab==='FREEBASE + NIC SALT','label tekst '+lab);
ok(errs.length===0,'fouten '+errs.join('|'));
console.log('v143:',bad?'FAILS '+bad:'NO ERRORS');await b.close();})();
