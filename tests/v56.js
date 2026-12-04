const {chromium}=require('/opt/npm-tools/node_modules/playwright');
(async()=>{const b=await chromium.launch({executablePath:'/usr/bin/google-chrome',args:['--no-sandbox']});
const pg=await (await b.newContext()).newPage();const e=[];pg.on('pageerror',x=>e.push(x.message));
await pg.goto('file://'+process.argv[2]);await pg.waitForTimeout(500);
const r=await pg.evaluate(async()=>{
 localStorage.setItem('vape_lastbackup',String(Date.now()-2*864e5));localStorage.setItem('vape_chg','0');
 saved.push({name:'t',ings:[]});store('vape_saved_recipes',saved);
 const c1=+localStorage.vape_chg;bkCheck();const quiet=$('bkBar').style.display!=='flex';
 localStorage.setItem('vape_chg','9');bkCheck();const many=$('bkBar').style.display==='flex'&&$('bkBar').textContent.includes('9 wijzigingen');
 $('bkBar').style.display='none';markBackup();const reset=localStorage.vape_chg==='0';
 await persistAsk(true);await new Promise(r=>setTimeout(r,500));const st=$('stSt').textContent;
 localStorage.setItem('vape_lastbackup','1');$('bkBar').style.display='none';bkCheck();const old=$('bkBar').textContent.includes('7 dagen');
 return {c1,quiet,many,reset,old,st}});
console.log(JSON.stringify(r),e.join('|')||'NO ERRORS');await b.close()})();
