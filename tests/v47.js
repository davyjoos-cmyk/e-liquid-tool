const {chromium}=require('/opt/npm-tools/node_modules/playwright');
(async()=>{const b=await chromium.launch({executablePath:'/usr/bin/google-chrome',args:['--no-sandbox']});
const ctx=await b.newContext({viewport:{width:390,height:844},deviceScaleFactor:2,hasTouch:true});const pg=await ctx.newPage();const errs=[];pg.on('pageerror',e=>errs.push('PAGE '+e.message));pg.on('console',m=>m.type()==='error'&&errs.push(m.text()));
const now=Date.now(),D=864e5;const fl1=[{name:'Capella - Sweet Strawberry',pct:6},{name:'TPA - Bavarian Cream',pct:3}],fl2=[{name:'Inawera - Custard',pct:4},{name:'TPA - Peppermint',pct:2}];
const demo=[];for(let k=0;k<10;k++)demo.push({t:now-k*9*D,ml:60,cost:5,r:{name:k%2?'Fruit Cream':'Custard Mint',targetMl:60,flavors:k%2?fl1:fl2,blend:[]},g:0});
await pg.addInitScript(d=>{if(!localStorage.getItem('vape_log'))localStorage.setItem('vape_log',JSON.stringify(d));if(!localStorage.getItem('vape_steep_master'))localStorage.setItem('vape_steep_master',JSON.stringify([{id:1,name:'Fruit Cream',start:Date.now()-20*864e5,days:14,rating:5},{id:2,name:'Custard Mint',start:Date.now()-10*864e5,days:14,rating:2}]))},demo);
await pg.goto('file://'+process.argv[2]);await pg.waitForTimeout(400);
const ev=(n,f,a)=>pg.evaluate(f,a).catch(e=>{errs.push(n+': '+e.message.slice(0,170))});
// cmix + notes
await ev('cm',()=>{const i=inventory.findIndex(x=>/Peppermint/.test(x.name));setCmix(i,'fris',60);setCmix(i,'zoet',40);setInvF(i,'note','koel en scherp');setInvF(i,'str','hoog')});
console.log('catOf peppermint',await ev('c',()=>JSON.stringify(catOf('TPA - Peppermint'))));
// radar goal
await ev('calc',()=>{switchTab('calc');flavors=[{name:'Capella - Sweet Strawberry',pct:5}];renderFlavors();calculate()});
await ev('rt',()=>radToggle());
await ev('set',()=>{const svg=$('radar').querySelector('svg'),m=svg.getScreenCTM();const P=(i,r)=>{const a=-Math.PI/2+i*2*Math.PI/7;return[150+Math.cos(a)*92*r,128+Math.sin(a)*92*r]};const f=(i,r)=>{const[x,y]=P(i,r);const q=svg.createSVGPoint();q.x=x;q.y=y;const s=q.matrixTransform(m);radSet(s.x,s.y)};f(0,.3);f(1,.9);f(2,.1);f(3,.1);f(4,.9);f(5,.1);f(6,.1)});
console.log('radT',await ev('r',()=>JSON.stringify(radT)));
console.log('goal',await ev('g',()=>$('radGoal').innerText.replace(/\n/g,' | ').slice(0,330)));
await ev('rt2',()=>radToggle());
await pg.evaluate(()=>$('radar').scrollIntoView());await pg.screenshot({path:'v47_radar.png'});
// combo
await ev('cw',()=>{flavors=[{name:'TPA - Peppermint',pct:5},{name:'Capella - Sweet Strawberry',pct:4}];renderFlavors();calculate()});
console.log('combo',await ev('w',()=>$('radWarn').innerText.replace(/\n/g,' | ')));
// suggest tab
await ev('s',()=>switchTab('suggest'));
console.log('myTaste',await ev('m',()=>$('myTaste').innerText.replace(/\n/g,' | ').slice(0,300)));
console.log('buy',await ev('b',()=>$('buyAdv').innerText.replace(/\n/g,' | ').slice(0,360)));
await ev('t',()=>{tasteTog('fruit');tasteTog('romig');genGo(0)});
console.log('gen',await ev('g',()=>$('gen').innerText.replace(/\n/g,' | ').slice(0,300)));
await ev('gl',()=>genLoad());console.log('gen loaded',await ev('f',()=>$('recipeName').value+' '+JSON.stringify(flavors.map(f=>f.pct))));
await ev('s2',()=>{switchTab('suggest');tasteTog('*');tagTog('zomer')});
console.log('tag zomer:',await ev('n',()=>[...$('cook').querySelectorAll('.it b')].map(x=>x.textContent).join(' ; ')));
await ev('d',()=>{tagTog('zomer');cookDice()});console.log('dice loaded',await ev('f',()=>$('recipeName').value+' / tab '+document.querySelector('.pane.on').id));
await ev('sv',()=>{switchTab('saved');tagEd=0;renderSaved()});
console.log('saved tags',await ev('x',()=>$('saved').innerText.replace(/\n/g,' | ').slice(0,260)));
await ev('tt',()=>recTagTog(0,'ontbijt'));console.log('manual tags',await ev('x',()=>JSON.stringify(saved[0].tags)));
await pg.screenshot({path:'v47_saved.png'});
await ev('s3',()=>switchTab('suggest'));await pg.evaluate(()=>window.scrollTo(0,0));await pg.screenshot({path:'v47_sug.png'});
console.log(errs.length?errs.join('\n'):'NO ERRORS');await b.close()})();
