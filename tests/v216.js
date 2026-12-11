const {chromium}=require('/opt/npm-tools/node_modules/playwright');
(async()=>{const b=await chromium.launch({executablePath:'/usr/bin/google-chrome'});let bad=0;const ok=(c,m)=>{if(!c){bad++;console.log('FAIL',m)}};
for(const [f,crash] of [[process.argv[2],false],[process.argv[3]||'',true]]){if(!f)continue;
 const p=await (await b.newContext({viewport:{width:393,height:873}})).newPage();await p.goto('file://'+f);await p.waitForTimeout(3200);
 const r=await p.evaluate(()=>({n:document.querySelectorAll('#nav button').length,ban:!!document.getElementById('bootErr'),txt:(document.getElementById('bootErr')||{}).textContent||''}));console.log(crash?'met fout:':'normaal:',JSON.stringify(r).slice(0,300));
 if(crash){ok(r.n>=13,'balk hersteld ondanks fout (knoppen '+r.n+')');ok(r.ban&&/Fout bij het opstarten/.test(r.txt),'foutmelding zichtbaar')}else{ok(r.n>=13&&!r.ban,'normaal: geen melding')}
 await p.close()}
console.log(bad?bad+' FOUT(EN)':'ALLES OK');await b.close();process.exit(bad?1:0)})();
