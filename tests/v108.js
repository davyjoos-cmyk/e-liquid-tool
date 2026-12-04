const {chromium}=require('/opt/npm-tools/node_modules/playwright');
(async()=>{const b=await chromium.launch({executablePath:'/usr/bin/google-chrome',args:['--no-sandbox']});const pg=await (await b.newContext({viewport:{width:360,height:800}})).newPage();const e=[];pg.on('pageerror',x=>e.push(x.message));pg.on('console',m=>{if(m.type()==='error')e.push('console:'+m.text())});
await pg.goto('file://'+process.argv[2]);await pg.waitForTimeout(800);await pg.addStyleTag({content:'#bkBar,#undoBar{display:none!important}'});const F=[],T=(c,m)=>{if(!c)F.push(m)};
await pg.evaluate(()=>{devs.length=0;podinv.length=0;devs.push({id:11,name:'Wenax A',type:'Pod',w:0,ohm:0,pods:[{t:Date.now()}]},{id:12,name:'Wenax B',type:'Pod',w:0,ohm:0,pods:[{t:Date.now()}]});podinv.push({id:21,name:'M2 pod 0,8',qty:5,min:2,price:3,dv:[12]});switchTab('today');podRender()});await pg.waitForTimeout(300);
T(await pg.evaluate(()=>/Gebruikt in toestel/.test($('piBody').textContent)&&/Wenax A/.test($('piBody').textContent)&&/Wenax B/.test($('piBody').textContent)),'koppel-UI zichtbaar met beide toestellen');
await pg.evaluate(()=>{const c=[...document.querySelectorAll('#piBody input.cbx')];c[0].checked=true;c[0].dispatchEvent(new Event('change'))});await pg.waitForTimeout(200);
const r=await pg.evaluate(()=>({a:devs[0].podType,dv:podinv[0].dv.map(String),txt:$('piBody').textContent.includes('Gebruikt in: Wenax A'),ls:JSON.parse(localStorage.getItem('vape_devs'))[0].podType,hw:hwItems().find(i=>i.cat==='pod').sub}));
T(String(r.a)==='21'&&r.dv.includes('11')&&r.txt&&String(r.ls)==='21'&&/Wenax A/.test(r.hw),'gekoppeld '+JSON.stringify(r));
await pg.evaluate(()=>{const c=[...document.querySelectorAll('#piBody input.cbx')];c[0].checked=false;c[0].dispatchEvent(new Event('change'))});await pg.waitForTimeout(200);
T(await pg.evaluate(()=>!devs[0].podType&&/Nog aan geen toestel gekoppeld/.test($('piBody').textContent)),'ontkoppelen');
// vervangen verlaagt voorraad
await pg.evaluate(()=>{const c=[...document.querySelectorAll('#piBody input.cbx')];c[1].checked=true;c[1].dispatchEvent(new Event('change'))});await pg.waitForTimeout(150);
T(await pg.evaluate(()=>String(devs[1].podType)==='21'&&podinv[0].qty===5),'tweede toestel gekoppeld');
T(await pg.evaluate(()=>document.documentElement.scrollWidth<=360),'geen overflow');
console.log(JSON.stringify(F),e.length?e:'NO ERRORS');await b.close()})();
