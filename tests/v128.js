const {chromium}=require('/opt/npm-tools/node_modules/playwright');
(async()=>{const b=await chromium.launch({executablePath:'/usr/bin/google-chrome',args:['--no-sandbox']});const pg=await (await b.newContext({viewport:{width:360,height:800}})).newPage();const e=[];pg.on('pageerror',x=>e.push(x.message));
await pg.goto('file://'+process.argv[2]);await pg.waitForTimeout(800);await pg.addStyleTag({content:'#bkBar,#undoBar{display:none!important}'});const F=[],T=(c,m)=>{if(!c)F.push(m)};const ev=(f,a)=>pg.evaluate(f,a);
const setup=n=>ev(n=>{saved.length=0;steep.length=0;liquids.length=0;const N=Date.now(),L=['A - Goed','B - Slecht','C - Neutraal','D - Extra'];
 for(let i=0;i<n;i++){const g=i%3===0,s=i%3===1,fl=[];if(g)fl.push({name:L[0],pct:4+i%3});if(s)fl.push({name:L[1],pct:3+i%2});fl.push({name:L[2],pct:2+(i%4)});if(i%2)fl.push({name:L[3],pct:1.5});
  saved.push({id:N+i,name:'Rec'+i,flavors:fl,targetMl:60,targetNic:3,targetVg:70});steep.push({id:N+100+i,name:'Rec'+i,start:N-i*864e5,days:7,rating:g?5:s?2:3})}
 saved.push({id:N+500,name:'NieuwGoed',flavors:[{name:L[0],pct:5},{name:L[2],pct:3}]},{id:N+501,name:'NieuwSlecht',flavors:[{name:L[1],pct:5},{name:L[2],pct:3}]},{id:N+502,name:'<b>Onbekend</b>',flavors:[{name:'Z - Nooit gezien',pct:6}]});
 switchTab('insights');try{spfRender()}catch{}; return spfData().length},n);
let n=await setup(12);await pg.waitForTimeout(300);
let r=await ev(()=>{const B=tmBuild();return{card:!!$('v86Tm'),n:B.n,ok:B.ok,eM:+B.eM.toFixed(2),eB:+B.eB.toFixed(2),txt:$('v86Out').textContent,goodHigh:(()=>{const g=tmPredict(B,[{name:'A - Goed',pct:5},{name:'C - Neutraal',pct:3}]).v,s=tmPredict(B,[{name:'B - Slecht',pct:5},{name:'C - Neutraal',pct:3}]).v;return[+g.toFixed(2),+s.toFixed(2)]})()}});
T(n===12&&r.card&&r.n===12&&r.ok&&r.eM<r.eB&&r.goodHigh[0]>r.goodHigh[1]+1&&r.goodHigh[0]<=5&&r.goodHigh[1]>=1,'model '+JSON.stringify(r).slice(0,600));
T(/Verhoogt je score/.test(r.txt)&&/A - Goed/.test(r.txt)&&/Verlaagt je score/.test(r.txt)&&/NieuwGoed/.test(r.txt)&&/NieuwSlecht/.test(r.txt)&&!/Onbekend/.test(r.txt.split('Onbeoordeelde')[1]||''),'uitleg/lijst '+r.txt.slice(0,700));
T(r.txt.indexOf('NieuwGoed')<r.txt.indexOf('NieuwSlecht'),'volgorde');
// huidige mix
r=await ev(()=>{$('v86Cur').click();const a=$('v86Res').textContent;return a});T(/Verwachte score|Zet eerst|Te weinig/.test(r),'huidige mix '+r);
// te weinig
await setup(5);r=await ev(()=>{tmDraw();return $('v86Out').textContent});T(/Te weinig gegevens/.test(r)&&!/Onbeoordeelde recepten/.test(r),'te weinig '+r.slice(0,200));
await setup(2);r=await ev(()=>{tmDraw();return $('v86Out').textContent});T(/Te weinig gegevens/.test(r),'n<3 '+r.slice(0,200));
r=await ev(()=>{saved.length=0;steep.length=0;tmDraw();return $('v86Out').textContent});T(/Te weinig gegevens/.test(r),'leeg '+r.slice(0,150));
// ruis: willekeurige scores → model mag niet beter lijken
r=await ev(()=>{const N=Date.now();saved.length=0;steep.length=0;let s=7;const rnd=()=>{s=(s*9301+49297)%233280;return s/233280};const L=['A','B','C','D','E','F'];for(let i=0;i<14;i++){const fl=[0,1,2].map(j=>({name:L[Math.floor(rnd()*6)]+i%2+j,pct:2+Math.floor(rnd()*4)}));saved.push({id:N+i,name:'Q'+i,flavors:fl});steep.push({id:N+99+i,name:'Q'+i,start:N,days:7,rating:1+Math.floor(rnd()*5)})}const B=tmBuild();tmDraw();return[B.ok,$('v86Out').textContent.includes('Onbeoordeelde')]});T(r[0]===r[1],'ruis: voorspellingen alleen als model ok '+r);
console.log(JSON.stringify(F),e.length?e:'');console.log(F.length||e.length?'FAIL':'NO ERRORS');await b.close()})();
