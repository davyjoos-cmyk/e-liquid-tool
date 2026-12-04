const {chromium}=require('/opt/npm-tools/node_modules/playwright');
(async()=>{const b=await chromium.launch({executablePath:'/usr/bin/google-chrome',args:['--no-sandbox']});const pg=await (await b.newContext({viewport:{width:390,height:800}})).newPage();const e=[];pg.on('pageerror',x=>e.push(x.message));
await pg.goto('file://'+process.argv[2]);await pg.waitForTimeout(800);const F=[];
const n=await pg.evaluate(async()=>{const names=[];window.outFile=async(n)=>{names.push(n)};window.saveFile=async(n)=>{names.push(n)};exportBackup();await new Promise(r=>setTimeout(r,1100));exportBackup();return names});
if(n.length!==2||n[0]===n[1]||!/^vape_lab_backup_\d{4}-\d\d-\d\d_\d\d-\d\d-\d\d\.json$/.test(n[0]))F.push('namen '+JSON.stringify(n));
console.log(JSON.stringify(F),e.length?e:'NO ERRORS');await b.close()})();
