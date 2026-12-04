const {chromium}=require('/opt/npm-tools/node_modules/playwright');
(async()=>{const b=await chromium.launch({executablePath:'/usr/bin/google-chrome',args:['--no-sandbox']});
const pg=await (await b.newContext()).newPage();const e=[];pg.on('pageerror',x=>e.push(x.message));
await pg.goto('file://'+process.argv[2]);await pg.waitForTimeout(500);
const r=await pg.evaluate(async()=>{const base=curRecipe();for(let i=0;i<300;i++){const r=JSON.parse(JSON.stringify(base));r.name='T'+i+(i%2?' mango':' kiwi');saved.push(r)}
 for(let i=0;i<250;i++)inventory.push({id:i+1e6,name:'Ar '+i,ml:10,size:10,price:4});
 renderSaved();renderInventory();
 const a=document.querySelectorAll('#saved .it').length,mb=$('saved').textContent.includes('Toon meer');
 $('saved').querySelector('button.b2[onclick*=savedLim]').click();const a2=document.querySelectorAll('#saved .it').length;
 $('q').value='mango';$('q').dispatchEvent(new Event('input'));await new Promise(r=>setTimeout(r,400));const f=document.querySelectorAll('#saved .it').length,cnt=$('savedCount').textContent;
 const i1=document.querySelectorAll('#inv .it').length;$('inv').querySelector('button[onclick*=invLim]').click();const i2=document.querySelectorAll('#inv .it').length;
 scanShow(240);const vis=!!$('inv-240');
 const full=(()=>{const o=Storage.prototype.setItem;Storage.prototype.setItem=()=>{throw new Error('q')};store('vape_log',[]);Storage.prototype.setItem=o;return $('toast').textContent})();
 await stRefresh(null,false);
 return {a,mb,a2,f,cnt,i1,i2,vis,full,st:$('stSt').textContent}});
console.log(JSON.stringify(r),e.join('|')||'NO ERRORS');await b.close()})();
