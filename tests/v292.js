const {chromium}=require('/opt/npm-tools/node_modules/playwright');
(async()=>{const b=await chromium.launch({executablePath:'/usr/bin/google-chrome',args:['--no-sandbox']});
const p=await b.newPage({viewport:{width:393,height:800}});const errs=[],calls=[];p.on('pageerror',e=>errs.push(e.message));
let mode='ok';
await p.route('https://api.anthropic.com/**',async rt=>{const rq=rt.request();const h=rq.headers(),bd=JSON.parse(rq.postData()||'{}');calls.push({h,bd});
 const cors={'access-control-allow-origin':'*','access-control-allow-headers':'*','access-control-allow-methods':'*'};
 if(rq.method()==='OPTIONS')return rt.fulfill({status:204,headers:cors});
 if(mode==='401')return rt.fulfill({status:401,headers:cors,contentType:'application/json',body:'{"error":{"message":"bad"}}'});
 if(mode==='web400'&&bd.tools)return rt.fulfill({status:400,headers:cors,contentType:'application/json',body:'{"error":{"message":"web search not enabled"}}'});
 const txt=bd.messages[0].content.includes('OK')?'OK':'Hier is het: ```json\n{"a":[1,2],"b":"x"}\n``` klaar';
 rt.fulfill({status:200,headers:cors,contentType:'application/json',body:JSON.stringify({content:[{type:'text',text:txt}],usage:{input_tokens:1000,output_tokens:500,server_tool_use:{web_search_requests:bd.tools?2:0}}})})});
await p.goto('file://'+process.argv[2]);await p.waitForTimeout(1200);
const R={};
// zonder sleutel: oude kopieer/plak-venster
R.noKey=await p.evaluate(async()=>{const pr=gText('Test',{json:true}).catch(()=>{});await new Promise(r=>setTimeout(r,200));const d=!!$('gDlg');if($('gNo'))$('gNo').click();await pr;return d});
// sleutel instellen via de knop
await p.evaluate(()=>{$('cqKey').value='sk-ant-TESTKEY';$('cqModel').value='claude-sonnet-5-5';$('cqWeb').checked=true;cqSave()});
R.stored=await p.evaluate(()=>localStorage.getItem('vape_akey')==='sk-ant-TESTKEY'&&load('vape_amodel')==='claude-sonnet-5-5');
R.badKey=await p.evaluate(()=>{$('cqKey').value='AIzaNOPE';cqSave();const ok=localStorage.getItem('vape_akey')==='sk-ant-TESTKEY';$('cqKey').value='sk-ant-TESTKEY';return ok});
// JSON-opdracht gaat rechtstreeks, geen venster
R.json=await p.evaluate(async()=>{const j=await gText('Geef iets',{json:true});return{j,dlg:!!$('gDlg')}});
const c1=calls.filter(c=>c.bd.model).slice(-1)[0];
R.hdr=c1&&c1.h['x-api-key']==='sk-ant-TESTKEY'&&c1.h['anthropic-version']==='2023-06-01'&&c1.h['anthropic-dangerous-direct-browser-access']==='true';
R.model=c1&&c1.bd.model==='claude-sonnet-5-5';R.sys=c1&&/hobbyist/.test(c1.bd.system);R.noTools=c1&&!c1.bd.tools;
// opzoek-opdracht met internet
R.web=await p.evaluate(async()=>{await gText(G_SEARCH+'Zoek iets',{json:true});return 1});
const c2=calls.filter(c=>c.bd.model).slice(-1)[0];R.tools=c2&&c2.bd.tools&&c2.bd.tools[0].name==='web_search';
// web-zoeken niet beschikbaar -> opnieuw zonder
mode='web400';const before=calls.length;
R.retry=await p.evaluate(async()=>{const j=await gText(G_SEARCH+'Zoek nog iets',{json:true});return j&&j.b==='x'});R.retryCalls=calls.length-before;
// platte tekst
mode='ok';R.txt=await p.evaluate(async()=>{const t=await gText('Schrijf',{});return t});
// foto-opdracht blijft kopieer/plak
R.photo=await p.evaluate(async()=>{try{tourClose()}catch{}const pr=gText('Foto',{json:true,photo:true}).catch(()=>{});await new Promise(r=>setTimeout(r,200));const d=!!$('cqPh')&&!$('gDlg');if($('cqPhX'))$('cqPhX').click();await pr;return d});
// 401 -> terugval op venster
mode='401';R.fallback=await p.evaluate(async()=>{const pr=gText('Test',{json:true}).catch(()=>{});await new Promise(r=>setTimeout(r,500));const d=!!$('gDlg');if($('gNo'))$('gNo').click();await pr;return d});
// verbruik en back-up
mode='ok';R.use=await p.evaluate(()=>{const s=load('vape_ause');return s})
R.backup=await p.evaluate(()=>{const a=JSON.stringify(lsAll()),b=JSON.stringify(backupSettings());return{ls:/sk-ant-TESTKEY/.test(a),bs:/sk-ant-TESTKEY/.test(b)}});
let n=0;const ok=(c,m)=>{if(!c){console.log('FAIL',m,JSON.stringify(R));n++}};
ok(R.noKey,'zonder sleutel: oud venster');ok(R.stored,'sleutel en model bewaard');ok(R.badKey,'sleutel zonder sk-ant- geweigerd');
ok(R.json.j&&R.json.j.b==='x'&&!R.json.dlg,'json rechtstreeks');ok(R.hdr,'headers');ok(R.model,'model');ok(R.sys,'systeemprompt');ok(R.noTools,'geen internet bij gewone opdracht');
ok(R.tools,'internet bij opzoek-opdracht');ok(R.retry&&R.retryCalls===2,'terugval zonder internet bij 400');ok(R.txt==='{"a":[1,2],"b":"x"}'||/"b"/.test(R.txt),'platte tekst');
ok(R.photo,'foto-opdracht toont fotoscherm');ok(R.fallback,'terugval bij 401');
ok(R.use&&R.use.n>=4&&R.use.w>=2&&R.use.usd>0,'verbruik geteld');ok(!R.backup.ls&&!R.backup.bs,'sleutel niet in back-up');ok(!errs.length,'fouten '+errs.join(';'));
console.log(n?'FOUT':'ALLES OK');await b.close();process.exit(n?1:0)})();
