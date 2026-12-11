const {chromium}=require('/opt/npm-tools/node_modules/playwright');
(async()=>{const b=await chromium.launch({executablePath:'/usr/bin/google-chrome'});let bad=0;const ok=(c,m)=>{if(!c){bad++;console.log('FAIL',m)}};
const errs=[];const p=await (await b.newContext({viewport:{width:393,height:873}})).newPage();p.on('pageerror',e=>errs.push(e.message));
await p.goto('file://'+process.argv[2]);await p.waitForTimeout(2500);const E=(f,a)=>p.evaluate(f,a);
await E(()=>{NAT._ok=true;inventory.length=0;inventory.push({id:1,name:'TPA - Sweet Strawberry',ml:10});store('vape_inv_master',inventory);switchTab('inv');cmInit()});
ok(await E(()=>/Verbindingstest/.test($('cmCard').textContent)),'knop aanwezig');
// probe: mock plugin
await E(()=>{window.PC=[];NAT.c.CapacitorHttp={request:async o=>{PC.push(o);if(/example/.test(o.url))return{status:200,headers:{Server:'ECS'},data:'<html><title>Example</title><body>Example Domain</body></html>'};if(/flavor\//.test(o.url))return new Promise(()=>{});return{status:403,headers:{server:'cloudflare','cf-mitigated':'challenge'},data:'<html><title>Just a moment...</title></html>'}}}});
await E(()=>{window.setTimeout0=0});
// korte time-out via vervangen setTimeout is lastig; test alleen de eerste twee en stop dan
const pr=E(()=>cmProbe());await p.waitForTimeout(1500);await E(()=>cmStop());await Promise.race([pr,p.waitForTimeout(1000)]);
const r=await E(()=>({log:CMD.log.join('|'),c:PC.map(o=>o.url),to:PC[0]&&PC[0].readTimeout,ua:PC[0]&&PC[0].headers['User-Agent']}));console.log(JSON.stringify(r).slice(0,600));
ok(/example\.com\/ → HTTP 200/.test(r.log),'voorbeeldsite gelogd met status');ok(/HTTP 403/.test(r.log)&&/cloudflare/.test(r.log)&&/cf-mitigated challenge/.test(r.log),'blokkade met server en cf-mitigated zichtbaar');
ok(r.to===30000,'native time-out meegegeven');
// cmGet geeft nu headers en time-outs door
await E(()=>{window.G=null;window.natGet=async(u,o)=>{G=o;return '<html><body>x</body></html>'}});await E(()=>cmGet('https://alltheflavors.com/flavor/x','t'));
ok(await E(()=>G&&G.t&&G.t.readTimeout===30000&&G.h.Referer==='https://alltheflavors.com/'),'browserachtige headers en time-outs');
ok(errs.length===0,'geen JS-fouten: '+errs.join(' | '));
console.log(bad?bad+' FOUT(EN)':'ALLES OK');await b.close();process.exit(bad?1:0)})();
