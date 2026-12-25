const {chromium}=require('/opt/npm-tools/node_modules/playwright');
(async()=>{const b=await chromium.launch({executablePath:'/usr/bin/google-chrome',args:['--no-sandbox']});
const p=await b.newPage({viewport:{width:393,height:800}});const errs=[],calls=[];p.on('pageerror',e=>errs.push(e.message));
await p.route('https://api.anthropic.com/**',async rt=>{const rq=rt.request();const cors={'access-control-allow-origin':'*','access-control-allow-headers':'*','access-control-allow-methods':'*'};
 if(rq.method()==='OPTIONS')return rt.fulfill({status:204,headers:cors});calls.push(JSON.parse(rq.postData()||'{}'));
 rt.fulfill({status:200,headers:cors,contentType:'application/json',body:JSON.stringify({content:[{type:'text',text:'{"merk":"X","naam":"Y"}'}],usage:{input_tokens:900,output_tokens:60}})})});
await p.goto('file://'+process.argv[2]);await p.waitForTimeout(1500);await p.evaluate(()=>{try{tourClose()}catch{}});
const png=Buffer.from('iVBORw0KGgoAAAANSUhEUgAAAAIAAAACCAYAAABytg0kAAAAFUlEQVR4nGP8z8Dwn4EIwESMolGFxCsEAN/uAgwmyvBEAAAAAElFTkSuQmCC','base64');
const R={};
R.before=await p.evaluate(()=>{const c=document.querySelector('#gCard .ct');return{t:c&&c.textContent,n:(document.querySelector('#gCard .note')||{}).textContent||''}});
await p.evaluate(()=>{$('cqKey').value='sk-ant-TESTKEY';cqSave()});await p.waitForTimeout(400);
R.after=await p.evaluate(()=>{const c=document.querySelector('#gCard .ct');const keep=[...document.querySelectorAll('[data-keepgem] .ct')].map(x=>x.textContent.trim());return{t:c&&c.textContent,n:(document.querySelector('#gCard .note')||{}).textContent||'',keep,mg:(document.querySelector('#mgAI2 .mgbar')||{textContent:''}).textContent,left:(document.body.innerText.match(/Gemini/g)||[]).length}});
// toast
R.toast=await p.evaluate(async()=>{toast('⏳ Gemini zoekt gegevens…');await new Promise(r=>setTimeout(r,150));const a=$('toast').textContent;toast('❌ Gemini: kapot');await new Promise(r=>setTimeout(r,150));return[a,$('toast').textContent]});
// foto
const pr=p.evaluate(()=>gText('Lees het etiket op de foto.',{json:true,photo:true}));
await p.waitForSelector('#cqPh2',{state:'attached'});await p.setInputFiles('#cqPh2',[{name:'a.png',mimeType:'image/png',buffer:png}]);
R.photo=await pr;const c=calls[calls.length-1];const m=c&&c.messages[0].content;R.img=Array.isArray(m)&&m[0].type==='image'&&m[0].source.media_type==='image/jpeg'&&m[0].source.data.length>20&&m[1].type==='text';
R.dlgGone=await p.evaluate(()=>!$('cqPh'));
// annuleren
const pc=p.evaluate(()=>gText('x',{json:true,photo:true}).then(()=>'ok',e=>e.message));
await p.waitForSelector('#cqPhX');await p.evaluate(()=>$('cqPhX').click());R.cancel=await pc;
// sleutel weg: namen terug
await p.evaluate(()=>cqDel());await p.waitForTimeout(300);
R.back=await p.evaluate(()=>{const c=document.querySelector('#gCard .ct');return{t:c&&c.textContent,n:(document.querySelector('#gCard .note')||{}).textContent||''}});
let n=0;const ok=(c,m)=>{if(!c){console.log('FAIL',m,JSON.stringify(R));n++}};
ok(/Gemini/.test(R.before.t)&&/Geen sleutel nodig/.test(R.before.n),'zonder sleutel: Gemini-namen');
ok(/Claude/.test(R.after.t)&&!/Gemini/.test(R.after.t),'titel naar Claude');ok(/^De app stuurt je opdracht rechtstreeks naar Claude/.test(R.after.n),'uitleg naar Claude');
ok(R.after.keep.filter(x=>/Gemini/.test(x)).length===2,'achtergrond- en instructiekaart blijven Gemini');ok(/Claude/.test(R.after.mg)&&!/Gemini/.test(R.after.mg),'knop in samengevoegde kaart naar Claude');
ok(/Claude zoekt/.test(R.toast[0]),'toast naar Claude');ok(/Gemini/.test(R.toast[1]),'beeld-fout blijft Gemini');
ok(R.photo&&R.photo.merk==='X'&&R.img&&R.dlgGone,'foto rechtstreeks naar Claude');ok(/Geannuleerd/.test(R.cancel),'foto annuleren');
ok(/Gemini/.test(R.back.t)&&/Geen sleutel nodig/.test(R.back.n),'sleutel weg: namen terug');ok(!errs.length,'fouten '+errs.join(';'));
console.log(n?'FOUT':'ALLES OK');await b.close();process.exit(n?1:0)})();
