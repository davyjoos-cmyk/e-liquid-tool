const {chromium}=require('/opt/npm-tools/node_modules/playwright');
(async()=>{const b=await chromium.launch({executablePath:'/usr/bin/google-chrome',args:['--no-sandbox']});
const pg=await (await b.newContext({viewport:{width:390,height:844},deviceScaleFactor:2,hasTouch:true})).newPage();const errs=[];pg.on('pageerror',e=>errs.push('PAGE '+e.message));pg.on('console',m=>m.type()==='error'&&errs.push(m.text()));
await pg.goto('file://'+process.argv[2]);await pg.waitForTimeout(400);
const ev=(n,f,a)=>pg.evaluate(f,a).catch(e=>{errs.push(n+': '+e.message.slice(0,150))});
// 4: calc bottle
console.log('cb opts',await ev('cb',()=>[...$('cbSel').options].map(o=>o.text).join(' | ')));
console.log('cb apply',await ev('cb2',()=>{$('cbSel').value='cg30';$('cbFill').value='90';cbApply();return $('targetMl').value+' / '+$('cbNote').textContent}));
await ev('r',()=>{$('cbSel').value='';cbApply();$('targetMl').value=60;calculate()});
// 7: fix
await ev('ls',()=>labStart());await pg.waitForTimeout(500);
console.log('steps',await ev('s',()=>LB.steps.map(s=>s.name.slice(0,14)+' '+s.ml.toFixed(2)+(s.f?'*':'')).join(' ; ')));
await ev('go',()=>{labGo(1)});await ev('tg',()=>labFixToggle());await ev('v',()=>{LB.fix.v='4.5';labFixRender()});
await pg.waitForTimeout(300);console.log('fix panel',await ev('p',()=>$('labFix').innerText.replace(/\n/g,' | ').slice(0,500)));
await pg.screenshot({path:'lab_fix.png'});
await ev('A',()=>labFixApply('A'));console.log('after A',await ev('a',()=>{const c=labComp(LB.steps);return LB.i+' '+LB.steps.map(s=>s.ml.toFixed(2)).join(',')+' | tot '+LB.tot.toFixed(2)+' '+c.ar.toFixed(2)+'%'}));
await ev('cl',()=>labClose());
await ev('ls2',()=>labStart());await ev('go2',()=>{labGo(1);labFixToggle();LB.fix.v='4.5';labFixApply('B')});
console.log('after B',await ev('b',()=>{const c=labComp(LB.steps);return LB.steps.map(s=>s.name.slice(0,10)+' '+s.ml.toFixed(2)).join(' ; ')+' | tot '+LB.tot.toFixed(2)+' ar '+c.ar.toFixed(2)+'% nic '+c.nic.toFixed(2)}));
await ev('cl2',()=>labClose());
// 2+5: fles
await ev('tab',()=>{switchTab('fles');$('fCG').value='cg120';fCG();$('fH').value=40;fCalc();$('fG').value=150;fCalc()});
console.log('est',await ev('e',()=>fEst.toFixed(1)));
await ev('m1',()=>{measLog()});
await ev('tu',()=>{$('fTarget').value=80;fCalc();fTopUp()});await pg.waitForTimeout(500);
console.log('topup step',await ev('t',()=>$('labBody').innerText.replace(/\n/g,' | ').slice(0,160)));
await ev('g',()=>labUnit('g'));console.log('gram',await ev('t',()=>$('labBody').innerText.replace(/\n/g,' | ').slice(0,200)));
await pg.screenshot({path:'lab_top.png'});
await ev('end',()=>{labGo(1);labDeduct()});
console.log('meas',await ev('m',()=>JSON.stringify(meas.map(m=>[m.name,m.ml,m.r]))));
await ev('cl3',()=>labClose());await ev('tab2',()=>{switchTab('fles');meas.push({t:Date.now()+864e5*2,key:meas[0].key,name:meas[0].name,ml:70,r:0});renderUse()});
console.log('use',await ev('u',()=>$('fUse').innerText.replace(/\n/g,' | ').slice(0,260)));
await pg.evaluate(()=>$('fUse').scrollIntoView());await pg.screenshot({path:'use.png'});
console.log(errs.length?errs.join('\n'):'NO ERRORS');await b.close()})();
