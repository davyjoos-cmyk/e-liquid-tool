const {chromium}=require('/opt/npm-tools/node_modules/playwright');
(async()=>{const b=await chromium.launch({executablePath:'/usr/bin/google-chrome',args:['--no-sandbox']});
const pg=await (await b.newContext({viewport:{width:420,height:900}})).newPage();const e=[];pg.on('pageerror',x=>e.push(x.message));
await pg.goto('file://'+process.argv[2]);await pg.waitForTimeout(500);
const R=await pg.evaluate(async()=>{liquids.length=0;liquids.push({id:1,name:'Aardbei Room',ml:60,nic:3,vg:70,nt:'freebase',flavors:[],date:today(),cpm:0},{id:2,name:'Mint',ml:30,nic:0,vg:50,nt:'freebase',flavors:[]});
 switchTab('liq');const out={};const day=864e5;
 // meting 1: wegen, leeg 20 g, 90 g totaal => (90-20)/rho
 $('lvL').value='1';$('lvM').value='g';lvSel();$('lvTare').value='20';$('lvV').value='90';lvSave();const rho=lvRho(liq(1));out.m1=liq(1).ml+'/'+(70/rho).toFixed(1);
 // terugdateren 10 dagen en tweede meting
 liq(1).lv[0].t-=10*day;$('lvM').value='g';lvSel();$('lvV').value='62';lvSave();out.m2=liq(1).ml;const S=lvStats(liq(1));out.rate=S.rate&&+S.rate.toFixed(2);out.empty=S.empty&&Math.round(S.empty);
 // bijvullen telt niet als verbruik
 liq(1).lv[1].t-=3*day;$('lvM').value='ml';lvSel();$('lvV').value='50';lvSave();$('lvV').value='45';lvSave();
 // % en mm
 $('lvL').value='2';$('lvM').value='pct';lvSel();$('lvCap').value='60';$('lvV').value='50';lvSave();out.pct=liq(2).ml;
 $('lvM').value='mm';lvSel();$('lvCap').value='60';$('lvHf').value='50';$('lvV').value='25';lvSave();out.mm=liq(2).ml;
 // fouten
 $('lvM').value='g';lvSel();$('lvV').value='5';$('lvTare').value='20';const before=liq(2).lv.length;lvSave();out.errBlocked=liq(2).lv.length===before;
 liq(2).lv[0].t-=5*day;lvRender();out.html=$('lvBody').textContent.replace(/\s+/g,' ').slice(0,260);
 lvUse(1.5);out.pDay=price.day;return out});
console.log(JSON.stringify(R));console.log(e.join('|')||'NO ERRORS');await b.close()})();
