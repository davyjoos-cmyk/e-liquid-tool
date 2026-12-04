const {chromium}=require('/opt/npm-tools/node_modules/playwright');
(async()=>{const b=await chromium.launch({executablePath:'/usr/bin/google-chrome',args:['--no-sandbox','--use-fake-device-for-media-stream','--use-fake-ui-for-media-stream']});
const ctx=await b.newContext({viewport:{width:360,height:780},hasTouch:true,permissions:['camera']});const pg=await ctx.newPage();const e=[];pg.on('pageerror',x=>e.push(x.message));pg.on('console',m=>{if(m.type()==='error')e.push('console:'+m.text())});
await pg.goto('file://'+process.argv[2]);await pg.waitForTimeout(500);
await pg.evaluate(()=>switchTab('fles'));
const F=[];const T=(c,m)=>{if(!c)F.push(m)};
// kalibratie
let r=await pg.evaluate(()=>{rlSet(6.5);const a=rlPx();rlSet(6.5);$('rlRef').value='24.25';rlCalDraw();return[a,$('rlVal').textContent,$('rlBar').style.width,localStorage.vape_pxmm]});
T(r[0]===6.5&&r[2]==='157.6px'&&r[3]==='6.5','kalibratie '+JSON.stringify(r));
// liniaal openen en slepen
await pg.evaluate(()=>{rlOpen()});
r=await pg.evaluate(()=>({a:rl.a.slice(),b:rl.b.slice(),W:innerWidth,H:innerHeight,vis:$('rlOv').style.display}));
T(r.vis==='block','overlay open');
const px=6.5;
// zet a op bekende afstand via echte muis: sleep a[1] naar a[0]+40mm
await pg.mouse.move(100,r.a[1]);await pg.mouse.down();await pg.mouse.move(100,r.a[0]+40*px,{steps:5});await pg.mouse.up();
await pg.mouse.move(r.b[1],300);await pg.mouse.down();await pg.mouse.move(r.b[0]+30*px,300,{steps:5});await pg.mouse.up();
r=await pg.evaluate(()=>rlVals());T(Math.abs(r.h-40)<.3&&Math.abs(r.w-30)<.3,'slepen '+JSON.stringify(r));
r=await pg.evaluate(()=>{rlUse('d');rlUse('h');return[$('fD').value,$('fC').value,$('fH').value,fEst]});
T(Math.abs(r[0]-30)<.3&&Math.abs(r[1]-Math.PI*r[0])<.6&&Math.abs(r[2]-40)<.3&&r[3]>0,'overnemen '+JSON.stringify(r));
await pg.evaluate(()=>rlClose());T(await pg.evaluate(()=>$('rlOv').style.display==='none'&&document.body.style.overflow===''),'sluiten');
// foto: synthetisch beeld, referentie 200px = 85.6mm, flesje 90px breed (=38.52mm), hoogte 250px (=107 mm)
const mk=(ang)=>`(()=>{const c=document.createElement('canvas');c.width=800;c.height=600;const x=c.getContext('2d');x.fillStyle='#ddd';x.fillRect(0,0,800,600);x.fillStyle='#c33';x.fillRect(80,60,200,120);x.fillStyle='#36c';x.fillRect(400,120,90,380);x.fillStyle='#fc3';x.fillRect(400,250,90,250);return c})()`;
r=await pg.evaluate((s)=>{phToggle();phSet(eval(s));return[ph.w,ph.h,$('phWork').style.display,$('phGuide').textContent]},mk());
T(r[0]===800&&r[2]==='block'&&r[3].includes('①'),'foto laden '+JSON.stringify(r));
// klik echt op canvas
const bb=await (await pg.$('#phCv')).boundingBox();const k=bb.width/800;
await pg.evaluate(()=>$('phCv').scrollIntoView({block:'center',behavior:'instant'}));await pg.waitForTimeout(500);const bb2=await (await pg.$('#phCv')).boundingBox();
const clk=async(x,y)=>{await pg.mouse.move(bb2.x+x*k,bb2.y+y*k);await pg.mouse.down();await pg.mouse.up()};
await clk(80,100);await clk(280,100);await clk(400,300);await clk(490,300);await clk(445,500);await clk(445,250);
r=await pg.evaluate(()=>{const v=phVals();return{n:ph.p.length,v,g:$('phGuide').textContent,res:$('phRes').textContent}});
T(r.n===6&&Math.abs(r.v.d-38.52)<.8&&Math.abs(r.v.h-107)<1.5,'meting '+JSON.stringify(r.v));T(r.g.includes('Alle punten')&&r.res.includes('Diameter')&&r.res.includes('ml'),'resultaat tekst');
// kanteling: roteer alle flespunten 20 graden rond 445,300 -> zelfde uitkomst
r=await pg.evaluate(()=>{const a=20*Math.PI/180,c=[445,300],R=q=>[c[0]+(q[0]-c[0])*Math.cos(a)-(q[1]-c[1])*Math.sin(a),c[1]+(q[0]-c[0])*Math.sin(a)+(q[1]-c[1])*Math.cos(a)];const o=ph.p.slice();ph.p=[o[0],o[1],R(o[2]),R(o[3]),R(o[4]),R(o[5])];const v=phVals();ph.p=o;return v});
T(Math.abs(r.d-38.52)<.1&&Math.abs(r.h-107)<.5,'kanteling '+JSON.stringify(r));
// slepen van punt met loep
await pg.mouse.move(bb2.x+445*k,bb2.y+250*k);await pg.mouse.down();await pg.mouse.move(bb2.x+445*k,bb2.y+150*k,{steps:4});
T(await pg.evaluate(()=>ph.drag===5),'drag actief');await pg.mouse.up();
r=await pg.evaluate(()=>phVals().h);T(Math.abs(r-(350/200*85.6))<1.5,'punt verslepen '+r);
// overnemen
await pg.evaluate((s)=>{phSet(eval(s))},mk());await pg.waitForTimeout(300);await clk(80,100);await clk(280,100);await clk(400,300);await clk(490,300);await clk(445,500);await clk(445,250);
r=await pg.evaluate(()=>{phUse();return[$('fD').value,$('fH').value,fEst]});T(Math.abs(r[0]-38.5)<.8&&Math.abs(r[1]-107)<1.5&&r[2]>50,'overnemen foto '+JSON.stringify(r));
// ongeldige referentie
r=await pg.evaluate(()=>{$('phRefMm').value='';phCalc();const a=phVals();$('phRefMm').value='85.6';phReset();phUse();return a});T(r===null,'lege referentie');
// bestand via input
const png=await pg.evaluate(()=>{const c=document.createElement('canvas');c.width=400;c.height=300;c.getContext('2d').fillRect(0,0,400,300);return c.toDataURL('image/png').split(',')[1]});
await pg.setInputFiles('#phFile',{name:'t.png',mimeType:'image/png',buffer:Buffer.from(png,'base64')});await pg.waitForTimeout(500);
T(await pg.evaluate(()=>ph.w===400&&ph.h===300&&ph.p.length===0),'bestand laden');
// live camera met nepcamera
await pg.evaluate(()=>phLive());await pg.waitForTimeout(1500);
r=await pg.evaluate(()=>({box:$('phLiveBox').style.display,vw:$('phVid').videoWidth}));
if(r.box==='block'&&r.vw>0){await pg.evaluate(()=>phSnap());r=await pg.evaluate(()=>({w:ph.w,box:$('phLiveBox').style.display,st:ph.stream}));T(r.w>0&&r.box==='none'&&!r.st,'snapshot '+JSON.stringify(r))}else T(false,'live camera niet gestart '+JSON.stringify(r));
// zonder camera-API: geen crash
r=await pg.evaluate(async()=>{const o=navigator.mediaDevices;Object.defineProperty(navigator,'mediaDevices',{value:undefined,configurable:true});await phLive();Object.defineProperty(navigator,'mediaDevices',{value:o,configurable:true});return $('phLiveBox').style.display});T(r==='none','zonder camera');
// overflow 360
r=await pg.evaluate(()=>{$('phBox').style.display='block';document.querySelector('#msCard details').open=true;const vw=innerWidth,ov=[];document.querySelectorAll('#msCard *').forEach(x=>{const q=x.getBoundingClientRect();if(q.width&&q.right>vw+1)ov.push(x.tagName+'#'+x.id+'.'+x.className)});return ov});T(!r.length,'overflow '+r.slice(0,4));
console.log(JSON.stringify({FAIL:F.length?F:undefined}));console.log(e.join('|')||'NO ERRORS');
await pg.evaluate(()=>{phReset();$('msCard').scrollIntoView()});await pg.screenshot({path:'/tmp/meet.png'});await b.close()})();
