const {chromium}=require('/opt/npm-tools/node_modules/playwright');
(async()=>{const b=await chromium.launch({executablePath:'/usr/bin/google-chrome',args:['--no-sandbox']});const pg=await (await b.newContext({viewport:{width:390,height:844},hasTouch:false})).newPage();const e=[];pg.on('pageerror',x=>e.push(x.message));pg.on('console',m=>{if(m.type()==='error')e.push('console:'+m.text())});
await pg.goto('file://'+process.argv[2]);await pg.waitForTimeout(600);const F=[];const T=(c,m)=>{if(!c)F.push(m)};
T(await pg.evaluate(()=>!!$('fmCard')&&$('sec-fles').contains($('fmCard'))),'kaart in Mixen > Fles meten');
T(await pg.evaluate(()=>/Inhoud van een flesje meten/.test($('tab-calc').textContent)),'knop in Mixen');
await pg.evaluate(()=>{switchTab('fles')});
T(await pg.evaluate(()=>/Fles meten/.test(document.querySelector('#tab-calc .secbar').innerText)&&GRP.calc==='fles'),'chip eerst + hernoemd');
T(await pg.evaluate(()=>/Flesmeter/.test($('sec-fles').textContent)),'knop in sectie');
await pg.evaluate(()=>{switchTab('calc');fmOpen()});await pg.waitForTimeout(200);
T(await pg.evaluate(()=>getComputedStyle($('fmDlg')).display==='flex'&&/Kies je flesje/.test($('fmBody').innerText)),'dialoog open');
await pg.evaluate(()=>{$('fmPre').value='cg60';fmPick('cg60')});await pg.waitForTimeout(150);
T(await pg.evaluate(()=>+$('fmD').value===30.2&&+$('fmMx').value===60),'preset geladen');
// sleep naar ~30 ml
const pos=await pg.evaluate(()=>{const g=fmGeo(),h=30/g.ar+g.B,r=$('fmSvg').getBoundingClientRect(),y=r.top+(FM.yb-h*FM.sc)/FM.vh*r.height;return{x:r.left+r.width/2,y,Hf:FM.Hf,top:r.top,bot:r.bottom}});
await pg.mouse.move(pos.x,pos.y-60);await pg.mouse.down();await pg.mouse.move(pos.x,pos.y,{steps:5});await pg.mouse.up();await pg.waitForTimeout(100);
const r1=await pg.evaluate(()=>({est:fEst,h:num('fH'),txt:$('fmOut').innerText.replace(/\n/g,' ')}));console.log(JSON.stringify(r1),JSON.stringify(pos));
T(Math.abs(r1.est-30)<1.2,'sleep geeft ±30 ml: '+r1.est);
await pg.screenshot({path:'fm1.png'});
await pg.evaluate(()=>{$('fmSl').value=20;fmSl(20)});T(await pg.evaluate(()=>Math.abs(fEst-(20-4)*fmGeo().ar)<.05&&num('fH')===20),'schuif');
await pg.evaluate(()=>fmNudge(.5));T(await pg.evaluate(()=>num('fH')===20.5),'nudge');
// handmatige diameter + max
await pg.evaluate(()=>{$('fmD').value='25';$('fmMx').value='30';fmIn()});T(await pg.evaluate(()=>Math.abs(num('fC')-Math.PI*25)<.2&&num('fMax')===30),'handmatig Ø en max');
// liniaal-wrapper
await pg.evaluate(()=>{rl.b=[100,100+27*rlPx()];rl.a=[100,100+40*rlPx()];rlOpen();rlUse('d')});T(await pg.evaluate(()=>Math.abs(+$('fmD').value-27)<.2),'liniaal vult dialoog');await pg.evaluate(()=>rlClose());
// opslaan
await pg.evaluate(()=>{$('fName').value='';$('fPre').value='';fmSaveB()});T(await pg.evaluate(()=>bottles.some(x=>/Flesje Ø/.test(x.name))&&getComputedStyle($('fmDlg')).display==='none'),'flesje opgeslagen+gesloten');
// geen geometrie
await pg.evaluate(()=>{$('fD').value='';fFromD();fmOpen()});T(await pg.evaluate(()=>/Kies een flesje of vul/.test($('fmSvg').innerHTML)),'lege staat');
// foto
await pg.evaluate(()=>fmPhoto());await pg.waitForTimeout(500);T(await pg.evaluate(()=>$('phBox').style.display==='block'&&$('tab-calc').classList.contains('on')),'foto-methode geopend');
console.log(JSON.stringify(F),e.length?e:'NO ERRORS');await b.close()})();
