const {chromium}=require('/opt/npm-tools/node_modules/playwright');
(async()=>{const b=await chromium.launch({executablePath:'/usr/bin/google-chrome'});let bad=0;
const p=await (await b.newContext({viewport:{width:393,height:873}})).newPage();await p.goto('file://'+process.argv[2]);await p.waitForTimeout(1500);
const r=await p.evaluate(async()=>{liquids.push({id:'t1',name:'Test',ml:10,vg:50,nic:0,flavors:[],wh:[],lv:[],use:[]});svLiq();switchTab('liq');renderLiquids();await new Promise(r=>setTimeout(r,800));
 const x=document.querySelector('#liqs button.x');if(!x)return{none:1};const bx=x.getBoundingClientRect(),pr=x.parentElement.getBoundingClientRect();return{t:x.textContent,w:bx.width,sw:x.scrollWidth,cw:x.clientWidth,inside:bx.right<=pr.right+1&&bx.left>=pr.left-1}});
console.log(JSON.stringify(r));if(r.none||!r.inside||r.sw>r.cw+1){bad=1;console.log('FAIL')}console.log(bad?'FOUT':'ALLES OK');await b.close()})();
