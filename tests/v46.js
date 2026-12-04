const {chromium}=require('/opt/npm-tools/node_modules/playwright');
(async()=>{const b=await chromium.launch({executablePath:'/usr/bin/google-chrome',args:['--no-sandbox']});
const pg=await (await b.newContext({viewport:{width:390,height:844},deviceScaleFactor:2,hasTouch:true})).newPage();const errs=[];pg.on('pageerror',e=>errs.push('PAGE '+e.message));pg.on('console',m=>m.type()==='error'&&errs.push(m.text()));
await pg.goto('file://'+process.argv[2]);await pg.waitForTimeout(400);
const ev=(n,f,a)=>pg.evaluate(f,a).catch(e=>{errs.push(n+': '+e.message.slice(0,160))});
await ev('s',()=>switchTab('suggest'));
const names=()=>ev('n',()=>[...$('cook').querySelectorAll('.it b')].map(x=>x.textContent).join(' ; ')+' || presets: '+[...$('suggestions').querySelectorAll('.it b')].map(x=>x.textContent).join(' ; '));
console.log('geen filter:',await names());
for(const k of ['fris','tabak','fruit']){await ev('t',k=>tasteTog(k),k);console.log(k+':',await names());await ev('c',k=>tasteTog(k),k)}
await ev('t2',()=>{tasteTog('fruit');tasteTog('romig')});console.log('fruit+romig:',await names());
await pg.evaluate(()=>window.scrollTo(0,0));await pg.screenshot({path:'v46.png'});
await ev('w',()=>tasteTog('*'));console.log('na wis:',await ev('x',()=>tasteSel.size));
console.log(errs.length?errs.join('\n'):'NO ERRORS');await b.close()})();
