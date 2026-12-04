const {chromium}=require('/opt/npm-tools/node_modules/playwright');
(async()=>{const b=await chromium.launch({executablePath:'/usr/bin/google-chrome',args:['--no-sandbox']});const pg=await (await b.newContext({viewport:{width:360,height:800}})).newPage();
await pg.goto('file://'+process.argv[2]);await pg.waitForTimeout(800);await pg.addStyleTag({content:'#bkBar,#undoBar{display:none!important}'});
await pg.evaluate(()=>{switchTab('rep');repPreset(5);repRender()});await pg.waitForTimeout(300);
console.log(JSON.stringify(await pg.evaluate(()=>{const o=[];document.querySelectorAll('body *').forEach(x=>{const r=x.getBoundingClientRect();if(r.right>361&&r.width>0&&getComputedStyle(x).position!=='fixed'&&!x.closest('#repWrap'))o.push(x.tagName+'#'+x.id+'.'+String(x.className).slice(0,30)+' '+Math.round(r.right))});return o.slice(0,12)})));await b.close()})();
