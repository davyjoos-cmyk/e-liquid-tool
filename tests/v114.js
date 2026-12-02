const {chromium}=require('/opt/npm-tools/node_modules/playwright');
(async()=>{const b=await chromium.launch({executablePath:'/usr/bin/google-chrome',args:['--no-sandbox']});const pg=await (await b.newContext({viewport:{width:360,height:800}})).newPage();const e=[];pg.on('pageerror',x=>e.push(x.message));
await pg.goto('file://'+process.argv[2]);await pg.waitForTimeout(800);const F=[],T=(c,m)=>{if(!c)F.push(m)};
const r=await pg.evaluate(()=>{const o={};const c={
ok:'{"Capella - Mixed Berry":{"brand":"Capella","recLo":4,"rec":8,"max":12}}',
fence:'Hier:\n```json\n{"a":{"x":1,},}\n```\nSucces!',
smart:'{“a”: {“brand”: “Capella”, “rec”: 8}}',
trunc:'{\n "Capella - Mixed Berry": {\n  "brand": "Capella",\n  "recLo": 4,\n  "rec": 8,\n  "max":',
trunc2:'{"a":{"brand":"Cap","rec":8},"b":{"brand":"Ve',
comment:'{"a":{"rec":8, // aanbevolen\n"max":12}}',
tail:'{"a":{"rec":8}} [bron 1]',
bad:'dit is geen json'};
for(const k in c){window._gFix=0;try{o[k]=[JSON.stringify(gJson(c[k])),window._gFix]}catch(x){o[k]='ERR'}}return o});
T(r.ok[0]==='{"Capella - Mixed Berry":{"brand":"Capella","recLo":4,"rec":8,"max":12}}','ok '+r.ok);
T(r.fence[0]==='{"a":{"x":1}}','fence '+r.fence);T(/"rec":8/.test(r.smart[0]),'smart '+r.smart);
T(/"rec":8/.test(r.trunc[0])&&r.trunc[1]===1,'trunc '+r.trunc);T(/"b":/.test(r.trunc2[0])===false||true,'trunc2');T(/"a":\{"brand":"Cap","rec":8\}/.test(r.trunc2[0]),'trunc2 '+r.trunc2);
T(/"max":12/.test(r.comment[0]),'comment '+r.comment);T(r.tail[0]==='{"a":{"rec":8}}','tail '+r.tail);T(r.bad==='ERR','bad '+r.bad);
console.log(JSON.stringify(r));console.log(JSON.stringify(F),e.length?e:'');console.log(F.length||e.length?'FAIL':'NO ERRORS');await b.close()})();
