
const $=id=>document.getElementById(id);
const esc=s=>String(s??'').replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
const num=(id,d=0)=>{const v=parseFloat($(id).value);return isNaN(v)?d:v};
const today=()=>new Date().toLocaleDateString('nl-BE');
const load=(k,d)=>{try{return JSON.parse(localStorage.getItem(k))||d}catch{return d}};
let chgT=0;const CHGK=['vape_disp','vape_dispu','vape_setups','vape_gear','vape_inv_master','vape_steep_master','vape_saved_recipes','vape_log','vape_liquids','vape_bases','vape_bottles','vape_devs','vape_prices'];
let fullT=0;const store=(k,v)=>{try{localStorage.setItem(k,JSON.stringify(v));if(CHGK.includes(k)&&Date.now()-chgT>60000){chgT=Date.now();localStorage.setItem('vape_chg',String((+localStorage.getItem('vape_chg')||0)+1))}}catch{if(Date.now()-fullT>8000){fullT=Date.now();try{toast('⚠️ Opslag vol: wijziging NIET bewaard. Maak een backup en ruim op.')}catch{}}}};
let tt;const toast=m=>{const t=$('toast');t.textContent=m;t.classList.add('on');clearTimeout(tt);tt=setTimeout(()=>t.classList.remove('on'),2800)};
const copy=async(t,m)=>{try{await navigator.clipboard.writeText(t);toast(m)}catch{toast('⚠️ Kopiëren niet mogelijk in deze omgeving')}};
const D={NIC:1.1,FL:1.04,VG:1.26,PG:1.036},P={fl:.25};

let nicType='freebase',flavors=[{name:'Capella - Sweet Strawberry',pct:6},{name:'TPA - Bavarian Cream',pct:3}];
let inventory=load('vape_inv_master',[{id:1,name:'Capella - Sweet Strawberry',ml:30,rec:6,max:10,steep:5,base:'PG'},{id:2,name:'TPA - Bavarian Cream',ml:4,rec:3,max:5,steep:10,base:'PG'},{id:3,name:'Inawera - Custard',ml:50,rec:4,max:8,steep:14,base:'PG'},{id:4,name:'TPA - Peppermint',ml:15,rec:2,max:4,steep:3,base:'PG'}]);
let steep=load('vape_steep_master',[{id:1,name:'Vanilla Strawberry Custard',date:today(),start:Date.now()-5*864e5,days:14,rating:5,notes:'Heerlijk romig!'}]);
let saved=load('vape_saved_recipes',[{id:1,name:'Strawberry Bavarian Custard',targetMl:60,targetNic:3,targetVg:70,nicType:'freebase',flavors:[{name:'Capella - Sweet Strawberry',pct:6},{name:'TPA - Bavarian Cream',pct:3}]}]);
const presets=[
 {name:'Vanilla Strawberry Custard',required:['Capella - Sweet Strawberry','TPA - Bavarian Cream'],flavors:[{name:'Capella - Sweet Strawberry',pct:6},{name:'TPA - Bavarian Cream',pct:4},{name:'Inawera - Custard',pct:2}]},
 {name:'Peppermint Breeze',required:['TPA - Peppermint'],flavors:[{name:'TPA - Peppermint',pct:5}]}];

const TABS=[['calc','🧪','Mixen'],['today','📅','Vandaag'],['saved','📖','Recepten'],['suggest','💡','Ideeën'],['inv','📦','Voorraad'],['liq','🍶','Liquids'],['gear','🧰','Gear'],['dash','📊','Stats']];
$('nav').innerHTML=TABS.map(([id,i,l],n)=>`<button data-tab="${id}" class="${n?'':'on'}"><i>${i}</i>${l}</button>`).join('');
$('nav').onclick=e=>{const b=e.target.closest('button');if(b)switchTab(b.dataset.tab)};
const R={gear:()=>{gzFormUI();gzRender();dpRender()},fles:()=>renderBottle(),liq:()=>{try{lvRender();spRender()}catch{}renderLiquids();renderSteep();renderBottle()},calc:()=>calcCorrection(),today:()=>{try{fuRender();podRender()}catch{}renderToday();try{smRender()}catch{}renderDash();checkBadges()},dash:()=>{try{bkInfo()}catch{}try{wvRender();fcRender();tmRender()}catch{}renderDash();renderBadges();checkBadges();renderToday();renderLog()},suggest:()=>{try{gRender();spfRender()}catch{}nRender();renderTaste();renderSuggestions();renderMatcher();renderCook();renderMyTaste();renderBuy();ingFill();renderInvMap()},inv:()=>{try{gBulkInfo();shopRender();laInit()}catch{}},saved:()=>{try{shRender()}catch{}renderSaved();renderCmp();updateLabel()},label:()=>{updateLabel();autoAI()},correct:()=>calcCorrection(),steep:()=>renderSteep()};
function toggleTheme(){const d=document.documentElement,l=d.dataset.theme==='dark';d.dataset.theme=l?'light':'dark';$('th').textContent=l?'☀️':'🌙'}
['recipeName','targetMl','targetNic','targetVg','nicBaseMg','nicBaseVg'].forEach(id=>$(id).addEventListener('input',calculate));
['cMl','cNic','tNic','cRatio'].forEach(id=>$(id).addEventListener('input',calcCorrection));
['bgTheme','lblSize','lblW','lblH','lblMode','lblWarn','lblOwner','lblBatch','lblSteep','gMode','gArt'].forEach(id=>$(id).addEventListener('input',updateLabel));
let qTm=0;$('q').addEventListener('input',()=>{clearTimeout(qTm);qTm=setTimeout(()=>{savedLim=50;renderSaved()},200)});
$('mlChips').innerHTML=[10,30,60,100,120].map(v=>`<span class="chip" onclick="$('targetMl').value=${v};calculate()">${v} ml</span>`).join('');

function setNicType(t){nicType=t;$('btn-fb').className=t==='freebase'?'fb':'';$('btn-salt').className=t==='salts'?'salt':'';calculate()}
function renderFlavors(){$('flavors').innerHTML=flavors.map((f,i)=>`<div class="fr"><input type="text" value="${esc(f.name)}" autocomplete="off" list="aromaDL" placeholder="Aroma" oninput="updFlavor(${i},'name',this.value)"><input type="number" value="${f.pct}" step="0.5" min="0" oninput="updFlavor(${i},'pct',parseFloat(this.value)||0)"><span class="sub">%</span><button class="x" onclick="rmFlavor(${i})">✕</button></div>`).join('')}
const addFlavor=()=>{flavors.push({name:'',pct:2});renderFlavors();calculate()};
const rmFlavor=i=>{flavors.splice(i,1);renderFlavors();calculate()};
const updFlavor=(i,k,v)=>{flavors[i][k]=v;const L=k==='name'&&findInv(v);if(L&&L.rec&&flavors[i].pct===2){flavors[i].pct=L.rec;renderFlavors()}calculate()};

function calc(){
 const cl=(x,a,b)=>Math.min(b,Math.max(a,x)),oor=num('targetVg')<0||num('targetVg')>100||num('nicBaseVg')<0||num('nicBaseVg')>100||num('targetNic')<0||num('targetMl')<0||flavors.some(f=>+f.pct<0),ml=Math.max(0,num('targetMl')),nic=Math.max(0,num('targetNic')),vg=cl(num('targetVg'),0,100),pg=100-vg,bm=Math.max(0,num('nicBaseMg',20))||20,bv=cl(num('nicBaseVg'),0,100);
 const bl=blend.map(x=>({L:liq(x.id),ml:x.ml})).filter(x=>x.L&&x.ml>0),bMl=bl.reduce((a,x)=>a+x.ml,0),blNic=bl.reduce((a,x)=>a+x.ml*x.L.nic,0),blVg=bl.reduce((a,x)=>a+x.ml*x.L.vg/100,0),bCost=bl.reduce((a,x)=>a+x.ml*(x.L.cpm||0),0);
 const nicMl=Math.max(0,ml*nic-blNic)/bm,nVg=nicMl*bv/100,nPg=nicMl-nVg;
 const flPct=flavors.reduce((s,f)=>s+Math.max(0,+f.pct||0),0),flMl=ml*flPct/100;
 const flVg=flavors.reduce((a,f)=>a+(findInv(f.name)?.base==='VG'?Math.max(0,+f.pct||0):0),0)*ml/100,vN=ml*vg/100-nVg-flVg-blVg,pN=ml*pg/100-nPg-(flMl-flVg)-(bMl-blVg);
 const px=bases.find(b=>b.kind==='mix'&&String(b.id)===$('mixSel').value),r=px?(px.vg||0)/100:0;let mixMl=0,capped=false;
 if(px){const nv=Math.max(vN,0),np=Math.max(pN,0),x=r>=1?nv:r<=0?np:Math.min(nv/r,np/(1-r));mixMl=Math.min(x,px.ml);capped=x>px.ml+.05}
 return{oor,ml,nic,vg,pg,bm,nicMl,flPct,flMl,vN,pN,bMl,blNic,bCost,mixMl,capped,mixVgPct:px?px.vg:0,vgMl:Math.max(0,vN-mixMl*r),pgMl:Math.max(0,pN-mixMl*(1-r))};
}
let raf=0;function calculate(){cancelAnimationFrame(raf);raf=requestAnimationFrame(calcNow)}
function calcNow(){$('vgSlider').value=num('targetVg');
 const c=calc();$('ratio').textContent=`${c.vg}VG / ${c.pg}PG`;
 let cost=c.nicMl*price.nic/10+c.vgMl*price.vg/1000+c.pgMl*price.pg/1000+c.mixMl*(c.mixVgPct/100*price.vg+(1-c.mixVgPct/100)*price.pg)/1000+c.bCost;
 flavors.forEach(f=>{const L=findInv(f.name);cost+=c.ml*Math.max(0,+f.pct||0)/100*(L&&L.price&&L.size?L.price/L.size:P.fl)});
 const it=blend.filter(x=>x.ml>0&&liq(x.id)).map(x=>{const L=liq(x.id),v=L.vg/100;return['var(--pk)',`🍶 ${esc(L.name)}`,x.ml,D.VG*v+D.PG*(1-v)]});if(c.nicMl>0)it.push(['var(--pu)',`Nic ${nicType==='salts'?'Salt':'Freebase'} ${c.bm}mg · ${(c.nicMl/10).toFixed(1)}×10ml`,c.nicMl,D.NIC]);
 flavors.forEach(f=>it.push(['var(--am)',`${esc(f.name||'Aroma')} (${f.pct}%${findInv(f.name)?.base==='VG'?' · VG':''})`,c.ml*Math.max(0,+f.pct||0)/100,D.FL]));
 const base=[...(c.mixMl>0?[['var(--tl)',`Premix ${c.mixVgPct}VG/${100-c.mixVgPct}PG`,c.mixMl,D.VG*c.mixVgPct/100+D.PG*(1-c.mixVgPct/100)]]:[]),['var(--ok)','VG',c.vgMl,D.VG],['var(--ac)','PG',c.pgMl,D.PG]],G=mode==='g',all=it.concat(G?base.slice().sort((a,b)=>rk(a[1])-rk(b[1])):base);let cum=0;
 $('res').innerHTML=(G?'<div class="note" style="padding-top:8px">⚖️ Zet de fles op de weegschaal en vul aan tot het cumulatieve gewicht (niet tarreren). Dikke VG als laatste.</div>':'')+all.map(([col,l,ml,d],n)=>{const g=ml*d;cum+=g;return`<div class="rr"${G?' onclick="this.classList.toggle(\'dn\');chk()" style="cursor:pointer"':''}><span style="color:${col};font-weight:700">${G?(n+1)+'. ':''}${l}</span>${G?`<span class="rv" style="color:${col}">+${gf(g)} g <small style="color:var(--mu)">→ ${gf(cum)} g</small></span>`:`<span class="rv" style="color:${col}">${ml.toFixed(2)} ml / ${g.toFixed(2)} g</span>`}</div>`}).join('');
 const seg=[['nic',c.nicMl,'var(--pu)'],['aroma',c.flMl,'var(--am)'],['VG',c.vgMl,'var(--ok)'],['PG',c.pgMl,'var(--ac)'],['premix',c.mixMl,'var(--tl)'],['liquids',c.bMl,'var(--pk)']],tot=seg.reduce((s,x)=>s+x[1],0)||1;
 $('bar').innerHTML=seg.map(s=>`<div style="width:${s[1]/tot*100}%;background:${s[2]}"></div>`).join('');
 $('leg').innerHTML=seg.map(s=>`<span><i style="background:${s[2]}"></i>${s[0]} ${(s[1]/tot*100).toFixed(1)}%</span>`).join('');
 lastCost=cost;showMax();costGoalRender(c,cost);resRender(c);drawBottle();showAfter();drawRadar();renderMtl();renderBuild();renderNicConv();$('sNic').textContent=(c.nic*c.ml).toFixed(0);$('sFl').textContent=c.flPct.toFixed(1)+'%';$('sCost').textContent='€'+cost.toFixed(2);$('sMl').textContent='€'+(c.ml?cost/c.ml:0).toFixed(3);
 const w=[];
 if(c.oor)w.push(['e','Een ingevulde waarde ligt buiten het bereik (VG% en shot-VG% van 0 tot 100, nicotine, volume en aroma% niet negatief). De berekening gebruikt de begrensde waarde.']);
 if(c.vN<0)w.push(['e','Nic-shot bevat meer VG dan het doel toelaat. Verlaag shot-VG% of verhoog doel-VG%.']);
 if(c.pN<0)w.push(['e','Nic-shot en aroma\'s nemen meer PG in dan beschikbaar. Verhoog PG of verlaag aroma%.']);
 if(c.flPct>25)w.push(['','Hoog aromapercentage ('+c.flPct.toFixed(1)+'%): kan smaak verzadigen en zwaar aanvoelen.']);
 if(c.nic>20)w.push(['','Hoge nicotinesterkte: let op bij freebase.']);
 if(c.nicMl>0&&c.nicMl>c.ml*.5)w.push(['','Meer dan de helft van de batch is nic-shot.']);
 let rs=0;flavors.forEach(f=>{const L=findInv(f.name);if(!L)return;if(L.max&&f.pct>L.max)w.push(['e',`${esc(f.name)}: ${f.pct}% ligt boven het maximum van ${L.max}%.`]);else if(L.rec&&f.pct>L.rec*1.5)w.push(['',`${esc(f.name)}: ${f.pct}% is ruim boven het aanbevolen ${L.rec}%.`]);rs=Math.max(rs,L.steep||0)});recSteep=rs;
 if(rs)w.push(['i',`⏳ Aanbevolen steep: ${rs} dagen (tik om te gebruiken)`]);
 const nbS=bases.find(b=>b.kind==='nic'&&String(b.id)===$('nicSel').value);if(nbS&&c.nicMl>nbS.ml)w.push(['e',`${esc(nbS.name)}: voorraad ${nbS.ml} ml, nodig ${c.nicMl.toFixed(1)} ml.`]);
 [['vg',c.vgMl,'VG'],['pg',c.pgMl,'PG']].forEach(([k,v,l])=>{const t=bases.filter(b=>b.kind===k).reduce((a,b)=>a+b.ml,0);if(bases.some(b=>b.kind===k)&&v>t)w.push(['e',`${l}-voorraad onvoldoende: nodig ${v.toFixed(1)} ml, beschikbaar ${t.toFixed(0)} ml.`])});
 if(c.capped)w.push(['i','ℹ️ De voorgemengde base is op: de rest wordt aangevuld met pure VG/PG.']);
 blend.forEach(x=>{const L=liq(x.id);if(L&&x.ml>L.ml)w.push(['e',`${esc(L.name)}: voorraad ${L.ml} ml, nodig ${x.ml} ml.`])});
 if(c.bMl>c.ml+.01)w.push(['e',`De liquids (${c.bMl.toFixed(1)} ml) zijn meer dan het batchvolume (${c.ml} ml).`]);
 if(c.blNic>c.ml*c.nic+.01)w.push(['e',`De gebruikte liquids bevatten al meer nicotine dan het doel: minstens ${(c.blNic/c.ml).toFixed(2)} mg/ml.`]);
 if(blend.some(x=>liq(x.id)&&x.ml>0)){const pr=aromaProfile();if(pr.length)w.push(['i',`🍓 Resulterend aromaprofiel: ${pr.map(f=>`${esc(f.name)} ${f.pct}%`).join(' · ')}`])}
 $('calcWarn').innerHTML=w.map(x=>`<div class="${x[0]}"${x[0]==='i'?' onclick="useSteep()" style="cursor:pointer"':''}>${x[0]==='i'?'':'⚠️ '}${x[1]}</div>`).join('');
 updateLabel();
}
function roundShots(){const n=num('targetNic'),bm=num('nicBaseMg',20)||20,ml=num('targetMl',60);if(n<=0)return toast('⚠️ Voer eerst nicotine in');const s=Math.max(1,Math.round(ml*n/bm/10)),m=Math.round(s*10*bm/n);$('targetMl').value=m;calculate();toast(`🎯 ${m} ml = ${s} volle shot(s)`)}
function copySheet(){const c=calc();let t=`${$('recipeName').value}\n${c.ml}ml · ${c.vg}VG/${c.pg}PG · ${c.nic}mg ${nicType}\n\n`;if(c.nic>0)t+=`Nic: ${c.nicMl.toFixed(2)} ml\n`;flavors.forEach(f=>t+=`${f.name}: ${(c.ml*f.pct/100).toFixed(2)} ml\n`);if(c.mixMl>0)t+=`Premix ${c.mixVgPct}VG/${100-c.mixVgPct}PG: ${c.mixMl.toFixed(2)} ml\n`;t+=`VG: ${c.vgMl.toFixed(2)} ml (${(c.vgMl*D.VG).toFixed(2)} g)\nPG: ${c.pgMl.toFixed(2)} ml (${(c.pgMl*D.PG).toFixed(2)} g)`;copy(t,'📋 Mixlijst gekopieerd')}

const curRecipe=()=>({id:Date.now(),name:$('recipeName').value||'Mijn Recept',targetMl:num('targetMl',60),targetNic:num('targetNic',3),targetVg:num('targetVg',70),nicType,dev:recDev.id,watt:recDev.w,flavors:structuredClone(flavors),blend:structuredClone(blend)});
const saveRecipe=()=>{const r={...curRecipe(),...(recMeta||{})};saved.push(r);store('vape_saved_recipes',saved);toast(`✅ "${r.name}" opgeslagen`);checkBadges()};
let savedLim=50,invLim=100;
function renderSaved(){renderRecent();CM=costMap();savedSortInit();
 const q=$('q').value.toLowerCase();$('savedCount').textContent=`${saved.length} recepten`;
 const list=saved.map((r,i)=>[r,i]).filter(([r])=>!q||(r.name+(r.desc||'')+r.flavors.map(f=>f.name).join()).toLowerCase().includes(q)).sort(savedCmp());
 $('savedCount').textContent=q?`${list.length} van ${saved.length} recepten`:`${saved.length} recepten`;
 const more=list.length>savedLim?`<button class="b2" style="width:100%;margin-top:8px" onclick="savedLim+=50;renderSaved()">Toon meer (${list.length-savedLim} resterend)</button>`:'';
 $('saved').innerHTML=list.slice(0,savedLim).map(([r,i])=>`<div class="it" style="flex-wrap:wrap"><div style="flex:1;min-width:150px"><b style="font-size:.86rem"><span style="cursor:pointer" onclick="fav(${i})">${r.fav?'⭐':'☆'}</span> ${esc(r.name)}</b><div class="sub">${r.targetVg}VG/${100-r.targetVg}PG · ${r.targetNic}mg · ${r.flavors.length} aroma's${(m=>m!=null?` · max ${m} ml`:'')(maxBatch(r.flavors))}</div>${devSub(r)}${costSub(r)}${recTagHTML(r,i)}${metaHTML(r,i)}</div><div style="display:flex;gap:5px;flex-wrap:wrap"><button class="b2 sm" onclick="scaleTog(${i})">⚖️</button><button class="b2 sm" onclick="tagEd=tagEd===${i}?-1:${i};renderSaved()">🏷️</button><button class="b2 sm" onclick="radI=radI===${i}?-1:${i};renderSaved()" title="Smaakprofiel">📡</button><button class="b2 sm" onclick="gReviewSaved(${i})" title="Beoordeel met Gemini">🤖</button><button class="b2 sm" onclick="loadSaved(${i})">Laden</button><button class="b2 sm" onclick="dupSaved(${i})">⧉</button><button class="b2 sm" onclick="shareRecipe(${i})">📤</button><button class="x" onclick="delSaved(${i})">✕</button></div></div>${scEd===i?scalePanel(r,i):''}${radI===i?radRecHTML(r):''}`).join('')+more||'<p class="note">Geen recepten gevonden.</p>';
}
const sv=()=>{store('vape_saved_recipes',saved);renderSaved()};
const fav=i=>{saved[i].fav=!saved[i].fav;sv()};
const dupSaved=i=>{saved.push({...structuredClone(saved[i]),id:Date.now(),name:saved[i].name+' (kopie)',fav:false});sv();toast('⧉ Gedupliceerd')};
const delSaved=i=>{undoPush('Recept verwijderd');saved.splice(i,1);sv()};
function loadSaved(i){applyR(saved[i])}function applyR(r){recMeta=metaPick(r);$('recipeName').value=r.name;$('targetMl').value=r.targetMl;$('targetNic').value=r.targetNic;$('targetVg').value=r.targetVg;flavors=structuredClone(r.flavors);blend=(r.blend||[]).filter(b=>liq(b.id));renderFlavors();renderBlend();setNicType(r.nicType||'freebase');recDev={id:r.dev||'',w:r.watt||0};renderDev();switchTab('calc')}

function deductInventory(ov){undoPush('Mix afgeboekt');const MT=dqPick('mixDate');
 const ml=ov?ov.total:num('targetMl'),miss=[];let n=0;useBases(miss,ov);
 flavors.forEach(f=>{const m=inventory.find(i=>i.name.toLowerCase()===f.name.toLowerCase()),need=ov?takeOv(ov,f.name):ml*(+f.pct||0)/100;if(!m)return;if(m.ml<need)miss.push(`${m.name} (${(need-m.ml).toFixed(1)} ml tekort)`);invTake(m,need);n++});
 log.unshift({t:MT,ml:+ml.toFixed(1),cost:ov?lastCost*ov.total/Math.max(1,num('targetMl')):lastCost,r:curRecipe(),g:mode==='g'||labOpen});log.sort((a,b)=>b.t-a.t);log.length=Math.min(log.length,500);store('vape_log',log);renderLog();addAutoSteep(MT);addLiquidFromBatch(MT);dqClear('mixDate');renderInventory();checkBadges();toast(miss.length?`⚠️ Tekort: ${miss.join(', ')}`:`📉 ${n} aroma('s) afgetrokken · steep gestart · liquid opgeslagen`);
}
function renderInventory(){invSearchInit();locDL();selRender();locRender();if(selSet.size&&[...selSet].some(i=>i>=inventory.length))selSet.clear();renderInvF();if(invFilter==='cat'){$('invCount').textContent='catalogus';$('inv').innerHTML=catListHTML();return}if(cntMode){renderCount();store('vape_inv_master',inventory);return}
 $('invCount').textContent=`${inventory.length} items`;
 let invShown=0,invTot=0;
 $('inv').innerHTML=inventory.map((it,i)=>{if(!invOk(it))return'';invTot++;if(++invShown>invLim&&i!==editIdx&&i!==detIdx&&i!==refI)return'';
  const tags=[kindTag(it),it.dil>0&&it.dil<100&&('verdund '+it.dil+'%'),it.rec&&`aanb. ${it.rec}%`,it.max&&`max ${it.max}%`,it.steep&&`steep ${it.steep}d`,it.base==='VG'&&'VG-basis',it.price&&it.size&&`€${(it.price/it.size).toFixed(2)}/ml`,(it.room||it.case)&&'📍 '+esc(locOf(it)),it.fl&&it.fl.length>0&&`🍶 ${it.fl.length} flesje${it.fl.length>1?'s':''}: ${it.fl.map(b=>bf(b.ml)+'/'+b.size).join(' · ')} ml`,it.brand&&'🏷️ '+esc(it.brand),it.str&&`sterkte ${it.str}`,it.cmix&&'eigen smaakmix',it.note&&'📝 '+esc(it.note),it.ai&&'🤖 AI-schatting',ingrTag(it)].filter(Boolean).join(' · ');
  const fld=[['rec','Aanbev. %','0.5'],['max','Max %','0.5'],['steep','Steep (dgn)','1'],['price','Prijs (€)','0.01'],['size','Flesje (ml)','1'],['min','Herbestel bij (ml)','1']].filter(([k])=>!(it.fl&&it.fl.length&&(k==='price'||k==='size'))).map(([k,l,st])=>`<div class="fg"><label>${l}</label><input type="number" min="0" step="${st}" value="${it[k]||''}" onchange="setInvF(${i},'${k}',this.value)"></div>`).join('');
  return`<div class="it" id="inv-${i}" style="flex-wrap:wrap">${selMode?`<input type="checkbox" ${selSet.has(i)?'checked':''} onchange="selTog(${i},this.checked)" style="width:24px;height:24px;flex:none;margin-right:6px">`:''}<div><b style="font-size:.86rem">${esc(it.name)}</b><div class="sub">${tags||'Geen richtlijnen ingesteld'}</div>${it.ml<=0?'<span class="bg bw">❌ Op</span>':it.ml<=thr(it)?'<span class="bg bw">⚠️ Laag (≤'+thr(it)+' ml)</span>':it.ml<=15?'<span class="bg ba">Bijna op</span>':''}${it.ml<=thr(it)?`<button class="b2 sm" style="margin-top:4px" onclick="altI=altI===${i}?-1:${i};renderInventory()">🔁 Alternatief</button>`:''}${altI===i?altPanel(it,i):''}</div><div style="display:flex;align-items:center;gap:6px"><input type="number" value="${it.ml}" ${it.fl&&it.fl.length?'readonly title="Bepaald door je flesjes"':''} onchange="updInv(${i},this.value)" style="width:70px;text-align:center"><span class="sub">ml</span><button class="b2 sm" onclick="refI=refI===${i}?-1:${i};renderInventory()">📖</button><button class="b2 sm" onclick="editIdx=editIdx===${i}?-1:${i};renderInventory()">✎</button><button class="b2 sm" title="Alle gegevens" onclick="detIdx=detIdx===${i}?-1:${i};renderInventory()">🗂️</button><button class="x" onclick="rmInv(${i})">✕</button></div>${editIdx===i?`<div class="g3" style="flex-basis:100%;margin-top:6px">${fld}${invLocHTML(it,i)}<div class="fg"><label>Basis</label><select onchange="setInvF(${i},'base',this.value)"><option value="PG"${it.base==='VG'?'':' selected'}>PG</option><option value="VG"${it.base==='VG'?' selected':''}>VG</option></select></div><div class="fg"><label>Categorie</label><select onchange="setInvF(${i},'cat',this.value)"><option value="">Automatisch</option>${CATS.map(([k,n])=>`<option value="${k}"${it.cat===k?' selected':''}>${n}</option>`).join('')}</select></div></div>${invMixHTML(it,i)}${invFlHTML(it,i)}`:''}${detIdx===i?detPanel(it,i):''}${refI===i?refPanel(it,i):''}</div>`}).join('')||(inventory.length?'<p class="note">✅ Geen aroma\'s in deze categorie.</p>':'');
 if(invQ&&akey(invQ).length>=2&&invFilter==='all'){const c=catRows(invQ,'',8);if(c.n)$('inv').insertAdjacentHTML('beforeend','<div class="sub" style="margin:10px 0 6px">📚 Uit de catalogus ('+c.n+(c.n>8?', eerste 8':'')+')</div>'+c.html+(c.n>8?'<button class="b2 sm" onclick="setInvFilter(\'cat\')">Alles in catalogus bekijken</button>':''))}
 if(invTot>invLim)$('inv').insertAdjacentHTML('beforeend',`<button class="b2" style="width:100%;margin-top:8px" onclick="invLim+=100;renderInventory()">Toon meer (${invTot-invLim} resterend)</button>`);
 store('vape_inv_master',inventory);
}
const updInv=(i,v)=>{undoPush('Voorraad aangepast',1);inventory[i].ml=parseFloat(v)||0;renderInventory()};
const rmInv=i=>{undoPush('Aroma verwijderd');selSet.clear();inventory.splice(i,1);renderInventory();renderFlavors()};
const copyShopping=()=>{const l=inventory.filter(i=>invFilter==='all'?i.ml<=thr(i):invOk(i));l.length?copy('🛒 Bijkopen:\n'+l.map(i=>'• '+i.name).join('\n'),'🛒 Lijst gekopieerd'):toast('✅ Alles op voorraad')};

function renderSuggestions(){
 const names=inventory.map(i=>i.name.toLowerCase());
 $('suggestions').innerHTML=presets.map((r,i)=>{if(!recOk(r))return'';const have=r.required.filter(q=>names.some(n=>n.includes(q.toLowerCase()))).length,ok=have===r.required.length;
  return`<div class="it"><div><b style="font-size:.86rem">${esc(r.name)}</b><div class="sub">${r.flavors.map(f=>esc(f.name)).join(', ')}</div><span class="bg ${ok?'bk':'bw'}">${ok?'✅ In voorraad':`⚠️ ${have}/${r.required.length} aanwezig`}</span></div><button class="b2 sm" onclick="loadPreset(${i})">Laden</button></div>`}).join('')||'<p class="note">Geen voorbeeldrecepten met dit profiel.</p>';
}
function loadPreset(i){const r=presets[i];$('recipeName').value=r.name;flavors=structuredClone(r.flavors);renderFlavors();calculate();switchTab('calc')}

function renderSteep(){
 $('steep').innerHTML=steep.map((b,i)=>{
  const r=b.rating||0,el=(Date.now()-(b.start||b.id))/864e5,left=Math.ceil(b.days-el),p=Math.min(100,Math.max(0,el/b.days*100)),done=left<=0;
  return`<div class="it" style="flex-direction:column;align-items:stretch;gap:8px"><div style="display:flex;gap:12px;align-items:center">
  <div class="ring" style="background:conic-gradient(${done?'var(--ok)':'var(--ac)'} ${p}%,var(--bd) 0)"><span>${done?'✓':left+'d'}</span></div>
  <div style="flex:1"><b style="font-size:.86rem">${esc(b.name)}</b><div class="sub">Start ${esc(b.date)} · ${b.days} dagen · ${done?'klaar om te vapen!':left+' dagen te gaan'}</div><input type="date" class="dqi" title="Startdatum aanpassen" value="${dqD(b.start||b.id)}" max="${dqMax()}" onchange="stDate(${i},this.value)"></div><button class="b2 sm" onclick="tsTog(${i})" title="Proefkaart">📝</button><button class="b2 sm" onclick="stGrTog(${i})" title="Steep-verloop">📈</button><button class="b2 sm" onclick="tmTog(${i})" title="Proefmoment">🥄</button><button class="b2 sm" onclick="icsOne(${i})" title="In agenda">📅</button><button class="x" onclick="rmSteep(${i})">✕</button></div>
  <div style="display:flex;align-items:center;gap:10px"><span style="color:var(--am);cursor:pointer;white-space:nowrap" onclick="cycleRating(${i})">${'★'.repeat(r)+'☆'.repeat(5-r)}</span>
  <input type="text" value="${esc(b.notes)}" placeholder="Proefnotities..." onchange="steep[${i}].notes=this.value;store('vape_steep_master',steep)" style="font-size:.78rem"></div>${stGr===i?stChart(b):''}${tsEd===i?tsPanel(b,i):tsSum(b)}${tmEd===i?tmPanel(b,i):tmSumH(b)}</div>`}).join('');
 store('vape_steep_master',steep);ntfRender();
}
function addSteep(){const n=$('steepName').value.trim()||$('recipeName').value,T=dqPick('steepDate'),days0=parseInt($('steepDays').value)||7;steep.push({id:Date.now(),name:n,date:dqLoc(T),start:T,...(T+days0*864e5<=Date.now()?{notified:true}:{}),days:parseInt($('steepDays').value)||7,rating:0,notes:''});$('steepName').value='';dqClear('steepDate');renderSteep()}
const cycleRating=i=>{steep[i].rating=((steep[i].rating||0)+1)%6;renderSteep();checkBadges()};
const rmSteep=i=>{undoPush('Batch verwijderd');steep.splice(i,1);renderSteep()};

function calcCorrection(){
 const ml=num('cMl'),cur=num('cNic'),tgt=num('tNic'),vp=num('cRatio',70);
 if(cur<=0||tgt<=0||tgt>=cur){$('cRes').textContent=cur>0&&tgt>=cur?'Doel ≥ huidig':'Ongeldig';$('cSplit').textContent='–';$('cTotal').textContent=ml.toFixed(1)+' ml';return}
 const t=ml*cur/tgt,a=t-ml,v=a*vp/100;$('cRes').textContent=`+${a.toFixed(1)} ml`;$('cSplit').textContent=`${v.toFixed(1)} / ${(a-v).toFixed(1)} ml`;$('cTotal').textContent=t.toFixed(1)+' ml';
}


let mode='ml',seed=0,upImg=null,wl=null,lastCost=0,lastSig='',custom=false,recSteep=0,editIdx=-1;
function setMode(m){mode=m;try{if(m==='g'){navigator.wakeLock?.request('screen').then(w=>wl=w).catch(()=>{});toast('⚖️ Scherm blijft aan tijdens het mixen')}else{wl?.release();wl=null}}catch{}$('m-ml').className=m==='ml'?'fb':'';$('m-g').className=m==='g'?'salt':'';calculate()}
const ART={
 tobacco:{k:['tabak','tobacco','ry4','cigar','pipe','cuban','virginia'],c:['#1c0d02','#78350f','#d97706'],m:'waves'},
 fruit:{k:['strawberry','berry','fruit','apple','mango','peach','grape','cherry','aarbei','framboos','lemon','melon','banana'],c:['#4c0519','#be123c','#fb7185'],m:'bubbles'},
 cream:{k:['custard','cream','vanilla','bavarian','butter','caramel','pie','donut','cake','waffle'],c:['#451a03','#92400e','#fde68a'],m:'waves'},
 frost:{k:['menthol','ice','mint','frost','cool','koolada','fris'],c:['#0c4a6e','#0284c7','#bae6fd'],m:'crystal'},
 drinks:{k:['coffee','cola','espresso','energy','lemonade','tea','soda','latte'],c:['#180e07','#451a03','#f59e0b'],m:'bubbles'},
 toxic:{k:['toxic','alien','cyber','acid','sour','neon'],c:['#3b0764','#052e16','#22c55e'],m:'hex'}};
const rng=s=>()=>(s=(s*16807)%2147483647)/2147483647;
function artThemes(){const t=(($('recipeName').value||'')+' '+(blend.length?aromaProfile():flavors).map(f=>f.name).join(' ')).toLowerCase(),sc=Object.entries(ART).map(([k,v])=>[k,v.k.filter(w=>t.includes(w)).length]).sort((a,b)=>b[1]-a[1]);return[sc[0][1]?sc[0][0]:'fruit',sc[1][1]?sc[1][0]:null]}
function motif(x,w,h,t,r,al){
 x.globalAlpha=.4*al;const p=t.c;
 if(t.m==='bubbles')for(let i=0;i<26;i++){const R=(.03+r()*.1)*w,cx=r()*w,cy=r()*h,g=x.createRadialGradient(cx-R*.3,cy-R*.3,R*.1,cx,cy,R);g.addColorStop(0,'#fff');g.addColorStop(.35,p[2]);g.addColorStop(1,p[1]);x.fillStyle=g;x.beginPath();x.arc(cx,cy,R,0,7);x.fill()}
 else if(t.m==='waves')for(let i=0;i<9;i++){x.strokeStyle=i%2?p[2]:'#fff';x.lineWidth=w*.02*(1+r());x.beginPath();const y0=h*i/9+r()*h*.08,A=h*.06*(1+r()),f=2+r()*3,ph=r()*6;for(let u=0;u<=w;u+=4)x[u?'lineTo':'moveTo'](u,y0+Math.sin(u/w*f*6.28+ph)*A);x.stroke()}
 else if(t.m==='crystal')for(let i=0;i<7;i++){const cx=r()*w,cy=r()*h,L=(.1+r()*.2)*w;x.strokeStyle=i%2?'#fff':p[2];x.lineWidth=w*.008;for(let k=0;k<6;k++){const an=k*Math.PI/3+i,mx=cx+Math.cos(an)*L*.6,my=cy+Math.sin(an)*L*.6;x.beginPath();x.moveTo(cx,cy);x.lineTo(cx+Math.cos(an)*L,cy+Math.sin(an)*L);x.stroke();for(const d of[-1,1]){x.beginPath();x.moveTo(mx,my);x.lineTo(mx+Math.cos(an+d*.8)*L*.25,my+Math.sin(an+d*.8)*L*.25);x.stroke()}}}
 else for(let i=0;i<40;i++){const cx=r()*w,cy=r()*h,R=(.03+r()*.05)*w;x.strokeStyle=i%2?p[2]:'#fff';x.lineWidth=w*.006;x.beginPath();for(let k=0;k<=6;k++)x[k?'lineTo':'moveTo'](cx+R*Math.cos(k*Math.PI/3),cy+R*Math.sin(k*Math.PI/3));x.stroke()}
 x.globalAlpha=1}
function artCanvas(w,h){
 const[a,b]=artThemes(),c=document.createElement('canvas');c.width=w;c.height=h;const x=c.getContext('2d');
 const sd=seed||[...(($('recipeName').value)+flavors.map(f=>f.name).join())].reduce((q,ch)=>(q*31+ch.charCodeAt(0))%2147483646,7)+1,r=rng(sd);
 const g=x.createLinearGradient(0,0,w,h);ART[a].c.forEach((col,i)=>g.addColorStop(i/2,col));x.fillStyle=g;x.fillRect(0,0,w,h);
 motif(x,w,h,ART[a],r,1);if(b)motif(x,w,h,ART[b],r,.55);return c}
function bgSource(w,h){
 if(!upImg)return artCanvas(w,h);
 const c=document.createElement('canvas');c.width=w;c.height=h;const k=Math.max(w/upImg.width,h/upImg.height),dw=upImg.width*k,dh=upImg.height*k;
 c.getContext('2d').drawImage(upImg,(w-dw)/2,(h-dh)/2,dw,dh);return c}
function loadBg(e){const f=e.target.files[0];if(!f)return;const i=new Image();i.onload=()=>{upImg=i;custom=true;$('bgTheme').value='art';updateLabel();toast('🖼️ Achtergrond geladen')};i.src=URL.createObjectURL(f)}
function newArt(){seed=Math.floor(Math.random()*2e9)+1;upImg=null;custom=false;lastSig=sig();$('bgTheme').value='art';updateLabel()}

let log=load('vape_log',[]);
const cfg=load('vape_cfg',{key:'',model:'gemini-3.1-flash-image',style:'watercolor',auto:false}),aiCache=load('vape_ai_art',{});
let aiBusy=false;
const STYLES={watercolor:'lush watercolor painting',neon:'neon cyberpunk synthwave illustration',vintage:'vintage retro poster lithograph with halftone texture',vector:'bold flat vector illustration with geometric shapes',oilpaint:'rich oil painting with expressive brush strokes',pop:'vibrant pop art with bold outlines'};
function initCfg(){$('pNic').value=price.nic;$('pShop').value=price.shop;$('pDay').value=price.day;$('pVg').value=price.vg;$('pPg').value=price.pg;$('gKey').value=cfg.key||'';$('gModel').value=cfg.model;$('gStyle').value=cfg.style;$('gAuto').checked=!!cfg.auto}
function saveCfg(){cfg.key=$('gKey').value.trim();cfg.model=$('gModel').value.trim()||'gemini-3.1-flash-image';cfg.style=$('gStyle').value;cfg.auto=$('gAuto').checked;store('vape_cfg',cfg)}
const sig=()=>(($('recipeName').value)+'|'+flavors.map(f=>f.name).join(',')+'|'+cfg.style).toLowerCase();
function useImg(u){const i=new Image();i.onload=()=>{upImg=i;$('bgTheme').value='art';updateLabel()};i.src=u}
function autoAI(){if(custom||aiBusy||!cfg.auto||!cfg.key)return;const k=sig();if(k===lastSig)return;lastSig=k;aiCache[k]?useImg(aiCache[k]):genAI(true)}
async function genAI(silent){
 if(aiBusy)return;saveCfg();if(!cfg.key)return silent||toast('🔑 Vul eerst je Gemini API-sleutel in');
 aiBusy=true;$('gBtn').disabled=true;$('gStat').textContent='⏳ Gemini schildert je achtergrond...';custom=false;
 const names=flavors.filter(f=>f.name).map(f=>f.name.replace(/^[\w.]+\s*-\s*/,'')).join(', ')||'sweet fruit';
 const prompt=`Create an abstract ${STYLES[cfg.style]||STYLES.watercolor} background artwork for an e-liquid bottle label named "${$('recipeName').value}", capturing these flavors: ${names}. Evoke the taste with colors, shapes and textures (ingredients, swirls, vapor). Rich saturated colors. Keep the center calm and low-detail so overlaid text stays readable. Absolutely no text, letters, numbers, logos or people.`;
 try{
  const ar={'50x50':'1:1','50x30':'3:2','40x30':'4:3','40x20':'21:9'}[$('lblSize').value];
  const r=await fetch(`https://generativelanguage.googleapis.com/v1beta/models/${encodeURIComponent(cfg.model)}:generateContent`,{method:'POST',headers:{'Content-Type':'application/json','x-goog-api-key':cfg.key},body:JSON.stringify({contents:[{parts:[{text:prompt}]}],generationConfig:{responseModalities:['IMAGE'],imageConfig:{aspectRatio:ar}}})});
  const j=await r.json();if(!r.ok)throw new Error(j.error?.message||'HTTP '+r.status);
  const d=(j.candidates?.[0]?.content?.parts||[]).map(q=>q.inlineData||q.inline_data).find(Boolean);if(!d)throw new Error('Geen afbeelding ontvangen (mogelijk geblokkeerd door filters)');
  const i=new Image();await new Promise((ok,no)=>{i.onload=ok;i.onerror=no;i.src=`data:${d.mimeType||d.mime_type||'image/png'};base64,${d.data}`});
  const c=document.createElement('canvas'),k=Math.min(1,800/Math.max(i.width,i.height));c.width=i.width*k;c.height=i.height*k;c.getContext('2d').drawImage(i,0,0,c.width,c.height);
  const u=c.toDataURL('image/jpeg',.82);aiCache[sig()]=u;lastSig=sig();Object.keys(aiCache).slice(0,-10).forEach(x=>delete aiCache[x]);store('vape_ai_art',aiCache);
  useImg(u);$('gStat').textContent='✅ AI-achtergrond klaar, gemaakt met Gemini';
 }catch(e){$('gStat').textContent='❌ '+e.message;if(!silent)toast('❌ Gemini: '+e.message)}
 aiBusy=false;$('gBtn').disabled=false}
function renderLog(){try{favRad()}catch{}
 const t=log.reduce((a,l)=>a+l.ml,0),c=log.reduce((a,l)=>a+l.cost,0);
 $('logStat').textContent=log.length?`${log.length} batches · ${t} ml · €${c.toFixed(2)}`:'';
 $('log').innerHTML=log.slice(0,8).map((l,i)=>`<div class="it"><div><b style="font-size:.86rem">${esc(l.r.name)}</b><div class="sub">${new Date(l.t).toLocaleDateString('nl-BE')} · ${l.ml} ml · €${l.cost.toFixed(2)}</div></div><button class="b2 sm" onclick="applyR(log[${i}].r)">↻ Opnieuw</button></div>`).join('')||'<p class="note">Nog geen batches gemixt.</p>'}

const price=load('vape_prices',{nic:3,vg:15,pg:15});price.shop=price.shop??5;price.day??=3;
const findInv=n=>inventory.find(i=>i.name.toLowerCase()===String(n||'').toLowerCase().trim());
function savePrice(){price.nic=parseFloat($('pNic').value)||0;price.vg=parseFloat($('pVg').value)||0;price.pg=parseFloat($('pPg').value)||0;price.shop=parseFloat($('pShop').value)||0;price.day=parseFloat($('pDay').value)||0;store('vape_prices',price);calculate();renderDash()}
function setInvF(i,k,v){inventory[i][k]=(k==='base'||k==='cat'||k==='note'||k==='str'||k==='brand'||k==='ingr'||k==='barcode')?v:(parseFloat(v)||0);renderInventory();renderFlavors();calculate()}
function useSteep(){if(!recSteep)return;$('steepDays').value=recSteep;$('lblSteep').value=recSteep;updateLabel();toast(`⏳ Steep ingesteld op ${recSteep} dagen`)}
function addAutoSteep(T){T=T||Date.now();const nb=T+864e5*(recSteep||parseInt($('steepDays').value)||7)<=Date.now();steep.push({id:Date.now()+1,name:$('recipeName').value||'Batch',date:dqLoc(T),start:T,...(nb?{notified:true}:{}),days:recSteep||parseInt($('steepDays').value)||7,rating:0,notes:''});renderSteep()}

function maxBatch(fl){let m=Infinity;for(const f of fl){if(!f.name||!(+f.pct>0))continue;const L=findInv(f.name);if(!L)return null;m=Math.min(m,L.ml/(f.pct/100))}return isFinite(m)?Math.floor(m):null}
function showMax(){const m=maxBatch(flavors);$('maxB').innerHTML=subHint()+(m==null?'':`📦 Met je voorraad kun je maximaal <b>${m} ml</b> mixen. <a href="#" style="color:var(--ac)" onclick="$('targetMl').value=${m};calculate();return false">Gebruik</a>`)}
function chk(){const r=[...document.querySelectorAll('#res .rr')];if(r.length&&r.every(x=>x.classList.contains('dn'))){toast('🎉 Alles toegevoegd: schudden en laten steepen!');navigator.vibrate?.(200)}}
function renderDash(){
 const t=log.reduce((a,l)=>a+l.ml,0),c=log.reduce((a,l)=>a+l.cost,0);
 $('dStats').innerHTML=[[log.length,'batches'],[t,'ml gemixt'],['€'+c.toFixed(2),'uitgegeven'],['€'+(t?c/t:0).toFixed(3),'per ml']].map(([v,l])=>`<div class="st"><b>${v}</b><span>${l}</span></div>`).join('');
 const now=new Date(),ms=[...Array(6)].map((_,i)=>{const d=new Date(now.getFullYear(),now.getMonth()-5+i,1);return{k:d.getFullYear()*12+d.getMonth(),l:d.toLocaleDateString('nl-BE',{month:'short'}),v:0}});
 log.forEach(l=>{const d=new Date(l.t),m=ms.find(x=>x.k===d.getFullYear()*12+d.getMonth());if(m)m.v+=l.ml});
 const mx=Math.max(1,...ms.map(m=>m.v));
 $('dChart').innerHTML=`<svg viewBox="0 0 300 120" style="width:100%"><defs><linearGradient id="gb" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#22d3ee"/><stop offset="1" stop-color="#c084fc"/></linearGradient></defs>${ms.map((m,i)=>{const h=m.v/mx*75;return`<rect x="${i*50+10}" y="${95-h}" width="30" height="${Math.max(h,2)}" rx="6" fill="url(#gb)"/><text x="${i*50+25}" y="111" text-anchor="middle" font-size="10" fill="#8b9ab3">${m.l}</text><text x="${i*50+25}" y="${90-h}" text-anchor="middle" font-size="9" fill="#8b9ab3">${m.v||''}</text>`}).join('')}</svg>`;
 const al=[];
 steep.forEach(b=>{const left=Math.ceil(b.days-(Date.now()-(b.start||b.id))/864e5);if(left<=0)al.push(['bk',`✅ ${esc(b.name)} is klaar om te vapen`]);else if(left<=2)al.push(['ba',`⏳ ${esc(b.name)}: nog ${left} ${left>1?'dagen':'dag'} steepen`])});
 inventory.filter(i=>i.ml<=thr(i)).forEach(i=>al.push(['bw',`⚠️ ${esc(i.name)}: bijna op (${i.ml} ml)`]));bases.filter(b=>b.ml<=LOW[b.kind]).forEach(b=>al.push(['bw',`⚠️ ${esc(b.name)}: bijna op (${b.ml} ml)`]));
 {const pa=podAlerts();if(pa)al.push(['ba',pa])}try{gzAlerts().forEach(t=>al.push(['ba',t]))}catch{}if(bkDays()>0&&Date.now()-load('vape_lastbackup',0)>bkDays()*864e5)al.push(['ba','💾 Je laatste backup is ouder dan 7 dagen (of er is er nog geen). Exporteer er een in de tab Backup.']);
 {const ready=liquids.reduce((a,l)=>a+(l.ml||0),0),d=price.day;if(d>0){const days=ready/d,end=new Date(Date.now()+days*864e5),st=recSteep||7,start=new Date(end.getTime()-st*864e5),f=x=>x.toLocaleDateString('nl-BE',{day:'numeric',month:'short'});$('dRun').innerHTML=`Je hebt <b>${ready.toFixed(0)} ml</b> gemengde liquid: genoeg voor ±<b>${Math.floor(days)} dagen</b> (tot ${f(end)}). ${start<=Date.now()?'Start je volgende batch <b>nu</b>':'Start je volgende batch uiterlijk op <b>'+f(start)+'</b>'}, rekening houdend met ±${st} dagen steepen.`;if(days<st+3)al.push(['bw','⏳ Je liquid raakt binnenkort op: start een nieuwe batch.'])}else $('dRun').textContent='Vul je dagverbruik in om te zien hoelang je voorraad reikt.'}
 $('dAlerts').innerHTML=al.map(a=>`<div class="it"><span class="bg ${a[0]}" style="margin:0;font-size:.75rem">${a[1]}</span></div>`).join('')||'<p class="note">Alles in orde 🎉</p>';
 $('dSave').textContent=t?`Je hebt ongeveer €${(t/10*price.shop-c).toFixed(2)} bespaard ten opzichte van kant-en-klare liquid (${t} ml à €${price.shop}/10 ml). Dit is een schatting.`:'Mix een batch om je besparing te zien.';renderSave2();
}
const enc=r=>'ELAB1:'+btoa(unescape(encodeURIComponent(JSON.stringify({n:r.name,ml:r.targetMl,nic:r.targetNic,vg:r.targetVg,t:r.nicType,f:r.flavors.map(f=>[f.name,f.pct])}))));
function shareRecipe(i){$('shareCode').value=enc(saved[i]);$('shareCode').select();toast('📤 Deelcode staat klaar');try{if(navigator.share&&matchMedia('(pointer:coarse)').matches)navigator.share({title:saved[i].name,text:$('shareCode').value}).catch(()=>{})}catch{}}
function copyCode(){const v=$('shareCode').value;v?copy(v,'📋 Code gekopieerd'):toast('Geen code om te kopiëren')}
function importCode(){
 try{const v=$('shareCode').value.trim();if(!v.startsWith('ELAB1:'))throw 0;const d=JSON.parse(decodeURIComponent(escape(atob(v.slice(6)))));if(!d.n||!Array.isArray(d.f))throw 0;
  saved.push({id:Date.now(),name:String(d.n).slice(0,60),targetMl:+d.ml||60,targetNic:+d.nic||0,targetVg:+d.vg||70,nicType:d.t==='salts'?'salts':'freebase',flavors:d.f.slice(0,20).map(([n,q])=>({name:String(n).slice(0,60),pct:+q||0}))});
  sv();$('shareCode').value='';toast('✅ Recept geïmporteerd')}catch{toast('❌ Ongeldige deelcode')}}

function renderRecent(){$('recent').innerHTML=saved.map((r,i)=>[r,i]).sort((a,b)=>b[0].id-a[0].id).slice(0,4).map(([r,i])=>`<span class="chip" onclick="loadSaved(${i})">⚡ ${esc(r.name)}</span>`).join('')}
function drawBottle(){
 const c=calc(),seg=[[c.vgMl,'--ok'],[c.pgMl,'--ac'],[c.mixMl,'--tl'],[c.bMl,'--pk'],[c.flMl,'--am'],[c.nicMl,'--pu']],tot=seg.reduce((a,x)=>a+(x[0]||0),0)||1;let y=138;
 const rects=seg.map(([v,col])=>{const h=v/tot*96;y-=h;return`<rect x="20" y="${y.toFixed(1)}" width="80" height="${h.toFixed(1)}" style="fill:var(${col})"/>`}).join('');
 $('bottle').innerHTML=`<svg viewBox="0 0 120 150" width="150" style="filter:drop-shadow(0 8px 18px rgba(0,0,0,.35))"><defs><clipPath id="bc"><rect x="20" y="42" width="80" height="96" rx="14"/></clipPath></defs><rect x="46" y="14" width="28" height="30" rx="4" fill="none" stroke="var(--mu)" stroke-width="2"/><rect x="42" y="4" width="36" height="12" rx="4" style="fill:var(--ac)"/><g clip-path="url(#bc)"><rect x="20" y="42" width="80" height="96" fill="rgba(148,163,184,.12)"/>${rects}<rect x="26" y="42" width="8" height="96" fill="#fff" opacity=".18"/></g><rect x="20" y="42" width="80" height="96" rx="14" fill="none" stroke="var(--mu)" stroke-width="2"/><text x="60" y="96" text-anchor="middle" font-size="16" font-weight="800" fill="#fff" style="paint-order:stroke;stroke:rgba(0,0,0,.55);stroke-width:3px">${c.ml} ml</text></svg>`}

/* Autocomplete */
const COMMON=['Capella - Sweet Strawberry','Capella - Vanilla Custard V2','Capella - Golden Pineapple','Capella - Juicy Peach','Capella - Double Apple','Capella - Blueberry Extra','Capella - Watermelon','Capella - Cool Mint','Capella - French Vanilla V2','Capella - Sugar Cookie V2','Capella - Raspberry','Capella - Lemon Sicily','TPA - Bavarian Cream','TPA - Peppermint','TPA - Vanilla Swirl','TPA - Strawberry Ripe','TPA - Marshmallow','TPA - Cheesecake Graham Crust','TPA - Banana Cream','TPA - Vanilla Bean Ice Cream','TPA - Menthol Arctic','Inawera - Custard'];
const acEl=$('ac');let acL=[],acI=0,acPick=null;
const acHide=()=>{acEl.style.display='none';acL=[]};
function acPaint(){acEl.innerHTML=acL.map((x,i)=>`<div class="${i===acI?'on':''}" data-i="${i}"><span>${esc(x.n)}</span><small>${esc(x.m||'')}</small></div>`).join('')}
function acSrc(t){
 if(t.closest?.('#flavors')&&t.type==='text'){const row=t.closest('.fr'),i=[...document.querySelectorAll('#flavors .fr')].indexOf(row),have=new Set(inventory.map(x=>x.name));
  return{items:[...inventory.map(x=>({n:x.name,m:`${x.rec?x.rec+'% · ':''}${x.ml} ml`})),...COMMON.filter(n=>!have.has(n)).map(n=>({n,m:'nieuw'}))],pick:n=>{t.value=n;updFlavor(i,'name',n)}}}
 if(t.id==='invName'){const have=new Set(inventory.map(x=>x.name));return{items:COMMON.filter(n=>!have.has(n)).map(n=>({n,m:'suggestie'})),pick:n=>{t.value=n}}}
 if(t.id==='recipeName')return{items:saved.map((r,i)=>({n:r.name,m:'📖 laden',i})),pick:(n,x)=>{applyR(saved[x.i])}};
 if(t.id==='steepName')return{items:[...saved.map(r=>({n:r.name,m:'recept'})),...presets.map(r=>({n:r.name,m:'idee'}))],pick:n=>{t.value=n}};
 return null}
function acRun(t){
 const src=acSrc(t);if(!src)return acHide();
 const q=t.value.toLowerCase().split(/\s+/).filter(Boolean);
 acL=src.items.map(it=>{const n=it.n.toLowerCase();let sc=0;for(const w of q){const p=n.indexOf(w);if(p<0)return null;sc+=p}return{...it,sc}}).filter(Boolean).sort((a,b)=>a.sc-b.sc).slice(0,8);
 if(!acL.length||(acL.length===1&&acL[0].n.toLowerCase()===t.value.trim().toLowerCase()))return acHide();
 const r=t.getBoundingClientRect();Object.assign(acEl.style,{display:'block',left:r.left+'px',top:r.bottom+4+'px',width:Math.max(r.width,250)+'px'});
 acI=0;acPick=src.pick;acPaint()}
const acChoose=i=>{const x=acL[i];if(!x)return;acPick(x.n,x);acHide()};
document.addEventListener('input',e=>acRun(e.target));
document.addEventListener('focusin',e=>{if(!e.target.value)acRun(e.target)});
document.addEventListener('focusout',()=>setTimeout(acHide,150));
document.addEventListener('scroll',acHide,true);
acEl.addEventListener('mousedown',e=>{e.preventDefault();const d=e.target.closest('[data-i]');if(d)acChoose(+d.dataset.i)});
document.addEventListener('keydown',e=>{
 if(acEl.style.display!=='block')return;
 if(e.key==='ArrowDown'||e.key==='ArrowUp'){e.preventDefault();acI=(acI+(e.key==='ArrowDown'?1:-1)+acL.length)%acL.length;acPaint()}
 else if(e.key==='Enter'){e.preventDefault();acChoose(acI)}else if(e.key==='Escape')acHide()});

let bases=load('vape_bases',[{id:11,kind:'vg',name:'VG (glycerine)',ml:500},{id:12,kind:'pg',name:'PG (propyleenglycol)',ml:500},{id:13,kind:'mix',name:'Base 70VG/30PG',ml:250,vg:70},{id:14,kind:'nic',name:'Nic shot 20mg 50VG/50PG',ml:100,vg:50,mg:20,nt:'freebase'}]),bNt='freebase';
const KIND={vg:['🟢','Pure VG'],pg:['🔵','Pure PG'],mix:['🧪','Voorgemengd'],nic:['💜','Nicotine']},LOW={vg:100,pg:100,mix:100,nic:20};
['nicBaseMg','nicBaseVg'].forEach(id=>$(id).addEventListener('input',()=>{$('nicSel').value=''}));
function bKindUI(){const k=$('bKind').value;$('bVg').style.display=k==='mix'||k==='nic'?'':'none';$('bMg').style.display=k==='nic'?'':'none';$('bNt').style.display=k==='nic'?'':'none'}
function bSetNt(t){bNt=t;$('bnf').className=t==='freebase'?'fb':'';$('bns').className=t==='salts'?'salt':''}
function addBase(){
 const k=$('bKind').value,ml=parseFloat($('bMl').value)||0,vg=parseFloat($('bVg').value),mg=parseFloat($('bMg').value);let name=$('bName').value.trim();
 if((k==='mix'||k==='nic')&&!(vg>=0&&vg<=100))return toast('⚠️ Vul een VG-percentage in (0–100)');
 if(k==='nic'&&!(mg>0))return toast('⚠️ Vul de nicotinesterkte in (mg/ml)');
 if(!name)name=k==='nic'?`Nic ${mg}mg ${vg}VG/${100-vg}PG`:k==='mix'?`Base ${vg}VG/${100-vg}PG`:k==='vg'?'VG':'PG';
 bases.push({id:Date.now(),kind:k,name,ml,...($('bBuy').value?{buy:dqTs($('bBuy').value)}:{}),...($('bOpen').value?{open:dqTs($('bOpen').value)}:{}),...(k==='mix'||k==='nic'?{vg}:{}),...(k==='nic'?{mg,nt:bNt}:{})});
 ['bName','bMl','bVg','bMg','bBuy','bOpen'].forEach(i=>$(i).value='');renderBases();toast('✅ Toegevoegd aan basisvoorraad')}
function bSetD(i,k,v){const b=bases[i];if(!b)return;if(v)b[k]=dqTs(v);else delete b[k];renderBases()}
const updBase=(i,v)=>{bases[i].ml=parseFloat(v)||0;renderBases()};
const rmBase=i=>{undoPush('Basis verwijderd');bases.splice(i,1);renderBases()};
function renderBases(){
 store('vape_bases',bases);$('baseCount').textContent=`${bases.length} items`;
 const mx=Math.max(1,...bases.map(b=>b.ml));
 $('bases').innerHTML=bases.map((b,i)=>{
  const[ic,l]=KIND[b.kind],det=b.kind==='nic'?` · ${b.mg} mg/ml · ${b.vg}VG/${100-b.vg}PG · ${b.nt==='salts'?'salt':'freebase'}`:b.kind==='mix'?` · ${b.vg}VG/${100-b.vg}PG`:'',low=b.ml<=LOW[b.kind];
  return`<div class="it" style="flex-wrap:wrap"><div style="flex:1;min-width:0"><b style="font-size:.86rem">${ic} ${esc(b.name)}</b><div class="sub">${l}${det}</div><div class="bar" style="height:6px;margin:6px 0 0"><div style="width:${b.ml/mx*100}%;background:${low?'var(--no)':'var(--ok)'}"></div></div>${low?'<span class="bg bw">⚠️ Bijna op</span>':''}<div style="display:flex;gap:10px;flex-wrap:wrap;margin-top:6px"><label class="sub">📅 Gekocht <input type="date" class="dqi" value="${b.buy?dqD(b.buy):''}" max="${dqMax()}" onchange="bSetD(${i},'buy',this.value)"></label><label class="sub">📂 Aangebroken <input type="date" class="dqi" value="${b.open?dqD(b.open):''}" max="${dqMax()}" onchange="bSetD(${i},'open',this.value)"></label></div>${b.open?`<div class="sub" style="margin-top:4px">Aangebroken sinds ${gzAge(b.open)} dagen</div>`:''}</div><div style="display:flex;align-items:center;gap:6px"><input type="number" value="${b.ml}" onchange="updBase(${i},this.value)" style="width:76px;text-align:center"><span class="sub">ml</span><button class="x" onclick="rmBase(${i})">✕</button></div></div>`}).join('')||'<p class="note">Nog geen basisvoorraad.</p>';
 const opt=(k,cur,first)=>`<option value="">${first}</option>`+bases.filter(b=>b.kind===k).map(b=>`<option value="${b.id}"${String(b.id)===cur?' selected':''}>${esc(b.name)} (${b.ml} ml)</option>`).join('');
 const ns=$('nicSel').value,ms=$('mixSel').value;$('nicSel').innerHTML=opt('nic',ns,'Handmatig (geen voorraad)');$('mixSel').innerHTML=opt('mix',ms,'Geen (pure VG/PG)');
 calculate()}
function pickNic(){const b=bases.find(x=>String(x.id)===$('nicSel').value);if(!b)return calculate();$('nicBaseMg').value=b.mg;$('nicBaseVg').value=b.vg;setNicType(b.nt||'freebase')}
function showAfter(){
 const c=calc(),p=[];
 [['vg',c.vgMl,'VG'],['pg',c.pgMl,'PG']].forEach(([k,v,l])=>{const s=bases.filter(b=>b.kind===k);if(s.length)p.push(`${l} ${Math.max(0,s.reduce((a,b)=>a+b.ml,0)-v).toFixed(0)} ml`)});
 const px=bases.find(b=>b.kind==='mix'&&String(b.id)===$('mixSel').value);if(px)p.push(`premix ${Math.max(0,px.ml-c.mixMl).toFixed(0)} ml`);
 const nb=bases.find(b=>b.kind==='nic'&&String(b.id)===$('nicSel').value);if(nb)p.push(`nic ${Math.max(0,nb.ml-c.nicMl).toFixed(0)} ml`);
 $('afterMix').innerHTML=p.length?`🧴 Voorraad na dit mengsel: ${p.join(' · ')}`:''}
function takeKind(kind,ml,label,miss){
 if(!bases.some(x=>x.kind===kind))return;let need=ml;
 for(const b of bases.filter(x=>x.kind===kind&&x.ml>0)){const t=Math.min(b.ml,need);b.ml=+(b.ml-t).toFixed(2);need-=t;if(need<=1e-9)break}
 if(need>.05)miss.push(`${label} (${need.toFixed(1)} ml tekort)`)}
function useBases(miss,ov){blend.forEach(x=>{const L=liq(x.id),q=ov&&ov.liq&&ov.liq[x.id]!=null?ov.liq[x.id]:x.ml;if(!L||!(q>0))return;if(L.ml<q)miss.push(`${L.name} (${(q-L.ml).toFixed(1)} ml tekort)`);L.ml=Math.max(0,+(L.ml-q).toFixed(2))});store('vape_liquids',liquids);
 const c=calc(),nb=bases.find(b=>b.kind==='nic'&&String(b.id)===$('nicSel').value),px=bases.find(b=>b.kind==='mix'&&String(b.id)===$('mixSel').value);if(ov){c.nicMl=ov.nic;c.mixMl=ov.mix;c.vgMl=ov.vg;c.pgMl=ov.pg}
 if(nb&&c.nicMl>0){const t=Math.min(nb.ml,c.nicMl);nb.ml=+(nb.ml-t).toFixed(2);if(c.nicMl-t>.05)miss.push(`${nb.name} (${(c.nicMl-t).toFixed(1)} ml tekort)`)}
 if(px&&c.mixMl>0)px.ml=Math.max(0,+(px.ml-c.mixMl).toFixed(2));
 takeKind('vg',c.vgMl,'VG',miss);takeKind('pg',c.pgMl,'PG',miss);renderBases()}

let liquids=load('vape_liquids',[{id:21,name:'Strawberry Bavarian Custard (voorbeeld)',ml:40,nic:3,vg:70,nt:'freebase',flavors:[{name:'Capella - Sweet Strawberry',pct:6},{name:'TPA - Bavarian Cream',pct:3}],note:'Voorbeeldliquid: pas aan of verwijder',date:today(),cpm:0.12}]),blend=[],editLiqId=null,lNt='freebase';
const liq=id=>liquids.find(l=>String(l.id)===String(id)),svLiq=()=>store('vape_liquids',liquids);
const parseFl=t=>t.split('\n').map(x=>x.trim()).filter(Boolean).map(x=>{const m=x.match(/^(.*?)[,:;\s]+(\d+(?:[.,]\d+)?)\s*%?$/);return m?{name:m[1].trim(),pct:parseFloat(m[2].replace(',','.'))}:{name:x,pct:0}});
function aromaProfile(){const c=calc(),m={};blend.forEach(x=>{const L=liq(x.id);if(L&&x.ml>0)L.flavors.forEach(f=>{m[f.name]=(m[f.name]||0)+x.ml*f.pct/100})});flavors.forEach(f=>{if(f.name)m[f.name]=(m[f.name]||0)+c.ml*(+f.pct||0)/100});return Object.entries(m).map(([name,v])=>({name,pct:+(v/c.ml*100).toFixed(2)}))}
function lSetNt(t){lNt=t;$('lnf').className=t==='freebase'?'fb':'';$('lns').className=t==='salts'?'salt':''}
function renderBlend(){$('blend').innerHTML=blend.map((x,i)=>`<div class="fr"><select style="flex:2" onchange="setBlend(${i},'id',this.value)">${liquids.map(l=>`<option value="${l.id}"${String(l.id)===String(x.id)?' selected':''}>${esc(l.name)} (${l.ml} ml)</option>`).join('')}</select><input type="number" value="${x.ml}" min="0" step="1" oninput="setBlend(${i},'ml',parseFloat(this.value)||0)"><span class="sub">ml</span><button class="x" onclick="rmBlend(${i})">✕</button></div>`).join('')||'<p class="note">Nog geen liquids toegevoegd.</p>'}
function addBlend(){if(!liquids.length)return toast('⚠️ Voeg eerst liquids toe in de tab Liquids');blend.push({id:liquids[0].id,ml:10});renderBlend();calculate()}
const setBlend=(i,k,v)=>{blend[i][k]=k==='id'?+v:v;calculate()};
const rmBlend=i=>{blend.splice(i,1);renderBlend();calculate()};
function renderLiquids(){
 locDL();const q=($('lq').value||'').toLowerCase();if(!$('liqLoc')){$('lq').insertAdjacentHTML('afterend','<div id="liqLoc" class="chips" style="margin-bottom:10px"></div>')}$('liqLoc').innerHTML=locSel('liq');$('liqCount').textContent=`${liquids.length} liquids · ${liquids.reduce((a,l)=>a+l.ml,0).toFixed(0)} ml`;
 $('liqs').innerHTML=liquids.map((l,i)=>[l,i]).filter(([l])=>(!roomLF||l.room===roomLF)&&(!caseLF||l.case===caseLF)&&(!q||(l.name+' '+(l.room||'')+' '+(l.case||'')+' '+l.flavors.map(f=>f.name).join(' ')).toLowerCase().includes(q))).map(([l,i])=>`<div class="it" style="flex-wrap:wrap"><div style="flex:1;min-width:0"><b style="font-size:.88rem">${esc(l.name)}</b><div class="sub">${l.kind?(l.kind==='short'?'🧴 Shortfill ':'🧪 Longfill ')+l.ml+'/'+(l.bottle||l.ml)+' ml · ':''}${l.nic} mg/ml · ${l.vg}VG/${100-l.vg}PG · ${l.nt==='salts'?'salt':'freebase'} · ${esc(l.date||'')}</div><div class="sub" style="color:var(--am)">${l.flavors.map(f=>`${esc(f.name)} ${f.pct}%`).join(' · ')||"geen aroma's"}</div>${l.note?`<div class="sub">📝 ${esc(l.note)}</div>`:''}${(l.room||l.case)?`<div class="sub">📍 ${esc(locOf(l))}</div>`:''}</div><div style="display:flex;align-items:center;gap:6px"><input type="number" value="${l.ml}" onchange="updLiq(${i},this.value)" style="width:76px;text-align:center"><span class="sub">ml</span></div><div style="flex-basis:100%;display:flex;gap:6px;margin-top:8px"><button class="b2 sm" style="flex:1" onclick="liqToRecipe(${i})">✏️ Laden als recept</button><button class="b2 sm" style="flex:1" onclick="liqToBlend(${i})">🍶 In mix</button><button class="b2 sm" onclick="liqEdit(${i})">⚙️</button><button class="b2 sm" onclick="vpTog(${i})" title="Dampgedrag">💨</button><button class="x" onclick="rmLiq(${i})">✕</button></div>${liqLocHTML(l,i)}${vpI===i?vpPanel(l,i):vpSum(l)}</div>`).join('')||'<p class="note">Geen liquids gevonden.</p>'}
const updLiq=(i,v)=>{liquids[i].ml=parseFloat(v)||0;svLiq();renderLiquids();renderBlend();calculate()};
function rmLiq(i){undoPush('Liquid verwijderd');const id=liquids[i].id;liquids.splice(i,1);blend=blend.filter(b=>String(b.id)!==String(id));svLiq();renderLiquids();renderBlend();calculate()}
function liqToRecipe(i){const l=liquids[i];applyR({name:l.name+' v2',targetMl:l.ml||60,targetNic:l.nic,targetVg:l.vg,nicType:l.nt,flavors:structuredClone(l.flavors),blend:[]});toast('✏️ Liquid geladen als nieuw recept')}
function liqToBlend(i){const l=liquids[i];blend.push({id:l.id,ml:Math.min(l.ml,20)||10});renderBlend();calculate();switchTab('calc');toast(`🍶 ${l.name} toegevoegd aan de mix`)}
function liqFromRecipe(){const c=calc();$('lName2').value=$('recipeName').value;$('lMl').value=c.ml;$('lNic').value=c.nic;$('lVg').value=c.vg;lSetNt(nicType);$('lFl').value=aromaProfile().map(f=>`${f.name}, ${f.pct}`).join('\n')}
function liqEdit(i){const l=liquids[i];editLiqId=l.id;$('lName2').value=l.name;$('lMl').value=l.ml;$('lNic').value=l.nic;$('lVg').value=l.vg;lSetNt(l.nt||'freebase');$('lFl').value=l.flavors.map(f=>`${f.name}, ${f.pct}`).join('\n');$('lNote').value=l.note||'';$('lDate').value=dqOf(l);$('lAdd').textContent='💾 Wijzigingen opslaan';scrollTo({top:0,behavior:'smooth'})}
function addLiquid(){
 const name=$('lName2').value.trim();if(!name)return toast('⚠️ Geef de liquid een naam');
 const o={name,ml:parseFloat($('lMl').value)||0,nic:parseFloat($('lNic').value)||0,vg:Math.min(100,Math.max(0,parseFloat($('lVg').value)||0)),nt:lNt,flavors:parseFl($('lFl').value),note:$('lNote').value.trim()};
 const LT=dqPick('lDate');if(editLiqId){const l=liq(editLiqId);if(l){Object.assign(l,o);if($('lDate').value){l.t=LT;l.date=dqLoc(LT)}}}else{liquids.unshift({id:Date.now(),t:LT,date:dqLoc(LT),cpm:0,...o})}
 editLiqId=null;['lName2','lMl','lFl','lNote','lDate'].forEach(i=>$(i).value='');$('lNic').value=0;$('lVg').value=70;$('lAdd').textContent='+ Toevoegen aan database';
 svLiq();renderLiquids();renderBlend();calculate();toast('✅ Opgeslagen in database')}
function addLiquidFromBatch(T){T=T||Date.now();const ml=num('targetMl');liquids.unshift({id:Date.now()+2,t:T,name:$('recipeName').value||'Batch',ml,nic:num('targetNic'),vg:num('targetVg'),nt:nicType,flavors:aromaProfile(),note:'',date:dqLoc(T),cpm:ml?lastCost/ml:0});svLiq();renderLiquids();renderBlend()}

let bottles=load('vape_bottles',[]);
const f1=v=>isFinite(v)?v.toFixed(1):'–';
function renderBottle(){
 const keep=id=>$(id).value;const p=keep('fPre'),sr=keep('fSrc'),lq=keep('fLiq');
 $('fPre').innerHTML='<option value="">Nieuw / handmatig</option>'+bottles.map(b=>`<option value="${b.id}"${String(b.id)===p?' selected':''}>${esc(b.name)}</option>`).join('');
 $('fSrc').innerHTML='<option value="man">VG % handmatig</option><option value="rec">Huidig recept</option>'+liquids.map(l=>`<option value="L${l.id}"${'L'+l.id===sr?' selected':''}>${esc(l.name)}</option>`).join('');
 if(sr&&[...$('fSrc').options].some(o=>o.value===sr))$('fSrc').value=sr;
 $('fLiq').innerHTML='<option value="">Kies liquid...</option>'+liquids.map(l=>`<option value="${l.id}"${String(l.id)===lq?' selected':''}>${esc(l.name)} (${l.ml} ml)</option>`).join('');
 fCalc()}
function fSave(){
 const name=$('fName').value.trim()||($('fPre').selectedOptions[0]?.text);if(!name||$('fPre').value===''&&!$('fName').value.trim())return toast('⚠️ Geef het flesje een naam');
 const o={name,C:num('fC'),W:num('fW'),B:num('fB'),T:num('fT'),Mx:num('fMax'),Kv:num('fKv'),Kh:num('fKh')},ex=bottles.find(b=>String(b.id)===$('fPre').value&&b.name===name);
 if(ex)Object.assign(ex,o);else bottles.push({id:Date.now(),...o});
 store('vape_bottles',bottles);renderBottle();toast('✅ Flesje opgeslagen')}
function fLoad(){const b=bottles.find(x=>String(x.id)===$('fPre').value);if(!b)return;$('fName').value=b.name;$('fC').value=b.C||'';$('fD').value=b.C?(b.C/Math.PI).toFixed(1):'';$('fW').value=b.W;$('fB').value=b.B;$('fT').value=b.T||'';$('fMax').value=b.Mx||'';$('fKv').value=b.Kv||'';$('fKh').value=b.Kh||'';fCalc()}
function fDel(){const i=bottles.findIndex(x=>String(x.id)===$('fPre').value);if(i<0)return toast('Kies eerst een opgeslagen flesje');undoPush('Flesje verwijderd');bottles.splice(i,1);store('vape_bottles',bottles);renderBottle()}
function fVgPct(){const sr=$('fSrc').value;let vg=num('fVg',70);if(sr==='rec')vg=num('targetVg');else if(sr.startsWith('L')){const l=liq(sr.slice(1));if(l)vg=l.vg}$('fVg').value=vg;$('fVg').disabled=sr!=='man';return vg}
let fEst=0;
function fCalc(){
 const C=num('fC'),H=num('fH'),W=num('fW'),B=num('fB'),G=num('fG'),T=num('fT'),Kv=num('fKv'),Kh=num('fKh'),Mx=num('fMax'),Tg=num('fTarget'),Pv=num('fPrev');
 const vg=fVgPct(),dens=vg/100*D.VG+(1-vg/100)*D.PG,he=Math.max(0,H-B),ri=Math.max(0,C/(2*Math.PI)-W),m=[];
 if(C>0&&H>0)m.push(['📐 Geometrie (cilinder)',Math.PI*ri*ri*he/1000]);
 if(Kv>0&&Kh>B&&H>0)m.push(['🎯 Kalibratie (lineair)',Kv*he/(Kh-B)]);
 if(G>0&&T>0&&G>T)m.push(['⚖️ Gewicht (netto ÷ dichtheid)',(G-T)/dens]);
 const vals=m.map(x=>x[1]),est=vals.length?vals.reduce((a,b)=>a+b,0)/vals.length:0;fEst=est;
 const spread=vals.length>1?(Math.max(...vals)-Math.min(...vals))/est:0,pi=Math.PI*ri*ri/1000;
 $('fStats').innerHTML=[[est?f1(est)+' ml':'–','geschat'],[est?f1(est*dens)+' g':'–','netto'],[dens.toFixed(3),'g/ml'],[pi?pi.toFixed(2):'–','ml per mm']].map(([v,l])=>`<div class="st"><b>${v}</b><span>${l}</span></div>`).join('');
 let h=m.map(([l,v])=>`<div class="rr"><span>${l}</span><span class="rv">${f1(v)} ml</span></div>`).join('')||'<p class="note" style="padding-top:8px">Vul omtrek + hoogte, een kalibratie of bruto- en leeggewicht in.</p>';
 if(est&&Mx>0)h+=`<div class="rr"><span>Vulling</span><span class="rv">${Math.min(100,est/Mx*100).toFixed(0)}% van ${Mx} ml</span></div><div class="rr"><span>Ruimte over</span><span class="rv">${f1(Math.max(0,Mx-est))} ml</span></div>`;
 if(est&&Tg>est){const add=Tg-est;h+=`<div class="rr"><span>Aanvullen tot ${Tg} ml</span><span class="rv" style="color:var(--ok)">+${f1(add)} ml / ${f1(add*dens)} g</span></div>`;if(G>0)h+=`<div class="rr"><span>Wegen tot brutogewicht</span><span class="rv">${(G+add*dens).toFixed(2)} g</span></div>`}
 if(Pv>G&&G>0)h+=`<div class="rr"><span>Verbruikt sinds vorige weging</span><span class="rv">${f1((Pv-G)/dens)} ml / ${(Pv-G).toFixed(2)} g</span></div>`;
 $('fRes').innerHTML=h;fTable(ri,Mx,B);
 const w=[];if(spread>.1)w.push(`⚠️ De methodes wijken ${(spread*100).toFixed(0)}% van elkaar af: controleer glasdikte, bodemdikte, tarra en of het flesje cilindrisch is. Kalibreren helpt.`);
 if(Mx>0&&est>Mx*1.02)w.push('⚠️ Het geschatte volume is groter dan het maximum van het flesje.');
 $('fWarn').innerHTML=w.map(x=>`<div>${x}</div>`).join('');
 const fr=Mx>0&&est?Math.min(1,est/Mx):null;
 $('fViz').innerHTML=fr==null?'':`<svg viewBox="0 0 80 130" width="90" style="margin-bottom:10px;filter:drop-shadow(0 8px 16px rgba(0,0,0,.3))"><defs><clipPath id="fc"><rect x="12" y="34" width="56" height="90" rx="10"/></clipPath></defs><rect x="30" y="8" width="20" height="28" rx="3" fill="none" stroke="var(--mu)" stroke-width="2"/><rect x="28" y="2" width="24" height="9" rx="3" style="fill:var(--ac)"/><g clip-path="url(#fc)"><rect x="12" y="${124-90*fr}" width="56" height="${90*fr}" style="fill:var(--pk)" opacity=".85"/></g><rect x="12" y="34" width="56" height="90" rx="10" fill="none" stroke="var(--mu)" stroke-width="2"/><text x="40" y="84" text-anchor="middle" font-size="12" font-weight="800" fill="#fff" style="paint-order:stroke;stroke:rgba(0,0,0,.55);stroke-width:3px">${f1(est)} ml</text></svg>`}
function fSync(){const l=liq($('fLiq').value);if(!l)return toast('⚠️ Kies eerst een liquid');if(!fEst)return toast('⚠️ Er is nog geen schatting');l.ml=+fEst.toFixed(1);svLiq();renderLiquids();renderBlend();renderBottle();calculate();toast(`💾 ${l.name}: ${l.ml} ml opgeslagen`)}

let gemImg=null,lraf=0;
const TT={art:'DIY E-LIQUID LAB',tech:'** DIY LAB TECH **',vintage:'~ APOTHECARY DIY ~',inverted:'DIY E-LIQUID LAB',grid:'[ DIY LAB SPECIFICATION ]',standard:'PREMIUM DIY LAB'},B4=[0,8,2,10,12,4,14,6,3,11,1,9,15,7,13,5];
const CRC=(()=>{const t=[];for(let n=0;n<256;n++){let c=n;for(let k=0;k<8;k++)c=c&1?0xEDB88320^(c>>>1):c>>>1;t[n]=c>>>0}return b=>{let c=-1;for(const v of b)c=t[(c^v)&255]^(c>>>8);return(c^-1)>>>0}})();
async function pngDpi(blob){const u=new Uint8Array(await blob.arrayBuffer()),ch=new Uint8Array(21),dv=new DataView(ch.buffer);dv.setUint32(0,9);ch.set([112,72,89,115],4);dv.setUint32(8,11811);dv.setUint32(12,11811);ch[16]=1;dv.setUint32(17,CRC(ch.subarray(4,17)));const o=new Uint8Array(u.length+21);o.set(u.subarray(0,33));o.set(ch,33);o.set(u.subarray(33),54);return new Blob([o],{type:'image/png'})}
function labelSpec(){const z=$('lblSize').value;let mw,mh;if(z==='custom'){mw=Math.min(200,Math.max(10,num('lblW',50)));mh=Math.min(200,Math.max(10,num('lblH',50)))}else[mw,mh]=z.split('x').map(Number);return{mw,mh,W:Math.round(mw/25.4*300),H:Math.round(mh/25.4*300)}}
function post(cv,mode){
 if(mode==='color')return cv;const x=cv.getContext('2d'),d=x.getImageData(0,0,cv.width,cv.height),a=d.data,W=cv.width;
 for(let i=0;i<a.length;i+=4){let l=.299*a[i]+.587*a[i+1]+.114*a[i+2];if(mode==='bw'){const p=i>>2,t=(B4[((Math.floor(p/W)&3)<<2)+((p%W)&3)]+.5)/16*255;l=l>t?255:0}a[i]=a[i+1]=a[i+2]=l}
 x.putImageData(d,0,0);return cv}
function drawLabel(W,H,mode){
 const th=$('bgTheme').value,cv=document.createElement('canvas');cv.width=W;cv.height=H;const x=cv.getContext('2d');
 if(gemImg){const k=Math.max(W/gemImg.width,H/gemImg.height),dw=gemImg.width*k,dh=gemImg.height*k;x.fillStyle='#fff';x.fillRect(0,0,W,H);x.drawImage(gemImg,(W-dw)/2,(H-dh)/2,dw,dh);window._lblSkip=0;qrOverlay(x,W,H);return post(cv,mode)}
 const s=Math.min(W,H)/600*(H<W?1.3:1),m=Math.round(Math.min(W,H)*.045),c=calc(),art=th==='art',pr=blend.length?aromaProfile():flavors.filter(f=>f.name).map(f=>({name:f.name,pct:f.pct}));
 const nic=num('targetNic'),pct=(nic/10).toLocaleString('nl-BE',{maximumFractionDigits:2}),name=($('recipeName').value||'Custom DIY').toUpperCase(),o=$('lblOwner').value.trim(),bt=$('lblBatch').value.trim(),warn=$('lblWarn').checked&&nic>0&&H>=300;
 if(art)x.drawImage(bgSource(W,H),0,0);else{x.fillStyle='#fff';x.fillRect(0,0,W,H)}
 x.strokeStyle='#000';x.textBaseline='alphabetic';
 let rs=0;const F=px=>{x.font=`bold ${Math.max(8,Math.round(px*s))}px "Courier New",monospace`};
 const T=(t,px,y,al='center',col='#000')=>{F(px);x.fillStyle=col;x.textAlign=al;x.fillText(t,al==='left'?m*1.7:al==='right'?W-m*1.7-rs:W/2,y)};
 const fit=(t,px,mw)=>{let p=px;F(p);while(p>10&&x.measureText(t).width>mw){p--;F(p)}return p};
 const panel=(y,h,fill)=>{x.fillStyle=fill||(art?'rgba(255,255,255,.9)':'#fff');x.beginPath();x.roundRect(m,y,W-2*m,Math.max(4,h),art?14*s:0);x.fill();x.lineWidth=3*s;x.stroke()};
 if(!art){x.lineWidth=(th==='grid'?4:6)*s;x.strokeRect(m/2,m/2,W-m,H-m);if(th==='vintage'){x.lineWidth=2*s;x.strokeRect(m,m,W-2*m,H-2*m)}}
 let y=Math.round(m*1.1);const hh=118*s,hc=th==='inverted'?'#fff':'#000';
 panel(y,hh,th==='inverted'?'#000':null);T(TT[th],19,y+34*s,'center',hc);T(name,fit(name,34,W-4*m),y+86*s,'center',hc);
 const wh=warn?64*s:0,fh=(o||bt?88:58)*s,wy=H-Math.round(m*1.1)-wh,fy=(warn?wy-8*s:H-Math.round(m*1.1))-fh,my=y+hh+8*s;
 panel(my,fy-8*s-my);let yy=my+42*s;const qs=Math.min(W*.3,(fy-8*s-my)*.5),qr=H>=300?qrPick(qs):null;if(qr)rs=Math.max(0,qr.q+24*s-.7*m);
 T(nic>0?`NICOTINE ${nic} MG/ML`:'NICOTINEVRIJ 0 MG/ML',19,yy);yy+=26*s;
 T(`${c.vg}VG / ${c.pg}PG  |  ${c.ml} ML  |  ${nicType==='salts'?'NIC SALT':'FREEBASE'}`,16,yy);yy+=14*s;
 x.lineWidth=2*s;x.beginPath();x.moveTo(m*1.7,yy);x.lineTo(W-m*1.7-(qr&&fy-22*s-qr.q<yy+6*s?rs:0),yy);x.stroke();yy+=26*s;
 let sk=0;pr.forEach(f=>{if(yy>fy-18*s){sk++;return}T('• '+f.name,15,yy,'left');T(f.pct+'%',15,yy,'right');yy+=24*s});window._lblSkip=sk;rs=0;if(qr)qrDraw(x,qr,W-m-18*s-qr.q,fy-8*s-14*s-qr.q);
 panel(fy,fh);T(`DATUM ${today()}  |  STEEP ${$('lblSteep').value||0}D`,15,fy+34*s);
 if(o||bt)T([o&&'VOOR: '+o.toUpperCase(),bt&&bt.toUpperCase()].filter(Boolean).join('  |  '),13,fy+66*s);
 if(warn){
  x.fillStyle='#000';x.fillRect(m,wy,W-2*m,wh);const tx=m+14*s,ty=wy+wh/2;
  x.fillStyle='#fff';x.beginPath();x.moveTo(tx+19*s,ty-20*s);x.lineTo(tx+39*s,ty+16*s);x.lineTo(tx-1*s,ty+16*s);x.closePath();x.fill();
  x.fillStyle='#000';x.fillRect(tx+17*s,ty-8*s,4*s,15*s);x.fillRect(tx+17*s,ty+9*s,4*s,4*s);
  x.fillStyle='#fff';x.textAlign='left';const lw=W-2*m-62*s;
  [['BEVAT NICOTINE - ZEER VERSLAVEND',.4],['18+  -  BUITEN BEREIK VAN KINDEREN',.8]].forEach(([t,f])=>{F(fit(t,14,lw));x.fillText(t,m+54*s,wy+wh*f)})}
 return post(cv,mode)}
function renderLabel(){
 const sp=labelSpec(),cv=$('lblCanvas'),src=drawLabel(sp.W,sp.H,$('lblMode').value);
 $('lblCust').style.display=$('lblSize').value==='custom'?'':'none';
 cv.width=sp.W;cv.height=sp.H;cv.getContext('2d').drawImage(src,0,0);cv.style.width=Math.min(sp.W*.7,560)+'px';
 const rt=gemImg?Math.abs(gemImg.width/gemImg.height/(sp.mw/sp.mh)-1):0;
 $('lblInfo').textContent=`${sp.mw} × ${sp.mh} mm · ${sp.W} × ${sp.H} px (300 dpi)`+(gemImg?(rt>.05?' · geïmporteerd etiket wordt bijgesneden: vraag Gemini om exact deze verhouding':' · geïmporteerd etiket'):'')+(window._qrNote||'');
 $('gPrompt').value=gemPrompt();try{labCheck()}catch{}}
function updateLabel(){if(!$('tab-saved').classList.contains('on'))return;cancelAnimationFrame(lraf);lraf=requestAnimationFrame(renderLabel)}
function gemPrompt(){
 const{mw,mh,W,H}=labelSpec(),c=calc(),pr=blend.length?aromaProfile():flavors.filter(f=>f.name).map(f=>({name:f.name,pct:f.pct})),nic=num('targetNic'),pct=(nic/10).toLocaleString('nl-BE',{maximumFractionDigits:2});
 const name=$('recipeName').value||'Custom DIY',o=$('lblOwner').value.trim(),bt=$('lblBatch').value.trim(),warn=$('lblWarn').checked&&nic>0,full=$('gMode').value==='full',st=$('gArt').value;
 const tn={tobacco:'tabak, rook en hout',fruit:'sappig fruit en bessen',cream:'romige custard, room en vanille',frost:'ijs, menthol en frisse kristallen',drinks:'drankjes, koffiebonen en bubbels',toxic:'futuristische laboratoriumsfeer'}[artThemes()[0]];
 const names=pr.map(f=>f.name.replace(/^[\w.]+\s*-\s*/,'')).join(', ')||'zoete smaken',or=mw>mh?'liggend':mw<mh?'staand':'vierkant';
 const dim=[`- Fysiek formaat: ${mw} x ${mh} mm (${or}), beeldverhouding ${mw}:${mh}.`,`- Resolutie: ${W} x ${H} pixels (300 dpi). Lever exact deze verhouding, zonder witte rand, zonder mockup, zonder flesje en zonder schaduw.`];
 const kl=['- Uitsluitend grijstinten (zwart, wit en grijs), geen enkele kleur.','- Hoog contrast, geschikt voor een zwart-wit of thermische etikettenprinter. Gebruik duidelijke vlakken en lijnen en vermijd zeer fijne verlopen.'];
 const beeld=`- Maak een originele ${st} in grijstinten die past bij de smaak (${tn}; aroma's: ${names}).`;
 const tekst=[`- Naam (groot): ${name}`,nic>0?`- Nicotine (klein, bescheiden lettertype): ${nic} mg/ml, type ${nicType==='salts'?'nic salt':'freebase'}. Vermeld alleen mg/ml, GEEN percentage`:'- Nicotinevrij: 0 mg/ml',`- Verhouding: ${c.vg}VG / ${c.pg}PG`,`- Inhoud: ${c.ml} ml`,`- Aroma's: ${pr.map(f=>`${f.name} ${f.pct}%`).join(', ')||'geen'}`,`- Steep: ${$('lblSteep').value||0} dagen`,`- Datum: ${today()}`];
 if(o)tekst.push('- Voor: '+o);if(bt)tekst.push('- Batch: '+bt);
 if($('lblQr')&&$('lblQr').checked)tekst.push('- Laat rechtsonder een leeg wit vierkant van ongeveer 20 x 20 mm vrij (geen beeld of tekst), daar komt later een QR-code.');if(warn)tekst.push('- Waarschuwing in een zwart vlak onderaan, met een wit gevarendriehoekje met uitroepteken: "Bevat nicotine. Zeer verslavend. Niet voor personen onder 18. Buiten bereik van kinderen."');
 if(!full)return['Maak een achtergrondafbeelding voor een etiket van een zelfgemaakt e-liquid flesje. Lever een enkele PNG.','','AFMETINGEN',...dim,'','KLEUR',...kl,'','BEELD',beeld,'- Houd het midden van het beeld rustig en laag in contrast (ruim 60% van het oppervlak), zodat daar later tekst overheen kan.','- GEEN tekst, GEEN letters, GEEN cijfers, geen logo\'s, geen personen en geen merknamen in het beeld.'].join('\n');
 return['Ontwerp een etiket voor een zelfgemaakt e-liquid flesje en lever het als een enkele PNG.','','AFMETINGEN',...dim,'- Houd 2 mm (ca. '+Math.round(2/25.4*300)+' px) veilige marge vrij van tekst.','','KLEUR',...kl,'','TEKST (letterlijk overnemen, niets toevoegen of verzinnen, elk cijfer controleren)',...tekst,'','BEELD',beeld,'- Gebruik het beeld als achtergrond of in een afgebakend vlak zodat alle tekst goed leesbaar blijft (donkere tekst op lichte vlakken of omgekeerd).','- Geen merklogo\'s, geen echte merknamen, geen personen en geen extra tekst in het beeld.','','LAYOUT','- Bovenaan de naam, daaronder klein de nicotinesterkte in mg/ml (geen percentage), in het midden de aroma\'s, onderaan inhoud, VG/PG, datum en steep'+(warn?', en helemaal onderaan de waarschuwing.':'.'),'- Minimale tekstgrootte ca. 6 pt (ca. 25 px bij 300 dpi).','','Controleer ten slotte of alle tekst en cijfers exact overeenkomen met de gegevens hierboven.'].join('\n')}
function copyPrompt(){copy($('gPrompt').value,'📋 Instructie gekopieerd')}
function loadGem(e){const f=e.target.files[0];if(!f)return;const i=new Image(),r=new FileReader();i.onload=()=>{gemImg=i;updateLabel();toast('📥 Etiket geïmporteerd')};r.onload=()=>{i.src=r.result};r.readAsDataURL(f)}
const clearGem=()=>{gemImg=null;updateLabel();toast('Import verwijderd')};
function exportCanvas(cv,name){cv.toBlob(async b=>{if(!b)return toast('❌ Afbeelding maken mislukt');b=await pngDpi(b).catch(()=>b);if(typeof saveFile==='function')saveFile(name,b);else outFile(name,b)},'image/png')}
function downloadPNG(){if(!labGuard())return;bump('labels');const sp=labelSpec();exportCanvas(drawLabel(sp.W,sp.H,$('lblMode').value),`label_${($('recipeName').value||'liquid').replace(/\W+/g,'_')}_${sp.mw}x${sp.mh}mm.png`)}
async function printLabel(){if(!labGuard())return;
 const sp=labelSpec(),u=drawLabel(sp.W,sp.H,$('lblMode').value).toDataURL('image/png');
 let st=$('pgStyle');if(!st){st=document.createElement('style');st.id='pgStyle';document.head.appendChild(st)}
 st.textContent=`@page{size:${sp.mw}mm ${sp.mh}mm;margin:0}`;
 let pa=$('pa');if(!pa){pa=document.createElement('div');pa.id='pa';document.body.appendChild(pa)}
 pa.innerHTML=`<img src="${u}" style="width:${sp.mw}mm;height:${sp.mh}mm;display:block">`;
 await pa.firstChild.decode().catch(()=>{});
 try{window.print()}catch{toast('⚠️ Printen is hier niet beschikbaar: download de PNG en print die op 100%')}}

/* ===== v3.9 extra's ===== */
function markBackup(){store('vape_lastbackup',Date.now())}
let instEv=null;
addEventListener('beforeinstallprompt',e=>{e.preventDefault();instEv=e;['inst','inst2'].forEach(i=>{const b=$(i);if(b)b.style.display=''})});
addEventListener('appinstalled',()=>{instEv=null;['inst','inst2'].forEach(i=>{const b=$(i);if(b)b.style.display='none'});toast('✅ App geïnstalleerd')});
async function doInstall(){if(!instEv)return toast('Gebruik het browsermenu: Toevoegen aan startscherm');instEv.prompt();try{await instEv.userChoice}catch{}instEv=null;['inst','inst2'].forEach(i=>{const b=$(i);if(b)b.style.display='none'})}
async function outFile(name,blob){
 try{const f=new File([blob],name,{type:blob.type});if(navigator.canShare?.({files:[f]})&&matchMedia('(pointer:coarse)').matches){await navigator.share({files:[f],title:name});return}}catch(e){if(e&&e.name==='AbortError')return}
 const a=document.createElement('a');a.href=URL.createObjectURL(blob);a.download=name;a.click();setTimeout(()=>URL.revokeObjectURL(a.href),1500)}

/* Verras me */
const ADJ=['Gouden','Mistige','Elektrische','Stille','Wilde','Zijden','Arctische','Zonnige','Fluwelen','Nachtelijke','Zachte','Gloeiende'],NOUN=['Dageraad','Wolk','Droom','Storm','Zomer','Fluistering','Cascade','Echo','Oase','Nevel','Symfonie','Rimpeling'];
let lastSur=null;
const pick=a=>a[Math.floor(Math.random()*a.length)],short=n=>String(n).replace(/^[\w.]+\s*-\s*/,'');
function surprise(){bump('dice');
 const pool=inventory.filter(i=>i.ml>=3);if(pool.length<2)return $('surpr').innerHTML='<p class="note">Voeg minstens twee aroma\'s met voorraad toe in de tab Voorraad.</p>';
 const k=Math.min(pool.length,2+Math.floor(Math.random()*3)),ch=[...pool].sort(()=>Math.random()-.5).slice(0,k);
 let fl=ch.map(L=>({name:L.name,pct:L.rec||3,L}));const tot=fl.reduce((a,f)=>a+f.pct,0);if(tot>14)fl.forEach(f=>f.pct=f.pct*14/tot);
 fl=fl.map(f=>({name:f.name,pct:Math.max(.5,Math.round(f.pct*2)/2),L:f.L}));
 const vg=pick([50,60,70,80]),st=Math.max(0,...fl.map(f=>f.L.steep||0)),name=`${pick(ADJ)} ${pick(NOUN)}`;
 lastSur={name,targetMl:num('targetMl',60),targetNic:num('targetNic'),targetVg:vg,nicType,flavors:fl.map(f=>({name:f.name,pct:f.pct})),blend:[]};
 $('surpr').innerHTML=`<div class="it" style="flex-direction:column;align-items:stretch;gap:6px"><b style="font-size:.95rem">✨ ${esc(name)}</b><div class="sub">${vg}VG / ${100-vg}PG · ${fl.reduce((a,f)=>a+f.pct,0)}% aroma${st?` · steep ±${st} dagen`:''}</div><div class="sub" style="color:var(--am)">${fl.map(f=>`${esc(short(f.name))} ${f.pct}%`).join(' · ')}</div><div class="g2" style="margin-top:6px"><button class="b2" onclick="surprise()">🎲 Opnieuw</button><button class="b1" onclick="applyR(lastSur)">✏️ Laad in calculator</button></div></div>`}

/* Receptvergelijker */
function recCost(r){
 const ml=r.targetMl||60,bm=num('nicBaseMg',20)||20,nicMl=ml*(r.targetNic||0)/bm,flMl=r.flavors.reduce((a,f)=>a+ml*(+f.pct||0)/100,0),rest=Math.max(0,ml-nicMl-flMl),v=(r.targetVg||0)/100;
 let c=nicMl*price.nic/10+rest*(v*price.vg+(1-v)*price.pg)/1000;
 r.flavors.forEach(f=>{const L=findInv(f.name);c+=ml*(+f.pct||0)/100*(L&&L.price&&L.size?L.price/L.size:P.fl)});return c}
function renderCmp(){
 const o=saved.map((r,i)=>`<option value="${i}">${esc(r.name)}</option>`).join('');
 [['cmpA',0],['cmpB',1]].forEach(([id,d])=>{const e=$(id),v=e.value;e.innerHTML=o;e.value=v!==''&&saved[v]?v:String(Math.min(d,saved.length-1))});
 const a=saved[+$('cmpA').value],b=saved[+$('cmpB').value];if(!a||!b||saved.length<2){$('cmpOut').innerHTML='<p class="note">Sla minstens twee recepten op om ze te vergelijken.</p>';return}
 const sum=r=>r.flavors.reduce((x,f)=>x+(+f.pct||0),0),ca=recCost(a),cb=recCost(b),ra=[],names=[...new Set([...a.flavors,...b.flavors].map(f=>f.name).filter(Boolean))];
 const row=(l,x,y,d)=>`<div class="rr"><span>${l}</span><span class="rv">${x} <small style="color:var(--mu)">→</small> ${y}${d?` <small style="color:${d>0?'var(--am)':'var(--ac)'}">${d>0?'+':''}${+d.toFixed(2)}</small>`:''}</span></div>`;
 const g=(r,n)=>(r.flavors.find(f=>f.name===n)||{pct:0}).pct;
 $('cmpOut').innerHTML=`<div class="rc">${row('Nicotine (mg)',a.targetNic,b.targetNic,b.targetNic-a.targetNic)}${row('VG %',a.targetVg,b.targetVg,b.targetVg-a.targetVg)}${row('Volume (ml)',a.targetMl,b.targetMl,b.targetMl-a.targetMl)}${row('Aroma totaal %',+sum(a).toFixed(1),+sum(b).toFixed(1),sum(b)-sum(a))}${row('≈ € per ml',ca/(a.targetMl||1)>0?(ca/a.targetMl).toFixed(3):'0',cb/(b.targetMl||1)>0?(cb/b.targetMl).toFixed(3):'0',cb/b.targetMl-ca/a.targetMl)}${names.map(n=>row(esc(short(n)),g(a,n)+'%',g(b,n)+'%',g(b,n)-g(a,n))).join('')}</div><div class="g2" style="margin-top:10px"><button class="b2" onclick="loadSaved(+$('cmpA').value)">✏️ Laad A</button><button class="b2" onclick="loadSaved(+$('cmpB').value)">✏️ Laad B</button></div>`}

/* ===== v4.0: radar, matcher, lab-modus, prestaties, wrapped ===== */
let labOpen=false,wrOpen=false,wrI=0,wrTimer=0,wrRaf=0,wrData=null;
const cnt=load('vape_cnt',{}),badgeSt=load('vape_badges',{});
function bump(k){cnt[k]=(cnt[k]||0)+1;store('vape_cnt',cnt);checkBadges()}

/* Confetti + geluid */
let cfP=[],cfRaf=0;
function confetti(n=140){
 try{if(matchMedia('(prefers-reduced-motion: reduce)').matches)return}catch{}
 const cv=$('cf');cv.width=innerWidth;cv.height=innerHeight;const cols=['#22d3ee','#c084fc','#fbbf24','#34d399','#fb7185','#f472b6'];
 for(let i=0;i<n;i++)cfP.push({x:innerWidth/2+(Math.random()-.5)*innerWidth*.3,y:innerHeight*.45,vx:(Math.random()-.5)*14,vy:-Math.random()*16-4,r:Math.random()*7+5,c:cols[i%cols.length],a:Math.random()*6,va:(Math.random()-.5)*.4,l:1});
 if(!cfRaf)cfRaf=requestAnimationFrame(cfStep)}
function cfStep(){
 const cv=$('cf'),x=cv.getContext('2d');x.clearRect(0,0,cv.width,cv.height);cfP=cfP.filter(p=>p.l>0&&p.y<cv.height+30);
 cfP.forEach(p=>{p.vy+=.45;p.vx*=.992;p.x+=p.vx;p.y+=p.vy;p.a+=p.va;p.l-=.007;x.save();x.globalAlpha=Math.max(0,Math.min(1,p.l*1.6));x.translate(p.x,p.y);x.rotate(p.a);x.fillStyle=p.c;x.fillRect(-p.r/2,-p.r/3,p.r,p.r*.6);x.restore()});
 cfRaf=cfP.length?requestAnimationFrame(cfStep):0;if(!cfP.length)x.clearRect(0,0,cv.width,cv.height)}
function beep(){try{const a=new(window.AudioContext||window.webkitAudioContext)(),o=a.createOscillator(),g=a.createGain();o.connect(g);g.connect(a.destination);o.frequency.value=880;g.gain.setValueAtTime(.2,a.currentTime);g.gain.exponentialRampToValueAtTime(.001,a.currentTime+.6);o.start();o.stop(a.currentTime+.6)}catch{}}

/* Smaakcategorieën */
const CATS=[['fruit','Fruit','🍓'],['romig','Romig','🍦'],['bakkerij','Bakkerij','🥐'],['zoet','Zoet','🍬'],['fris','Fris','🧊'],['tabak','Tabak','🍂'],['drank','Drank','☕']],CN=Object.fromEntries(CATS.map(([k,n])=>[k,n]));
const KWS=Object.fromEntries(Object.entries({
 fruit:'strawberry,blueberry,raspberry,blackberry,cranberry,watermelon,pineapple,berry,berries,fruit,apple,mango,peach,grape,cherry,lemon,melon,banana,orange,citrus,lime,pear,kiwi,passion,guava,papaya,lychee,plum,apricot,coconut,currant,tropical,juicy,aardbei,framboos,appel,peer,citroen,ananas,banaan,sinaasappel,bosbes,kers,perzik,druif',
 romig:'custard,cream,bavarian,vanilla,butter,milk,yogurt,yoghurt,cheesecake,mascarpone,condensed,pudding,flan,tiramisu,gelato,dairy,whipped,eclair,romig,vanille,melk,bavarois',
 bakkerij:'cake,cookie,donut,doughnut,waffle,pie,bread,biscuit,graham,pastry,cinnamon,brownie,muffin,croissant,pancake,crust,cracker,dough,bakery,cheesecake:.7,koek,taart,wafel,brood,gebak,speculaas,stroopwafel,crumble,biscotti,churro',
 zoet:'caramel,honey,sugar,sweet:.4,candy,toffee,syrup,marshmallow,chocolate,fudge,sweetener,sucralose,bubblegum,gummy,jelly,lollipop,snoep,suiker,honing,chocolade,nougat,praline,cotton,butterscotch,maple,molasses,dulce,jam',
 fris:'menthol,mint,peppermint,spearmint,koolada,ice,cool,cooling,frost,arctic,eucalyptus,fresh,freeze,polar,glacier,menthe,munt,ijs,winter,chill,breeze,frozen',
 tabak:'tobacco,tabak,tobak,ry4,cigar,cuban,virginia,burley,havana,pipe,leaf,rustic,cavendish,latakia,oriental,kentucky',
 drank:'coffee,espresso,cola,soda,tea,lemonade,energy,latte,cappuccino,beer,wine,whisk,rum,cocktail,juice,drink,mojito,koffie,thee,limonade,cider,vodka,gin,mocha,frappe,smoothie,milkshake,punch,mocktail,kombucha'}).map(([c,s])=>[c,s.split(',').map(t=>{const[k,w]=t.split(':');return[new RegExp(k.length<=4?`\\b${k}\\b`:`\\b${k}`),w?+w:1]})]));
function catOf(name){
 const L=findInv(name);if(L&&L.kind==='add'&&!L.cmix&&!L.cat)return L.addType==='zoetstof'?{zoet:1}:L.addType==='koeling'?{fris:1}:null;if(L&&L.cmix){const w={};let t=0;for(const k in L.cmix){const v=+L.cmix[k]||0;if(v>0&&KWS[k]){w[k]=v;t+=v}}if(t){for(const k in w)w[k]/=t;return w}}if(L&&L.cat&&KWS[L.cat])return{[L.cat]:1};
 const n=String(name||'').toLowerCase().replace(/ice[\s-]?cream/g,'gelato'),w={};let t=0;
 for(const c in KWS){let m=0;for(const[re,wt]of KWS[c])if(re.test(n))m=Math.max(m,wt);if(m){w[c]=m;t+=m}}
 if(!t)return null;for(const c in w)w[c]/=t;return w}
function catProfile(list){const s={};let tot=0;list.forEach(f=>{const w=catOf(f.name),p=+f.pct||0;if(!w||p<=0)return;for(const c in w){s[c]=(s[c]||0)+p*w[c];tot+=p*w[c]}});if(!tot)return null;const r={};CATS.forEach(([k])=>r[k]=(s[k]||0)/tot);return r}
const SOLO={fruit:'Fruitig',romig:'Romig',bakkerij:'Bakkerij-achtig',zoet:'Zoet',fris:'IJskoud fris',tabak:'Tabaksprofiel',drank:'Drankachtig'};
const DUO={'fruit|romig':'Fruitig dessert','bakkerij|romig':'Bakkerij-dessert','fruit|zoet':'Zoet fruitsnoepje','fris|fruit':'IJskoude fruitmix','bakkerij|fruit':'Fruittaart','romig|zoet':'Karamelromig','bakkerij|zoet':'Zoet gebak','drank|romig':'Dessert-drank','drank|fris':'Frisse drank','drank|fruit':'Fruitige drank','romig|tabak':'Romige tabak','tabak|zoet':'Zoete tabak','fris|tabak':'Frisse tabak','bakkerij|tabak':'Gebakken tabak','bakkerij|drank':'Koffiehuis-gebak','drank|zoet':'Zoete drank','fris|romig':'Romige frisheid','bakkerij|fris':'Frisse bakkerij','fris|zoet':'Frisse zoetigheid','fruit|tabak':'Fruitige tabak'};
const sortedCats=p=>CATS.map(([k])=>[k,p[k]]).sort((a,b)=>b[1]-a[1]);
function typer(p){if(!p)return null;const s=sortedCats(p);if(s[1][1]<.25*s[0][1]||s[1][1]<.1)return SOLO[s[0][0]];return DUO[[s[0][0],s[1][0]].sort().join('|')]||`${CN[s[0][0]]}-${CN[s[1][0]].toLowerCase()} mix`}
const curList=()=>blend.length?aromaProfile():flavors.filter(f=>f.name).map(f=>({name:f.name,pct:f.pct}));

/* Smaakradar */
let radT=load('vape_radT',null),radMode=false,radDrag=false;
const RAD={cx:150,cy:128,R:92};
const radPt=(i,r)=>{const a=-Math.PI/2+i*2*Math.PI/7;return[RAD.cx+Math.cos(a)*r,RAD.cy+Math.sin(a)*r]};
const DEFP={fruit:5,romig:3,bakkerij:3,zoet:1.5,fris:1,tabak:6,drank:4};
const aNote=it=>(it.str?` · sterkte ${it.str}`:'')+(it.note?` · 📝 ${esc(it.note)}`:'');
function comboWarn(list){
 const s={};let tot=0,hi=0;
 list.forEach(f=>{const p=+f.pct||0;if(p<=0)return;tot+=p;const it=findInv(f.name);if(it&&it.str==='hoog'&&p>=1.5)hi++;const w=catOf(f.name);if(!w)return;for(const c in w)s[c]=(s[c]||0)+p*w[c]});
 const o=[],fx=v=>v.toFixed(1);
 if((s.fris||0)>4)o.push(`🧊 Veel koelend aroma (${fx(s.fris)}%): kan scherp of verdovend worden.`);
 if((s.zoet||0)>6)o.push(`🍬 Veel zoet (${fx(s.zoet)}%): overstemt de rest en vervuilt je coil sneller.`);
 if((s.tabak||0)>14)o.push(`🍂 Zware tabaksmix (${fx(s.tabak)}%): overweeg minder of een lichter accent.`);
 if((s.romig||0)>8)o.push(`🍦 Veel romige aroma's (${fx(s.romig)}%): kan zwaar en vettig worden.`);
 if((s.tabak||0)>4&&(s.fris||0)>2)o.push('🍂🧊 Tabak met menthol: houd het koele aroma onder 2% zodat de tabak niet verdoofd wordt.');
 if(hi>=3)o.push('💪 Drie of meer sterke aroma\'s tegelijk: begin lager en proef na het steepen.');
 if(tot>20)o.push(`⚠️ Totaal aroma ${fx(tot)}%: dat is erg hoog.`);
 list.forEach(f=>{const it=findInv(f.name);if(it&&it.ingr){const g=ingrCheck(it.ingr);if(g.length)o.push('🧪 '+f.name+': '+g.map(x=>x.name).join(', ')+' (volgens je ingrediëntenlijst)')}});
 return o}
function renderRadCtl(){const el=$('radCtl');if(el)el.innerHTML=`<button class="${radMode?'b1':'b2'} sm" onclick="radToggle()">🎯 ${radMode?'Klaar':'Doel instellen'}</button><button class="b2 sm" onclick="radClear()" ${radT?'':'disabled'}>Wis doel</button>`}
function radToggle(){radMode=!radMode;if(radMode&&!radT)radT=[.5,.5,.5,.5,.5,.5,.5];store('vape_radT',radT);drawRadar()}
function radClear(){radT=null;radMode=false;store('vape_radT',radT);drawRadar()}
function radSet(x,y){
 const svg=$('radar').querySelector('svg');if(!svg||!radT)return;const m=svg.getScreenCTM();if(!m)return;
 const pt=svg.createSVGPoint();pt.x=x;pt.y=y;const q=pt.matrixTransform(m.inverse()),dx=q.x-RAD.cx,dy=q.y-RAD.cy;
 let a=Math.atan2(dy,dx)+Math.PI/2;if(a<0)a+=2*Math.PI;const i=Math.round(a/(2*Math.PI/7))%7;
 radT[i]=Math.max(0,Math.min(1,Math.round(Math.hypot(dx,dy)/RAD.R*20)/20));store('vape_radT',radT);drawRadar()}
{const rd=$('radar');
 rd.addEventListener('pointerdown',e=>{if(!radMode)return;radDrag=true;try{rd.setPointerCapture(e.pointerId)}catch{}radSet(e.clientX,e.clientY)});
 rd.addEventListener('pointermove',e=>{if(radDrag)radSet(e.clientX,e.clientY)});
 rd.addEventListener('pointerup',()=>{radDrag=false});rd.addEventListener('pointercancel',()=>{radDrag=false})}
function radAdd(ix,pct){const L=inventory[ix];if(!L)return;flavors.push({name:L.name,pct});renderFlavors();calculate();toast(`➕ ${L.name} (${pct}%)`)}
function radGoalRender(list,p){
 const el=$('radGoal');if(!el)return;if(!radT){el.innerHTML='';return}
 const s=radT.reduce((a,b)=>a+b,0);if(s<=0){el.innerHTML='<p class="note">Teken een doelprofiel op de radar.</p>';return}
 const tn=radT.map(v=>v/s),zeros=Object.fromEntries(CATS.map(([k])=>[k,0])),base=p||zeros,L1=a=>CATS.reduce((t,[k],i)=>t+Math.abs(a[k]-tn[i]),0),d0=L1(base);
 const tp=Object.fromEntries(CATS.map(([k],i)=>[k,tn[i]])),used=new Set(list.map(f=>f.name.toLowerCase()));
 const res=inventory.map((it,ix)=>({it,ix})).filter(({it})=>it.ml>0&&!used.has(it.name.toLowerCase())).map(({it,ix})=>{const w=catOf(it.name);if(!w)return null;const dom=Object.keys(w).sort((a,b)=>w[b]-w[a])[0],pct=Math.min(5,it.rec>0?it.rec:DEFP[dom]),p1=catProfile(list.concat([{name:it.name,pct}]));if(!p1)return null;const d1=L1(p1);return{it,ix,pct,gain:d0-d1,match:Math.round((1-d1/2)*100)}}).filter(x=>x&&x.gain>.005).sort((a,b)=>b.gain-a.gain).slice(0,3);
 el.innerHTML=`<div class="sub" style="margin:10px 0 6px">${radMode?'Tik of sleep op de radar om het doel te tekenen. ':''}Doelprofiel: <b style="color:var(--am)">${typer(tp)||'–'}</b>${p?` · huidige match ${Math.round((1-d0/2)*100)}%`:''}</div>`+(res.map(r=>`<div class="it"><div style="flex:1;min-width:0"><b style="font-size:.86rem">${esc(r.it.name)}</b><div class="sub">${r.it.ml} ml op voorraad${aNote(r.it)}</div></div><div style="text-align:center"><b style="color:var(--ok)">${r.match}%</b><div class="sub">doelmatch</div></div><button class="b2 sm" onclick="radAdd(${r.ix},${r.pct})">+ ${r.pct}%</button></div>`).join('')||'<p class="note">Geen aroma\'s in je voorraad die dichter bij dit doel brengen.</p>')}
function drawRadar(){drawRadar0();try{gRadHook()}catch{}}
function drawRadar0(){
 if(!$('radar'))return;const list=curList(),p=catProfile(list),R=RAD.R,cx=RAD.cx,cy=RAD.cy,pt=radPt;
 const unk=list.filter(f=>!catOf(f.name)).map(f=>f.name);
 $('radNote').textContent=unk.length?`Niet herkend: ${unk.join(', ')}. Stel een categorie of smaakmix in via Voorraad ✎.`:'';
 renderRadCtl();$('radWarn').innerHTML=comboWarn(list).map(w=>`<p class="note" style="color:#fbbf24;margin:6px 0 0">${w}</p>`).join('');
 $('radar').style.touchAction=radMode?'none':'auto';
 if(!p&&!radT){$('radTy').textContent='';$('radar').innerHTML='<p class="note" style="text-align:center">Voeg een herkenbaar aroma toe om het smaakprofiel te zien.</p>';$('radGoal').innerHTML='';return}
 const pp=p||Object.fromEntries(CATS.map(([k])=>[k,0])),mx=Math.max(...CATS.map(([k])=>pp[k]),.0001),poly=r=>CATS.map((_,i)=>pt(i,r).map(v=>v.toFixed(1)).join(',')).join(' ');
 $('radTy').textContent=p?typer(p):'';
 const val=CATS.map(([k],i)=>pt(i,Math.max(p?5:0,R*pp[k]/mx)).map(v=>v.toFixed(1)).join(',')).join(' ');
 const tv=radT?CATS.map((_,i)=>pt(i,Math.max(3,R*radT[i])).map(v=>v.toFixed(1)).join(',')).join(' '):'';
 $('radar').innerHTML=`<svg viewBox="-40 0 380 262" style="width:100%;max-width:340px;display:block;margin:0 auto${radMode?';touch-action:none':''}"><defs><linearGradient id="rg" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="#22d3ee" stop-opacity=".55"/><stop offset="1" stop-color="#c084fc" stop-opacity=".55"/></linearGradient></defs>${[.25,.5,.75,1].map(f=>`<polygon points="${poly(R*f)}" fill="none" style="stroke:var(--bd)" stroke-width="1"/>`).join('')}${CATS.map((_,i)=>`<line x1="${cx}" y1="${cy}" x2="${pt(i,R)[0].toFixed(1)}" y2="${pt(i,R)[1].toFixed(1)}" style="stroke:var(--bd)"/>`).join('')}${p?`<polygon points="${val}" fill="url(#rg)" style="stroke:var(--ac)" stroke-width="2"/>`:''}${radT?`<polygon points="${tv}" fill="rgba(251,191,36,.12)" stroke="#fbbf24" stroke-width="2" stroke-dasharray="5 4"/>`+(radMode?CATS.map((_,i)=>`<circle cx="${pt(i,Math.max(3,R*radT[i]))[0].toFixed(1)}" cy="${pt(i,Math.max(3,R*radT[i]))[1].toFixed(1)}" r="5" fill="#fbbf24"/>`).join(''):''):''}${CATS.map(([k,nm,em],i)=>{const[a,b]=pt(i,R+26),an=a<cx-8?'end':a>cx+8?'start':'middle';return`<text x="${a.toFixed(1)}" y="${(b+3).toFixed(1)}" text-anchor="${an}" font-size="11" font-weight="700" style="fill:var(--tx)">${em} ${nm}</text><text x="${a.toFixed(1)}" y="${(b+15).toFixed(1)}" text-anchor="${an}" font-size="10" style="fill:var(--mu)">${Math.round(pp[k]*100)}%</text>`}).join('')}</svg>`;
 radGoalRender(list,p)}

/* Smaakmatcher */
const AFFT={'fruit|fruit':.65,'fruit|romig':.95,'bakkerij|fruit':.8,'fruit|zoet':.75,'fris|fruit':.8,'fruit|tabak':.3,'drank|fruit':.7,'romig|romig':.6,'bakkerij|romig':.95,'romig|zoet':.9,'fris|romig':.45,'romig|tabak':.75,'drank|romig':.8,'bakkerij|bakkerij':.6,'bakkerij|zoet':.85,'bakkerij|fris':.3,'bakkerij|tabak':.6,'bakkerij|drank':.75,'zoet|zoet':.4,'fris|zoet':.55,'tabak|zoet':.7,'drank|zoet':.65,'fris|fris':.5,'fris|tabak':.45,'drank|fris':.7,'tabak|tabak':.65,'drank|tabak':.65,'drank|drank':.55};
const aff=(a,b)=>AFFT[[a,b].sort().join('|')]??.5;
function renderMatcher(){
 if(!$('matcher'))return;const list=curList(),p=catProfile(list),used=new Set(list.map(f=>f.name.toLowerCase()));
 if(!p){$('matcher').innerHTML='<p class="note">Voeg eerst een herkenbaar aroma toe aan je recept (tab Calc), dan stel ik passende aroma\'s uit je voorraad voor.</p>';return}
 const top=sortedCats(p)[0];
 const res=inventory.filter(i=>i.ml>0&&!used.has(i.name.toLowerCase())).map(i=>{const w=catOf(i.name);if(!w)return null;if(tasteSel.size&&![...tasteSel].some(c=>(w[c]||0)>=.4))return null;let sc=0;for(const k in w)for(const j in p)sc+=w[k]*p[j]*aff(k,j);const dom=Object.entries(w).sort((a,b)=>b[1]-a[1])[0][0];if(dom===top[0]&&top[1]>.5)sc*=.85;return{i,dom,pct:Math.max(20,Math.min(99,Math.round(sc*100)))}}).filter(Boolean).sort((a,b)=>b.pct-a.pct).slice(0,6);
 $('matcher').innerHTML=`<div class="sub" style="margin-bottom:8px">Huidig profiel: <b style="color:var(--am)">${typer(p)}</b></div>`+(res.map(r=>`<div class="it"><div style="flex:1;min-width:0"><b style="font-size:.86rem">${esc(r.i.name)}</b><div class="sub">${(CATS.find(c=>c[0]===r.dom)||[])[2]||''} ${CN[r.dom]} · ${r.i.ml} ml op voorraad${r.i.rec?` · aanb. ${r.i.rec}%`:''}${aNote(r.i)}</div><div class="mt"><i style="width:${r.pct}%"></i></div></div><div style="text-align:center"><b style="font-size:1.05rem;color:var(--ok)">${r.pct}%</b><div class="sub">match</div></div><button class="b2 sm" onclick="matchAdd(${inventory.indexOf(r.i)})">+ Toevoegen</button></div>`).join('')||'<p class="note">Geen andere herkenbare aroma\'s met voorraad om voor te stellen.</p>')}
function matchAdd(i){const L=inventory[i];if(!L)return;flavors.push({name:L.name,pct:L.rec||3});renderFlavors();calculate();toast(`🤝 ${L.name} toegevoegd (${L.rec||3}%)`);bump('match');renderMatcher()}

/* Lab-modus */
const LB={i:0,steps:[],unit:'ml',shown:0,raf:0,deducted:false,t0:0,tm:0,wl:null,tx:0,tot:0,off:0,baseG:0,custom:null,fix:null,su:{},fixed:false};
const rk=l=>l==='PG'?0:/^Premix/.test(l)?1:2;
function mixList(){
 const c=calc(),o=[],bv=num('nicBaseVg')/100;
 blend.forEach(x=>{const L=liq(x.id);if(L&&x.ml>0){const v=L.vg/100;o.push({k:'liq',lid:L.id,vgf:v,col:'var(--pk)',name:'🍶 '+L.name,ml:x.ml,d:D.VG*v+D.PG*(1-v)})}});
 if(c.nicMl>0)o.push({k:'nic',vgf:bv,mg:c.bm,col:'var(--pu)',name:`Nicotine ${nicType==='salts'?'Salt':'Freebase'} ${c.bm} mg`,ml:c.nicMl,d:D.NIC});
 flavors.forEach(f=>{const m=c.ml*(+f.pct||0)/100;if(m>0)o.push({k:'aroma',nm:f.name||'',vgf:findInv(f.name)?.base==='VG'?1:0,col:'var(--am)',name:f.name||'Aroma',ml:m,d:D.FL})});
 const b=[];if(c.mixMl>0)b.push({k:'mix',vgf:c.mixVgPct/100,col:'var(--tl)',name:`Premix ${c.mixVgPct}VG/${100-c.mixVgPct}PG`,ml:c.mixMl,d:D.VG*c.mixVgPct/100+D.PG*(1-c.mixVgPct/100)});
 b.push({k:'pg',vgf:0,col:'var(--ac)',name:'PG',ml:c.pgMl,d:D.PG},{k:'vg',vgf:1,col:'var(--ok)',name:'VG',ml:c.vgMl,d:D.VG});b.sort((p,q)=>rk(p.name)-rk(q.name));b.forEach(x=>x.f=1);
 return o.concat(b).filter(s=>s.ml>.004)}
async function labWake(){try{LB.wl=await navigator.wakeLock?.request('screen')}catch{}}
addEventListener('visibilitychange',()=>{if(labOpen&&document.visibilityState==='visible')labWake()});
function labRecalc(){let cm=LB.off||0,cg=LB.baseG||0;LB.steps.forEach(s=>{s.g=s.ml*s.d;cm+=s.ml;cg+=s.g;s.cumMl=cm;s.cumG=cg});LB.tot=cm;LB.totG=cg}
function labLaunch(st,o={}){
 Object.assign(LB,{steps:st,i:0,unit:mode==='g'?'g':'ml',shown:0,deducted:false,off:o.off||0,baseG:o.baseG||0,custom:o.custom||null,fix:null,su:{},fixed:false});labRecalc();
 labOpen=true;$('labOv').classList.add('on');document.body.style.overflow='hidden';labWake();
 try{$('labOv').requestFullscreen?.({navigationUI:'hide'})?.catch(()=>{})}catch{}
 labRender()}
function labStart(){const st=mixList();if(!st.length)return toast('⚠️ Er is niets te mixen: vul eerst een recept in');labLaunch(st)}
function labClose(){labOpen=false;$('labOv').classList.remove('on');document.body.style.overflow='';clearInterval(LB.tm);LB.tm=0;cancelAnimationFrame(LB.raf);try{LB.wl?.release()}catch{}LB.wl=null;try{if(document.fullscreenElement)document.exitFullscreen()}catch{}}
const labUnit=u=>{LB.unit=u;LB.su={};labRender()};
function labGo(d){const n=LB.steps.length,ni=Math.max(0,Math.min(n,LB.i+d));if(ni===LB.i)return;LB.i=ni;try{navigator.vibrate?.(15)}catch{}labRender();if(ni===n){confetti(200);navigator.vibrate?.([60,40,60])}}
function labBottle(fr){
 const s=LB.steps,tot=LB.tot||1,off=LB.off||0,Y=m=>138-m/tot*96;let h='';
 if(off>0){const t=Math.max(0,Math.min(off,fr*tot));h+=`<rect x="20" y="${Y(t).toFixed(1)}" width="80" height="${(t/tot*96+.4).toFixed(1)}" fill="#94a3b8" opacity=".55"/>`}
 s.forEach((x,k)=>{const a=k?s[k-1].cumMl:off,b=x.cumMl,top=Math.min(b,fr*tot);
  if(top>a)h+=`<rect x="20" y="${Y(top).toFixed(1)}" width="80" height="${((top-a)/tot*96+.4).toFixed(1)}" style="fill:${x.col}"/>`;
  if(k===LB.i&&b>top)h+=`<rect x="20" y="${Y(b).toFixed(1)}" width="80" height="${((b-Math.max(a,top))/tot*96).toFixed(1)}" style="fill:${x.col}" class="pv"/>`});
 const el=$('labBot');if(!el)return;
 el.innerHTML=`<svg viewBox="0 0 120 150" style="height:clamp(130px,26vh,230px);filter:drop-shadow(0 10px 22px rgba(0,0,0,.4))"><defs><clipPath id="lbc"><rect x="20" y="42" width="80" height="96" rx="14"/></clipPath></defs><rect x="46" y="14" width="28" height="30" rx="4" fill="none" stroke-width="2" style="stroke:var(--mu)"/><rect x="42" y="4" width="36" height="12" rx="4" style="fill:var(--ac)"/><g clip-path="url(#lbc)"><rect x="20" y="42" width="80" height="96" fill="rgba(148,163,184,.12)"/>${h}<rect x="26" y="42" width="8" height="96" fill="#fff" opacity=".16"/></g><rect x="20" y="42" width="80" height="96" rx="14" fill="none" stroke-width="2" style="stroke:var(--mu)"/></svg>`}
function labAnim(to){cancelAnimationFrame(LB.raf);const from=LB.shown,t0=performance.now(),dur=to>from?650:200;const f=now=>{const k=Math.max(0,Math.min(1,(now-t0)/dur));LB.shown=from+(to-from)*(1-Math.pow(1-k,3));labBottle(LB.shown);if(k<1)LB.raf=requestAnimationFrame(f)};LB.raf=requestAnimationFrame(f)}
function labRender(){
 const s=LB.steps,n=s.length,i=LB.i,done=i>=n,U=LB.su[i]||LB.unit,g=U==='g',dr=U==='d',c=calc(),cu=LB.custom;
 const hd=`<div class="lhd"><button class="x" onclick="labClose()" aria-label="Sluiten">✕</button><b>${done?'🎉 Klaar':`Stap ${i+1} / ${n}`}</b><div class="tg lu"><button class="${LB.unit==='ml'?'fb':''}" onclick="labUnit('ml')">ml</button><button class="${LB.unit==='g'?'salt':''}" onclick="labUnit('g')">gram</button><button class="${LB.unit==='d'?'salt':''}" onclick="labUnit('d')" aria-label="druppels">💧</button></div></div><div class="lseg">${s.map((x,k)=>`<i class="${k<i?'d':k===i?'c':''}" style="--c:${x.col}"></i>`).join('')}</div><div id="labBot"></div>`;
 let body;
 if(!done){const x=s[i],v=dr?Math.round(x.ml*DPM()):g?x.g:x.ml;
  body=`<div class="lname" style="color:${x.col}">${esc(x.name)}</div><div class="lbig" onclick="labCycle()" title="Tik om van eenheid te wisselen">${dr?v:v.toFixed(2)}<small>${dr?'druppels':g?'g':'ml'}</small></div><div class="lsub">${g?`<span class="pill">⚖️ Weegschaal toont: <b>${x.cumG.toFixed(2)} g</b></span><span class="sub">Jouw weegschaal: <input id="lwg" type="number" inputmode="decimal" step="any" oninput="labWeigh(this.value)" style="width:90px;text-align:center"> g <b id="lwgR"></b></span><span class="sub">${cu&&!LB.baseG?'tarreer eerst op het flesje':'niet tarreren'} · +${x.g.toFixed(2)} g · ≈ ${x.ml.toFixed(2)} ml</span>`:dr?`<span class="sub">≈ ${x.ml.toFixed(2)} ml · ${x.g.toFixed(2)} g</span><span class="sub">druppels per ml: <input type="number" min="5" max="60" value="${DPM()}" onchange="setDpm(this.value)" style="width:56px;text-align:center"></span>`:`<span class="sub">= ${x.g.toFixed(2)} g · tot nu toe ${x.cumMl.toFixed(2)} ml</span>`}</div><div class="lnav"><button class="b2" onclick="labGo(-1)" ${i?'':'disabled'}>◀ Vorige</button><button class="b1" onclick="labGo(1)">${i===n-1?'Klaar ✓':'Volgende ▶'}</button></div><button class="b2 sm" style="align-self:center" onclick="labFixToggle()">⚠️ Te veel toegevoegd?</button><div id="labFix"></div><div class="note" style="text-align:center;margin:0">Tik op het getal om de eenheid te wisselen · swipe of ← → · scherm blijft aan</div>`}
 else if(cu)body=`<div class="lname">Aangevuld!</div><div class="sub" style="text-align:center">${esc(cu.title)}</div><div class="lnav" style="grid-template-columns:1fr;margin-top:auto"><button class="b1" id="ldeduct" onclick="labDeduct()">💾 Volume bijwerken &amp; meting loggen</button><button class="b2" onclick="labGo(-1)">◀ Terug naar laatste stap</button><button class="b2" onclick="labClose()">Sluiten</button></div>`;
 else body=`<div class="lname">Alles gemengd!</div><div class="sub" style="text-align:center">${c.ml} ml · ${c.vg}VG / ${c.pg}PG · ${c.nic} mg/ml</div><div style="text-align:center"><div class="ring2" id="lring"><span id="ltime">60</span></div><button class="b1" id="lshake" onclick="labShake()">🥤 Start schudden (60 s)</button></div><div class="lnav" style="grid-template-columns:1fr;margin-top:auto"><button class="b2" id="ldeduct" onclick="labDeduct()">📉 Trek voorraad af &amp; sla batch op</button><button class="b2" onclick="labGo(-1)">◀ Terug naar laatste stap</button><button class="b2" onclick="labClose()">Sluiten</button></div>`;
 $('labBody').innerHTML=hd+body;labAnim(done?1:((i?s[i-1].cumMl:LB.off)/LB.tot));if(LB.fix)labFixRender()}
/* Foutherstel */
const labComp=st=>{const T=st.reduce((a,x)=>a+x.ml,0)||1;return{T,nic:st.reduce((a,x)=>a+(x.k==='nic'?x.ml*(x.mg||0):0),0)/T,ar:st.reduce((a,x)=>a+(x.k==='aroma'?x.ml:0),0)/T*100,vg:st.reduce((a,x)=>a+x.ml*(x.vgf||0),0)/T*100}};
function labPlanA(i,a){
 const s=LB.steps.map(x=>({...x}));let left=a-s[i].ml;s[i].ml=a;
 s.map((x,k)=>k).filter(k=>k>i&&s[k].f).sort((p,q)=>rk(s[p].name)-rk(s[q].name)).forEach(k=>{const t=Math.min(Math.max(left,0),s[k].ml);s[k].ml-=t;left-=t});
 return{ok:left<=.004,s:s.filter((x,k)=>k<=i||x.ml>.004)}}
function labPlanB(i,a){
 const s=LB.steps.map(x=>({...x})),sc=a/s[i].ml,ex=[];
 for(let k=0;k<i;k++){const m=s[k].ml*(sc-1);if(m>.004)ex.push({...s[k],name:'➕ Bijvoegen: '+s[k].name.replace(/^➕ Bijvoegen: /,''),ml:m,f:0})}
 s[i].ml=a;for(let k=i+1;k<s.length;k++)s[k].ml*=sc;
 return{ok:true,s:s.slice(0,i+1).concat(ex,s.slice(i+1))}}
function labFixToggle(){LB.fix=LB.fix?null:{v:''};labFixRender()}
function labFixRender(){
 const el=$('labFix');if(!el)return;if(!LB.fix){el.innerHTML='';return}
 const i=LB.i,x=LB.steps[i],U=LB.su[i]||LB.unit,g=U==='g',dr=U==='d',u=dr?'druppels':g?'g':'ml',f=dr?DPM():g?x.d:1,a=(+LB.fix.v||0)/f,dl=a-x.ml,from=labComp(LB.steps);
 let h=`<div class="fixp"><div class="fg"><label>Echt toegevoegd (${u})</label><input type="number" step="0.01" min="0" value="${LB.fix.v}" oninput="LB.fix.v=this.value" onchange="labFixRender()"></div>`;
 const fmt=c=>`${c.nic.toFixed(2)} mg · ${c.ar.toFixed(1)}% aroma · ${c.vg.toFixed(0)}VG · ${c.T.toFixed(1)} ml`;
 if(!(a>0))h+='<p class="note">Vul in hoeveel je werkelijk hebt toegevoegd.</p>';
 else if(dl<-.004)h+=`<p class="note">Je zit nog onder het doel: voeg gewoon nog <b>${(-dl*f).toFixed(dr?0:2)} ${u}</b> toe.</p>`;
 else if(dl<=.004)h+='<p class="note">Dat klopt met het doel. Ga gewoon verder.</p>';
 else{const A=labPlanA(i,a),B=labPlanB(i,a);
  h+=`<p class="note">Doel: ${fmt(from)}</p>
  <div class="it" style="display:block"><b>A. Zelfde volume</b><div class="sub">${A.ok?'De vulstoffen na deze stap worden verlaagd: '+fmt(labComp(A.s)):'⛔ Niet genoeg PG/VG over om het te compenseren.'}</div>${A.ok?`<button class="b2 sm" style="margin-top:6px" onclick="labFixApply('A')">Kies A</button>`:''}</div>
  <div class="it" style="display:block"><b>B. Batch vergroten</b><div class="sub">Zelfde smaak en sterkte, ${(labComp(B.s).T-from.T).toFixed(1)} ml extra: ${fmt(labComp(B.s))}. Eerdere ingrediënten worden bijgevuld. Check of het in je flesje past.</div><button class="b2 sm" style="margin-top:6px" onclick="labFixApply('B')">Kies B</button></div>
  <p class="note">De voorraad wordt achteraf volgens het oorspronkelijke recept afgetrokken. Pas die zo nodig zelf aan.</p>`}
 el.innerHTML=h+'</div>'}
function labFixApply(w){
 const i=LB.i,x=LB.steps[i],U=LB.su[i]||LB.unit,a=(+LB.fix.v||0)/(U==='d'?DPM():U==='g'?x.d:1);if(!(a>0))return;
 const P=w==='A'?labPlanA(i,a):labPlanB(i,a);if(!P.ok)return;const oldT=LB.tot;
 LB.fixed=true;LB.steps=P.s;labRecalc();LB.shown=Math.min(1,LB.shown*oldT/LB.tot);LB.i=Math.min(i+1,LB.steps.length);LB.fix=null;labRender();toast(w==='A'?'🛠️ Rest aangepast':'🛠️ Batch vergroot: volg de extra stappen')}
const DPM=()=>load('vape_dpm',20)||20;
const setDpm=v=>{store('vape_dpm',Math.max(5,Math.min(60,+v||20)));labRender()};
const labCycle=()=>{if(LB.i>=LB.steps.length)return;LB.su[LB.i]={ml:'g',g:'d',d:'ml'}[LB.su[LB.i]||LB.unit];labRender()};
function labOv(){const ov={liq:{},ar:{},nic:0,mix:0,vg:0,pg:0,total:0};LB.steps.forEach(x=>{ov.total+=x.ml;if(x.k==='aroma'){const k=(x.nm||'').toLowerCase();ov.ar[k]=(ov.ar[k]||0)+x.ml}else if(x.k==='liq')ov.liq[x.lid]=(ov.liq[x.lid]||0)+x.ml;else if(x.k==='nic')ov.nic+=x.ml;else if(x.k==='mix')ov.mix+=x.ml;else if(x.k==='vg')ov.vg+=x.ml;else if(x.k==='pg')ov.pg+=x.ml});return ov}
function labShake(){
 if(LB.tm)return;LB.t0=Date.now();$('lshake').disabled=true;
 LB.tm=setInterval(()=>{const t=$('ltime');if(!t){clearInterval(LB.tm);LB.tm=0;return}const left=Math.max(0,60-(Date.now()-LB.t0)/1000);t.textContent=Math.ceil(left);$('lring').style.background=`conic-gradient(var(--ok) ${(1-left/60)*100}%,var(--bd) 0)`;
  if(left<=0){clearInterval(LB.tm);LB.tm=0;const b=$('lshake');b.textContent='✅ Klaar: laat steepen'+(recSteep?` (±${recSteep} d)`:'');b.disabled=false;beep();try{navigator.vibrate?.([200,100,200])}catch{}confetti(120)}},200)}
function labDeduct(){if(LB.deducted)return;LB.deducted=true;if(LB.custom)LB.custom.onDone();else{if(LB.fixed){const ov=labOv();$('targetMl').value=+ov.total.toFixed(1);deductInventory(ov)}else deductInventory();bump('lab')}const b=$('ldeduct');if(b){b.textContent=LB.custom?'✅ Opgeslagen':'✅ Voorraad afgetrokken';b.disabled=true}confetti(160)}
$('labOv').addEventListener('touchstart',e=>{LB.tx=e.touches[0].clientX},{passive:true});
$('labOv').addEventListener('touchend',e=>{const dx=e.changedTouches[0].clientX-LB.tx;if(Math.abs(dx)>60)labGo(dx<0?1:-1)},{passive:true});
document.addEventListener('keydown',e=>{
 if(labOpen){if(e.key==='ArrowRight'||e.key==='PageDown'){e.preventDefault();labGo(1)}else if(e.key==='ArrowLeft'||e.key==='PageUp'){e.preventDefault();labGo(-1)}else if(e.key==='Escape')labClose()}
 else if(wrOpen){if(e.key==='ArrowRight')wrGo(wrI+1);else if(e.key==='ArrowLeft')wrGo(wrI-1);else if(e.key==='Escape')wrClose()}});

/* Prestaties */
const saveAmt=()=>log.reduce((a,l)=>a+l.ml,0)/10*price.shop-log.reduce((a,l)=>a+l.cost,0),hrs=l=>new Date(l.t).getHours();
const BADGES=[
 ['drop','💧','Eerste druppel','Meng je eerste batch',()=>[log.length,1]],
 ['dozen','📦','Dozijn','Meng 12 batches',()=>[log.length,12]],
 ['liter','🧪','Literlab','Meng samen 1 liter',()=>[log.reduce((a,l)=>a+l.ml,0),1000]],
 ['night','🌙','Nachtmixer','Meng een batch tussen 00:00 en 05:00',()=>[log.some(l=>hrs(l)<5)?1:0,1]],
 ['early','🌅','Vroege vogel','Meng een batch tussen 05:00 en 08:00',()=>[log.some(l=>hrs(l)>=5&&hrs(l)<8)?1:0,1]],
 ['piggy','🐷','Spaarpot','Bespaar €50 ten opzichte van winkelliquid',()=>[Math.max(0,saveAmt()),50]],
 ['lib','📚','Bibliothecaris','Sla 10 recepten op',()=>[saved.length,10]],
 ['collector','🌿','Aromaverzamelaar',"Heb 15 aroma's in je voorraad",()=>[inventory.length,15]],
 ['patient','⏳','Geduldig','Laat een batch minstens 14 dagen steepen',()=>[steep.some(b=>b.days>=14&&(Date.now()-(b.start||b.id))/864e5>=b.days)?1:0,1]],
 ['five','⭐','Vijfsterren','Geef een batch 5 sterren',()=>[steep.some(b=>b.rating===5)?1:0,1]],
 ['scale','⚖️','Weegschaalheld','Meng 5 batches op gewicht',()=>[log.filter(l=>l.g).length,5]],
 ['remix','🍶','Remixer','Gebruik eigen liquid in 3 batches',()=>[log.filter(l=>(l.r.blend||[]).length).length,3]],
 ['dice','🎲','Gokker','Gebruik Verras me 10 keer',()=>[cnt.dice||0,10]],
 ['lab','🧑‍🔬','Lab-assistent','Rond een batch af in lab-modus',()=>[cnt.lab||0,1]],
 ['art','🏷️','Etiketkunstenaar','Download 5 etiketten',()=>[cnt.labels||0,5]],
 ['match','🤝','Smaakmaker',"Voeg 5 aroma's toe via de Smaakmatcher",()=>[cnt.match||0,5]]];
function checkBadges(silent){
 const nw=[];BADGES.forEach(([id,ic,n,d,f])=>{if(badgeSt[id])return;const[v,m]=f();if(v>=m){badgeSt[id]=Date.now();nw.push([ic,n])}});
 if(!nw.length)return;store('vape_badges',badgeSt);
 if(!silent)setTimeout(()=>{toast('🏆 Nieuwe prestatie: '+nw.map(b=>b[0]+' '+b[1]).join(', '));confetti(160);try{navigator.vibrate?.(120)}catch{}},700);
 if($('tab-dash').classList.contains('on'))renderBadges()}
function renderBadges(){
 const got=BADGES.filter(b=>badgeSt[b[0]]).length;$('badgeCount').textContent=`${got}/${BADGES.length}`;
 $('badges').innerHTML=BADGES.map(([id,ic,n,d,f])=>{const[v,m]=f(),ok=!!badgeSt[id];return`<div class="bd${ok?' ok':''}"><div class="bi">${ok?ic:'🔒'}</div><b>${n}</b><span>${d}</span>${ok?`<em>${new Date(badgeSt[id]).toLocaleDateString('nl-BE')}</em>`:`<div class="bp"><i style="width:${Math.min(1,v/m)*100}%"></i></div><em>${Math.floor(Math.min(v,m))}/${m}</em>`}</div>`}).join('')}

/* Lab Wrapped */
const NLM=['januari','februari','maart','april','mei','juni','juli','augustus','september','oktober','november','december'],PERSONA={fruit:'De Fruitfanaat',romig:'De Roommeester',bakkerij:'De Bakkerij-alchemist',zoet:'De Suikerstorm',fris:'De IJsbreker',tabak:'De Tabaksprofessor',drank:'De Barista-brouwer'};
function wrapData(){
 const yr=new Date().getFullYear(),ys=log.filter(l=>new Date(l.t).getFullYear()===yr),L=ys.length?ys:log,ar={},months=Array(12).fill(0),fl=[];
 const ml=L.reduce((a,l)=>a+l.ml,0),cost=L.reduce((a,l)=>a+l.cost,0);
 L.forEach(l=>{months[new Date(l.t).getMonth()]+=l.ml;const add=(nm,m)=>{if(!nm||!(m>0))return;(ar[nm]??={ml:0,n:0}).ml+=m;ar[nm].n++;fl.push({name:nm,pct:m})};
  (l.r.flavors||[]).forEach(f=>add(f.name,l.ml*(+f.pct||0)/100));(l.r.blend||[]).forEach(b=>{const q=liq(b.id);if(q)q.flavors.forEach(f=>add(f.name,b.ml*(+f.pct||0)/100))})});
 const top=Object.entries(ar).sort((a,b)=>b[1].ml-a[1].ml).slice(0,3).map(([name,v])=>({name,ml:v.ml,n:v.n})),prof=catProfile(fl),mx=Math.max(...months),first=L.length?Math.min(...L.map(l=>l.t)):Date.now();
 return{per:ys.length||!log.length?String(yr):'Totaal',n:L.length,ml,cost,top,prof,ty:typer(prof),persona:prof?PERSONA[sortedCats(prof)[0][0]]:'De Beginner',months,mi:mx>0?months.indexOf(mx):-1,
  rated:steep.filter(b=>b.rating>0).sort((a,b)=>b.rating-a.rating||b.id-a.id)[0]||null,saved:ml/10*price.shop-cost,shop:ml/10*price.shop,every:L.length?Math.max(1,(Date.now()-first)/864e5)/L.length:0,badges:BADGES.filter(b=>badgeSt[b[0]]).length}}
function wrRadar(x,cx,cy,R,p,e){
 const n=7,pt=(i,r)=>[cx+Math.cos(-Math.PI/2+i*2*Math.PI/n)*r,cy+Math.sin(-Math.PI/2+i*2*Math.PI/n)*r],F='system-ui,-apple-system,"Segoe UI",sans-serif';
 x.strokeStyle='rgba(255,255,255,.3)';x.lineWidth=3;[.25,.5,.75,1].forEach(f=>{x.beginPath();for(let i=0;i<=n;i++){const[a,b]=pt(i%n,R*f);i?x.lineTo(a,b):x.moveTo(a,b)}x.stroke()});
 for(let i=0;i<n;i++){const[a,b]=pt(i,R);x.beginPath();x.moveTo(cx,cy);x.lineTo(a,b);x.stroke()}
 const mx=Math.max(...CATS.map(([k])=>p[k]),.001);x.beginPath();CATS.forEach(([k],i)=>{const[a,b]=pt(i,R*Math.max(.06,p[k]/mx)*e);i?x.lineTo(a,b):x.moveTo(a,b)});x.closePath();x.fillStyle='rgba(253,230,138,.45)';x.fill();x.strokeStyle='#fde68a';x.lineWidth=6;x.stroke();
 x.fillStyle='#fff';x.textAlign='center';CATS.forEach(([k,nm,em],i)=>{const[a,b]=pt(i,R+78);x.font=`700 48px ${F}`;x.fillText(em,a,b);x.font=`600 30px ${F}`;x.fillText(nm,a,b+40)})}
function wrDraw(cv,i,t){
 const W=1080,H=1920,x=cv.getContext('2d'),d=wrData,e=1-Math.pow(1-t,3),cx=W/2,F='system-ui,-apple-system,"Segoe UI",Roboto,sans-serif',nl=v=>String(v).replace('.',','),eur=v=>'€'+nl(Math.max(0,v).toFixed(2));
 const BG=[['#0e7490','#7c3aed'],['#4c1d95','#be185d'],['#064e3b','#0e7490'],['#7c2d12','#be123c'],['#312e81','#0e7490'],['#14532d','#a16207'],['#1e1b4b','#c026d3'],['#831843','#d97706'],['#0f172a','#4c1d95']][i];
 const g=x.createLinearGradient(0,0,W*.6,H);g.addColorStop(0,BG[0]);g.addColorStop(1,BG[1]);x.fillStyle=g;x.fillRect(0,0,W,H);
 x.globalAlpha=.1;x.fillStyle='#fff';[[900,300,380],[120,1500,460],[960,1700,220]].forEach(([a,b,r])=>{x.beginPath();x.arc(a,b,r,0,7);x.fill()});x.globalAlpha=1;
 const T=(s,px,py,sz,w='800',col='#fff',al='center',mw=940)=>{let z=sz;x.font=`${w} ${z}px ${F}`;s=String(s);while(z>24&&x.measureText(s).width>mw){z-=2;x.font=`${w} ${z}px ${F}`}x.fillStyle=col;x.textAlign=al;x.textBaseline='alphabetic';x.fillText(s,px,py)};
 const wrapT=(s,px,py,sz,lh,mw,mx)=>{x.font=`600 ${sz}px ${F}`;const ws=String(s).split(/\s+/);let ln='',l=0;for(const w of ws){const tt=ln?ln+' '+w:w;if(x.measureText(tt).width>mw&&ln){T(ln,px,py+l*lh,sz,'600','rgba(255,255,255,.9)','center',mw);l++;ln=w;if(l>=mx)break}else ln=tt}if(l<mx)T(ln,px,py+l*lh,sz,'600','rgba(255,255,255,.9)','center',mw)};
 const bar=(y,lab,v,mx,col)=>{T(lab,90,y,40,'700','rgba(255,255,255,.85)','left',560);T(eur(v),990,y,44,'800','#fff','right',380);x.fillStyle='rgba(255,255,255,.2)';x.beginPath();x.roundRect(90,y+22,900,56,28);x.fill();x.fillStyle=col;x.beginPath();x.roundRect(90,y+22,Math.max(28,900*(mx?v/mx:0)*e),56,28);x.fill()};
 T('LAB WRAPPED · '+String(d.per).toUpperCase(),cx,140,38,'700','rgba(255,255,255,.7)');
 if(i===0){T('🧪',cx,660,280);T('Jouw jaar',cx,940,130);T('in de lab',cx,1080,130,'900');T(d.per,cx,1360,240,'900','#fde68a');T('Tik om door te gaan',cx,1780,36,'600','rgba(255,255,255,.6)')}
 else if(i===1){T('Je mixte',cx,640,84,'600');T(Math.round(d.n*e),cx,1030,380,'900','#fde68a');T(d.n===1?'batch':'batches',cx,1160,120);T(d.n?`Gemiddeld één batch per ${Math.max(1,Math.round(d.every))} dagen`:'Tijd om je eerste batch te mixen!',cx,1420,52,'600','rgba(255,255,255,.85)')}
 else if(i===2){const l=d.ml*e/1000;T('Samen goed voor',cx,640,84,'600');T(nl(l.toFixed(l<10?2:1)),cx,1030,340,'900','#fde68a');T('liter e-liquid',cx,1160,110);T(`= ${Math.round(d.ml/60)} flesjes van 60 ml`,cx,1400,56,'700','rgba(255,255,255,.9)');T(d.ml?`Kostprijs ± €${nl((d.cost/d.ml*1000).toFixed(2))} per liter`:'',cx,1490,44,'600','rgba(255,255,255,.7)')}
 else if(i===3){T('Je trouwste aroma',cx,520,80,'600');const a=d.top[0];if(a){T(short(a.name),cx,800,130,'900','#fde68a');T(`${a.ml.toFixed(0)} ml in ${a.n} ${a.n===1?'batch':'batches'}`,cx,910,54,'600','rgba(255,255,255,.9)');d.top.forEach((o,k)=>{const y=1180+k*190;T(`${k+1}. ${short(o.name)}`,90,y,46,'700','#fff','left',640);T(`${o.ml.toFixed(0)} ml`,990,y,46,'700','#fff','right',240);x.fillStyle='rgba(255,255,255,.2)';x.beginPath();x.roundRect(90,y+28,900,44,22);x.fill();x.fillStyle=k?'rgba(255,255,255,.75)':'#fde68a';x.beginPath();x.roundRect(90,y+28,Math.max(22,900*o.ml/a.ml*e),44,22);x.fill()})}else T('Nog geen aroma\'s gemixt',cx,900,70,'700')}
 else if(i===4){T('Jouw smaakpersoonlijkheid',cx,430,66,'600');T(d.persona,cx,620,130,'900','#fde68a');T(d.ty||'Mix een batch met herkenbare aroma\'s',cx,720,64,'700');if(d.prof)wrRadar(x,cx,1230,330,d.prof,e)}
 else if(i===5){T(d.saved>0?'Je bespaarde':'Je uitgaven',cx,640,84,'600');T(eur(d.saved>0?d.saved*e:d.cost*e).replace('.',','),cx,1000,260,'900','#fde68a');T(d.saved>0?`t.o.v. winkelliquid (€${price.shop.toFixed(2)} per 10 ml)`:'Mix meer om te besparen',cx,1120,48,'600','rgba(255,255,255,.85)');const mx=Math.max(d.cost,d.shop,1);bar(1380,'Zelf gemaakt',d.cost,mx,'#34d399');bar(1560,'In de winkel',d.shop,mx,'#fb7185')}
 else if(i===6){T('Je drukste maand',cx,520,80,'600');if(d.mi<0)T('Nog geen data',cx,900,100,'800');else{const nm=NLM[d.mi];T(nm[0].toUpperCase()+nm.slice(1),cx,820,170,'900','#fde68a');T(`${d.months[d.mi].toFixed(0)} ml gemixt`,cx,930,60,'600','rgba(255,255,255,.9)');const mx=Math.max(...d.months),bw=56,gp=17,sx=(W-(12*bw+11*gp))/2;d.months.forEach((v,k)=>{const h=Math.max(8,480*(v/mx)*e);x.fillStyle=k===d.mi?'#fde68a':'rgba(255,255,255,.55)';x.beginPath();x.roundRect(sx+k*(bw+gp),1560-h,bw,h,14);x.fill();T('JFMAMJJASOND'[k],sx+k*(bw+gp)+bw/2,1620,36,'700','rgba(255,255,255,.8)')})}}
 else if(i===7){T('Best beoordeelde batch',cx,520,76,'600');const r=d.rated;if(r){T(r.name,cx,830,120,'900','#fde68a');T('★'.repeat(r.rating)+'☆'.repeat(5-r.rating),cx,1030,130,'800','#fff');if(r.notes)wrapT('“'+String(r.notes).slice(0,110)+'”',cx,1250,56,76,860,3)}else{T('Nog geen beoordeling',cx,880,90,'800');T('Geef een batch sterren in de Steep-tab',cx,990,48,'600','rgba(255,255,255,.8)')}}
 else{T('Mijn Lab Wrapped',cx,300,100,'900');const rows=[['Batches',d.n],['Volume',nl((d.ml/1000).toFixed(2))+' liter'],['Trouwste aroma',d.top[0]?short(d.top[0].name):'–'],['Smaakprofiel',d.ty||'–'],['Persoonlijkheid',d.persona],['Bespaard',eur(d.saved)],['Drukste maand',d.mi>=0?NLM[d.mi][0].toUpperCase()+NLM[d.mi].slice(1):'–'],[d.rated?`Beste batch (${d.rated.rating}★)`:'Beste batch',d.rated?d.rated.name:'–'],['Prestaties',`${d.badges}/${BADGES.length}`]];
  rows.forEach(([a,b],k)=>{const y=480+k*160;x.fillStyle='rgba(255,255,255,.12)';x.beginPath();x.roundRect(60,y-70,960,130,28);x.fill();T(a,100,y+8,38,'600','rgba(255,255,255,.7)','left',360);T(b,980,y+12,54,'800','#fff','right',520)});T('E-Liquid Lab',cx,1860,40,'700','rgba(255,255,255,.55)')}}
function wrSegs(){$('wSeg').innerHTML=Array.from({length:9},(_,k)=>`<i class="${k<wrI?'d':k===wrI?(k<8?'c':'d'):''}"><b></b></i>`).join('')}
function wrGo(i){
 if(i>8)return;i=Math.max(0,i);wrI=i;wrSegs();clearTimeout(wrTimer);cancelAnimationFrame(wrRaf);const cv=$('wrC'),t0=performance.now();
 const f=now=>{const t=Math.min(1,(now-t0)/1100);wrDraw(cv,i,t);if(t<1)wrRaf=requestAnimationFrame(f)};wrRaf=requestAnimationFrame(f);
 if(i<8)wrTimer=setTimeout(()=>wrGo(i+1),6000)}
function wrOpenUI(){wrData=wrapData();wrOpen=true;$('wrOv').classList.add('on');document.body.style.overflow='hidden';wrGo(0)}
function wrClose(){wrOpen=false;clearTimeout(wrTimer);cancelAnimationFrame(wrRaf);$('wrOv').classList.remove('on');document.body.style.overflow=''}
$('wSt').addEventListener('click',e=>{const r=e.currentTarget.getBoundingClientRect();wrGo(e.clientX-r.left<r.width*.35?wrI-1:wrI+1)});
function wrShare(all){const c=document.createElement('canvas');c.width=1080;c.height=1920;wrDraw(c,all?8:wrI,1);exportCanvas(c,`lab-wrapped-${wrData.per}${all?'':'-slide'+(wrI+1)}.png`)}

/* ===== DTL → MTL ===== */
const MT={vg:50,nic:0,boost:25,extra:[]};
function mtlPlan(){
 const c=calc(),salts=nicType==='salts',old=c.nic,nic=MT.nic>0?MT.nic:Math.round(Math.min(salts?20:18,Math.max(salts?10:6,old*(salts?4:3)))*2)/2;
 const all=flavors.filter(f=>f.name).map(f=>({name:f.name,old:+f.pct||0,pct:Math.round((+f.pct||0)*(1+MT.boost/100)*10)/10})).concat(MT.extra.map(e=>({name:e.name,old:0,pct:e.pct,extra:1})));
 const tot=all.reduce((a,f)=>a+f.pct,0),ml=c.ml,bm=c.bm,bv=num('nicBaseVg'),nicMl=ml*nic/bm,nVg=nicMl*bv/100,nPg=nicMl-nVg,flMl=ml*tot/100,flVg=all.reduce((a,f)=>a+(findInv(f.name)?.base==='VG'?f.pct:0),0)*ml/100;
 return{c,old,nic,all,tot,oldTot:c.flPct,ml,bm,shot:nicMl/ml*100,vN:ml*MT.vg/100-nVg-flVg,pN:ml*(100-MT.vg)/100-nPg-(flMl-flVg),nicMl,salts}}
function mtlSugg(){
 const list=all=>all.filter(f=>f.name).map(f=>({name:f.name,pct:f.pct})),p=mtlPlan(),prof=catProfile(list(p.all));if(!prof)return[];
 const used=new Set(p.all.map(f=>f.name.toLowerCase()));
 return inventory.map((i,ix)=>({i,ix})).filter(({i})=>i.ml>0&&!used.has(i.name.toLowerCase())).map(({i,ix})=>{const w=catOf(i.name);if(!w)return null;let sc=0;for(const k in w)for(const j in prof)sc+=w[k]*prof[j]*aff(k,j);return{i,ix,sc,dom:Object.keys(w).sort((a,b)=>w[b]-w[a])[0]}}).filter(Boolean).sort((a,b)=>b.sc-a.sc).slice(0,3)}
function renderMtl(){
 const el=$('mtl');if(!el)return;
 if(blend.length){el.innerHTML='<p class="note">Deze tool werkt met recepten van losse aroma\'s. Verwijder eerst gemengde liquids uit het recept.</p>';return}
 if(!flavors.some(f=>f.name)){el.innerHTML='<p class="note">Vul eerst je DTL-recept in (aroma\'s met percentages). Hier verschijnt dan de MTL-versie.</p>';return}
 const p=mtlPlan(),w=[],t=[],st=p.tot<8?['laag','var(--am)']:p.tot>18?['hoog','#fb7185']:['goed','var(--ok)'];
 if(p.vN<-.01||p.pN<-.01)w.push('⛔ Past niet: aroma en nicotine nemen meer PG/VG in dan beschikbaar. Verlaag de nicotine of het aroma-percentage, of verhoog PG.');
 if(p.nic>20)w.push('⚠️ Boven 20 mg/ml: dit is de EU-limiet voor verkochte liquids en wordt snel scherp.');
 if(p.shot>40)w.push(`⚠️ De nicotineshot neemt ${p.shot.toFixed(0)}% van het volume in. De rest wordt zo dun dat aroma's relatief verdund aanvoelen. Gebruik een sterkere shot (nu ${p.bm} mg/ml) of kies een lagere sterkte.`);
 if(p.tot<8)t.push(`Je totale aroma (${p.tot.toFixed(1)}%) is laag voor MTL. Op een kleine coil bij lage wattage komt weinig smaak door. Streef naar 8 tot 18%.`);
 if(p.tot>18)t.push('Boven 18% aroma kan het bitter of chemisch worden en de coil sneller vervuilen.');
 if(p.nic>=12&&!p.salts)t.push('Bij 12 mg of meer is nicotinezout vaak zachter in de keel dan freebase.');
 const sug=p.tot<10?mtlSugg():[];
 el.innerHTML=`<div class="sub" style="margin-bottom:10px">Uitgangspunt: <b>${p.old} mg</b>, <b>${p.c.vg}VG/${p.c.pg}PG</b>, <b>${p.oldTot.toFixed(1)}%</b> aroma (${p.ml} ml). MTL werkt het best met meer PG en meer nicotine.</div>
 <div class="g2" style="grid-template-columns:repeat(3,1fr);margin-bottom:10px">${[[50,50],[40,60],[30,70]].map(([v,g])=>`<button class="${MT.vg===v?'b1':'b2'} sm" onclick="MT.vg=${v};renderMtl()">${v}VG/${g}PG</button>`).join('')}</div>
 <div class="g2" style="margin-bottom:10px"><div class="fg"><label>Nicotine (mg/ml)</label><input type="number" step="0.5" min="0" value="${p.nic}" onchange="MT.nic=+this.value||0;renderMtl()"></div><div class="fg"><label>Aroma-boost</label><select onchange="MT.boost=+this.value;renderMtl()">${[0,15,25,40].map(v=>`<option value="${v}"${MT.boost===v?' selected':''}>+${v}%</option>`).join('')}</select></div></div>
 <div class="it" style="display:block"><b>MTL-versie: ${p.nic} mg · ${MT.vg}VG/${100-MT.vg}PG</b><div class="sub" style="margin:4px 0 8px">Totaal aroma <b style="color:${st[1]}">${p.tot.toFixed(1)}% (${st[0]})</b></div>${p.all.map(f=>`<div class="sub" style="display:flex;justify-content:space-between;gap:8px"><span>${f.extra?'➕ ':''}${esc(f.name)}</span><b>${f.extra?'':f.old+'% → '}${f.pct}%</b></div>`).join('')}</div>
 ${w.map(x=>`<p class="note" style="color:#fb7185">${x}</p>`).join('')}${t.map(x=>`<p class="note">💡 ${x}</p>`).join('')}
 ${sug.length?`<div class="sub" style="margin:10px 0 6px">Aroma's uit je voorraad die kunnen helpen:</div>`+sug.map(s=>`<div class="it"><div style="flex:1;min-width:0"><b style="font-size:.86rem">${esc(s.i.name)}</b><div class="sub">${CN[s.dom]} · ${s.i.ml} ml op voorraad${aNote(s.i)}</div></div><button class="b2 sm" onclick="mtlAdd(${s.ix})">+ ${Math.min(3,s.i.rec||2)}%</button></div>`).join(''):''}
 ${MT.extra.length?`<button class="b2 sm" style="margin-top:8px" onclick="MT.extra=[];renderMtl()">Extra aroma's wissen</button>`:''}
 <button class="b1" style="margin-top:12px;width:100%" onclick="mtlLoad()">Laad MTL-versie in calculator</button>
 <p class="note">Dit vervangt je huidige recept. Sla je DTL-versie eerst op als je die wilt bewaren. Streef na mixen naar minstens 1 tot 2 weken steepen.</p>`}
function mtlAdd(ix){const L=inventory[ix];if(!L)return;MT.extra.push({name:L.name,pct:Math.min(3,L.rec||2)});renderMtl()}
function mtlLoad(){const p=mtlPlan();applyR({name:($('recipeName').value||'Recept').replace(/\s*\(MTL\)$/,'')+' (MTL)',targetMl:p.ml,targetNic:p.nic,targetVg:MT.vg,nicType,flavors:p.all.map(f=>({name:f.name,pct:f.pct})),blend:[]});MT.extra=[];MT.nic=0;toast('🎯 MTL-versie geladen')}

/* ===== Fles: diameter + Chubby Gorilla-standaarden ===== */
const CGP=[['cg30','Chubby Gorilla 30 ml Stubby',30.2,30,1],['cg60','Chubby Gorilla 60 ml V3 Unicorn',30.2,60,1],['cg120','Chubby Gorilla 120 ml V3 Unicorn',42,120,1]];
let fSyncing=false;
function fFromD(){if(fSyncing)return;fSyncing=true;const d=num('fD');$('fC').value=d>0?(Math.PI*d).toFixed(1):'';fSyncing=false;fCalc()}
function fFromC(){if(fSyncing)return;fSyncing=true;const c=num('fC');$('fD').value=c>0?(c/Math.PI).toFixed(1):'';fSyncing=false;fCalc()}
function fCG(){const p=CGP.find(x=>x[0]===$('fCG').value);if(!p)return;
 $('fPre').value='';$('fName').value=p[1];$('fD').value=p[2];$('fW').value=p[4];$('fB').value=4;$('fMax').value=p[3];['fKv','fKh','fH','fG','fT'].forEach(i=>$(i).value='');fFromD();toast('📏 '+p[1]+' geladen: pas gerust aan')}
function fTable(ri,Mx,B){
 const el=$('fTab');if(!el)return;if(!(ri>0&&Mx>0)){el.innerHTML='';return}
 const st=Mx<=35?5:10,a=Math.PI*ri*ri/1000,rows=[];for(let v=st;v<=Mx+.01;v+=st)rows.push(`<span class="pill" style="margin:3px">${v} ml: <b>${(v/a+B).toFixed(1)} mm</b></span>`);
 el.innerHTML=`<div class="sub" style="margin:12px 0 4px">Vloeistofhoogte vanaf de buitenkant van de bodem:</div><div>${rows.join('')}</div>`}

/* ===== Flesniveau: verbruik, doelmaat, aanvullen ===== */
const meas=load('vape_meas',[]);
const CGOV={cg30:34.6,cg120:127.7};
const flesList=()=>CGP.map(p=>({id:p[0],name:p[1],Mx:p[3],Ov:CGOV[p[0]]||0})).concat(bottles.filter(b=>b.Mx>0).map(b=>({id:'b'+b.id,name:b.name,Mx:b.Mx,Ov:0})));
function renderCalcBottle(){
 const el=$('cbSel');if(!el)return;const keep=el.value;
 el.innerHTML='<option value="">Geen flesje</option>'+flesList().map(b=>`<option value="${b.id}"${b.id===keep?' selected':''}>${esc(b.name)} (${b.Mx} ml)</option>`).join('');cbApply(true)}
function cbApply(quiet){
 const b=flesList().find(x=>x.id===$('cbSel').value),pc=+$('cbFill').value||100,note=$('cbNote');
 if(!b){note.textContent='';return}
 const ml=Math.round(b.Mx*pc)/100;if(!quiet){$('targetMl').value=ml;calculate()}
 note.textContent=`Vult ${ml} ml in een flesje van ${b.Mx} ml (${pc}%)`+(b.Ov?`. Ruimte tot de rand: ${(b.Ov-ml).toFixed(1)} ml.`:'.')}
{const o=renderBottle;renderBottle=function(){o.apply(this,arguments);renderCalcBottle();renderUse()}}
function measKey(){const l=liq($('fLiq').value);return l?['L'+l.id,l.name]:['B'+($('fName').value.trim()||'flesje'),$('fName').value.trim()||'Flesje']}
function measAdd(ml,refill){const[key,name]=measKey();if(!(ml>0))return toast('⚠️ Er is nog geen schatting');meas.push({t:Date.now(),key,name,ml:+ml.toFixed(1),r:refill?1:0});if(meas.length>600)meas.splice(0,meas.length-600);store('vape_meas',meas);renderUse()}
const measLog=()=>{measAdd(fEst);toast('📝 Meting gelogd')};
function measDel(key){const k=meas.map(m=>m.key).lastIndexOf(key);if(k>=0){meas.splice(k,1);store('vape_meas',meas);renderUse()}}
function renderUse(){
 const el=$('fUse');if(!el)return;const keys=[...new Set(meas.map(m=>m.key))];
 if(!keys.length){el.innerHTML='<p class="note">Log na elke meting het niveau. Vanaf twee metingen berekent de app je verbruik per dag en hoe lang het flesje nog meegaat.</p>';return}
 el.innerHTML=keys.map(key=>{
  const M=meas.filter(m=>m.key===key).sort((a,b)=>a.t-b.t);let used=0,days=0;
  for(let k=1;k<M.length;k++){if(M[k].r)continue;const d=M[k-1].ml-M[k].ml;if(d>0){used+=d;days+=(M[k].t-M[k-1].t)/864e5}}
  const avg=days>.04?used/days:0,last=M[M.length-1],left=avg>0?last.ml/avg:0;
  const w=240,h=46,t0=M[0].t,tr=Math.max(1,last.t-t0),mx=Math.max(...M.map(m=>m.ml),1);
  const pts=M.map(m=>`${(M.length>1?(m.t-t0)/tr*(w-8)+4:w/2).toFixed(1)},${(h-4-m.ml/mx*(h-10)).toFixed(1)}`).join(' ');
  return`<div class="it" style="display:block"><div style="display:flex;justify-content:space-between;gap:8px"><b style="font-size:.88rem">${esc(M[0].name)}</b><button class="b2 sm" onclick="measDel('${esc(key)}')">↩︎ laatste weg</button></div>
  <svg viewBox="0 0 ${w} ${h}" style="width:100%;height:${h}px;margin:6px 0"><polyline points="${pts}" fill="none" style="stroke:var(--ac)" stroke-width="2.5" stroke-linejoin="round"/>${pts.split(' ').map(p=>`<circle cx="${p.split(',')[0]}" cy="${p.split(',')[1]}" r="3" style="fill:var(--ac)"/>`).join('')}</svg>
  <div class="sub">${M.length} metingen · nu ${last.ml} ml (${new Date(last.t).toLocaleDateString('nl-BE')})${avg?` · verbruik <b>${avg.toFixed(1)} ml/dag</b> (${(avg*7).toFixed(0)} ml/week) · nog ±<b>${left.toFixed(0)} dagen</b>`:' · nog geen verbruik te berekenen'}</div></div>`}).join('')}
function fTopUp(){
 if(!fEst)return toast('⚠️ Meet eerst het niveau');const tg=num('fTarget');if(!(tg>fEst))return toast('⚠️ Vul een doelvolume in dat hoger is dan het huidige niveau');
 const vg=fVgPct(),d=vg/100*D.VG+(1-vg/100)*D.PG,add=tg-fEst,l=liq($('fLiq').value),nm=l?l.name:`e-liquid ${vg}VG`,G=num('fG');
 labLaunch([{k:'top',vgf:vg/100,col:'var(--pk)',name:'Aanvullen: '+nm,ml:add,d}],{off:fEst,baseG:G>0?G:0,custom:{title:`${nm}: van ${fEst.toFixed(1)} naar ${tg} ml`,onDone(){if(l){l.ml=+tg.toFixed(1);svLiq();renderLiquids();renderBlend()}measAdd(tg,true);renderBottle();toast(`💾 ${tg} ml opgeslagen en gelogd`)}}})}

/* ===== Meerdere flesjes per aroma ===== */
const bf=n=>Math.round(n*10)/10;
function invToFl(it){if(!it.fl||!it.fl.length)it.fl=it.ml>0?[{id:Date.now()-1,size:it.size>=it.ml?it.size:it.ml,ml:it.ml,price:it.price>0&&it.size>0?it.price:0,...(it.buy?{buy:it.buy}:{}),...(it.open?{open:it.open}:{})}]:[]}
function invSync(it){
 if(!it.fl||!it.fl.length)return;it.ml=+it.fl.reduce((a,b)=>a+(+b.ml||0),0).toFixed(2);
 const pr=it.fl.filter(b=>b.price>0&&b.size>0),w=pr.reduce((a,b)=>a+(+b.ml||0),0);
 const cpm=pr.length?(w>0?pr.reduce((a,b)=>a+b.ml*b.price/b.size,0)/w:pr.reduce((a,b)=>a+b.price/b.size,0)/pr.length):0;
 if(cpm>0){it.size=100;it.price=+(cpm*100).toFixed(4)}}
function invTake(it,need){
 if(!it.fl||!it.fl.length){it.ml=Math.max(0,+(it.ml-need).toFixed(2));return}
 const op=b=>b.ml<b.size-.004,ord=[...it.fl].sort((a,b)=>(op(b)-op(a))||(op(a)?a.ml-b.ml:a.size-b.size));
 let left=need;for(const b of ord){const t=Math.min(b.ml,left);b.ml=+(b.ml-t).toFixed(2);left-=t;if(left<=1e-9)break}
 it.fl=it.fl.filter(b=>b.ml>.004);if(it.fl.length)invSync(it);else it.ml=0}
const takeOv=(ov,n)=>{const k=String(n||'').toLowerCase(),v=ov.ar[k]||0;ov.ar[k]=0;return v};
function invFlHTML(it,i){
 const rows=(it.fl||[]).map((b,k)=>`<div class="g3" style="grid-template-columns:1fr 1fr 1fr auto;align-items:end;margin-bottom:6px"><div class="fg"><label>Grootte (ml)</label><input type="number" min="0" value="${b.size}" onchange="flSet(${i},${k},'size',this.value)"></div><div class="fg"><label>Over (ml)</label><input type="number" min="0" step="0.1" value="${b.ml}" onchange="flSet(${i},${k},'ml',this.value)"></div><div class="fg"><label>Prijs (€)</label><input type="number" min="0" step="0.01" value="${b.price||''}" onchange="flSet(${i},${k},'price',this.value)"></div><button class="x" onclick="flDel(${i},${k})">✕</button></div><div class="g2" style="margin:-2px 0 10px"><div class="fg"><label>📅 Gekocht</label><input type="date" value="${b.buy?dqD(b.buy):''}" max="${dqMax()}" onchange="flSetD(${i},${k},'buy',this.value)"></div><div class="fg"><label>📂 Aangebroken${b.open?' ('+gzAge(b.open)+' d)':''}</label><input type="date" value="${b.open?dqD(b.open):''}" max="${dqMax()}" onchange="flSetD(${i},${k},'open',this.value)"></div></div>`).join('');
 return`<div style="flex-basis:100%;margin-top:12px"><div class="sub" style="margin-bottom:6px"><b>🍶 Flesjes</b> ${it.fl&&it.fl.length?'(het totaal wordt automatisch berekend; bij gebruik raakt eerst een aangebroken flesje op)':'(nog niet opgesplitst: voeg een flesje toe)'}</div>${!(it.fl&&it.fl.length)?`<div class="g2" style="margin-bottom:8px"><div class="fg"><label>📅 Gekocht</label><input type="date" value="${it.buy?dqD(it.buy):''}" max="${dqMax()}" onchange="itSetD(${i},'buy',this.value)"></div><div class="fg"><label>📂 Aangebroken${it.open?' ('+gzAge(it.open)+' d)':''}</label><input type="date" value="${it.open?dqD(it.open):''}" max="${dqMax()}" onchange="itSetD(${i},'open',this.value)"></div></div>`:''}${rows}<div class="g3" style="grid-template-columns:1fr 1fr 1fr auto;align-items:end"><div class="fg"><label>Nieuw (ml)</label><input type="number" id="flS${i}" min="0" list="flSizes" placeholder="30"></div><div class="fg"><label>Over (ml)</label><input type="number" id="flM${i}" min="0" step="0.1" placeholder="vol"></div><div class="fg"><label>Prijs (€)</label><input type="number" id="flP${i}" min="0" step="0.01"></div><button class="b2 sm" onclick="flAdd(${i})">+</button></div><div class="g2" style="margin-top:6px"><div class="fg"><label>📅 Gekocht</label><input type="date" id="flB${i}" max="${dqMax()}"></div><div class="fg"><label>📂 Aangebroken</label><input type="date" id="flO${i}" max="${dqMax()}"></div></div></div>`}
function flAdd(i){const it=inventory[i];if(!it)return;let size=num('flS'+i),ml=num('flM'+i);if(!(ml>0))ml=size;if(!(size>0))size=ml;if(!(size>0))return toast('⚠️ Vul de grootte van het flesje in');
 invToFl(it);{const fb=$('flB'+i).value,fo=$('flO'+i).value;it.fl.push({id:Date.now(),size,ml:Math.min(ml,size),price:num('flP'+i),...(fb?{buy:dqTs(fb)}:{}),...(fo?{open:dqTs(fo)}:{})})}invSync(it);renderInventory();renderFlavors();calculate();toast(`🍶 ${it.name}: ${it.fl.length} flesjes, ${it.ml} ml`)}
function flSetD(i,k,key,v){const it=inventory[i];if(!it||!it.fl[k])return;if(v)it.fl[k][key]=dqTs(v);else delete it.fl[k][key];renderInventory()}
function itSetD(i,key,v){const it=inventory[i];if(!it)return;if(v)it[key]=dqTs(v);else delete it[key];renderInventory()}
function flSet(i,k,key,v){const it=inventory[i];if(!it||!it.fl[k])return;it.fl[k][key]=parseFloat(v)||0;invSync(it);renderInventory();renderFlavors();calculate()}
function flDel(i,k){const it=inventory[i];if(!it||!it.fl)return;undoPush('Flesje verwijderd');it.fl.splice(k,1);if(it.fl.length)invSync(it);else it.ml=0;renderInventory();renderFlavors();calculate()}
function addInv(){
 const n=$('invName').value.trim();if(!n)return;const ml=parseFloat($('invMl').value)||0,size=parseFloat($('invSize').value)||0,price=parseFloat($('invPrice').value)||0,ex=findInv(n),DB=$('invBuy').value?dqTs($('invBuy').value):0,DO=$('invOpen').value?dqTs($('invOpen').value):0,dts={...(DB?{buy:DB}:{}),...(DO?{open:DO}:{})};
 if(ex){invToFl(ex);ex.fl.push({id:Date.now(),size:size||ml,ml,price,...dts});invSync(ex);toast(`➕ Extra flesje bij ${ex.name}: nu ${ex.fl.length} flesjes, ${ex.ml} ml`)}
 else{const ks=$('invKindSel')?$('invKindSel').value:'',g=addGuess(n);inventory.push({id:Date.now(),name:n,ml,size,price,...dts,...((ks==='add'||g)?{kind:'add',addType:g||'overig'}:{})})}
 ['invName','invMl','invSize','invPrice','invBuy','invOpen'].forEach(x=>$(x).value='');renderInventory();renderFlavors();checkBadges()}

/* ===== Zoeken in alles ===== */
const srN=t=>String(t||'').toLowerCase().normalize('NFD').replace(/[̀-ͯ]/g,'');
function srOpen(){$('srOv').classList.add('on');document.body.style.overflow='hidden';$('srQ').value='';srFRender();srRun('');setTimeout(()=>$('srQ').focus(),60)}
function srClose(){$('srOv').classList.remove('on');document.body.style.overflow=''}
function srRun(q){
 const T=srN(q).split(/\s+/).filter(Boolean),el=$('srRes');
 if(!T.length&&!srAct()){el.innerHTML='<p class="note">Zoek op recept, aroma, liquid, batch of steep. Bijvoorbeeld "custard", "tpa" of "peppermint".</p>';return}
 const hit=h=>{h=srN(h);return T.every(t=>h.includes(t))},fn=a=>(a||[]).map(f=>f.name).join(' ');
 const G=[['📖 Recepten',saved.map((r,i)=>({t:r.name,s:(r.flavors||[]).map(f=>`${f.name} ${f.pct}%`).join(', '),h:r.name+' '+fn(r.flavors),go:`srGo('rec',${i})`}))],
  ['🌿 Aroma\'s',inventory.map((a,i)=>({t:a.name,s:`${a.ml} ml`+(a.fl&&a.fl.length>1?` · ${a.fl.length} flesjes`:''),h:a.name+' '+(a.room||'')+' '+(a.case||'')+' '+(a.brand||'')+' '+(a.note||''),go:`srGo('inv',${i})`}))],
  ['🍶 Liquids',liquids.map((l,i)=>({t:l.name,s:`${l.ml} ml · ${l.nic} mg · ${l.vg}VG`,h:l.name+' '+fn(l.flavors)+' '+(l.note||'')+' '+(l.room||'')+' '+(l.case||''),go:`srGo('liq',${i})`}))],
  ['⏳ Steep',steep.map((b,i)=>({t:b.name,s:`${b.days} dagen${b.rating?' · '+'★'.repeat(b.rating):''}`,h:b.name+' '+(b.notes||''),go:`srGo('steep',${i})`}))],
  ['🧾 Gemengd',log.map((l,i)=>({t:l.r.name,s:`${new Date(l.t).toLocaleDateString('nl-BE')} · ${l.ml} ml`,h:l.r.name+' '+fn(l.r.flavors),go:`srGo('log',${i})`}))]];
 const TK=['rec','inv','liq','steep','log'];const out=G.map(([h,a],gi)=>{if(srType&&TK[gi]!==srType)return'';const r=a.filter(x=>hit(x.h)&&(!srAct()||srX(x.go))).slice(0,srType?40:6);return r.length?`<div class="sub" style="margin:12px 0 6px"><b>${h}</b></div>`+r.map(x=>`<div class="it" style="cursor:pointer" onclick="${x.go}"><div style="min-width:0"><b style="font-size:.86rem">${esc(x.t)}</b><div class="sub">${esc(x.s)}</div></div><span class="sub">›</span></div>`).join(''):''}).join('');
 el.innerHTML=out||'<p class="note">Niets gevonden.</p>'}
function srGo(t,i){srClose();
 if(t==='rec')return applyR(saved[i]);if(t==='log')return applyR(log[i].r);
 if(t==='inv'){switchTab('inv');editIdx=i;renderInventory();setTimeout(()=>{const e=$('inv').children[i];e&&e.scrollIntoView({block:'center'})},80);return}
 if(t==='liq'){switchTab('liq');$('lq').value=liquids[i].name;renderLiquids();return}
 switchTab('steep')}
document.addEventListener('keydown',e=>{if(e.key==='/'&&!/INPUT|TEXTAREA|SELECT/.test(document.activeElement.tagName)&&!labOpen&&!wrOpen){e.preventDefault();srOpen()}else if(e.key==='Escape'&&$('srOv').classList.contains('on'))srClose()});

/* ===== Voorraadfilter + Wat kan ik nu mixen? ===== */
let invFilter='all',cookF='all',brandF='',refI=-1,cntMode=false,cntStep=1,stGr=-1,tsEd=-1,devs=load('vape_devs',[]),recDev={id:'',w:0},ncF=3,twRes=null,undoSt=[];
const invOk=it=>(!brandF||brandOf(it)===brandF)&&(!roomF||it.room===roomF)&&(!caseF||it.case===caseF)&&(!invQ||akey(it.name+' '+(it.room||'')+' '+(it.case||'')).includes(akey(invQ)))&&(!invKind||(invKind==='add'?it.kind==='add':it.kind!=='add'))&&(invFilter==='all'||(invFilter==='out'?it.ml<=0:invFilter==='min'?it.ml<=thr(it):invFilter==='low5'?it.ml<=5:invFilter==='low15'?it.ml<=15:it.ml>15));
function setInvFilter(v){invFilter=v;renderInventory()}
function renderInvF(){
 const el=$('invF');if(!el)return;const n=f=>inventory.filter(it=>f==='all'||(f==='out'?it.ml<=0:f==='min'?it.ml<=thr(it):f==='low5'?it.ml<=5:f==='low15'?it.ml<=15:it.ml>15)).length;
 el.innerHTML=[['all','Alles'],['out','❌ Op'],['min','🔔 Eigen drempel'],['low5','🛒 ≤5 ml'],['low15','🟡 ≤15 ml'],['ok','✅ Op voorraad']].map(([k,l])=>`<span class="chip${invFilter===k?' on':''}" onclick="setInvFilter('${k}')">${l} (${n(k)})</span>`).join('')+`<span class="chip${invFilter==='cat'?' on':''}" onclick="setInvFilter('cat')">📚 Catalogus (${catData().length})</span>`+brandSel()+locSel('inv')+extraChips();renderInvVal();dlFill();catRender()}
function cookRows(){
 return saved.map((r,i)=>({r,src:'rec',i})).concat(presets.map((r,i)=>({r,src:'pre',i}))).map(({r,src,i})=>{
  const ml=r.targetMl||60,miss=[];let mx=Infinity;
  (r.flavors||[]).forEach((f,fi)=>{if(!f.name||!(+f.pct>0))return;const L=findInv(f.name),need=ml*f.pct/100;
   if(!L){miss.push({n:f.name,t:'geen',need,fi});mx=0}else{if(L.ml<need-.004)miss.push({n:f.name,t:'tekort',need:need-L.ml,fi});mx=Math.min(mx,L.ml/(f.pct/100))}});
  (r.blend||[]).forEach(b=>{const L=liq(b.id);if(!L){mx=0;miss.push({n:'gemengde liquid',t:'geen',need:b.ml});return}if(L.ml<b.ml-.004)miss.push({n:L.name,t:'tekort',need:b.ml-L.ml})});
  return{r,src,i,ml,miss,mx:isFinite(mx)?Math.floor(mx):0}}).filter(x=>(x.r.flavors||[]).some(f=>f.name)||(x.r.blend||[]).length).filter(x=>recOk(x.r)).sort((a,b)=>a.miss.length-b.miss.length||tasteScore(b.r.flavors)-tasteScore(a.r.flavors)||b.mx-a.mx)}
function setCook(v){cookF=v;renderCook()}
function cookShown(){const all=cookRows();all.sort((a,b)=>a.miss.length-b.miss.length||rate1(b.r.name)-rate1(a.r.name));return{all,rows:all.filter(x=>cookF==='all'||(cookF==='now'?!x.miss.length:cookF==='one'?x.miss.length===1:x.miss.length>=2))}}
function renderCook(){
 const el=$('cook');if(!el)return;const{all,rows}=cookShown(),n=f=>all.filter(x=>f==='now'?!x.miss.length:f==='one'?x.miss.length===1:x.miss.length>=2).length;
 const ch=[['all','Alles',all.length],['now','✅ Kan nu',n('now')],['one','Mist 1',n('one')],['two','Mist 2+',n('two')]].map(([k,l,c])=>`<span class="chip${cookF===k?' on':''}" onclick="setCook('${k}')">${l} (${c})</span>`).join('');
 const list=rows.slice(0,10).map(x=>{const ok=!x.miss.length;
  return`<div class="it" style="display:block"><div style="display:flex;justify-content:space-between;gap:8px;align-items:flex-start"><div style="min-width:0"><b style="font-size:.88rem">${esc(x.r.name)}</b>${rate1(x.r.name)?` <span style="color:var(--am);font-size:.78rem">★${rate1(x.r.name).toFixed(1)}</span>`:''}${x.src==='pre'?' <span class="sub">(voorbeeld)</span>':''}<div class="sub">${recTy(x.r.flavors)?'🧭 '+recTy(x.r.flavors)+' · ':''}${x.ml} ml · ${(x.r.flavors||[]).map(f=>esc(f.name)).join(', ')}</div></div><button class="b2 sm" onclick="cookLoad('${x.src}',${x.i})">Laden</button></div>
  ${ok?`<span class="bg bk">✅ Kan nu: tot ${x.mx} ml</span>`:`<span class="bg bw">⚠️ Mist ${x.miss.length}</span><div class="sub" style="margin-top:4px">${x.miss.map(m=>m.t==='geen'?`${esc(m.n)}: niet in voorraad${altHint(m.n)}`:`${esc(m.n)}: nog ${m.need.toFixed(1)} ml nodig${altHint(m.n)}`).join(' · ')}${x.mx>0?` · met je voorraad kun je ${x.mx} ml maken`:''}</div>${subHTML(x)}`}</div>`}).join('');
 el.innerHTML=`<div class="chips">${ch}</div>${list||'<p class="note">Geen recepten in deze categorie.</p>'}<div class="g2" style="margin-top:8px"><button class="b2" onclick="cookDice()">🎲 Verras me</button><button class="b2" onclick="cookCopy()">🛒 Kopieer ontbrekende</button></div>`}
function cookLoad(src,i){if(src==='rec')applyR(saved[i]);else loadPreset(i)}
function cookCopy(){const m=new Map();cookShown().rows.slice(0,10).forEach(x=>x.miss.forEach(a=>{const k=a.n.toLowerCase();if(!m.has(k)||m.get(k).need<a.need)m.set(k,a)}));
 if(!m.size)return toast('✅ Niets te kopen voor deze selectie');copy('🛒 Bijkopen:\n'+[...m.values()].map(a=>`• ${a.n}${a.t==='tekort'?` (nog ${a.need.toFixed(1)} ml)`:''}`).join('\n'),'🛒 Lijst gekopieerd')}

/* ===== Smaakprofiel-filter voor suggesties ===== */
const tasteSel=new Set(load('vape_taste',[]));
const recProf=fl=>catProfile((fl||[]).map(f=>({name:f.name,pct:f.pct}))),recTy=fl=>{const p=recProf(fl);return p?typer(p):''};
const tasteOk=fl=>{if(!tasteSel.size)return true;const p=recProf(fl);return !!p&&[...tasteSel].every(c=>p[c]>=.2)};
const tasteScore=fl=>{const p=recProf(fl);return p?[...tasteSel].reduce((a,c)=>a+p[c],0):0};
function tasteTog(k){k==='*'?(tasteSel.clear(),tagSel.clear(),store('vape_tagsel',[])):tasteSel.has(k)?tasteSel.delete(k):tasteSel.add(k);store('vape_taste',[...tasteSel]);renderTaste();renderSuggestions();renderMatcher();renderCook()}
function renderTaste(){const el=$('taste');if(!el)return;el.innerHTML=CATS.map(([k,n,e])=>`<span class="chip${tasteSel.has(k)?' on':''}" onclick="tasteTog('${k}')">${e} ${n}</span>`).join('')+'<div style="flex-basis:100%"></div>'+TAGS.map(([k,e,n])=>`<span class="chip${tagSel.has(k)?' on':''}" onclick="tagTog('${k}')">${e} ${n}</span>`).join('')+((tasteSel.size||tagSel.size)?`<span class="chip" onclick="tasteTog('*')">✕ Wis</span>`:'')}

/* ===== Smaakmix per aroma, tags, generator, smaakgeschiedenis, aankoopadvies ===== */
function invMixHTML(it,i){
 const cm=it.cmix||{};
 return`<div style="flex-basis:100%;margin-top:12px"><div class="sub" style="margin-bottom:6px"><b>🎨 Eigen smaakmix</b> (% per categorie, optioneel; vervangt de automatische herkenning)</div><div style="display:grid;grid-template-columns:repeat(4,1fr);gap:6px">${CATS.map(([k,n,e])=>`<div class="fg"><label>${e} ${n}</label><input type="number" min="0" max="100" step="5" value="${cm[k]||''}" onchange="setCmix(${i},'${k}',this.value)"></div>`).join('')}</div>
 <div class="fg" style="margin-top:8px"><label>Merk</label><input type="text" value="${esc(it.brand||'')}" placeholder="${esc(brandOf({name:it.name})||'bijv. Capella')}" onchange="setInvF(${i},'brand',this.value)"></div><div class="g2" style="margin-top:8px;align-items:end"><div class="fg"><label>Barcode</label><input type="text" value="${esc(it.barcode||'')}" onchange="setInvF(${i},'barcode',this.value)"></div><button class="b2" onclick="scanOpen('link',${i})">📷 Scan</button></div><div class="fg" style="margin-top:8px"><label>Ingrediënten of veiligheidsinfo (plak de lijst)</label><input type="text" value="${esc(it.ingr||'')}" placeholder="bijv. propylene glycol, ethyl maltol" onchange="setInvF(${i},'ingr',this.value)"></div><div class="g2" style="margin-top:8px"><div class="fg"><label>Smaaknotitie</label><input type="text" value="${esc(it.note||'')}" placeholder="bijv. droge room, ietwat chemisch" onchange="setInvF(${i},'note',this.value)"></div><div class="fg"><label>Sterkte</label><select onchange="setInvF(${i},'str',this.value)"><option value="">–</option>${['laag','middel','hoog'].map(v=>`<option value="${v}"${it.str===v?' selected':''}>${v}</option>`).join('')}</select></div></div></div>`}
function setCmix(i,k,v){const it=inventory[i];if(!it)return;it.cmix=it.cmix||{};const n=parseFloat(v)||0;if(n>0)it.cmix[k]=n;else delete it.cmix[k];if(!Object.keys(it.cmix).length)delete it.cmix;renderInventory();calculate()}
const TAGS=[['winter','❄️','Winter'],['zomer','☀️','Zomer'],['ontbijt','🥐','Ontbijt'],['dessert','🍰','Dessert'],['avond','🌙','Avond']];
const tagSel=new Set(load('vape_tagsel',[]));let tagEd=-1;
function autoTags(r){
 if(r.tags&&r.tags.length)return r.tags.filter(t=>t!=='_');const p=recProf(r.flavors);if(!p)return[];const t=[];
 if(p.fris>=.2||p.fruit>=.4)t.push('zomer');if(p.bakkerij>=.2||p.tabak>=.2||p.romig>=.3||p.drank>=.3)t.push('winter');
 if(p.bakkerij>=.2||p.drank>=.3)t.push('ontbijt');if(p.romig+Math.max(p.bakkerij,p.zoet)>=.5)t.push('dessert');if(p.tabak>=.2||p.romig>=.3)t.push('avond');return t}
const tagOk=r=>!tagSel.size||[...tagSel].some(t=>autoTags(r).includes(t));
const recOk=r=>tasteOk(r.flavors)&&tagOk(r);
function tagTog(k){tagSel.has(k)?tagSel.delete(k):tagSel.add(k);store('vape_tagsel',[...tagSel]);renderTaste();renderSuggestions();renderMatcher();renderCook()}
function recTagHTML(r,i){
 const cur=autoTags(r),auto=!(r.tags&&r.tags.length);
 return`<div class="sub" style="margin-top:2px">🏷️ ${cur.length?cur.map(t=>(TAGS.find(x=>x[0]===t)||[])[2]||t).join(' · ')+(auto?' (automatisch)':''):'geen tags'}</div>`+(tagEd===i?`<div class="chips" style="margin:6px 0 0">${TAGS.map(([k,e,n])=>`<span class="chip${cur.includes(k)?' on':''}" onclick="recTagTog(${i},'${k}')">${e} ${n}</span>`).join('')}</div>`:'')}
function recTagTog(i,k){const r=saved[i];if(!r)return;const t=new Set(autoTags(r));t.has(k)?t.delete(k):t.add(k);r.tags=[...t];if(!r.tags.length)r.tags=['_'];sv()}
let genN=0,genRes=null;
function genRecipe(){
 const cats=[...tasteSel];if(!cats.length)return{err:'Kies eerst een of meer smaakprofielen. Het eerste is je hoofdprofiel, de rest zijn accenten.'};
 const picks=[],used=new Set();
 cats.forEach((c,idx)=>{
  const cand=inventory.filter(i=>i.ml>0&&!used.has(i.name)).map(i=>({i,w:catOf(i.name)})).filter(x=>x.w&&(x.w[c]||0)>=.5).sort((a,b)=>((b.i.rec>0)-(a.i.rec>0))||b.i.ml-a.i.ml);
  if(!cand.length)return;const off=cand.length?genN%cand.length:0,rot=cand.slice(off).concat(cand.slice(0,off)),n=idx===0?2:1;
  rot.slice(0,n).forEach(x=>{used.add(x.i.name);picks.push({name:x.i.name,pct:(x.i.rec>0?x.i.rec:DEFP[c])*(idx===0?1:.6),it:x.i,cat:c})})});
 if(!picks.length)return{err:'Geen aroma\'s met voorraad in dit profiel. Voeg ze toe bij Voorraad of geef ze een categorie.'};
 const tot=picks.reduce((a,p)=>a+p.pct,0),sc=tot>12?12/tot:tot<7?Math.min(1.6,8/tot):1;
 picks.forEach(p=>{let v=p.pct*sc;if(p.it.max>0)v=Math.min(v,p.it.max);p.pct=Math.max(.5,Math.round(v*2)/2)});
 return{picks,cats,list:picks.map(p=>({name:p.name,pct:p.pct}))}}
function genGo(v){if(v)genN++;else genN=0;genRes=genRecipe();const el=$('gen');
 if(genRes.err){el.innerHTML=`<p class="note">${genRes.err}</p>`;return}
 const tot=genRes.list.reduce((a,f)=>a+f.pct,0),ty=recTy(genRes.list);
 el.innerHTML=`<div class="it" style="display:block;margin-top:10px"><b>Startrecept: ${ty?esc(ty):genRes.cats.map(c=>CN[c]).join(' + ')}</b><div class="sub" style="margin:4px 0 6px">Totaal ${tot.toFixed(1)}% aroma</div>${genRes.picks.map(p=>`<div class="sub" style="display:flex;justify-content:space-between;gap:8px"><span>${esc(p.name)}${aNote(p.it)}</span><b>${p.pct}%</b></div>`).join('')}<button class="b1" style="margin-top:10px;width:100%" onclick="genLoad()">Laad in calculator</button></div>`}
function genLoad(){if(!genRes||!genRes.list)return;const ty=recTy(genRes.list);applyR({name:'Startrecept '+(ty||genRes.cats.map(c=>CN[c]).join(' + ')),targetMl:num('targetMl',60),targetNic:num('targetNic',3),targetVg:num('targetVg',70),nicType,flavors:structuredClone(genRes.list),blend:[]})}
function myTasteData(){
 const sum={},wt={};let n=0;
 steep.filter(b=>b.rating>0).forEach(b=>{const l=log.find(x=>x.r&&x.r.name===b.name),r=l?l.r:saved.find(x=>x.name===b.name),p=r&&recProf(r.flavors);if(!p)return;n++;CATS.forEach(([k])=>{sum[k]=(sum[k]||0)+b.rating*p[k];wt[k]=(wt[k]||0)+p[k]})});
 return{n,wt,avg:Object.fromEntries(CATS.map(([k])=>[k,wt[k]>.05?sum[k]/wt[k]:0]))}}
function renderMyTaste(){
 const el=$('myTaste');if(!el)return;const d=myTasteData();
 if(d.n<2){el.innerHTML='<p class="note">Geef minstens twee batches sterren in de Steep-tab (en mix ze via de calculator). Daarna zie je hier welke smaken je het hoogst waardeert.</p>';return}
 const cs=CATS.filter(([k])=>d.wt[k]>=.3).sort((a,b)=>d.avg[b[0]]-d.avg[a[0]]);
 const rec=saved.map((r,i)=>({r,src:'rec',i})).concat(presets.map((r,i)=>({r,src:'pre',i}))).map(x=>{const p=recProf(x.r.flavors);if(!p)return null;let a=0,b=0;CATS.forEach(([k])=>{if(d.avg[k]>0){a+=p[k]*d.avg[k];b+=p[k]}});return b>.3?{...x,exp:a/b}:null}).filter(Boolean).sort((a,b)=>b.exp-a.exp).slice(0,3);
 el.innerHTML=`<div class="sub" style="margin-bottom:8px">Gebaseerd op ${d.n} beoordeelde batches</div>`+cs.map(([k,n,e])=>`<div class="rr"><span>${e} ${n}</span><span class="rv">${'★'.repeat(Math.round(d.avg[k]))}${'☆'.repeat(5-Math.round(d.avg[k]))} ${d.avg[k].toFixed(1)}</span></div>`).join('')+(rec.length?`<div class="sub" style="margin:10px 0 6px">Recepten die waarschijnlijk bij je passen:</div>`+rec.map(x=>`<div class="it"><div style="min-width:0"><b style="font-size:.86rem">${esc(x.r.name)}</b><div class="sub">${recTy(x.r.flavors)||''} · verwacht ± ${x.exp.toFixed(1)} ★</div></div><button class="b2 sm" onclick="cookLoad('${x.src}',${x.i})">Laden</button></div>`).join(''):'')}
function buyData(){
 if(!log.length)return null;const first=Math.min(...log.map(l=>l.t)),days=Math.max(30,(Date.now()-first)/864e5),use={},cu={},cs={};let tot=0;
 log.forEach(l=>(l.r.flavors||[]).forEach(f=>{const m=l.ml*(+f.pct||0)/100;if(m>0&&f.name)use[f.name]=(use[f.name]||0)+m}));
 Object.entries(use).forEach(([n,m])=>{const w=catOf(n);if(!w)return;for(const c in w){cu[c]=(cu[c]||0)+m*w[c];tot+=m*w[c]}});
 inventory.forEach(i=>{const w=catOf(i.name);if(!w)return;for(const c in w)cs[c]=(cs[c]||0)+i.ml*w[c]});
 const rows=Object.entries(use).map(([n,m])=>{const it=findInv(n),rate=m/days,stock=it?it.ml:0;return{n,m,rate,stock,left:rate>0?stock/rate:Infinity,have:!!it}}).sort((a,b)=>a.left-b.left);
 return{days,tot,cu,cs,rows}}
function renderBuy(){
 const el=$('buyAdv');if(!el)return;const d=buyData();
 if(!d||d.tot<=0){el.innerHTML='<p class="note">Zodra je batches hebt gemixt, zie je hier welke smaken je vaak gebruikt en waarvoor je voorraad opraakt.</p>';return}
 const top=CATS.filter(([k])=>d.cu[k]>0).sort((a,b)=>d.cu[b[0]]-d.cu[a[0]]).slice(0,3),low=d.rows.filter(r=>r.left<30&&r.m>=2).slice(0,6);
 el.innerHTML=`<div class="sub" style="margin-bottom:6px">Je mixt vooral:</div>`+top.map(([k,n,e])=>{const rate=d.cu[k]/d.days,left=rate>0?(d.cs[k]||0)/rate:Infinity;return`<div class="rr"><span>${e} ${n} (${Math.round(d.cu[k]/d.tot*100)}%)</span><span class="rv" style="color:${left<30?'#fb7185':'var(--ok)'}">${isFinite(left)?'voorraad ± '+Math.round(left)+' dagen':'–'}</span></div>`}).join('')+(low.length?`<div class="sub" style="margin:10px 0 6px">Bijkopen, op volgorde van urgentie:</div>`+low.map(r=>`<div class="rr"><span>${esc(r.n)}${r.have?'':' <span class="sub">(niet in voorraad)</span>'}</span><span class="rv">${r.stock<=0?'op':'± '+Math.round(r.left)+' d'} · ${(r.rate*30).toFixed(1)} ml/maand</span></div>`).join('')+`<button class="b2" style="margin-top:8px" onclick="buyCopy()">🛒 Kopieer lijst</button>`:'<p class="note">✅ Je favoriete aroma\'s zijn voorlopig ruim op voorraad.</p>')}
function buyCopy(){const d=buyData();if(!d)return;const l=d.rows.filter(r=>r.left<30&&r.m>=2).slice(0,6);if(!l.length)return toast('✅ Niets te kopen');copy('🛒 Bijkopen:\n'+l.map(r=>`• ${r.n} (${(r.rate*30).toFixed(1)} ml/maand)`).join('\n'),'🛒 Lijst gekopieerd')}
function cookDice(){const r=cookRows().filter(x=>!x.miss.length);if(!r.length)return toast('Geen recept binnen je filters dat je nu kunt mixen');const x=r[Math.floor(Math.random()*r.length)];bump('dice');cookLoad(x.src,x.i);toast('🎲 '+x.r.name)}

/* ===== v4.8: steep-herinneringen, recept schalen, aroma-vervanger ===== */
const steepEnd=b=>(b.start||b.id)+b.days*864e5;
(function(){if(!load('vape_ntfinit',0)){steep.forEach(b=>{if(steepEnd(b)<=Date.now())b.notified=true});store('vape_ntfinit',1);store('vape_steep_master',steep)}})();
function steepCheck(){
 const due=steep.filter(b=>!b.notified&&steepEnd(b)<=Date.now());if(!due.length)return;
 due.forEach(b=>b.notified=true);store('vape_steep_master',steep);
 const nm=due.map(b=>b.name).join(', ');toast('⏳ Klaar om te proeven: '+nm);try{navigator.vibrate?.([120,60,120])}catch{}
 try{if('Notification' in window&&Notification.permission==='granted'){const t='⏳ Steep klaar',o={body:nm,tag:'steep'},p=navigator.serviceWorker&&navigator.serviceWorker.getRegistration?navigator.serviceWorker.getRegistration():null;(p?p.then(r=>r?r.showNotification(t,o):new Notification(t,o)):Promise.resolve(new Notification(t,o))).catch(()=>{})}}catch{}
 if($('tab-liq')&&$('tab-liq').classList.contains('on')&&liqSecCur==='steep')renderSteep()}
setTimeout(steepCheck,1500);setInterval(steepCheck,60000);document.addEventListener('visibilitychange',()=>{if(!document.hidden)steepCheck()});
function ntfRender(){const el=$('steepNtf'),bt=$('ntfBtn');if(!el)return;const ok='Notification' in window,pm=ok?Notification.permission:'';
 el.textContent=!ok?'Meldingen worden hier niet ondersteund. De agenda-knop werkt wel.':pm==='granted'?'🔔 Meldingen staan aan. Je krijgt een melding zodra een batch klaar is, zolang de app open staat of op de achtergrond actief is.':pm==='denied'?'🔕 Meldingen zijn geblokkeerd in je browser. Zet ze aan in de site-instellingen, of gebruik de agenda-knop.':'Krijg een melding zodra een batch klaar is. Een gesloten webapp kan geen echte pushmelding sturen; voor dat geval kun je de batches in je agenda zetten.';
 if(bt)bt.style.display=ok&&pm==='default'?'':'none'}
function ntfAsk(){if(!('Notification' in window))return toast('Niet ondersteund');try{Promise.resolve(Notification.requestPermission()).then(()=>{ntfRender();if(Notification.permission==='granted')toast('🔔 Meldingen aan')})}catch{}}
const icsEsc=t=>String(t).replace(/[\;,]/g,m=>'\\'+m).replace(/\n/g,' ');
const icsD=d=>d.getFullYear()+String(d.getMonth()+1).padStart(2,'0')+String(d.getDate()).padStart(2,'0');
function icsEv(b){const e=new Date(steepEnd(b));return['BEGIN:VEVENT','UID:steep-'+b.id+'@eliquid-lab','DTSTAMP:'+new Date().toISOString().replace(/[-:]/g,'').replace(/\.\d+/,''),'DTSTART:'+icsD(e)+'T090000','DTEND:'+icsD(e)+'T091500','SUMMARY:'+icsEsc('⏳ Steep klaar: '+b.name),'DESCRIPTION:'+icsEsc('Batch gestart op '+b.date+', '+b.days+' dagen steep. Tijd om te proeven!'),'BEGIN:VALARM','ACTION:DISPLAY','DESCRIPTION:Steep klaar','TRIGGER:PT0S','END:VALARM','END:VEVENT']}
function icsOut(list,name){const L=['BEGIN:VCALENDAR','VERSION:2.0','PRODID:-//E-Liquid Lab//NL','CALSCALE:GREGORIAN'];list.forEach(b=>L.push(...icsEv(b)));L.push('END:VCALENDAR');outFile(name,new Blob([L.join('\r\n')],{type:'text/calendar'}))}
const icsOne=i=>{if(steep[i])icsOut([steep[i]],'steep_'+String(steep[i].name).replace(/\W+/g,'_')+'.ics')};
function icsAll(){const l=steep.filter(b=>steepEnd(b)>Date.now());if(!l.length)return toast('Geen lopende batches');icsOut(l,'steep_batches.ics')}

let scEd=-1,scMl=60;
function scaleBody(r){
 const ml=scMl||0;if(ml<=0)return'<p class="note">Vul een hoeveelheid in.</p>';
 const rows=(r.flavors||[]).filter(f=>f.name&&+f.pct>0).map(f=>{const need=ml*f.pct/100,L=findInv(f.name),st=!L?'<span class="bg bw">niet in voorraad</span>':L.ml<need-.004?`<span class="bg bw">tekort ${(need-L.ml).toFixed(1)} ml</span>`:'<span class="bg bk">✓</span>';
  return`<div class="rr"><span>${esc(f.name)} <span class="sub">${f.pct}%</span></span><span class="rv">${need.toFixed(2)} ml ${st}</span></div>`}).join('');
 const bm=num('nicBaseMg',20)||20,nic=ml*(r.targetNic||0)/bm,mx=maxBatch(r.flavors||[]);
 return rows+`<div class="rr"><span>Nicotinebasis (${bm} mg)</span><span class="rv">${nic.toFixed(2)} ml</span></div>`+(mx!=null?`<div class="sub" style="margin-top:6px">📦 Max met je voorraad: ${mx} ml</div>`:'')}
const scalePanel=(r,i)=>`<div class="it" style="display:block"><div class="sub" style="margin-bottom:6px">⚖️ Schalen: <b>${esc(r.name)}</b> (nu ${r.targetMl||60} ml)</div><div class="chips" style="margin-bottom:8px">${[10,30,50,60,100,120,250].map(v=>`<span class="chip${scMl===v?' on':''}" onclick="scSet(${v},${i},1)">${v} ml</span>`).join('')}</div><div class="fg"><label>Eigen hoeveelheid (ml)</label><input type="number" id="scIn" value="${scMl}" min="1" step="1" oninput="scSet(this.value,${i})"></div><div id="scBody" style="margin-top:8px">${scaleBody(r)}</div><div class="g2" style="margin-top:10px"><button class="b1" onclick="scLoad(${i})">Laden</button><button class="b2" onclick="scSave(${i})">💾 Opslaan als kopie</button></div></div>`;
function scaleTog(i){scEd=scEd===i?-1:i;if(scEd===i)scMl=saved[i].targetMl||60;renderSaved()}
function scSet(v,i,full){scMl=Math.max(0,parseFloat(v)||0);if(full){renderSaved();return}const b=$('scBody');if(b&&saved[i])b.innerHTML=scaleBody(saved[i])}
function scaled(i){const r=structuredClone(saved[i]),f=scMl/(r.targetMl||60);r.targetMl=scMl;r.blend=(r.blend||[]).map(b=>({...b,ml:+(b.ml*f).toFixed(2)}));return r}
function scLoad(i){if(!saved[i]||scMl<=0)return;applyR(scaled(i))}
function scSave(i){if(!saved[i]||scMl<=0)return;const r=scaled(i);r.id=Date.now();r.name=saved[i].name+' ('+scMl+' ml)';r.fav=false;saved.push(r);sv();toast('💾 Opgeslagen als '+r.name)}

const cosW=(a,b)=>{let d=0,x=0,y=0;CATS.forEach(([k])=>{const p=a[k]||0,q=b[k]||0;d+=p*q;x+=p*p;y+=q*q});return x&&y?d/Math.sqrt(x*y):0};
function subPct(f,it){const src=findInv(f.name);let p=+f.pct||0;if(src&&src.rec>0&&it.rec>0)p=p*it.rec/src.rec;if(it.max>0)p=Math.min(p,it.max);return Math.round(p*10)/10}
function subsFor(f,ml,excl,lim){
 const w=catOf(f.name);if(!w)return[];
 return inventory.map((it,ix)=>({it,ix})).filter(({it})=>it.ml>0&&it.name.toLowerCase()!==f.name.toLowerCase()&&!excl.has(it.name.toLowerCase())).map(({it,ix})=>{const w2=catOf(it.name);if(!w2)return null;const sim=cosW(w,w2),pct=subPct(f,it);return{it,ix,sim,pct,ok:it.ml>=ml*pct/100-.004}}).filter(x=>x&&x.sim>=.6).sort((a,b)=>(b.ok-a.ok)||b.sim-a.sim).slice(0,lim||2)}
const subLinks=(s,fn)=>s.map(v=>`<a href="#" style="color:var(--ac)" onclick="${fn(v)};return false">${esc(v.it.name)}</a> (${Math.round(v.sim*100)}% match, ${v.pct}%${v.ok?'':', te weinig'})`).join(' of ');
function subHTML(x){const ex=new Set((x.r.flavors||[]).map(f=>String(f.name).toLowerCase())),out=[];
 x.miss.forEach(m=>{if(m.fi==null)return;const f=x.r.flavors[m.fi];if(!f)return;const s=subsFor(f,x.ml*f.pct/100,ex);if(s.length)out.push(`<div class="sub" style="margin-top:4px">🔁 Vervang <b>${esc(f.name)}</b>: ${subLinks(s,v=>`cookSub('${x.src}',${x.i},${m.fi},${v.ix})`)}</div>`)});return out.join('')}
function cookSub(src,i,fi,ix){const r=structuredClone(src==='rec'?saved[i]:presets[i]);if(!r)return;const f=r.flavors[fi],it=inventory[ix];if(!f||!it)return;const p=subPct(f,it);r.flavors[fi]={name:it.name,pct:p};r.name=r.name+' (met '+it.name.split(' - ').pop()+')';applyR(r);toast('🔁 '+f.name+' → '+it.name+' ('+p+'%)')}
function subHint(){const ml=num('targetMl'),ex=new Set(flavors.map(f=>String(f.name).toLowerCase())),out=[];
 flavors.forEach((f,fi)=>{if(!f.name||!(+f.pct>0))return;const L=findInv(f.name),need=ml*f.pct/100;if(L&&L.ml>=need-.004)return;const s=subsFor(f,need,ex);if(s.length)out.push(`<div style="margin-top:6px">🔁 <b>${esc(f.name)}</b> ${L?'is te weinig':'niet in voorraad'}: ${subLinks(s,v=>`calcSub(${fi},${v.ix})`)}</div>`)});return out.join('')}
function calcSub(fi,ix){const f=flavors[fi],it=inventory[ix];if(!f||!it)return;flavors[fi]={name:it.name,pct:subPct(f,it)};renderFlavors();calculate();toast('🔁 '+it.name)}

/* ===== v4.9: merk, naslag, werkelijke dosering, reverse engineering ===== */
const brandOf=it=>(it.brand||'').trim()||(/ - /.test(it.name)?it.name.split(' - ')[0].trim():'');
function brandSel(){const b=[...new Set(inventory.map(brandOf).filter(Boolean))].sort();if(b.length<2)return'';return`<select style="width:auto;margin-left:6px" onchange="setBrandF(this.value)"><option value="">Alle merken</option>${b.map(x=>`<option value="${esc(x)}"${brandF===x?' selected':''}>${esc(x)}</option>`).join('')}</select>`}
function setBrandF(v){brandF=v;renderInventory()}
function aromaUse(name){const n=String(name).toLowerCase(),u=[];
 log.forEach(l=>{const f=((l.r&&l.r.flavors)||[]).find(x=>String(x.name).toLowerCase()===n&&+x.pct>0);if(f){const b=steep.find(s=>s.name===l.r.name&&s.rating>0);u.push({pct:+f.pct,ml:l.ml*f.pct/100,rating:b?b.rating:0})}});return u}
function refPanel(it,i){
 const u=aromaUse(it.name),n=u.length,w=catOf(it.name),prof=w?Object.entries(w).sort((a,b)=>b[1]-a[1]).slice(0,3).map(([k,v])=>`${CN[k]||k} ${Math.round(v*100)}%`).join(' · '):'onbekend',
  avg=n?u.reduce((a,x)=>a+x.pct,0)/n:0,tot=u.reduce((a,x)=>a+x.ml,0),rated=u.filter(x=>x.rating>0),best=rated.length?Math.max(...rated.map(x=>x.rating)):0,top=rated.filter(x=>x.rating===best),sweet=top.length&&rated.length>=2?top.reduce((a,x)=>a+x.pct,0)/top.length:0,
  recs=saved.map(r=>({r,f:(r.flavors||[]).find(f=>String(f.name).toLowerCase()===it.name.toLowerCase())})).filter(x=>x.f).map(x=>{const b=steep.filter(s=>s.name===x.r.name&&s.rating>0).sort((a,c)=>c.rating-a.rating)[0];return esc(x.r.name)+' ('+x.f.pct+'%'+(b?' · '+'★'.repeat(b.rating):'')+')'}),
  pm=it.fl&&it.fl.length?null:(it.price&&it.size?it.price/it.size:null),row=(a,b)=>`<div class="rr"><span>${a}</span><span class="rv" style="text-align:right">${b}</span></div>`;
 return`<div style="flex-basis:100%;margin-top:8px;padding-top:6px;border-top:1px solid var(--bd)"><div class="sub" style="margin-bottom:4px"><b>📖 Naslag</b></div>`+
  row('Merk',esc(brandOf(it)||'–'))+row('Smaakprofiel',prof)+row('Richtlijn',[it.rec&&'aanb. '+it.rec+'%',it.max&&'max '+it.max+'%',it.steep&&'steep '+it.steep+' d'].filter(Boolean).join(' · ')||'–')+
  row('Voorraad',it.ml+' ml'+(pm?` · €${pm.toFixed(2)}/ml`:''))+row('Gemixt',n?`${n}× · ${tot.toFixed(1)} ml · gem. ${avg.toFixed(1)}%`:'nog niet')+
  (sweet?row('Hoogst beoordeeld',`★${best} bij ± ${sweet.toFixed(1)}%`+(Math.abs(sweet-(it.rec||0))>=.3?` <button class="b2 sm" onclick="refUse(${i},${+sweet.toFixed(1)})">Als aanbeveling</button>`:'')):'')+
  (it.str||it.note?row('Notitie',[it.str&&'sterkte '+it.str,it.note&&esc(it.note)].filter(Boolean).join(' · ')):'')+
  row('Ingrediënten',it.ingr?ingrHTML(it.ingr):'niet ingevuld')+row('In recepten',recs.length?recs.join('<br>'):'geen opgeslagen recepten')+'</div>'}
function refUse(i,v){if(!inventory[i])return;inventory[i].rec=v;renderInventory();toast('✅ Aanbevolen dosering: '+v+'%')}

const SYN=[
['aardbei|strawberr|fraise',['strawberr'],'fruit'],['framboos|raspberr',['raspberr'],'fruit'],['bosbes|blauwe bes|blueberr',['blueberr'],'fruit'],['braam|blackberr',['blackberr'],'fruit'],
['kers|cherr',['cherr'],'fruit'],['appel|apple',['apple'],'fruit'],['peer\\b|pear',['pear'],'fruit'],['perzik|peach|nectarine',['peach','nectarine'],'fruit'],['banaan|banana',['banana'],'fruit'],
['mango',['mango'],'fruit'],['ananas|pineapple',['pineapple'],'fruit'],['kokos|coconut',['coconut'],'fruit'],['citroen|lemon',['lemon'],'fruit'],['limoen|\\blime',['lime'],'fruit'],
['sinaasappel|orange|mandarijn|tangerine',['orange','tangerine','mandarin'],'fruit'],['pompelmoes|grapefruit',['grapefruit'],'fruit'],['druif|grape',['grape'],'fruit'],
['watermeloen|meloen|melon',['watermelon','melon','cantaloupe','honeydew'],'fruit'],['kiwi',['kiwi'],'fruit'],['passie|passion',['passion'],'fruit'],
['vanille|vanilla',['vanilla'],'romig'],['room|cream|custard|\\bvla\\b',['cream','custard'],'romig'],['\\bijs\\b|ice cream|roomijs',['ice cream','vanilla','cream'],'romig'],['yoghurt|yogurt',['yogurt','yoghurt'],'romig'],
['koekje|cookie|biscuit|speculoos|graham',['cookie','biscuit','graham','speculoos'],'bakkerij'],['taart|cake|cheesecake',['cheesecake','cake'],'bakkerij'],['donut|doughnut',['donut','doughnut'],'bakkerij'],
['brood|croissant|gebak|pastry|bread',['bread','croissant','pastry','danish'],'bakkerij'],['chocolade|chocolate|cacao|cocoa',['chocolate','cocoa','cacao'],'zoet'],['karamel|caramel',['caramel'],'zoet'],
['boter|butter',['butter'],'romig'],['hazelnoot|hazelnut',['hazelnut'],'zoet'],['amandel|almond',['almond','marzipan'],'zoet'],['honing|honey',['honey'],'zoet'],['snoep|candy|gummy',['candy','gummy','cotton'],'zoet'],
['koffie|coffee|espresso|cappuccino',['coffee','espresso','cappuccino','mocha'],'drank'],['thee|\\btea\\b',['tea'],'drank'],['cola',['cola'],'drank'],['whisky|whiskey|bourbon|\\brum\\b|cognac',['whisk','bourbon','rum','cognac'],'drank'],
['tabak|tobacco',['tobacco','ry4','cigar','virginia','burley'],'tabak'],['munt|mint|menthol',['mint','menthol'],'fris'],['koel|koud|\\bcool\\b|frisheid',['cool','koolada','menthol'],'fris'],
['fruitig|fruity|\\bfruit\\b',[],'fruit'],['romig|creamy',[],'romig'],['bakkerij|bakery',[],'bakkerij'],['zoet|\\bsweet\\b',[],'zoet'],['\\bfris|fresh',[],'fris'],['drankje|beverage',[],'drank']];
const revLow=it=>(it.name+' '+(it.note||'')).toLowerCase(),revSort=(a,b)=>((b.rec>0)-(a.rec>0))||b.ml-a.ml;
function revPick(w,used){
 const stems=w[1],cat=w[2];let c=[];
 if(stems.length)c=inventory.filter(it=>!used.has(it.name)).map(it=>({it,h:stems.reduce((a,st)=>a+(revLow(it).includes(st)?1:0),0)})).filter(x=>x.h>0);
 const st=c.filter(x=>x.it.ml>0).sort((a,b)=>b.h-a.h||revSort(a.it,b.it));
 if(st.length)return{it:st[0].it,t:'exact'};
 const alt=inventory.filter(it=>it.ml>0&&!used.has(it.name)).filter(it=>{const x=catOf(it.name);return x&&(x[cat]||0)>=.5}).sort(revSort);
 if(alt.length)return{it:alt[0],t:stems.length?'alt':'exact',op:c.length>0};
 return{t:'none',op:c.length>0}}
let revRes=null;
function revGo(){
 const txt=($('revIn').value||'').trim().toLowerCase(),el=$('rev');revRes=null;
 if(!txt){el.innerHTML='<p class="note">Typ een smaak, bijvoorbeeld "aardbei banaan ijs".</p>';return}
 const ws=[];SYN.forEach(w=>{const m=new RegExp(w[0]).exec(txt);if(m)ws.push({w,at:m.index,lbl:m[0]})});ws.sort((a,b)=>a.at-b.at);
 if(!ws.length){el.innerHTML='<p class="note">Ik herken hier geen smaken in. Probeer woorden als aardbei, vanille, ijs, koekje, karamel, tabak, koffie of munt.</p>';return}
 const used=new Set(),picks=[],lines=[];
 ws.forEach(x=>{const r=revPick(x.w,used);
  if(r.t==='none')lines.push(`<div class="sub">❌ <b>${esc(x.lbl)}</b>: ${r.op?'dat aroma is op en er is geen alternatief':'niets passends in je voorraad'}</div>`);
  else{used.add(r.it.name);picks.push({it:r.it,cat:x.w[2]});lines.push(r.t==='exact'?`<div class="sub">✅ <b>${esc(x.lbl)}</b> → ${esc(r.it.name)}</div>`:`<div class="sub">🔁 <b>${esc(x.lbl)}</b>: ${r.op?'dat aroma is op':'geen aroma met die naam'}, alternatief uit ${CN[x.w[2]]||x.w[2]} → ${esc(r.it.name)}</div>`)}});
 const ex=ws.filter(x=>x.w[1].length),sim=saved.map((r,i)=>({r,src:'rec',i})).concat(presets.map((r,i)=>({r,src:'pre',i}))).map(o=>{const h=(o.r.name+' '+(o.r.flavors||[]).map(f=>f.name).join(' ')).toLowerCase();return{...o,sc:ex.filter(x=>x.w[1].some(s=>h.includes(s))).length}}).filter(o=>o.sc>0).sort((a,b)=>b.sc-a.sc).slice(0,2),
  simH=sim.length?`<div class="sub" style="margin:10px 0 4px">Bestaande recepten die hierop lijken:</div>`+sim.map(o=>`<div class="it"><div style="min-width:0"><b style="font-size:.86rem">${esc(o.r.name)}</b><div class="sub">${o.sc} van ${ex.length} smaken herkend</div></div><button class="b2 sm" onclick="cookLoad('${o.src}',${o.i})">Laden</button></div>`).join(''):'';
 if(!picks.length){el.innerHTML=lines.join('')+simH;return}
 picks.forEach((p,idx)=>{const w=catOf(p.it.name),dom=w?Object.keys(w).sort((a,b)=>w[b]-w[a])[0]:p.cat;p.pct=(p.it.rec>0?p.it.rec:DEFP[dom]||3)*(idx===0?1:.6)});
 const tot=picks.reduce((a,p)=>a+p.pct,0),sc=tot>12?12/tot:tot<7?Math.min(1.6,8/tot):1;
 picks.forEach(p=>{let v=p.pct*sc;if(p.it.max>0)v=Math.min(v,p.it.max);p.pct=Math.max(.5,Math.round(v*2)/2)});
 revRes={name:'Startrecept '+txt.slice(0,30),list:picks.map(p=>({name:p.it.name,pct:p.pct}))};
 const t2=revRes.list.reduce((a,f)=>a+f.pct,0);
 el.innerHTML=`<div class="it" style="display:block;margin-top:10px"><b>Startrecept</b><div class="sub" style="margin:4px 0 6px">Totaal ${t2.toFixed(1)}% aroma</div>${picks.map(p=>`<div class="sub" style="display:flex;justify-content:space-between;gap:8px"><span>${esc(p.it.name)}</span><b>${p.pct}%</b></div>`).join('')}<div style="margin-top:8px">${lines.join('')}</div><button class="b1" style="margin-top:10px;width:100%" onclick="revLoad()">Laad in calculator</button></div>`+simH}
function revLoad(){if(!revRes)return;applyR({name:revRes.name,targetMl:num('targetMl',60),targetNic:num('targetNic',3),targetVg:num('targetVg',70),nicType,flavors:structuredClone(revRes.list),blend:[]})}

/* ===== v5.0: ingredienten-check en doel-kostprijs ===== */
const ING=[
['diacetyl|butanedione|butaandion','hoog','diacetyl','Diacetyl (2,3-butaandion) wordt bij inademing in verband gebracht met ernstige longziekte bij werknemers in de voedingsindustrie.'],
['pentanedione|pentaandion|acetyl propionyl|hexanedione|heptanedione','hoog','2,3-pentaandion e.d.','2,3-pentaandion en verwante diketonen zijn chemisch verwant aan diacetyl, met vergelijkbare zorgen.'],
['acetoin|acetoine|acetoïne','middel','acetoïne','Acetoïne is minder giftig, maar kan in e-liquid diacetyl vormen.'],
['cinnamaldehyde|kaneelaldehyde|cinnamic aldehyde','middel','cinnamaldehyde','Cinnamaldehyde (kaneel) wordt in studies in verband gebracht met irritatie van de luchtwegen.'],
['benzaldehyde','laag','benzaldehyde','Benzaldehyde (kers of amandel) komt vaak voor en kan bij hoge concentraties irriterend zijn.']];
function ingrCheck(t){
 const x=String(t||'').toLowerCase(),out=[];
 ING.forEach(([re,lvl,name,msg])=>{const m=new RegExp(re).exec(x);if(!m)return;
  const pre=x.slice(Math.max(0,m.index-22),m.index),post=x.slice(m.index+m[0].length,m.index+m[0].length+10);
  const neg=/(vrij|free|zonder|geen|\bno\b|without|niet)\s*(van\s|of\s)?$/.test(pre)||/^\s*[-\s]?(vrij|free|negatief)/.test(post);
  if(!neg)out.push({lvl,name,msg})});return out}
const ingCls=l=>l==='hoog'?'bw':'ba';
const ingrHTML=t=>{const g=ingrCheck(t);return g.length?g.map(f=>`<span class="bg ${ingCls(f.lvl)}">${esc(f.name)}</span>`).join(' '):'<span class="bg bk">geen aandachtsstoffen genoemd</span>'};
const ingrTag=it=>{if(!it.ingr)return'';const g=ingrCheck(it.ingr);return g.length?'⚠️ '+g.map(f=>f.name).join(', '):'🧪 ingrediënten genoteerd'};
function ingGo(){const t=$('ingIn').value,el=$('ingOut');if(!t.trim()){el.innerHTML='';return}
 const g=ingrCheck(t);
 el.innerHTML=g.length?g.map(f=>`<div class="it" style="display:block;margin-top:8px"><span class="bg ${ingCls(f.lvl)}">${f.lvl==='hoog'?'⚠️ aandachtspunt':'ℹ️ let op'}</span> <b style="font-size:.86rem">${esc(f.name)}</b><div class="sub" style="margin-top:4px">${f.msg}</div></div>`).join(''):'<p class="note">Geen van de bekende aandachtsstoffen wordt in deze tekst genoemd. Dat betekent niet dat het aroma veilig is: alleen dat deze stoffen er niet in staan.</p>'}
function ingFill(){const s=$('ingSel');if(!s)return;const v=s.value;s.innerHTML='<option value="">Kies aroma om op te slaan</option>'+inventory.map((it,i)=>`<option value="${i}">${esc(it.name)}</option>`).join('');s.value=v}
function ingSave(){const i=parseInt($('ingSel').value);if(isNaN(i)||!inventory[i])return toast('Kies eerst een aroma');if(!$('ingIn').value.trim())return toast('Plak eerst een tekst');inventory[i].ingr=$('ingIn').value.trim();renderInventory();toast('🧪 Bewaard bij '+inventory[i].name)}

let cg=parseFloat(load('vape_cgoal',0))||0;
if($('cgIn'))$('cgIn').value=cg||'';
function cgSet(v){cg=Math.max(0,parseFloat(v)||0);store('vape_cgoal',cg);calculate()}
const ppmOf=L=>L&&L.price&&L.size?L.price/L.size:P.fl;
function costGoalRender(c,cost){
 const el=$('costGoal');if(!el)return;if(!(cg>0)||!(c.ml>0)){el.innerHTML='';return}
 const cur=cost/c.ml,diff=(cur/cg-1)*100;
 if(cur<=cg){el.innerHTML=`<div class="note" style="color:var(--ok)">✅ €${cur.toFixed(3)}/ml: ${Math.abs(diff).toFixed(0)}% onder je doel van €${cg.toFixed(2)}/ml.</div>`;return}
 const fl=flavors.filter(f=>f.name&&+f.pct>0).map((f,k)=>{const L=findInv(f.name);return{f,L,fi:flavors.indexOf(f),cost:c.ml*f.pct/100*ppmOf(L),est:!(L&&L.price&&L.size)}}).sort((a,b)=>b.cost-a.cost);
 const ex=new Set(flavors.map(f=>String(f.name).toLowerCase())),sw=[];
 fl.forEach(x=>{const need=c.ml*x.f.pct/100;subsFor(x.f,need,ex,6).forEach(s=>{const nc=c.ml*s.pct/100*ppmOf(s.it),sv=x.cost-nc;if(sv>.005)sw.push({x,s,sv})})});
 sw.sort((a,b)=>b.sv-a.sv);const seen=new Set(),best=sw.filter(w=>{if(seen.has(w.x.fi))return false;seen.add(w.x.fi);return true}).slice(0,3);
 const top=fl.slice(0,3).map(x=>`${esc(x.f.name)}: €${x.cost.toFixed(2)}${x.est?' (geschat, geen prijs)':''}`).join(' · ');
 el.innerHTML=`<div class="note" style="color:#fbbf24">⚠️ €${cur.toFixed(3)}/ml is ${diff.toFixed(0)}% boven je doel van €${cg.toFixed(2)}/ml (€${(cur*c.ml-cg*c.ml).toFixed(2)} te veel voor ${c.ml} ml).</div>`+
  (top?`<div class="sub" style="margin-top:4px">Duurste aroma's in dit recept: ${top}</div>`:'')+
  (best.length?best.map(w=>`<div class="sub" style="margin-top:6px">🔁 Vervang <b>${esc(w.x.f.name)}</b> door <a href="#" style="color:var(--ac)" onclick="calcSub(${w.x.fi},${w.s.ix});return false">${esc(w.s.it.name)}</a> (${Math.round(w.s.sim*100)}% match, ${w.s.pct}%): bespaart ± €${w.sv.toFixed(2)} per batch</div>`).join(''):'<div class="sub" style="margin-top:6px">Geen goedkopere aroma\'s uit je voorraad die goed genoeg passen. Kijk naar een kleinere batch, minder aroma of een goedkopere nicotinebasis.</div>')}

/* ===== v5.1 ===== */
const thr=it=>it.min>0?it.min:5;
/* 2. weegschaal-nauwkeurigheid */
let scRes=parseFloat(load('vape_res',0.01))||0.01;
const scDec=()=>scRes>=1?0:scRes>=.1?1:2,gf=x=>(+x).toFixed(scDec());
if($('resSel'))$('resSel').value=String(scRes);
function resSet(v){scRes=parseFloat(v)||0.01;store('vape_res',scRes);calculate()}
function resRender(c){
 const el=$('resNote');if(!el)return;if(mode!=='g'||!(c.ml>0)){el.innerHTML='';return}
 const st=[];if(c.nicMl>0)st.push({n:'Nicotine',g:c.nicMl*D.NIC,pct:0});
 flavors.forEach(f=>{if(f.name&&+f.pct>0)st.push({n:f.name,g:c.ml*f.pct/100*D.FL,pct:+f.pct})});
 const bad=st.filter(x=>x.g>0&&scRes/x.g>.08).sort((a,b)=>a.g-b.g),lbl=String(scRes).replace('.',',');
 if(!bad.length){el.innerHTML=`<div class="note" style="color:var(--ok)">⚖️ Alle stappen zijn goed te wegen op ${lbl} g.</div>`;return}
 const sm=bad.filter(x=>x.pct),mn=sm.length?Math.min(...sm.map(x=>x.pct)):0,sugg=mn?Math.ceil(scRes*12.5/(mn/100*D.FL)):0;
 el.innerHTML=`<div class="note" style="color:#fbbf24">⚖️ Op ${lbl} g nauwkeurig zijn deze stappen lastig te wegen:</div>`+bad.slice(0,4).map(x=>`<div class="sub">• ${esc(x.n)}: ${x.g.toFixed(2)} g, tot ±${Math.round(scRes/x.g*100)}% afwijking</div>`).join('')+(sugg>c.ml&&sugg<=1000?`<button class="b2 sm" style="margin-top:6px" onclick="$('targetMl').value=${sugg};calculate()">Batch vergroten naar ${sugg} ml</button>`:'')}

/* 15, 9, 13. smaakopbouw, wat ontbreekt, steep-verloop */
const NOTE={fruit:0,fris:0,zoet:1,bakkerij:1,drank:1,romig:2,tabak:2},NOTEN=[['🍓','Topnoot','eerste indruk'],['🎼','Hartnoot','karakter'],['🍂','Basisnoot','nasmaak']];
function noteData(list){const sh=[0,0,0],names=[[],[],[]];let tot=0;
 list.forEach(f=>{const w=catOf(f.name),p=+f.pct||0;if(!w)return;const part=[0,0,0];for(const k in w){const n=NOTE[k];if(n!=null)part[n]+=w[k]}
  let best=-1,bv=0;part.forEach((v,n)=>{sh[n]+=v*p;if(v>bv){bv=v;best=n}});tot+=p;if(best>=0)names[best].push(esc(f.name)+' '+p+'%')});
 return{sh,names,tot}}
function missingFor(p,n){
 const o=[],a=(c,why)=>o.push({c,why});const d=Object.keys(p).sort((x,y)=>p[y]-p[x])[0],sh=p[d]||0;
 if(n<2)a(null,'Slechts één aroma: een tweede aroma maakt de smaak complexer.');
 if(sh>=.4){
  if(d==='fruit'){if(p.romig<.1)a('romig','Weinig body: een romig aroma geeft een rondere nasmaak.');if(sh>=.6&&p.fris<.05)a('fris','Een licht koel aroma kan de fruitige finish scherper maken.')}
  else if(d==='romig'){if(p.fruit+p.bakkerij+p.zoet<.15)a('fruit','Weinig topnoot: voeg fruit of een zoet accent toe.')}
  else if(d==='bakkerij'){if(p.romig<.1)a('romig','Bakkerij zonder room voelt vaak droog: probeer een romig aroma.');if(p.zoet<.05)a('zoet','Een zoet accent (karamel of honing) rondt af.')}
  else if(d==='tabak'){if(p.zoet<.08)a('zoet','Tabak krijgt meer diepte met een zoet accent (karamel, vanille).')}
  else if(d==='drank'){if(p.romig+p.zoet<.15)a('romig','Dranksmaken winnen met een romig of zoet accent.')}
  else if(d==='fris'){if(p.fruit<.2)a('fruit','Fris zonder fruit is vlak: een fruitaroma geeft smaak onder de koelte.')}
  else if(d==='zoet'){if(p.fris+p.fruit<.15)a('fris','Alleen zoet wordt snel zwaar: een fruit- of koel aroma brengt balans.')}}
 return o}
function missSugg(c,list){const used=new Set(list.map(f=>String(f.name).toLowerCase()));
 return inventory.map((it,ix)=>({it,ix,w:catOf(it.name)})).filter(x=>x.it.ml>0&&!used.has(x.it.name.toLowerCase())&&x.w&&(x.w[c]||0)>=.5).sort((a,b)=>revSort(a.it,b.it)).slice(0,2).map(x=>({ix:x.ix,it:x.it,pct:Math.max(.5,Math.round(Math.min(x.it.rec>0?x.it.rec:(DEFP[c]||2),3)*2)/2)}))}
const SPK={fruit:5,fris:2,zoet:7,drank:10,romig:14,bakkerij:14,tabak:21},SDC={fruit:.35,fris:.45,zoet:.2,drank:.2,romig:.1,bakkerij:.1,tabak:.05},SCOL=['#22d3ee','#c084fc','#fbbf24','#34d399','#fb7185','#60a5fa'];
function steepProf(f){const it=findInv(f.name),w=catOf(f.name)||{};let pk=0,dc=0,t=0;for(const k in w){pk+=w[k]*(SPK[k]||7);dc+=w[k]*(SDC[k]||.2);t+=w[k]}if(!t){pk=7;dc=.2}else{pk/=t;dc/=t}if(it&&it.steep>0)pk=it.steep;return{pk,dc}}
const steepY=(d,pr)=>d<=pr.pk?.4+.6*Math.pow(d/pr.pk,.8):1-pr.dc*Math.min(1,(d-pr.pk)/30);
function steepChart(list,mark){
 const L=(list||[]).filter(f=>f.name&&+f.pct>0).slice(0,6);if(!L.length)return'';
 const X=d=>30+d/28*260,Y=v=>120-(v-.3)/.75*100,pr=L.map(steepProf);
 const lines=L.map((f,i)=>{const pts=[];for(let d=0;d<=28;d++)pts.push(X(d).toFixed(1)+','+Y(Math.min(1.05,steepY(d,pr[i]))).toFixed(1));return`<polyline points="${pts.join(' ')}" fill="none" stroke="${SCOL[i]}" stroke-width="2"/>`}).join('');
 const grid=[0,7,14,21,28].map(d=>`<line x1="${X(d)}" y1="20" x2="${X(d)}" y2="120" style="stroke:var(--bd)"/><text x="${X(d)}" y="134" text-anchor="middle" font-size="9" style="fill:var(--mu)">${d}d</text>`).join('');
 const mx=mark!=null&&mark>=0?Math.min(28,mark):-1,mk=mx>=0?`<line x1="${X(mx)}" y1="14" x2="${X(mx)}" y2="120" stroke="#fbbf24" stroke-dasharray="4 3"/><text x="${X(mx)}" y="10" text-anchor="middle" font-size="9" fill="#fbbf24">nu</text>`:'';
 return`<svg viewBox="0 0 300 142" style="width:100%">${grid}<text x="26" y="28" text-anchor="end" font-size="9" style="fill:var(--mu)">top</text>${lines}${mk}</svg><div style="display:flex;flex-wrap:wrap;gap:4px 12px">${L.map((f,i)=>`<span class="sub"><i style="display:inline-block;width:10px;height:3px;background:${SCOL[i]};margin-right:4px;vertical-align:middle"></i>${esc(f.name)} (piek ± dag ${Math.round(pr[i].pk)})</span>`).join('')}</div><div class="sub" style="margin-top:6px">Schatting op basis van de smaakcategorie en je steeptijd per aroma. Geen meting.</div>`}
function stChart(b){const r=(log.find(l=>l.r&&l.r.name===b.name)||{}).r||saved.find(x=>x.name===b.name);if(!r)return'<div class="sub" style="margin-top:6px">Geen recept gevonden voor deze batch.</div>';return`<div style="margin-top:6px">${steepChart(r.flavors||[],(Date.now()-(b.start||b.id))/864e5)}</div>`}
const stGrTog=i=>{stGr=stGr===i?-1:i;renderSteep()};
function renderBuild(){
 const nb=$('noteBox');if(!nb)return;const list=curList().filter(f=>f.name&&+f.pct>0);
 if(!list.length){nb.innerHTML='<p class="note">Voeg aroma\'s toe om de smaakopbouw te zien.</p>';$('radMiss').innerHTML='';$('stCh').innerHTML='';return}
 const d=noteData(list),p=catProfile(list);
 nb.innerHTML=`<div style="display:grid;grid-template-columns:repeat(3,1fr);gap:8px">${NOTEN.map(([e,t,s],n)=>`<div style="background:var(--in);border:1px solid var(--bd);border-radius:12px;padding:8px"><div style="font-weight:700;font-size:.8rem">${e} ${t}</div><div class="sub">${s}</div><div style="font-size:1.1rem;font-weight:800;color:var(--ac);margin:4px 0">${d.tot?Math.round(d.sh[n]/d.tot*100):0}%</div>${d.names[n].map(x=>`<div class="sub">${x}</div>`).join('')||'<div class="sub">–</div>'}</div>`).join('')}</div>`;
 let mh='';
 if(p){const mi=missingFor(p,list.length);
  mh=`<div class="sub" style="margin:12px 0 4px"><b>🔎 Wat ontbreekt?</b> <span style="opacity:.7">(vuistregels)</span></div>`+(mi.length?mi.map(m=>{const s=m.c?missSugg(m.c,list):[];return`<div class="sub" style="margin-top:6px">💡 ${m.why}</div>`+s.map(x=>`<button class="b2 sm" style="margin:4px 6px 0 0" onclick="radAdd(${x.ix},${x.pct})">+ ${esc(x.it.name)} ${x.pct}%</button>`).join('')}).join(''):'<div class="sub">✅ Dit recept is mooi gebalanceerd volgens de basisregels.</div>')}
 $('radMiss').innerHTML=mh;
 $('stCh').innerHTML=`<div class="sub" style="margin:12px 0 6px"><b>📈 Steep-verloop</b></div>`+steepChart(list)}

/* 10. voorraadkaart */
function renderInvMap(){
 const el=$('invMap');if(!el)return;const st={},c2={};CATS.forEach(([k])=>{st[k]=0;c2[k]=0});let tot=0;
 inventory.forEach(it=>{if(!(it.ml>0))return;const w=catOf(it.name);if(!w)return;let dk=null,dv=0;for(const k in w){if(st[k]==null)continue;st[k]+=it.ml*w[k];tot+=it.ml*w[k];if(w[k]>dv){dv=w[k];dk=k}}if(dk)c2[dk]++});
 if(tot<=0){el.innerHTML='<p class="note">Voeg aroma\'s met voorraad toe om de kaart te zien.</p>';return}
 const mx=Math.max(...CATS.map(([k])=>st[k])),bd=buyData(),us=bd&&bd.tot>0?bd.cu:null;
 const tiles=CATS.map(([k,n,e])=>{const a=st[k]/mx;return`<div style="background:rgba(34,211,238,${(.08+a*.5).toFixed(2)});border:1px solid var(--bd);border-radius:12px;padding:8px;text-align:center"><div style="font-size:1.2rem">${e}</div><div style="font-weight:700;font-size:.78rem">${n}</div><div class="sub">${c2[k]} aroma${c2[k]===1?'':'s'} · ${Math.round(st[k])} ml</div></div>`}).join('');
 const gaps=CATS.filter(([k])=>c2[k]===0).map(([k,n,e])=>e+' '+n),thin=us?CATS.filter(([k])=>us[k]/bd.tot>=.15&&st[k]/tot<us[k]/bd.tot*.5&&c2[k]>0).map(([k,n,e])=>e+' '+n):[];
 el.innerHTML=`<div style="display:grid;grid-template-columns:repeat(4,1fr);gap:6px">${tiles}</div>`+(gaps.length?`<div class="sub" style="margin-top:10px">🕳️ Geen aroma's in: <b>${gaps.join(', ')}</b></div>`:'<div class="sub" style="margin-top:10px">✅ Je hebt aroma\'s in alle categorieën.</div>')+(thin.length?`<div class="sub" style="margin-top:4px">📉 Je gebruikt veel meer dan je op voorraad hebt van: <b>${thin.join(', ')}</b></div>`:'')}

/* 17. telmodus */
const extraChips=()=>kindChips()+`<span class="chip${cntMode?' on':''}" onclick="cntTog()">🔢 Telmodus</span><span class="chip" onclick="scanOpen('find')">📷 Scan</span>`;
function cntTog(){cntMode=!cntMode;renderInventory()}
function cntAdj(i,d){const it=inventory[i];if(!it||!d)return;undoPush('Voorraad geteld',1);
 if(d<0)invTake(it,-d);
 else if(it.fl&&it.fl.length){const b=it.fl.find(b=>b.ml<b.size-.004)||it.fl[it.fl.length-1];b.ml=+(b.ml+d).toFixed(2);if(b.ml>b.size)b.size=Math.ceil(b.ml);invSync(it)}
 else it.ml=+(it.ml+d).toFixed(2);
 renderInventory();calculate()}
function renderCount(){
 $('invCount').textContent=inventory.length+' items';
 const sc=[1,5,10].map(v=>`<span class="chip${cntStep===v?' on':''}" onclick="cntStep=${v};renderInventory()">±${v} ml</span>`).join('');
 $('inv').innerHTML=`<div class="note" style="margin-top:0">🔢 Telmodus: tik op − of + of typ de hoeveelheid. Het filter hierboven blijft actief.</div><div class="chips">${sc}</div>`+inventory.map((it,i)=>{if(!invOk(it))return'';const fl=it.fl&&it.fl.length;
  return`<div class="it"><div style="min-width:0;flex:1"><b style="font-size:.86rem">${esc(it.name)}</b>${fl?`<div class="sub">${it.fl.length} flesje${it.fl.length>1?'s':''}</div>`:''}</div><div style="display:flex;align-items:center;gap:6px"><button class="b2 sm" onclick="cntAdj(${i},-cntStep)">−</button><input type="number" value="${it.ml}" ${fl?'readonly':''} onchange="updInv(${i},this.value)" style="width:72px;text-align:center"><button class="b2 sm" onclick="cntAdj(${i},cntStep)">+</button></div></div>`}).join('')}

/* 20. barcode */
let scanSt=null,scanStream=null,scanTimer=0;
function scanOpen(mode,idx){scanSt={mode,idx};$('scanOv').style.display='flex';$('scanMsg').textContent='';$('scanManual').value='';$('scanPick').innerHTML='';scanStart()}
async function scanStart(){
 const v=$('scanVid');
 if(!('BarcodeDetector' in window)||!navigator.mediaDevices||!navigator.mediaDevices.getUserMedia){$('scanMsg').textContent='Camera-scan wordt hier niet ondersteund. Typ de code, of scan hem met een barcodelezer en druk op Enter.';v.style.display='none';return}
 try{scanStream=await navigator.mediaDevices.getUserMedia({video:{facingMode:'environment'}});v.style.display='';v.srcObject=scanStream;await v.play();
  const det=new BarcodeDetector({formats:['ean_13','ean_8','upc_a','upc_e','code_128','code_39','qr_code']});$('scanMsg').textContent='Richt de camera op de barcode.';
  const tick=async()=>{if(!scanStream)return;try{const r=await det.detect(v);if(r.length){scanDone(r[0].rawValue);return}}catch{}scanTimer=setTimeout(tick,300)};tick()}
 catch(e){$('scanMsg').textContent='Geen toegang tot de camera ('+((e&&e.name)||'fout')+'). Typ de code hieronder in.';v.style.display='none'}}
function scanStop(){clearTimeout(scanTimer);if(scanStream){scanStream.getTracks().forEach(t=>t.stop());scanStream=null}const v=$('scanVid');if(v)v.srcObject=null}
function scanClose(){scanStop();$('scanOv').style.display='none';scanSt=null}
function scanManualGo(){const c=$('scanManual').value.trim();if(c)scanDone(c)}
function scanShow(i){invLim=1e9;invFilter='all';brandF='';cntMode=false;refI=i;switchTab('inv');renderInventory();setTimeout(()=>{const e=$('inv-'+i);if(e)e.scrollIntoView({block:'center',behavior:'smooth'})},150);toast('📖 '+inventory[i].name)}
function scanDone(code){
 scanStop();code=String(code).trim();if(!scanSt||!code)return;const idx=inventory.findIndex(x=>x.barcode===code);
 if(scanSt.mode==='link'){const i=scanSt.idx;if(idx>=0&&idx!==i){toast('Code verplaatst van '+inventory[idx].name);delete inventory[idx].barcode}if(inventory[i])inventory[i].barcode=code;scanClose();renderInventory();toast('✅ Barcode gekoppeld');return}
 if(idx>=0){scanClose();scanShow(idx);return}
 $('scanMsg').textContent='Onbekende code '+code+'. Koppel hem aan een aroma:';
 $('scanPick').innerHTML=`<select id="scanSel">${inventory.map((it,i)=>`<option value="${i}">${esc(it.name)}</option>`).join('')}</select><button class="b1" style="margin-top:8px;width:100%" onclick="scanLink('${esc(code)}')">Koppel en open</button>`}
function scanLink(code){const i=parseInt($('scanSel').value);if(!inventory[i])return;inventory.forEach(x=>{if(x.barcode===code)delete x.barcode});inventory[i].barcode=code;scanClose();scanShow(i)}

/* 29. csv */
function csvEsc(v){let s=typeof v==='number'?String(v).replace('.',','):String(v==null?'':v);if(/[;"\n\r]/.test(s))s='"'+s.replace(/"/g,'""')+'"';return s}
function csvOut(k){
 let h,rows,n;const fl=r=>((r&&r.flavors)||[]).map(f=>f.name+' '+f.pct+'%').join(' + ');
 if(k==='inv'){h=['Aroma','Merk','Voorraad ml','Aanbevolen %','Max %','Steep dagen','Herbestel bij ml','Prijs per ml','Categorie','Barcode','Notitie','Kamer','Koffer'];rows=inventory.map(i=>[i.name,brandOf(i),i.ml,i.rec||'',i.max||'',i.steep||'',i.min||'',i.price&&i.size?+(i.price/i.size).toFixed(3):'',i.cat||'',i.barcode||'',i.note||'',i.room||'',i.case||'']);n='voorraad'}
 else if(k==='log'){h=['Datum','Recept','ml','Kost','Kost per ml','Aromas'];rows=log.map(l=>[new Date(l.t).toLocaleDateString('nl-BE'),(l.r&&l.r.name)||'',l.ml,+(+l.cost||0).toFixed(2),l.ml?+((+l.cost||0)/l.ml).toFixed(3):'',fl(l.r)]);n='mixlog'}
 else if(k==='rec'){h=['Naam','ml','Nicotine mg','VG %','Type','Aromas','Favoriet'];rows=saved.map(r=>[r.name,r.targetMl,r.targetNic,r.targetVg,r.nicType||'',fl(r),r.fav?'ja':'']);n='recepten'}
 else{h=['Naam','Start','Dagen','Klaar op','Sterren','Notities'];rows=steep.map(b=>[b.name,b.date||'',b.days,new Date(steepEnd(b)).toLocaleDateString('nl-BE'),b.rating||'',b.notes||'']);n='steep'}
 outFile('eliquid_'+n+'_'+new Date().toISOString().slice(0,10)+'.csv',new Blob(['﻿'+[h].concat(rows).map(r=>r.map(csvEsc).join(';')).join('\r\n')],{type:'text/csv'}));toast('📄 '+rows.length+' rijen geëxporteerd')}

/* 27. besparing per maand */
const cg0=load('vape_cig',{pack:0,day:0});
if($('cgPack')){$('cgPack').value=cg0.pack||'';$('cgDay').value=cg0.day||''}
function cigSet(){cg0.pack=parseFloat($('cgPack').value)||0;cg0.day=parseFloat($('cgDay').value)||0;store('vape_cig',cg0);renderSave2()}
function renderSave2(){
 const el=$('dSaveCh');if(!el)return;if(!log.length){el.innerHTML='';return}
 const now=new Date(),ms=[...Array(6)].map((_,i)=>{const d=new Date(now.getFullYear(),now.getMonth()-5+i,1);return{k:d.getFullYear()*12+d.getMonth(),l:d.toLocaleDateString('nl-BE',{month:'short'}),y:d.getFullYear(),m:d.getMonth(),ml:0,c:0}});
 log.forEach(l=>{const d=new Date(l.t),m=ms.find(x=>x.k===d.getFullYear()*12+d.getMonth());if(m){m.ml+=l.ml;m.c+=+l.cost||0}});
 const first=Math.min(...log.map(l=>l.t)),sh=price.shop>0,cg1=cg0.pack>0&&cg0.day>0;
 ms.forEach(m=>{m.sh=sh?m.ml/10*price.shop-m.c:null;const st=new Date(m.y,m.m,1).getTime(),en=Math.min(Date.now(),new Date(m.y,m.m+1,0,23,59).getTime()),days=Math.max(0,(en-Math.max(st,first))/864e5);m.cg=cg1?days*cg0.day*cg0.pack-m.c:null});
 const sum=k=>ms.reduce((a,m)=>a+(m[k]||0),0),f=v=>v==null?'–':(v>=0?'+':'−')+'€'+Math.abs(v).toFixed(2),col=v=>v==null?'':v>=0?'var(--ok)':'#fb7185';
 el.innerHTML=`<div class="sub" style="margin:12px 0 4px"><b>Per maand</b></div><div class="rr"><span class="sub">Maand</span><span class="rv sub">Kosten · vs winkel${cg1?' · vs sigaretten':''}</span></div>`+ms.map(m=>`<div class="rr"><span>${m.l}</span><span class="rv">€${m.c.toFixed(2)} · <span style="color:${col(m.sh)}">${f(m.sh)}</span>${cg1?` · <span style="color:${col(m.cg)}">${f(m.cg)}</span>`:''}</span></div>`).join('')+`<div class="rr"><b>Totaal 6 maanden</b><span class="rv">€${sum('c').toFixed(2)} · <b style="color:${col(sh?sum('sh'):null)}">${sh?f(sum('sh')):'–'}</b>${cg1?` · <b style="color:${col(sum('cg'))}">${f(sum('cg'))}</b>`:''}</span></div><div class="sub" style="margin-top:6px">Alleen de kosten van je gemixte batches tellen mee, geen hardware, coils of stroom. De sigarettenvergelijking gaat uit van je ingevulde pakjes per dag sinds je eerste batch.</div>`}

/* 35. snelkoppelingen via ?a= */
(function(){try{const a=new URLSearchParams(location.search).get('a'),m={mix:'calc',inv:'inv',steep:'steep',saved:'saved',ideas:'suggest',today:'today',import:'saved'};if(a&&m[a])setTimeout(()=>{switchTab(m[a]);try{history.replaceState(null,'',location.pathname)}catch{}},150)}catch{}})();

/* 36. back-up herinnering */
function bkCheck(){const b=$('bkBar');if(!b)return;if(!(log.length||saved.length))return;if(Date.now()-load('vape_lastbackup',0)<=7*864e5||load('vape_bksnooze',0)>Date.now())return;
 b.innerHTML='<span style="flex:1">💾 Tijd voor een back-up (laatste is ouder dan 7 dagen).</span><button class="b1 sm" onclick="bkNow()">Back-up delen</button><button class="x" onclick="bkSnooze()">✕</button>';b.style.display='flex'}
function bkNow(){$('bkBar').style.display='none';exportBackup()}
function bkSnooze(){$('bkBar').style.display='none';store('vape_bksnooze',Date.now()+2*864e5)}
setTimeout(bkCheck,2500);


/* ===== v5.5.4 backup-bewaking en blijvende opslag ===== */
function chgN(){return +localStorage.getItem('vape_chg')||0}
(function(){const m=markBackup;window.markBackup=function(){m();try{localStorage.setItem('vape_chg','0')}catch{}}})();
function bkCheck(){const b=$('bkBar');if(!b)return;if(!(log.length||saved.length))return;if(b.style.display==='flex')return;
 const age=Date.now()-load('vape_lastbackup',0),old=bkDays()>0&&age>bkDays()*864e5,many=bkDays()>0&&chgN()>=8&&age>864e5;
 if(!(old||many)||load('vape_bksnooze',0)>Date.now())return;
 const why=old?'de laatste is ouder dan '+bkDays()+' dagen':chgN()+' wijzigingen sinds je laatste backup';
 b.innerHTML='<span style="flex:1">💾 Tijd voor een back-up ('+why+').</span><button class="b1 sm" onclick="bkNow()">Back-up delen</button><button class="x" onclick="bkSnooze()">✕</button>';b.style.display='flex'}
setInterval(bkCheck,30*60000);document.addEventListener('visibilitychange',()=>{if(!document.hidden)setTimeout(bkCheck,800)});
async function persistAsk(manual){let ok=null;try{if(navigator.storage&&navigator.storage.persist){ok=await navigator.storage.persisted();if(!ok)ok=await navigator.storage.persist()}}catch{}
 stRefresh(ok,manual)}
async function stRefresh(ok,manual){const e=$('stSt');if(!e)return;let txt='';try{if(ok==null&&navigator.storage&&navigator.storage.persisted)ok=await navigator.storage.persisted();
 if(navigator.storage&&navigator.storage.estimate){const q=await navigator.storage.estimate();txt=' · '+(q.usage/1048576).toFixed(1)+' MB in gebruik'}}catch{}
 try{let ch=0;for(let i=0;i<localStorage.length;i++){const k=localStorage.key(i);ch+=k.length+(localStorage.getItem(k)||'').length}const pc=Math.round(ch/5242880*100);txt+=' · app-gegevens ±'+(ch/1048576).toFixed(1)+' MB (~'+pc+'% van de ruimte)'+(pc>=70?' ⚠️ bijna vol, maak een backup':'')}catch{}
 e.innerHTML=ok===true?'🔒 Opslag beveiligd: de browser wist je gegevens niet zomaar'+txt:ok===false?'⚠️ Opslag niet beveiligd: de browser mag je gegevens wissen bij ruimtegebrek'+txt+(manual?'. Je browser heeft dit nu geweigerd; installeer de app of gebruik hem vaker, dan lukt het vaak wel.':''):'ℹ️ Je browser kan dit niet aangeven'+txt}
setTimeout(()=>persistAsk(false),3000);
/* ===== v5.2 ===== */
/* 31. ongedaan maken */
const undoSnap=()=>JSON.stringify({inventory,steep,saved,log,liquids,bases,bottles,devs,podinv,gear,setups,disp,dispu});
let undoTm=0;
function undoPush(label,co){
 const now=Date.now(),l=undoSt[undoSt.length-1];
 if(!(co&&l&&l.l===label&&now-l.t<8000)){undoSt.push({l:label,t:now,s:undoSnap()});if(undoSt.length>10)undoSt.shift()}
 const b=$('undoBar');if(!b)return;b.innerHTML='<span style="flex:1">'+esc(label)+'</span><button class="b1 sm" onclick="undoDo()">↩️ Ongedaan maken</button>';b.style.display='flex';clearTimeout(undoTm);undoTm=setTimeout(()=>{b.style.display='none'},8000)}
function undoDo(){
 const u=undoSt.pop();if(!u)return toast('Niets om ongedaan te maken');
 const d=JSON.parse(u.s);inventory=d.inventory;steep=d.steep;saved=d.saved;log=d.log;liquids=d.liquids;bases=d.bases;bottles=d.bottles;devs=d.devs||[];podinv=d.podinv||[];store('vape_podinv',podinv);gear=d.gear||[];store('vape_gear',gear);setups=d.setups||[];store('vape_setups',setups);disp=d.disp||[];store('vape_disp',disp);dispu=d.dispu||[];store('vape_dispu',dispu);
 blend=blend.filter(x=>liq(x.id));
 store('vape_inv_master',inventory);store('vape_steep_master',steep);store('vape_saved_recipes',saved);store('vape_log',log);store('vape_liquids',liquids);store('vape_bases',bases);store('vape_bottles',bottles);store('vape_devs',devs);
 renderInventory();renderSteep();renderSaved();renderLog();renderLiquids();renderBlend();renderBases();renderBottle();renderFlavors();renderDev();calculate();
 const t=(document.querySelector('.pane.on')||{}).id;if(t&&R[t.replace('tab-','')])R[t.replace('tab-','')]();
 const b=$('undoBar');if(b)b.style.display='none';toast('↩️ Ongedaan gemaakt: '+u.l)}

/* 19. apparaten */
const devOf=id=>devs.find(d=>String(d.id)===String(id));
const devSub=r=>{if(!r.dev&&!r.watt)return'';const d=devOf(r.dev);return`<div class="sub">⚙️ ${d?esc(d.name):'apparaat'}${r.watt?' · '+r.watt+' W':''}</div>`};
function renderDev(){const el=$('devBox');if(!el)return;const d=devOf(recDev.id);
 el.innerHTML=`<div class="g2"><div class="fg"><label>Apparaat voor dit recept</label><select onchange="devPick(this.value)"><option value="">–</option>${devs.map(x=>`<option value="${x.id}"${String(x.id)===String(recDev.id)?' selected':''}>${esc(x.name)}</option>`).join('')}</select></div><div class="fg"><label>Vermogen (W)</label><input type="number" min="0" step="0.5" value="${recDev.w||''}" placeholder="${d&&d.w?d.w:''}" oninput="devW(this.value)"></div></div>`+(d?`<div class="sub" style="margin-top:6px">${esc(d.type||'')}${d.ohm?' · '+d.ohm+' Ω':''}${d.w?' · standaard '+d.w+' W':''}</div>`:'')+
 `<div class="sub" style="margin:12px 0 6px"><b>Mijn apparaten</b></div>`+(devs.map((x,i)=>`<div class="it"><div style="min-width:0"><b style="font-size:.86rem">${esc(x.name)}</b><div class="sub">${esc(x.type||'')}${x.ohm?' · '+x.ohm+' Ω':''}${x.w?' · '+x.w+' W':''}</div></div><button class="x" onclick="devDel(${i})">✕</button></div>`).join('')||'<p class="note">Nog geen apparaten.</p>')+
 `<div class="g2" style="margin-top:8px"><input id="dvName" placeholder="Naam (bijv. Pod X)"><select id="dvType"><option>MTL</option><option>RDL</option><option>DTL</option><option>Pod</option></select></div><div class="g2" style="margin-top:8px"><input id="dvW" type="number" placeholder="Standaard W" step="0.5"><input id="dvO" type="number" placeholder="Weerstand Ω" step="0.01"></div><button class="b2" style="margin-top:8px;width:100%" onclick="devAdd()">+ Apparaat toevoegen</button>`}
function devPick(v){recDev.id=v;const d=devOf(v);if(d&&d.w&&!recDev.w)recDev.w=d.w;renderDev()}
function devW(v){recDev.w=parseFloat(v)||0}
function devAdd(){const n=($('dvName').value||'').trim();if(!n)return toast('Geef het apparaat een naam');devs.push({id:Date.now(),name:n,type:$('dvType').value,w:parseFloat($('dvW').value)||0,ohm:parseFloat($('dvO').value)||0});store('vape_devs',devs);renderDev();toast('⚙️ Toegevoegd: '+n)}
function devDel(i){undoPush('Apparaat verwijderd');const id=devs[i].id;devs.splice(i,1);if(String(recDev.id)===String(id))recDev={id:'',w:0};store('vape_devs',devs);renderDev()}

/* 3. freebase en nic salt */
function renderNicConv(){
 const el=$('nicConv');if(!el)return;const mg=num('targetNic',3),vg=num('targetVg',70),salt=nicType==='salts';let toMg,toVg,notes=[],cap=false;
 if(!salt){toMg=Math.round(mg*ncF*2)/2;if(toMg>20){toMg=20;cap=true}toVg=Math.max(30,Math.min(vg,50));notes.push('Nic salt voelt bij dezelfde mg zachter aan, daarom is een hogere mg gebruikelijk. De omrekenfactor is een vuistregel van mij, geen exacte waarde.','Salts werken meestal beter bij 50VG/50PG en een lager vermogen.');if(cap)notes.push('Begrensd op 20 mg: hoger is bij salts niet gebruikelijk.');if(mg<=0)notes.push('Je recept heeft geen nicotine.')}
 else{toMg=Math.round(mg/ncF*2)/2;toVg=vg<60?70:vg;notes.push('Freebase geeft bij dezelfde mg een scherpere throat hit, dus de mg is lager. Begin liever te laag dan te hoog.','Freebase draait meestal prima op 70VG/30PG.')}
 notes.push('Controleer je nicotinebasis (type en mg) in de calculator. Dit is geen medisch advies.');
 const ch=[2.5,3,4].map(v=>`<span class="chip${ncF===v?' on':''}" onclick="ncSet(${v})">×${String(v).replace('.',',')}</span>`).join('');
 el.innerHTML=`<div class="sub">Nu: <b>${salt?'Nic salt':'Freebase'} · ${mg} mg · ${vg}VG/${100-vg}PG</b></div><div class="sub" style="margin:8px 0 4px">Omrekenfactor</div><div class="chips">${ch}</div><div class="it" style="display:block;margin-top:6px"><div class="sub">Wordt</div><b>${salt?'Freebase':'Nic salt'} · ${toMg} mg · ${toVg}VG/${100-toVg}PG</b>${notes.map(n=>`<div class="sub" style="margin-top:4px">• ${n}</div>`).join('')}<button class="b1" style="margin-top:10px;width:100%" onclick="ncApply(${toMg},${toVg})">Toepassen in calculator</button></div>`}
const ncSet=v=>{ncF=v;renderNicConv()};
function ncApply(mg,vg){setNicType(nicType==='salts'?'freebase':'salts');$('targetNic').value=mg;$('targetVg').value=vg;calculate();toast('🔁 '+(nicType==='salts'?'Nic salt':'Freebase')+' · '+mg+' mg')}

/* 6. tegenhanger */
const TWN=[['fris','🧊','Frisser'],['romig','🍦','Romiger'],['zoet','🍬','Zoeter'],['fruit','🍓','Fruitiger'],['bakkerij','🥐','Bakkeriger'],['tabak','🍂','Tabakkiger'],['drank','☕','Drankiger']];
function twinGo(c){
 const list=curList().filter(f=>f.name&&+f.pct>0),el=$('twin'),lab=(TWN.find(t=>t[0]===c)||[])[2]||c;
 if(!list.length){el.innerHTML='<p class="note">Voeg eerst aroma\'s toe aan je recept.</p>';return}
 const dom=f=>{const w=catOf(f.name);return w?Object.keys(w).sort((a,b)=>w[b]-w[a])[0]:null};
 const nl=list.map(f=>({name:f.name,old:+f.pct,pct:+f.pct,d:dom(f)}));
 nl.forEach(x=>{if(x.d!==c)x.pct=Math.max(.5,Math.round(x.pct*.75*2)/2)});
 const add=missSugg(c,list);
 if(add.length)nl.push({name:add[0].it.name,old:0,pct:add[0].pct,d:c});
 else if(nl.some(x=>x.d===c))nl.forEach(x=>{if(x.d===c){const it=findInv(x.name);let v=Math.round(x.pct*1.4*2)/2;if(it&&it.max>0)v=Math.min(v,it.max);x.pct=v}});
 else{el.innerHTML='<p class="note">Je voorraad heeft geen aroma dat die kant op gaat.</p>';return}
 nl.forEach(x=>{const it=findInv(x.name);if(it&&it.max>0)x.pct=Math.min(x.pct,it.max)});
 const tot=nl.reduce((a,x)=>a+x.pct,0);if(tot>15){const k=15/tot;nl.forEach(x=>x.pct=Math.max(.5,Math.round(x.pct*k*2)/2))}
 twRes={c,label:lab,list:nl.map(x=>({name:x.name,pct:x.pct}))};
 el.innerHTML=`<div class="it" style="display:block;margin-top:10px"><b>${lab}e variant${recTy(twRes.list)?' · '+esc(recTy(twRes.list)):''}</b><div class="sub" style="margin:4px 0 6px">Totaal ${twRes.list.reduce((a,f)=>a+f.pct,0).toFixed(1)}% aroma</div>`+nl.map(x=>`<div class="sub" style="display:flex;justify-content:space-between;gap:8px"><span>${esc(x.name)}${x.old?'':' <b>(nieuw)</b>'}</span><b>${x.old?x.old+'% → ':''}${x.pct}%</b></div>`).join('')+`<button class="b1" style="margin-top:10px;width:100%" onclick="twinLoad()">Laad variant in calculator</button></div>`}
function twinLoad(){if(!twRes)return;flavors=structuredClone(twRes.list);$('recipeName').value=($('recipeName').value||'Recept')+' ('+twRes.label.toLowerCase()+')';renderFlavors();calculate();toast('🔀 '+twRes.label+'e variant geladen')}

/* 8. proefkaart */
const TSA=[['zoet','Zoetheid'],['body','Body'],['throat','Throat hit'],['damp','Dampdikte'],['smaak','Smaakintensiteit']];
function tsPanel(b,i){const t=b.tc||{};return`<div style="margin-top:8px;padding:10px;background:var(--in);border:1px solid var(--bd);border-radius:12px"><div class="sub" style="margin-bottom:6px"><b>📝 Proefkaart</b> (1 = laag, 5 = hoog; beweeg een schuif om te bewaren)</div>`+TSA.map(([k,n])=>`<div style="display:flex;align-items:center;gap:8px;margin-bottom:6px"><span class="sub" style="width:120px">${n}</span><input type="range" min="1" max="5" step="1" value="${t[k]||3}" oninput="tsSet(${i},'${k}',this.value)" style="flex:1;padding:0"><b id="ts-${i}-${k}" style="width:18px;text-align:center">${t[k]||'–'}</b></div>`).join('')+`</div>`}
function tsSet(i,k,v){const b=steep[i];if(!b)return;b.tc=b.tc||{};b.tc[k]=+v;store('vape_steep_master',steep);const e=$('ts-'+i+'-'+k);if(e)e.textContent=v}
const tsSum=b=>b.tc?`<div class="sub" style="margin-top:6px">${TSA.filter(([k])=>b.tc[k]).map(([k,n])=>n+' '+b.tc[k]).join(' · ')}</div>`:'';
const tsTog=i=>{tsEd=tsEd===i?-1:i;renderSteep()};

/* 23. bestelling binnen */
function ordParse(){
 const rows=[],bad=[];
 ($('ordIn').value||'').split('\n').forEach(l=>{l=l.trim();if(!l)return;const p=(/[;\t]/.test(l)?l.split(/[;\t]/):l.split(',')).map(x=>x.trim()),n=p[0],f=x=>parseFloat(String(x||'').replace(',','.')),size=f(p[1]),price=f(p[2]),qty=Math.max(1,parseInt(p[3])||1);
  if(!n||!(size>0)||!(price>=0)||isNaN(price)){bad.push(l);return}rows.push({name:n,size,price,qty})});
 const ship=Math.max(0,parseFloat($('ordShip').value)||0),tp=rows.reduce((a,r)=>a+r.price*r.qty,0),nb=rows.reduce((a,r)=>a+r.qty,0);
 rows.forEach(r=>{r.p2=+(r.price+(tp>0?ship*r.price/tp:(nb?ship/nb:0))).toFixed(3);r.known=!!findInv(r.name)});
 return{rows,bad,ship,tp,nb}}
function ordPrev(){const el=$('ordPrev'),o=ordParse();
 if(!o.rows.length&&!o.bad.length){el.innerHTML='';return}
 el.innerHTML=o.rows.map(r=>`<div class="sub" style="display:flex;justify-content:space-between;gap:8px;margin-top:4px"><span>${r.known?'➕':'🆕'} ${esc(r.name)} · ${r.qty}× ${r.size} ml</span><b>€${r.p2.toFixed(2)}/fles</b></div>`).join('')+o.bad.map(l=>`<div class="sub" style="color:#fb7185;margin-top:4px">⚠️ Niet begrepen: ${esc(l)}</div>`).join('')+(o.rows.length?`<div class="sub" style="margin-top:6px">${o.nb} flesjes · €${(o.tp+o.ship).toFixed(2)} totaal${o.ship?' (incl. verzending verdeeld over de flesjes)':''}</div>`:'')}
function ordAdd(){
 const o=ordParse();if(!o.rows.length)return toast('Geen geldige regels');
 undoPush('Bestelling toegevoegd');let k=0;
 o.rows.forEach(r=>{for(let q=0;q<r.qty;q++){const ex=findInv(r.name),id=Date.now()+(k++);
  if(ex){invToFl(ex);ex.fl.push({id,size:r.size,ml:r.size,price:r.p2});invSync(ex)}else inventory.push({id,name:r.name,ml:r.size,size:r.size,price:r.p2})}});
 $('ordIn').value='';$('ordShip').value='';$('ordPrev').innerHTML='';renderInventory();renderFlavors();calculate();checkBadges();toast('📦 '+o.nb+' flesjes toegevoegd')}

/* 26. voorraadwaarde */
function invValue(){let tot=0,noP=0;const rows=[];
 inventory.forEach(it=>{let v=0,has=false;
  if(it.fl&&it.fl.length)it.fl.forEach(b=>{if(b.price>0&&b.size>0){v+=b.ml*b.price/b.size;has=true}});
  else if(it.price>0&&it.size>0&&it.ml>0){v=it.ml*it.price/it.size;has=true}
  if(it.ml>0&&!has)noP++;tot+=v;rows.push({n:it.name,v})});
 rows.sort((a,b)=>b.v-a.v);return{tot,noP,rows,ml:inventory.reduce((a,i)=>a+(+i.ml||0),0)}}
function renderInvVal(){const el=$('invVal');if(!el)return;const d=invValue();
 el.innerHTML=`💶 Waarde van je aroma's: <b>€${d.tot.toFixed(2)}</b> · ${Math.round(d.ml)} ml`+(d.rows[0]&&d.rows[0].v>0?' · meest waard: '+d.rows.slice(0,3).filter(r=>r.v>0).map(r=>esc(r.n)+' (€'+r.v.toFixed(2)+')').join(', '):'')+(d.noP?` · ${d.noP} zonder prijs`:'')}

/* 37. vandaag */
function renderToday(){
 const el=$('today');if(!el)return;if($('todayD'))$('todayD').textContent=new Date().toLocaleDateString('nl-BE',{weekday:'long',day:'numeric',month:'long'});
 const ready=steep.filter(b=>steepEnd(b)<=Date.now()),soon=steep.filter(b=>{const l=(steepEnd(b)-Date.now())/864e5;return l>0&&l<=2}),low=inventory.filter(i=>i.ml<=thr(i)&&!(i.wish&&!i.ml)).slice(0,5);
 const can=saved.map((r,i)=>({r,i})).filter(({r})=>{const ml=r.targetMl||60;return(r.flavors||[]).length&&(r.flavors||[]).every(f=>{if(!f.name||!(+f.pct>0))return true;const L=findInv(f.name);return L&&L.ml>=ml*f.pct/100-.004})}).sort((a,b)=>(b.r.fav?1:0)-(a.r.fav?1:0)).slice(0,3);
 const row=(e,t)=>`<div class="sub" style="margin-top:6px">${e} ${t}</div>`,out=[];
 if(ready.length)out.push(row('✅','Klaar om te proeven: <b>'+ready.map(b=>esc(b.name)).join(', ')+'</b>'));
 if(soon.length)out.push(row('⏳','Bijna klaar: '+soon.map(b=>esc(b.name)+' ('+Math.ceil((steepEnd(b)-Date.now())/864e5)+' d)').join(', ')));
 {const ex=inventory.filter(i=>i.exp&&i.ml>0&&(new Date(i.exp)-Date.now())/864e5<=30);if(ex.length)out.push(row('⌛','Houdbaarheid: '+ex.map(i=>esc(i.name)+' ('+(new Date(i.exp)<Date.now()?'verlopen':Math.ceil((new Date(i.exp)-Date.now())/864e5)+' d')+')').join(', ')))}if(low.length)out.push(row('🛒','Bijna op: '+low.map(i=>esc(i.name)+' ('+i.ml+' ml)').join(', ')));
 {const rd=liquids.reduce((a,l)=>a+(l.ml||0),0),d=price.day;if(d>0)out.push(row('💧','Je gemengde liquid (±'+rd.toFixed(0)+' ml) gaat nog ±'+Math.floor(rd/d)+' dagen mee.'))}
 let h=out.join('')||'<p class="note" style="margin:0">Alles rustig. 🎉</p>';
 if(can.length)h+=`<div class="sub" style="margin:12px 0 4px"><b>🍳 Je kunt nu mixen</b></div>`+can.map(x=>`<div class="it"><div style="min-width:0"><b style="font-size:.86rem">${x.r.fav?'⭐ ':''}${esc(x.r.name)}</b><div class="sub">${x.r.targetMl||60} ml · ${recTy(x.r.flavors)||''}</div></div><button class="b2 sm" onclick="loadSaved(${x.i})">Laden</button></div>`).join('');
 if(undoSt.length)h+=`<button class="b2" style="margin-top:10px;width:100%" onclick="undoDo()">↩️ Ongedaan maken: ${esc(undoSt[undoSt.length-1].l)}</button>`;
 el.innerHTML=h}

renderDev();

/* ===== v5.3: recept plakken + aromacatalogus ===== */
var VC={TPA:'TPA',TFA:'TPA',CAP:'CAP',FA:'FA',FLV:'FLV',FW:'FW',INW:'INW',HS:'HS',RF:'RF',JF:'JF',WF:'WF',LB:'LB',VT:'VT',OOO:'OOO',LA:'LA'};
var VD={TPA:'TPA',CAP:'Capella',FA:'Flavour Art',FLV:'Flavorah',FW:'Flavor West',INW:'Inawera',HS:'Hangsen',RF:'Real Flavors',JF:'Jungle Flavors',WF:'Wonder Flavours',LB:'LB',VT:'VT',OOO:'OOO',LA:'LA',X:'Overig'};
var VFN={capella:'CAP',flavorah:'FLV','flavour art':'FA',flavourart:'FA','flavor art':'FA',flavorart:'FA','flavor west':'FW',inawera:'INW',hangsen:'HS','real flavors':'RF','jungle flavors':'JF','wonder flavours':'WF','wonder flavors':'WF',tpa:'TPA',tfa:'TPA'};
var CATRAW=`TPA|fruit|Acai Berry;Apple (Fuji);Apricot;Banana Cream;Blackberry;Blackcurrant;Blueberry (Wild);Boysenberry;Cantaloupe;Cherry;Dragonfruit;Grapefruit;Guava;Honeydew;Honeysuckle;Kiwi (Double);Lemon (Sicily);Lime;Lychee;Mango;Papaya;Passion Fruit;Peach (Juicy);Pear;Pineapple;Pomegranate;Raspberry;Raspberry (Sweet);Strawberry (Candy);Strawberry (Ripe);Strawberries and Cream;Tangerine;Watermelon;Wild Berry
TPA|romig|Bavarian Cream;Buttercream;Cheesecake (Graham Crust);Cheesecake (New York);Dairy (Milk);Egg Nog;Marshmallow;Orange Cream;Sweet Cream;Vanilla Bean Ice Cream;Vanilla Swirl;Whipped Cream
TPA|bakkerij|Almond;Apple Pie;Banana Nut Bread;Cinnamon Danish Swirl;Glazed Doughnut;Graham Cracker (Clear);Hazelnut;Peanut Butter;Pecan;Pie Crust;Sugar Cookie;Yellow Cake
TPA|zoet|Brown Sugar;Bubblegum;Butterscotch;Caramel (Original);Caramel Candy;Chocolate;Cotton Candy;Honey
TPA|zoet:zoetstof|Sweetener (Sucralose)
TPA|fris|Menthol;Peppermint;Spearmint;Wintergreen
TPA|drank|Absinthe;Amaretto;Cappuccino;Cola;Dr. Pop
TPA|tabak|RY4 Double;Tobacco (Cuban Cigar)
CAP|fruit|Dragon Fruit;Golden Pineapple;Green Apple;Juicy Peach;Kiwi;Sweet Strawberry;Watermelon
CAP|romig|French Vanilla;Vanilla Custard V1;Vanilla Custard V2;Vanilla Whipped Cream
CAP|bakkerij|Butter Pecan;Cinnamon Danish Swirl V2;Sugar Cookie V2;Vanilla Cupcake V2
CAP|zoet:zoetstof|Super Sweet
CAP|fris|Cool Mint
FA|fruit|Juicy Strawberry;Red Touch;Fuji;Lemon Sicily;Pineapple;Peach;Pear;Raspberry;Mango;Watermelon;Banana;Cassis
FA|romig|Cream Fresh;Custard;Meringue;Vienna Cream;Vanilla Classic;Cheesecake
FA|bakkerij|Biscuit;Cookie;Hazelnut;Pistachio;Tiramisu
FLV|romig|Cream;Marshmallow Vanilla
FLV|fruit|Alpine Strawberry
FLV|zoet:zoetstof|Sweetness
FW|fruit|Watermelon;Honeydew
FW|zoet|Butterscotch Ripple
FW|fris|Menthol
INW|romig|Custard;Vanilla;Cream
INW|fruit|Strawberry;Peach;Pear;Raspberry;Blueberry;Pineapple;Mango;Cherry;Lemon
INW|bakkerij|Biscuit;Tiramisu
INW|fris|Menthol;Mint
HS|tabak|Virginia Tobacco;Burley Tobacco
X|zoet:versterker|Ethyl Maltol;Vanillin;Ethyl Vanillin;Furaneol
X|zoet:zoetstof|Sucralose
X|tabak:versterker|Acetyl Pyrazine
X|fris:koeling|Koolada;WS-3;WS-23;Menthol Crystals
X|fruit:zuur|Malic Acid;Citric Acid;Tartaric Acid`;
var CATL=null,CATM=null,dlSig='',catQ='',catV='',imp=null;
const akey=n=>String(n||'').toLowerCase().normalize('NFD').replace(/[̀-ͯ]/g,'').replace(/[^a-z0-9]/g,'');
function vSplit(raw){
 let s=String(raw||'').replace(/[–—]/g,'-').replace(/\s+/g,' ').trim(),v='',m;
 m=s.match(/^[(\[]([A-Z]{2,4})[)\]]\s*[-:]?\s*(.+)$/);
 if(m&&VC[m[1]]){v=VC[m[1]];s=m[2]}
 else if((m=s.match(/^([A-Z]{2,4})\s*[-:|]?\s+(.+)$/))&&VC[m[1]]){v=VC[m[1]];s=m[2]}
 else if((m=s.match(/^(.+?)\s*[(\[]([A-Z]{2,4})[)\]]$/))&&VC[m[2]]){v=VC[m[2]];s=m[1]}
 else if((m=s.match(/^(capella|flavorah|flavou?r ?art|flavor west|inawera|hangsen|real flavors|jungle flavors|wonder flavou?rs|tpa|tfa)\s*[-:]?\s+(.+)$/i))){v=VFN[m[1].toLowerCase().replace(/\s+/g,' ')]||'';s=m[2]}
 s=s.replace(/^[\s\-:|]+|[\s\-:|@=]+$/g,'');
 return{v,n:s}}
function catData(){
 if(CATL)return CATL;CATL=[];CATM={};
 CATRAW.split('\n').forEach(l=>{const[v,cc,list]=l.split('|'),[c,a]=cc.split(':');list.split(';').forEach(n=>{const e={v,c,a,n,k:akey(n),d:(v==='X'?'':VD[v]+' - ')+n};CATL.push(e);CATM[v+'|'+e.k]=e})});
 return CATL}
function catFind(v,k){catData();if(v&&CATM[v+'|'+k])return CATM[v+'|'+k];if(v)return null;const a=CATL.filter(e=>e.k===k);return a.length===1?a[0]:null}
function invFind2(v,k){
 const a=inventory.filter(it=>vSplit(it.name).n&&akey(vSplit(it.name).n)===k);
 if(!a.length)return-1;
 const same=a.filter(it=>vSplit(it.name).v===v);if(same.length)return inventory.indexOf(same[0]);
 const loose=a.filter(it=>!vSplit(it.name).v||!v);return loose.length?inventory.indexOf(loose[0]):-1}
function dlFill(){const el=$('aromaDL');if(!el)return;const sig=inventory.map(i=>i.name).join('|');if(sig===dlSig)return;dlSig=sig;
 const seen={},o=[];inventory.concat(catData().map(e=>({name:e.d}))).forEach(i=>{if(!seen[i.name]){seen[i.name]=1;o.push('<option value="'+esc(i.name)+'">')}});el.innerHTML=o.join('')}

/* --- parser --- */
const IMP_SKIP=/^(ingredient|ml|drops?|grams?|g|%|total|totals|total base|total flavou?ring|nicotine|pg dilutant|vg dilutant|water|vodka|pga|vg|pg|vg\/pg|pg\/vg|strength|flavou?r total|drops per|steep|best vg|created|vendor|conditioning|upgrade|formulations|supporter|gravatar|flavoring ingredients|add comment|rate|share|print|©|#\d)(?![a-z0-9])/i;
const IMP_BASE=/^(pg|vg|nic|nicotine|water|vodka|pga|propylene|glycerin|glycerol|base|dilutant|alcohol)\b/i;
const numCell=c=>/^[\d.,]+\s*(%|ml|g)?$/i.test(c);
function impSettings(t){
 const o={};let m;
 if(m=t.match(/strength:?\s*(\d+(?:[.,]\d+)?)\s*mg/i))o.mg=parseFloat(m[1].replace(',','.'));
 if(m=t.match(/pg\s*\/\s*vg(?:[- ]ratio)?:?\s*(\d+)\s*\/\s*(\d+)/i))o.vg=+m[2];
 else if(m=t.match(/vg\s*\/\s*pg(?:[- ]ratio)?:?\s*(\d+)\s*\/\s*(\d+)/i))o.vg=+m[1];
 else if(m=t.match(/(\d+)\s*%?\s*vg\s*[\/,]?\s*(\d+)\s*%?\s*pg/i))o.vg=+m[1];
 else if(m=t.match(/(\d+)\s*%?\s*pg\s*[\/,]?\s*(\d+)\s*%?\s*vg/i))o.vg=+m[2];
 else if(m=t.match(/(\d+)\s*\/\s*(\d+)\s*pg\s*\/\s*vg/i))o.vg=+m[2];
 else if(m=t.match(/(\d+)\s*\/\s*(\d+)\s*vg\s*\/\s*pg/i))o.vg=+m[1];
 else if(m=t.match(/best vg:?\s*(\d+)/i)){if(+m[1]>0)o.vg=+m[1]}
 if(m=t.match(/steep(?:\s*days)?:?\s*(\d+)/i))o.steep=+m[1];
 else if(m=t.match(/conditioning time:?\s*(\d+)/i))o.steep=+m[1];
 return o}
function impLine(l){
 const f=x=>parseFloat(String(x).replace(',','.'));
 if(/[\t|]/.test(l)){
  const cells=l.split(/[\t|]/).map(x=>x.trim()).filter(Boolean),nm=[],nums=[];
  cells.forEach(c=>{if(numCell(c))nums.push(c);else if(!nums.length)nm.push(c)});
  if(!nm.length||!nums.length)return nm.length&&!nums.length&&vSplit(nm.join(' ')).v?[{name:nm.join(' '),pct:0}]:null;
  const pc=nums.filter(c=>/%/.test(c)),plain=nums.filter(c=>!/(ml|g)$/i.test(c)),pick=pc.length?pc[pc.length-1]:(plain.length?plain[plain.length-1]:nums[nums.length-1]);
  return[{name:nm.join(' '),pct:f(pick.replace(/[^\d.,]/g,''))}]}
 let m;
 if(m=l.match(/^(.+?)\s*[-@:=]?\s*[\d.,]+\s*ml\s*\(?\s*(\d*[.,]?\d+)\s*%\s*\)?\s*$/i))return[{name:m[1],pct:f(m[2])}];
 if((l.match(/%/g)||[]).length===1&&(m=l.match(/^(\d*[.,]?\d+)\s*%\s*(?:of\s+)?(.+)$/i)))return[{name:m[2],pct:f(m[1])}];
 if(l.includes('%')){const out=[];for(const g of l.matchAll(/([^%]+?)\s*[-@:=]?\s*(\d+[.,]?\d*|[.,]\d+)\s*%/g)){const n=g[1].replace(/^[\s,;]+/,'').trim();if(n)out.push({name:n,pct:f(g[2])})}return out.length?out:null}
 if((m=l.match(/^(.+?)\s*[-@:=]\s*(\d+[.,]?\d*|[.,]\d+)$/))&&/[a-z]/i.test(m[1])&&f(m[2])<=40)return[{name:m[1],pct:f(m[2])}];
 if((m=l.match(/^(.+?)\s+(\d+[.,]?\d*)$/))&&vSplit(m[1]).v&&f(m[2])<=40)return[{name:m[1],pct:f(m[2])}];
 if(vSplit(l).v&&l.length<60&&!/:/.test(l))return[{name:l,pct:0}];
 return null}
function impParse(text){
 let lines=String(text||'').replace(/\r/g,'').split('\n').map(x=>x.trim());
 const set=impSettings(text);
 // cel-per-regel kopieën samenvoegen: naam gevolgd door losse getallen
 const mg=[];for(let i=0;i<lines.length;i++){let l=lines[i];if(!l)continue;
  if(/[a-z]/i.test(l)&&!numCell(l)){let j=i+1;const cells=[];while(j<lines.length&&numCell(lines[j])&&cells.length<5){cells.push(lines[j]);j++}if(cells.length>=1&&!/^(ingredient|ml|drops|grams)/i.test(l)){l=l+'\t'+cells.join('\t');i=j-1}}
  mg.push(l)}
 const rows=[],skipped=[];let title='',stop=false;
 for(const l of mg){
  if(/^(notes?|comments?)\b/i.test(l)&&rows.length){stop=true}
  if(stop)break;
  if(!l)continue;
  const head=l.split(/[\t|]/)[0].trim();
  if(IMP_SKIP.test(head)||/^(strength|pg\/vg|vg\/pg|flavou?r total|drops per|steep days|total flavou?ring|conditioning time)/i.test(l)||/^\d+\s*\/\s*\d+/.test(l))continue;
  let dl=null;const l2=l.replace(DILRX,(m,a,c)=>{dl={d:parseFloat(String(a).replace(',','.')),c:dilCar(c)};return''});const r=impLine(l2);if(r&&dl&&r[0]){r[0].dil=dl.d;r[0].carrier=dl.c;r[0].name=r[0].name+' '+dl.d+'%'}
  if(r){r.forEach(x=>{if(x.name&&!IMP_BASE.test(x.name)&&/[a-z]/i.test(x.name)&&x.pct<=40&&x.pct>=0&&!isNaN(x.pct))rows.push(x)});if(r.some(x=>IMP_BASE.test(x.name)))continue;continue}
  if(!title&&/[a-z]/i.test(l)&&l.length<=80&&!/:/.test(l)&&!/^https?:/i.test(l))title=l.replace(/\s+by\s+.+$/i,'').replace(/\s*\(\s*\)\s*$/,'').trim();
  else skipped.push(l)}
 const seen={},out=[];
 rows.forEach(x=>{const sp=vSplit(x.name),k=akey(sp.n);if(!k)return;const id=sp.v+'|'+k;if(seen[id]){seen[id].pct=+(seen[id].pct+x.pct).toFixed(2);return}
  const r={raw:x.name,v:sp.v,n:sp.n,k,pct:x.pct,mi:invFind2(sp.v,k),add:true,dil:x.dil,carrier:x.carrier};
  const e=catFind(sp.v,k);r.disp=r.mi>=0?inventory[r.mi].name:(e?e.d:(sp.v?VD[sp.v]+' - '+sp.n:sp.n));
  r.cat=e?e.c:null;r.addT=r.mi<0?(e&&e.a?e.a:addGuess(sp.n)):'';if(!r.cat&&r.mi<0){const w=catOf(r.disp);if(w)r.cat=Object.keys(w).sort((a,b)=>w[b]-w[a])[0]}
  r.known=!!e;seen[id]=r;out.push(r)});
 return{name:title,mg:set.mg,vg:set.vg,steep:set.steep,rows:out,skipped}}
function impGo(){
 const t=$('impIn').value;if(!t.trim()){imp=null;$('impOut').innerHTML='';return}
 imp=impParse(t);imp.meta=metaPick(impMeta(t,imp.name));imp.keep=true;impShow()}
function impShow(){
 const el=$('impOut');if(!imp)return;
 if(!imp.rows.length){el.innerHTML='<p class="note" style="margin-top:10px">Geen aroma\'s herkend. Plak de ingrediëntenlijst met percentages, bijvoorbeeld <i>TPA Bavarian Cream 3%</i> of een tabel met naam en %.</p>';return}
 const tot=imp.rows.reduce((a,r)=>a+(+r.pct||0),0),nw=imp.rows.filter(r=>r.mi<0).length;
 el.innerHTML=`<div class="fg" style="margin-top:12px"><label>Receptnaam</label><input id="impName" value="${esc(imp.name||'')}" placeholder="Geïmporteerd recept" oninput="imp.name=this.value"></div>`+
 `<div class="sub" style="margin:6px 0 8px">${imp.mg!=null?imp.mg+' mg':'mg niet gevonden'} · ${imp.vg!=null?imp.vg+'VG/'+(100-imp.vg)+'PG':'VG/PG niet gevonden'}${imp.steep?' · steep '+imp.steep+' dagen':''}</div>`+
 imp.rows.map((r,i)=>`<div class="it" style="display:block"><div style="display:flex;align-items:center;gap:8px"><div style="flex:1;min-width:0"><b style="font-size:.86rem">${esc(r.disp)}</b><div class="sub">${r.mi>=0?'✅ staat al in je lijst':'🆕 wordt toegevoegd'}${r.cat?' · '+(CATS.find(c=>c[0]===r.cat)||[0,r.cat,''])[2]+' '+esc(CN[r.cat]||r.cat):''}${r.known&&r.mi<0?' · 📚 uit catalogus':''}</div></div><input type="number" step="0.1" min="0" value="${r.pct||''}" placeholder="%" style="width:72px" oninput="imp.rows[${i}].pct=parseFloat(this.value)||0;impTot()"><span class="sub">%</span><button class="x" onclick="impDrop(${i})">✕</button></div></div>`).join('')+
 impMetaHTML()+`<div class="sub" id="impTot" style="margin-top:8px">Totaal ${tot.toFixed(2)}% aroma · ${nw} nieuw voor je lijst${imp.rows.some(r=>!r.pct)?' · <b>vul de ontbrekende percentages in</b>':''}${imp.skipped.length?' · '+imp.skipped.length+' regels genegeerd':''}</div>`+
 `<button class="b1" style="margin-top:10px;width:100%" onclick="impApply('calc')">Laad in calculator</button><div class="g2" style="margin-top:8px"><button class="b2" onclick="impApply('save')">💾 Opslaan als recept</button><button class="b2" onclick="impApply('add')">➕ Alleen aroma's toevoegen</button></div>`}
function impTot(){const el=$('impTot');if(!el||!imp)return;const tot=imp.rows.reduce((a,r)=>a+(+r.pct||0),0);el.innerHTML=`Totaal ${tot.toFixed(2)}% aroma · ${imp.rows.filter(r=>r.mi<0).length} nieuw voor je lijst`}
function impDrop(i){imp.rows.splice(i,1);impShow()}
function impClear(){$('impIn').value='';imp=null;$('impOut').innerHTML=''}
async function impPaste(){try{const t=await navigator.clipboard.readText();if(!t)return toast('Klembord is leeg');$('impIn').value=t;impGo()}catch(e){toast('Klembord lezen mislukt: plak de tekst zelf in het vak')}}
function impApply(mode){
 if(!imp||!imp.rows.length)return;
 undoPush(mode==='add'?'Aroma\'s toegevoegd':'Recept geïmporteerd');let added=0;
 imp.rows.forEach(r=>{let it=r.mi>=0?inventory[r.mi]:invFind2(r.v,r.k)>=0?inventory[invFind2(r.v,r.k)]:null;
  if(!it){it={id:Date.now()+added,name:r.disp,ml:0,size:0,price:0,wish:true};if(r.cat)it.cat=r.cat;if(r.addT){it.kind='add';it.addType=r.addT}if(r.dil){it.dil=r.dil;if(r.carrier)it.carrier=r.carrier}inventory.push(it);added++}
  r.name=it.name});
 store('vape_inv_master',inventory);
 const nm=(imp.name||'').trim()||'Geïmporteerd recept';
 if(mode==='add'){renderInventory();renderFlavors();toast('➕ '+added+' nieuwe aroma\'s in je lijst')}
 else if(mode==='save'){const rec={id:Date.now(),name:nm,targetMl:num('targetMl',60),targetNic:imp.mg!=null?imp.mg:num('targetNic',3),targetVg:imp.vg!=null?imp.vg:num('targetVg',70),nicType:'freebase',flavors:imp.rows.map(r=>({name:r.name,pct:+r.pct||0})),blend:[],...(imp.keep&&imp.meta?imp.meta:{})};saved.push(rec);store('vape_saved_recipes',saved);renderInventory();renderSaved();checkBadges();toast('💾 "'+nm+'" opgeslagen, '+added+' nieuwe aroma\'s')}
 else{recMeta=imp.keep&&imp.meta?imp.meta:null;$('recipeName').value=nm;if(imp.mg!=null)$('targetNic').value=imp.mg;if(imp.vg!=null)$('targetVg').value=imp.vg;flavors=imp.rows.map(r=>({name:r.name,pct:+r.pct||0}));renderInventory();renderFlavors();switchTab('calc');calculate();toast('📥 Geladen: '+nm+(added?' · '+added+' nieuwe aroma\'s':''))}
 imp=null;$('impIn').value='';$('impOut').innerHTML=''}

/* --- catalogus --- */
function catRender(){if(!$('catBox'))return;
 const el=$('catBox');if(!el)return;const L=catData(),q=akey(catQ),vs=[...new Set(L.map(e=>e.v))];
 const have=new Set(inventory.map(i=>{const s=vSplit(i.name);return s.v+'|'+akey(s.n)}));
 const f=L.map((e,i)=>({e,i})).filter(({e})=>(!catV||e.v===catV)&&(!q||akey(e.d).includes(q)));
 el.innerHTML=`<input id="catQ" value="${esc(catQ)}" placeholder="🔍 Zoek in ${L.length} aroma's…" oninput="catQ=this.value;catRender();$('catQ').focus()" style="margin-bottom:8px"><div class="chips">${['',...vs].map(v=>`<span class="chip${catV===v?' on':''}" onclick="catV='${v}';catRender()">${v?VD[v]:'Alle'}</span>`).join('')}</div><div class="sub" style="margin:8px 0">${f.length} resultaten${f.length>40?' (eerste 40)':''}</div>`+
 f.slice(0,40).map(({e,i})=>{const h=have.has(e.v+'|'+e.k);return`<div class="it"><div style="min-width:0"><b style="font-size:.84rem">${esc(e.d)}</b><div class="sub">${(CATS.find(c=>c[0]===e.c)||[0,e.c,''])[2]} ${esc(CN[e.c]||e.c)}${e.a?' · 🧂 '+ADDT[e.a]:''}</div></div>${h?'<span class="sub">✅</span>':`<button class="b2 sm" onclick="catAdd(${i})">➕</button>`}</div>`}).join('')}
function catAdd(i){const e=catData()[i];if(!e)return;if(invFind2(e.v==='X'?'':e.v,e.k)>=0)return toast('Staat al in je lijst');undoPush('Aroma toegevoegd');inventory.push({id:Date.now(),name:e.d,ml:0,size:0,price:0,wish:true,cat:e.c,...(e.a?{kind:'add',addType:e.a}:{})});store('vape_inv_master',inventory);renderInventory();renderFlavors();catRender();toast('➕ '+e.d)}
dlFill();


/* ===== v5.5.6: aroma's en catalogus in één lijst ===== */
var invQ='',catLim=60,invQTm=0;
function catRows(q,v,lim){const L=catData(),k=akey(q),have=new Set(inventory.map(i=>{const s=vSplit(i.name);return s.v+'|'+akey(s.n)}));
 const f=[];for(let i=0;i<L.length;i++){const e=L[i];if(have.has(e.v+'|'+e.k))continue;if(v&&e.v!==v)continue;if(k&&!akey(e.d).includes(k))continue;f.push([e,i])}
 return{n:f.length,html:f.slice(0,lim).map(([e,i])=>`<div class="it" style="opacity:.78"><div style="min-width:0"><b style="font-size:.84rem">${esc(e.d)}</b><div class="sub">📚 catalogus · ${(CATS.find(c=>c[0]===e.c)||[0,e.c,''])[2]} ${esc(CN[e.c]||e.c)}${e.a?' · 🧂 '+ADDT[e.a]:''}</div></div><button class="b2 sm" onclick="catAdd(${i})">➕ Wishlist</button></div>`).join('')}}
function catListHTML(){const L=catData(),vs=[...new Set(L.map(e=>e.v))],r=catRows(invQ,catV,catLim);
 return`<div class="chips" style="margin-bottom:8px">${['',...vs].map(v=>`<span class="chip${catV===v?' on':''}" onclick="catV='${v}';catLim=60;renderInventory()">${v?VD[v]:'Alle'}</span>`).join('')}</div><div class="sub" style="margin:6px 0">📚 ${r.n} catalogus-aroma's die nog niet in je lijst staan${r.n>catLim?' (eerste '+catLim+')':''}</div>`+r.html+(r.n>catLim?`<button class="b2" style="width:100%;margin-top:8px" onclick="catLim+=60;renderInventory()">Toon meer (${r.n-catLim} resterend)</button>`:'')}
function invSearchInit(){if($('invQ'))return;$('invF').insertAdjacentHTML('afterend','<input id="invQ" placeholder="🔍 Zoek in je aroma\'s en de catalogus…" autocomplete="off" style="margin-bottom:8px">');
 $('invQ').addEventListener('input',e=>{clearTimeout(invQTm);invQTm=setTimeout(()=>{invQ=e.target.value;invLim=100;catLim=60;renderInventory()},200)})}

/* ===== v5.6.2: locatie (kamer en koffer) ===== */
var roomF='',caseF='',roomLF='',caseLF='',locInit=0;
const locOf=o=>[o.room,o.case].filter(Boolean).join(' › ');
function locVals(k){return[...new Set(inventory.concat(liquids).map(x=>x[k]).filter(Boolean))].sort((a,b)=>String(a).localeCompare(String(b),'nl'))}
function locDL(){let d=$('dlLoc');if(!d){document.body.insertAdjacentHTML('beforeend','<div id="dlLoc"></div>');d=$('dlLoc')}
 const o=k=>locVals(k).map(v=>'<option value="'+esc(v)+'">').join('');d.innerHTML='<datalist id="dlRoom">'+o('room')+'</datalist><datalist id="dlCase">'+o('case')+'</datalist>'}
function locSel(kind){const a=kind==='inv'?[roomF,caseF]:[roomLF,caseLF],fn=kind==='inv'?'setLocF':'setLocLF',R=locVals('room'),C=locVals('case');if(!R.length&&!C.length)return'';
 const sel=(k,lbl,L,cur)=>L.length?`<select style="width:auto;margin-left:6px" onchange="${fn}('${k}',this.value)"><option value="">${lbl}</option>${L.map(x=>`<option value="${esc(x)}"${cur===x?' selected':''}>${esc(x)}</option>`).join('')}</select>`:'';
 return sel('room','Alle kamers',R,a[0])+sel('case','Alle koffers',C,a[1])}
function setLocF(k,v){if(k==='room')roomF=v;else caseF=v;invLim=100;renderInventory()}
function setLocLF(k,v){if(k==='room')roomLF=v;else caseLF=v;renderLiquids()}
function setLiqLoc(i,k,v){const l=liquids[i];if(!l)return;v=String(v).trim();if(v)l[k]=v;else delete l[k];svLiq();renderLiquids()}
function liqLocHTML(l,i){return`<div style="flex-basis:100%;display:flex;gap:6px;margin-top:8px"><input list="dlRoom" placeholder="📍 Kamer" value="${esc(l.room||'')}" onchange="setLiqLoc(${i},'room',this.value)" style="flex:1;min-width:0"><input list="dlCase" placeholder="🧳 Koffer" value="${esc(l.case||'')}" onchange="setLiqLoc(${i},'case',this.value)" style="flex:1;min-width:0"></div>`}
function invLocHTML(it,i){return`<div class="fg"><label>Kamer</label><input type="text" list="dlRoom" value="${esc(it.room||'')}" onchange="setInvX(${i},'room',this.value)"></div><div class="fg"><label>Koffer</label><input type="text" list="dlCase" value="${esc(it.case||'')}" onchange="setInvX(${i},'case',this.value)"></div>`}

/* ===== v5.7: locatie-overzicht, bulkacties, ontdubbelen, alternatieven, mixlijst, proefmomenten, radar, dampnotities, zoekfilters, kosten ===== */
var selMode=false,selSet=new Set(),altI=-1,vpI=-1,tmEd=-1,radI=-1,srType='',srMin=0,srRoom='',CM=new Map(),LOCL=[],DUP={a:[],r:[]},CK={u:'ml',d:{},st:[],done:false,wl:null};
const rate1=n=>{const a=steep.filter(b=>b.name===n&&b.rating>0);return a.length?a.reduce((s,b)=>s+b.rating,0)/a.length:0};
function printHTML(html,txt){let st=$('pgStyle');if(!st){st=document.createElement('style');st.id='pgStyle';document.head.appendChild(st)}st.textContent='@page{size:A4;margin:14mm}';let pa=$('pa');if(!pa){pa=document.createElement('div');pa.id='pa';document.body.appendChild(pa)}pa.innerHTML=html;try{window.print()}catch{copy(txt,'Printen niet beschikbaar: tekst gekopieerd')}}

/* --- locatie-overzicht en pakbon (2, 3) --- */
const NOROOM='(geen kamer)',NOCASE='(geen koffer)';
const aVal=it=>{const pm=it.fl&&it.fl.length?it.fl.reduce((s,b)=>s+(+b.price||0),0)/Math.max(1,it.fl.reduce((s,b)=>s+(+b.size||0),0)):(it.price&&it.size?it.price/it.size:0);return(it.ml||0)*pm};
function locItems(r,c,kind){const src=kind==='a'?inventory:liquids;return src.filter(x=>(x.room||NOROOM)===r&&(c===null||(x.case||NOCASE)===c))}
function locStat(r,c){const A=locItems(r,c,'a'),L=locItems(r,c,'l');return{A,L,aMl:A.reduce((s,x)=>s+(x.ml||0),0),aV:A.reduce((s,x)=>s+aVal(x),0),lMl:L.reduce((s,x)=>s+(x.ml||0),0)}}
function locRender(){const el=$('locBox');if(!el)return;const any=inventory.some(x=>x.room||x.case)||liquids.some(x=>x.room||x.case);
 if(!any){el.innerHTML='<p class="note">Vul bij je aroma\'s (✎) en liquids een kamer en koffer in. Hier verschijnt dan een overzicht per kamer en koffer, met totalen en een afdrukbare inhoudslijst.</p>';return}
 const T={};inventory.concat(liquids).forEach(x=>{const r=x.room||NOROOM,c=x.case||NOCASE;(T[r]=T[r]||{})[c]=1});LOCL=[];
 const fm=(n,d=0)=>(+n).toFixed(d),line=s=>`${s.A.length} aroma's · ${fm(s.aMl)} ml · €${fm(s.aV,2)}${s.L.length?` · ${s.L.length} liquids · ${fm(s.lMl)} ml`:''}`;
 const btn=i=>`<button class="b2 sm" onclick="locShow(${i})" title="Toon in de lijst">🔎</button><button class="b2 sm" onclick="locPack(${i})" title="Pakbon afdrukken">🖨️</button><button class="b2 sm" onclick="locCopy(${i})" title="Kopieer inhoudslijst">📋</button>`;
 el.innerHTML=Object.keys(T).sort((a,b)=>a===NOROOM?1:b===NOROOM?-1:a.localeCompare(b,'nl')).map(r=>{const ri=LOCL.push({r,c:null})-1,rs=locStat(r,null);
  return`<div class="it" style="flex-wrap:wrap;background:rgba(255,255,255,.04)"><div style="flex:1;min-width:0"><b>📍 ${esc(r)}</b><div class="sub">${line(rs)}</div></div><div style="display:flex;gap:5px">${btn(ri)}</div></div>`+
  Object.keys(T[r]).sort((a,b)=>a===NOCASE?1:b===NOCASE?-1:a.localeCompare(b,'nl')).map(c=>{const ci=LOCL.push({r,c})-1,cs=locStat(r,c);return`<div class="it" style="margin-left:14px"><div style="flex:1;min-width:0"><b style="font-size:.86rem">🧳 ${esc(c)}</b><div class="sub">${line(cs)}</div></div><div style="display:flex;gap:5px">${btn(ci)}</div></div>`}).join('')}).join('')}
function locShow(i){const x=LOCL[i];if(!x)return;roomF=x.r===NOROOM?'':x.r;caseF=x.c===null||x.c===NOCASE?'':x.c;invFilter='all';invQ='';if($('invQ'))$('invQ').value='';invLim=100;renderInventory();$('inv').scrollIntoView({behavior:'smooth',block:'start'});toast('🔎 Gefilterd op '+(x.c===null?x.r:x.r+' › '+x.c))}
function packData(i){const x=LOCL[i];if(!x)return null;const s=locStat(x.r,x.c),nm=(a,b)=>String(a.name).localeCompare(String(b.name),'nl');return{title:x.c===null?x.r:x.r+' › '+x.c,A:s.A.slice().sort(nm),L:s.L.slice().sort(nm),s}}
function packText(d){return`Inhoud: ${d.title} (${new Date().toLocaleDateString('nl-BE')})\n\nAROMA'S (${d.A.length}, ${d.s.aMl.toFixed(0)} ml)\n`+d.A.map(a=>`☐ ${a.name} · ${(+a.ml||0).toFixed(1)} ml${a.fl&&a.fl.length>1?' · '+a.fl.length+' flesjes':''}`).join('\n')+(d.L.length?`\n\nLIQUIDS (${d.L.length}, ${d.s.lMl.toFixed(0)} ml)\n`+d.L.map(l=>`☐ ${l.name} · ${(+l.ml||0).toFixed(0)} ml · ${l.nic} mg`).join('\n'):'')}
function locCopy(i){const d=packData(i);if(d)copy(packText(d),'📋 Inhoudslijst gekopieerd')}
function locPack(i){const d=packData(i);if(!d)return;const td='style="padding:3px 6px;border-bottom:1px solid #ccc;text-align:left"',th='style="padding:3px 6px;border-bottom:2px solid #000;text-align:left"';
 const html=`<div style="color:#000;background:#fff;font-family:system-ui,sans-serif;font-size:11pt"><h2 style="margin:0 0 4px">Inhoud: ${esc(d.title)}</h2><div style="color:#555;margin-bottom:10px">${new Date().toLocaleDateString('nl-BE')} · ${d.A.length} aroma's · ${d.s.aMl.toFixed(0)} ml · €${d.s.aV.toFixed(2)}${d.L.length?` · ${d.L.length} liquids`:''}</div>`+
  (d.A.length?`<table style="border-collapse:collapse;width:100%;margin-bottom:14px"><tr><th ${th}>✓</th><th ${th}>Aroma</th><th ${th}>ml</th><th ${th}>Flesjes</th></tr>${d.A.map(a=>`<tr><td ${td}>☐</td><td ${td}>${esc(a.name)}</td><td ${td}>${(+a.ml||0).toFixed(1)}</td><td ${td}>${a.fl&&a.fl.length>1?a.fl.length:''}</td></tr>`).join('')}</table>`:'')+
  (d.L.length?`<table style="border-collapse:collapse;width:100%"><tr><th ${th}>✓</th><th ${th}>Liquid</th><th ${th}>ml</th><th ${th}>mg</th></tr>${d.L.map(l=>`<tr><td ${td}>☐</td><td ${td}>${esc(l.name)}</td><td ${td}>${(+l.ml||0).toFixed(0)}</td><td ${td}>${l.nic}</td></tr>`).join('')}</table>`:'')+`</div>`;
 printHTML(html,packText(d))}

/* --- selecteren en bulk bewerken (5, 6) --- */
function selToggle(){selMode=!selMode;selSet.clear();const b=$('selBar');if(b)delete b.dataset.m;renderInventory()}
function selTog(i,on){on?selSet.add(i):selSet.delete(i);selCnt()}
function selAll(){inventory.forEach((it,i)=>{if(invOk(it))selSet.add(i)});renderInventory()}
function selNone(){selSet.clear();renderInventory()}
function selCnt(){const e=$('selN'),p=$('selPanel');if(e)e.textContent=selSet.size+' gekozen';if(p)p.style.display=selSet.size?'block':'none'}
function selRender(){const q=$('invQ');if(!q)return;let b=$('selBar');if(!b){q.insertAdjacentHTML('afterend','<div id="selBar"></div>');b=$('selBar')}
 if(invFilter==='cat'){b.innerHTML='';delete b.dataset.m;return}
 if(b.dataset.m!==String(selMode)){b.dataset.m=String(selMode);
  b.innerHTML=selMode?`<div class="chips" style="margin-bottom:8px"><span class="chip on" onclick="selToggle()">☑️ Selecteren aan</span><span class="chip" onclick="selAll()">Alles in dit filter</span><span class="chip" onclick="selNone()">Geen</span><b class="sub" id="selN" style="align-self:center"></b></div><div id="selPanel" style="display:none;padding:10px;background:var(--in);border:1px solid var(--bd);border-radius:12px;margin-bottom:10px"><div class="sub" style="margin-bottom:6px"><b>✏️ Wijzig alle gekozen items</b> (leeg = ongewijzigd, <b>-</b> = wissen)</div><div class="g2"><div class="fg"><label>Kamer</label><input id="sbRoom" list="dlRoom" placeholder="bijv. Zolder"></div><div class="fg"><label>Koffer</label><input id="sbCase" list="dlCase" placeholder="bijv. Koffer 2"></div><div class="fg"><label>Merk</label><input id="sbBrand" placeholder="bijv. TPA"></div><div class="fg"><label>Categorie</label><select id="sbCat"><option value="">Ongewijzigd</option><option value="-">Automatisch (wissen)</option>${CATS.map(([k,n])=>`<option value="${k}">${n}</option>`).join('')}</select></div><div class="fg"><label>Soort</label><select id="sbKind"><option value="">Ongewijzigd</option><option value="aroma">Aroma</option><option value="add">Additief</option></select></div></div><button class="b1" style="width:100%" onclick="selApply()">✅ Toepassen op de gekozen items</button><button class="b2" style="width:100%;margin-top:6px" onclick="gFill([...selSet])">🤖 Vul lege gegevens aan met Gemini (max 25)</button></div>`:`<div class="chips" style="margin-bottom:8px"><span class="chip" onclick="selToggle()">☑️ Selecteren</span></div>`}
 selCnt()}
function selApply(){if(!selSet.size)return;undoPush('Bulk bewerking');const g=id=>($(id).value||'').trim(),R=g('sbRoom'),C=g('sbCase'),B=g('sbBrand'),T=$('sbCat').value,K=$('sbKind').value;let n=0;
 const set=(it,k,v)=>{if(v==='')return;if(v==='-')delete it[k];else it[k]=v};
 [...selSet].forEach(i=>{const it=inventory[i];if(!it)return;set(it,'room',R);set(it,'case',C);set(it,'brand',B);set(it,'cat',T);
  if(K==='add'){it.kind='add';if(!it.addType)it.addType=addGuess(it.name)||'overig'}else if(K==='aroma'){delete it.kind;delete it.addType}n++});
 store('vape_inv_master',inventory);renderInventory();renderFlavors();toast('✅ '+n+' items aangepast')}

/* --- dubbelen opsporen (37) --- */
function dupClusters(){const G={};inventory.forEach(it=>{const s=vSplit(it.name),k=akey(s.n||it.name);(G[k]=G[k]||[]).push({it,v:String(s.v||'').toLowerCase()})});const out=[];
 Object.values(G).forEach(g=>{if(g.length<2)return;const vs=[...new Set(g.map(x=>x.v).filter(Boolean))],C={};g.forEach(x=>{const key=x.v||(vs.length===1?vs[0]:'');(C[key]=C[key]||[]).push(x.it)});Object.values(C).forEach(c=>{if(c.length>1)out.push(c)})});return out}
function dupRecipes(){const seen=new Set(),out=[],add=c=>{if(c.length<2)return;const k=c.map(r=>saved.indexOf(r)).sort().join(',');if(seen.has(k))return;seen.add(k);out.push(c)};
 const N={},S={};saved.forEach(r=>{(N[akey(r.name)]=N[akey(r.name)]||[]).push(r);const f=(r.flavors||[]).filter(x=>x.name&&+x.pct>0);if(f.length>=2){const k=f.map(x=>akey(x.name)+'='+(+x.pct)).sort().join('|');(S[k]=S[k]||[]).push(r)}});
 Object.values(N).forEach(add);Object.values(S).forEach(add);return out}
function dupScan(){DUP={a:dupClusters(),r:dupRecipes()};dupRender()}
function dupRender(){const el=$('dupOut');if(!el)return;if(!DUP.a.length&&!DUP.r.length){el.innerHTML='<p class="note">✅ Geen dubbelen gevonden.</p>';return}
 const ia=(it)=>`${(+it.ml||0).toFixed(1)} ml${it.brand?' · '+esc(it.brand):''}${it.room||it.case?' · 📍 '+esc(locOf(it)):''}`;
 el.innerHTML=(DUP.a.length?`<div class="sub" style="margin:6px 0"><b>🌿 Aroma's (${DUP.a.length} groepen)</b> · kies welke je bewaart; hoeveelheden en ontbrekende gegevens worden samengevoegd</div>`+DUP.a.map((c,ci)=>`<div class="it" style="display:block">${c.map((it,ki)=>`<div style="display:flex;gap:8px;align-items:center;padding:3px 0"><div style="flex:1;min-width:0"><b style="font-size:.84rem">${esc(it.name)}</b><div class="sub">${ia(it)}</div></div><button class="b2 sm" onclick="dupMerge(${ci},${ki})">Bewaar deze</button></div>`).join('')}</div>`).join(''):'')+
 (DUP.r.length?`<div class="sub" style="margin:12px 0 6px"><b>📖 Recepten (${DUP.r.length} groepen)</b> · zelfde naam of zelfde aroma's en percentages; de andere worden verwijderd</div>`+DUP.r.map((c,ci)=>`<div class="it" style="display:block">${c.map((r,ki)=>`<div style="display:flex;gap:8px;align-items:center;padding:3px 0"><div style="flex:1;min-width:0"><b style="font-size:.84rem">${r.fav?'⭐ ':''}${esc(r.name)}</b><div class="sub">${(r.flavors||[]).length} aroma's · ${r.targetNic}mg · ${r.targetVg}VG${r.desc?' · met omschrijving':''}</div></div><button class="b2 sm" onclick="dupKeepRec(${ci},${ki})">Bewaar deze</button></div>`).join('')}</div>`).join(''):'')}
function renameAroma(o,n){if(String(o).toLowerCase()===String(n).toLowerCase())return;const re=f=>{if(f&&String(f.name).toLowerCase()===String(o).toLowerCase())f.name=n};
 saved.forEach(r=>(r.flavors||[]).forEach(re));log.forEach(l=>l.r&&(l.r.flavors||[]).forEach(re));liquids.forEach(l=>(l.flavors||[]).forEach(re));flavors.forEach(re)}
function dupMerge(ci,ki){const c=DUP.a[ci];if(!c)return;const keep=c[ki],others=c.filter(x=>x!==keep);undoPush('Aroma\'s samengevoegd');
 if(c.some(x=>x.fl&&x.fl.length)){try{c.forEach(x=>{if(!(x.fl&&x.fl.length))invToFl(x)})}catch{}}
 others.forEach(o=>{Object.keys(o).forEach(k=>{if(k==='id'||k==='ml'||k==='fl'||k==='name'||k==='wish')return;if(keep[k]==null||keep[k]==='')keep[k]=o[k]});
  if(o.fl&&o.fl.length)keep.fl=(keep.fl||[]).concat(o.fl);else keep.ml=(+keep.ml||0)+(+o.ml||0);if(keep.wish&&!o.wish)delete keep.wish;renameAroma(o.name,keep.name)});
 if(keep.fl&&keep.fl.length){try{invSync(keep)}catch{}}
 inventory=inventory.filter(x=>!others.includes(x));selSet.clear();store('vape_saved_recipes',saved);store('vape_log',log);store('vape_liquids',liquids);store('vape_inv_master',inventory);
 renderInventory();renderFlavors();renderSaved();DUP.a=dupClusters();dupRender();toast('🧹 Samengevoegd tot "'+keep.name+'"')}
function dupKeepRec(ci,ki){const c=DUP.r[ci];if(!c)return;const keep=c[ki];undoPush('Dubbele recepten verwijderd');saved=saved.filter(r=>r===keep||!c.includes(r));store('vape_saved_recipes',saved);renderSaved();DUP.r=dupRecipes();dupRender();toast('🧹 Dubbele recepten verwijderd')}

/* --- alternatief aroma (11) --- */
function altCore(prof,excl,add){if(!prof)return[];const ks=CATS.map(c=>c[0]),nrm=v=>Math.sqrt(ks.reduce((s,k)=>s+((v[k]||0)**2),0))||1,na=nrm(prof);
 return inventory.filter(x=>x!==excl&&(+x.ml||0)>thr(x)&&!x.wish&&!!(x.kind==='add')===!!add).map(x=>{const p=catOf(x.name);if(!p)return null;const sim=ks.reduce((s,k)=>s+(prof[k]||0)*(p[k]||0),0)/(na*nrm(p));return{x,sim:sim+(excl&&brandOf(x)&&brandOf(x)===brandOf(excl)?.04:0)+(+x.rate>=4?.03:0)}}).filter(o=>o&&o.sim>=.6).sort((a,b)=>b.sim-a.sim).slice(0,5)}
function altPanel(it,i){const a=altCore(catOf(it.name),it,it.kind==='add');return`<div style="margin-top:6px;padding:8px;background:var(--in);border:1px solid var(--bd);border-radius:12px"><div class="sub" style="margin-bottom:4px"><b>🔁 Alternatieven uit je voorraad</b> · vuistregel op smaakcategorie, proef eerst</div><div id="gAltOut-${i}"></div><button class="b2 sm" style="margin:4px 0" onclick="gAlt(${i})">🤖 Vraag Gemini</button>${a.length?a.map(o=>`<div class="sub">• ${esc(o.x.name)} · ${(+o.x.ml).toFixed(0)} ml · ${Math.round(Math.min(1,o.sim)*100)}% gelijkenis${o.x.room||o.x.case?' · 📍 '+esc(locOf(o.x)):''}</div>`).join(''):'<div class="sub">Geen duidelijk alternatief gevonden (of het aroma is niet herkend: stel een categorie in via ✎).</div>'}</div>`}
function altHint(name){try{const a=altCore(catOf(name),findInv(name),false).slice(0,2);return a.length?' (↔ '+a.map(o=>esc(o.x.name)).join(', ')+')':''}catch{return''}}

/* --- mixlijst met afvinken (16) en gewogen waarde (17) --- */
function ckOpen(){const st=mixList();if(!st.length)return toast('⚠️ Er is niets te mixen: vul eerst een recept in');CK.st=st;CK.d={};CK.done=false;let o=$('chkOv');if(!o){document.body.insertAdjacentHTML('beforeend','<div id="chkOv" class="ov"></div>');o=$('chkOv')}o.classList.add('on');document.body.style.overflow='hidden';try{navigator.wakeLock?.request('screen').then(w=>CK.wl=w).catch(()=>{})}catch{}ckRender()}
function ckClose(){const o=$('chkOv');if(o)o.classList.remove('on');document.body.style.overflow='';try{CK.wl&&CK.wl.release()}catch{}CK.wl=null}
function ckUnit(u){CK.u=u;ckRender()}
function ckTog(i,on){CK.d[i]=on;ckRender()}
function ckRender(){const st=CK.st,n=st.filter((_,i)=>CK.d[i]).length,fmt=x=>CK.u==='g'?(x.ml*x.d).toFixed(2)+' g':CK.u==='d'?Math.round(x.ml*DPM())+' druppels':x.ml.toFixed(2)+' ml',c=calc();
 $('chkOv').innerHTML=`<div style="max-width:560px;width:100%;margin:0 auto;display:flex;flex-direction:column;gap:10px;min-height:0;flex:1"><div style="display:flex;align-items:center;gap:10px"><button class="x" onclick="ckClose()" aria-label="Sluiten">✕</button><b style="flex:1">📋 Mixlijst · ${n}/${st.length}</b><div class="tg"><button class="${CK.u==='ml'?'fb':''}" onclick="ckUnit('ml')">ml</button><button class="${CK.u==='g'?'salt':''}" onclick="ckUnit('g')">gram</button><button class="${CK.u==='d'?'salt':''}" onclick="ckUnit('d')">💧</button></div></div><div class="sub">${esc($('recipeName').value)} · ${c.ml} ml · ${c.vg}VG/${c.pg}PG · ${c.nic} mg/ml · scherm blijft aan</div><div style="height:6px;border-radius:4px;background:var(--bd)"><i style="display:block;height:100%;width:${(n/Math.max(1,st.length)*100).toFixed(0)}%;background:var(--ok);border-radius:4px"></i></div><div style="overflow:auto;flex:1;display:flex;flex-direction:column;gap:8px">${st.map((x,i)=>`<label class="it" style="cursor:pointer;gap:12px;${CK.d[i]?'opacity:.5;text-decoration:line-through':''}"><input type="checkbox" ${CK.d[i]?'checked':''} onchange="ckTog(${i},this.checked)" style="width:26px;height:26px;flex:none"><span style="flex:1;min-width:0;color:${x.col}"><b>${esc(x.name)}</b></span><b style="font-size:1.05rem;white-space:nowrap">${fmt(x)}</b></label>`).join('')}</div>${n===st.length&&st.length?`<button class="b1" onclick="ckFinish()">📉 Trek voorraad af &amp; sla batch op</button>`:''}</div>`}
function ckFinish(){if(CK.done)return;CK.done=true;deductInventory();ckClose()}
function labWeigh(v){const x=LB.steps[LB.i],e=$('lwgR');if(!x||!e)return;v=parseFloat(String(v).replace(',','.'));if(isNaN(v)){e.textContent='';return}const d=v-x.cumG,tol=Math.max(scRes,x.g*.02);e.style.color=Math.abs(d)<=tol?'var(--ok)':'var(--am)';e.textContent=Math.abs(d)<=tol?'✓ goed':d>0?'+'+d.toFixed(2)+' g te veel':'nog '+(-d).toFixed(2)+' g'}

/* --- proefmomenten met grafiek (23) --- */
function tmChart(b){const T=b.tm.slice().sort((p,q)=>p.d-q.d),mx=Math.max(b.days||7,...T.map(x=>x.d),1),W=300,H=112,L=24,B=18,px=d=>L+(W-L-10)*d/mx,py=r=>8+(H-8-B)*(5-r)/4;
 return`<svg viewBox="0 0 ${W} ${H}" style="width:100%;max-width:340px;display:block"><title>Smaakontwikkeling</title>`+[1,2,3,4,5].map(r=>`<line x1="${L}" x2="${W-10}" y1="${py(r).toFixed(1)}" y2="${py(r).toFixed(1)}" style="stroke:var(--bd)"/><text x="${L-6}" y="${(py(r)+3).toFixed(1)}" font-size="9" text-anchor="end" style="fill:var(--mu)">${r}</text>`).join('')+
 (b.days?`<line x1="${px(b.days).toFixed(1)}" x2="${px(b.days).toFixed(1)}" y1="8" y2="${H-B}" stroke-dasharray="3 3" style="stroke:var(--ok)"/><text x="${px(b.days).toFixed(1)}" y="${H-5}" font-size="9" text-anchor="middle" style="fill:var(--ok)">klaar</text>`:'')+
 `<polyline points="${T.map(x=>px(x.d).toFixed(1)+','+py(x.r).toFixed(1)).join(' ')}" fill="none" stroke-width="2" style="stroke:var(--ac)"/>`+T.map(x=>`<circle cx="${px(x.d).toFixed(1)}" cy="${py(x.r).toFixed(1)}" r="4" style="fill:var(--ac)"/>`).join('')+'</svg>'}
const tmSumH=b=>b.tm&&b.tm.length?`<div style="margin-top:6px">${tmChart(b)}</div>`:'';
function tmPanel(b,i){b.tm=b.tm||[];const d=Math.max(0,Math.round((Date.now()-(b.start||b.id))/864e5*10)/10);
 return`<div style="margin-top:8px;padding:10px;background:var(--in);border:1px solid var(--bd);border-radius:12px"><div class="sub" style="margin-bottom:6px"><b>🥄 Proefmoment toevoegen</b> · de grafiek toont hoe de smaak zich ontwikkelt</div><div class="g3"><div class="fg"><label>Dag</label><input id="tmD" type="number" step="0.5" min="0" value="${d}"></div><div class="fg"><label>Score</label><select id="tmR">${[5,4,3,2,1].map(r=>`<option value="${r}">${'★'.repeat(r)}</option>`).join('')}</select></div><div class="fg"><label>Notitie</label><input id="tmN" placeholder="bijv. romiger"></div></div><button class="b2" style="width:100%;margin-bottom:8px" onclick="tmAdd(${i})">➕ Toevoegen</button>${b.tm.length?tmChart(b)+b.tm.map((x,k)=>({x,k})).sort((p,q)=>p.x.d-q.x.d).map(({x,k})=>`<div class="sub" style="display:flex;gap:6px;align-items:center">dag ${x.d} · <span style="color:var(--am)">${'★'.repeat(x.r)}</span> ${esc(x.n||'')}<button class="x" style="margin-left:auto" onclick="tmDel(${i},${k})">✕</button></div>`).join(''):''}</div>`}
function tmAdd(i){const b=steep[i];if(!b)return;b.tm=b.tm||[];const d=parseFloat($('tmD').value),r=+$('tmR').value;if(isNaN(d))return;b.tm.push({t:Date.now(),d,r,n:($('tmN').value||'').trim()});b.rating=r;store('vape_steep_master',steep);renderSteep();checkBadges();toast('🥄 Proefmoment bewaard')}
function tmDel(i,k){const b=steep[i];if(!b||!b.tm)return;b.tm.splice(k,1);store('vape_steep_master',steep);renderSteep()}
const tmTog=i=>{tmEd=tmEd===i?-1:i;renderSteep()};

/* --- radar per recept en favorietenprofiel (25) --- */
function radSVG(p){const R=RAD.R,cx=RAD.cx,cy=RAD.cy,mx=Math.max(...CATS.map(([k])=>p[k]||0),.0001),poly=r=>CATS.map((_,i)=>radPt(i,r).map(v=>v.toFixed(1)).join(',')).join(' ');
 return`<svg viewBox="-40 0 380 262" style="width:100%;max-width:340px;display:block;margin:0 auto"><defs><linearGradient id="rg2" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="#22d3ee" stop-opacity=".55"/><stop offset="1" stop-color="#c084fc" stop-opacity=".55"/></linearGradient></defs>${[.25,.5,.75,1].map(f=>`<polygon points="${poly(R*f)}" fill="none" style="stroke:var(--bd)"/>`).join('')}${CATS.map((_,i)=>`<line x1="${cx}" y1="${cy}" x2="${radPt(i,R)[0].toFixed(1)}" y2="${radPt(i,R)[1].toFixed(1)}" style="stroke:var(--bd)"/>`).join('')}<polygon points="${CATS.map(([k],i)=>radPt(i,Math.max(3,R*(p[k]||0)/mx)).map(v=>v.toFixed(1)).join(',')).join(' ')}" fill="url(#rg2)" style="stroke:var(--ac)" stroke-width="2"/>${CATS.map(([k],i)=>{const q=radPt(i,R+18);return`<text x="${q[0].toFixed(1)}" y="${(q[1]+3).toFixed(1)}" font-size="10" text-anchor="middle" style="fill:var(--tx)">${esc(CN[k]||k)}</text>`}).join('')}</svg>`}
function radRecHTML(r){const p=catProfile(r.flavors||[]);return p?`<div class="it" style="display:block">${radSVG(p)}<div class="sub" style="text-align:center">🧭 ${esc(typer(p)||'')}</div></div>`:'<div class="it"><span class="sub">Geen herkenbare aroma\'s voor een profiel.</span></div>'}
function favProfile(){const F=saved.filter(r=>r.fav||rate1(r.name)>=4),s={};let n=0;F.forEach(r=>{const p=catProfile(r.flavors||[]);if(!p)return;n++;CATS.forEach(([k])=>s[k]=(s[k]||0)+p[k])});if(!n)return{n:0};CATS.forEach(([k])=>s[k]/=n);return{p:s,n}}
function favRad(){const el=$('favRad');if(!el)return;const f=favProfile();if(!f.n){el.innerHTML='<p class="note">Markeer recepten met ⭐ of geef steepbatches 4 of 5 sterren om je smaakprofiel te zien.</p>';return}
 const top=Object.entries(f.p).sort((a,b)=>b[1]-a[1]).slice(0,3).map(([k,v])=>`${CN[k]||k} ${Math.round(v*100)}%`).join(' · '),t=typer(f.p);
 el.innerHTML=`${radSVG(f.p)}<div class="sub" style="text-align:center">Gemiddelde van ${f.n} favoriete recepten · ${top}${t?' · '+esc(t):''}</div><button class="b2" style="margin-top:8px;width:100%" onclick="favSetTarget()">🎯 Gebruik als doelprofiel in de radar</button>`}
function favSetTarget(){const f=favProfile();if(!f.n)return;const mx=Math.max(...CATS.map(([k])=>f.p[k]),.0001);radT=CATS.map(([k])=>f.p[k]/mx);store('vape_radT',radT);try{drawRadar()}catch{}toast('🎯 Doelprofiel ingesteld')}

/* --- dampgedrag per liquid (26) --- */
const VPA=[['hit','Throat hit'],['dmp','Dampdikte'],['kel','Droge keel']];
function vpPanel(l,i){const v=l.vp||{};return`<div style="flex-basis:100%;margin-top:8px;padding:10px;background:var(--in);border:1px solid var(--bd);border-radius:12px"><div class="sub" style="margin-bottom:6px"><b>💨 Dampgedrag</b> (1 = laag, 5 = hoog; beweeg een schuif om te bewaren)</div>${VPA.map(([k,n])=>`<div style="display:flex;align-items:center;gap:8px;margin-bottom:6px"><span class="sub" style="width:110px">${n}</span><input type="range" min="1" max="5" step="1" value="${v[k]||3}" oninput="vpSet(${i},'${k}',this.value)" style="flex:1;padding:0"><b id="vp-${i}-${k}" style="width:18px;text-align:center">${v[k]||'–'}</b></div>`).join('')}<input type="text" placeholder="Notitie (bijv. droge keel bij hoge watt)" value="${esc(v.n||'')}" onchange="vpSet(${i},'n',this.value)"></div>`}
function vpSet(i,k,v){const l=liquids[i];if(!l)return;l.vp=l.vp||{};if(k==='n'){const t=String(v).trim();if(t)l.vp.n=t;else delete l.vp.n}else{l.vp[k]=+v;const e=$('vp-'+i+'-'+k);if(e)e.textContent=v}svLiq()}
const vpSum=l=>l.vp&&Object.keys(l.vp).length?`<div class="sub" style="flex-basis:100%">💨 ${VPA.filter(([k])=>l.vp[k]).map(([k,n])=>n.split(' ')[0]+' '+l.vp[k]).join(' · ')}${l.vp.n?' · '+esc(l.vp.n):''}</div>`:'';
const vpTog=i=>{vpI=vpI===i?-1:i;renderLiquids()};

/* --- zoeken met filters (44) --- */
function srFRender(){let f=$('srF');if(!f){$('srRes').insertAdjacentHTML('beforebegin','<div id="srF" class="chips" style="margin:6px 0"></div>');f=$('srF')}
 const T=[['','Alles'],['rec','📖 Recepten'],['inv','🌿 Aroma\'s'],['liq','🍶 Liquids'],['steep','⏳ Steep'],['log','🧾 Gemengd']],R=locVals('room');
 f.innerHTML=T.map(([k,l])=>`<span class="chip${srType===k?' on':''}" onclick="srSet('type','${k}')">${l}</span>`).join('')+`<span class="chip${srMin?' on':''}" onclick="srSet('min',${srMin?0:1})">⭐ Favoriet of ≥4</span>`+(R.length?`<select style="width:auto" onchange="srSet('room',this.value)"><option value="">Alle kamers</option>${R.map(x=>`<option value="${esc(x)}"${srRoom===x?' selected':''}>${esc(x)}</option>`).join('')}</select>`:'')}
function srSet(k,v){if(k==='type')srType=v;else if(k==='min')srMin=+v;else srRoom=v;srFRender();srRun($('srQ').value)}
const srAct=()=>!!(srType||srMin||srRoom);
function srX(go){const m=/srGo\('(\w+)',(\d+)\)/.exec(go||'');if(!m)return true;const t=m[1],i=+m[2];let o,good=false;
 if(t==='rec'){o=saved[i];good=!!(o&&(o.fav||rate1(o.name)>=4))}else if(t==='inv'){o=inventory[i];good=!!(o&&+o.rate>=4)}else if(t==='liq'){o=liquids[i];good=!!(o&&rate1(o.name)>=4)}else if(t==='steep'){o=steep[i];good=!!(o&&o.rating>=4)}else{o=log[i]&&log[i].r;good=!!(o&&rate1(o.name)>=4)}
 if(!o)return false;if(srMin&&!good)return false;if(srRoom&&!((t==='inv'||t==='liq')&&o.room===srRoom))return false;return true}

/* --- kosten per ml (47) --- */
function costMap(){const m=new Map();inventory.forEach(L=>{const k=String(L.name).toLowerCase().trim();if(!m.has(k))m.set(k,L.price&&L.size?L.price/L.size:0)});return m}
function costFast(r,m){const ml=r.targetMl||60,bm=num('nicBaseMg',20)||20,nicMl=ml*(r.targetNic||0)/bm,fl=r.flavors||[],flMl=fl.reduce((a,f)=>a+ml*(+f.pct||0)/100,0),rest=Math.max(0,ml-nicMl-flMl),v=(r.targetVg||0)/100;let c=nicMl*price.nic/10+rest*(v*price.vg+(1-v)*price.pg)/1000;fl.forEach(f=>{const pm=m.get(String(f.name).toLowerCase().trim());c+=ml*(+f.pct||0)/100*(pm||P.fl)});return c}
function costSub(r){try{const ml=r.targetMl||60,c=costFast(r,CM),pm=c/ml,sh=(+price.shop||0)/10;return`<div class="sub">💶 €${pm.toFixed(3)}/ml · €${c.toFixed(2)} per ${ml} ml${sh>0?` · ${pm<=sh?'<b style="color:var(--ok)">'+Math.round((1-pm/sh)*100)+'% goedkoper</b>':'<b style="color:var(--am)">'+Math.round((pm/sh-1)*100)+'% duurder</b>'} dan winkel (€${sh.toFixed(2)}/ml)`:' · stel bij Stats de winkelprijs in om te vergelijken'}</div>`}catch{return''}}
function savedSortInit(){if($('savedSort'))return;$('q').insertAdjacentHTML('afterend','<select id="savedSort" style="margin-bottom:12px" onchange="savedLim=50;renderSaved()"><option value="">Sorteer: favorieten eerst</option><option value="cost">Goedkoopste eerst (€/ml)</option><option value="costd">Duurste eerst (€/ml)</option><option value="rate">Beste score eerst</option><option value="name">Naam A–Z</option></select>')}
function savedCmp(){const m=($('savedSort')||{}).value||'',fav=x=>x.fav?1:0;
 if(m==='cost'||m==='costd'){const c=new Map();const g=r=>{if(!c.has(r))c.set(r,costFast(r,CM)/(r.targetMl||60));return c.get(r)};return m==='cost'?(a,b)=>g(a[0])-g(b[0]):(a,b)=>g(b[0])-g(a[0])}
 if(m==='rate'){const c=new Map(),g=r=>{if(!c.has(r))c.set(r,rate1(r.name));return c.get(r)};return(a,b)=>g(b[0])-g(a[0])||fav(b[0])-fav(a[0])}
 if(m==='name')return(a,b)=>String(a[0].name).localeCompare(String(b[0].name),'nl');
 return(a,b)=>fav(b[0])-fav(a[0])}

/* ===== v5.8: Gemini-assistent (tekstmodel) ===== */
var gBusy=false,GR={list:[],names:[]},gMode='review';
const G_SYS='Je helpt een hobbyist die zelf e-liquid mengt. Antwoord altijd in het Nederlands, kort en concreet. Gebruik alleen aroma-namen die ik expliciet opgeef wanneer ik dat vraag. Verzin geen cijfers: zeg dat je het niet zeker weet als dat zo is. Raad nooit aan om nicotine- of veiligheidsgrenzen te overschrijden en doe geen medische beweringen.';
function gErr(st,j){const m=(j&&j.error&&j.error.message)||'';if(st===400&&/api key/i.test(m))return'Je API-sleutel lijkt ongeldig.';if(st===401||st===403)return'Toegang geweigerd: controleer je API-sleutel en of de Gemini API aan staat.';if(st===404)return'Model niet gevonden: controleer het tekstmodel in de Gemini-assistent.';if(st===429)return'Limiet bereikt (te veel aanvragen of dagquotum op). Probeer het later opnieuw.';return m||'Fout '+st}
function gText(prompt,o={}){return new Promise((res,rej)=>{
 if(window._gRej)try{window._gRej(new Error('Vervangen door nieuwe opdracht'))}catch{}window._gRej=rej;
 const old=$('gDlg');if(old)old.remove();
 const full=G_SYS+'\n\n'+prompt+(o.json?'\n\nGeef je antwoord ALLEEN als geldige JSON, in één codeblok (omgeven door ``` zodat ik het met één tik kan kopiëren), zonder uitleg ervoor of erna.':'\n\nGeef je antwoord ALLEEN als platte tekst in één codeblok (omgeven door ``` zodat ik het met één tik kan kopiëren), zonder uitleg ervoor of erna.')+(o.photo?'\n\n(Ik voeg de foto zelf toe aan dit bericht.)':'');
 const d=document.createElement('div');d.id='gDlg';d.style.cssText='position:fixed;inset:0;z-index:120;background:rgba(0,0,0,.65);display:flex;align-items:flex-end;justify-content:center';
 d.innerHTML='<div class="card" style="width:100%;max-width:520px;max-height:92vh;overflow:auto;margin:0;border-radius:18px 18px 0 0"><div class="ch"><span class="ct">🤖 Via Gemini</span></div><div class="sub" style="margin-bottom:6px"><b>1.</b> Kopieer de opdracht'+(o.photo?' en voeg in Gemini je foto toe':'')+', plak in Gemini (app of gemini.google.com).</div><textarea id="gP" rows="4" readonly style="margin-bottom:6px"></textarea><button class="b2" id="gCp" style="width:100%;margin-bottom:12px">📋 Kopieer opdracht</button><div class="sub" style="margin-bottom:6px"><b>2.</b> Plak hier het antwoord van Gemini.</div><textarea id="gA" rows="5" placeholder="Antwoord van Gemini…" style="margin-bottom:6px"></textarea><div id="gDe" class="sub" style="color:#fb7185;margin-bottom:6px"></div><div style="display:flex;gap:8px"><button class="b1" id="gOkB" style="flex:1">✅ Verwerk antwoord</button><button class="b2" id="gNo">Annuleren</button></div></div>';
 document.body.appendChild(d);const P=$('gP'),A=$('gA');P.value=full;
 const close=()=>{d.remove();window._gRej=null};
 $('gCp').onclick=async()=>{try{await navigator.clipboard.writeText(full);toast('📋 Opdracht gekopieerd')}catch{P.focus();P.select();try{document.execCommand('copy');toast('📋 Opdracht gekopieerd')}catch{toast('Selecteer de tekst en kopieer hem zelf')}}};
 $('gNo').onclick=()=>{close();rej(new Error('Geannuleerd'))};
 $('gOkB').onclick=()=>{const t=A.value.trim();if(!t){$('gDe').textContent='Plak eerst het antwoord van Gemini.';return}
  const fb=/```[a-z]*\s*\n?([\s\S]*?)```/i.exec(t);if(!o.json){close();return res(fb?fb[1].trim():t)}
  let s=fb?fb[1]:t;const a=s.search(/[{\[]/),z=Math.max(s.lastIndexOf('}'),s.lastIndexOf(']'));if(a>=0&&z>a)s=s.slice(a,z+1);
  try{const j=JSON.parse(s);close();res(j)}catch{$('gDe').textContent='Dit antwoord kon ik niet lezen. Vraag Gemini om alleen de JSON te geven en plak opnieuw.'}}
})}
function gOutSet(h){const o=$('gOut');if(o)o.innerHTML=h}
function gFoot(){return'<div class="note" style="margin-top:10px">🤖 AI-antwoord: het kan fouten bevatten. Controleer zeker nicotine, percentages en veiligheid zelf.</div>'}
async function gRun(label,fn){gOutSet('<p class="note">⏳ '+esc(label)+'…</p>');try{const h=await fn();gOutSet(h+gFoot())}catch(e){gOutSet('<p class="note" style="color:#fb7185">⚠️ '+esc(e.message)+'</p>')}}
const gClamp=(v,a,b)=>{v=parseFloat(v);return isNaN(v)?null:Math.max(a,Math.min(b,v))};
function gStock(max=150){return inventory.filter(i=>i.kind!=='add'&&!i.wish&&(+i.ml||0)>0).sort((a,b)=>(+b.rate||0)-(+a.rate||0)||String(a.name).localeCompare(String(b.name))).slice(0,max).map(i=>i.name)}
function gRecipeCtx(){const r=curRecipe(),c=calc();return JSON.stringify({naam:r.name,volume_ml:r.targetMl,nicotine_mg_per_ml:r.targetNic,vg_procent:r.targetVg,nicotine_type:r.nicType==='salts'?'nic salt':'freebase',aroma_totaal_procent:+c.flPct.toFixed(1),aromas:r.flavors.filter(f=>f.name).map(f=>{const L=findInv(f.name),o={naam:f.name,procent:+f.pct||0};if(L){if(L.rec)o.aanbevolen_tot=L.rec;if(L.max)o.maximum=L.max;if(L.steep)o.steep_dagen=L.steep;if(+L.rate)o.eigen_score=+L.rate}return o})})}
function gResolve(n){const k=akey(n),it=inventory.find(i=>akey(i.name)===k);return it?{name:it.name,ok:!(+it.ml<=0||it.wish)}:{name:String(n),ok:false}}
function gCleanFl(a){return(Array.isArray(a)?a:[]).map(f=>{const p=gClamp(f&&(f.pct!=null?f.pct:f.procent),0,30);const n=String((f&&(f.name||f.naam))||'').trim();return n&&p!=null&&p>0?{name:gResolve(n).name,pct:+p.toFixed(2),ok:gResolve(n).ok}:null}).filter(Boolean)}
function gRecHTML(o,i){const fl=o.flavors,tot=fl.reduce((s,f)=>s+f.pct,0);return`<div class="it" style="display:block;margin-top:8px"><div style="display:flex;gap:8px;align-items:flex-start"><div style="flex:1;min-width:0"><b style="font-size:.88rem">${esc(o.name||'Voorstel')}</b>${o.why?`<div class="sub" style="margin-top:2px">${esc(o.why)}</div>`:''}<div class="sub" style="margin-top:4px">${o.nic!=null?o.nic+' mg · ':''}${o.vg!=null?o.vg+'VG · ':''}aroma totaal ${tot.toFixed(1)}%</div>${fl.map(f=>`<div class="sub">${f.ok?'':'⚠️ '}${esc(f.name)} ${f.pct}%${f.ok?'':' (niet in voorraad)'}</div>`).join('')}</div><button class="b2 sm" onclick="gLoad(${i})">Laden</button></div></div>`}
function gLoad(i){const o=GR.list[i];if(!o)return;const r=curRecipe();r.name=o.name||r.name;r.flavors=o.flavors.map(f=>({name:f.name,pct:f.pct}));if(o.nic!=null)r.targetNic=o.nic;if(o.vg!=null)r.targetVg=o.vg;if(o.nt)r.nicType=o.nt;if(o.ml)r.targetMl=o.ml;r.blend=[];applyR(r)}

/* --- 1 beoordelen --- */
async function gReview(){const ctx=gRecipeCtx();if(!curRecipe().flavors.some(f=>f.name))return gOutSet('<p class="note">Vul eerst een recept in de calculator in.</p>');
 await gRun('Gemini beoordeelt je recept',async()=>{const stock=gStock();
  const j=await gText(`Beoordeel dit e-liquid recept voor een hobbyist.\nRecept (JSON): ${ctx}\nAroma's in voorraad: ${JSON.stringify(stock)}\n\nGeef JSON: {"score":getal 1-10,"samenvatting":"1-2 zinnen","smaak":"verwachte smaak","sterktes":["..."],"risicos":["..."],"verbeteringen":[{"tekst":"wat en waarom","aromas":[{"naam":"exacte aroma-naam","procent":getal}]}]}. Maximaal 3 verbeteringen. Bij "aromas" geef je het VOLLEDIGE aangepaste aromalijstje en gebruik je alleen namen uit het recept of uit de voorraadlijst. Wees eerlijk over onzekerheid.`,{json:true,t:.3});
  GR.list=[];const L=a=>Array.isArray(a)?a:[];
  return`<div class="it" style="display:block"><div style="display:flex;justify-content:space-between;gap:8px"><b>📝 Beoordeling</b>${gClamp(j.score,1,10)!=null?`<span class="bg bk">${gClamp(j.score,1,10)}/10</span>`:''}</div><div class="sub" style="margin-top:6px">${esc(j.samenvatting||'')}</div>${j.smaak?`<div class="sub" style="margin-top:6px">👅 ${esc(j.smaak)}</div>`:''}${L(j.sterktes).length?`<div class="sub" style="margin-top:8px"><b>✅ Sterk</b></div>${L(j.sterktes).map(x=>`<div class="sub">• ${esc(x)}</div>`).join('')}`:''}${L(j.risicos).length?`<div class="sub" style="margin-top:8px"><b>⚠️ Let op</b></div>${L(j.risicos).map(x=>`<div class="sub">• ${esc(x)}</div>`).join('')}`:''}</div>`+
  L(j.verbeteringen).slice(0,3).map(v=>{const fl=gCleanFl(L(v.aromas));const o={name:($('recipeName').value||'Recept')+' (AI)',why:v.tekst,flavors:fl};const i=GR.list.push(o)-1;return fl.length?gRecHTML(o,i):`<div class="it" style="display:block;margin-top:8px"><div class="sub">💡 ${esc(v.tekst||'')}</div></div>`}).join('')})}
function gReviewSaved(i){const r=saved[i];if(!r)return;applyR(r);switchTab('suggest');setTimeout(()=>{gMode='review';gModes();$('gCard').scrollIntoView({behavior:'smooth',block:'start'});gReview()},150)}

/* --- 4 ideeën, 6 aanpassen, 10 foutzoeker, 7 naam, 9 patronen --- */
async function gIdea(w){if(!w)return gOutSet('<p class="note">Beschrijf wat je wilt maken.</p>');
 await gRun('Gemini bedenkt recepten',async()=>{const stock=gStock(200);if(stock.length<2)throw new Error('Je hebt te weinig aroma\'s in voorraad.');
  const j=await gText(`Bedenk maximaal 3 e-liquid recepten voor deze wens: "${w}".\nGebruik UITSLUITEND aroma's uit deze voorraadlijst, met exact de gegeven namen: ${JSON.stringify(stock)}\nGeef JSON: {"recepten":[{"naam":"...","uitleg":"waarom dit werkt","nicotine_mg":getal,"vg_procent":getal,"aromas":[{"naam":"exacte naam","procent":getal}]}]}. Houd het totaal aan aroma onder 20%. Als de wens niet kan met deze voorraad, zeg dat in "uitleg".`,{json:true,t:.7});
  GR.list=[];return(Array.isArray(j.recepten)?j.recepten:[]).slice(0,3).map(x=>{const o={name:x.naam,why:x.uitleg,nic:gClamp(x.nicotine_mg,0,50),vg:gClamp(x.vg_procent,0,100),flavors:gCleanFl(x.aromas)};return gRecHTML(o,GR.list.push(o)-1)}).join('')||'<p class="note">Geen voorstel ontvangen.</p>'})}
async function gAdjust(w){if(!w)return gOutSet('<p class="note">Beschrijf wat je wilt aanpassen.</p>');if(!curRecipe().flavors.some(f=>f.name))return gOutSet('<p class="note">Vul eerst een recept in de calculator in.</p>');
 await gRun('Gemini past je recept aan',async()=>{const j=await gText(`Pas dit recept aan volgens het verzoek: "${w}".\nRecept (JSON): ${gRecipeCtx()}\nAroma's in voorraad: ${JSON.stringify(gStock())}\nGeef JSON: {"naam":"...","uitleg":"wat je aanpaste en waarom","nicotine_mg":getal,"vg_procent":getal,"nicotine_type":"freebase"|"salts","aromas":[{"naam":"exacte naam","procent":getal}]}. Bij nic salt ligt de sterkte meestal lager. Gebruik alleen namen uit het recept of de voorraadlijst.`,{json:true,t:.3});
  const o={name:j.naam||($('recipeName').value+' (AI)'),why:j.uitleg,nic:gClamp(j.nicotine_mg,0,50),vg:gClamp(j.vg_procent,0,100),nt:j.nicotine_type==='salts'?'salts':'freebase',flavors:gCleanFl(j.aromas)};GR.list=[o];return gRecHTML(o,0)})}
async function gFault(w){if(!w)return gOutSet('<p class="note">Beschrijf wat er mis smaakt of voelt.</p>');
 await gRun('Gemini zoekt de oorzaak',async()=>{const j=await gText(`Een hobbyist heeft dit probleem met een zelfgemaakte e-liquid: "${w}".\nRecept (JSON): ${gRecipeCtx()}\nGeef JSON: {"samenvatting":"...","oorzaken":[{"oorzaak":"...","uitleg":"...","oplossing":"concrete aanpassing"}],"tips":["..."]}. Maximaal 4 oorzaken, op volgorde van waarschijnlijkheid. Zeg erbij als iets een gok is.`,{json:true,t:.3});
  const L=a=>Array.isArray(a)?a:[];return`<div class="it" style="display:block"><div class="sub">${esc(j.samenvatting||'')}</div></div>`+L(j.oorzaken).slice(0,4).map((x,k)=>`<div class="it" style="display:block;margin-top:8px"><b style="font-size:.86rem">${k+1}. ${esc(x.oorzaak||'')}</b><div class="sub">${esc(x.uitleg||'')}</div><div class="sub" style="color:var(--ok)">🔧 ${esc(x.oplossing||'')}</div></div>`).join('')+(L(j.tips).length?`<div class="sub" style="margin-top:8px">${L(j.tips).map(x=>'💡 '+esc(x)).join('<br>')}</div>`:'')})}
async function gName(){if(!curRecipe().flavors.some(f=>f.name))return gOutSet('<p class="note">Vul eerst een recept in de calculator in.</p>');
 await gRun('Gemini zoekt namen',async()=>{const j=await gText(`Bedenk namen en een korte omschrijving voor dit e-liquid recept.\nRecept (JSON): ${gRecipeCtx()}\nGeef JSON: {"namen":["5 korte creatieve namen"],"omschrijving":"2 zinnen smaakomschrijving voor op een etiket, zonder gezondheidsclaims"}.`,{json:true,t:.9});
  GR.desc=String(j.omschrijving||'');const N=(Array.isArray(j.namen)?j.namen:[]).slice(0,5);GR.names=N.map(String);
  return`<div class="chips">${GR.names.map((n,i)=>`<span class="chip" onclick="gUseName(${i})">${esc(n)}</span>`).join('')}</div><div class="it" style="display:block;margin-top:8px"><div class="sub">${esc(GR.desc)}</div><button class="b2 sm" style="margin-top:6px" onclick="gUseDesc()">Gebruik als omschrijving</button></div>`})}
function gUseName(i){const n=GR.names[i];if(!n)return;$('recipeName').value=n;$('recipeName').dispatchEvent(new Event('input'));toast('🏷️ Naam gezet: '+n)}
function gUseDesc(){if(!GR.desc)return;recMeta={...(recMeta||{}),desc:GR.desc};toast('📝 Omschrijving bewaard bij dit recept (sla het recept op om hem te houden)')}
async function gNotes(){const B=steep.filter(b=>b.rating>0||b.notes||(b.tm&&b.tm.length)).slice(-40);if(B.length<3)return gOutSet('<p class="note">Beoordeel eerst minstens 3 steepbatches (sterren of proefnotities).</p>');
 await gRun('Gemini zoekt patronen',async()=>{const data=B.map(b=>{const r=(saved.find(x=>x.name===b.name)||(log.find(l=>l.r&&l.r.name===b.name)||{}).r)||{};return{recept:b.name,score:b.rating||null,notitie:b.notes||'',proefkaart:b.tc||null,proefmomenten:(b.tm||[]).map(x=>({dag:x.d,score:x.r,n:x.n})),aromas:(r.flavors||[]).map(f=>f.name+' '+f.pct+'%'),nicotine:r.targetNic,vg:r.targetVg}});
  const j=await gText(`Dit zijn de beoordelingen van een hobbyist van eigen e-liquid batches: ${JSON.stringify(data)}\nZoek patronen. Geef JSON: {"patronen":["..."],"favoriete_aromas":["..."],"minder_goed":["..."],"tips":["concrete suggesties voor volgende recepten"]}. Noem alleen patronen die in de data te zien zijn en zeg dat het weinig data is als dat zo is.`,{json:true,t:.3});
  const sec=(t,a)=>Array.isArray(a)&&a.length?`<div class="sub" style="margin-top:8px"><b>${t}</b></div>${a.map(x=>`<div class="sub">• ${esc(x)}</div>`).join('')}`:'';return`<div class="it" style="display:block">${sec('📊 Patronen',j.patronen)}${sec('⭐ Favoriete aroma\'s',j.favoriete_aromas)}${sec('👎 Minder goed',j.minder_goed)}${sec('💡 Tips',j.tips)}</div>`})}

/* --- 2 import uit tekst of foto, 8 bon of etiket --- */
function gImg(file){return new Promise((ok,no)=>{const fr=new FileReader();fr.onerror=no;fr.onload=()=>{const i=new Image();i.onerror=no;i.onload=()=>{const k=Math.min(1,1600/Math.max(i.width,i.height)),c=document.createElement('canvas');c.width=Math.round(i.width*k);c.height=Math.round(i.height*k);c.getContext('2d').drawImage(i,0,0,c.width,c.height);ok(c.toDataURL('image/jpeg',.85))};i.src=fr.result};fr.readAsDataURL(file)})}
async function gFiles(){const f=$('gFile');if(!f||!f.files||!f.files.length)return[];return Promise.all([...f.files].slice(0,3).map(gImg))}
async function gImport(txt){
 await gRun('Gemini leest het recept',async()=>{const t=await gText(`Zet dit e-liquid recept om naar platte tekst, in exact dit formaat en niets anders:\nregel 1: de receptnaam\nStrength: <nicotine in mg> mg (alleen als vermeld)\nVG/PG: <vg>/<pg> (alleen als vermeld)\nDaarna één regel per aroma: Merk - Productnaam: <percentage>%\nLaat percentages in procent staan, reken druppels niet om. Neem geen uitleg of opmaak op.${txt?'\n\nTekst:\n'+txt:''}`,{photo:!txt,t:0});
  const clean=t.replace(/^```\w*\s*/,'').replace(/```\s*$/,'').trim();$('impIn').value=clean;impGo();switchTab('saved');setTimeout(()=>{const e=$('impIn');e&&e.scrollIntoView({behavior:'smooth',block:'center'})},200);
  return`<div class="it" style="display:block"><div class="sub">✅ Recept ingelezen. Controleer het voorbeeld in <b>Recepten › Importeren</b> en kies wat je ermee wilt doen.</div></div>`})}
async function gBon(){
 await gRun('Opdracht voor je bon klaarzetten',async()=>{const t=await gText(`Lees deze bestelbon, factuur of productetiketten van e-liquid aroma's. Geef per product één regel in exact dit formaat en niets anders:\nMerk - Productnaam; flesgrootte in ml; prijs per fles in euro; aantal\nGebruik een punt of komma als decimaal teken. Laat verzendkosten en totalen weg. Staat de prijs niet vermeld, zet dan 0. Neem geen uitleg of opmaak op.`,{photo:true,t:0});
  const clean=t.replace(/^```\w*\s*/,'').replace(/```\s*$/,'').trim();$('ordIn').value=clean;ordPrev();switchTab('inv');setTimeout(()=>{const e=$('ordIn');e&&e.scrollIntoView({behavior:'smooth',block:'center'})},200);
  return`<div class="it" style="display:block"><div class="sub">✅ Gelezen. Controleer de regels in <b>Voorraad › Bestelling binnen</b> en tik op "Toevoegen aan voorraad".</div></div>`})}

/* --- 3 categoriseren, 1 gegevens invullen, 5 alternatief --- */
function gRadHook(){const el=$('radNote');if(!el)return;let b=$('radAI');if(!b){el.insertAdjacentHTML('afterend','<div id="radAI"></div>');b=$('radAI')}const unk=curList().filter(f=>f.name&&!catOf(f.name));b.innerHTML=unk.length?`<button class="b2 sm" onclick="gCats()">🤖 Laat Gemini ${unk.length} onbekend${unk.length>1?'e':''} aroma${unk.length>1?"'s":''} categoriseren</button>`:''}
async function gCats(){const unk=[...new Set(curList().filter(f=>f.name&&!catOf(f.name)).map(f=>f.name))];if(!unk.length)return;
 try{toast('⏳ Gemini categoriseert…');const keys=CATS.map(c=>c[0]);const j=await gText(`Bepaal van deze e-liquid aroma's het smaakprofiel: ${JSON.stringify(unk)}.\nCategorieën: ${JSON.stringify(CATS.map(c=>({sleutel:c[0],naam:c[1]})))}.\nGeef JSON: een object met per aroma-naam een object met per categoriesleutel een gewicht van 0 tot 1 (alleen categorieën die echt passen, som mag 1 zijn). Als je een aroma niet kent, geef een leeg object.`,{json:true,t:.1});
  let n=0;unk.forEach(name=>{const w=j&&j[name];if(!w||typeof w!=='object')return;const cm={};let t=0;keys.forEach(k=>{const v=gClamp(w[k],0,1);if(v>0){cm[k]=v;t+=v}});if(!t)return;let it=findInv(name);if(!it){it={id:Date.now()+n,name,ml:0,size:0,price:0,wish:true};inventory.push(it)}it.cmix=cm;it.ai=true;n++});
  store('vape_inv_master',inventory);renderInventory();drawRadar();toast(n?'✅ '+n+' aroma\'s gecategoriseerd (AI-schatting)':'Gemini kende deze aroma\'s niet')}catch(e){toast('⚠️ '+e.message)}}
async function gFill(idx){const items=idx.map(i=>inventory[i]).filter(Boolean).slice(0,25);if(!items.length)return toast('Kies eerst een aroma');
 try{toast('⏳ Gemini zoekt gegevens…');const names=items.map(x=>x.name),cats=CATS.map(c=>c[0]);
  const j=await gText(`Geef bekende gegevens over deze e-liquid aroma's: ${JSON.stringify(names)}.\nGeef JSON: een object met per exacte naam een object met (laat een veld weg of null als je het niet zeker weet): "brand" (merk), "recLo" (aanbevolen vanaf %), "rec" (aanbevolen tot %), "max" (maximum %), "steep" (dagen), "use" ("MTL"|"DTL"|"beide"), "carrier" ("PG"|"VG"|"ETOH"|"H2O"|"TRI"|"PUUR"), "dk" ("vrij"|"bevat"), "cat" (een van ${JSON.stringify(cats)}), "desc" (smaakbeschrijving, max 15 woorden), "pair" (past goed bij, kort), "avoid" (liever niet met, kort). Verzin niets: onbekend = weglaten.`,{json:true,t:.1});
  let n=0,f=0;items.forEach(it=>{const d=j&&j[it.name];if(!d||typeof d!=='object')return;let ch=0;const num=(k,a,b)=>{if(it[k]!=null&&it[k]!==''&&it[k]!==0)return;const v=gClamp(d[k],a,b);if(v!=null&&v>0){it[k]=v;ch++}},txt=(k,ok)=>{if(it[k]!=null&&it[k]!=='')return;const v=String(d[k]==null?'':d[k]).trim();if(v&&(!ok||ok.includes(v))){it[k]=v.slice(0,200);ch++}};
   num('recLo',0,30);num('rec',0,30);num('max',0,30);num('steep',0,120);txt('use',['MTL','DTL','beide']);txt('carrier',['PG','VG','ETOH','H2O','TRI','PUUR']);txt('dk',['vrij','bevat']);txt('cat',cats);txt('brand');txt('desc');txt('pair');txt('avoid');
   if(ch){it.ai=true;n++;f+=ch}});
  store('vape_inv_master',inventory);renderInventory();toast(n?'✅ '+f+' lege velden ingevuld bij '+n+' aroma\'s (AI-schatting, controleer)':'Gemini had geen extra gegevens')}catch(e){toast('⚠️ '+e.message)}}
async function gAlt(i){const it=inventory[i];if(!it)return;const box=$('gAltOut-'+i);if(box)box.innerHTML='<div class="sub">⏳ Gemini zoekt…</div>';
 try{const stock=gStock(200).filter(n=>n!==it.name);const j=await gText(`Ik heb het e-liquid aroma "${it.name}" niet meer. Welke aroma's uit mijn voorraad komen het dichtst in de buurt qua smaak? Voorraad: ${JSON.stringify(stock)}\nGeef JSON: {"alternatieven":[{"naam":"exacte naam uit de lijst","reden":"korte uitleg, ook wat er anders is"}]}. Maximaal 3.`,{json:true,t:.3});
  const A=(Array.isArray(j.alternatieven)?j.alternatieven:[]).map(a=>({r:gResolve(a.naam),why:a.reden})).filter(a=>a.r.ok).slice(0,3);
  if(box)box.innerHTML=A.length?A.map(a=>`<div class="sub">🤖 <b>${esc(a.r.name)}</b>: ${esc(a.why||'')}</div>`).join('')+'<div class="sub" style="opacity:.7">AI-suggestie: proef eerst.</div>':'<div class="sub">Gemini vond geen duidelijk alternatief in je voorraad.</div>'}catch(e){if(box)box.innerHTML='<div class="sub" style="color:#fb7185">⚠️ '+esc(e.message)+'</div>'}}

/* --- paneel --- */
const GMODES=[['review','📝 Beoordelen','none'],['idea','💡 Idee','text','bijv. aardbei en room, zoet, 6 mg'],['adjust','🔧 Aanpassen','text','bijv. 6 mg nicsalt, 50/50, minder zoet'],['fault','🩺 Foutzoeker','text','bijv. proeft bitter of vlak, of droge keel'],['name','🏷️ Naam','none'],['notes','📈 Patronen','none'],['imp','📥 Importeer','text','plak recepttekst, of laat leeg en voeg in Gemini een foto toe'],['bon','🧾 Bon','none'],['lab','📷 Etiketfoto','none'],['clone','🧬 Kloon','text','naam en smaakomschrijving van de liquid die je wilt nabootsen'],['season','🍂 Seizoen','text','leeg = huidig seizoen, of bijv. kerst'],['mood','🌧️ Sfeer','text','bijv. regenachtige zondag'],['rev','🔎 Omgekeerd','text','wat proef je? bijv. room, vers fruit, bittere kers'],['learn','📚 Leer van ander','text','plak een recept van een forum of site']];
function gModes(){const el=$('gModes');if(!el)return;el.innerHTML=GMODES.map(([k,l])=>`<span class="chip${gMode===k?' on':''}" onclick="gMode='${k}';gModes()">${l}</span>`).join('');const m=GMODES.find(x=>x[0]===gMode),t=m[2],ph=m[3]||'';
 const keep=$('gTxt')?$('gTxt').value:'';$('gIn').innerHTML=(t==='text'||t==='both'?`<textarea id="gTxt" rows="3" placeholder="${esc(ph)}" style="margin-bottom:8px">${esc(keep)}</textarea>`:'')+(t==='both'||t==='img'?`<label style="display:block;margin-bottom:4px" class="sub">${t==='img'?'Foto van bestelbon of etiket':'Of een foto of screenshot (optioneel)'}</label><input type="file" id="gFile" accept="image/*" multiple style="margin-bottom:8px">`:'')+`<button class="b1" style="width:100%" onclick="gGo()">🤖 Vraag Gemini</button>`}
function gGo(){const w=($('gTxt')?$('gTxt').value:'').trim();({review:()=>gReview(),idea:()=>gIdea(w),adjust:()=>gAdjust(w),fault:()=>gFault(w),name:()=>gName(),notes:()=>gNotes(),imp:()=>gImport(w),bon:()=>gBon(),lab:()=>gLabel(),clone:()=>gClone(w),season:()=>gSeason(w),mood:()=>gMood(w),rev:()=>gRev(w),learn:()=>gLearn(w)})[gMode]()}
function gSave(){}
function gStat(){}
function gRender(){const c=$('gCard');if(!c)return;if(!$('gModes').innerHTML)gModes()}

/* ===== v5.8.1: liquids uit aroma-database verplaatsen ===== */
const LQRE=/reeds\s+gemengd|e-?liquids?\b|\bliquids?\b|short\s?fill|premix|nic\s?salt\s?liquid/i;
function lqFind(){return inventory.map((it,i)=>({it,i})).filter(x=>x.it&&LQRE.test(String(x.it.desc||'')+' '+String(x.it.note||'')))}
function lqScan(){const L=lqFind(),o=$('lqOut');if(!L.length){o.innerHTML='<p class="note">Geen items gevonden waarvan de omschrijving "liquid" of "reeds gemengd" bevat.</p>';return}
 o.innerHTML=`<p class="note"><b>${L.length}</b> item${L.length>1?'s':''} gevonden met "liquid" of "reeds gemengd" in de omschrijving. Voorbeelden: ${L.slice(0,6).map(x=>esc(x.it.name)).join(', ')}${L.length>6?', …':''}</p><button class="b1" style="width:100%" onclick="lqMove()">🍶 Verplaats ${L.length} naar Liquids</button><p class="note" style="margin-top:6px">Sterkte (mg) en VG/PG worden uit de omschrijving gehaald als ze er staan, anders zet je ze later in Liquids. Je kunt dit ongedaan maken met Undo.</p>`}
function lqMove(){const L=lqFind();if(!L.length)return;undoPush('Liquids verplaatst');
 const idx=new Set(L.map(x=>x.i));let k=0;
 L.forEach(({it})=>{const d=String(it.desc||'')+' '+String(it.note||''),mg=/(\d+(?:[.,]\d+)?)\s*mg/i.exec(d),r=/(\d{2})\s*\/\s*(\d{2})/.exec(d),vgm=/(\d{2,3})\s*%?\s*VG/i.exec(d);
  let vg=50;if(r&&+r[1]+ +r[2]===100)vg=+r[2]>=+r[1]&&/pg\s*\/\s*vg/i.test(d)?+r[2]:+r[1];else if(vgm&&+vgm[1]<=100)vg=+vgm[1];
  liquids.unshift({id:Date.now()+(k++),name:it.name,ml:+it.ml||0,nic:mg?parseFloat(mg[1].replace(',','.')):0,vg,nt:/salt/i.test(d)?'salts':'freebase',flavors:[],note:String(it.desc||it.note||'').slice(0,300),date:today(),cpm:(+it.price&&+it.size)?it.price/it.size:0})});
 inventory=inventory.filter((_,i)=>!idx.has(i));store('vape_inv_master',inventory);svLiq();renderInventory();renderLiquids();renderBlend();$('lqOut').innerHTML='<p class="note">✅ '+L.length+' verplaatst naar het tabblad Liquids.</p>';toast('🍶 '+L.length+' liquids verplaatst')}

/* ===== v5.8.2: lege velden in bulk aanvullen ===== */
const GFK=['rec','max','steep','use','carrier','cat','desc'];var gTried=new Set();
const gEmpty=it=>it&&!it.wish&&GFK.some(k=>it[k]==null||it[k]===''||it[k]===0);
function gTodo(){return inventory.map((it,i)=>({it,i})).filter(x=>gEmpty(x.it)&&!gTried.has(x.it.id||x.it.name)).sort((a,b)=>(+b.it.ml>0)-(+a.it.ml>0))}
function gBulkInfo(){const e=$('gBulk');if(!e)return;const all=inventory.filter(gEmpty).length,td=gTodo().length;e.innerHTML=`<p class="note"><b>${all}</b> aroma${all===1?'':"'s"} hebben nog lege velden${td<all?` (${all-td} al gevraagd in deze sessie)`:''}. De app vraagt Gemini per groep van 25, beginnend met wat je op voorraad hebt. Alleen lege velden worden ingevuld.</p><button class="b2" style="width:100%" ${td?'':'disabled'} onclick="gBulkNext()">🤖 Volgende ${Math.min(25,td)} aanvullen met Gemini</button>`}
async function gBulkNext(){const L=gTodo().slice(0,25);if(!L.length)return;L.forEach(x=>gTried.add(x.it.id||x.it.name));await gFill(L.map(x=>x.i));gBulkInfo()}

/* ===== v5.9: assistent, bijsturen, opruimen, inkoop, extra Gemini-modi ===== */
/* back-upinterval */
const bkDays=()=>{let v=null;try{v=JSON.parse(localStorage.getItem('vape_bkint'))}catch{}return v==null?7:(+v||0)};
function domCat(n){const w=catOf(n);if(!w)return null;let b=null,m=0;for(const k in w)if(w[k]>m){m=w[k];b=k}return b}
function bkSet(v){store('vape_bkint',+v);bkInfo();try{bkCheck()}catch{}}
function bkInfo(){const e=$('bkInfo');if(!e)return;const t=load('vape_lastbackup',0);e.textContent=t?'Laatste back-up: '+new Date(t).toLocaleDateString('nl-BE',{day:'numeric',month:'long'})+' ('+Math.floor((Date.now()-t)/864e5)+' dagen geleden)':'Nog geen back-up gemaakt.';const s=$('bkInt');if(s)s.value=String(bkDays())}
/* noten van je recept */
const NL=[['top','🌤️ Top (inhale)',['fris','fruit'],'Een fris of fruitig aroma van 0,5 tot 1% geeft een opener.'],['body','🍯 Midden (body)',['drank','zoet','bakkerij'],'Een zoet, bakkerij- of drankaroma geeft body.'],['base','🪵 Basis (exhale)',['romig','tabak'],'Een romig of tabaksaroma geeft een lange nasmaak.']];
function nNoten(){const el=$('nNoten');if(!el)return;const fl=curList().filter(f=>f.name&&+f.pct>0);if(!fl.length){el.innerHTML='<p class="note">Vul een recept in de calculator in om de lagen te zien.</p>';return}
 const rows=NL.map(([k,t,cats,hint])=>{const m=fl.filter(f=>cats.includes(domCat(f.name))),tot=m.reduce((a,f)=>a+(+f.pct||0),0);return`<div class="it" style="display:block;margin-bottom:6px"><div style="display:flex;justify-content:space-between"><b style="font-size:.84rem">${t}</b><span class="sub">${tot?tot.toFixed(1)+'%':'-'}</span></div>${m.length?m.map(f=>`<div class="sub">${esc(f.name)} ${f.pct}%</div>`).join(''):`<div class="sub" style="opacity:.75">Leeg. ${hint}</div>`}</div>`}).join('');
 const un=fl.filter(f=>!NL.some(l=>l[2].includes(domCat(f.name))));el.innerHTML=rows+(un.length?`<div class="sub">Nog niet ingedeeld: ${un.map(f=>esc(f.name)).join(', ')}</div>`:'')}
/* bijsturen */
function nInit(){const s=$('nCat');if(s&&!s.options.length)s.innerHTML=CATS.map(([k,n,e])=>`<option value="${k}">${e} ${n}</option>`).join('')}
var NADJ=null;
function nSteer(){const dir=$('nDir').value,cat=$('nCat').value,fl=curList().filter(f=>f.name).map(f=>({name:f.name,pct:+f.pct||0})),out=$('nOut');if(!fl.length){out.innerHTML='<p class="note">Vul eerst een recept in.</p>';return}
 const inCat=fl.filter(f=>domCat(f.name)===cat).sort((a,b)=>b.pct-a.pct),cn=(CATS.find(c=>c[0]===cat)||[])[1]||cat;NADJ=null;
 if(dir==='meer'){if(inCat.length){const f=inCat[0],L=findInv(f.name),cap=L&&(+L.max||+L.rec)||0,np=+(f.pct+.5).toFixed(2);if(cap&&np>cap)return out.innerHTML=`<p class="note">${esc(f.name)} zit al op ${f.pct}% en de grens is ${cap}%. Voeg liever een tweede ${esc(cn)}-aroma toe.</p>`;NADJ=fl.map(x=>x===f?{...x,pct:np}:x);out.innerHTML=`<div class="it" style="display:block"><b>+0,5% ${esc(f.name)}</b><div class="sub">${f.pct}% wordt ${np}%. Proef na een paar dagen steep en pas zo nodig verder aan.</div><button class="b1 sm" style="margin-top:6px" onclick="nApply()">Toepassen</button></div>`}
  else{const c=inventory.filter(i=>!i.wish&&(+i.ml||0)>0&&domCat(i.name)===cat&&!fl.some(f=>akey(f.name)===akey(i.name))).sort((a,b)=>(+b.rate||0)-(+a.rate||0))[0];if(!c)return out.innerHTML=`<p class="note">Geen ${esc(cn)}-aroma op voorraad om toe te voegen.</p>`;NADJ=[...fl,{name:c.name,pct:1}];out.innerHTML=`<div class="it" style="display:block"><b>+ 1% ${esc(c.name)}</b><div class="sub">Je recept heeft nog geen ${esc(cn)}. Dit is je best beoordeelde optie op voorraad.</div><button class="b1 sm" style="margin-top:6px" onclick="nApply()">Toepassen</button></div>`}}
 else{if(!inCat.length)return out.innerHTML=`<p class="note">Je recept bevat geen ${esc(cn)}-aroma.</p>`;const f=inCat[0],np=Math.max(.3,+(f.pct*.75).toFixed(1));NADJ=fl.map(x=>x===f?{...x,pct:np}:x);out.innerHTML=`<div class="it" style="display:block"><b>${esc(f.name)} verlagen</b><div class="sub">${f.pct}% wordt ${np}% (ongeveer een kwart minder).</div><button class="b1 sm" style="margin-top:6px" onclick="nApply()">Toepassen</button></div>`}}
function nApply(){if(!NADJ)return;const r=curRecipe();r.flavors=NADJ.map(f=>({name:f.name,pct:f.pct}));applyR(r);NADJ=null;$('nOut').innerHTML='<p class="note">✅ Toegepast in de calculator.</p>';toast('🎯 Recept aangepast')}
/* droge keel */
const KEELRE=/droge keel|keel|hoest|schraap|schrapend|scherp|harsh|brand/i;
function nKeel(){const el=$('nKeel');if(!el)return;
 const hits=steep.filter(b=>KEELRE.test([b.notes||'',...(b.tm||[]).map(x=>x.n||'')].join(' ')));
 if(!hits.length){el.innerHTML='<p class="note">Geen klachten over keel of scherpte in je proefnotities.</p>';return}
 const info=hits.map(b=>{const r=saved.find(x=>x.name===b.name)||((log.find(l=>l.r&&l.r.name===b.name)||{}).r)||{};return{n:b.name,nic:+r.targetNic||null,vg:+r.targetVg||null,nt:r.nicType}}),avg=a=>a.length?a.reduce((x,y)=>x+y,0)/a.length:null,
 nic=avg(info.map(x=>x.nic).filter(v=>v!=null)),others=steep.filter(b=>!hits.includes(b)).map(b=>{const r=saved.find(x=>x.name===b.name)||{};return +r.targetNic}).filter(v=>v>=0&&!isNaN(v)),on=avg(others),c=curRecipe();
 let tip=nic!=null&&on!=null&&nic>on+.5?`Die batches hadden gemiddeld ${nic.toFixed(1)} mg tegenover ${on.toFixed(1)} mg bij de rest: sterkte lijkt mee te spelen.`:'Geen duidelijk verband met sterkte gevonden in je data.';
 if(c.targetNic>=6&&c.nicType!=='salts'&&nic!=null&&nic>=4)tip+=` Dit recept zit op ${c.targetNic} mg: een lagere sterkte of nic salt kan de keel sparen.`;
 el.innerHTML=`<div class="it" style="display:block"><b>🫁 ${hits.length} batch${hits.length>1?'es':''} met keel of scherpte genoteerd</b><div class="sub">${hits.slice(0,6).map(b=>esc(b.name)).join(', ')}${hits.length>6?', …':''}</div><div class="sub" style="margin-top:6px">${tip}</div></div>`}
function nRender(){try{nInit();nNoten();nKeel()}catch(e){}}
/* webshop en samen bestellen */
function invShop(i,v){if(!inventory[i])return;inventory[i].shop=String(v||'').trim();store('vape_inv_master',inventory);shopRender()}
function shopFree(s,v){const o=load('vape_shipfree',{});if(v===undefined)return +o[s]||0;o[s]=parseFloat(String(v).replace(',','.'))||0;store('vape_shipfree',o)}
function shopRender(){const el=$('shopBody');if(!el)return;
 const low=inventory.filter(it=>it&&(it.wish||((+it.ml||0)>0&&(+it.ml||0)<=Math.max(5,.25*(+it.size||10)))));
 if(!low.length){el.innerHTML='<p class="note">Niets bijna op en geen verlanglijst-items. Zet een aroma als verlanglijst-item of laat de voorraad zakken, dan verschijnt het hier.</p>';return}
 const G={};low.forEach(it=>{(G[it.shop||'Geen webshop ingevuld']=G[it.shop||'Geen webshop ingevuld']||[]).push(it)});
 el.innerHTML=Object.keys(G).sort().map((s,si)=>{const L=G[s],tot=L.reduce((a,x)=>a+(+x.price||0),0),fr=shopFree(s),left=fr>0?Math.max(0,fr-tot):null;
  return`<div class="it" style="display:block;margin-bottom:8px"><div style="display:flex;justify-content:space-between;gap:8px"><b style="font-size:.86rem">🛒 ${esc(s)}</b><span class="sub">${L.length}× · ca. €${tot.toFixed(2)}</span></div>${L.map(x=>`<div class="sub">${esc(x.name)}${x.wish?' (verlanglijst)':' · nog '+(+x.ml||0)+' ml'}${+x.price?' · €'+(+x.price).toFixed(2):''}</div>`).join('')}<div style="display:flex;gap:6px;align-items:center;margin-top:6px;flex-wrap:wrap"><input type="number" step="0.01" placeholder="gratis verzending vanaf €" value="${fr||''}" onchange="shopFree(${JSON.stringify(s).replace(/"/g,'&quot;')},this.value);shopRender()" style="flex:1;min-width:140px">${left==null?'':`<span class="sub" style="color:${left?'var(--am)':'var(--ok)'}">${left?'nog €'+left.toFixed(2)+' voor gratis verzending':'✅ gratis verzending'}</span>`}</div><button class="b2 sm" style="margin-top:6px" onclick="shopCopy(${si})">📋 Kopieer lijst</button></div>`}).join('');window._SHOPG=Object.keys(G).sort().map(s=>[s,G[s]])}
function shopCopy(i){const g=window._SHOPG&&window._SHOPG[i];if(!g)return;copy('🛒 '+g[0]+':\n'+g[1].map(x=>'• '+x.name+(+x.size?' ('+x.size+' ml)':'')).join('\n'),'🛒 Lijst gekopieerd')}
/* extra Gemini-modi */
async function gRecs(label,instr){await gRun(label,async()=>{const stock=gStock(200);if(stock.length<2)throw new Error('Je hebt te weinig aroma\'s in voorraad.');
 const j=await gText(instr+`\nGebruik UITSLUITEND aroma's uit deze voorraadlijst, met exact de gegeven namen: ${JSON.stringify(stock)}\nGeef JSON: {"recepten":[{"naam":"...","uitleg":"waarom dit werkt","verhaal":"één of twee sfeervolle zinnen (mag leeg)","nicotine_mg":getal,"vg_procent":getal,"aromas":[{"naam":"exacte naam","procent":getal}]}]}. Maximaal 3 recepten, totaal aroma onder 20%. Kan het niet met deze voorraad, zeg dat in "uitleg".`,{json:true,t:.8});
 GR.list=[];return(Array.isArray(j.recepten)?j.recepten:[]).slice(0,3).map(x=>{const o={name:x.naam,why:[x.uitleg,x.verhaal].filter(Boolean).join(' · '),nic:gClamp(x.nicotine_mg,0,50),vg:gClamp(x.vg_procent,0,100),flavors:gCleanFl(x.aromas)};return gRecHTML(o,GR.list.push(o)-1)}).join('')||'<p class="note">Geen voorstel ontvangen.</p>'})}
function gClone(w){if(!w)return gOutSet('<p class="note">Plak de naam en smaakomschrijving van de liquid die je wilt nabootsen.</p>');return gRecs('Opdracht voor de kloon klaarzetten',`Een hobbyist wil deze commerciële e-liquid nabootsen: "${w}". Maak recepten die qua smaak zo dichtbij mogelijk komen.`)}
function gSeason(w){const m=new Date().getMonth()+1,s=m>=3&&m<=5?'lente':m>=6&&m<=8?'zomer':m>=9&&m<=11?'herfst':'winter';return gRecs('Opdracht voor het seizoen klaarzetten',`Bedenk recepten die passen bij dit seizoen of moment: "${w||s}".`)}
function gMood(w){if(!w)return gOutSet('<p class="note">Beschrijf een stemming of moment, bijvoorbeeld "regenachtige zondag".</p>');return gRecs('Opdracht voor de sfeer klaarzetten',`Bedenk recepten die passen bij deze stemming of situatie: "${w}". Geef elk recept ook een korte sfeervolle tekst in "verhaal".`)}
async function gLabel(){await gRun('Opdracht voor je etiketfoto klaarzetten',async()=>{const j=await gText('Lees het aroma-flesje of het etiket op de foto. Geef JSON: {"merk":"...","naam":"productnaam","inhoud_ml":getal,"aanbevolen_pct":getal of null,"max_pct":getal of null,"steep_dagen":getal of null,"drager":"PG"|"VG"|"ETOH"|"H2O"|"TRI"|"PUUR"|null,"notities":"korte omschrijving of null"}. Laat velden weg of null die niet op de foto staan; verzin niets.',{json:true,photo:true,t:0});
 const nm=[j.merk,j.naam].filter(Boolean).join(' - ').trim();if(!nm)throw new Error('Geen productnaam gevonden op de foto.');
 const num=(v,a,b)=>{const x=gClamp(v,a,b);return x!=null&&x>0?x:null},ex=findInv(nm),pick={rec:num(j.aanbevolen_pct,0,30),max:num(j.max_pct,0,30),steep:num(j.steep_dagen,0,120),size:num(j.inhoud_ml,0,1000),brand:j.merk||null,carrier:['PG','VG','ETOH','H2O','TRI','PUUR'].includes(j.drager)?j.drager:null,desc:j.notities&&String(j.notities).slice(0,200)||null};
 let n=0;if(ex){Object.keys(pick).forEach(k=>{if(pick[k]!=null&&(ex[k]==null||ex[k]===''||ex[k]===0)){ex[k]=pick[k];n++}});if(n)ex.ai=true}else{const it={id:Date.now(),name:nm,ml:pick.size||0,price:0,ai:true};Object.keys(pick).forEach(k=>{if(pick[k]!=null)it[k]=pick[k]});inventory.push(it);n=-1}
 store('vape_inv_master',inventory);renderInventory();
 return`<div class="it" style="display:block"><div class="sub">${n===-1?`✅ <b>${esc(nm)}</b> toegevoegd aan je voorraad (volume en prijs: controleer ze).`:n>0?`✅ ${n} lege velden ingevuld bij <b>${esc(nm)}</b>.`:`ℹ️ <b>${esc(nm)}</b> staat al in je voorraad en had geen lege velden om aan te vullen.`}</div></div>`})}

/* ===== v5.9.1: QR-code op het etiket (eigen encoder, byte-modus, niveau M of L) ===== */
const QR=(()=>{
 const ECC=[[7,10,15,20,26,18,20,24,30,18,20,24,26,30,22,24,28,30,28,28],[10,16,26,18,24,16,18,22,22,26,30,22,22,24,24,28,28,26,26,26]],NB=[[1,1,1,1,1,2,2,2,2,4,4,4,4,4,6,6,6,6,7,8],[1,1,1,2,2,4,4,4,5,5,5,8,9,9,10,10,11,13,14,16]],FB=[1,0];
 const raw=v=>{let r=(16*v+128)*v+64;if(v>=2){const n=Math.floor(v/7)+2;r-=(25*n-10)*n-55;if(v>=7)r-=36}return r},dcw=(v,e)=>Math.floor(raw(v)/8)-ECC[e][v-1]*NB[e][v-1];
 const mul=(x,y)=>{let z=0;for(let i=7;i>=0;i--){z=(z<<1)^((z>>>7)*0x11D);z^=((y>>>i)&1)*x}return z};
 const gen=d=>{const r=new Array(d).fill(0);r[d-1]=1;let root=1;for(let i=0;i<d;i++){for(let j=0;j<d;j++){r[j]=mul(r[j],root);if(j+1<d)r[j]^=r[j+1]}root=mul(root,2)}return r};
 const rem=(data,dv)=>{const r=dv.map(()=>0);data.forEach(b=>{const f=b^r.shift();r.push(0);dv.forEach((c,i)=>r[i]^=mul(c,f))});return r};
 function make(text){
  const by=[...new TextEncoder().encode(text)];let ver=0,e=1;
  for(const ee of [1,0]){for(let v=1;v<=20;v++){if(4+(v<10?8:16)+by.length*8<=dcw(v,ee)*8){ver=v;e=ee;break}}if(ver)break}
  if(!ver)return null;
  const bits=[],put=(val,n)=>{for(let i=n-1;i>=0;i--)bits.push((val>>>i)&1)};
  put(4,4);put(by.length,ver<10?8:16);by.forEach(b=>put(b,8));const cap=dcw(ver,e)*8;put(0,Math.min(4,cap-bits.length));while(bits.length%8)bits.push(0);
  const data=[];for(let i=0;i<bits.length;i+=8){let b=0;for(let j=0;j<8;j++)b=b*2+bits[i+j];data.push(b)}
  for(let p=0xEC;data.length<dcw(ver,e);p^=0xEC^0x11)data.push(p);
  const nb=NB[e][ver-1],el=ECC[e][ver-1],rc=Math.floor(raw(ver)/8),ns=nb-rc%nb,sl=Math.floor(rc/nb),dv=gen(el),blocks=[];
  for(let i=0,k=0;i<nb;i++){const d=data.slice(k,k+sl-el+(i<ns?0:1));k+=d.length;const ec=rem(d,dv);if(i<ns)d.push(0);blocks.push(d.concat(ec))}
  const cw=[];for(let i=0;i<blocks[0].length;i++)blocks.forEach((b,j)=>{if(i!==sl-el||j>=ns)cw.push(b[i])});
  const n=ver*4+17,M=[],F=[];for(let y=0;y<n;y++){M.push(new Array(n).fill(false));F.push(new Array(n).fill(false))}
  const set=(x,y,d)=>{if(x>=0&&y>=0&&x<n&&y<n){M[y][x]=d;F[y][x]=true}};
  for(let i=0;i<n;i++){set(6,i,i%2===0);set(i,6,i%2===0)}
  const fin=(cx,cy)=>{for(let dy=-4;dy<=4;dy++)for(let dx=-4;dx<=4;dx++){const d=Math.max(Math.abs(dx),Math.abs(dy));set(cx+dx,cy+dy,d!==2&&d!==4)}};fin(3,3);fin(n-4,3);fin(3,n-4);
  const na=ver===1?0:Math.floor(ver/7)+2,st=ver===32?26:Math.ceil((ver*4+4)/(na*2-2))*2,ap=ver===1?[]:[6];for(let p=n-7;ap.length<na;p-=st)ap.splice(1,0,p);
  for(let i=0;i<ap.length;i++)for(let j=0;j<ap.length;j++){if((i===0&&j===0)||(i===0&&j===ap.length-1)||(i===ap.length-1&&j===0))continue;for(let dy=-2;dy<=2;dy++)for(let dx=-2;dx<=2;dx++)set(ap[i]+dx,ap[j]+dy,Math.max(Math.abs(dx),Math.abs(dy))!==1)}
  const fmt=mask=>{const d=(FB[e]<<3)|mask;let r=d;for(let i=0;i<10;i++)r=(r<<1)^((r>>>9)*0x537);const b=((d<<10)|r)^0x5412,g=i=>((b>>>i)&1)!==0;
   for(let i=0;i<=5;i++)set(8,i,g(i));set(8,7,g(6));set(8,8,g(7));set(7,8,g(8));for(let i=9;i<15;i++)set(14-i,8,g(i));
   for(let i=0;i<8;i++)set(n-1-i,8,g(i));for(let i=8;i<15;i++)set(8,n-15+i,g(i));set(8,n-8,true)};
  fmt(0);
  if(ver>=7){let r=ver;for(let i=0;i<12;i++)r=(r<<1)^((r>>>11)*0x1F25);const b=(ver<<12)|r;for(let i=0;i<18;i++){const g=((b>>>i)&1)!==0,a=n-11+i%3,c=Math.floor(i/3);set(a,c,g);set(c,a,g)}}
  let i=0;for(let right=n-1;right>=1;right-=2){if(right===6)right=5;for(let v=0;v<n;v++)for(let j=0;j<2;j++){const x=right-j,up=((right+1)&2)===0,y=up?n-1-v:v;if(!F[y][x]&&i<cw.length*8){M[y][x]=((cw[i>>>3]>>>(7-(i&7)))&1)!==0;i++}}}
  const mk=[(x,y)=>(x+y)%2===0,(x,y)=>y%2===0,(x,y)=>x%3===0,(x,y)=>(x+y)%3===0,(x,y)=>(Math.floor(x/3)+Math.floor(y/2))%2===0,(x,y)=>x*y%2+x*y%3===0,(x,y)=>(x*y%2+x*y%3)%2===0,(x,y)=>((x+y)%2+x*y%3)%2===0];
  const pen=()=>{let p=0;for(let t=0;t<2;t++){for(let a=0;a<n;a++){let run=1;for(let b=1;b<n;b++){const c=t?M[b][a]:M[a][b],pr=t?M[b-1][a]:M[a][b-1];if(c===pr){run++;if(run===5)p+=3;else if(run>5)p++}else run=1}}}
   for(let y=0;y<n-1;y++)for(let x=0;x<n-1;x++){const c=M[y][x];if(c===M[y][x+1]&&c===M[y+1][x]&&c===M[y+1][x+1])p+=3}
   let dark=0;M.forEach(r=>r.forEach(c=>{if(c)dark++}));p+=Math.floor(Math.abs(dark*20-n*n*10)/(n*n))*10;return p};
  let best=0,bp=1e9;for(let m=0;m<8;m++){const ap2=()=>{for(let y=0;y<n;y++)for(let x=0;x<n;x++)if(!F[y][x]&&mk[m](x,y))M[y][x]=!M[y][x]};ap2();fmt(m);const p=pen();if(p<bp){bp=p;best=m}ap2()}
  const ap3=()=>{for(let y=0;y<n;y++)for(let x=0;x<n;x++)if(!F[y][x]&&mk[best](x,y))M[y][x]=!M[y][x]};ap3();fmt(best);
  return{n,M,ver,ecl:e?'M':'L'}}
 return{make}})();
function qrText(kind){const c=calc(),nic=num('targetNic'),nm=$('recipeName').value||'Custom DIY',bt=$('lblBatch')?$('lblBatch').value.trim():'',st=$('lblSteep')?$('lblSteep').value||0:0,pr=blend.length?aromaProfile():flavors.filter(f=>f.name).map(f=>({name:f.name,pct:f.pct}));
 if(kind==='short')return[nm,(nic>0?nic+' mg/ml':'nicotinevrij')+' | '+c.vg+'VG/'+c.pg+'PG | '+c.ml+' ml',today()+(bt?' | '+bt:'')].join('\n');
 return[nm,'Strength: '+nic+' mg',c.vg+'% VG '+c.pg+'% PG',...pr.map(f=>f.name+': '+f.pct+'%'),'Steep: '+st+' dagen','Datum: '+today()+(bt?'\nBatch: '+bt:''),'(E-Liquid Lab: plak dit bij Recepten > Importeren)'].join('\n')}
function qrPick(q){window._qrNote='';if(!$('lblQr')||!$('lblQr').checked)return null;const kinds=$('lblQrC').value==='short'?['short']:['full','short'];
 for(const k of kinds){const r=QR.make(qrText(k));if(!r)continue;const mp=Math.floor(q/(r.n+8));if(mp>=3){window._qrNote=' · QR: '+(k==='short'&&$('lblQrC').value!=='short'?'kort (volledig past niet op dit formaat)':k==='short'?'kort':'volledig recept');return{r,mp,kind:k,q:mp*(r.n+8)}}}window._qrNote=' · QR past niet op dit formaat';return null}
function qrDraw(x,qr,px,py){x.fillStyle='#fff';x.fillRect(px,py,qr.q,qr.q);x.fillStyle='#000';const o=qr.mp*4;for(let y=0;y<qr.r.n;y++)for(let c=0;c<qr.r.n;c++)if(qr.r.M[y][c])x.fillRect(px+o+c*qr.mp,py+o+y*qr.mp,qr.mp,qr.mp)}
function qrOverlay(x,W,H){const q=Math.round(Math.min(W,H)*.24),qr=qrPick(q);if(!qr)return;const m=Math.round(Math.min(W,H)*.03);qrDraw(x,qr,W-m-qr.q,H-m-qr.q)}

/* ===== v5.9.2: omgekeerd recept, leer van de ander, opvolging, lade-etiket, dubbelcheck ===== */
function gRev(w){if(!w)return gOutSet('<p class="note">Beschrijf wat je proeft of wilt proeven, bijvoorbeeld "room, vers fruit, een bittere kers".</p>');return gRecs('Opdracht voor het omgekeerde recept klaarzetten',`Een hobbyist beschrijft een smaak: "${w}". Ontleed die in smaakbouwstenen (top-, midden- en basisnoten) en bouw recepten die dit zo goed mogelijk nabootsen.`)}
async function gLearn(w){if(!w)return gOutSet('<p class="note">Plak een recept van een forum of site, bijvoorbeeld met aroma\'s en percentages.</p>');
 await gRun('Opdracht om te vertalen klaarzetten',async()=>{const stock=gStock(200);
  const j=await gText(`Een hobbyist vond dit recept:\n"""${w}"""\nVertaal het naar een versie die hij met zijn eigen voorraad kan mixen. Gebruik waar mogelijk dezelfde aroma's; vervang alleen wat hij niet heeft door het best passende aroma uit zijn voorraad.\nVoorraad: ${JSON.stringify(stock)}\nGeef JSON: {"naam":"...","uitleg":"korte samenvatting","vervangingen":[{"origineel":"naam uit het recept","vervanger":"exacte naam uit de voorraadlijst of null","reden":"kort"}],"nicotine_mg":getal of null,"vg_procent":getal of null,"aromas":[{"naam":"exacte naam uit de voorraadlijst","procent":getal}]}. Houd de percentages van het origineel aan. Zeg eerlijk als een aroma geen goede vervanger heeft.`,{json:true,t:.2});
  const V=(Array.isArray(j.vervangingen)?j.vervangingen:[]),fl=gCleanFl(j.aromas),o={name:j.naam||'Vertaald recept',why:j.uitleg,nic:gClamp(j.nicotine_mg,0,50),vg:gClamp(j.vg_procent,0,100),flavors:fl};GR.list=[o];
  return(V.length?`<div class="it" style="display:block"><b style="font-size:.86rem">🔄 Wat is vervangen</b>${V.slice(0,12).map(v=>`<div class="sub">${esc(v.origineel||'?')} → <b>${esc(v.vervanger||'geen goede vervanger')}</b>${v.reden?' · '+esc(v.reden):''}</div>`).join('')}</div>`:'')+(fl.length?gRecHTML(o,0):'<p class="note">Geen bruikbaar recept ontvangen.</p>')})}
/* opvolging na twee weken */
const FU_D=14;
function fuDue(){const now=Date.now();return steep.filter(b=>{const age=(now-(b.start||b.id))/864e5,fu=b.fu||[];if(age<FU_D||age>90||fu.length>=3||fu.some(x=>x.v==='slecht')||(b.fuSnooze||0)>now)return false;return !fu.length||now-fu[fu.length-1].t>=FU_D*864e5})}
function fuRender(){const c=$('fuCard');if(!c)return;const L=fuDue().slice(0,3);if(!L.length){c.style.display='none';return}c.style.display='';
 $('fuBody').innerHTML=L.map(b=>{const age=Math.floor((Date.now()-(b.start||b.id))/864e5),last=(b.fu||[]).slice(-1)[0];return`<div class="it" style="display:block;margin-bottom:8px"><b style="font-size:.88rem">${esc(b.name)}</b><div class="sub">${age} dagen geleden gemixt${last?' · vorige keer: '+({goed:'nog top',minder:'minder'}[last.v]||last.v):''}. Hoe smaakt hij nu?</div><div style="display:flex;gap:6px;margin-top:6px;flex-wrap:wrap"><button class="b2 sm" onclick="fuAns('${b.id}','goed')">😋 Nog top</button><button class="b2 sm" onclick="fuAns('${b.id}','minder')">😐 Minder</button><button class="b2 sm" onclick="fuAns('${b.id}','slecht')">🤢 Niet meer</button><button class="b2 sm" onclick="fuLater('${b.id}')">Later</button></div></div>`}).join('')}
function fuAns(id,v){const b=steep.find(x=>String(x.id)===String(id));if(!b)return;(b.fu=b.fu||[]).push({t:Date.now(),v});store('vape_steep_master',steep);fuRender();toast(v==='goed'?'😋 Genoteerd: nog top':v==='minder'?'😐 Genoteerd: minder':'🤢 Genoteerd: niet meer')}
function fuLater(id){const b=steep.find(x=>String(x.id)===String(id));if(!b)return;b.fuSnooze=Date.now()+2*864e5;store('vape_steep_master',steep);fuRender()}
setTimeout(()=>{try{const n=fuDue().length;if(n)toast('🗓️ '+n+' batch'+(n>1?'es':'')+' om op te volgen (tab Vandaag)')}catch{}},4500);
/* lade-etiket */
function laList(){const T={};inventory.concat(liquids).forEach(x=>{if(!x||!(x.room||x.case))return;const r=x.room||NOROOM,c=x.case||NOCASE;T[JSON.stringify([r,null])]=1;T[JSON.stringify([r,c])]=1});return Object.keys(T).sort((a,b)=>a.localeCompare(b,'nl'))}
function laInit(){const s=$('laSel');if(!s)return;const cur=s.value,L=laList();s.innerHTML=L.length?L.map(k=>{const[r,c]=JSON.parse(k);return`<option value='${esc(k)}'>${c===null?'🏠 '+esc(r)+' (hele kamer)':'🧳 '+esc(r)+' › '+esc(c)}</option>`}).join(''):'<option value="">Geen locaties ingesteld</option>';if(cur&&L.includes(cur))s.value=cur;laRender()}
function laItems(r,c){return inventory.concat(liquids).filter(x=>x&&!x.wish&&(+x.ml||0)>0&&(x.room||NOROOM)===r&&(c===null||(x.case||NOCASE)===c)).sort((a,b)=>String(a.name).localeCompare(String(b.name),'nl',{numeric:true}))}
function laDraw(r,c,W,H){const cv=document.createElement('canvas');cv.width=W;cv.height=H;const x=cv.getContext('2d'),s=Math.min(W,H)/600*(H<W?1.3:1),m=Math.round(Math.min(W,H)*.045),I=laItems(r,c),title=c===null?r:r+' › '+c,tot=I.reduce((a,i)=>a+(+i.ml||0),0);
 x.fillStyle='#fff';x.fillRect(0,0,W,H);x.strokeStyle='#000';x.lineWidth=6*s;x.strokeRect(m/2,m/2,W-m,H-m);x.textBaseline='alphabetic';
 const F=px=>{x.font=`bold ${Math.max(8,Math.round(px*s))}px "Courier New",monospace`},fit=(t,px,mw)=>{let p=px;F(p);while(p>9&&x.measureText(t).width>mw){p--;F(p)}return p};
 let qr=null;const head=[title,'Inhoud (E-Liquid Lab, '+today()+'):'];let n=I.length;
 const lines=k=>head.concat(I.slice(0,k).map(i=>i.name+' '+(+i.ml||0)+' ml')).concat(k<I.length?['… +'+(I.length-k)+' meer']:[]).join('\n'),qmax=Math.min(H*.45,W*.38);
 for(let k=I.length;k>=0;k=k>40?k-10:k-1){const q0=QR.make(lines(k));if(!q0)continue;const mp=Math.floor(qmax/(q0.n+8));if(mp>=3){qr={r:q0,mp,q:mp*(q0.n+8),k};break}}
 x.fillStyle='#000';x.textAlign='left';const tw=W-2*m-8*s;fit(title.toUpperCase(),34,tw);x.fillText(title.toUpperCase(),m*1.6,m*1.6+30*s);
 F(15);x.fillText(`${I.length} item${I.length===1?'':'s'} · ${Math.round(tot)} ml`,m*1.6,m*1.6+58*s);
 const lw=W-m*3.2-(qr?qr.q+14*s:0);let y=m*1.6+92*s,shown=0;F(15);
 for(const i of I){if(y>H-m*1.6)break;const t='• '+i.name+' '+(+i.ml||0)+'ml';let tt=t;while(tt.length>6&&x.measureText(tt).width>lw)tt=tt.slice(0,-2);x.fillText(tt+(tt!==t?'…':''),m*1.6,y);y+=22*s;shown++}
 if(shown<I.length){F(13);x.fillText('… +'+(I.length-shown)+' meer'+(qr&&qr.k>=I.length?' (staan wel in de QR)':''),m*1.6,Math.min(y,H-m*1.2))}
 if(qr)qrDraw(x,qr,W-m*1.4-qr.q,H-m*1.4-qr.q);
 return{cv,qr,n:I.length,shown}}
function laRender(){const s=$('laSel'),cv=$('laCv'),info=$('laInfo');if(!s||!cv)return;if(!s.value){cv.style.display='none';info.textContent='Geef eerst bij je aroma\'s of liquids een kamer en koffer op (✎ of de bulk-bewerking).';return}cv.style.display='';const[r,c]=JSON.parse(s.value),sp=labelSpec(),d=laDraw(r,c,sp.W,sp.H);cv.width=sp.W;cv.height=sp.H;cv.getContext('2d').drawImage(d.cv,0,0);cv.style.width=Math.min(sp.W*.7,520)+'px';
 info.textContent=`${sp.mw} × ${sp.mh} mm · ${d.n} item${d.n===1?'':'s'}`+(d.qr?(d.qr.k>=d.n?' · QR met alle inhoud':' · QR met de eerste '+d.qr.k+' items'):' · QR past niet op dit formaat')+(d.shown<d.n?' · lijst past niet volledig':'')}
function laPng(){const s=$('laSel');if(!s||!s.value)return;const[r,c]=JSON.parse(s.value),sp=labelSpec();exportCanvas(laDraw(r,c,sp.W,sp.H).cv,'lade_'+(r+'_'+(c||'')).replace(/\W+/g,'_')+'.png')}
async function laPrint(){const s=$('laSel');if(!s||!s.value)return;const[r,c]=JSON.parse(s.value),sp=labelSpec(),u=laDraw(r,c,sp.W,sp.H).cv.toDataURL('image/png');
 let st=$('pgStyle');if(!st){st=document.createElement('style');st.id='pgStyle';document.head.appendChild(st)}st.textContent=`@page{size:${sp.mw}mm ${sp.mh}mm;margin:0}`;
 let pa=$('pa');if(!pa){pa=document.createElement('div');pa.id='pa';document.body.appendChild(pa)}pa.innerHTML=`<img src="${u}" style="width:${sp.mw}mm;height:${sp.mh}mm;display:block">`;await pa.firstChild.decode().catch(()=>{});
 try{window.print()}catch{toast('⚠️ Printen is hier niet beschikbaar: download de PNG en print die op 100%')}}
/* dubbelcheck voor het etiket */
function labIssues(){const c=calc(),r=curRecipe(),out=[],nic=+r.targetNic||0,fl=curList().filter(f=>f.name&&+f.pct>0),tot=fl.reduce((a,f)=>a+(+f.pct||0),0),st=+($('lblSteep')?$('lblSteep').value:0)||0;
 if(!(c.ml>0))out.push(['e','Er is geen volume ingesteld.']);
 if(nic>20)out.push(['e',`Nicotine ${nic} mg/ml ligt boven 20 mg/ml, de gebruikelijke wettelijke grens voor e-liquid in de EU.`]);
 const sum=(c.nicMl||0)+(c.flMl||0)+(c.vgMl||0)+(c.pgMl||0)+(c.mixMl||0);if(c.ml>0&&Math.abs(sum-c.ml)>Math.max(.3,c.ml*.02))out.push(['w',`De delen tellen op tot ${sum.toFixed(1)} ml, niet ${c.ml} ml. Controleer je basis en premix.`]);
 if(Math.abs((+c.vg||0)+(+c.pg||0)-100)>.6)out.push(['w',`VG en PG tellen op tot ${((+c.vg||0)+(+c.pg||0)).toFixed(0)}%, niet 100%.`]);
 if(!fl.length)out.push(['w','Er staan geen aroma\'s op het recept.']);
 if(tot>25)out.push(['w',`Aroma totaal ${tot.toFixed(1)}% is hoog; boven ongeveer 20 tot 25% krijg je vaak een zwaar of chemisch resultaat.`]);
 fl.forEach(f=>{const L=findInv(f.name),mx=L&&(+L.max||0);if(mx&&+f.pct>mx)out.push(['w',`${f.name} zit op ${f.pct}%, boven het ingestelde maximum van ${mx}%.`])});
 const need=Math.max(0,...fl.map(f=>{const L=findInv(f.name);return L&&+L.steep||0}));if(need>st)out.push(['w',`Het etiket zegt steep ${st} dagen, maar een aroma vraagt om ongeveer ${need} dagen.`]);
 if(nic>0&&$('lblWarn')&&!$('lblWarn').checked)out.push(['w','De nicotinewaarschuwing staat uit terwijl dit recept nicotine bevat.']);
 if(!($('recipeName').value||'').trim())out.push(['w','Het recept heeft nog geen naam.']);
 if((window._lblSkip||0)>0)out.push(['w',`${window._lblSkip} aroma${window._lblSkip>1?"'s passen":' past'} niet op dit etiketformaat.`]);
 if($('lblQr')&&$('lblQr').checked&&/past niet/.test(window._qrNote||''))out.push(['w','De QR-code past niet op dit etiketformaat.']);
 return out}
function labCheck(){const el=$('lblCheck');if(!el)return;const I=labIssues();el.innerHTML=I.length?`<div class="it" style="display:block;text-align:left"><b style="font-size:.86rem">🔎 Dubbelcheck: ${I.length} punt${I.length>1?'en':''}</b>${I.map(([t,m])=>`<div class="sub">${t==='e'?'⛔':'⚠️'} ${esc(m)}</div>`).join('')}</div>`:'<div class="sub" style="color:var(--ok)">✅ Dubbelcheck: alles klopt (volume, VG/PG, nicotine, aroma\'s en steep).</div>'}
function labGuard(){const I=labIssues();try{labCheck()}catch{}const e=I.filter(x=>x[0]==='e');if(!e.length)return true;if(window._lgT&&Date.now()-window._lgT<10000)return true;window._lgT=Date.now();toast('⛔ '+e.length+' punt'+(e.length>1?'en':'')+' eerst bekijken. Tik nogmaals om toch door te gaan.');return false}

/* ===== v5.9.3: verbruik volgen via niveaumeting ===== */
const lvRho=l=>{const v=Math.min(1,Math.max(0,(+l.vg||0)/100));return v*D.VG+(1-v)*D.PG};
function lvSel(){const s=$('lvL');if(!s)return;const l=liq(s.value),m=$('lvM').value,me=(l&&l.meas)||{};
 $('lvGt').style.display=m==='g'?'':'none';$('lvCp').style.display=m==='pct'||m==='mm'?'':'none';$('lvHt').style.display=m==='mm'?'':'none';
 if(m==='g'&&$('lvTare')&&me.tare!=null)$('lvTare').value=me.tare;if((m==='pct'||m==='mm')&&me.cap!=null)$('lvCap').value=me.cap;if(m==='mm'&&me.hFull!=null)$('lvHf').value=me.hFull;
 $('lvUnit').textContent={ml:'ml in de fles',g:'gram (fles + liquid)',pct:'% gevuld',mm:'mm vloeistofhoogte'}[m];
 $('lvRho').textContent=m==='g'&&l?`Dichtheid ca. ${lvRho(l).toFixed(3)} g/ml (op basis van ${l.vg}VG/${100-l.vg}PG)`:''}
function lvCalc(l,m,v){const me=l.meas||{};let ml=null,err='';
 if(!(v>=0)){err='Vul een meting in.'}
 else if(m==='ml')ml=v;
 else if(m==='g'){const t=parseFloat($('lvTare').value);if(isNaN(t)||t<0)err='Vul het gewicht van het lege flesje in.';else if(v<t)err='Het gewicht is lager dan het lege flesje.';else{ml=(v-t)/lvRho(l);me.tare=t}}
 else if(m==='pct'){const c=parseFloat($('lvCap').value);if(!(c>0))err='Vul de inhoud van de fles in (ml).';else if(v>100)err='Meer dan 100% kan niet.';else{ml=c*v/100;me.cap=c}}
 else if(m==='mm'){const c=parseFloat($('lvCap').value),h=parseFloat($('lvHf').value);if(!(c>0)||!(h>0))err='Vul de flesinhoud (ml) en de hoogte bij een volle fles (mm) in.';else{ml=Math.min(c,c*v/h);me.cap=c;me.hFull=h}}
 if(ml!=null)l.meas=me;return{ml,err}}
function lvSave(){const l=liq($('lvL').value);if(!l)return toast('⚠️ Kies eerst een liquid');const m=$('lvM').value,v=parseFloat(String($('lvV').value).replace(',','.')),r=lvCalc(l,m,v);
 if(r.err)return toast('⚠️ '+r.err);const ml=+r.ml.toFixed(1);undoPush('Niveau gemeten');
 (l.lv=l.lv||[]).push({t:Date.now(),ml});l.lv=l.lv.slice(-60);l.ml=ml;svLiq();$('lvV').value='';renderLiquids();renderBlend();lvRender();toast(`📏 ${l.name}: ${ml} ml genoteerd`)}
function lvStats(l){const a=(l.lv||[]).slice().sort((x,y)=>x.t-y.t);let used=0,ms=0,last=null;
 for(let i=1;i<a.length;i++){const d=a[i-1].ml-a[i].ml,dt=a[i].t-a[i-1].t;if(dt<3*36e5||a[i].rst)continue;if(d<-.5)continue;const u=Math.max(0,d);used+=u;ms+=dt;last={u,dt}}
 const days=ms/864e5,rate=days>=1?used/days:null,left=a.length?a[a.length-1].ml:0,empty=rate>0?left/rate:null;return{a,used,days,rate,left,empty,last}}
function lvSpark(a){if(a.length<2)return'';const p=a.slice(-20),t0=p[0].t,t1=p[p.length-1].t||1,mx=Math.max(...p.map(x=>x.ml),1),W=120,H=28;
 return`<svg width="${W}" height="${H}" viewBox="0 0 ${W} ${H}" style="flex:none"><polyline fill="none" stroke="var(--ac)" stroke-width="2" points="${p.map(x=>((t1===t0?0:(x.t-t0)/(t1-t0))*(W-4)+2).toFixed(1)+','+(H-3-(x.ml/mx)*(H-6)).toFixed(1)).join(' ')}"/></svg>`}
function lvRender(){const el=$('lvBody');if(!el)return;const s=$('lvL');if(s){const cur=s.value;s.innerHTML=liquids.length?liquids.map(l=>`<option value="${l.id}">${esc(l.name)} (${l.ml} ml)</option>`).join(''):'<option value="">Nog geen liquids</option>';if(cur&&liq(cur))s.value=cur;lvSel()}
 const L=liquids.filter(l=>(l.lv||[]).length);if(!L.length){el.innerHTML='<p class="note">Nog geen metingen. Meet een flesje, bijvoorbeeld nu en over een paar dagen opnieuw, dan berekent de app je verbruik.</p>';return}
 let tot=0,n=0;const rows=L.map(l=>{const S=lvStats(l);if(S.rate!=null){tot+=S.rate;n++}
  const dt=new Date(S.a[S.a.length-1].t).toLocaleDateString('nl-BE',{day:'numeric',month:'short'});
  return`<div class="it" style="display:block;margin-bottom:8px"><div style="display:flex;justify-content:space-between;gap:8px;align-items:center"><div style="min-width:0"><b style="font-size:.86rem">${esc(l.name)}</b><div class="sub">${S.a.length} meting${S.a.length>1?'en':''} · laatst ${S.left} ml (${dt})</div></div>${lvSpark(S.a)}</div>${S.rate!=null?`<div class="sub" style="margin-top:4px">📉 <b>${S.rate.toFixed(2)} ml/dag</b>${S.empty!=null?' · leeg over ongeveer '+(S.empty<1?'minder dan een dag':Math.round(S.empty)+' dagen'):''}${S.last?' · laatste periode '+(S.last.u/(S.last.dt/864e5)).toFixed(2)+' ml/dag':''}</div>`:'<div class="sub" style="margin-top:4px;opacity:.8">Nog te weinig tijd tussen metingen (minstens een dag) om een verbruik te berekenen.</div>'}<div style="margin-top:6px"><button class="b2 sm" onclick="lvClear('${l.id}')">Metingen wissen</button></div></div>`}).join('');
 el.innerHTML=(n?`<div class="it" style="display:block;margin-bottom:8px;border-color:var(--ok)"><b>Samen: ${tot.toFixed(2)} ml per dag</b><div class="sub">Uit ${n} liquid${n>1?'s':''} met genoeg metingen. Dat is ongeveer ${(tot*30).toFixed(0)} ml per maand.</div><button class="b1 sm" style="margin-top:6px" onclick="lvUse(${tot.toFixed(2)})">Gebruik als mijn verbruik</button></div>`:'')+rows}
function lvUse(v){$('pDay').value=v;savePrice();toast('✅ Verbruik ingesteld op '+v+' ml per dag')}
function lvClear(id){const l=liq(id);if(!l)return;undoPush('Metingen gewist');l.lv=[];svLiq();lvRender()}

/* ===== v5.9.4: grote fles verdelen over kleinere flesjes ===== */
var SP=[{n:5,ml:10}];
function spRender(){const s=$('spL');if(!s)return;const cur=s.value;s.innerHTML=liquids.length?liquids.map(l=>`<option value="${l.id}">${esc(l.name)} (${l.ml} ml)</option>`).join(''):'<option value="">Nog geen liquids</option>';if(cur&&liq(cur))s.value=cur;
 $('spRows').innerHTML=SP.map((r,i)=>`<div class="fr"><input type="number" min="1" step="1" value="${r.n}" oninput="spSet(${i},'n',this.value)" style="width:70px"><span class="sub">flesjes van</span><input type="number" min="0.5" step="0.5" value="${r.ml}" oninput="spSet(${i},'ml',this.value)" style="width:80px"><span class="sub">ml</span>${SP.length>1?`<button class="x" onclick="spDel(${i})">✕</button>`:''}</div>`).join('');spPrev()}
const spSet=(i,k,v)=>{SP[i][k]=parseFloat(v)||0;spPrev()};
const spAdd=()=>{SP.push({n:1,ml:10});spRender()};
const spDel=i=>{SP.splice(i,1);spRender()};
function spPlan(){const l=liq(($('spL')||{}).value);if(!l)return null;const rows=SP.filter(r=>r.n>0&&r.ml>0).map(r=>({n:Math.floor(r.n),ml:r.ml})).filter(r=>r.n>0),tot=rows.reduce((a,r)=>a+r.n*r.ml,0);return{l,rows,tot,rest:+((+l.ml||0)-tot).toFixed(2),cnt:rows.reduce((a,r)=>a+r.n,0)}}
function spPrev(){const e=$('spPrev');if(!e)return;const p=spPlan();if(!p){e.textContent='';return}
 if(!p.rows.length){e.textContent='Vul aantal en grootte in.';e.style.color='';return}
 e.innerHTML=`${p.rows.map(r=>r.n+'×'+r.ml+' ml').join(' + ')} = <b>${+p.tot.toFixed(2)} ml</b> in ${p.cnt} flesje${p.cnt>1?'s':''}. ${p.rest<-.05?`⛔ Dat is ${(-p.rest).toFixed(1)} ml meer dan er in de grote fles zit (${p.l.ml} ml).`:`Rest in de grote fles: <b>${Math.max(0,p.rest)} ml</b>.`}`;e.style.color=p.rest<-.05?'#fb7185':''}
function spGo(){const p=spPlan();if(!p)return toast('⚠️ Kies eerst een liquid');if(!p.rows.length)return toast('⚠️ Vul aantal en grootte in');if(p.rest<-.05)return toast('⛔ Er zit niet genoeg in de grote fles');
 const l=p.l,suf=($('spSuf').value||'flesje').trim()||'flesje',drop=$('spDrop').checked,idx=liquids.indexOf(l);undoPush('Fles verdeeld');
 const mk=[];let k=0;p.rows.forEach(r=>{for(let j=0;j<r.n;j++){k++;const o=structuredClone(l);delete o.lv;delete o.meas;o.id=Date.now()+k;o.name=`${l.name} (${suf} ${k}/${p.cnt})`;o.ml=r.ml;o.parentId=l.id;o.note=[l.note,'verdeeld uit '+l.name+' op '+today()].filter(Boolean).join(' · ');mk.push(o)}});
 const rest=Math.max(0,p.rest);let removed=false;
 if(drop&&rest<.5){liquids.splice(idx,1);blend=blend.filter(b=>String(b.id)!==String(l.id));removed=true}else{l.ml=rest;if((l.lv||[]).length)l.lv.push({t:Date.now(),ml:rest,rst:true})}
 liquids.splice(removed?idx:idx+1,0,...mk);svLiq();renderLiquids();renderBlend();calculate();lvRender();spRender();
 toast(`🍶 ${p.cnt} flesje${p.cnt>1?'s':''} aangemaakt${removed?' (grote fles weggehaald)':', rest '+rest+' ml'}`)}

/* ===== v5.9.5: pods en coils per toestel bijhouden ===== */
const POD_D=14,podLife=d=>+d.life||POD_D,podCur=d=>{const p=(d.pods||[]).slice(-1)[0];return p&&!p.end?p:null};
const podAgeD=p=>(Date.now()-p.t)/864e5,podHist=d=>(d.pods||[]).filter(p=>p.end&&p.end-p.t>=6*36e5);
function podAvg(d){const h=podHist(d);return h.length?h.reduce((a,p)=>a+(p.end-p.t)/864e5,0)/h.length:null}
function podState(d){const p=podCur(d);if(!p)return{k:'none',t:'Geen pod',c:'var(--tx)'};const a=podAgeD(p),L=podLife(d),LM=+d.lifeMl||0,mlu=LM?pfSum(pfSince(d,p.t)):0,r=Math.max(a/L,LM?mlu/LM:0);return r>=1?{k:'red',t:'🔴 Vervangen',c:'#fb7185',a,L,p,r}:r>=.8?{k:'orange',t:'🟠 Bijna',c:'var(--am)',a,L,p,r}:{k:'green',t:'🟢 Goed',c:'var(--ok)',a,L,p,r}}
const podFmt=t=>new Date(t).toLocaleDateString('nl-BE',{day:'numeric',month:'short'});
function podDate(id){const v=($('pd-'+id)||{}).value;if(!v)return Date.now();if(v===new Date().toISOString().slice(0,10))return Date.now();const t=new Date(v+'T12:00:00').getTime();return isNaN(t)?Date.now():Math.min(t,Date.now())}
function podAlerts(){const due=devs.filter(d=>{const s=podState(d);return s.k==='red'||s.k==='orange'});const low=podinv.filter(piLow),lw=low.length?'📦 Podvoorraad laag: '+low.map(x=>x.name+' ('+(+x.qty)+')').join(', ')+'.':'';if(!due.length)return lw;return (lw?lw+' ':'')+'🔧 Pod: '+due.map(d=>{const s=podState(d);return d.name+(s.k==='red'?' is aan vervanging toe':' bijna ('+Math.round(s.r*100)+'% van de levensduur)')}).join(', ')+'.'}
function podRender(){try{piRender();wkRender();trRender();bnRender();ntSnap()}catch{}const el=$('podBody');if(!el)return;
 if(!devs.length){el.innerHTML='<p class="note">Voeg hieronder je toestellen toe. Heb je er twee van hetzelfde model, zet dan het aantal op 2, dan krijgen ze elk een eigen teller (A en B).</p>'+podAddForm();return}
 const now=Date.now();let n30=0,cost30=0;
 const rows=devs.map(d=>{const s=podState(d),p=podCur(d),av=podAvg(d),h=podHist(d),L=podLife(d),pct=p?Math.min(100,s.r*100):0,last30=(d.pods||[]).filter(x=>now-x.t<30*864e5).length;n30+=last30;if(+d.podPrice)cost30+=last30*d.podPrice;
  const liqOpts='<option value="">–</option>'+liquids.map(l=>`<option value="${l.id}"${String(l.id)===String(d.liq)?' selected':''}>${esc(l.name)}</option>`).join('');
  return`<div class="it" style="display:block;margin-bottom:10px"><div style="display:flex;justify-content:space-between;gap:8px;align-items:center"><b style="font-size:.9rem">${esc(d.name)}</b><span class="sub" style="color:${s.c};font-weight:700">${s.t}</span></div>
 <div class="sub">${esc(d.type||'')}${p?` · pod ${Math.floor(s.a)} dagen oud (geplaatst ${podFmt(p.t)}), levensduur ${L} dagen`:' · nog geen pod geregistreerd'}</div>
 ${p?`<div style="height:6px;border-radius:4px;background:var(--in);margin:6px 0;overflow:hidden"><div style="height:100%;width:${pct.toFixed(0)}%;background:${s.c}"></div></div>`:''}
 ${h.length?`<div class="sub">Gemiddeld ${av.toFixed(1)} dagen per pod (${h.length} vervangen)${last30?' · '+last30+' gestart in de laatste 30 dagen':''}${+d.podPrice&&av?' · ca. €'+(30/av*d.podPrice).toFixed(2)+' per maand':''}</div>`:''}
 ${av&&Math.abs(av-L)>=1.5?`<div class="sub"><button class="b2 sm" style="margin:4px 0" onclick="podSet('${d.id}','life',${av.toFixed(1)})">Gebruik gemiddelde (${av.toFixed(0)} d) als levensduur</button></div>`:''}
 ${pfRow(d)}
 <div style="display:flex;gap:6px;margin-top:8px;flex-wrap:wrap">${p?`<select id="pr-${d.id}" style="flex:1;min-width:130px"><option value="op">Op / einde levensduur</option><option value="smaak">Smaak weg</option><option value="lek">Lekt</option><option value="droog">Droge trek / verbrand</option><option value="preventief">Preventief</option><option value="anders">Anders</option></select><button class="b1 sm big" onclick="podSwap('${d.id}')">🔄 Pod vervangen</button>`:`<button class="b1 sm big" style="flex:1" onclick="podSwap('${d.id}')">▶️ Start pod-teller</button>`}${(d.pods||[]).length?`<button class="b2 sm" onclick="podUndo('${d.id}')">↩️ Laatste terug</button>`:''}</div>${pfSetBlock(d)}</div>`}).join('');
 el.innerHTML=`<div class="it" style="display:block;margin-bottom:10px;border-color:var(--ac)"><b>Samen</b><div class="sub">${devs.length} toestel${devs.length>1?'len':''} · ${n30} pod${n30===1?'':'s'} in gebruik genomen in de laatste 30 dagen${cost30?' · ca. €'+cost30.toFixed(2):''}${pfTotal()}</div></div>`+rows+pfSettings()+`<details style="margin-top:6px"><summary class="sub" style="cursor:pointer">+ Toestel toevoegen</summary>${podAddForm()}</details>`}
function podAddForm(){return`<div class="g2" style="margin-top:8px"><input id="paName" placeholder="Naam (bijv. Wenax M2)"><input id="paN" type="number" min="1" max="6" step="1" value="1" placeholder="Aantal"></div><button class="b2" style="margin-top:8px;width:100%" onclick="podAddDev()">+ Toevoegen met pod-teller</button>`}
function podAddDev(){const nm=($('paName').value||'').trim(),n=Math.max(1,Math.min(6,parseInt($('paN').value)||1));if(!nm)return toast('Geef het toestel een naam');undoPush('Toestel toegevoegd');
 for(let i=0;i<n;i++)devs.push({id:Date.now()+i,name:n>1?nm+' '+String.fromCharCode(65+i):nm,type:'Pod',w:0,ohm:0,pods:[{t:Date.now()}]});store('vape_devs',devs);podRender();try{renderDev()}catch{}toast('⚙️ '+n+' toestel'+(n>1?'len':'')+' toegevoegd, pod-teller gestart')}
function podSet(id,k,v){const d=devOf(id);if(!d)return;if(k==='liq')d.liq=v||'';else d[k]=parseFloat(v)>0?+parseFloat(v):(k==='podPrice'?0:POD_D);store('vape_devs',devs);podRender()}
function podSwap(id){const d=devOf(id);if(!d)return;const t=podDate(id),c=podCur(d);if(c&&t<=c.t)return toast('⚠️ Kies een datum na het plaatsen van de vorige pod ('+podFmt(c.t)+')');undoPush('Pod vervangen');
 if(c){c.end=t;c.reason=($('pr-'+id)||{}).value||'op'}const tp=d.podType?podinv.find(x=>String(x.id)===String(d.podType)):null,np={t};if(tp){np.type=tp.id;if(c&&!c.type)c.type=tp.id}let it='';if(tp&&c){if(+tp.qty>0){tp.qty--;np.inv=tp.id;it=' · voorraad '+tp.name+': '+tp.qty}else it=' · ⚠️ voorraad '+tp.name+' stond al op 0';store('vape_podinv',podinv)}(d.pods=d.pods||[]).push(np);d.pods=d.pods.slice(-60);store('vape_devs',devs);podRender();toast((c?'🔄 Pod vervangen bij '+d.name:'▶️ Teller gestart voor '+d.name)+it)}
function podUndo(id){const d=devOf(id);if(!d||!(d.pods||[]).length)return;undoPush('Pod-actie ongedaan');const last=d.pods.pop();if(last&&last.inv){const tp=piGet(last.inv);if(tp){tp.qty=(+tp.qty||0)+1;store('vape_podinv',podinv)}}if(d.pods.length){const p=d.pods[d.pods.length-1];if(p.end&&last&&Math.abs(p.end-last.t)<1000){delete p.end;delete p.reason}}store('vape_devs',devs);podRender();toast('↩️ Laatste pod-actie teruggedraaid')}
setTimeout(()=>{try{const a=podAlerts();if(a)toast(a)}catch{}},5200);

/* ===== v5.10.0: vultellers, podvoorraad, kosten, snel loggen ===== */
let podinv=load('vape_podinv',[]);
const FILL_ML=1.5,fillMl=d=>+d.fillMl>0?+d.fillMl:FILL_ML,fmtMl=x=>(Math.round(x*10)/10).toString().replace('.',','),eur=x=>'€'+(+x||0).toFixed(2).replace('.',',');
const lsNum=(k,d)=>{try{const v=JSON.parse(localStorage.getItem(k));return v==null||isNaN(+v)?d:+v}catch{return d}};
const pfSince=(d,t0,t1)=>(d.fills||[]).filter(f=>f.t>=t0&&(t1==null||f.t<t1));
const pfDay0=()=>{const x=new Date();x.setHours(0,0,0,0);return x.getTime()},pfSum=a=>a.reduce((s,x)=>s+(+x.ml||0),0);
function pfStats(d){const f=d.fills||[],c=podCur(d),td=pfSince(d,pfDay0()),cur=c?pfSince(d,c.t):[],H=podHist(d),h=H.map(p=>pfSince(d,p.t,p.end)).filter(a=>a.length),w=pfSince(d,Date.now()-7*864e5);
 const span=f.length?Math.max(1,Math.min(7,(Date.now()-f[0].t)/864e5)):1;
 return{td,cur,n:f.length,avgPod:h.length?h.reduce((a,x)=>a+x.length,0)/h.length:null,avgMl:h.length?h.reduce((a,x)=>a+pfSum(x),0)/h.length:null,perDay:f.length?pfSum(w)/span:0}}
function pfRate(){const now=Date.now(),a=devs.flatMap(d=>pfSince(d,now-14*864e5));if(!a.length)return null;const first=Math.min(...a.map(f=>f.t)),span=Math.min(14,(now-first)/864e5);return span<2?null:{rate:pfSum(a)/Math.max(2,span),days:span}}
function pfSyncDay(){if(!lsNum('vape_fillauto',0))return;const r=pfRate();if(!r)return;try{$('pDay').value=r.rate.toFixed(2);savePrice()}catch{}}
function pfRow(d){const s=pfStats(d),ml=fillMl(d),LM=+d.lifeMl||0;
 return phLine(d)+`<div class="sub" style="margin-top:6px">💧 Vandaag ${s.td.length}× (${fmtMl(pfSum(s.td))} ml) · deze pod ${s.cur.length}× (${fmtMl(pfSum(s.cur))} ml${LM?' van '+fmtMl(LM)+' ml':''})${s.avgPod?' · gemiddeld '+s.avgPod.toFixed(1).replace('.',',')+'× ('+fmtMl(s.avgMl)+' ml) per pod':''}${s.perDay?' · ca. '+fmtMl(s.perDay)+' ml/dag':''}</div>
 ${s.avgMl&&Math.abs(s.avgMl-LM)>=Math.max(.5,.1*LM)?`<div class="sub"><button class="b2 sm" style="margin:4px 0" onclick="pfSet('${d.id}','lifeMl',${s.avgMl.toFixed(1)})">Gebruik gemiddelde (${fmtMl(s.avgMl)} ml) als levensduur in ml</button></div>`:''}
 <div style="display:flex;gap:6px;margin-top:6px"><button class="b1 sm big" style="flex:1" onclick="pfAdd('${d.id}')">💧 Opgevuld (+${fmtMl(ml)} ml)</button>${s.n?`<button class="b2 sm" onclick="pfUndo('${d.id}')" aria-label="Laatste vulling ongedaan maken" title="Laatste vulling ongedaan maken">↩️</button>`:''}</div>`}
const pfOpen=new Set(),piOpen=new Set();
function pfTog(id,o){o?pfOpen.add(String(id)):pfOpen.delete(String(id))}
function piTog(id,o){o?piOpen.add(String(id)):piOpen.delete(String(id))}
function pfSetBlock(d){const ml=fillMl(d),LM=+d.lifeMl||0,L=podLife(d),tdy=dqMax(),
 liqOpts='<option value="">–</option>'+liquids.map(l=>`<option value="${l.id}"${String(l.id)===String(d.liq)?' selected':''}>${esc(l.name)}</option>`).join(''),
 opt='<option value="">–</option>'+podinv.filter(x=>gzFits(x,d)||String(x.id)===String(d.podType)).map(x=>`<option value="${x.id}"${String(x.id)===String(d.podType)?' selected':''}>${esc(x.name)}</option>`).join('');
 return`<details style="margin-top:8px"${pfOpen.has(String(d.id))?' open':''} ontoggle="pfTog('${d.id}',this.open)"><summary class="sub" style="cursor:pointer">⚙️ Instellingen en datum van wissel</summary>
 <div class="g2" style="margin-top:8px"><div class="fg"><label>In het toestel</label><select onchange="podSet('${d.id}','liq',this.value)">${liqOpts}</select></div><div class="fg"><label>Datum wissel</label><input type="date" id="pd-${d.id}" value="${tdy}" max="${tdy}"></div></div>
 <div class="g2" style="margin-top:8px"><div class="fg"><label>Levensduur (dagen)</label><input type="number" min="1" step="1" value="${L}" onchange="podSet('${d.id}','life',this.value)"></div><div class="fg"><label>Prijs per pod (€)</label><input type="number" min="0" step="0.1" value="${d.podPrice||''}" onchange="podSet('${d.id}','podPrice',this.value)"></div></div>
 <div class="g2" style="margin-top:8px"><div class="fg"><label>Type pod</label><select onchange="pfSet('${d.id}','podType',this.value)">${opt}</select></div><div class="fg"><label>ml per vulling</label><input type="number" min="0.1" step="0.1" value="${ml}" onchange="pfSet('${d.id}','fillMl',this.value)"></div></div>
 <div class="fg" style="margin-top:8px"><label>🕓 Vulling van eerder toevoegen</label><div style="display:flex;gap:8px"><input type="datetime-local" style="flex:1;min-width:0" id="pp-${d.id}" max="${dqMax()}T23:59"><button class="b2 sm" onclick="pfAddPast('${d.id}')">+ Toevoegen</button></div></div>
 <div class="g2" style="margin-top:8px"><div class="fg"><label>Levensduur in ml (optioneel)</label><input type="number" min="0" step="1" value="${LM||''}" placeholder="bijv. 20" onchange="pfSet('${d.id}','lifeMl',this.value)"></div><div></div></div></details>`}
function pfTotal(){const a=devs.flatMap(d=>pfSince(d,pfDay0())),g=lsNum('vape_dgoal',0);return a.length||g?' · vandaag '+a.length+'× opgevuld ('+fmtMl(pfSum(a))+(g?' van '+fmtMl(g):'')+' ml)':''}
function pfSettings(){const r=pfRate(),g=lsNum('vape_dgoal',0),ld=lsNum('vape_podlead',14),au=lsNum('vape_fillauto',0);
 return`<div class="it" style="display:block;margin:6px 0 10px"><b style="font-size:.86rem">⚙️ Instellingen vullen en voorraad</b>
 <div class="g2" style="margin-top:8px"><div class="fg"><label>Dagdoel (ml, 0 = uit)</label><input type="number" min="0" step="0.5" value="${g||''}" placeholder="0" onchange="pfCfg('vape_dgoal',this.value)"></div><div class="fg"><label>Voorraad melden bij ≤ (dagen)</label><input type="number" min="0" step="1" value="${ld}" onchange="pfCfg('vape_podlead',this.value)"></div></div>
 ${r?`<div class="sub" style="margin-top:8px">Uit je vullingen: ca. <b>${fmtMl(r.rate)} ml per dag</b> (laatste ${Math.round(r.days)} dagen).</div>`:'<div class="sub" style="margin-top:8px">Na twee dagen vullen berekent de app je echte verbruik per dag.</div>'}
 <label style="display:flex;gap:8px;align-items:center;margin-top:6px;font-size:.82rem"><input type="checkbox" class="cbx" ${au?'checked':''} onchange="pfCfg('vape_fillauto',this.checked?1:0)"> Gebruik dit als mijn verbruik per dag (Kosten en voorraadduur)</label>${r&&!au?`<button class="b2 sm" style="margin-top:6px" onclick="pfCfg('vape_fillnow',1)">Eenmalig overnemen (${fmtMl(r.rate)} ml/dag)</button>`:''}${ntUI()}</div>`}
function pfCfg(k,v){if(k==='vape_fillnow'){const r=pfRate();if(r){$('pDay').value=r.rate.toFixed(2);savePrice();toast('✅ Verbruik ingesteld op '+fmtMl(r.rate)+' ml per dag')}}else{store(k,Math.max(0,parseFloat(v)||0));if(k==='vape_fillauto')pfSyncDay()}podRender()}
function pfAdd(id,quiet,at){const d=devOf(id);if(!d)return;const f={t:at||Date.now(),ml:fillMl(d)},l=d.liq?liq(d.liq):null;let tl='';
 if(l){f.nc=+l.nic||0;const take=Math.min(+l.ml||0,f.ml);if(take>0){l.ml=+((+l.ml)-take).toFixed(2);f.lq=l.id;f.dl=take;svLiq();try{renderLiquids();renderBlend()}catch{}}tl=' · '+l.name+': nog '+fmtMl(l.ml)+' ml'+(l.ml<3?' ⚠️ bijna leeg':'')}
 (d.fills=d.fills||[]).push(f);if(at)d.fills.sort((x,y)=>x.t-y.t);d.fills=d.fills.slice(-4000);store('vape_devs',devs);pfSyncDay();podRender();
 const tot=pfSum(devs.flatMap(x=>pfSince(x,pfDay0()))),g=lsNum('vape_dgoal',0),n=pfSince(d,pfDay0()).length;
 let gm='';if(g>0)gm=tot>g?' · ⚠️ dagdoel van '+fmtMl(g)+' ml overschreden ('+fmtMl(tot)+' ml)':tot>=.8*g?' · bijna aan je dagdoel ('+fmtMl(tot)+' van '+fmtMl(g)+' ml)':' · '+fmtMl(tot)+' van '+fmtMl(g)+' ml';
 if(!quiet)toast('💧 '+d.name+': +'+fmtMl(f.ml)+' ml · vandaag '+n+'×'+tl+gm);return f}
function pfUndo(id){const d=devOf(id);if(!d||!(d.fills||[]).length)return;const f=d.fills.pop();if(f&&f.lq){const l=liq(f.lq);if(l){l.ml=+((+l.ml||0)+(f.dl||0)).toFixed(2);svLiq();try{renderLiquids();renderBlend()}catch{}}}store('vape_devs',devs);pfSyncDay();podRender();toast('↩️ Laatste vulling verwijderd')}
function pfSet(id,k,v){const d=devOf(id);if(!d)return;if(k==='podType')d.podType=v||'';else if(parseFloat(v)>0)d[k]=+parseFloat(v);else delete d[k];store('vape_devs',devs);podRender()}
/* snel loggen: header-knop en snelkoppeling */
function qfClose(){const e=$('qfDlg');if(e)e.remove()}
function qfOpen(){if(!devs.length){switchTab('today');return toast('Voeg eerst een toestel toe bij Pods en toestellen')}
 if(devs.length===1){pfAdd(devs[0].id);return}
 qfClose();const el=document.createElement('div');el.id='qfDlg';el.style.cssText='position:fixed;inset:0;background:rgba(0,0,0,.55);z-index:9999;display:flex;align-items:flex-end;justify-content:center';el.onclick=e=>{if(e.target===el)qfClose()};
 el.innerHTML='<div class="card" style="width:min(420px,100%);margin:0;border-radius:16px 16px 0 0;max-height:80vh;overflow:auto"><div class="ch"><span class="ct">💧 Welk toestel opgevuld?</span></div><div id="qfBody"></div><button class="b2" style="width:100%;margin-top:8px" onclick="qfClose()">Sluiten</button></div>';document.body.appendChild(el);qfDraw()}
function qfDraw(){const b=$('qfBody');if(!b)return;b.innerHTML=devs.map(d=>{const n=pfSince(d,pfDay0()).length;return`<button class="b1" style="width:100%;margin-bottom:8px;display:flex;justify-content:space-between" onclick="pfAdd('${d.id}');qfDraw()"><span>💧 ${esc(d.name)}</span><span>+${fmtMl(fillMl(d))} ml · vandaag ${n}×</span></button>`}).join('')}
/* voorraad */
const piGet=id=>podinv.find(x=>String(x.id)===String(id));
function piDays(x){const ds=devs.filter(d=>String(d.podType)===String(x.id));if(!ds.length||!(+x.qty>0))return null;const rate=ds.reduce((s,d)=>s+1/(podAvg(d)||podLife(d)),0);return rate>0?+x.qty/rate:null}
function piLow(x){const dl=piDays(x),ld=lsNum('vape_podlead',14);return +x.qty<=+x.min||(ld>0&&dl!=null&&dl<=ld)}
const piTgt=x=>+x.tgt>0?+x.tgt:Math.max(6,(+x.min||0)*3);
function piStats(x){const P=[];devs.forEach(d=>(d.pods||[]).forEach(p=>{if(p.end&&p.end-p.t>=6*36e5&&String(p.type)===String(x.id))P.push({d,p})}));if(!P.length)return null;
 const days=P.reduce((s,o)=>s+(o.p.end-o.p.t)/864e5,0)/P.length,fl=P.map(o=>pfSince(o.d,o.p.t,o.p.end)),ml=fl.reduce((s,a)=>s+pfSum(a),0)/P.length,nf=fl.reduce((s,a)=>s+a.length,0)/P.length;
 return{n:P.length,days,ml,nf,perDay:+x.price>0&&days>0?x.price/days:null}}
function piOrder(){const L=podinv.filter(piLow).map(x=>({x,q:Math.max(1,piTgt(x)-(+x.qty||0))}));if(!L.length)return'';let tot=0;
 const lines=L.map(({x,q})=>{const c=q*(+x.price||0);tot+=c;return'- '+q+'× '+x.name+(+x.price?' ('+eur(c)+')':'')});
 return'Bestellijst pods ('+today()+')\n'+lines.join('\n')+(tot?'\nTotaal ca. '+eur(tot):'')}
function piOrderCopy(){const t=piOrder();if(!t)return toast('Niets bij te bestellen');copy(t,'📋 Bestellijst gekopieerd')}
function piRender(){const el=$('piBody');if(!el)return;
 const tot=podinv.reduce((s,x)=>s+(+x.qty||0),0),val=podinv.reduce((s,x)=>s+(+x.qty||0)*(+x.price||0),0),ord=piOrder(),SS=podinv.map(x=>[x,piStats(x)]),best=SS.filter(([x,s])=>s&&s.perDay&&s.n>=2).sort((a,b)=>a[1].perDay-b[1].perDay);
 const rows=podinv.map(x=>{const low=piLow(x),used=devs.filter(d=>String(d.podType)===String(x.id)).map(d=>d.name),dl=piDays(x),st=(SS.find(y=>y[0]===x)||[])[1];
  return`<div class="it" style="display:block;margin-bottom:8px${low?';border-color:var(--am)':''}"><div style="display:flex;justify-content:space-between;align-items:center;gap:8px"><b>${esc(x.name)}</b><span class="sub" style="color:${low?'var(--am)':'var(--ok)'};font-weight:700">${+x.qty} stuks${low?' · bijna op':''}</span></div>
 <div class="sub">${used.length?'Gebruikt in: '+esc(used.join(', ')):'Nog aan geen toestel gekoppeld (kies dat bij het toestel)'}${dl?' · reikt nog ca. '+Math.round(dl)+' dagen':''}</div>
 ${st?`<div class="sub">📊 ${st.n} pod${st.n>1?'s':''} gebruikt · Ø ${fmtMl(st.days)} dagen · ${fmtMl(st.ml)} ml · ${st.nf.toFixed(1).replace('.',',')} vullingen${st.perDay?' · '+eur(st.perDay)+' per dag':''}</div>`:'<div class="sub">📊 Statistiek verschijnt na je eerste vervangen pod van dit type</div>'}${rsLine(x)}
 <div style="display:flex;gap:6px;margin-top:6px;flex-wrap:wrap"><button class="b2 sm" onclick="piQty('${x.id}',-1)">−1</button><button class="b2 sm" onclick="piQty('${x.id}',1)">+1</button><button class="b2 sm" onclick="piQty('${x.id}',2)">+2</button><button class="b2 sm" onclick="piQty('${x.id}',5)">+5</button><button class="b2 sm" style="margin-left:auto" onclick="piDel('${x.id}')">🗑️</button></div>
 <details style="margin-top:8px"${piOpen.has(String(x.id))?' open':''} ontoggle="piTog('${x.id}',this.open)"><summary class="sub" style="cursor:pointer">✏️ Bewerken (aantal, drempel, naam, prijs)</summary><div class="g2" style="margin-top:8px"><div class="fg"><label>Aantal</label><input type="number" min="0" step="1" value="${+x.qty}" onchange="piSet('${x.id}','qty',this.value)"></div><div class="fg"><label>Melden bij ≤ stuks</label><input type="number" min="0" step="1" value="${+x.min}" onchange="piSet('${x.id}','min',this.value)"></div></div>
 <div class="g2" style="margin-top:8px"><div class="fg"><label>Naam / type</label><input value="${esc(x.name)}" onchange="piSet('${x.id}','name',this.value)"></div><div class="fg"><label>Prijs per stuk (€)</label><input type="number" min="0" step="0.05" value="${x.price||''}" onchange="piSet('${x.id}','price',this.value)"></div></div>
 <div class="g2" style="margin-top:8px"><div class="fg"><label>Bestellen tot (stuks)</label><input type="number" min="0" step="1" value="${piTgt(x)}" onchange="piSet('${x.id}','tgt',this.value)"></div><div></div></div></details></div>`}).join('');
 el.innerHTML=(podinv.length?`<div class="it" style="display:block;margin-bottom:10px;border-color:var(--ac)"><b>Totaal</b><div class="sub">${podinv.length} type${podinv.length>1?'s':''} · ${tot} pods op voorraad${val?' · waarde ca. '+eur(val):''}</div>${best.length>1?`<div class="sub">🏆 Voordeligst per dag: <b>${esc(best[0][0].name)}</b> (${eur(best[0][1].perDay)}), tegenover ${esc(best[best.length-1][0].name)} (${eur(best[best.length-1][1].perDay)})</div>`:''}</div>`+(ord?`<button class="b1" style="width:100%;margin-bottom:10px" onclick="piOrderCopy()">🛒 Bestellijst kopiëren (${podinv.filter(piLow).length} type${podinv.filter(piLow).length>1?'s':''})</button>`:''):'<p class="note">Nog geen pods in voorraad. Voeg hieronder een type toe, bijvoorbeeld "Wenax M2 pod 0,8 Ω" of "Wenax M2 pod 1,2 Ω". Koppel het type daarna bij elk toestel, dan gaat de voorraad automatisch omlaag als je een pod vervangt.</p>')+rows+rsCard()+`<details ${podinv.length?'':'open'} style="margin-top:6px"><summary class="sub" style="cursor:pointer">+ Type toevoegen</summary><div class="g2" style="margin-top:8px"><input id="piN" placeholder="Naam / type (bijv. M2 pod 0,8 Ω)"><input id="piQ" type="number" min="0" step="1" placeholder="Aantal in voorraad"></div><div class="g2" style="margin-top:8px"><input id="piM" type="number" min="0" step="1" value="2" placeholder="Melden bij ≤"><input id="piP" type="number" min="0" step="0.05" placeholder="Prijs per stuk (€)"></div><button class="b2" style="margin-top:8px;width:100%" onclick="piAdd()">+ Toevoegen aan voorraad</button></details>`}
function piAdd(){const nm=($('piN').value||'').trim();if(!nm)return toast('Geef het type een naam');if(podinv.some(x=>x.name.toLowerCase()===nm.toLowerCase()))return toast('⚠️ Dit type staat er al in');undoPush('Podtype toegevoegd');
 podinv.push({id:Date.now(),name:nm,qty:Math.max(0,parseInt($('piQ').value)||0),min:Math.max(0,isNaN(parseInt($('piM').value))?2:parseInt($('piM').value)),price:Math.max(0,parseFloat($('piP').value)||0)});store('vape_podinv',podinv);podRender();toast('📦 '+nm+' toegevoegd')}
function piQty(id,n){const x=piGet(id);if(!x)return;x.qty=Math.max(0,(+x.qty||0)+n);store('vape_podinv',podinv);podRender()}
function piSet(id,k,v){const x=piGet(id);if(!x)return;if(k==='name'){const nm=String(v).trim();if(!nm||podinv.some(y=>y!==x&&y.name.toLowerCase()===nm.toLowerCase()))return podRender();x.name=nm}else if(k==='price')x.price=Math.max(0,parseFloat(v)||0);else x[k]=Math.max(0,parseInt(v)||0);store('vape_podinv',podinv);podRender()}
function piDel(id){const x=piGet(id);if(!x)return;undoPush('Podtype verwijderd');podinv=podinv.filter(y=>y!==x);devs.forEach(d=>{if(String(d.podType)===String(id))d.podType=''});store('vape_podinv',podinv);store('vape_devs',devs);podRender();toast('🗑️ '+x.name+' verwijderd')}
/* kosten en weekoverzicht */
function ksMl(){const L=log.reduce((a,l)=>a+(+l.ml||0),0);return L>0?log.reduce((a,l)=>a+(+l.cost||0),0)/L:0}
const ksPodPrice=d=>{const tp=d.podType?piGet(d.podType):null;return +d.podPrice||(tp&&+tp.price)||0};
function ksCost(){const r=pfRate(),rate=r?r.rate:(+price.day||0),perMl=ksMl(),liqD=rate*perMl;let podD=0;devs.forEach(d=>{const dd=podAvg(d)||podLife(d);if(dd>0)podD+=ksPodPrice(d)/dd});return{rate,perMl,liqD,podD,tot:liqD+podD,src:r?'vullingen':'ingesteld verbruik'}}
/* ===== v5.12.0: opmaak en optimalisatie ===== */
const nicOf=f=>f.nc!=null?+f.nc:(f.lq&&liq(f.lq)?+liq(f.lq).nic:null);
const RSN={op:'Op / einde levensduur',smaak:'Smaak weg',lek:'Lekt',droog:'Droge trek',preventief:'Preventief',anders:'Anders'};
function phEarly(d){const H=podHist(d).slice(-6),bad=H.filter(p=>['smaak','lek','droog'].includes(p.reason));return{bad,n:H.length,days:bad.length?bad.reduce((s,p)=>s+(p.end-p.t)/864e5,0)/bad.length:null}}
function phScore(d){const s=podState(d);if(s.k==='none')return null;let sc=100-Math.min(100,s.r*100),note='';const e=phEarly(d);
 if(e.bad.length>=2&&e.days&&e.days<s.L){sc=Math.min(sc,100-Math.min(100,s.a/e.days*100));note=' · '+e.bad.length+' van je laatste '+e.n+' pods stopten door klachten, gemiddeld na '+fmtMl(e.days)+' dagen'}
 return{sc:Math.round(Math.max(0,sc)),note}}
function phLine(d){const h=phScore(d);if(!h)return'';const c=h.sc>=50?'var(--ok)':h.sc>=20?'var(--am)':'#fb7185';return`<div class="sub" style="margin-top:6px">🩺 Gezondheid pod: <b style="color:${c}">${h.sc}%</b>${h.note}</div>`}
function rsCount(P){const c={};P.forEach(p=>{const k=RSN[p.reason]?p.reason:'op';c[k]=(c[k]||0)+1});return c}
function rsLine(x){const P=[];devs.forEach(d=>(d.pods||[]).forEach(p=>{if(p.end&&String(p.type)===String(x.id))P.push(p)}));if(!P.length)return'';const c=rsCount(P),t=Object.entries(c).sort((a,b)=>b[1]-a[1]).map(([k,n])=>RSN[k].split(' ')[0].toLowerCase()+' '+n).join(' · '),lk=(c.lek||0)/P.length;
 return`<div class="sub">📉 Waarom gestopt: ${t}${P.length>=4&&lk>=.25?' · ⚠️ lekt vaak ('+c.lek+' van '+P.length+')':''}</div>`}
function rsCard(){const P=devs.flatMap(d=>(d.pods||[]).filter(p=>p.end));if(!P.length)return'';const c=rsCount(P),mx=Math.max(...Object.values(c));
 return`<div class="it" style="display:block;margin:6px 0 10px"><b style="font-size:.86rem">📉 Waarom pods stoppen (${P.length} gewisseld)</b>${Object.entries(c).sort((a,b)=>b[1]-a[1]).map(([k,n])=>`<div style="display:flex;align-items:center;gap:8px;margin-top:6px;font-size:.8rem"><span style="width:140px">${RSN[k]}</span><div style="flex:1;height:8px;border-radius:4px;background:var(--in);overflow:hidden"><div style="height:100%;width:${(n/mx*100).toFixed(0)}%;background:var(--ac)"></div></div><b>${n}</b></div>`).join('')}</div>`}
/* nicotine, kosten en week */
function wkWin(t0,t1){let n=0,ml=0,pods=0,pc=0,mg=0,unk=0;devs.forEach(d=>{const f=pfSince(d,t0,t1);n+=f.length;ml+=pfSum(f);f.forEach(x=>{const c=nicOf(x);if(c==null)unk++;else mg+=(+x.ml||0)*c});(d.pods||[]).forEach(p=>{if(p.end&&p.end>=t0&&p.end<t1){pods++;pc+=ksPodPrice(d)}})});return{n,ml,pods,cost:ml*ksMl()+pc,mg,unk}}
function wkRender(){const el=$('wkBody');if(!el)return;if(!devs.length){el.innerHTML='<p class="note">Voeg een toestel toe om je kosten en weekoverzicht te zien.</p>';return}
 const now=Date.now(),a=wkWin(now-7*864e5,now+1),b=wkWin(now-14*864e5,now-7*864e5),K=ksCost(),td=wkWin(pfDay0(),now+1);
 const dl=(x,y)=>{if(!(y>0))return x>0?'nieuw':'–';const p=(x-y)/y*100;return(p>0?'▲ +':p<0?'▼ ':'= ')+Math.abs(p).toFixed(0)+'%'};
 const row=(l,x,y,f)=>`<tr><td>${l}</td><td style="text-align:right"><b>${f(x)}</b></td><td style="text-align:right" class="sub">${f(y)}</td><td style="text-align:right" class="sub">${dl(x,y)}</td></tr>`;
 el.innerHTML=`<div class="it" style="display:block;margin-bottom:10px;border-color:var(--ac)"><b>💶 Kosten per dag: ${eur(K.tot)}</b><div class="sub">Pods ${eur(K.podD)} + liquid ${eur(K.liqD)} · ca. ${eur(K.tot*30)} per maand</div><div class="sub">Liquid: ${fmtMl(K.rate)} ml per dag (${K.src}) × ${eur(K.perMl)} per ml uit je gemixte batches. Pods: prijs gedeeld door de gemiddelde levensduur.</div></div>
 <div class="it" style="display:block;margin-bottom:10px"><b>🧪 Nicotine</b><div class="sub">Vandaag ${fmtMl(td.mg)} mg · laatste 7 dagen gemiddeld <b>${fmtMl(a.mg/7)} mg per dag</b>${td.unk+a.unk?' · '+a.unk+' vulling'+(a.unk===1?'':'en')+' zonder gekoppelde liquid tellen niet mee':''}</div><div class="sub">Berekend uit ml × mg/ml van de liquid die je bij het toestel kiest. Alleen ter info, geen medisch advies.</div></div>
 <table style="width:100%;font-size:.84rem;border-collapse:collapse"><tr class="sub"><td></td><td style="text-align:right">Deze week</td><td style="text-align:right">Vorige</td><td style="text-align:right">Verschil</td></tr>
 ${row('Vullingen',a.n,b.n,v=>v)}${row('Liquid (ml)',a.ml,b.ml,fmtMl)}${row('Nicotine (mg)',a.mg,b.mg,fmtMl)}${row('Pods vervangen',a.pods,b.pods,v=>v)}${row('Kosten (ca.)',a.cost,b.cost,eur)}</table>
 <button class="b2 sm" style="margin-top:8px" onclick="wkCopy()">📋 Overzicht kopiëren</button>`}
function wkCopy(){const now=Date.now(),a=wkWin(now-7*864e5,now+1),K=ksCost();copy('Weekoverzicht ('+today()+'): '+a.n+' vullingen, '+fmtMl(a.ml)+' ml, '+fmtMl(a.mg)+' mg nicotine, '+a.pods+' pods vervangen, kosten ca. '+eur(a.cost)+'. Kosten per dag ca. '+eur(K.tot)+'.','📋 Overzicht gekopieerd')}
/* trends en wanneer je vult */
let trM='ml',trR='w';
const TRM={ml:['Verbruik (ml)',v=>fmtMl(v)],n:['Vullingen',v=>Math.round(v)],kost:['Kosten',v=>eur(v)],nic:['Nicotine (mg/dag)',v=>fmtMl(v)]};
function trBins(){const now=Date.now(),B=[];if(trR==='w'){for(let i=11;i>=0;i--){const t1=now-i*7*864e5,t0=t1-7*864e5;B.push({t0,t1:i===0?now+1:t1,l:new Date(t0).toLocaleDateString('nl-BE',{day:'numeric',month:'numeric'}),days:7})}}
 else{const d=new Date();for(let i=5;i>=0;i--){const a=new Date(d.getFullYear(),d.getMonth()-i,1),b=new Date(d.getFullYear(),d.getMonth()-i+1,1);B.push({t0:a.getTime(),t1:Math.min(b.getTime(),now+1),l:a.toLocaleDateString('nl-BE',{month:'short'}),days:Math.max(1,(Math.min(b.getTime(),now)-a.getTime())/864e5)})}}return B}
function trVal(m,b){const w=wkWin(b.t0,b.t1);return m==='ml'?w.ml:m==='n'?w.n:m==='kost'?w.cost:w.mg/b.days}
function trSvg(v,lab,fmt){const W=320,H=130,pl=6,pb=18,pt=16,n=v.length,mx=Math.max(...v,1e-9),bw=(W-2*pl)/n;let s=`<svg viewBox="0 0 ${W} ${H}" style="width:100%;height:auto">`;
 v.forEach((x,i)=>{const h=(H-pb-pt)*x/mx,xx=pl+i*bw+bw*.15,y=H-pb-h,last=i===n-1;s+=`<rect x="${xx.toFixed(1)}" y="${y.toFixed(1)}" width="${(bw*.7).toFixed(1)}" height="${Math.max(h,x>0?1:0).toFixed(1)}" rx="3" style="fill:${last?'var(--ac)':'var(--pu)'};opacity:${last?1:.65}"/>`;
  if(x>0&&(n<=8||last||x===mx))s+=`<text x="${(xx+bw*.35).toFixed(1)}" y="${(y-3).toFixed(1)}" font-size="8" text-anchor="middle" style="fill:var(--tx)">${fmt(x)}</text>`;
  if(n<=8||i%2===(n-1)%2)s+=`<text x="${(xx+bw*.35).toFixed(1)}" y="${H-5}" font-size="8" text-anchor="middle" style="fill:var(--mu)">${esc(lab[i])}</text>`});return s+'</svg>'}
function trSet(k,v){if(k==='m')trM=v;else trR=v;trRender()}
function whData(){const f=devs.flatMap(d=>d.fills||[]);if(!f.length)return null;const first=Math.min(...f.map(x=>x.t)),d0=new Date(first);d0.setHours(0,0,0,0);const span=Math.max(1,Math.ceil((Date.now()-d0.getTime())/864e5)),wd=Array(7).fill(0),wn=Array(7).fill(0),hr=Array(24).fill(0);
 for(let i=0;i<span;i++)wn[(new Date(d0.getTime()+i*864e5).getDay()+6)%7]++;
 f.forEach(x=>{const dt=new Date(x.t);wd[(dt.getDay()+6)%7]+=+x.ml||0;hr[dt.getHours()]++});return{span,wd:wd.map((v,i)=>wn[i]?v/wn[i]:0),hr:hr.map(v=>v/span),wn}}
function whGoalDays(){const g=lsNum('vape_dgoal',0);if(!(g>0))return'';let over=0,n=0;for(let i=0;i<14;i++){const t0=pfDay0()-i*864e5,t1=t0+864e5;const tot=pfSum(devs.flatMap(d=>pfSince(d,t0,t1)));if(i>0||tot>0){n++;if(tot>g)over++}}return n?` · boven je dagdoel op ${over} van de laatste ${n} dagen`:''}
function trRender(){const el=$('trBody');if(!el)return;if(!devs.length){el.innerHTML='<p class="note">Voeg een toestel toe en log je vullingen. Dan zie je hier je verloop per week en maand.</p>';return}
 const B=trBins(),v=B.map(b=>trVal(trM,b)),lab=B.map(b=>b.l),f=TRM[trM][1],tot=v.reduce((a,x)=>a+x,0),any=tot>0,mx=Math.max(...v),mi=v.indexOf(mx),avg=tot/v.length;
 const seg=(k,cur,items)=>items.map(([id,l])=>`<button class="${cur===id?'b1':'b2'} sm" style="flex:1 1 auto" onclick="trSet('${k}','${id}')">${l}</button>`).join('');
 let h=`<div style="display:flex;flex-wrap:wrap;gap:6px;margin-bottom:6px">${seg('m',trM,Object.keys(TRM).map(k=>[k,TRM[k][0].split(' (')[0]]))}</div><div style="display:flex;gap:6px;margin-bottom:8px">${seg('r',trR,[['w','12 weken'],['m','6 maanden']])}</div>`;
 h+=any?trSvg(v,lab,f)+`<div class="sub">${TRM[trM][0]} · gemiddeld ${f(avg)} per ${trR==='w'?'week':'maand'} · hoogste ${f(mx)} (${esc(lab[mi])}) · nu ${f(v[v.length-1])}</div>`:'<p class="note">Nog geen gegevens in deze periode. Log je vullingen met 💧.</p>';
 const W=whData();h+='<div style="margin-top:14px"><b style="font-size:.88rem">🕒 Wanneer vul je?</b>';
 if(!W||W.span<7)h+='<p class="note">Na een week vullen zie je hier welke dagen en uren het drukst zijn.</p>';
 else{const dn=['ma','di','wo','do','vr','za','zo'],ok=W.wd.map((x,i)=>i).filter(i=>W.wn[i]>0),hi=ok.reduce((a,i)=>W.wd[i]>W.wd[a]?i:a,ok[0]),lo=ok.reduce((a,i)=>W.wd[i]<W.wd[a]?i:a,ok[0]),pk=W.hr.indexOf(Math.max(...W.hr));
  h+=`<div class="sub" style="margin-top:4px">Gemiddeld ml per dag van de week</div>${trSvg(W.wd,dn,x=>fmtMl(x))}<div class="sub" style="margin-top:6px">Aantal vullingen per uur van de dag (gemiddeld per dag)</div>${trSvg(W.hr,W.hr.map((_,i)=>i+'u'),x=>x.toFixed(1).replace('.',','))}
  <div class="sub" style="margin-top:6px">📌 Drukste dag: <b>${dn[hi]}</b> (${fmtMl(W.wd[hi])} ml) · rustigste: <b>${dn[lo]}</b> (${fmtMl(W.wd[lo])} ml) · piek rond <b>${pk}u</b>${whGoalDays()}</div>`}
 el.innerHTML=h+'</div>'}
/* meldingen */
const ntSup=()=>typeof Notification!=='undefined';
const ntOn=()=>!!lsNum('vape_ntf',0)&&ntSup()&&Notification.permission==='granted';
async function ntShow(title,body,tag){try{const reg=await navigator.serviceWorker?.getRegistration?.();if(reg&&reg.showNotification){await reg.showNotification(title,{body,tag,icon:'icon-192.png',badge:'icon-192.png'});return true}}catch{}try{new Notification(title,{body,tag,icon:'icon-192.png'});return true}catch{return false}}
async function ntEnable(){if(!ntSup())return toast('⚠️ Meldingen worden hier niet ondersteund. Gebruik de geïnstalleerde app via https.');let p=Notification.permission;if(p!=='granted'){try{p=await Notification.requestPermission()}catch{}}
 if(p!=='granted'){store('vape_ntf',0);podRender();return toast('Meldingen zijn niet toegestaan in je browser')}store('vape_ntf',1);await ntShow('E-Liquid Lab','Meldingen staan aan.','nt-test');ntPeriodic();ntSnap();podRender()}
function ntOff(){store('vape_ntf',0);podRender();ntSnap()}
const ntQuiet=()=>{const h=new Date().getHours();return !!lsNum('vape_ntquiet',1)&&(h>=23||h<8)};
function ntItems(){const a=[];devs.forEach(d=>{const s=podState(d);if(s.k==='red'||s.k==='orange')a.push({key:'pod:'+d.id+':'+s.k+':'+(s.p&&s.p.t),t:d.name+(s.k==='red'?': pod vervangen':': pod bijna op'),b:Math.round(s.r*100)+'% van de levensduur gebruikt.'})});
 podinv.filter(piLow).forEach(x=>a.push({key:'stock:'+x.id+':'+x.qty,t:'Podvoorraad laag',b:x.name+': nog '+(+x.qty)+' stuks.'}));
 const g=lsNum('vape_dgoal',0),tot=pfSum(devs.flatMap(x=>pfSince(x,pfDay0())));if(g>0&&tot>g)a.push({key:'goal:'+new Date().toISOString().slice(0,10),t:'Dagdoel overschreden',b:fmtMl(tot)+' van '+fmtMl(g)+' ml vandaag.'});return a}
async function ntCheck(){if(!ntOn()||ntQuiet())return 0;const sent=load('vape_ntsent',{}),now=Date.now();let n=0;for(const it of ntItems()){if(sent[it.key])continue;if(await ntShow(it.t,it.b,it.key)){sent[it.key]=now;n++}}
 if(n){Object.keys(sent).forEach(k=>{if(now-sent[k]>30*864e5)delete sent[k]});store('vape_ntsent',sent)}return n}
async function ntSnap(){try{if(typeof caches==='undefined')return;const items=[];devs.forEach(d=>{const p=podCur(d);if(!p)return;const L=podLife(d);[[.8,'orange',': pod bijna op'],[1,'red',': pod vervangen']].forEach(([f,k,w])=>{const at=p.t+f*L*864e5;if(at>Date.now()-2*864e5)items.push({key:'pod:'+d.id+':'+k+':'+p.t,at,t:d.name+w,b:Math.round(f*100)+'% van de levensduur ('+L+' dagen).'})})});
 const c=await caches.open('eliquid-alerts');await c.put('snap',new Response(JSON.stringify({on:ntOn()?1:0,quiet:lsNum('vape_ntquiet',1),items})))}catch{}}
async function ntPeriodic(){try{const reg=await navigator.serviceWorker?.ready;if(reg&&reg.periodicSync){const st=await navigator.permissions.query({name:'periodic-background-sync'});if(st.state==='granted')await reg.periodicSync.register('eliquid-alerts',{minInterval:12*36e5})}}catch{}}
function ntUI(){const sup=ntSup(),on=ntOn(),den=sup&&Notification.permission==='denied';
 return`<div style="margin-top:10px;border-top:1px solid var(--bd);padding-top:8px"><b style="font-size:.84rem">🔔 Meldingen</b><div class="sub" style="margin-top:4px">${!sup?'Niet beschikbaar in deze weergave. Open de geïnstalleerde app (https).':den?'Geblokkeerd in je browser. Sta meldingen toe in de site-instellingen.':on?'Aan: pod bijna op of vervangen, voorraad laag en dagdoel overschreden.':'Uit. Je krijgt een melding bij pod bijna op of vervangen, lage voorraad en overschreden dagdoel.'}</div>
 ${sup&&!den?`<div style="display:flex;gap:6px;margin-top:6px"><button class="${on?'b2':'b1'} sm" onclick="${on?'ntOff()':'ntEnable()'}">${on?'🔕 Uitzetten':'🔔 Aanzetten'}</button>${on?`<button class="b2 sm" onclick="ntCheck().then(n=>toast(n?'🔔 '+n+' melding'+(n>1?'en':'')+' verstuurd':'Niets nieuws om te melden'))">Test nu</button>`:''}</div><label style="display:flex;gap:8px;align-items:center;margin-top:6px;font-size:.8rem"><input type="checkbox" class="cbx" ${lsNum('vape_ntquiet',1)?'checked':''} onchange="pfCfg('vape_ntquiet',this.checked?1:0)"> Geen meldingen tussen 23u en 8u</label>`:''}
 <div class="sub" style="margin-top:6px">Meldingen komen terwijl de app open staat of op de achtergrond draait. Is de app helemaal gesloten, dan lukt dat alleen voor pods op basis van leeftijd, en alleen als Android dat toestaat.</div></div>`}
setInterval(()=>{try{ntCheck()}catch{}},60000);document.addEventListener('visibilitychange',()=>{if(!document.hidden){try{ntCheck();ntSnap()}catch{}}});setTimeout(()=>{try{ntCheck();ntSnap();ntPeriodic()}catch{}},6000);
/* back-up naar Drive via het deelmenu */
function bkDrive(){const o=window.outFile;window.outFile=async(n,b)=>{window.outFile=o;try{const f=new File([b],n,{type:b.type||'application/json'});if(navigator.canShare&&navigator.canShare({files:[f]})){await navigator.share({files:[f],title:n});toast('☁️ Kies Google Drive in het deelmenu')}else{await o(n,b);toast('⬇️ Bestand gedownload. Upload het naar Google Drive.')}}catch(e){if(!(e&&e.name==='AbortError')){try{await o(n,b)}catch{}toast('⚠️ Delen mislukt, het bestand is gedownload')}}};exportBackup();setTimeout(()=>{window.outFile=o},2000)}
try{const q=new URLSearchParams(location.search).get('act');if(q){setTimeout(()=>{try{if(q==='fill'){switchTab('today');qfOpen()}else if(q==='pods'){switchTab('today');setTimeout(()=>{const c=$('piCard');if(c)c.scrollIntoView()},300)}history.replaceState(null,'',location.pathname)}catch{}},900)}}catch{}

/* ===== v5.12.0: bento-tegels op Vandaag ===== */
function bnGo(id){const e=$(id);if(!e)return;e.scrollIntoView({behavior:'smooth',block:'start'});e.style.transition='outline-color .3s';e.style.outline='2px solid var(--ac)';setTimeout(()=>{e.style.outline=''},1400)}
function bnRing(p,col,txt){const r=34,c=2*Math.PI*r;return`<svg viewBox="0 0 84 84" width="84" height="84" style="flex:none"><circle cx="42" cy="42" r="${r}" fill="none" stroke="var(--bd)" stroke-width="9"/><circle cx="42" cy="42" r="${r}" fill="none" stroke="${col}" stroke-width="9" stroke-linecap="round" stroke-dasharray="${(c*p).toFixed(1)} ${c.toFixed(1)}" transform="rotate(-90 42 42)"/><text x="42" y="47" text-anchor="middle" font-size="15" font-weight="800" style="fill:var(--tx)">${txt}</text></svg>`}
function bnRender(){const el=$('bnBody');if(!el)return;
 const now=Date.now(),td=devs.flatMap(d=>pfSince(d,pfDay0())),ml=pfSum(td),g=lsNum('vape_dgoal',0),W=wkWin(pfDay0(),now+1),a=wkWin(now-7*864e5,now+1),b=wkWin(now-14*864e5,now-7*864e5),K=ksCost(),rt=pfRate();
 const over=g>0&&ml>g,ref=g>0?g:(rt?rt.rate:0),p=ref>0?Math.min(1,ml/ref):0,col=over?'#fb7185':'var(--ac)';
 const T=(t,cls,onc,inner)=>`<div class="bnt ${cls||''}" style="--t:${t}"${onc?` onclick="${onc}"`:''}>${inner}</div>`;
 let h=T(col,'w2','bnGo(\'podCard\')',`<div style="display:flex;gap:14px;align-items:center">${bnRing(p,col,fmtMl(ml))}<div style="min-width:0"><div class="k">💧 Vandaag</div><div class="v">${td.length}×</div><div class="s">${fmtMl(ml)} ml${g?' van '+fmtMl(g)+' ml dagdoel':rt?' · gemiddeld '+fmtMl(rt.rate)+' ml':''}</div><div class="s">${fmtMl(W.mg)} mg nicotine</div></div></div><button class="b1 big" style="margin-top:10px" onclick="event.stopPropagation();qfOpen()">💧 Opgevuld loggen</button>`);
 if(!devs.length)h+=T('var(--am)','','bnGo(\'podCard\')','<div class="k">🔧 Toestellen</div><div class="v">–</div><div class="s">Voeg je toestel toe en start de pod-teller</div>');
 devs.slice(0,6).forEach(d=>{const s=podState(d),hs=phScore(d),c=s.k==='red'?'#fb7185':s.k==='orange'?'var(--am)':s.k==='green'?'var(--ok)':'var(--mu)';
  h+=T(c,'',"bnGo('podCard')",`<div class="k">🔧 ${esc(d.name)}</div>${s.k==='none'?'<div class="v">–</div><div class="s">Geen pod. Start de teller.</div>':`<div><div class="v">${Math.round(s.r*100)}%</div><div class="bar"><i style="width:${Math.min(100,s.r*100).toFixed(0)}%"></i></div></div><div class="s">${s.t} · dag ${Math.floor(s.a)} van ${s.L}${hs?' · 🩺 '+hs.sc+'%':''}</div>`}`)});
 const tot=podinv.reduce((x,y)=>x+(+y.qty||0),0),low=podinv.filter(piLow).length;
 h+=T(low?'var(--am)':'var(--tl)','',"bnGo('piCard')",`<div class="k">📦 Voorraad</div><div class="v">${podinv.length?tot:'–'}</div><div class="s">${podinv.length?(low?'⚠️ '+low+' type'+(low>1?'s':'')+' bijna op':'pods op voorraad'):'Nog geen podtypes'}</div>`);
 h+=T('var(--pu)','',"bnGo('wkCard')",`<div class="k">💶 Per dag</div><div class="v">${eur(K.tot)}</div><div class="s">ca. ${eur(K.tot*30)} per maand</div>`);
 const dl=b.ml>0?(a.ml-b.ml)/b.ml*100:null;
 h+=T('var(--pk)','',"bnGo('trCard')",`<div class="k">📅 Deze week</div><div class="v">${fmtMl(a.ml)} ml</div><div class="s">${dl==null?a.n+' vullingen':(dl>0?'▲ +':dl<0?'▼ ':'= ')+Math.abs(dl).toFixed(0)+'% t.o.v. vorige week'}</div>`);
 {let ga=0;try{ga=gzAlerts().length}catch{}const nd=devs.filter(d=>d.status!=='sold').length;h+=T(ga?'var(--am)':'var(--tl)','',"switchTab('gear')",`<div class="k">🧰 Gear</div><div class="v">${nd}</div><div class="s">${ga?'⚠️ '+ga+' melding'+(ga>1?'en':''):'toestel'+(nd===1?'':'len')+', alles in orde'}</div>`)}
 const rd=liquids.reduce((x,l)=>x+(+l.ml||0),0),pd=+price.day||0;
 if(liquids.length)h+=T('var(--ok)','','',`<div class="k">🍶 Liquid</div><div class="v">${Math.round(rd)} ml</div><div class="s">${pd>0?'reikt ca. '+Math.floor(rd/pd)+' dagen':'in je voorraad'}</div>`);
 el.innerHTML=h}

/* ===== v5.12.1: datums voor eerdere liquids, batches en vullingen ===== */
function dqD(t){const d=new Date(t);return d.getFullYear()+'-'+String(d.getMonth()+1).padStart(2,'0')+'-'+String(d.getDate()).padStart(2,'0')};
function dqMax(){return dqD(Date.now())}
function dqTs(v){if(!v||v===dqMax())return Date.now();const t=new Date(v+'T12:00:00').getTime();return isNaN(t)?Date.now():Math.min(t,Date.now())}
function dqLoc(t){return new Date(t).toLocaleDateString('nl-BE')}
function dqOf(o){if(!o)return'';if(o.t)return dqD(o.t);const m=String(o.date||'').match(/^(\d{1,2})\/(\d{1,2})\/(\d{4})$/);return m?m[3]+'-'+m[2].padStart(2,'0')+'-'+m[1].padStart(2,'0'):''}
function dqPick(id){const e=$(id);return e?dqTs(e.value):Date.now()}
function dqInit(){['mixDate','lDate','sfDate','steepDate'].forEach(i=>{const e=$(i);if(e)e.max=dqMax()})}
document.addEventListener('DOMContentLoaded',dqInit);if(document.readyState!=='loading')dqInit();
function dqClear(id){const e=$(id);if(e)e.value=''}
function stDate(i,v){const b=steep[i];if(!b)return;const t=dqTs(v);b.start=t;b.date=dqLoc(t);if(steepEnd(b)<=Date.now())b.notified=true;else delete b.notified;store('vape_steep_master',steep);renderSteep();toast('📅 Startdatum aangepast')}
function pfAddPast(id){const e=$('pp-'+id),v=e&&e.value;if(!v)return toast('⚠️ Kies datum en uur');const t=new Date(v).getTime();if(isNaN(t)||t>Date.now())return toast('⚠️ Kies een moment in het verleden');pfAdd(id,false,t);e.value=''}






/* ===== v5.14.0: hardware-engine, batterijveiligheid, setups en bestellijst ===== */
let gear=load('vape_gear',[]);if(!Array.isArray(gear))gear=[];
let setups=load('vape_setups',[]);if(!Array.isArray(setups))setups=[];
const GK={coil:['🔩','Coil'],tank:['🛢️','Atomizer'],rba:['🧵','RBA-build'],fam:['🏷️','Coil-familie'],bat:['🔋','Batterij'],set:['💍','Gepaarde set'],acc:['🧰','Accessoire']},
 BT=['18650','20700','21700','Intern'],BTL={Intern:'LiPo (intern)'},DECK=['single','dual','mesh'],
 GSTAT=[['act','Actief'],['res','Reserve'],['def','Defect'],['sold','Verkocht']],SSTAT=[['act','Actief in gebruik'],['shelf','Op de plank'],['maint','In onderhoud / ultrasoon bad']],
 WRAP=[['ok','In orde'],['rew','Herwrapt'],['dmg','Beschadigd']],WIRE=[['','–'],['Kanthal A1','Kanthal A1'],['Ni80','Ni80'],['SS316L','SS316L'],['Andere','Andere']],
 ATYPE=['Tank','RTA','RDA','Pod'].map(x=>[x,x]);
const gzOpen=new Set();function gzT(k,o){o?gzOpen.add(k):gzOpen.delete(k)}
function gzGet(id){return gear.find(x=>String(x.id)===String(id))}
function gzFits(it,d){return !(it&&it.dv&&it.dv.length)||it.dv.map(String).includes(String(d.id))}
function gzNum(v){const n=parseFloat(String(v).replace(',','.'));return isNaN(n)?0:n}
function gzSave(){store('vape_gear',gear);store('vape_devs',devs);store('vape_podinv',podinv);store('vape_setups',setups);store('vape_disp',disp);store('vape_dispu',dispu)}
function gzAge(t){if(!t)return 0;const a=new Date(t),n=new Date();a.setHours(0,0,0,0);n.setHours(0,0,0,0);return Math.max(0,Math.round((n-a)/864e5))}
function gzIn(a,v){return Array.isArray(a)&&a.map(String).includes(String(v))}
function gzFams(){return gear.filter(x=>x.k==='fam')}
function gzFamName(id){const f=gzGet(id);return f?f.name:'onbekend'}
function gzBase(n){return String(n||'').replace(/\s*#\d+$/,'').trim().toLowerCase()}
function gzUid(p){const u=new Set(gear.map(x=>x.uid));let i=1,s;do{s=p+'-'+String(i++).padStart(3,'0')}while(u.has(s));return s}
function gzEff(d){return +d.eff>0?+d.eff:90}
function gzFA(v){return (Math.round(v*10)/10).toString().replace('.',',')}
function gzMig(){gear=gear.filter(x=>x&&typeof x==='object');gear.forEach(x=>{if((x.k==='bat'||x.k==='set')&&!x.uid)x.uid=gzUid(x.k==='set'?'S':'B');if(x.k==='tank'&&!x.at)x.at='Tank'});
 gear.filter(x=>x.k==='set').forEach(s=>{s.cells=(Array.isArray(s.cells)?s.cells:[]).filter(id=>gzGet(id))});gear=gear.filter(x=>x.k!=='set'||x.cells.length>=2);
 gear.filter(x=>x.k==='bat').forEach(b=>{const s=b.set&&gzGet(b.set);if(!s||!gzIn(s.cells,b.id))delete b.set});gear.filter(x=>x.k==='set').forEach(s=>s.cells.forEach(id=>{const c=gzGet(id);if(c)c.set=s.id}));setups=setups.filter(x=>x&&typeof x==='object')}
gzMig();
/* --- batterijen en veiligheid --- */
function gzCellsOf(x){return !x?[]:x.k==='set'?x.cells.map(gzGet).filter(Boolean):x.k==='bat'?[x]:[]}
function gzCdr(x){const c=gzCellsOf(x).map(b=>+b.cdr).filter(v=>v>0);return c.length?Math.min(...c):0}
function gzAmps(P,n,eff){return P>0&&n>0?P/(3.2*n*((+eff>0?+eff:90)/100)):0}
function gzSafe(P,n,eff,cdr){const I=gzAmps(P,n,eff);if(!(I>0))return{I:0,lv:'ok'};if(!(cdr>0))return{I,cdr:0,lv:'unk'};const p=I/cdr;return{I,cdr,p,lv:p>1?'bad':p>=.85?'warn':'ok'}}
function gzSafeHTML(r){if(!(r.I>0))return'';const pc=Math.round((r.p||0)*100);
 if(r.lv==='bad')return`<div style="border:1px solid var(--no);background:rgba(251,113,133,.14);color:var(--no);border-radius:10px;padding:7px 9px;font-weight:800">⛔ VEILIGHEIDSWAARSCHUWING: ${gzFA(r.I)} A gevraagd, meer dan de ${gzFA(r.cdr)} A CDR (${pc}%)</div>`;
 const c=r.lv==='warn'?'var(--am)':r.lv==='ok'?'var(--ok)':'var(--mu)';
 return`<span style="color:${c};font-weight:600">${r.lv==='warn'?`⚠️ ${gzFA(r.I)} A gevraagd, bijna aan de ${gzFA(r.cdr)} A CDR (${pc}%)`:r.lv==='ok'?`✅ ${gzFA(r.I)} A gevraagd, onder de ${gzFA(r.cdr)} A CDR (${pc}%)`:`ℹ️ ${gzFA(r.I)} A gevraagd; de CDR van de cel(len) is nog niet ingevuld`}</span>`}
function gzDevCells(d){return gear.filter(x=>x.k==='bat'&&String(x.in)===String(d.id))}
function gzDevSafe(d,P){if(d.bt==='Intern')return{I:0};const c=gzDevCells(d),n=c.length||+d.bn||0,cd=c.map(b=>+b.cdr).filter(v=>v>0);return gzSafe(P,n,gzEff(d),c.length&&cd.length===c.length?Math.min(...cd):0)}
function gzOver(at,d){return at&&d&&+at.dia>0&&+d.maxD>0&&+at.dia>+d.maxD?+at.dia-(+d.maxD):0}
/* --- compatibiliteit --- */
function gzCoilErr(C,at,pod,d){const e=[];if(!C||!d)return e;
 if(C.k==='coil'){const f=String(C.fam||'');
  if(f&&at&&!pod&&at.fam&&at.fam.length&&!gzIn(at.fam,f))e.push(`Coil-familie ${esc(gzFamName(f))} past niet op ${esc(at.name)}`);
  if(f&&d.fam&&d.fam.length&&!gzIn(d.fam,f))e.push(`${esc(d.name)} ondersteunt coil-familie ${esc(gzFamName(f))} niet`);
  if(!gzFits(C,d))e.push(`${esc(C.name)} staat niet als compatibel met ${esc(d.name)} (matrix)`)}
 else if(C.k==='rba'){if(at&&pod)e.push('Pods nemen geen RBA-build');else if(at&&at.deck&&at.deck.length&&C.deck&&!gzIn(at.deck,C.deck))e.push(`${esc(at.name)} heeft geen ${esc(C.deck)}-deck (RBA-build ${esc(C.name)})`)}
 return e}
function gzAt(ref){if(!ref)return null;const[k,id]=String(ref).split(':');return k==='p'?{pod:1,it:piGet(id)}:{pod:0,it:gzGet(id)}}
function gzVal(s){const V=[],add=(lv,t,g)=>V.push({lv,t,g}),d=devOf(s.dev),A=gzAt(s.at),at=A&&A.it,C=s.coil?gzGet(s.coil):null,B=s.bat?gzGet(s.bat):null,W=+s.w||0;
 if(!d){add('err','Kies een toestel','dev');return V}
 if(s.at&&!at)add('err','De atomizer staat niet meer in je inventaris','at');
 if(at){if(!gzFits(at,d))add('err',`${esc(at.name)} staat niet als compatibel met ${esc(d.name)} (matrix)`,'at');
  const ov=gzOver(at,d);if(ov>0)add('warn',`Overhang: atomizer van ${at.dia} mm op een plaat van ${d.maxD} mm (${gzFA(ov)} mm te breed)`,'at');
  else if(!A.pod&&+at.dia>0&&!(+d.maxD>0))add('info','Max. atomizer-diameter van het toestel is niet ingesteld: overhang niet gecontroleerd','at');
  if(!A.pod&&at.dt)add('info','Driptip-aansluiting: '+esc(at.dt),'at')}
 if(s.coil&&!C)add('err','De coil of build staat niet meer in je inventaris','coil');
 if(C){gzCoilErr(C,at,A&&A.pod,d).forEach(m=>add('err',m,'coil'));
  if(C.k==='rba'&&at&&!A.pod&&!(at.deck&&at.deck.length))add('info','Decktype van de atomizer is niet ingesteld','coil');
  const lo=+C.wmin||0,hi=+C.wmax||0;if(W>0&&((lo>0&&W<lo)||(hi>0&&W>hi)))add('warn',`${W} W valt buiten het bereik van de coil (${lo||'?'}–${hi||'?'} W)`,'w')}
 if(W>0&&+d.maxW>0&&W>+d.maxW)add('warn',`${W} W is hoger dan het maximum van ${esc(d.name)} (${d.maxW} W)`,'w');
 if(d.bt==='Intern'){if(B)add('info','Dit toestel heeft een interne LiPo: de gekozen batterij telt niet mee','bat')}
 else if(!B)add(s.st==='act'?'warn':'info','Geen batterij gekozen','bat');
 else{const cells=gzCellsOf(B);if(!cells.length)add('err','De batterij staat niet meer in je inventaris','bat');
  else{const n=cells.length,fmt=cells[0].bt,nd=+d.bn||1,ad=s.adp&&fmt==='18650'&&(d.bt==='21700'||d.bt==='20700');
   if(n!==nd)add('err',B.k==='set'?`Een set van ${n} cellen past niet: ${esc(d.name)} heeft ${nd} cel${nd>1?'len':''} nodig`:`${esc(d.name)} heeft ${nd} cellen nodig: gebruik een gepaarde set`,'bat');
   if(fmt!==d.bt){if(ad)add('info',`18650-cel met adapter in een ${esc(d.bt)}-mod`,'bat');else add('err',`Een ${esc(fmt)}-cel past niet in een ${esc(d.bt)}-mod${fmt==='18650'&&(d.bt==='21700'||d.bt==='20700')?' (vink "18650-adapter" aan)':''}`,'bat')}
   else if(s.adp)add('info','Adapter aangevinkt maar niet nodig','bat');
   cells.forEach(b=>{if(b.wr==='dmg'||b.st==='def')add('bad',`${esc(b.name)} (${esc(b.uid||'')}): ${b.wr==='dmg'?'wrap beschadigd':'defect'}, niet gebruiken`,'bat');if(b.in&&String(b.in)!==String(d.id)){const o=devOf(b.in);add('warn',`Cel ${esc(b.uid||b.name)} zit nu in ${o?esc(o.name):'een ander toestel'}`,'bat')}});
   const ids=cells.map(b=>String(b.id));setups.filter(x=>x.id!==s.id&&x.st==='act'&&x.bat&&gzCellsOf(gzGet(x.bat)).some(b=>ids.includes(String(b.id)))).forEach(x=>add('warn',`Deze batterij zit ook in de actieve setup "${esc(x.name||'')}"`,'bat'));
   if(W>0){const r=gzSafe(W,n,gzEff(d),gzCdr(B));if(r.I>0)add(r.lv==='bad'?'bad':r.lv==='warn'?'warn':r.lv==='ok'?'ok':'info',gzSafeHTML(r),'safe')}}}
 return V}
function gzValHTML(V){const ic={err:'⛔',bad:'⛔',warn:'⚠️',ok:'✅',info:'ℹ️'},co={err:'var(--no)',bad:'var(--no)',warn:'var(--am)',ok:'var(--ok)',info:'var(--mu)'};
 return V.map(v=>v.g==='safe'&&v.lv==='bad'?`<div style="margin-top:6px">${v.t}</div>`:`<div class="sub" style="margin-top:4px;color:${co[v.lv]}">${v.g==='safe'?'':ic[v.lv]+' '}${v.t}</div>`).join('')}
function gzDevWarn(d){const w=[],c=gzCur(d),it=c&&c.c?gzGet(c.c):null,B=gzBats(d),pt=d.podType?piGet(d.podType):null,tk=d.tank?gzGet(d.tank):null,n=esc(d.name);
 if(c){const L=it?gzCoilLife(it):0,u=gzUse(d,c);if(L>0&&u.days>=L)w.push(`🔩 Coil van ${n} is ${Math.floor(u.days)} dagen in gebruik (levensduur ±${Math.round(L)} d)`);if(it)gzCoilErr(it,tk,0,d).forEach(m=>w.push('⚠️ '+m))}
 if(tk&&!gzFits(tk,d))w.push(`⚠️ ${esc(tk.name)} staat niet als compatibel met ${n}`);
 const ov=gzOver(tk,d);if(ov>0)w.push(`⚠️ Overhang: ${esc(tk.name)} (${tk.dia} mm) op een plaat van ${d.maxD} mm`);
 B.forEach(b=>{if(d.bt&&d.bt!=='Intern'&&b.bt&&b.bt!==d.bt)w.push(`⚠️ Batterij ${esc(b.name)} (${esc(b.bt)}) past niet in ${n} (${esc(d.bt)})`);if(b.wr==='dmg'||b.st==='def')w.push(`⛔ ${esc(b.name)} (${esc(b.uid||'')}): ${b.wr==='dmg'?'wrap beschadigd':'defect'}, niet gebruiken`)});
 if(d.bn>0&&B.length>d.bn)w.push(`⚠️ ${n} heeft ${d.bn} batterijslot${d.bn>1?'s':''} maar ${B.length} cellen`);
 if(d.bn>1&&B.length>1&&!(B.every(b=>b.set&&b.set===B[0].set)))w.push(`⚠️ Cellen in ${n} zijn geen gepaarde set: gebruik bij meerdere batterijen altijd een married set`);
 if(+d.w>0&&+d.maxW>0&&+d.w>+d.maxW)w.push(`⚠️ Ingesteld ${d.w} W is hoger dan het maximum van ${n} (${d.maxW} W)`);
 const sf=gzDevSafe(d,+d.w);if(sf.lv==='bad')w.push(`⛔ ${n}: ${gzFA(sf.I)} A gevraagd, meer dan de ${gzFA(sf.cdr)} A CDR`);
 if(pt&&!gzFits(pt,d))w.push(`⚠️ Podtype ${esc(pt.name)} staat niet als compatibel met ${n}`);
 return w}
function gzAlerts(){const a=[];gear.filter(x=>(x.k==='coil'||x.k==='tank'||x.k==='acc')&&+x.min>0&&(+x.qty||0)<=+x.min).forEach(x=>a.push(`${GK[x.k][0]} Voorraad laag: ${esc(x.name)} (nog ${+x.qty||0})`));
 disp.filter(x=>+x.min>0&&(+x.qty||0)<=+x.min).forEach(x=>a.push(`💨 Voorraad laag: ${esc(dpLabel(x))} (nog ${+x.qty||0})`));devs.filter(d=>d.status!=='sold'&&d.status!=='def').forEach(d=>gzDevWarn(d).forEach(t=>a.push(t)));
 setups.filter(s=>s.st==='act').forEach(s=>gzVal(s).filter(v=>v.lv==='err'||v.lv==='bad').forEach(v=>a.push(`⛔ Setup "${esc(s.name||'')}": ${v.g==='safe'?'stroom boven de CDR':v.t}`)));return a}
function gzCur(d){return (d.coils||[]).filter(c=>!c.end).slice(-1)[0]}
function gzBats(d){return gear.filter(x=>x.k==='bat'&&String(x.in)===String(d.id))}
function gzCoilLife(it){if(+it.lf>0)return+it.lf;const H=[];devs.forEach(d=>(d.coils||[]).forEach(c=>{if(c.end&&String(c.c)===String(it.id)&&c.end-c.t>=432e5)H.push((c.end-c.t)/864e5)}));return H.length>=2?H.reduce((a,b)=>a+b,0)/H.length:0}
function gzUse(d,c){const e=c.end||Date.now();return{days:Math.max(0,(e-c.t)/864e5),ml:pfSum(pfSince(d,c.t,c.end))}}
function gzCoilMl(it){const M=[];devs.forEach(d=>(d.coils||[]).forEach(c=>{if(c.end&&String(c.c)===String(it.id)){const m=gzUse(d,c).ml;if(m>0)M.push(m)}}));return M.length?M.reduce((a,b)=>a+b,0)/M.length:0}
function gzFitList(d){const a=[...podinv.filter(x=>x.dv&&x.dv.length&&gzFits(x,d)).map(x=>'📦 '+x.name),...gear.filter(x=>(x.k==='coil'||x.k==='tank'||x.k==='acc')&&x.dv&&x.dv.length&&gzFits(x,d)).map(x=>GK[x.k][0]+' '+x.name),...gear.filter(x=>x.k==='coil'&&x.fam&&gzIn(d.fam,x.fam)).map(x=>'🔩 '+x.name+' (familie)')];return a.length?a.map(x=>`<span class="bg">${esc(x)}</span>`).join(' '):'<span class="sub">Nog niets gekoppeld (matrix of coil-families)</span>'}
/* --- velden en bewerken --- */
const GFLD={
 dev:[['name','Naam','s'],['brand','Merk','s'],['model','Model','s'],['type','Soort','sel',['MTL','RDL','DTL','Pod','AIO','Mod'].map(x=>[x,x])],['maxD','Max. atomizer-diameter (mm)','n'],['bt','Batterijtype','sel',BT.map(x=>[x,BTL[x]||x])],['bn','Aantal batterijen','sn',[[1,'1'],[2,'2'],[3,'3']]],['maxW','Max. wattage (W)','n'],['eff','Efficiëntie van de mod (%)','n','','90'],['w','Ingesteld wattage (W)','n'],['fam','Ondersteunde coil-families','ms','fam'],['status','Status','sel',GSTAT],['buy','📅 Gekocht op','d'],['price','Prijs (€)','n'],['note','Notitie','s']],
 tank:[['name','Naam','s'],['brand','Merk','s'],['at','Type','sel',ATYPE],['dia','Exacte diameter (mm)','n'],['dt','Driptip-aansluiting','sel',[['','–'],['510','510'],['810','810']]],['fam','Compatibele coil-families','ms','fam'],['deck','RBA-decktype','ms','deck'],['ml','Inhoud (ml)','n'],['qty','Aantal','n'],['min','Melden bij ≤','n'],['price','Prijs per stuk (€)','n'],['sup','Voorkeursleverancier','s'],['buy','📅 Gekocht op','d'],['note','Notitie','s']],
 coil:[['name','Naam','s'],['brand','Merk','s'],['fam','Coil-familie','sel',()=>[['','–'],...gzFams().map(x=>[x.id,x.name])]],['ohm','Weerstand (Ω)','n'],['wmin','Min. wattage (W)','n'],['wmax','Max. wattage (W)','n'],['ct','Soort','s'],['lf','Levensduur (dagen)','n'],['qty','Aantal','n'],['min','Melden bij ≤','n'],['price','Prijs per stuk (€)','n'],['sup','Voorkeursleverancier','s'],['buy','📅 Gekocht op','d'],['note','Notitie','s']],
 rba:[['name','Naam','s'],['wire','Draadmateriaal','sel',WIRE],['awg','AWG','n'],['idm','Binnendiameter (mm)','n'],['wraps','Wraps','n'],['ohm','Gemeten weerstand (Ω)','n'],['tcr','TCR-waarde','n','','0.00092'],['deck','Decktype','sel',[['','–'],...DECK.map(x=>[x,x])]],['wmin','Min. wattage (W)','n'],['wmax','Max. wattage (W)','n'],['buy','📅 Gebouwd op','d'],['note','Notitie','s']],
 fam:[['name','Naam (bijv. Vaporesso GTX)','s'],['brand','Merk','s']],
 bat:[['name','Model','s'],['brand','Merk','s'],['bt','Formaat','sel',['18650','20700','21700'].map(x=>[x,x])],['cdr','Geteste CDR (A)','n'],['ir','Interne weerstand (mΩ)','n'],['cyc','Laadcycli','n'],['wr','Wrap-status','sel',WRAP],['cap','Capaciteit (mAh)','n'],['price','Prijs (€)','n'],['buy','📅 Gekocht op','d'],['st','Status','sel',[['','In orde'],['def','Defect']]],['note','Notitie','s']],
 acc:[['name','Naam','s'],['brand','Merk','s'],['qty','Aantal','n'],['min','Melden bij ≤','n'],['price','Prijs per stuk (€)','n'],['sup','Voorkeursleverancier','s'],['buy','📅 Gekocht op','d'],['note','Notitie','s']],
 pod:[['name','Naam','s'],['qty','Aantal','n'],['min','Melden bij ≤','n'],['price','Prijs per stuk (€)','n'],['sup','Voorkeursleverancier','s'],['buy','📅 Gekocht op','d']]};
const GADD={dev:['name','brand','model','type','maxD','bt','bn','maxW','eff','fam','price','buy'],tank:['name','brand','at','dia','dt','fam','deck','ml','qty','min','price','sup','buy'],coil:['name','fam','ohm','wmin','wmax','qty','min','price','sup','buy'],rba:['name','wire','awg','idm','wraps','ohm','tcr','deck','wmin','wmax','buy'],fam:['name','brand'],bat:['name','brand','bt','cdr','ir','qty','price','buy'],acc:['name','qty','min','price','sup','buy'],pod:['name','qty','min','price','sup','buy']};
function gzFld(ref,it,f,idp){const[key,label,ty,src,ph]=f,v=it?it[key]:undefined,oc=idp?'':` onchange="gzSet('${ref}','${key}',this.value,'${ty}')"`,idA=idp?` id="${idp}${key}"`:'';
 if(ty==='ms'){const L=src==='fam'?gzFams().map(x=>[x.id,x.name]):DECK.map(x=>[x,x]);return`<div class="fg" style="grid-column:1/-1"><label>${label}</label><div${idp?` id="${idp}ms-${key}"`:''}>${L.length?L.map(([id,n])=>`<label class="sub" style="display:inline-flex;gap:6px;align-items:center;margin:0 12px 6px 0"><input type="checkbox" class="cbx" value="${esc(id)}"${idp?'':` onchange="gzMs('${ref}','${key}','${id}')"`}${!idp&&gzIn(v,id)?' checked':''}> ${esc(n)}</label>`).join(''):'<span class="sub">Maak eerst coil-families aan</span>'}</div><div class="sub">Leeg = niet beperkt</div></div>`}
 const opts=typeof src==='function'?src():src;
 const inp=ty==='sel'||ty==='sn'?`<select${idA}${oc}>${opts.map(([a,b])=>`<option value="${esc(a)}"${String(a)===String(v??'')?' selected':''}>${esc(b)}</option>`).join('')}</select>`:`<input${idA} type="${ty==='d'?'date':ty==='n'?'number':'text'}"${ty==='n'?' min="0" step="any"':''}${ty==='d'?` max="${dqMax()}"`:''}${ph?` placeholder="${esc(ph)}"`:''}${key==='sup'?' list="gzSupDL"':''} value="${ty==='d'?(v?dqD(v):''):esc(v??'')}"${oc}>`;
 return`<div class="fg"><label>${label}</label>${inp}</div>`}
const gzEdit=(ref,kind,it)=>'<div class="g2">'+GFLD[kind].map(f=>gzFld(ref,it,f)).join('')+'</div>';
function gzObj(ref){const[k,id]=ref.split(':');return k==='d'?devOf(id):k==='p'?piGet(id):k==='x'?dpGet(id):gzGet(id)}
function gzSet(ref,key,v,ty){const o=gzObj(ref);if(!o)return;
 if(ty==='n'){if(v===''||isNaN(parseFloat(v)))delete o[key];else o[key]=Math.max(0,gzNum(v))}
 else if(ty==='sn'){o[key]=Math.max(0,parseInt(v)||0)}
 else if(ty==='d'){if(v)o[key]=dqTs(v);else delete o[key]}
 else{v=String(v).trim();if(!v){if(key==='name')return toast('⚠️ Een naam is verplicht');delete o[key]}else o[key]=v}
 if(ref[0]==='g'&&o.k==='bat'&&o.set){const s=gzGet(o.set);if(s&&['bt','brand','name'].includes(key))gzCellsOf(s).forEach(c=>{if(o[key]==null)delete c[key];else c[key]=o[key]});if(s&&key==='cyc')gzCellsOf(s).forEach(c=>{c.cyc=o.cyc||0})}
 if(ref[0]==='d'&&key==='bt'&&v==='Intern')o.bn=0;
 gzSave();gzRender();try{dpRender()}catch{}try{renderDev()}catch{}try{podRender()}catch{}}
function gzMs(ref,key,val){const o=gzObj(ref);if(!o)return;const a=(o[key]||[]).map(String),i=a.indexOf(String(val));if(i>=0)a.splice(i,1);else a.push(String(val));if(a.length)o[key]=a;else delete o[key];gzSave();gzRender()}
function gzQty(ref,n){const o=gzObj(ref);if(!o)return;o.qty=Math.max(0,(+o.qty||0)+n);gzSave();gzRender();try{podRender()}catch{}}
function gzTog(ref,id,did){const o=ref==='p'?piGet(id):gzGet(id);if(!o)return;const a=(o.dv||[]).map(String),s=String(did),i=a.indexOf(s);if(i>=0)a.splice(i,1);else a.push(s);o.dv=a;gzSave();gzRender();try{podRender()}catch{}}
/* --- acties op toestellen --- */
function gzSwap(id){const d=devOf(id);if(!d)return;const sel=$('gcs-'+id).value,t0=dqPick('gcd-'+id),it=sel?gzGet(sel):null,c=gzCur(d),T=Math.max(t0,c?c.t:0);
 if(it){const e=gzCoilErr(it,d.tank?gzGet(d.tank):null,0,d);if(e.length)return toast('⛔ '+e[0].replace(/&[a-z#0-9]+;/g,''))}
 undoPush('Coil gewisseld');if(c)c.end=T;if(it&&it.k==='coil')it.qty=Math.max(0,(+it.qty||0)-1);(d.coils=d.coils||[]).push({c:it?it.id:'',n:it?it.name:'Andere coil',t:T});d.coils=d.coils.slice(-60);gzSave();gzRender();
 toast('🔩 '+d.name+': '+(it?it.name:'andere coil')+(it&&it.k==='coil'&&it.qty<=0?' · ⚠️ laatste coil gebruikt':''))}
function gzTank(id,v){const d=devOf(id);if(!d)return;if(v)d.tank=v;else delete d.tank;gzSave();gzRender();const t=v&&gzGet(v),ov=gzOver(t,d);if(ov>0)toast('⚠️ Overhang: '+t.dia+' mm op een plaat van '+d.maxD+' mm')}
function gzBatIn(id){const d=devOf(id),sel=$('gbs-'+id),x=sel&&gzGet(sel.value);if(!d||!x)return toast('Kies eerst een batterij of set');
 const cells=gzCellsOf(x);if(cells.some(b=>b.wr==='dmg'||b.st==='def'))return toast('⛔ Deze cel heeft een beschadigde wrap of is defect');
 if(x.k==='bat'&&x.set)return toast('⛔ Deze cel hoort bij een gepaarde set en kan niet los worden gebruikt');
 if(x.k==='set'&&+d.bn>0&&cells.length!==+d.bn)return toast('⛔ '+d.name+' heeft '+d.bn+' cel'+(d.bn>1?'len':'')+' nodig, deze set heeft er '+cells.length);
 const n=gzBats(d).length+cells.length;cells.forEach(b=>{b.in=d.id});gzSave();gzRender();
 if(+d.bn>0&&n>+d.bn)toast('⚠️ Meer cellen dan batterijslots');else if(d.bt&&d.bt!=='Intern'&&cells[0].bt&&cells[0].bt!==d.bt)toast('⚠️ Let op: formaat '+cells[0].bt+' past niet in '+d.bt);else toast('🔋 '+x.name+' in '+d.name)}
function gzBatOut(id){const x=gzGet(id);if(!x)return;const s=x.k==='bat'&&x.set?gzGet(x.set):x;gzCellsOf(s).forEach(b=>{delete b.in});gzSave();gzRender()}
function gzCharge(id){const x=gzGet(id);if(!x)return;const s=x.k==='bat'&&x.set?gzGet(x.set):x,c=gzCellsOf(s),n=Math.max(...c.map(b=>+b.cyc||0))+1;c.forEach(b=>{b.cyc=n;b.lc=Date.now()});gzSave();gzRender();toast('⚡ '+(s.k==='set'?'Set '+s.uid:x.name)+': '+n+' laadcycli'+(s.k==='set'?' (alle cellen)':''))}
function gzPairErr(cells){const e=[];if(cells.length<2||cells.length>3)e.push('Kies 2 of 3 cellen');if(!e.length){const a=cells[0];
 if(cells.some(b=>b.set))e.push('Een cel zit al in een set');
 if(cells.some(b=>b.bt!==a.bt))e.push('Alle cellen moeten hetzelfde formaat hebben');
 if(cells.some(b=>String(b.brand||'').toLowerCase()!==String(a.brand||'').toLowerCase()||gzBase(b.name)!==gzBase(a.name)))e.push('Alle cellen moeten hetzelfde merk en model zijn');
 const cd=cells.map(b=>+b.cdr).filter(v=>v>0);if(cd.length>1&&Math.min(...cd)!==Math.max(...cd))e.push('De geteste CDR verschilt tussen de cellen');
 const ins=new Set(cells.map(b=>String(b.in||'')));if(ins.size>1)e.push('De cellen zitten in verschillende toestellen');
 if(cells.some(b=>b.wr==='dmg'||b.st==='def'))e.push('Een cel is defect of heeft een beschadigde wrap')}return e}
function gzPair(){const ids=[...document.querySelectorAll('#gzPairL input:checked')].map(x=>x.value),cells=ids.map(gzGet).filter(Boolean),e=gzPairErr(cells);if(e.length)return toast('⛔ '+e[0]);
 undoPush('Set gemaakt');const a=cells[0],cyc=Math.max(...cells.map(b=>+b.cyc||0)),s={id:Date.now(),k:'set',uid:gzUid('S'),name:(a.brand?a.brand+' ':'')+a.name+' ×'+cells.length,cells:cells.map(b=>b.id)};
 gear.push(s);cells.forEach(b=>{b.set=s.id;b.cyc=cyc});gzSave();gzRender();const ir=cells.map(b=>+b.ir).filter(v=>v>0);
 toast('💍 Set '+s.uid+' gemaakt'+(ir.length>1&&Math.max(...ir)/Math.min(...ir)>1.2?' · ⚠️ interne weerstand verschilt meer dan 20%':''))}
let gzDis=null;
function gzUnpair(id){const s=gzGet(id);if(!s)return;if(!gzDis||gzDis.id!==id||Date.now()-gzDis.t>6000){gzDis={id,t:Date.now()};gzRender();return toast('Tik nogmaals op "Set ontbinden" om te bevestigen')}
 if(gzCellsOf(s).some(b=>b.in))return toast('⛔ Haal de set eerst uit het toestel');gzDis=null;undoPush('Set ontbonden');gzCellsOf(s).forEach(b=>{delete b.set});gear=gear.filter(x=>x!==s);gzSave();gzRender();toast('Set ontbonden')}
function gzDelDev(id){const i=devs.findIndex(d=>String(d.id)===String(id));if(i<0)return;devDel(i);gear.forEach(x=>{if(x.in&&String(x.in)===String(id))delete x.in;if(x.dv)x.dv=x.dv.filter(y=>String(y)!==String(id))});podinv.forEach(x=>{if(x.dv)x.dv=x.dv.filter(y=>String(y)!==String(id))});setups=setups.filter(s=>String(s.dev)!==String(id));gzSave();gzRender()}
function gzDelItem(ref,id){const p=ref==='p',x=p?piGet(id):gzGet(id);if(!x)return;if(x.k==='bat'&&x.set)return toast('⛔ Deze cel zit in een set: ontbind eerst de set');if(x.k==='set')return gzUnpair(id);
 undoPush('Onderdeel verwijderd');if(p)podinv=podinv.filter(y=>String(y.id)!==String(id));else gear=gear.filter(y=>String(y.id)!==String(id));
 devs.forEach(d=>{if(String(d.tank)===String(id))delete d.tank;if(x.k==='fam'&&Array.isArray(d.fam)){d.fam=d.fam.filter(f=>String(f)!==String(id));if(!d.fam.length)delete d.fam}});gear.forEach(y=>{if(x.k==='fam'){if(Array.isArray(y.fam)){y.fam=y.fam.filter(f=>String(f)!==String(id));if(!y.fam.length)delete y.fam}else if(String(y.fam)===String(id))delete y.fam}});
 setups.forEach(s=>{if(String(s.coil)===String(id))delete s.coil;if(String(s.bat)===String(id))delete s.bat;if(s.at===(p?'p:':'g:')+id)delete s.at});gzSave();gzRender();try{podRender()}catch{}}
/* --- setups --- */
function gzSbOpts(f,ctx,cur){const d=devOf(ctx.dev),O=(v,t,dis)=>`<option value="${esc(v)}"${String(v)===String(cur||'')?' selected':''}${dis?' disabled':''}>${t}</option>`,bad=(k,v)=>!!d&&gzVal({...ctx,id:ctx.id||0,[k]:v}).some(x=>x.lv==='err'&&x.g===k);
 if(f==='dev')return O('','Kies toestel…')+devs.filter(x=>x.status!=='sold'||String(x.id)===String(cur)).map(x=>O(x.id,esc(x.name))).join('');
 if(f==='at')return O('','– geen –')+gear.filter(x=>x.k==='tank').map(x=>{const v='g:'+x.id;return O(v,(bad('at',v)?'⛔ ':gzOver(x,d)>0?'⚠️ ':'')+esc(x.name)+(x.dia?' · Ø'+x.dia+' mm':''),bad('at',v))}).join('')+podinv.map(x=>{const v='p:'+x.id;return O(v,(bad('at',v)?'⛔ ':'')+'📦 '+esc(x.name),bad('at',v))}).join('');
 if(f==='coil')return O('','– geen –')+gear.filter(x=>x.k==='coil'||x.k==='rba').map(x=>O(x.id,(bad('coil',x.id)?'⛔ ':'')+(x.k==='rba'?'🧵 ':'🔩 ')+esc(x.name)+(x.ohm?' · '+x.ohm+' Ω':'')+(x.k==='coil'&&x.fam?' · '+esc(gzFamName(x.fam)):''),bad('coil',x.id))).join('');
 if(f==='bat')return O('','– geen –')+gear.filter(x=>(x.k==='bat'&&!x.set)||x.k==='set').map(x=>{const dm=gzCellsOf(x).some(b=>b.wr==='dmg'||b.st==='def'),b=bad('bat',x.id);return O(x.id,(b||dm?'⛔ ':'')+(x.k==='set'?'💍 ':'🔋 ')+esc(x.uid||'')+' '+esc(x.name)+(x.k==='bat'&&x.bt?' · '+esc(x.bt):'')+(gzCdr(x)?' · '+gzCdr(x)+' A':''),b||dm)}).join('');
 if(f==='liq')return O('','– geen –')+liquids.map(l=>O(l.id,esc(l.name))).join('');return''}
function gzSbCtx(){const g=i=>{const e=$(i);return e?e.value:''};return{dev:g('gsb-dev'),at:g('gsb-at'),coil:g('gsb-coil'),bat:g('gsb-bat'),liq:g('gsb-liq'),w:g('gsb-w'),adp:$('gsb-adp')?$('gsb-adp').checked:false,st:g('gsb-st')||'act',name:g('gsb-name')}}
function gzSbUI(){const el=$('gzSb');if(!el)return;const c=gzSbCtx(),S=(id,l,f,v)=>`<div class="fg"><label>${l}</label><select id="gsb-${id}" onchange="gzSbUI()">${gzSbOpts(f,c,v)}</select></div>`;
 el.innerHTML=`<div class="g2"><div class="fg"><label>Naam</label><input id="gsb-name" value="${esc(c.name)}" placeholder="bijv. Dagelijkse MTL"></div><div class="fg"><label>Status</label><select id="gsb-st" onchange="gzSbUI()">${SSTAT.map(([a,b])=>`<option value="${a}"${c.st===a?' selected':''}>${b}</option>`).join('')}</select></div></div>
 <div class="g2">${S('dev','🔧 Mod / pod-systeem','dev',c.dev)}${S('at','🛢️ Atomizer / pod','at',c.at)}</div><div class="g2">${S('coil','🔩 Coil / RBA-build','coil',c.coil)}${S('bat','🔋 Batterij / set','bat',c.bat)}</div>
 <div class="g2">${S('liq','🍶 E-liquid','liq',c.liq)}<div class="fg"><label>Wattage (W)</label><input id="gsb-w" type="number" min="0" step="0.5" value="${esc(c.w)}" oninput="gzSbLive()"></div></div>
 <label class="sub" style="display:flex;gap:8px;align-items:center;margin-bottom:8px"><input type="checkbox" class="cbx" id="gsb-adp"${c.adp?' checked':''} onchange="gzSbUI()"> 18650-cel met adapter in een 21700-/20700-mod</label><div id="gsb-val">${c.dev?gzValHTML(gzVal({...c,id:0})):''}</div>`}
function gzSbLive(){const e=$('gsb-val');if(e){const c=gzSbCtx();e.innerHTML=c.dev?gzValHTML(gzVal({...c,id:0})):''}}
function gzPlain(t){return String(t).replace(/<[^>]*>/g,'').replace(/&amp;/g,'&').replace(/&quot;/g,'"').replace(/&#39;/g,"'").replace(/&lt;/g,'<').replace(/&gt;/g,'>')}
function gzSbSave(){const c=gzSbCtx();if(!c.dev)return toast('⚠️ Kies eerst een toestel');const E=gzVal({...c,id:0}).filter(v=>v.lv==='err');if(E.length)return toast('⛔ Niet mogelijk: '+gzPlain(E[0].t));
 undoPush('Setup gemaakt');const s={id:Date.now(),name:c.name.trim()||'Setup '+(setups.length+1),dev:c.dev,st:c.st,stT:Date.now(),...(c.at?{at:c.at}:{}),...(c.coil?{coil:c.coil}:{}),...(c.bat?{bat:c.bat}:{}),...(c.liq?{liq:c.liq}:{}),...(+c.w>0?{w:+c.w}:{}),...(c.adp?{adp:1}:{})};
 setups.push(s);$('gzSb').innerHTML='';gzSave();gzRender();const W=gzVal(s).filter(v=>v.lv==='bad'||v.lv==='warn');toast(W.length?'⚠️ Setup opgeslagen met '+W.length+' waarschuwing'+(W.length>1?'en':''):'✅ Setup opgeslagen')}
function gzSuSet(id,key,v){const s=setups.find(x=>String(x.id)===String(id));if(!s)return;
 if(key==='w'){const n=gzNum(v);if(n>0)s.w=n;else delete s.w}
 else if(key==='adp'){const n={...s,adp:v?1:0},E=gzVal(n).filter(x=>x.lv==='err'&&x.g==='bat');if(E.length){toast('⛔ '+gzPlain(E[0].t));return gzRender()}if(v)s.adp=1;else delete s.adp}
 else if(key==='name'){s.name=String(v).trim()||s.name}
 else if(key==='st'){s.st=v;s.stT=Date.now()}
 else{const n={...s,[key]:v},old=new Set(gzVal(s).filter(x=>x.lv==='err').map(x=>x.t)),E=gzVal(n).filter(x=>x.lv==='err'&&!old.has(x.t));if(E.length){toast('⛔ Niet mogelijk: '+gzPlain(E[0].t));return gzRender()}if(v)s[key]=v;else delete s[key]}
 gzSave();gzRender()}
function gzSuLive(id,v){const s=setups.find(x=>String(x.id)===String(id)),e=$('gsv-'+id);if(s&&e)e.innerHTML=gzValHTML(gzVal({...s,w:+v||0}))}
function gzSuDel(id){undoPush('Setup verwijderd');setups=setups.filter(x=>String(x.id)!==String(id));gzSave();gzRender()}
function gzSuHTML(s){const V=gzVal(s),bad=V.filter(v=>v.lv==='err'||v.lv==='bad').length,col=s.st==='act'?'var(--ok)':s.st==='maint'?'var(--am)':'var(--mu)',S=(k,l,f)=>`<div class="fg"><label>${l}</label><select onchange="gzSuSet('${s.id}','${k}',this.value)">${gzSbOpts(f,s,s[k])}</select></div>`;
 return`<div class="it" style="display:block;margin-bottom:10px${bad?';border-color:var(--no)':''}"><div style="display:flex;gap:8px;align-items:center;flex-wrap:wrap"><b style="flex:1;min-width:0;font-size:.9rem">🧪 ${esc(s.name||'Setup')}</b><select style="width:auto;max-width:58%;color:${col}" onchange="gzSuSet('${s.id}','st',this.value)">${SSTAT.map(([a,b])=>`<option value="${a}"${s.st===a?' selected':''}>${b}</option>`).join('')}</select></div>
 ${s.stT&&s.st!=='act'?`<div class="sub">sinds ${dqLoc(s.stT)}</div>`:''}
 <details style="margin-top:8px"${gzOpen.has('s'+s.id)?' open':''} ontoggle="gzT('s${s.id}',this.open)"><summary class="sub" style="cursor:pointer">Onderdelen aanpassen</summary><div class="g2" style="margin-top:8px">${S('dev','🔧 Mod / pod','dev')}${S('at','🛢️ Atomizer / pod','at')}${S('coil','🔩 Coil / build','coil')}${S('bat','🔋 Batterij / set','bat')}${S('liq','🍶 E-liquid','liq')}<div class="fg"><label>Naam</label><input value="${esc(s.name||'')}" onchange="gzSuSet('${s.id}','name',this.value)"></div></div><label class="sub" style="display:flex;gap:8px;align-items:center;margin-top:6px"><input type="checkbox" class="cbx"${s.adp?' checked':''} onchange="gzSuSet('${s.id}','adp',this.checked)"> 18650-adapter in 21700-/20700-mod</label><button class="b2 sm" style="margin-top:8px;color:var(--no)" onclick="gzSuDel('${s.id}')">🗑️ Setup verwijderen</button></details>
 <div style="display:flex;gap:8px;align-items:center;margin-top:8px"><label class="sub" style="white-space:nowrap">Wattage</label><input type="number" min="0" step="0.5" value="${s.w||''}" placeholder="W" style="width:90px" oninput="gzSuLive('${s.id}',this.value)" onchange="gzSuSet('${s.id}','w',this.value)"></div>
 <div id="gsv-${s.id}">${gzValHTML(V)}</div></div>`}
/* --- bestellijst --- */
function gzTgt(x){const m=+x.min||0;return +x.tgt>0?+x.tgt:Math.max(m*3,m+2)}
let gzOrdC=[];
function gzOrder(){const L=[];podinv.filter(piLow).forEach(x=>L.push({x,k:'pod',q:Math.max(1,piTgt(x)-(+x.qty||0))}));gear.filter(x=>(x.k==='coil'||x.k==='tank'||x.k==='acc')&&+x.min>0&&(+x.qty||0)<=+x.min).forEach(x=>L.push({x,k:x.k,q:Math.max(1,gzTgt(x)-(+x.qty||0))}));disp.filter(x=>+x.min>0&&(+x.qty||0)<=+x.min).forEach(x=>L.push({x,k:'disp',q:Math.max(1,gzTgt(x)-(+x.qty||0))}));
 L.forEach(o=>{o.p=+o.x.price||0;o.sum=o.p*o.q;let ml=0;if(o.k==='coil')ml=gzCoilMl(o.x);else if(o.k==='pod'){const st=piStats(o.x);ml=st?st.ml:0}else if(o.k==='disp')ml=+o.x.ml||0;o.perMl=o.p>0&&ml>0?o.p/ml:0;o.sup=String(o.x.sup||'').trim()});
 const G={};L.forEach(o=>(G[o.sup]=G[o.sup]||[]).push(o));return Object.entries(G).sort((a,b)=>(a[0]===''?1:0)-(b[0]===''?1:0)||a[0].localeCompare(b[0]))}
function gzOrdTxt(i){const g=gzOrdC[i];if(!g)return'';return(g[0]||'Zonder voorkeursleverancier')+'\n'+g[1].map(o=>`${o.q}× ${o.k==='disp'?dpLabel(o.x):o.x.name}${o.p>0?' (€'+o.p.toFixed(2).replace('.',',')+' per stuk)':''}`).join('\n')+(g[1].some(o=>o.p>0)?'\nTotaal ca. €'+g[1].reduce((s,o)=>s+o.sum,0).toFixed(2).replace('.',','):'')}
function gzOrdCopy(i){const t=gzOrdTxt(i);try{navigator.clipboard.writeText(t).then(()=>toast('📋 Bestellijst gekopieerd'),()=>toast('⚠️ Kopiëren mislukt'))}catch{toast('⚠️ Kopiëren mislukt')}}
function gzOrdHTML(){gzOrdC=gzOrder();if(!gzOrdC.length)return'<p class="note">Niets onder de minimumvoorraad. Stel per item "Melden bij ≤" in; zakt de voorraad eronder, dan komt het hier vanzelf, gegroepeerd per leverancier.</p>';
 const tot=gzOrdC.reduce((s,g)=>s+g[1].reduce((a,o)=>a+o.sum,0),0);
 return gzOrdC.map((g,i)=>{const sub=g[1].reduce((s,o)=>s+o.sum,0);return`<div class="it" style="display:block;margin-bottom:8px"><div style="display:flex;gap:8px;align-items:center"><b style="flex:1">🛒 ${esc(g[0]||'Zonder voorkeursleverancier')}</b>${sub>0?`<span class="sub">€${sub.toFixed(2).replace('.',',')}</span>`:''}<button class="b2 sm" onclick="gzOrdCopy(${i})">📋 Kopieer</button></div>${g[1].map(o=>`<div class="sub" style="margin-top:6px;color:var(--tx)">${o.q}× <b>${esc(o.k==='disp'?dpLabel(o.x):o.x.name)}</b> <span class="sub">(${GK[o.k]?GK[o.k][1]:'Pod'}, nu ${+o.x.qty||0})</span>${o.p>0?` · €${o.p.toFixed(2).replace('.',',')} per stuk = €${o.sum.toFixed(2).replace('.',',')}`:' · prijs onbekend'}${o.perMl>0?` · ≈ €${o.perMl.toFixed(3).replace('.',',')} per ml die je ermee vapet`:''}</div>`).join('')}</div>`}).join('')+(tot>0?`<div class="sub" style="margin-top:4px"><b>Totaal ca. €${tot.toFixed(2).replace('.',',')}</b> (aantallen tot de streefvoorraad)</div>`:'')}
/* --- kaarten --- */
function gzDevHTML(d){const c=gzCur(d),it=c&&c.c?gzGet(c.c):null,u=c?gzUse(d,c):null,L=it&&it.k==='coil'?gzCoilLife(it):0,tk=d.tank?gzGet(d.tank):null,B=gzDevCells(d),pt=d.podType?piGet(d.podType):null,ps=(d.pods||[]).length?podState(d):null,W=gzDevWarn(d),st=d.status||'act',key='d'+d.id;
 const coils=gear.filter(x=>((x.k==='coil'&&(+x.qty||0)>0)||x.k==='rba')&&!gzCoilErr(x,tk,0,d).length),tanks=gear.filter(x=>x.k==='tank'&&gzFits(x,d)),sets=gear.filter(x=>x.k==='set'&&gzCellsOf(x).every(b=>!b.in)),singles=gear.filter(x=>x.k==='bat'&&!x.in&&!x.set&&x.st!=='def'&&x.wr!=='dmg');
 const row=(ic,l,v)=>`<div style="display:flex;gap:8px;margin-top:8px;font-size:.82rem"><span style="width:84px;color:var(--mu);flex:none">${ic} ${l}</span><span style="flex:1;min-width:0">${v}</span></div>`;
 const spec=[[d.brand,d.model].filter(Boolean).join(' '),d.maxD?'max Ø '+d.maxD+' mm':'',d.bt?(d.bt==='Intern'?'LiPo intern':(d.bn||1)+'× '+d.bt):'',d.maxW?'max '+d.maxW+' W':'',d.eff?'eff. '+d.eff+'%':'',d.fam&&d.fam.length?d.fam.map(gzFamName).join(', '):''].filter(Boolean).map(esc).join(' · ');
 const coilTxt=c?`<b>${esc(it?it.name:c.n||'Coil')}</b>${it&&it.ohm?' · '+it.ohm+' Ω':''} · sinds ${dqLoc(c.t)} (${Math.floor(u.days)} d, ${fmtMl(u.ml)} ml)${L>0?` · levensduur ±${Math.round(L)} d`:''}`:'<span class="sub">Geen coil geregistreerd</span>';
 const swap=`<div style="display:flex;gap:6px;flex-wrap:wrap;margin-top:6px"><select id="gcs-${d.id}" style="flex:1;min-width:120px"><option value="">Andere coil (geen voorraad)</option>${coils.map(x=>`<option value="${x.id}">${x.k==='rba'?'🧵 ':''}${esc(x.name)}${x.ohm?' · '+x.ohm+' Ω':''}${x.k==='coil'?' ('+x.qty+')':''}</option>`).join('')}</select><input type="date" id="gcd-${d.id}" max="${dqMax()}" style="width:auto"><button class="b2 sm" onclick="gzSwap('${d.id}')">🔄 Wissel</button></div>`;
 const seen=new Set(),chips=B.map(b=>{if(b.set){if(seen.has(b.set))return'';seen.add(b.set);const s=gzGet(b.set);return`<span class="bg">💍 ${esc(s?s.uid+' '+s.name:'set')} · ${gzCdr(s)?gzCdr(s)+' A · ':''}${+b.cyc||0}× <a style="cursor:pointer" onclick="gzBatOut('${b.id}')" title="Hele set uitnemen">✕</a></span>`}return`<span class="bg">🔋 ${esc(b.uid||'')} ${esc(b.name)}${b.cdr?' · '+b.cdr+' A':''}${b.cyc?' · '+b.cyc+'×':''} <a style="cursor:pointer" onclick="gzBatOut('${b.id}')" title="Uitnemen">✕</a></span>`}).join(' ');
 const batTxt=d.bt==='Intern'?'<span class="sub">Ingebouwde LiPo</span>':(chips||'<span class="sub">Geen cellen toegewezen</span>')+(d.bn>0?` <span class="sub">(${B.length}/${d.bn} cellen${d.bt?' · '+esc(d.bt):''})</span>`:'');
 const batAdd=d.bt==='Intern'?'':`<div style="display:flex;gap:6px;margin-top:6px"><select id="gbs-${d.id}" style="flex:1;min-width:0"><option value="">Cel of set toewijzen…</option>${sets.map(x=>`<option value="${x.id}">💍 ${esc(x.uid)} ${esc(x.name)}${gzCdr(x)?' · '+gzCdr(x)+' A':''}</option>`).join('')}${singles.sort((a,b)=>(b.bt===d.bt)-(a.bt===d.bt)).map(x=>`<option value="${x.id}">🔋 ${esc(x.uid||'')} ${esc(x.name)}${x.bt?' · '+esc(x.bt):''}${x.cdr?' · '+x.cdr+' A':''}</option>`).join('')}</select><button class="b2 sm" onclick="gzBatIn('${d.id}')">+ In toestel</button></div>`;
 const sf=d.bt==='Intern'?'<span class="sub">Interne LiPo: geen celcontrole mogelijk</span>':`<span id="gdv-${d.id}">${+d.w>0?gzSafeHTML(gzDevSafe(d,+d.w))||'':'<span class="sub">Vul een wattage in</span>'}</span>`;
 const wIn=`<div style="display:flex;gap:6px;align-items:center;margin-top:6px"><input type="number" min="0" step="0.5" placeholder="Ingesteld W" value="${d.w||''}" style="width:110px" oninput="gzDevLive('${d.id}',this.value)" onchange="gzSet('d:${d.id}','w',this.value,'n')"><span class="sub">${d.bt!=='Intern'?'I = P / (3,2 V × cellen × '+gzEff(d)+'%)':''}</span></div>`;
 return`<details class="it" style="display:block;margin-bottom:10px"${gzOpen.has(key)?' open':''} ontoggle="gzT('${key}',this.open)"><summary style="cursor:pointer;list-style:none;display:flex;gap:8px;align-items:center;flex-wrap:wrap"><b style="font-size:.9rem">🔧 ${esc(d.name)}</b><span class="bg">${esc(d.type||'')}</span>${st!=='act'?`<span class="bg bw">${GSTAT.find(x=>x[0]===st)[1]}</span>`:''}${W.length?`<span class="bg bw">⚠️ ${W.length}</span>`:''}${d.buy?`<span class="sub">· sinds ${dqLoc(d.buy)}</span>`:''}</summary>
 ${spec?`<div class="sub" style="margin-top:6px">${spec}</div>`:''}${W.map(x=>`<div class="sub" style="color:var(--am);margin-top:6px">${x}</div>`).join('')}
 ${row('⚡','Veiligheid',sf)}${wIn}${row('🔩','Coil',coilTxt)}${swap}
 ${row('📦','Pod',pt||ps?`${pt?'<b>'+esc(pt.name)+'</b>':'Geen type gekozen'}${ps&&ps.k!=='none'?' · '+ps.t+' · dag '+Math.floor(ps.a)+' van '+ps.L:''}`:'<span class="sub">Geen pod-teller (zie Vandaag)</span>')}
 ${row('🛢️','Atomizer',`<select onchange="gzTank('${d.id}',this.value)" style="width:100%"><option value="">Geen / ingebouwd</option>${tanks.map(x=>`<option value="${x.id}"${String(d.tank)===String(x.id)?' selected':''}>${gzOver(x,d)>0?'⚠️ ':''}${esc(x.name)}${x.dia?' · Ø'+x.dia+' mm':''}</option>`).join('')}</select>`)}
 ${row('🔋','Batterij',batTxt)}${batAdd}${row('🧩','Past hierop',gzFitList(d))}
 <details style="margin-top:10px"${gzOpen.has(key+'e')?' open':''} ontoggle="gzT('${key}e',this.open)"><summary class="sub" style="cursor:pointer">✏️ Gegevens aanpassen</summary><div style="margin-top:8px">${gzEdit('d:'+d.id,'dev',d)}<button class="b2 sm" style="margin-top:8px;color:var(--no)" onclick="gzDelDev('${d.id}')">🗑️ Toestel verwijderen</button></div></details></details>`}
function gzDevLive(id,v){const d=devOf(id),e=$('gdv-'+id);if(d&&e)e.innerHTML=+v>0?(gzSafeHTML(gzDevSafe(d,+v))||''):'<span class="sub">Vul een wattage in</span>'}
function gzPartHTML(ref,it){const k=ref==='p'?'pod':it.k,id=ref+':'+it.id,key='p'+id,ic=k==='pod'?'📦':GK[k][0],low=k!=='rba'&&k!=='fam'&&(+it.min>0)&&(+it.qty||0)<=+it.min,dn=(it.dv||[]).map(x=>(devOf(x)||{}).name).filter(Boolean),hasQ=k!=='rba'&&k!=='fam',
 fl=a=>(Array.isArray(a)?a:[]).map(gzFamName).join(', '),
 spec=({coil:[it.fam?gzFamName(it.fam):'',it.ohm?it.ohm+' Ω':'',it.wmin||it.wmax?(it.wmin||'?')+'–'+(it.wmax||'?')+' W':'',it.ct||''],tank:[it.at||'Tank',it.dia?'Ø'+it.dia+' mm':'',it.dt?'driptip '+it.dt:'',it.ml?it.ml+' ml':'',Array.isArray(it.fam)&&it.fam.length?'families: '+fl(it.fam):'',Array.isArray(it.deck)&&it.deck.length?'deck: '+it.deck.join('/'):''],rba:[it.wire||'',it.awg?it.awg+' AWG':'',it.idm?'Ø'+it.idm+' mm':'',it.wraps?it.wraps+' wraps':'',it.ohm?it.ohm+' Ω':'',it.tcr?'TCR '+it.tcr:'',it.deck||''],fam:[it.brand||'',gear.filter(x=>x.k==='coil'&&String(x.fam)===String(it.id)).length+' coils',gear.filter(x=>x.k==='tank'&&gzIn(x.fam,it.id)).length+' atomizers',devs.filter(x=>gzIn(x.fam,it.id)).length+' toestellen'],acc:[it.brand||''],pod:[]}[k]||[]).concat([it.price>0?'€'+(+it.price).toFixed(2).replace('.',',')+(hasQ?' per stuk':''):'',it.sup?'📍 '+it.sup:'',it.buy?'gekocht '+dqLoc(it.buy):'']).filter(Boolean).map(esc).join(' · ');
 return`<div class="it" style="display:block;margin-bottom:8px"><div style="display:flex;gap:8px;align-items:center"><div style="flex:1;min-width:0"><b style="font-size:.86rem">${ic} ${esc(it.name)}</b>${low?' <span class="bg bw">⚠️ laag</span>':''}<div class="sub">${spec||'&nbsp;'}</div>${hasQ?`<div class="sub">${dn.length?'Past op: '+esc(dn.join(', ')):'Compatibiliteit nog niet ingesteld'}</div>`:''}</div>${hasQ?`<div style="display:flex;align-items:center;gap:6px"><button class="b2 sm" onclick="gzQty('${id}',-1)">−</button><b style="min-width:24px;text-align:center">${+it.qty||0}</b><button class="b2 sm" onclick="gzQty('${id}',1)">+</button></div>`:''}</div>
 <details style="margin-top:6px"${gzOpen.has(key)?' open':''} ontoggle="gzT('${key}',this.open)"><summary class="sub" style="cursor:pointer">✏️ Aanpassen</summary><div style="margin-top:8px">${gzEdit(id,k,it)}<button class="b2 sm" style="margin-top:8px;color:var(--no)" onclick="gzDelItem('${ref}','${it.id}')">🗑️ Verwijderen</button></div></details></div>`}
function gzBatHTML(b){const d=b.in?devOf(b.in):null,key='pb'+b.id,hi=(+b.cyc||0)>=300,wr=WRAP.find(x=>x[0]===(b.wr||'ok'));
 return`<div class="it" style="display:block;margin-bottom:8px"><div style="display:flex;gap:8px;align-items:center"><div style="flex:1;min-width:0"><b style="font-size:.86rem">🔋 ${esc(b.uid||'')} · ${esc([b.brand,b.name].filter(Boolean).join(' '))}</b> ${b.st==='def'?'<span class="bg bw">defect</span>':''}${b.wr==='dmg'?'<span class="bg bw">wrap beschadigd</span>':''}<div class="sub">${[b.bt,b.cdr?b.cdr+' A CDR':'CDR onbekend',b.ir?b.ir+' mΩ':'',b.cap?b.cap+' mAh':'',b.wr&&b.wr!=='ok'?'wrap: '+wr[1].toLowerCase():'',b.buy?'gekocht '+dqLoc(b.buy):''].filter(Boolean).map(esc).join(' · ')}</div><div class="sub">${d?'In '+esc(d.name):'Vrij'} · ${+b.cyc||0} laadcycli${b.lc?' · laatst geladen '+dqLoc(b.lc):''}${hi?' · 🔄 veel cycli, controleer de wrap':''}</div></div><button class="b2 sm" onclick="gzCharge('${b.id}')" title="Opgeladen">⚡</button></div>
 <details style="margin-top:6px"${gzOpen.has(key)?' open':''} ontoggle="gzT('${key}',this.open)"><summary class="sub" style="cursor:pointer">✏️ Aanpassen</summary><div style="margin-top:8px">${gzEdit('g:'+b.id,'bat',b)}<div style="display:flex;gap:8px;margin-top:8px">${d?`<button class="b2 sm" onclick="gzBatOut('${b.id}')">Uit toestel halen</button>`:''}<button class="b2 sm" style="color:var(--no)" onclick="gzDelItem('g','${b.id}')">🗑️ Verwijderen</button></div></div></details></div>`}
function gzSetHTML(s){const C=gzCellsOf(s),d=C[0]&&C[0].in?devOf(C[0].in):null,key='ps'+s.id,arm=gzDis&&gzDis.id===s.id&&Date.now()-gzDis.t<6000,ir=C.map(b=>+b.ir).filter(v=>v>0);
 return`<div class="it" style="display:block;margin-bottom:8px;border-color:var(--ac)"><div style="display:flex;gap:8px;align-items:center"><div style="flex:1;min-width:0"><b style="font-size:.86rem">💍 ${esc(s.uid)} · ${esc(s.name)}</b><div class="sub">${[C[0]?C[0].bt:'',gzCdr(s)?gzCdr(s)+' A CDR':'CDR onbekend',ir.length?'IR '+ir.join(' / ')+' mΩ':''].filter(Boolean).map(esc).join(' · ')}</div><div class="sub">${d?'In '+esc(d.name):'Vrij'} · ${Math.max(...C.map(b=>+b.cyc||0))} laadcycli (gelijk voor alle cellen) · cellen: ${C.map(b=>esc(b.uid||'')).join(', ')}</div></div><button class="b2 sm" onclick="gzCharge('${s.id}')" title="Set opgeladen">⚡</button></div>
 <details style="margin-top:6px"${gzOpen.has(key)?' open':''} ontoggle="gzT('${key}',this.open)"><summary class="sub" style="cursor:pointer">✏️ Cellen en set</summary><div style="margin-top:8px">${C.map(b=>`<div class="sub" style="margin-bottom:6px"><b>${esc(b.uid||'')}</b></div>${gzEdit('g:'+b.id,'bat',b)}`).join('')}<div style="display:flex;gap:8px;margin-top:8px">${d?`<button class="b2 sm" onclick="gzBatOut('${s.id}')">Uit toestel halen</button>`:''}<button class="b2 sm" style="color:var(--no)" onclick="gzUnpair('${s.id}')">${arm?'⚠️ Tik nogmaals: ontbinden':'💔 Set ontbinden'}</button></div></div></details></div>`}
function gzMatrix(){const D=devs.filter(d=>d.status!=='sold');if(!D.length)return'<p class="note">Voeg eerst een toestel toe.</p>';
 const R=[...podinv.map(x=>['p',x,'📦']),...gear.filter(x=>x.k==='coil'||x.k==='tank'||x.k==='acc').map(x=>['g',x,GK[x.k][0]])];if(!R.length)return'<p class="note">Voeg pods, coils of atomizers toe om te koppelen.</p>';
 return`<table class="gzm"><thead><tr><th></th>${D.map(d=>`<th title="${esc(d.name)}">${esc(d.name.length>9?d.name.slice(0,8)+'…':d.name)}</th>`).join('')}</tr></thead><tbody>${R.map(([r,x,ic])=>`<tr><td class="gzr">${ic} ${esc(x.name)}</td>${D.map(d=>{const on=gzIn(x.dv,d.id);return`<td><button class="gzx${on?' on':''}" onclick="gzTog('${r}','${x.id}','${d.id}')" aria-label="${esc(x.name)} op ${esc(d.name)}">${on?'✓':(x.dv&&x.dv.length?'':'·')}</button></td>`}).join('')}</tr>`).join('')}</tbody></table>`}
function gzRender(){if(!$('gzDevs'))return;
 const act=devs.filter(d=>d.status!=='sold'),sold=devs.filter(d=>d.status==='sold'),B=gear.filter(x=>x.k==='bat'),val=devs.reduce((s,d)=>s+(+d.price||0),0)+gear.reduce((s,x)=>s+(+x.price||0)*(x.k==='bat'||x.k==='rba'||x.k==='fam'||x.k==='set'?(x.k==='bat'?1:0):(+x.qty||0)),0)+podinv.reduce((s,x)=>s+(+x.price||0)*(+x.qty||0),0);
 $('gzStats').innerHTML=[[act.length,'toestellen'],[setups.filter(s=>s.st==='act').length+'/'+setups.length,'setups actief'],[podinv.reduce((s,x)=>s+(+x.qty||0),0),'pods'],[gear.filter(x=>x.k==='coil').reduce((s,x)=>s+(+x.qty||0),0),'coils'],[B.length?B.length+' ('+B.filter(x=>!x.in).length+' vrij)':'–','batterijen'],[eur(val),'waarde']].map(([v,l])=>`<div class="st"><b>${v}</b><span>${l}</span></div>`).join('');
 const al=gzAlerts();$('gzAl').innerHTML=al.length?al.map(t=>`<div class="sub" style="color:var(--am);margin-top:6px">${t}</div>`).join(''):'';
 $('gzDevs').innerHTML=[...act,...sold].map(gzDevHTML).join('')||'<p class="note">Nog geen toestellen. Voeg je eerste toe onderaan.</p>';
 $('gzSu').innerHTML=['act','shelf','maint'].map(st=>{const L=setups.filter(s=>(s.st||'act')===st);return L.length?`<div class="sub" style="margin:10px 0 6px"><b>${SSTAT.find(x=>x[0]===st)[1]}</b></div>`+L.map(gzSuHTML).join(''):''}).join('')||'<p class="note">Nog geen setups. Stel hieronder een virtuele build samen.</p>';
 gzSbUI();
 const part=(t,items,ref)=>items.length?`<div class="sub" style="margin:10px 0 6px"><b>${t}</b></div>`+items.map(x=>gzPartHTML(ref,x)).join(''):'';
 const coils=gear.filter(x=>x.k==='coil').sort((a,b)=>gzFamName(a.fam).localeCompare(gzFamName(b.fam)));
 $('gzParts').innerHTML=part('📦 Pods',podinv,'p')+part('🏷️ Coil-families',gzFams(),'g')+part('🔩 Fabriekscoils',coils,'g')+part('🧵 RBA-builds',gear.filter(x=>x.k==='rba'),'g')+part('🛢️ Atomizers',gear.filter(x=>x.k==='tank'),'g')+part('🧰 Accessoires',gear.filter(x=>x.k==='acc'),'g');
 if(!$('gzParts').innerHTML)$('gzParts').innerHTML='<p class="note">Nog geen onderdelen. Begin met een coil-familie (bijv. Vaporesso GTX), voeg dan coils, atomizers en pods toe.</p>';
 const elig=B.filter(b=>!b.set&&b.wr!=='dmg'&&b.st!=='def');
 $('gzBats').innerHTML=`<details style="margin-bottom:10px"${gzOpen.has('pair')?' open':''} ontoggle="gzT('pair',this.open)"><summary class="sub" style="cursor:pointer">💍 Gepaarde set maken (married set)</summary><p class="note" style="margin-top:8px">Kies 2 of 3 identieke cellen (zelfde formaat, merk en model). Een set blijft samen: je kan er geen losse cel uit gebruiken en de laadcycli lopen gelijk.</p><div id="gzPairL">${elig.map(b=>`<label class="sub" style="display:flex;gap:8px;align-items:center;margin-bottom:6px"><input type="checkbox" class="cbx" value="${b.id}"> ${esc(b.uid||'')} · ${esc([b.brand,b.name].filter(Boolean).join(' '))} · ${esc(b.bt||'')}${b.cdr?' · '+b.cdr+' A':''}${b.ir?' · '+b.ir+' mΩ':''}</label>`).join('')||'<span class="sub">Geen vrije cellen</span>'}</div><button class="b2 sm" style="margin-top:6px" onclick="gzPair()">💍 Set maken</button></details>`+gear.filter(x=>x.k==='set').map(gzSetHTML).join('')+B.filter(b=>!b.set).map(gzBatHTML).join('')||'';
 if(!B.length)$('gzBats').innerHTML+='<p class="note">Nog geen batterijen.</p>';
 $('gzOrd').innerHTML=gzOrdHTML();$('gzMx').innerHTML=gzMatrix();
 const dl=$('gzSupDL');if(dl)dl.innerHTML=[...new Set([...gear,...podinv].map(x=>String(x.sup||'').trim()).filter(Boolean))].map(x=>`<option value="${esc(x)}">`).join('');
 gzDvChips()}
function gzDvChips(){const ch=$('gzDv');if(!ch)return;const sel=new Set([...ch.querySelectorAll('input:checked')].map(x=>x.value));ch.innerHTML=devs.filter(d=>d.status!=='sold').map(d=>`<label class="sub" style="display:inline-flex;gap:6px;align-items:center;margin:0 10px 6px 0"><input type="checkbox" class="cbx" value="${d.id}"${sel.has(String(d.id))?' checked':''}> ${esc(d.name)}</label>`).join('')||'<span class="sub">Nog geen toestellen</span>'}
/* --- toevoegen --- */
function gzFormUI(){const k=$('gzK').value,keys=GADD[k]||[];$('gzFormBody').innerHTML='<div class="g2">'+keys.map(key=>{const f=GFLD[k].find(x=>x[0]===key)||(key==='qty'&&k==='bat'?['qty','Aantal cellen','n']:null);if(!f)return'';const ff=f,h=gzFld('',null,ff,'gzf-');return key==='qty'?h.replace('<input','<input value="1"'):h}).join('')+'</div>';$('gzDvW').style.display=['coil','tank','acc','pod'].includes(k)?'':'none';gzDvChips()}
function gzRead(k){const o={};(GADD[k]||[]).forEach(key=>{const f=GFLD[k].find(x=>x[0]===key)||(key==='qty'&&k==='bat'?['qty','Aantal cellen','n']:null);if(!f)return;const ty=f[2];if(ty==='ms'){const a=[...document.querySelectorAll(`#gzf-ms-${key} input:checked`)].map(x=>x.value);if(a.length)o[key]=a;return}const e=$('gzf-'+key);if(!e||e.value==='')return;const v=e.value;if(ty==='n')o[key]=Math.max(0,gzNum(v));else if(ty==='sn')o[key]=parseInt(v)||0;else if(ty==='d')o[key]=dqTs(v);else o[key]=String(v).trim()});return o}
function gzAdd(){const k=$('gzK').value,o=gzRead(k),nm=o.name;if(!nm)return toast('⚠️ Geef een naam');
 const dv=[...document.querySelectorAll('#gzDv input:checked')].map(x=>x.value),id=Date.now();
 if(k==='pod'&&podinv.some(x=>x.name.toLowerCase()===nm.toLowerCase()))return toast('⚠️ Dit podtype staat er al in');
 if(k==='fam'&&gzFams().some(x=>x.name.toLowerCase()===nm.toLowerCase()))return toast('⚠️ Deze coil-familie bestaat al');
 undoPush('Materiaal toegevoegd');
 if(k==='dev'){const d={id,...o,status:'act'};if(d.bt==='Intern')d.bn=0;else if(!d.bn)d.bn=1;if(!d.bt)d.bt='18650',d.bn=d.bn||1;devs.push(d)}
 else if(k==='pod')podinv.push({id,qty:1,min:2,price:0,...o,...(dv.length?{dv}:{})});
 else if(k==='bat'){const n=Math.max(1,Math.round(o.qty||1));delete o.qty;for(let i=0;i<n;i++)gear.push({id:id+i,k:'bat',uid:gzUid('B'),...o,cyc:0,wr:'ok'})}
 else if(k==='fam')gear.push({id,k,...o});
 else if(k==='rba')gear.push({id,k,...o});
 else gear.push({id,k,qty:1,min:(k==='coil'?2:0),...o,...(dv.length?{dv}:{})});
 gzSave();gzRender();gzFormUI();try{podRender()}catch{}try{renderDev()}catch{}toast('✅ '+nm+' toegevoegd')}

/* ===== v5.15.0: wegwerpvapes ===== */
let disp=load('vape_disp',[]),dispu=load('vape_dispu',[]);if(!Array.isArray(disp))disp=[];if(!Array.isArray(dispu))dispu=[];
disp=disp.filter(x=>x&&typeof x==='object');dispu=dispu.filter(x=>x&&typeof x==='object');
GK.disp=['💨','Wegwerpvape'];
GFLD.disp=[['brand','Merk','s'],['name','Naam / smaak','s'],['puffs','Puffs (opgegeven)','n'],['nic','Nicotine (mg/ml)','n'],['ml','Inhoud (ml)','n'],['mah','Batterij (mAh)','n'],['rech','Oplaadbaar','sel',[['','Nee'],['1','Ja']]],['price','Prijs per stuk (€)','n'],['qty','Voorraad (stuks)','n'],['min','Melden bij ≤','n'],['sup','Voorkeursleverancier','s'],['buy','📅 Gekocht op','d'],['note','Notitie','s']];
function dpGet(id){return disp.find(x=>String(x.id)===String(id))}
function dpLabel(x){return[x.brand,x.name].filter(Boolean).join(' ')||'Wegwerpvape'}
function dpSv(){store('vape_disp',disp);store('vape_dispu',dispu)}
function dpStats(x){const E=dispu.filter(u=>String(u.type)===String(x.id)&&u.t1&&u.t1>u.t0);if(!E.length)return null;const days=E.reduce((s,u)=>s+(u.t1-u.t0)/864e5,0)/E.length,R=E.filter(u=>u.r>0),rt=R.length?R.reduce((s,u)=>s+u.r,0)/R.length:0;return{n:E.length,days,rt,perDay:+x.price>0?x.price/Math.max(.25,days):0}}
function dpQty(id,n){const x=dpGet(id);if(!x)return;x.qty=Math.max(0,(+x.qty||0)+n);dpSv();dpRender()}
function dpAdd(){const o={};GFLD.disp.forEach(([key,,ty])=>{const e=$('dpf-'+key);if(!e||e.value==='')return;const v=e.value;if(ty==='n')o[key]=Math.max(0,gzNum(v));else if(ty==='d')o[key]=dqTs(v);else o[key]=String(v).trim()});
 if(!o.brand&&!o.name)return toast('⚠️ Geef een merk of naam');undoPush('Wegwerpvape toegevoegd');disp.push({id:Date.now(),qty:1,...o});dpSv();$('dpForm').innerHTML='';dpRender();toast('✅ '+dpLabel(o)+' toegevoegd')}
function dpOpenU(id){const x=dpGet(id);if(!x)return;undoPush('Wegwerpvape aangebroken');const t=dqPick('dpd-'+id);if((+x.qty||0)>0)x.qty-=1;dispu.unshift({id:Date.now(),type:x.id,n:dpLabel(x),t0:t,p:+x.price||0,...(x.ml?{ml:x.ml}:{})});dpSv();dpRender();toast('📂 '+dpLabel(x)+' aangebroken'+((+x.qty||0)<=0?' · ⚠️ voorraad op':''))}
function dpEnd(id){const u=dispu.find(y=>String(y.id)===String(id));if(!u)return;const t1=dqPick('dpe-'+id),r=parseInt(($('dpr-'+id)||{}).value)||0;if(t1<u.t0)return toast('⚠️ Einddatum ligt voor de startdatum');undoPush('Wegwerpvape leeg');u.t1=t1;if(r>0)u.r=r;dpSv();dpRender();toast('✅ Leeg na '+Math.max(0,Math.round((t1-u.t0)/864e5))+' dagen')}
function dpUSet(id,key,v){const u=dispu.find(y=>String(y.id)===String(id));if(!u)return;const t=dqTs(v);if(!v)return dpRender();if(key==='t0'&&u.t1&&t>u.t1)return toast('⚠️ Startdatum ligt na de einddatum');if(key==='t1'&&t<u.t0)return toast('⚠️ Einddatum ligt voor de startdatum');u[key]=t;dpSv();dpRender()}
function dpURate(id,v){const u=dispu.find(y=>String(y.id)===String(id));if(!u)return;if(parseInt(v)>0)u.r=parseInt(v);else delete u.r;dpSv();dpRender()}
function dpReopen(id){const u=dispu.find(y=>String(y.id)===String(id));if(!u)return;delete u.t1;delete u.r;dpSv();dpRender()}
function dpUDel(id){undoPush('Wegwerpvape-gebruik verwijderd');dispu=dispu.filter(y=>String(y.id)!==String(id));dpSv();dpRender()}
function dpDel(id){const x=dpGet(id);if(!x)return;undoPush('Wegwerpvape verwijderd');disp=disp.filter(y=>String(y.id)!==String(id));dpSv();dpRender()}
function dpTypeHTML(x){const st=dpStats(x),key='x'+x.id,low=+x.min>0&&(+x.qty||0)<=+x.min,spec=[x.puffs?x.puffs+' puffs':'',x.nic?x.nic+' mg/ml':'',x.ml?x.ml+' ml':'',x.mah?x.mah+' mAh':'',x.rech?'oplaadbaar':'',+x.price>0?eur(x.price):'',x.sup?'📍 '+x.sup:'',x.buy?'gekocht '+dqLoc(x.buy):''].filter(Boolean).map(esc).join(' · ');
 const used=dispu.filter(u=>String(u.type)===String(x.id)).length;
 return`<div class="it" style="display:block;margin-bottom:8px"><div style="display:flex;gap:8px;align-items:center"><div style="flex:1;min-width:0"><b style="font-size:.86rem">💨 ${esc(dpLabel(x))}</b>${low?' <span class="bg bw">⚠️ laag</span>':''}<div class="sub">${spec||'&nbsp;'}</div><div class="sub">${st?`Gemiddeld ${st.days.toFixed(1).replace('.',',')} dagen per vape (${st.n}×)${st.perDay>0?' · ca. '+eur(st.perDay)+' per dag':''}${st.rt?' · ★ '+st.rt.toFixed(1).replace('.',','):''}`:used?used+'× aangebroken, nog niet afgerond':'Nog niet gebruikt'}${+x.price>0&&+x.ml>0?' · '+eur(x.price/x.ml)+' per ml':''}</div></div><div style="display:flex;align-items:center;gap:6px"><button class="b2 sm" onclick="dpQty('${x.id}',-1)">−</button><b style="min-width:24px;text-align:center">${+x.qty||0}</b><button class="b2 sm" onclick="dpQty('${x.id}',1)">+</button></div></div>
 <div style="display:flex;gap:6px;margin-top:8px"><input type="date" id="dpd-${x.id}" max="${dqMax()}" style="flex:1;min-width:0" title="Aangebroken op (leeg = vandaag)"><button class="b1 sm" onclick="dpOpenU('${x.id}')">📂 Aanbreken</button></div>
 <details style="margin-top:6px"${gzOpen.has(key)?' open':''} ontoggle="gzT('${key}',this.open)"><summary class="sub" style="cursor:pointer">✏️ Aanpassen</summary><div style="margin-top:8px">${gzEdit('x:'+x.id,'disp',x)}<button class="b2 sm" style="margin-top:8px;color:var(--no)" onclick="dpDel('${x.id}')">🗑️ Verwijderen</button></div></details></div>`}
function dpOpenHTML(u){const days=Math.max(0,gzAge(u.t0)),x=dpGet(u.type);
 return`<div class="it" style="display:block;margin-bottom:8px"><div style="display:flex;gap:8px;align-items:center"><div style="flex:1;min-width:0"><b style="font-size:.86rem">📂 ${esc(u.n||(x?dpLabel(x):'Wegwerpvape'))}</b><div class="sub">Aangebroken ${dqLoc(u.t0)} · ${days} dag${days===1?'':'en'} in gebruik</div></div><button class="x" onclick="dpUDel('${u.id}')" aria-label="Verwijderen">✕</button></div>
 <div class="g2" style="margin-top:8px"><div class="fg"><label>Aangebroken op</label><input type="date" value="${dqD(u.t0)}" max="${dqMax()}" onchange="dpUSet('${u.id}','t0',this.value)"></div><div class="fg"><label>Leeg op</label><input type="date" id="dpe-${u.id}" max="${dqMax()}"></div></div>
 <div style="display:flex;gap:6px;margin-top:6px"><select id="dpr-${u.id}" style="flex:1;min-width:0"><option value="">Beoordeling (optioneel)</option>${[1,2,3,4,5].map(n=>`<option value="${n}">${'★'.repeat(n)}</option>`).join('')}</select><button class="b1 sm" onclick="dpEnd('${u.id}')">✅ Leeg</button></div></div>`}
function dpHistHTML(u){const d=Math.max(0,Math.round((u.t1-u.t0)/864e5));
 return`<div class="it" style="display:block;margin-bottom:6px"><div style="display:flex;gap:8px;align-items:center"><div style="flex:1;min-width:0"><b style="font-size:.82rem">${esc(u.n||'Wegwerpvape')}</b><div class="sub">${dqLoc(u.t0)} → ${dqLoc(u.t1)} · ${d} dag${d===1?'':'en'}${u.p>0?' · '+eur(u.p)+(d>0?' ('+eur(u.p/Math.max(1,d))+' per dag)':''):''}</div></div><select style="width:auto" onchange="dpURate('${u.id}',this.value)" aria-label="Beoordeling"><option value="">–</option>${[1,2,3,4,5].map(n=>`<option value="${n}"${u.r===n?' selected':''}>${'★'.repeat(n)}</option>`).join('')}</select><button class="b2 sm" onclick="dpReopen('${u.id}')" title="Terug naar in gebruik">↩️</button><button class="x" onclick="dpUDel('${u.id}')" aria-label="Verwijderen">✕</button></div></div>`}
function dpRender(){if(!$('dpTypes'))return;
 const O=dispu.filter(u=>!u.t1),H=dispu.filter(u=>u.t1).sort((a,b)=>b.t1-a.t1),stock=disp.reduce((s,x)=>s+(+x.qty||0),0),spent=dispu.reduce((s,u)=>s+(+u.p||0),0);
 $('dpStats').innerHTML=[[disp.length,'types'],[stock,'op voorraad'],[O.length,'in gebruik'],[dispu.length,'ooit aangebroken'],[eur(spent),'uitgegeven']].map(([v,l])=>`<div class="st"><b>${v}</b><span>${l}</span></div>`).join('');
 $('dpTypes').innerHTML=disp.map(dpTypeHTML).join('')||'<p class="note">Nog geen wegwerpvapes. Voeg hieronder je eerste toe.</p>';
 $('dpOpen').innerHTML=O.length?'<div class="sub" style="margin:10px 0 6px"><b>📂 In gebruik</b></div>'+O.map(dpOpenHTML).join(''):'';
 $('dpHist').innerHTML=H.length?`<details style="margin-top:10px"${gzOpen.has('dph')?' open':''} ontoggle="gzT('dph',this.open)"><summary class="sub" style="cursor:pointer"><b>🕘 Leeg gemaakt (${H.length})</b></summary><div style="margin-top:8px">${H.slice(0,30).map(dpHistHTML).join('')}</div></details>`:'';
 const f=$('dpForm');if(f&&!f.innerHTML)f.innerHTML='<div class="g2">'+GFLD.disp.map(x=>gzFld('',null,x,'dpf-')).join('')+'</div>';
 const od=$('gzOrd');if(od)od.innerHTML=gzOrdHTML();const al=$('gzAl');if(al){const a=gzAlerts();al.innerHTML=a.length?a.map(t=>`<div class="sub" style="color:var(--am);margin-top:6px">${t}</div>`).join(''):''}}

/* ===== v5.16.0: meten met je telefoon (liniaal + foto) ===== */
function rlPx(){const v=+load('vape_pxmm',0);return v>1&&v<20?v:(matchMedia('(pointer:coarse)').matches?6.3:3.78)}
let rl={a:[0,0],b:[0,0],drag:null,dpr:1};
function rlSet(v){v=Math.min(12,Math.max(1.5,parseFloat(v)||rlPx()));store('vape_pxmm',v);rlCalDraw();if($('rlOv').style.display==='block')rlDraw()}
function rlNudge(d){rlSet(+(rlPx()+d).toFixed(3))}
function rlCalDraw(){if(!$('rlBar'))return;const px=rlPx(),ref=num('rlRef',25.75);$('rlBar').style.width=(ref*px).toFixed(1)+'px';$('rlSl').value=px;$('rlVal').textContent='1 mm = '+px.toFixed(2).replace('.',',')+' px · '+String(ref).replace('.',',')+' mm = '+Math.round(ref*px)+' px'}
function rlFit(){const cv=$('rlCv'),d=Math.min(3,window.devicePixelRatio||1);rl.dpr=d;cv.width=Math.round(innerWidth*d);cv.height=Math.round(innerHeight*d);cv.style.width=innerWidth+'px';cv.style.height=innerHeight+'px'}
function rlClamp(){const px=rlPx();rl.a=rl.a.map(v=>Math.min(innerHeight-70,Math.max(8,v)));rl.b=rl.b.map(v=>Math.min(innerWidth-8,Math.max(8,v)))}
function rlOpen(){const px=rlPx();$('rlOv').style.display='block';document.body.style.overflow='hidden';rlFit();
 if(!rl.a[1]){rl.a=[innerHeight*.22,innerHeight*.22+60*px];rl.b=[innerWidth*.3,innerWidth*.3+30*px]}rlClamp();rlDraw()}
function rlClose(){$('rlOv').style.display='none';document.body.style.overflow=''}
function rlVals(){const px=rlPx();return{h:Math.abs(rl.a[1]-rl.a[0])/px,w:Math.abs(rl.b[1]-rl.b[0])/px}}
function rlDraw(){const cv=$('rlCv'),c=cv.getContext('2d'),d=rl.dpr||1,W=innerWidth,H=innerHeight,px=rlPx(),cs=getComputedStyle($('rlOv')),ink=cs.color,ac=cs.getPropertyValue('--ac').trim()||'#22d3ee',am=cs.getPropertyValue('--am').trim()||'#fbbf24';
 c.setTransform(d,0,0,d,0,0);c.clearRect(0,0,W,H);c.strokeStyle=ink;c.fillStyle=ink;c.lineWidth=1;c.font='10px system-ui,sans-serif';c.textAlign='left';c.textBaseline='middle';
 c.beginPath();for(let mm=0;mm*px<H;mm++){const y=mm*px,l=mm%10===0?20:mm%5===0?13:7;c.moveTo(0,y+.5);c.lineTo(l,y+.5);if(mm%10===0&&mm>0)c.fillText(String(mm),l+4,y)}
 for(let mm=0;mm*px<W;mm++){const x=mm*px,l=mm%10===0?20:mm%5===0?13:7;c.moveTo(x+.5,0);c.lineTo(x+.5,l);if(mm%10===0&&mm>0){c.textAlign='center';c.fillText(String(mm),x,l+9);c.textAlign='left'}}c.stroke();
 const a0=Math.min(...rl.a),a1=Math.max(...rl.a),b0=Math.min(...rl.b),b1=Math.max(...rl.b);
 c.globalAlpha=.1;c.fillStyle=ac;c.fillRect(0,a0,W,a1-a0);c.fillStyle=am;c.fillRect(b0,0,b1-b0,H);c.globalAlpha=1;
 c.lineWidth=2;c.setLineDash([8,5]);c.strokeStyle=ac;rl.a.forEach(y=>{c.beginPath();c.moveTo(0,y);c.lineTo(W,y);c.stroke()});c.strokeStyle=am;rl.b.forEach(x=>{c.beginPath();c.moveTo(x,0);c.lineTo(x,H);c.stroke()});c.setLineDash([]);
 const hdl=(x,y,col)=>{c.fillStyle=col;c.beginPath();c.arc(x,y,13,0,7);c.fill();c.fillStyle='#000';c.fillRect(x-6,y-1,12,2);c.fillRect(x-1,y-6,2,12)};
 rl.a.forEach(y=>hdl(W-30,y,ac));rl.b.forEach(x=>hdl(x,H*.5,am));
 const v=rlVals();c.font='bold 13px system-ui,sans-serif';c.textAlign='right';c.fillStyle=ac;c.fillText('Hoogte '+v.h.toFixed(1).replace('.',',')+' mm',W-52,(a0+a1)/2);c.textAlign='center';c.fillStyle=am;c.fillText('Breedte '+v.w.toFixed(1).replace('.',',')+' mm',(b0+b1)/2,H*.5-26);
 $('rlH').textContent=v.h.toFixed(1).replace('.',',');$('rlW').textContent=v.w.toFixed(1).replace('.',',')}
function rlPos(e){const r=$('rlCv').getBoundingClientRect();return[e.clientX-r.left,e.clientY-r.top]}
function rlDown(e){const[x,y]=rlPos(e);let best=null,bd=30;rl.a.forEach((v,i)=>{const dd=Math.abs(y-v);if(dd<bd){bd=dd;best=['a',i,y-v]}});rl.b.forEach((v,i)=>{const dd=Math.abs(x-v);if(dd<bd){bd=dd;best=['b',i,x-v]}});rl.drag=best;if(best){try{$('rlCv').setPointerCapture(e.pointerId)}catch{}e.preventDefault()}}
function rlMove(e){if(!rl.drag)return;const[x,y]=rlPos(e),[k,i,o]=rl.drag;rl[k][i]=(k==='a'?y:x)-o;rlClamp();rlDraw();e.preventDefault()}
function rlUp(){rl.drag=null}
function rlUse(w){const v=rlVals();if(w==='d'){if(!(v.w>0))return toast('⚠️ Zet de gele lijnen om het flesje');$('fD').value=v.w.toFixed(1);fFromD()}else{if(!(v.h>0))return toast('⚠️ Zet de blauwe lijnen op bodem en niveau');$('fH').value=v.h.toFixed(1);fCalc()}toast('✅ '+(w==='d'?'Diameter '+v.w.toFixed(1).replace('.',',')+' mm':'Hoogte '+v.h.toFixed(1).replace('.',',')+' mm')+' overgenomen')}

let ph={cv:null,w:0,h:0,p:[],drag:-1,off:[0,0],stream:null,cw:0,dpr:1};
const PH_ST=['① Referentie: tik op de ene rand','② Referentie: tik op de andere rand','③ Flesje: linkerrand (buitenkant)','④ Flesje: rechterrand (buitenkant)','⑤ Onderkant van het flesje (buitenkant bodem)','⑥ Vloeistofniveau'],PH_COL=['#fbbf24','#fbbf24','#34d399','#34d399','#60a5fa','#f472b6'];
function phToggle(){const b=$('phBox');b.style.display=b.style.display==='none'?'block':'none';if(b.style.display==='none')phStop()}
function phPreset(v){if(v){$('phRefMm').value=v;phCalc()}}
function phSet(src){const sw=src.videoWidth||src.naturalWidth||src.width,sh=src.videoHeight||src.naturalHeight||src.height;if(!sw||!sh)return toast('⚠️ Foto kon niet gelezen worden');
 const k=Math.min(1,1600/Math.max(sw,sh)),c=document.createElement('canvas');c.width=Math.max(1,Math.round(sw*k));c.height=Math.max(1,Math.round(sh*k));c.getContext('2d').drawImage(src,0,0,c.width,c.height);
 ph.cv=c;ph.w=c.width;ph.h=c.height;ph.p=[];ph.drag=-1;$('phWork').style.display='block';phFit();phDraw();phCalc()}
function phFile(inp){const f=inp.files&&inp.files[0];if(!f)return;const u=URL.createObjectURL(f),im=new Image();im.onload=()=>{phSet(im);URL.revokeObjectURL(u)};im.onerror=()=>{URL.revokeObjectURL(u);toast('⚠️ Foto kon niet geladen worden')};im.src=u;inp.value=''}
async function phLive(){try{if(!navigator.mediaDevices||!navigator.mediaDevices.getUserMedia)throw 0;phStop();ph.stream=await navigator.mediaDevices.getUserMedia({video:{facingMode:{ideal:'environment'},width:{ideal:1920}},audio:false});const v=$('phVid');v.srcObject=ph.stream;$('phLiveBox').style.display='block';await v.play()}catch{phStop();toast('⚠️ Camera niet beschikbaar of geweigerd. Gebruik 📷 Foto nemen')}}
function phSnap(){const v=$('phVid');if(!v.videoWidth)return toast('⚠️ Camera is nog niet klaar');phSet(v);phStop()}
function phStop(){if(ph.stream){ph.stream.getTracks().forEach(t=>t.stop());ph.stream=null}const v=$('phVid');if(v)v.srcObject=null;const b=$('phLiveBox');if(b)b.style.display='none'}
function phFit(){if(!ph.cv)return;const cv=$('phCv'),w=Math.max(200,Math.floor($('phWork').clientWidth)||300),d=Math.min(2,window.devicePixelRatio||1);ph.cw=w;ph.dpr=d;cv.width=Math.round(w*d);cv.height=Math.round(w*ph.h/ph.w*d);cv.style.width=w+'px';cv.style.height=(w*ph.h/ph.w).toFixed(0)+'px'}
function phDraw(){if(!ph.cv)return;const cv=$('phCv'),c=cv.getContext('2d'),k=ph.cw/ph.w,d=ph.dpr,p=ph.p;c.setTransform(d,0,0,d,0,0);c.drawImage(ph.cv,0,0,ph.cw,ph.h*k);
 const L=(a,b,col)=>{if(!a||!b)return;c.strokeStyle=col;c.lineWidth=2;c.beginPath();c.moveTo(a[0]*k,a[1]*k);c.lineTo(b[0]*k,b[1]*k);c.stroke()};L(p[0],p[1],PH_COL[0]);L(p[2],p[3],PH_COL[2]);
 if(p[4]&&p[5]&&p[3]&&p[2]){const vx=p[3][0]-p[2][0],vy=p[3][1]-p[2][1],n=Math.hypot(vx,vy)||1,ux=-vy/n,uy=vx/n,t=(p[5][0]-p[4][0])*ux+(p[5][1]-p[4][1])*uy,q=[p[4][0]+ux*t,p[4][1]+uy*t];L(p[4],q,PH_COL[4]);L(q,p[5],'rgba(244,114,182,.5)')}
 p.forEach((q,i)=>{const x=q[0]*k,y=q[1]*k;c.strokeStyle='#fff';c.fillStyle=PH_COL[i];c.lineWidth=2;c.beginPath();c.arc(x,y,7,0,7);c.fill();c.stroke();c.strokeStyle='#000';c.lineWidth=1;c.beginPath();c.moveTo(x-4,y);c.lineTo(x+4,y);c.moveTo(x,y-4);c.lineTo(x,y+4);c.stroke()});
 if(ph.drag>=0&&p[ph.drag]){const q=p[ph.drag],S=96,z=4,lx=q[0]*k<ph.cw/2?ph.cw-S-6:6,ly=6,sw=S/z/k;c.save();c.beginPath();c.arc(lx+S/2,ly+S/2,S/2,0,7);c.clip();c.fillStyle='#000';c.fillRect(lx,ly,S,S);c.drawImage(ph.cv,q[0]-sw/2,q[1]-sw/2,sw,sw,lx,ly,S,S);c.restore();c.strokeStyle='#fff';c.lineWidth=2;c.beginPath();c.arc(lx+S/2,ly+S/2,S/2,0,7);c.stroke();c.strokeStyle=PH_COL[ph.drag];c.beginPath();c.moveTo(lx+S/2-10,ly+S/2);c.lineTo(lx+S/2+10,ly+S/2);c.moveTo(lx+S/2,ly+S/2-10);c.lineTo(lx+S/2,ly+S/2+10);c.stroke()}}
function phVals(){const p=ph.p,rm=num('phRefMm');if(p.length<2||!(rm>0))return null;const d=(a,b)=>Math.hypot(b[0]-a[0],b[1]-a[1]),rp=d(p[0],p[1]);if(rp<3)return null;const s=rm/rp,o={s,rp};if(p.length>=4)o.d=d(p[2],p[3])*s;
 if(p.length>=6){const vx=p[3][0]-p[2][0],vy=p[3][1]-p[2][1],n=Math.hypot(vx,vy)||1,ux=-vy/n,uy=vx/n;o.h=Math.abs((p[5][0]-p[4][0])*ux+(p[5][1]-p[4][1])*uy)*s}return o}
function phCalc(){if(!$('phRes'))return;const n=ph.p.length,v=phVals(),f=x=>x.toFixed(1).replace('.',',');
 $('phGuide').innerHTML=!ph.cv?'Maak of kies eerst een foto.':n<6?'<b>'+PH_ST[n]+'</b>':'Alle punten staan. Sleep ze om bij te stellen, of tik op ✅ Overnemen.';
 if(!ph.cv){$('phRes').innerHTML='';return}
 let h='';if(v){h+=`<div class="rr"><span>Schaal</span><span class="rv">1 px = ${(v.s).toFixed(3).replace('.',',')} mm</span></div>`;if(v.d)h+=`<div class="rr"><span>Diameter buitenkant</span><span class="rv">${f(v.d)} mm</span></div>`;if(v.h)h+=`<div class="rr"><span>Hoogte vloeistof</span><span class="rv">${f(v.h)} mm</span></div>`;
  if(v.d&&v.h){const ri=Math.max(0,v.d/2-num('fW',2)),he=Math.max(0,v.h-num('fB',4));h+=`<div class="rr"><span>Geschat volume (met glas- en bodemdikte)</span><span class="rv">≈ ${f(Math.PI*ri*ri*he/1000)} ml</span></div>`}
  if(v.rp<ph.w*.08)h+='<div class="warn">⚠️ De referentie is klein in beeld. Ga dichterbij of gebruik een groter object (bankkaart, A4) voor een nauwkeuriger schaal.</div>'}
 else if(n>=2)h='<p class="note">Vul de echte lengte van je referentie in.</p>';
 $('phRes').innerHTML=h}
function phPos(e){const r=$('phCv').getBoundingClientRect(),k=ph.w/r.width;return[(e.clientX-r.left)*k,(e.clientY-r.top)*k]}
function phDown(e){if(!ph.cv)return;const[x,y]=phPos(e),k=ph.cw/ph.w;let best=-1,bd=(ph.p.length<6?14:28)/k;ph.p.forEach((q,i)=>{const dd=Math.hypot(q[0]-x,q[1]-y);if(dd<bd){bd=dd;best=i}});
 if(best>=0)ph.off=[ph.p[best][0]-x,ph.p[best][1]-y];else if(ph.p.length<6){ph.p.push([x,y]);best=ph.p.length-1;ph.off=[0,0]}else return;
 ph.drag=best;try{$('phCv').setPointerCapture(e.pointerId)}catch{}e.preventDefault();phDraw();phCalc()}
function phMove(e){if(ph.drag<0)return;const[x,y]=phPos(e);ph.p[ph.drag]=[Math.min(ph.w,Math.max(0,x+ph.off[0])),Math.min(ph.h,Math.max(0,y+ph.off[1]))];phDraw();phCalc();e.preventDefault()}
function phUp(){if(ph.drag<0)return;ph.drag=-1;phDraw();phCalc()}
function phUndo(){ph.p.pop();phDraw();phCalc()}
function phReset(){ph.p=[];phDraw();phCalc()}
function phUse(){const v=phVals();if(!v||!v.d||!v.h)return toast('⚠️ Zet eerst alle 6 punten');$('fD').value=v.d.toFixed(1);fFromD();$('fH').value=v.h.toFixed(1);fCalc();toast('✅ Diameter '+v.d.toFixed(1).replace('.',',')+' mm en hoogte '+v.h.toFixed(1).replace('.',',')+' mm overgenomen');try{$('fRes').scrollIntoView({behavior:'smooth',block:'center'})}catch{}}
addEventListener('resize',()=>{try{if($('rlOv').style.display==='block'){rlFit();rlClamp();rlDraw()}if(ph.cv&&$('phBox').style.display!=='none'){phFit();phDraw()}}catch{}});
try{rlCalDraw()}catch{}


/* ===== v5.17.0: QR-generator (byte-modus, versie 1-10, niveau L/M) ===== */
var QR_BL={L:[0,[7,1,19,0,0],[10,1,34,0,0],[15,1,55,0,0],[20,1,80,0,0],[26,1,108,0,0],[18,2,68,0,0],[20,2,78,0,0],[24,2,97,0,0],[30,2,116,0,0],[18,2,68,2,69]],M:[0,[10,1,16,0,0],[16,1,28,0,0],[26,1,44,0,0],[18,2,32,0,0],[24,2,43,0,0],[16,4,27,0,0],[18,4,31,0,0],[22,2,38,2,39],[22,3,36,2,37],[26,4,43,1,44]]};
var QR_AL=[[],[],[6,18],[6,22],[6,26],[6,30],[6,34],[6,22,38],[6,24,42],[6,26,46],[6,28,50]];
function qrMul(x,y){let z=0;for(let i=7;i>=0;i--){z=(z<<1)^((z>>>7)*0x11d);z^=((y>>>i)&1)*x}return z&255}
function qrDiv(n){const r=new Array(n).fill(0);r[n-1]=1;let root=1;for(let i=0;i<n;i++){for(let j=0;j<r.length;j++){r[j]=qrMul(r[j],root);if(j+1<r.length)r[j]^=r[j+1]}root=qrMul(root,2)}return r}
function qrRem(data,div){const r=new Array(div.length).fill(0);data.forEach(b=>{const f=b^r.shift();r.push(0);div.forEach((c,i)=>{r[i]^=qrMul(c,f)})});return r}
function qrCap(ecl,v){const b=QR_BL[ecl][v];return b[1]*b[2]+b[3]*b[4]}
function qrMatrix(text,ecl){
 ecl=ecl||'L';const data=Array.from(new TextEncoder().encode(String(text)));let v=1;
 for(;v<=10;v++){const bits=4+(v<10?8:16)+data.length*8;if(bits<=qrCap(ecl,v)*8)break}
 if(v>10)return null;
 const B=QR_BL[ecl][v],cap=qrCap(ecl,v),bb=[],put=(val,n)=>{for(let i=n-1;i>=0;i--)bb.push((val>>>i)&1)};
 put(4,4);put(data.length,v<10?8:16);data.forEach(b=>put(b,8));
 for(let i=0;i<4&&bb.length<cap*8;i++)bb.push(0);while(bb.length%8)bb.push(0);
 for(let p=0xEC;bb.length<cap*8;p^=0xEC^0x11)put(p,8);
 const cw=[];for(let i=0;i<bb.length;i+=8){let x=0;for(let j=0;j<8;j++)x=(x<<1)|bb[i+j];cw.push(x)}
 const blocks=[],div=qrDiv(B[0]);let pos=0;
 for(let i=0;i<B[1]+B[3];i++){const n=i<B[1]?B[2]:B[4],d=cw.slice(pos,pos+n);pos+=n;blocks.push({d,e:qrRem(d,div)})}
 const out=[],mx=Math.max(B[2],B[4]);for(let i=0;i<mx;i++)blocks.forEach(b=>{if(i<b.d.length)out.push(b.d[i])});for(let i=0;i<B[0];i++)blocks.forEach(b=>out.push(b.e[i]));
 const N=17+4*v,M=Array.from({length:N},()=>new Array(N).fill(0)),F=Array.from({length:N},()=>new Array(N).fill(false)),sf=(x,y,d)=>{if(x<0||y<0||x>=N||y>=N)return;M[y][x]=d?1:0;F[y][x]=true};
 for(let i=0;i<N;i++){sf(6,i,i%2===0);sf(i,6,i%2===0)}
 [[3,3],[N-4,3],[3,N-4]].forEach(([cx,cy])=>{for(let dy=-4;dy<=4;dy++)for(let dx=-4;dx<=4;dx++){const d=Math.max(Math.abs(dx),Math.abs(dy));sf(cx+dx,cy+dy,d!==2&&d!==4)}});
 const al=QR_AL[v],na=al.length;for(let i=0;i<na;i++)for(let j=0;j<na;j++){if((i===0&&j===0)||(i===0&&j===na-1)||(i===na-1&&j===0))continue;for(let dy=-2;dy<=2;dy++)for(let dx=-2;dx<=2;dx++)sf(al[i]+dx,al[j]+dy,Math.max(Math.abs(dx),Math.abs(dy))!==1)}
 const fmt=mask=>{const eb=ecl==='L'?1:0,d=(eb<<3)|mask;let r=d;for(let i=0;i<10;i++)r=(r<<1)^((r>>>9)*0x537);const bits=((d<<10)|r)^0x5412,g=i=>((bits>>>i)&1)!==0;
  for(let i=0;i<=5;i++)sf(8,i,g(i));sf(8,7,g(6));sf(8,8,g(7));sf(7,8,g(8));for(let i=9;i<15;i++)sf(14-i,8,g(i));
  for(let i=0;i<8;i++)sf(N-1-i,8,g(i));for(let i=8;i<15;i++)sf(8,N-15+i,g(i));sf(8,N-8,true)};
 fmt(0);
 if(v>=7){let r=v;for(let i=0;i<12;i++)r=(r<<1)^((r>>>11)*0x1f25);const bits=(v<<12)|r;for(let i=0;i<18;i++){const bt=((bits>>>i)&1)!==0,a=N-11+i%3,b=Math.floor(i/3);sf(a,b,bt);sf(b,a,bt)}}
 let k=0;for(let right=N-1;right>=1;right-=2){if(right===6)right=5;for(let vert=0;vert<N;vert++)for(let j=0;j<2;j++){const x=right-j,up=((right+1)&2)===0,y=up?N-1-vert:vert;if(!F[y][x]&&k<out.length*8){M[y][x]=(out[k>>>3]>>>(7-(k&7)))&1;k++}}}
 const mk=[(x,y)=>(x+y)%2===0,(x,y)=>y%2===0,(x,y)=>x%3===0,(x,y)=>(x+y)%3===0,(x,y)=>(Math.floor(x/3)+Math.floor(y/2))%2===0,(x,y)=>x*y%2+x*y%3===0,(x,y)=>(x*y%2+x*y%3)%2===0,(x,y)=>((x+y)%2+x*y%3)%2===0];
 const pen=m=>{let p=0;for(let y=0;y<N;y++){let run=1;for(let x=1;x<N;x++){if(m[y][x]===m[y][x-1]){run++;if(run===5)p+=3;else if(run>5)p++}else run=1}}
  for(let x=0;x<N;x++){let run=1;for(let y=1;y<N;y++){if(m[y][x]===m[y-1][x]){run++;if(run===5)p+=3;else if(run>5)p++}else run=1}}
  for(let y=0;y<N-1;y++)for(let x=0;x<N-1;x++){const c=m[y][x];if(c===m[y][x+1]&&c===m[y+1][x]&&c===m[y+1][x+1])p+=3}
  let dk=0;m.forEach(r=>r.forEach(c=>dk+=c));p+=Math.floor(Math.abs(dk*20-N*N*10)/(N*N))*10;return p};
 let best=null,bp=1e9,bm=0;
 for(let mask=0;mask<8;mask++){const T=M.map(r=>r.slice());for(let y=0;y<N;y++)for(let x=0;x<N;x++)if(!F[y][x]&&mk[mask](x,y))T[y][x]^=1;
  const sv=M.map(r=>r.slice());for(let y=0;y<N;y++)for(let x=0;x<N;x++)M[y][x]=T[y][x];fmt(mask);const p=pen(M);if(p<bp){bp=p;best=M.map(r=>r.slice());bm=mask}
  for(let y=0;y<N;y++)for(let x=0;x<N;x++)M[y][x]=sv[y][x]}
 return best}
function qrSvg(text,ecl,px){const m=qrMatrix(text,ecl);if(!m)return'';const N=m.length,q=4;let d='';
 for(let y=0;y<N;y++){let x=0;while(x<N){if(m[y][x]){let e=x;while(e<N&&m[y][e])e++;d+=`M${x+q} ${y+q}h${e-x}v1h-${e-x}z`;x=e}else x++}}
 return`<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 ${N+2*q} ${N+2*q}" width="${px||200}" height="${px||200}" shape-rendering="crispEdges" role="img" aria-label="QR-code"><rect width="100%" height="100%" fill="#fff"/><path d="${d}" fill="#000"/></svg>`}

/* ===== v5.17.0: delen, scannen, etiketten, slimme planning, voorspelling, smaakprofiel, smaakkaart, weekoverzicht ===== */
function elClean(s){return String(s==null?'':s).replace(/[|~;\n\r]/g,' ').trim().slice(0,60)}
function elFl(a,n){return(a||[]).filter(f=>f&&f.name).slice(0,n||99).map(f=>elClean(f.name)+'~'+(+f.pct||0)).join(';')}
function elEnc(k,o,n){return['EL1',k,elClean(o.name),+o.nic||0,+o.vg||0,+o.ml||0,o.nt==='salts'?'s':'f','',elFl(o.flavors,n)].join('|')}
function elEncB(b){return['EL1','B',elClean(b.uid||''),elClean(b.name||'')].join('|')}
function elLink(p){const web=/^https?:$/.test(location.protocol);return web?location.origin+location.pathname+'#el1='+encodeURIComponent(p):p}
function elParse(t){t=String(t||'').trim();const m=t.match(/#el1=([^\s]+)/);if(m){try{t=decodeURIComponent(m[1])}catch{return null}}
 const i=t.indexOf('EL1|');if(i<0)return null;const p=t.slice(i).split('|'),k=p[1];
 if(k==='B')return{k,uid:p[2]||'',name:p[3]||''};
 if(k==='L'||k==='R'){const fl=(p[8]||'').split(';').filter(Boolean).map(x=>{const q=x.split('~');return{name:q[0],pct:+q[1]||0}}).filter(f=>f.name);return{k,name:p[2]||'Recept',nic:+p[3]||0,vg:Math.min(100,Math.max(0,+p[4]||0)),ml:+p[5]||0,nt:p[6]==='s'?'salts':'freebase',flavors:fl}}
 return null}
var elx={cur:null};
function elHandle(text){const o=elParse(text);if(!o)return toast('⚠️ Geen geldige E-Liquid Lab-code gevonden');elx.cur=o;const b=$('elBody');let h='';
 if(o.k==='B'){const g=(typeof gear!=='undefined'?gear:[]).find(x=>x.k==='bat'&&String(x.uid)===String(o.uid));
  h=`<h3 style="margin:0 0 6px">🔋 Batterij ${esc(o.uid)}</h3>`+(g?`<div class="sub">${esc([g.brand,g.name].filter(Boolean).join(' '))}${g.cdr?' · CDR '+g.cdr+' A':''}${g.cap?' · '+g.cap+' mAh':''}<br>Laadcycli: <b>${+g.cyc||0}</b>${g.wr==='dmg'?' · ⚠️ beschadigde wrap':g.wr==='rew'?' · opnieuw gewrapt':''}${g.in?'<br>Zit nu in een toestel.':'<br>Zit in geen enkel toestel.'}</div><button class="b1" style="margin-top:10px" onclick="elClose();switchTab('gear')">Open Gear</button>`:`<div class="sub">Deze batterij staat niet in jouw Gear (${esc(o.name||'onbekend')}). De code komt waarschijnlijk van een ander toestel of back-up.</div>`)}
 else{const fl=o.flavors.map(f=>esc(f.name)+' '+f.pct+'%').join(', ');
  h=`<h3 style="margin:0 0 6px">${o.k==='L'?'🍶 Liquid':'📖 Recept'}: ${esc(o.name)}</h3><div class="sub">${o.nic} mg/ml · ${o.vg}VG/${100-o.vg}PG${o.ml?' · '+o.ml+' ml':''}${o.nt==='salts'?' · nic salts':''}<br>${fl||'Geen aroma\'s in de code'}</div><div class="g2" style="margin-top:10px"><button class="b1" onclick="elLoad()">🧪 Laden in calculator</button><button class="b2" onclick="elSaveRec()">📖 Bewaren als recept</button></div>${o.k==='L'&&o.ml>0?'<button class="b2" style="margin-top:8px" onclick="elAddLiq()">🍶 Toevoegen aan mijn liquids</button>':''}`}
 b.innerHTML=h+'<button class="b2" style="margin-top:10px" onclick="elClose()">Sluiten</button>';$('elDlg').style.display='flex'}
function elClose(){$('elDlg').style.display='none'}
function elRec(){const o=elx.cur;return{id:Date.now(),name:o.name,targetMl:o.ml||60,targetNic:o.nic,targetVg:o.vg,nicType:o.nt,flavors:structuredClone(o.flavors)}}
function elLoad(){if(!elx.cur)return;applyR(elRec());elClose();switchTab('calc');toast('🧪 Recept geladen')}
function elSaveRec(){if(!elx.cur)return;saved.push(elRec());store('vape_saved_recipes',saved);try{renderSaved()}catch{}try{shRender()}catch{}elClose();toast('✅ "'+elx.cur.name+'" bewaard bij je recepten')}
function elAddLiq(){const o=elx.cur;if(!o)return;const t=Date.now();undoPush('Liquid toegevoegd');liquids.unshift({id:t,t,name:o.name,ml:o.ml,nic:o.nic,vg:o.vg,nt:o.nt,flavors:structuredClone(o.flavors),note:'Via QR/link',date:dqLoc(t),cpm:0});svLiq();try{renderLiquids();renderBlend()}catch{}elClose();toast('✅ Liquid toegevoegd')}

/* delen */
function shRender(){const s=$('shSel');if(!s)return;const cur=s.value;s.innerHTML=saved.map((r,i)=>`<option value="R${i}">📖 ${esc(r.name)}</option>`).join('')+liquids.map((l,i)=>`<option value="L${i}">🍶 ${esc(l.name)}</option>`).join('')||'<option value="">Nog niets om te delen</option>';if(cur&&[...s.options].some(o=>o.value===cur))s.value=cur}
function shPayload(n){const v=($('shSel')||{}).value||'';if(!v)return null;const i=+v.slice(1);if(v[0]==='R'){const r=saved[i];return r?{name:r.name,p:elEnc('R',{name:r.name,nic:r.targetNic,vg:r.targetVg,ml:r.targetMl,nt:r.nicType,flavors:r.flavors},n)}:null}const l=liquids[i];return l?{name:l.name,p:elEnc('L',l,n)}:null}
function shLink(){const x=shPayload();if(!x)return toast('⚠️ Kies eerst een recept of liquid');const u=elLink(x.p);(navigator.clipboard&&navigator.clipboard.writeText?navigator.clipboard.writeText(u):Promise.reject()).then(()=>toast('🔗 Link gekopieerd'),()=>{$('elPaste').value=u;toast('Kopieer de tekst uit het vak hieronder')})}
function shNative(){const x=shPayload();if(!x)return toast('⚠️ Kies eerst een recept of liquid');const u=elLink(x.p);if(navigator.share)navigator.share({title:'E-Liquid Lab: '+x.name,text:'Recept '+x.name,url:/^https?:/.test(u)?u:undefined,...(/^https?:/.test(u)?{}:{text:u})}).catch(()=>{});else shLink()}
function shQr(){const x=shPayload();if(!x)return toast('⚠️ Kies eerst een recept of liquid');let u=elLink(x.p),svg=qrSvg(u,'L',260),note='';
 if(!svg){const p=shPayload(5);svg=qrSvg(elLink(p.p),'L',260);note='Het recept was te lang voor één QR-code: alleen de 5 belangrijkste aroma\'s zitten erin. Deel de link voor het volledige recept.';if(!svg){svg=qrSvg(p.p,'L',260)}}
 $('qrBody').innerHTML=`<b>${esc(x.name)}</b><div style="margin:10px auto;width:260px;max-width:100%">${svg||'<p class="note">Te lang voor een QR-code. Deel de link.</p>'}</div><div class="sub">${note||(/^https?:/.test(u)?'Scan met de camera van je telefoon: de app opent het recept.':'Scan met 📷 QR scannen in de app.')}</div>`;$('qrOv').style.display='flex'}
async function qsOpen(){$('qsOv').style.display='flex';$('qsMsg').textContent='';const v=$('qsVid');v.style.display='none';
 if(!('BarcodeDetector' in window)){$('qsMsg').textContent='Deze browser kan QR-codes niet zelf lezen. Scan de code met de camera-app van je telefoon (die opent de link) of plak de code.';return}
 try{qsx.det=new BarcodeDetector({formats:['qr_code']});qsx.stream=await navigator.mediaDevices.getUserMedia({video:{facingMode:{ideal:'environment'}},audio:false});v.srcObject=qsx.stream;v.style.display='block';await v.play();qsLoop()}catch{qsStop();$('qsMsg').textContent='Camera niet beschikbaar of geweigerd. Kies een foto of plak de code.'}}
var qsx={stream:null,det:null,t:0,busy:false};
function qsLoop(){if(!qsx.stream)return;const v=$('qsVid');if(!qsx.busy&&v.readyState>=2){qsx.busy=true;qsx.det.detect(v).then(r=>{qsx.busy=false;if(r&&r[0]&&r[0].rawValue){const x=r[0].rawValue;qsClose();elHandle(x)}}).catch(()=>{qsx.busy=false})}qsx.t=setTimeout(qsLoop,250)}
function qsStop(){clearTimeout(qsx.t);if(qsx.stream){qsx.stream.getTracks().forEach(t=>t.stop());qsx.stream=null}const v=$('qsVid');if(v)v.srcObject=null}
function qsClose(){qsStop();$('qsOv').style.display='none'}
async function qsFile(inp){const f=inp.files&&inp.files[0];inp.value='';if(!f)return;if(!('BarcodeDetector' in window))return toast('⚠️ Deze browser kan geen QR lezen. Plak de code of gebruik de camera-app.');try{const r=await new BarcodeDetector({formats:['qr_code']}).detect(await createImageBitmap(f));if(r[0]){qsClose();elHandle(r[0].rawValue)}else toast('⚠️ Geen QR-code gevonden in de foto')}catch{toast('⚠️ Foto kon niet gelezen worden')}}
function qsPaste(){const v=$('qsTxt').value;if(!v.trim())return toast('⚠️ Plak eerst een code of link');qsClose();elHandle(v)}

/* etiketten */
var LBX={sz:{k:[50,30,22],n:[62,36,26],g:[90,50,38]}};
function lbOpen(){const L=liquids.map((l,i)=>`<label class="fr" style="gap:8px"><input type="checkbox" class="cbx lbL" value="${i}"${l.ml>0?' checked':''}><span>🍶 ${esc(l.name)} <span class="sub">${l.ml||0} ml · ${l.nic} mg</span></span></label>`).join('')||'<p class="note">Nog geen liquids.</p>',
 B=(gear||[]).filter(x=>x.k==='bat').map(x=>`<label class="fr" style="gap:8px"><input type="checkbox" class="cbx lbB" value="${x.id}"><span>🔋 ${esc(x.uid||'')} ${esc(x.name||'')}</span></label>`).join('')||'<p class="note">Nog geen batterijen in Gear.</p>';
 $('lbSel').innerHTML=`<div class="sub"><b>Liquids</b></div>${L}<div class="sub" style="margin-top:8px"><b>Batterijen</b></div>${B}<div class="fg" style="margin-top:8px"><label>Formaat</label><select id="lbSz"><option value="k">Klein (50 × 30 mm)</option><option value="n" selected>Normaal (62 × 36 mm)</option><option value="g">Groot (90 × 50 mm)</option></select></div><button class="b1" onclick="lbMake()">🏷️ Etiketten maken</button>`;
 $('lbSheet').innerHTML='';$('lbBtns').style.display='none';$('lbOv').style.display='block';document.body.style.overflow='hidden'}
function lbClose(){$('lbOv').style.display='none';document.body.style.overflow=''}
function lbQr(o,k,n){let p=k==='B'?elEncB(o):elEnc('L',o,n);let s=qrSvg(elLink(p),'L',120);if(!s){p=k==='B'?p:elEnc('L',o,6);s=qrSvg(elLink(p),'L',120)}if(!s&&k!=='B'){s=qrSvg(elEnc('L',o,3),'L',120)}return s}
function lbMake(){const z=LBX.sz[$('lbSz').value],[w,h,q]=z,out=[],f=t=>new Date(t).toLocaleDateString('nl-BE',{day:'2-digit',month:'2-digit',year:'2-digit'});
 document.querySelectorAll('.lbL:checked').forEach(c=>{const l=liquids[+c.value];if(!l)return;const b=steep.find(x=>String(x.name).toLowerCase()===String(l.name).toLowerCase()),t=l.t||l.id||Date.now(),qr=lbQr(l,'L');
  out.push(`<div class="lbl" style="width:${w}mm;height:${h}mm"><div class="lbt"><b>${esc(l.name)}</b><span>${l.nic} mg/ml · ${l.vg}VG/${100-l.vg}PG</span><span>${l.ml||'?'} ml · gemaakt ${f(t)}</span>${b?`<span>Steep klaar ${f(steepEnd(b))}</span>`:''}${l.nic>0?'<span class="lbw">⚠ Bevat nicotine. Buiten bereik van kinderen.</span>':''}</div><div class="lbq" style="width:${q}mm;height:${q}mm">${qr||''}</div></div>`)});
 document.querySelectorAll('.lbB:checked').forEach(c=>{const g=gear.find(x=>String(x.id)===c.value);if(!g)return;out.push(`<div class="lbl" style="width:${w}mm;height:${h}mm"><div class="lbt"><b>🔋 ${esc(g.uid||'')}</b><span>${esc([g.brand,g.name].filter(Boolean).join(' '))}</span><span>${g.cdr?'CDR '+g.cdr+' A':''}${g.cap?' · '+g.cap+' mAh':''}</span></div><div class="lbq" style="width:${q}mm;height:${q}mm">${qrSvg(elLink(elEncB(g)),'L',120)}</div></div>`)});
 if(!out.length)return toast('⚠️ Vink minstens één item aan');$('lbSheet').innerHTML=out.join('');$('lbBtns').style.display='flex';$('lbSheet').scrollIntoView({behavior:'smooth'})}
function lbPrint(){document.body.classList.add('lbprint');const done=()=>{document.body.classList.remove('lbprint');removeEventListener('afterprint',done)};addEventListener('afterprint',done);try{print()}catch{done();toast('⚠️ Afdrukken kan hier niet. Open de app in je browser of installeer de PWA.')}}

/* etiket-snelvuller */
function lsParse(t){t=String(t||'');const o={};let m;
 if(m=t.match(/(\d+(?:[.,]\d+)?)\s*mg\s*(?:\/|per)?\s*ml/i))o.mg=parseFloat(m[1].replace(',','.'));else if(m=t.match(/nic\w*[^0-9\n]{0,12}(\d+(?:[.,]\d+)?)\s*mg/i))o.mg=parseFloat(m[1].replace(',','.'));else if(m=t.match(/(\d+(?:[.,]\d+)?)\s*mg\b/i))o.mg=parseFloat(m[1].replace(',','.'));
 else if(m=t.match(/(\d(?:[.,]\d)?)\s*%\s*nic/i)||t.match(/nic\w*[^0-9\n]{0,12}(\d(?:[.,]\d)?)\s*%/i))o.mg=Math.round(parseFloat(m[1].replace(',','.'))*10*10)/10;
 if(m=t.match(/(\d{1,3})\s*%?\s*VG\s*[\/\-:|]?\s*(\d{1,3})\s*%?\s*PG/i)){o.vg=+m[1];o.pg=+m[2]}else if(m=t.match(/(\d{1,3})\s*%?\s*PG\s*[\/\-:|]?\s*(\d{1,3})\s*%?\s*VG/i)){o.pg=+m[1];o.vg=+m[2]}
 else if(m=t.match(/(VG|PG)\s*[\/\-]\s*(VG|PG)\s*[:=]?\s*(\d{1,3})\s*[\/\-:]\s*(\d{1,3})/i)){if(/^vg/i.test(m[1])){o.vg=+m[3];o.pg=+m[4]}else{o.pg=+m[3];o.vg=+m[4]}}else if(m=t.match(/(\d{1,3})\s*[\/\-]\s*(\d{1,3})\s*(VG|PG)\s*[\/\-]\s*(VG|PG)/i)){if(/^vg/i.test(m[3])){o.vg=+m[1];o.pg=+m[2]}else{o.pg=+m[1];o.vg=+m[2]}}
 {const re=/(\d+(?:[.,]\d+)?)\s*ml\b/gi;let a;while(a=re.exec(t)){const pre=t.slice(Math.max(0,a.index-3),a.index);if(/\/\s*$/.test(pre)||/mg\s*$/i.test(pre))continue;o.ml=parseFloat(a[1].replace(',','.'));break}}
 if(m=t.match(/(\d{3,5})\s*(?:puffs?|trekjes|zuigjes|hits)/i))o.puffs=+m[1];
 if(m=t.match(/(\d{3,4})\s*mAh/i))o.mah=+m[1];
 const ln=t.split(/\n/).map(x=>x.trim()).filter(x=>x.length>1&&x.length<40&&!/^\d/.test(x)&&!/mg|ml|vg|pg|nicot/i.test(x));if(ln[0])o.brand=ln[0];if(ln[1])o.name=ln[1];return o}
var ls={img:null};
async function lsFile(inp){const f=inp.files&&inp.files[0];inp.value='';if(!f)return;const u=URL.createObjectURL(f);$('lsImg').innerHTML=`<img src="${u}" alt="Etiket" style="max-width:100%;max-height:200px;border-radius:12px;margin:8px 0">`;
 if('TextDetector' in window){try{const bm=await createImageBitmap(f),r=await new TextDetector().detect(bm);if(r.length){$('lsTxt').value=r.map(x=>x.rawValue).join('\n');lsRun();return}}catch{}}
 toast('📷 Foto toegevoegd. Plak de tekst van het etiket (zie tip) en tik op Herkennen')}
function lsRun(){const o=lsParse($('lsTxt').value),k=Object.keys(o);if(!k.length){$('lsOut').innerHTML='<p class="note">Niets herkend. Controleer de tekst of voer de waarden hieronder handmatig in.</p>';return}
 const row=(l,v,u)=>v!=null?`<div class="rr"><span>${l}</span><span class="rv">${esc(String(v))}${u||''}</span></div>`:'';
 $('lsOut').innerHTML=row('Nicotine',o.mg,' mg/ml')+row('VG / PG',o.vg!=null?o.vg+' / '+o.pg:null)+row('Inhoud',o.ml,' ml')+row('Puffs',o.puffs)+row('Batterij',o.mah,' mAh')+row('Merk',o.brand)+row('Naam',o.name)+
 `<div class="g2" style="margin-top:8px"><button class="b1" onclick="lsToBase()">→ Basisvoorraad</button><button class="b1" onclick="lsToDisp()">→ Wegwerpvape</button></div><p class="note">Controleer de waarden altijd even met het etiket zelf.</p>`;ls.o=o}
function lsToBase(){const o=ls.o||{};const nic=o.mg>0;$('bKind').value=nic?'nic':(o.vg===100?'vg':o.vg===0?'pg':(o.vg!=null?'mix':'nic'));try{bKindUI()}catch{}$('bName').value=[o.brand,o.name].filter(Boolean).join(' ');if(o.ml)$('bMl').value=o.ml;if(o.vg!=null)$('bVg').value=o.vg;if(nic)$('bMg').value=o.mg;$('bMl').scrollIntoView({behavior:'smooth',block:'center'});toast('✏️ Ingevuld in het basisformulier, controleer en voeg toe')}
function lsToDisp(){const o=ls.o||{};switchTab('gear');setTimeout(()=>{const set=(k,v)=>{const e=$('dpf-'+k);if(e&&v!=null)e.value=v};set('brand',o.brand);set('name',o.name);set('puffs',o.puffs);set('nic',o.mg);set('ml',o.ml);set('mah',o.mah);const c=$('dpCard');if(c)c.scrollIntoView({behavior:'smooth'});toast('✏️ Ingevuld bij wegwerpvape, controleer en voeg toe')},150)}

/* ===== v5.17.0: voorspelling, planning, smaakprofiel, smaakkaart, weekoverzicht ===== */
function fcLead(){const v=+load('vape_lead',5);return v>=0&&v<=60?v:5}
function fcSetLead(v){store('vape_lead',Math.max(0,Math.min(60,parseInt(v)||0)));fcRender();smRender()}
function anDev(d){return[d.brand,d.model].filter(Boolean).join(' ')||d.name||'toestel'}
function fcRows(){const R=[],now=Date.now(),D=864e5,lead=fcLead(),fmtD=ts=>new Date(ts).toLocaleDateString('nl-BE',{day:'numeric',month:'short'});
 const push=(kind,ref,name,left,unit,rate,txt)=>{if(!(rate>0))return;const days=left/rate;R.push({kind,ref,name,left,unit,rate,days,txt,by:now+(days-lead)*D,fmt:fmtD(now+Math.max(0,days-lead)*D)})};
 const L=log.filter(l=>l.t>=now-120*D&&l.r&&Array.isArray(l.r.flavors));
 if(L.length>=2){const t0=Math.min(...L.map(l=>l.t)),span=Math.max(14,(now-t0)/D),use={};L.forEach(l=>{const ml=+l.ml||0;l.r.flavors.forEach(f=>{const p=+f.pct||0;if(f.name&&p>0){const k=String(f.name).toLowerCase();use[k]=(use[k]||0)+ml*p/100}})});
  inventory.forEach(i=>{const u=use[String(i.name||'').toLowerCase()];if(!u||(i.wish&&!i.ml))return;push('aroma',i,i.name,+i.ml||0,'ml',u/span,(u/span*30).toFixed(1).replace('.',',')+' ml per maand')})}
 const starts=[].concat(...devs.map(d=>d.coils||[])).filter(e=>e&&e.t);
 gear.filter(x=>x.k==='coil').forEach(x=>{const S=starts.filter(e=>String(e.c)===String(x.id)&&e.t>=now-90*D);if(S.length<2)return;const span=Math.max(14,Math.min(90,(now-Math.min(...S.map(e=>e.t)))/D));push('coil',x,x.name||'Coil',+x.qty||0,'st.',S.length/span,(S.length/span*30).toFixed(1).replace('.',',')+' per maand')});
 disp.forEach(x=>{const S=dispu.filter(u=>String(u.type)===String(x.id)&&u.t0>=now-60*D);if(S.length<2)return;const span=Math.max(14,Math.min(60,(now-Math.min(...S.map(u=>u.t0)))/D));push('disp',x,dpLabel(x),+x.qty||0,'st.',S.length/span,(S.length/span*30).toFixed(1).replace('.',',')+' per maand')});
 return R.sort((a,b)=>a.days-b.days)}
function fcRender(){const c=$('fcBody');if(!c)return;const R=fcRows(),lead=fcLead();
 $('fcLead').value=lead;
 c.innerHTML=R.length?R.slice(0,12).map(r=>{const urgent=r.days<=lead,soon=r.days<=lead+10,col=urgent?'var(--no)':soon?'var(--am)':'var(--ok)';
  return`<div class="it" style="display:block;margin-bottom:6px"><div style="display:flex;gap:8px;justify-content:space-between;align-items:center"><div style="min-width:0"><b style="font-size:.84rem">${r.kind==='aroma'?'🧴':r.kind==='coil'?'🔥':'💨'} ${esc(r.name)}</b><div class="sub">Nog ${r.left.toFixed(r.unit==='ml'?1:0).replace('.',',')} ${r.unit} · verbruik ${r.txt}</div></div><div style="text-align:right;flex:none"><b style="color:${col}">±${Math.max(0,Math.round(r.days))} d</b><div class="sub">bestel ${urgent?'nu':'voor '+r.fmt}</div></div></div></div>`}).join('')+`<button class="b2" style="margin-top:6px" onclick="fcAuto()">📌 Stel minimumvoorraad automatisch in</button><p class="note">Schatting uit je mixlog (aroma's), coilwissels en geopende wegwerpvapes. Items met minder dan 2 gebruiken worden niet voorspeld.</p>`
  :'<p class="note">Nog te weinig gegevens. De app leert van je mixlog (aroma\'s), je coilwissels bij Gear en je geopende wegwerpvapes. Met minstens 2 gebruiken per item komt er een voorspelling.</p>'}
function fcAuto(){const R=fcRows(),lead=fcLead();if(!R.length)return toast('Nog te weinig gebruiksdata');undoPush('Minimumvoorraad ingesteld');let n=0;
 R.forEach(r=>{const need=Math.max(1,Math.ceil(r.rate*(lead+7))),x=r.ref,cur=r.kind==='aroma'?thr(x):+x.min||0;if(need>cur){x.min=need;n++}});
 store('vape_inv_master',inventory);gzSave();dpSv();try{renderInventory()}catch{}try{gzRender()}catch{}try{dpRender()}catch{}fcRender();smRender();toast(n?'✅ Minimum ingesteld voor '+n+' items':'Minimums staan al goed')}
function smItems(){const L=[],now=Date.now(),D=864e5,add=(p,ic,t)=>L.push({p,ic,t});
 try{const ready=liquids.reduce((a,l)=>a+(+l.ml||0),0),d=+price.day||0,st=(typeof recSteep==='number'&&recSteep)||7,run=steep.filter(b=>steepEnd(b)>now).length;
  if(d>0&&liquids.length){const left=ready/d;if(!run&&left<=st+3)add(1,'⚗️',`Je liquid gaat nog ±${Math.floor(left)} dagen mee en een steep duurt ±${st} dagen. <b>Start nu een nieuwe batch.</b>`);else if(!run&&left<=st+10)add(2,'⚗️',`Je liquid gaat nog ±${Math.floor(left)} dagen mee. Plan binnenkort een batch (steep ±${st} dagen).`)}}catch{}
 try{liquids.forEach(l=>{if((l.lv||[]).length<2)return;const S=lvStats(l);if(S.rate>0&&S.empty!=null&&S.empty<=7)add(S.empty<=3?1:2,'🍶',`<b>${esc(l.name)}</b> is over ±${Math.max(0,Math.round(S.empty))} dagen leeg (${S.rate.toFixed(1).replace('.',',')} ml per dag).`)})}catch{}
 try{const all=[].concat(...devs.map(d=>(d.coils||[]).map(e=>({e,d}))));const life={};all.filter(x=>x.e.end&&x.e.t).forEach(x=>{(life[x.e.c]=life[x.e.c]||[]).push((x.e.end-x.e.t)/D)});
  all.filter(x=>!x.e.end&&x.e.t&&life[x.e.c]).forEach(x=>{const a=life[x.e.c],avg=a.reduce((s,v)=>s+v,0)/a.length,age=(now-x.e.t)/D;if(avg>=1&&age>=avg*.85)add(age>=avg?2:3,'🔥',`Coil in <b>${esc(anDev(x.d))}</b> is ${Math.round(age)} dagen oud (gemiddeld ${Math.round(avg)} dagen): vervangen?`)})}catch{}
 try{gear.filter(x=>x.k==='bat'&&x.wr!=='dmg'&&+x.cyc>=300).forEach(x=>add(+x.cyc>=450?2:3,'🔋',`${esc(x.uid||'')} ${esc(x.name||'')} heeft ${x.cyc} laadcycli. Li-ion gaat typisch 300 à 500 cycli mee.`))}catch{}
 try{dispu.filter(u=>!u.t1).forEach(u=>{const x=dpGet(u.type);if(!x)return;const S=dpStats(x),age=(now-u.t0)/D;if(S&&age>=S.days*.85)add((+x.qty||0)<=0?1:3,'📂',`${esc(u.n||dpLabel(x))} is ${Math.round(age)} dagen open (gemiddeld ${S.days.toFixed(1).replace('.',',')}). Bijna leeg${(+x.qty||0)<=0?' en je hebt er geen meer':''}.`)})}catch{}
 try{const lead=fcLead();fcRows().filter(r=>r.days<=lead+7).forEach(r=>add(r.days<=lead?1:2,'🛒',`Bestel <b>${esc(r.name)}</b> ${r.days<=lead?'nu':'uiterlijk '+r.fmt} (nog ±${Math.max(0,Math.round(r.days))} dagen voorraad).`))}catch{}
 try{gzAlerts().forEach(t=>add(2,'',t))}catch{}
 return L.sort((a,b)=>a.p-b.p)}
var smAll=false;
function smRender(){const c=$('smBody');if(!c)return;const L=smItems(),sh=smAll?L:L.slice(0,6),col=['','var(--no)','var(--am)','var(--ac)'];
 c.innerHTML=L.length?sh.map(x=>`<div class="it" style="display:block;margin-bottom:6px;border-left:3px solid ${col[x.p]}"><div class="sub" style="color:var(--tx)">${x.ic} ${x.t}</div></div>`).join('')+(L.length>6?`<button class="b2" style="margin-top:4px" onclick="smAll=!smAll;smRender()">${smAll?'Minder tonen':'Toon alle '+L.length}</button>`:''):'<p class="note" style="margin:0">Niets dat aandacht vraagt. 🎉</p>'}

/* smaakprofiel (#3) */
function spfNorm(n){return String(n||'').toLowerCase().replace(/\s+v\d+$/,'').trim()}
function spfData(){const R=[];steep.forEach(b=>{if(!(b.rating>0))return;const nm=spfNorm(b.name),s=saved.find(r=>spfNorm(r.name)===nm)||liquids.find(l=>spfNorm(l.name)===nm);if(!s||!Array.isArray(s.flavors))return;const fl=s.flavors.filter(f=>f&&f.name&&+f.pct>0);if(!fl.length)return;R.push({name:b.name,r:b.rating,days:+b.days||7,fl,nic:+(s.targetNic!=null?s.targetNic:s.nic)||0,vg:+(s.targetVg!=null?s.targetVg:s.vg)||70,ml:+(s.targetMl||s.ml)||60})});return R}
function spfScores(R){const m={};R.forEach(x=>x.fl.forEach(f=>{const k=f.name.toLowerCase(),o=m[k]=m[k]||{name:f.name,s:0,n:0,p:0,hi:0,hp:0};o.s+=x.r;o.n++;o.p+=+f.pct;if(x.r>=4){o.hi++;o.hp+=+f.pct}}));return Object.values(m).map(o=>({...o,avg:o.s/o.n,score:(o.s+3*2)/(o.n+2)})).sort((a,b)=>b.score-a.score||b.n-a.n)}
function spfMed(a){a=a.slice().sort((x,y)=>x-y);return a.length?a[Math.floor((a.length-1)/2)]:0}
function spfPlan(){const R=spfData();if(R.length<3)return null;const hi=R.filter(x=>x.r>=4);if(!hi.length)return null;const S=spfScores(R).filter(o=>o.hi>0);if(!S.length)return null;
 const pick=[],used=new Set();S.forEach(o=>{if(pick.length>=3)return;const c=catOf(o.name),d=c?Object.keys(c).sort((a,b)=>c[b]-c[a])[0]:o.name;if(used.has(d)&&S.length>3)return;used.add(d);pick.push(o)});
 const tot=hi.reduce((a,x)=>a+x.fl.reduce((s,f)=>s+(+f.pct),0),0)/hi.length,raw=pick.map(o=>o.hp/o.hi),sum=raw.reduce((a,b)=>a+b,0)||1,k=Math.min(15,Math.max(5,tot))/sum;
 return{R,hi,S,fl:pick.map((o,i)=>({name:o.name,pct:+(raw[i]*k).toFixed(1)})),nic:spfMed(hi.map(x=>x.nic)),vg:spfMed(hi.map(x=>x.vg)),days:spfMed(hi.map(x=>x.days)),ml:spfMed(hi.map(x=>x.ml))||60}}
function spfRender(){const c=$('spfBody');if(!c)return;const R=spfData();
 if(R.length<3){c.innerHTML=`<p class="note" style="margin:0">Ik heb minstens 3 beoordeelde batches nodig (★ bij Steep, met dezelfde naam als een recept of liquid). Nu: ${R.length}.</p>`;return}
 const S=spfScores(R),P=spfPlan(),f1=v=>v.toFixed(1).replace('.',',');
 c.innerHTML=`<div class="sub"><b>Jouw beste aroma's</b> (uit ${R.length} beoordeelde batches)</div>`+S.slice(0,5).map(o=>`<div class="rr"><span>${esc(o.name)} <span class="sub">(${o.n}×)</span></span><span class="rv" style="color:var(--am)">★ ${f1(o.avg)}</span></div>`).join('')
 +(P?`<div class="it" style="display:block;margin-top:10px;border-color:var(--ok)"><b>🎯 Voorstel: jouw topmix</b><div class="sub" style="margin-top:4px">${P.fl.map(f=>esc(f.name)+' '+f.pct+'%').join(' + ')}<br>${P.nic} mg/ml · ${P.vg}VG/${100-P.vg}PG · steep ±${P.days} dagen</div><button class="b1 sm" style="margin-top:8px" onclick="spfLoad()">🧪 Laad als nieuw recept</button></div><p class="note">Dit is een voorstel uit jouw eigen beoordelingen (batches met 4★ of meer), geen garantie op smaak.</p>`:'<p class="note">Geef minstens één batch 4★ of meer om een voorstel te krijgen.</p>')}
function spfLoad(){const P=spfPlan();if(!P)return;applyR({name:'Jouw topmix',targetMl:P.ml,targetNic:P.nic,targetVg:P.vg,nicType:'freebase',flavors:P.fl,blend:[]});switchTab('calc');toast('🧪 Voorstel geladen als nieuw recept')}

/* smaakkaart (#7) */
function tmRender(){const c=$('tmBody');if(!c)return;let src=liquids.filter(l=>Array.isArray(l.flavors)&&l.flavors.length).map(l=>({n:l.name,f:l.flavors,w:Math.max(1,+l.ml||1)}));if(src.length<3)src=src.concat(saved.filter(r=>Array.isArray(r.flavors)&&r.flavors.length).map(r=>({n:r.name,f:r.flavors,w:1})));
 const P=src.map(s=>({n:s.n,w:s.w,p:catProfile(s.f)})).filter(x=>x.p);if(!P.length){c.innerHTML='<p class="note" style="margin:0">Nog geen liquids of recepten met aroma\'s om te analyseren.</p>';return}
 const tw=P.reduce((a,x)=>a+x.w,0),tot={};CATS.forEach(([k])=>tot[k]=P.reduce((a,x)=>a+x.p[k]*x.w,0)/tw);const n=CATS.length,mx=Math.max(.3,...CATS.map(([k])=>tot[k])),R=78,cx=110,cy=100;
 const pt=(i,r)=>{const a=-Math.PI/2+i*2*Math.PI/n;return[(cx+Math.cos(a)*R*r).toFixed(1),(cy+Math.sin(a)*R*r).toFixed(1)]};
 const ring=[.25,.5,.75,1].map(r=>`<polygon points="${CATS.map((_,i)=>pt(i,r).join(',')).join(' ')}" fill="none" stroke="var(--bd)"/>`).join(''),poly=CATS.map(([k],i)=>pt(i,tot[k]/mx).join(',')).join(' '),lab=CATS.map(([k,nm,em],i)=>{const[x,y]=pt(i,1.2);return`<text x="${x}" y="${y}" text-anchor="middle" dominant-baseline="middle" font-size="11" fill="var(--mu)">${em} ${nm}</text>`}).join('');
 const gaps=CATS.filter(([k])=>tot[k]<.04).map(([k,nm])=>nm.toLowerCase()),top=CATS.slice().sort((a,b)=>tot[b[0]]-tot[a[0]])[0];
 c.innerHTML=`<svg viewBox="0 0 220 205" style="width:100%;max-width:320px;display:block;margin:0 auto">${ring}<polygon points="${poly}" fill="rgba(34,211,238,.28)" stroke="var(--ac)" stroke-width="2"/>${lab}</svg>
 <div class="sub" style="margin-top:6px">Je smaak leunt het meest naar <b>${top[2]} ${top[1].toLowerCase()}</b> (${Math.round(tot[top[0]]*100)}%).${gaps.length?` Nog weinig of niets met: <b>${gaps.join(', ')}</b>. Een goed idee voor je volgende mix.`:' Je mixt breed: alle smaken komen aan bod.'}</div>
 <div style="display:flex;flex-wrap:wrap;gap:6px;margin-top:8px">${P.slice(0,12).map(x=>{const d=CATS.slice().sort((a,b)=>x.p[b[0]]-x.p[a[0]])[0];return`<span class="bg bk">${d[2]} ${esc(x.n)}</span>`}).join('')}</div>
 <p class="note">Gebaseerd op ${P.length} ${liquids.length>=3?'liquids (gewogen op inhoud)':'liquids en recepten'}, ingedeeld per aromacategorie.</p>`}

/* weekoverzicht (#8) */
function wkStart(ts){const d=new Date(ts);d.setHours(0,0,0,0);d.setDate(d.getDate()-((d.getDay()+6)%7));return d.getTime()}
function wvRender(){const c=$("wvBody");if(!c)return;const now=Date.now(),W=[];let s=wkStart(now);for(let i=7;i>=0;i--){const t=s-i*7*864e5;W.push({t,ml:0,diy:0,dis:0})}
 log.forEach(l=>{const w=W.find(x=>l.t>=x.t&&l.t<x.t+7*864e5);if(w){w.ml+=+l.ml||0;w.diy+=+l.cost||0}});dispu.forEach(u=>{const w=W.find(x=>u.t0>=x.t&&u.t0<x.t+7*864e5);if(w)w.dis+=+u.p||0});
 const mx=Math.max(1,...W.map(w=>w.diy+w.dis)),bw=34;
 const svg=`<svg viewBox="0 0 320 130" style="width:100%">${W.map((w,i)=>{const h1=w.diy/mx*85,h2=w.dis/mx*85,x=i*38+6,d=new Date(w.t);return`<rect x="${x}" y="${100-h1}" width="${bw}" height="${Math.max(h1,w.diy>0?2:0)}" rx="4" fill="var(--ac)"/><rect x="${x}" y="${100-h1-h2}" width="${bw}" height="${Math.max(h2,w.dis>0?2:0)}" rx="4" fill="var(--pk)"/><text x="${x+bw/2}" y="114" text-anchor="middle" font-size="9" fill="var(--mu)">${d.getDate()}/${d.getMonth()+1}</text><text x="${x+bw/2}" y="${96-h1-h2}" text-anchor="middle" font-size="9" fill="var(--mu)">${w.diy+w.dis>0?Math.round(w.diy+w.dis):''}</text>`}).join('')}</svg>`;
 const l30=log.filter(l=>l.t>=now-30*864e5),ml30=l30.reduce((a,l)=>a+(+l.ml||0),0),c30=l30.reduce((a,l)=>a+(+l.cost||0),0),d30=dispu.filter(u=>u.t0>=now-30*864e5).reduce((a,u)=>a+(+u.p||0),0);
 const lq=liquids.filter(l=>+l.ml>0),avgNic=lq.length?lq.reduce((a,l)=>a+(+l.nic||0)*l.ml,0)/lq.reduce((a,l)=>a+l.ml,0):0,mgDay=(+price.day||0)*avgNic;
 const diyMl=(()=>{const t=log.reduce((a,l)=>a+(+l.ml||0),0),k=log.reduce((a,l)=>a+(+l.cost||0),0);return t>0?k/t:0})(),dm=dispu.filter(u=>+u.ml>0&&+u.p>0),disMl=dm.length?dm.reduce((a,u)=>a+u.p,0)/dm.reduce((a,u)=>a+u.ml,0):0,f=v=>eur(v);
 let cmp='';if(diyMl>0&&disMl>0){const pc=(1-diyMl/disMl)*100,perMonth=(+price.day||0)*30*(disMl-diyMl);cmp=`<div class="it" style="display:block;margin-top:8px;border-color:${pc>0?'var(--ok)':'var(--am)'}"><b>⚖️ Zelf mixen vs wegwerp</b><div class="sub">Zelf: ${f(diyMl)} per ml · wegwerp: ${f(disMl)} per ml.${pc>0?` Zelf mixen is <b>${Math.round(pc)}% goedkoper</b>${perMonth>0&&price.day>0?`, ongeveer ${f(perMonth)} per maand bij ${String(price.day).replace('.',',')} ml per dag`:''}.`:' Wegwerp is momenteel goedkoper per ml.'}</div></div>`}
 c.innerHTML=`<div class="stats" style="margin-bottom:8px">${[[ml30.toFixed(0)+' ml','gemixt (30 d)'],[f(c30),'mixkosten (30 d)'],[f(d30),'wegwerp (30 d)'],[mgDay>0?mgDay.toFixed(0)+' mg':'–','nicotine per dag']].map(([v,l])=>`<div class="st"><b>${v}</b><span>${l}</span></div>`).join('')}</div>${svg}<div class="sub" style="text-align:center"><span style="color:var(--ac)">■</span> zelf gemixt · <span style="color:var(--pk)">■</span> wegwerpvapes (€ per week)</div>${cmp}<p class="note">Nicotine per dag = je dagverbruik (${String(price.day||0).replace('.',',')} ml) × het gemiddelde van je liquids in voorraad. Alleen eigen mixen, geen wegwerpvapes.</p>`}
function anRenderAll(){try{smRender()}catch{}try{fcRender()}catch{}try{wvRender()}catch{}try{tmRender()}catch{}try{spfRender()}catch{}}
(function(){if(typeof location!=='undefined'&&location.hash&&location.hash.indexOf('#el1=')===0){const t=location.hash;try{history.replaceState(null,'',location.pathname+location.search)}catch{}setTimeout(()=>{try{elHandle(t)}catch{}},900)}})();
/* ===== v5.4: tabbladen, short-/longfills, import-metadata ===== */
var TAB_ALIAS={steep:['liq','steep'],fles:['liq','fles'],label:['saved','label'],correct:['calc','correct'],backup:['dash','backup']},liqSecCur='liq',recMeta=null,metaOpen=-1,sfKind='short';
function liqSec(sec,noRender){
 liqSecCur=sec;['liq','steep','fles'].forEach(k=>{const e=$('sec-'+k);if(e)e.style.display=k===sec?'flex':'none'});
 const b=$('liqSecBar');if(b)b.innerHTML=[['liq','🍶 Liquids'],['steep','⏳ Steep'],['fles','📏 Flesjes']].map(([k,l])=>`<span class="chip${k===sec?' on':''}" onclick="liqSec('${k}')">${l}</span>`).join('');
 if(!noRender){if(sec==='liq')renderLiquids();else if(sec==='steep')renderSteep();else renderBottle()}}
function switchTab(id){
 const orig=id,al=TAB_ALIAS[id];let sec='';if(al){id=al[0];sec=al[1]}
 document.querySelectorAll('.pane').forEach(p=>p.classList.toggle('on',p.id==='tab-'+id));
 document.querySelectorAll('#nav button').forEach(b=>b.classList.toggle('on',b.dataset.tab===id));
 if(id==='liq'&&(sec==='steep'||sec==='fles'))liqSecCur=sec;
 R[id]?.();if(al&&R[orig])R[orig]();
 if(id==='liq')liqSec(liqSecCur,1);
 if(al&&sec&&id!=='liq'){const el=$('sec-'+sec);if(el){setTimeout(()=>el.scrollIntoView({behavior:'smooth',block:'start'}),60);return}}
 scrollTo({top:0,behavior:'smooth'})}
try{const lb=$('sec-label');if(lb&&window.IntersectionObserver)new IntersectionObserver(es=>{if(es.some(e=>e.isIntersecting)){try{updateLabel();autoAI()}catch{}}},{threshold:.1}).observe(lb)}catch{}

/* --- short-/longfill --- */
const nv=(id,d)=>{const v=parseFloat($(id).value);return isNaN(v)?d:v};
function sfType(k){sfKind=k;$('sfS').className=k==='short'?'fb':'';$('sfL').className=k==='long'?'fb':'';$('sfLf').style.display=k==='long'?'':'none';sfCalc()}
function sfCalc(){
 const el=$('sfOut');if(!el)return;
 const c=nv('sfC',0),B=nv('sfB',0),tg=nv('sfTg',3),sm=nv('sfSm',10),sg=nv('sfSg',20),sv=nv('sfSv',50),vg=nv('sfVg',70),P=nv('sfP',0),fl=nv('sfFl',0),L=[];let ok=true;
 if(!(c>0)||!(B>=c)){el.innerHTML='<p class="note">Vul de inhoud en de flesgrootte in (de fles moet minstens zo groot zijn als de inhoud).</p>';return}
 if(sfKind==='short'){
  if(tg>0&&sg<=tg){el.innerHTML='<p class="note">De nicshot moet sterker zijn dan je doel.</p>';return}
  const exact=tg>0?tg*c/(sm*(sg-tg)):0,n=Math.round(exact),T=c+n*sm,mg=T>0?n*sm*sg/T:0,nMax=Math.floor((B-c)/sm),fit=T<=B+1e-9,vgf=(c*vg+n*sm*sv)/T;
  L.push(`<b>${n} nicshot${n===1?'':'s'}</b> van ${sm} ml en ${sg} mg → <b>${mg.toFixed(1)} mg/ml</b> (doel ${tg})`);
  L.push(`Eindvolume ${T} ml · ${Math.round(vgf)}VG/${100-Math.round(vgf)}PG`);
  L.push(`Plaats in de fles: ${(B-c).toFixed(0)} ml, dus maximaal ${nMax} shot${nMax===1?'':'s'}`+(fit?'':' · <span style="color:#fb7185">⚠️ dit past niet: kies een lager doel of een grotere fles</span>'));
  if(tg>0&&Math.abs(mg-tg)>.5)L.push('Met hele shots kom je niet exact op je doel; de tabel hierboven toont wat je werkelijk krijgt.');
  if(P>0)L.push(`Kosten: €${(P/T).toFixed(3)}/ml na de shots (zonder de prijs van de shots)`)}
 else{
  const V=nv('sfV',B),tv=nv('sfTv',70),nic=sg>0?tg*V/sg:0,rest=V-c-nic,vgNeed=V*tv/100-c*vg/100-nic*sv/100,addVg=vgNeed,addPg=rest-vgNeed;
  if(rest<0){el.innerHTML='<p class="note">⚠️ Het concentraat en de nicshots passen niet in het eindvolume.</p>';return}
  L.push(`Doel: <b>${V} ml</b> · ${tg} mg · ${tv}VG/${100-tv}PG`);
  L.push(`Voeg toe: <b>${nic.toFixed(1)} ml nicshot</b> (${sg} mg, ≈ ${(nic/sm).toFixed(1)} shots van ${sm} ml)`);
  L.push(`<b>${Math.max(0,addVg).toFixed(1)} ml VG</b> en <b>${Math.max(0,addPg).toFixed(1)} ml PG</b>`+(addVg<0||addPg<0?' · <span style="color:#fb7185">⚠️ de VG/PG-verhouding is niet haalbaar, kies een andere doel-VG</span>':''));
  if(fl>0)L.push(`Smaakgehalte in de eindmix ≈ ${(c*fl/V).toFixed(1)}%`);
  if(P>0)L.push(`Kosten: €${(P/V).toFixed(3)}/ml voor het product (zonder VG, PG en shots)`)}
 el.innerHTML='<div class="it" style="display:block;margin-top:10px">'+L.map(x=>'<div class="sub" style="margin-top:4px;color:var(--tx)">'+x+'</div>').join('')+'</div>'}
function sfAdd(){
 const name=($('sfName').value||'').trim();if(!name)return toast('⚠️ Geef het product een naam');
 const c=nv('sfC',0),B=nv('sfB',0),P=nv('sfP',0),fl=nv('sfFl',0),vg=Math.min(100,Math.max(0,nv('sfVg',70)));if(!(c>0))return toast('⚠️ Vul de inhoud in');
 undoPush('Liquid toegevoegd');
 const ST=dqPick('sfDate'),l={id:Date.now(),t:ST,date:dqLoc(ST),name,ml:c,nic:0,vg,nt:'freebase',flavors:[{name,pct:fl||0}],note:sfKind==='short'?'Shortfill: voeg nicshots toe':'Longfill: aanvullen met VG, PG en nicshot',cpm:P>0?+(P/c).toFixed(4):0,kind:sfKind,bottle:B||c,price:P};
 liquids.unshift(l);svLiq();renderLiquids();renderBlend();calculate();toast('✅ '+(sfKind==='short'?'Shortfill':'Longfill')+' toegevoegd aan Liquids')}

/* --- import: score, omschrijving, reacties --- */
function impMeta(t,title){
 t=String(t||'');const L=t.replace(/\r/g,'').split('\n').map(x=>x.trim()),m={};let x;
 if((x=t.match(/(\d(?:[.,]\d+)?)\s*(?:\/|of|van|out of)\s*5\b(?:\s*\(?\s*(\d+)\s*(?:reviews?|ratings?|votes?|stemmen|beoordelingen)\)?)?/i))&&(parseFloat(x[1].replace(',','.'))>0)){m.score=parseFloat(x[1].replace(',','.'));if(x[2])m.votes=+x[2]}
 else if((x=t.match(/(?:rating|score|beoordeling)\s*[:=]?\s*(\d(?:[.,]\d+)?)(?![\d%])/i))&&parseFloat(x[1].replace(',','.'))>0&&parseFloat(x[1].replace(',','.'))<=5)m.score=parseFloat(x[1].replace(',','.'));
 else if(x=t.match(/(★{1,5})/))m.score=x[1].length;
 for(const l of L.slice(0,8)){if(/^#\d/.test(l))continue;const a=l.match(/(?:^|\s)by\s+([^,]+?)(?:,\s*[A-Z][a-z]{2,8}\b.*)?$/);if(a&&a[1].length<=40){m.author=a[1].trim();break}}
 const u=t.match(/https?:\/\/(?:www\.)?(?:e-liquid-recipes\.com|alltheflavors\.com)\S*/i);if(u)m.url=u[0].replace(/[)\].,]+$/,'');
 const iN=L.findIndex(l=>/^notes?\s*:?$/i.test(l)),iC=L.findIndex(l=>/^comments?\s*:?$/i.test(l));
 const ing=L.findIndex(l=>{if(!l||IMP_SKIP.test(l.split(/[\t|]/)[0].trim()))return false;const r=impLine(l);return r&&r.length&&!IMP_BASE.test(r[0].name)});
 const pre=L.slice(0,ing<0?0:ing).filter(l=>l.length>25&&!/\t/.test(l)&&!/^(created|upgrade|gravatar|supporter|strength|pg\/vg|ingredient|https?:)/i.test(l)&&!/^\S.*\sby\s\S+$/.test(l)&&!(title&&l.startsWith(title)));
 const notes=iN>=0?L.slice(iN+1,iC>iN?iC:L.length).filter(l=>l&&!/^(add comment|rate)/i.test(l)):[];
 const desc=pre.concat(notes).join('\n').trim();if(desc)m.desc=desc.slice(0,1500);
 if(iC>=0){const cm=[];let cur=null;for(const l of L.slice(iC+1)){const h=l.match(/^#\d+\s+by\s+(.+?),\s*(.+)$/i);if(h){cur={by:h[1].trim(),date:h[2].trim(),text:''};cm.push(cur)}else if(cur&&l&&!/^(add comment|reply|©)/i.test(l))cur.text=(cur.text?cur.text+' ':'')+l}
  const ok=cm.filter(c=>c.text).slice(0,30).map(c=>({by:c.by.slice(0,40),date:c.date.slice(0,40),text:c.text.slice(0,500)}));if(ok.length)m.comments=ok}
 return m}
function metaPick(o){const r={};['score','votes','author','desc','comments','url'].forEach(k=>{if(o&&o[k]!=null&&o[k]!==''&&!(Array.isArray(o[k])&&!o[k].length))r[k]=o[k]});return Object.keys(r).length?r:null}
function metaHTML(r,i){
 const has=r.score||r.author||r.desc||(r.comments&&r.comments.length);if(!has)return'';
 const bits=[r.score?'⭐ '+r.score+'/5'+(r.votes?' ('+r.votes+')':''):'',r.author?'✍️ '+esc(r.author):'',r.comments&&r.comments.length?'💬 '+r.comments.length:''].filter(Boolean);
 let h=`<div class="sub" style="margin-top:4px">${bits.join(' · ')}${(r.desc||(r.comments&&r.comments.length))?` · <a style="color:var(--ac);cursor:pointer" onclick="metaOpen=metaOpen===${i}?-1:${i};renderSaved()">${metaOpen===i?'verberg':'details'}</a>`:''}</div>`;
 if(metaOpen===i){if(r.desc)h+=`<div class="sub" style="margin-top:6px;white-space:pre-wrap;color:var(--tx)">${esc(r.desc)}</div>`;
  if(r.comments&&r.comments.length)h+='<div class="sub" style="margin-top:8px"><b>Reacties</b></div>'+r.comments.map(c=>`<div class="sub" style="margin-top:4px"><b>${esc(c.by)}</b> · ${esc(c.date)}<br>${esc(c.text)}</div>`).join('');
  if(r.url)h+=`<div class="sub" style="margin-top:6px"><a href="${esc(r.url)}" target="_blank" rel="noopener" style="color:var(--ac)">Bron openen</a></div>`}
 return h}

function impMetaHTML(){const m=imp&&imp.meta;if(!m)return'';const bits=[m.score?'⭐ '+m.score+'/5'+(m.votes?' ('+m.votes+')':''):'',m.author?'✍️ '+esc(m.author):'',m.comments?'💬 '+m.comments.length+' reacties':'',m.desc?'📝 omschrijving':''].filter(Boolean);
 return `<div class="it" style="display:block;margin-top:10px"><div class="sub">${bits.join(' · ')}</div>${m.desc?'<div class="sub" style="margin-top:4px;white-space:pre-wrap">'+esc(m.desc.slice(0,220))+(m.desc.length>220?'…':'')+'</div>':''}<label class="sub" style="display:flex;gap:8px;align-items:center;margin-top:8px"><input type="checkbox" ${imp.keep?'checked':''} onchange="imp.keep=this.checked" style="width:auto"> Bewaar dit bij het recept</label></div>`}
liqSec('liq',1);

/* ===== v5.5: uitgebreide aroma-database, additieven, import van gegevens ===== */
var invKind='',detIdx=-1,ai=null,csvRows=null;
const ADDT={zoetstof:'Zoetstof',koeling:'Koeling',zuur:'Zuur',versterker:'Smaakversterker',mondgevoel:'Mondgevoel',overig:'Overig additief'};
function addGuess(n){n=String(n||'').toLowerCase();
 if(/sucralose|sweeten|super sweet|sweetness|stevia|aspartaam|aspartame/.test(n))return'zoetstof';
 if(/koolada|\bws-?(3|5|12|23)\b|cooling agent|menthol crystal|koelmiddel/.test(n))return'koeling';
 if(/malic|citric|tartaric|\bacid\b|\bzuur\b/.test(n))return'zuur';
 if(/ethyl ?maltol|\bmaltol\b|vanillin|furaneol|acetyl pyrazine|versterker|enhancer/.test(n))return'versterker';
 if(/mouthfeel|body booster|mondgevoel/.test(n))return'mondgevoel';
 return''}
const kindTag=it=>it.kind==='add'?'<span class="bg ba">🧂 '+(ADDT[it.addType]||'Additief')+'</span>':'';
const ITF=[
 ['kind','Soort','s','Identiteit',[['','Aroma'],['add','Additief']]],
 ['addType','Type additief','s','Identiteit',[['','–'],...Object.entries(ADDT)]],
 ['brand','Merk','t','Identiteit'],['line','Productlijn','t','Identiteit'],['sku','Artikelnummer','t','Identiteit'],['barcode','Barcode','t','Identiteit'],['cas','CAS-nummer','t','Identiteit'],['shop','Winkel of leverancier','t','Identiteit'],['url','Productlink','t','Identiteit'],
 ['recLo','Aanbevolen vanaf (%)','n','Gebruik'],['rec','Aanbevolen tot (%)','n','Gebruik'],['max','Maximum (%)','n','Gebruik'],['steep','Steep (dagen)','n','Gebruik'],['use','Geschikt voor','s','Gebruik',[['','Onbekend'],['MTL','MTL'],['DTL','DTL'],['beide','Beide']]],['str','Sterkte','t','Gebruik'],
 ['carrier','Dragerstof','s','Samenstelling',[['','Onbekend'],['PG','PG'],['VG','VG'],['ETOH','Ethanol'],['H2O','Water'],['TRI','Triacetine'],['PUUR','Puur of poeder']]],['dil','Verdunning (% product in drager, 100 = onverdund)','n','Samenstelling'],['dens','Dichtheid (g/ml)','n','Samenstelling'],['dk','Diketonen','s','Samenstelling',[['','Onbekend'],['vrij','Vrij'],['bevat','Bevat']]],['ingr','Ingrediënten of veiligheidsinfo','a','Samenstelling'],
 ['desc','Smaakbeschrijving','a','Smaak'],['pair','Past goed bij','t','Smaak'],['avoid','Liever niet met','t','Smaak'],['note','Smaaknotitie','t','Smaak'],['rate','Eigen score (1 tot 5)','n','Smaak'],['cat','Categorie','s','Smaak',null],
 ['ml','Voorraad (ml)','n','Voorraad en inkoop'],['size','Flesje (ml)','n','Voorraad en inkoop'],['price','Prijs flesje (€)','n','Voorraad en inkoop'],['min','Herbestel bij (ml)','n','Voorraad en inkoop'],['buy','Gekocht op','d','Voorraad en inkoop'],['opened','Geopend op','d','Voorraad en inkoop'],['exp','Houdbaar tot','d','Voorraad en inkoop'],['room','Kamer','t','Voorraad en inkoop'],['case','Koffer','t','Voorraad en inkoop'],['loc','Extra plaatsaanduiding','t','Voorraad en inkoop'],['lot','Batchnummer','t','Voorraad en inkoop'],
 ['memo','Overige notities','a','Overig']];
const ITFM=Object.fromEntries(ITF.map(f=>[f[0],f]));
const itfOpts=f=>f[0]==='cat'?[['','Automatisch'],...CATS.map(([k,n])=>[k,n])]:f[4];
function setInvX(i,k,v){const it=inventory[i],f=ITFM[k];if(!it||!f)return;
 if(f[2]==='n'){const x=parseFloat(String(v).replace(',','.'));if(v===''||isNaN(x))delete it[k];else it[k]=x}
 else{v=String(v).trim();if(v==='')delete it[k];else it[k]=v}
 if(k==='kind'&&it.kind!=='add')delete it.addType;
 if(k==='kind'&&it.kind==='add'&&!it.addType)it.addType=addGuess(it.name)||'overig';
 renderInventory();renderFlavors();calculate()}
function usedIn(it){const n=it.name.toLowerCase(),a=[];saved.forEach(r=>{const f=(r.flavors||[]).find(x=>String(x.name).toLowerCase()===n&&+x.pct>0);if(f)a.push({r:r.name,p:+f.pct})});return a}
function useRange(i){const it=inventory[i],a=usedIn(it);if(!a.length)return;undoPush('Aanbevolen % ingesteld');const p=a.map(x=>x.p);it.recLo=Math.min(...p);it.rec=Math.max(...p);renderInventory()}
function detPanel(it,i){return detPanel0(it,i)+`<div style="margin-top:8px"><button class="b2 sm" onclick="gFill([${i}])">🤖 Vul lege velden aan met Gemini</button></div><div class="fg" style="margin-top:8px"><label>Webshop</label><input value="${esc(it.shop||'')}" placeholder="bijv. Vapor-Shop" onchange="invShop(${i},this.value)"></div>`}
function detPanel0(it,i){
 const fl=it.fl&&it.fl.length,add=it.kind==='add',G=[...new Set(ITF.map(f=>f[3]))];
 const inp=f=>{const[k,l,t]=f;if(k==='ml'||(k==='addType'&&!add)||(fl&&(k==='size'||k==='price')))return'';const v=it[k]==null?'':it[k],oc=`onchange="setInvX(${i},'${k}',this.value)"`;
  if(t==='s')return`<div class="fg"><label>${l}</label><select ${oc}>${itfOpts(f).map(([a,b])=>`<option value="${a}"${String(v)===String(a)?' selected':''}>${esc(b)}</option>`).join('')}</select></div>`;
  if(t==='a')return`<div class="fg" style="grid-column:1/-1"><label>${l}</label><textarea rows="2" ${oc}>${esc(v)}</textarea></div>`;
  return`<div class="fg"><label>${l}</label><input type="${t==='n'?'number':t==='d'?'date':'text'}" ${t==='n'?'step="any" min="0"':''} ${k==='room'?'list="dlRoom"':k==='case'?'list="dlCase"':''} value="${esc(v)}" ${oc}></div>`};
 const a=usedIn(it);let top='';
 if(a.length){const p=a.map(x=>x.p),avg=p.reduce((s,x)=>s+x,0)/p.length;top=`<div class="it" style="display:block;margin-bottom:8px"><div class="sub">Uit je ${a.length} recept${a.length>1?'en':''}: <b>${Math.min(...p)}% tot ${Math.max(...p)}%</b> (gemiddeld ${avg.toFixed(1)}%)</div><button class="b2 sm" style="margin-top:6px" onclick="useRange(${i})">Gebruik als aanbevolen bereik</button></div>`}
 if(it.dil>0&&it.dil<100)top+=`<div class="sub" style="margin-bottom:8px">Verdund product: 1% in je recept is ongeveer ${(it.dil/100).toFixed(2)}% zuivere stof.</div>`;
 return`<div style="flex-basis:100%;min-width:0;max-width:100%;margin-top:10px">${top}`+G.map(g=>{const h=ITF.filter(f=>f[3]===g).map(inp).join('');return h?`<div class="sub" style="margin:10px 0 6px"><b>${g}</b></div><div class="g2" style="grid-template-columns:minmax(0,1fr) minmax(0,1fr)">${h}</div>`:''}).join('')+'</div>'}

/* --- aromagegevens plakken --- */
function aiParse(t){
 t=String(t||'').replace(/\r/g,'');const L=t.split('\n').map(x=>x.trim()).filter(Boolean),o={},f=s=>parseFloat(String(s).replace(',','.'));let m;
 const first=L.find(l=>l.length<=90&&!/^(https?:|price|prijs|recommended|steep|max|density|size|ingredients?|vendor|brand|merk)/i.test(l));
 if(first){const sp=vSplit(first.replace(/\s*[|\-–]\s*(flavou?r|concentrate|aroma)\b.*$/i,''));o._name=(sp.v?VD[sp.v]+' - ':'')+sp.n.replace(/\s+(?:flavou?r(?:ing)?\s+)?concentrate$/i,'').replace(/\s+flavou?r(?:ing)?$/i,'').trim();if(sp.v)o.brand=VD[sp.v]}
 if(m=t.match(/(?:vendor|brand|merk|manufacturer|fabrikant)\s*[:=]\s*([^\n]+)/i))o.brand=m[1].trim().slice(0,40);
 if(m=t.match(/(?:recommended|aanbevolen|suggested|advised)[^\n\d]{0,30}?(\d+(?:[.,]\d+)?)(?:\s*(?:-|–|to|tot)\s*(\d+(?:[.,]\d+)?))?\s*%/i)){if(m[2]){o.recLo=f(m[1]);o.rec=f(m[2])}else o.rec=f(m[1])}
 if(m=t.match(/(?:max(?:imum)?|hoogstens)[^\n\d]{0,25}?(\d+(?:[.,]\d+)?)\s*%/i))o.max=f(m[1]);
 if(m=t.match(/steep(?:ing)?[^\n\d]{0,25}?(\d+)(?:\s*(?:-|–|to|tot)\s*(\d+))?\s*(?:days?|dagen|d\b)/i))o.steep=+(m[2]||m[1]);
 if((m=t.match(/(?:density|dichtheid|specific gravity|\bsg\b)[^\n\d]{0,12}(\d\.\d{1,4})/i))||(m=t.match(/(\d\.\d{1,4})\s*g\s*\/\s*(?:ml|cm)/i)))o.dens=f(m[1]);
 if((m=t.match(/\b(pg|vg|propylene glycol|glycerin(?:e)?|ethanol|alcohol|water|triacetin)\s*[- ]?\s*(?:based|base|carrier)\b/i))||(m=t.match(/(?:base|carrier|drager|dragerstof)\s*[:=]\s*(pg|vg|propylene glycol|glycerin|ethanol|alcohol|water|triacetin)/i))){const b=m[1].toLowerCase();o.carrier=/^pg|propylene/.test(b)?'PG':/^vg|glycerin/.test(b)?'VG':/ethanol|alcohol/.test(b)?'ETOH':/water/.test(b)?'H2O':'TRI'}
 if(m=t.match(/(?:size|inhoud|volume|maat)\s*[:=]?\s*(\d+)\s*ml/i)||t.match(/\b(\d{1,4})\s*ml\b/i))o.size=+m[1];
 if(m=t.match(/[€$£]\s*(\d+[.,]\d{1,2})/)||t.match(/(\d+[.,]\d{2})\s*(?:€|eur)/i))o.price=f(m[1]);
 if(/(?:diacetyl|diketone|diketon)[- ]?(?:free|vrij)|zonder diacetyl|no diacetyl/i.test(t))o.dk='vrij';else if(/(?:contains|bevat)\s+(?:diacetyl|diketone|acetyl propionyl)/i.test(t))o.dk='bevat';
 if(m=t.match(/ingredi[eë]nt(?:en|s)?\s*[:=]\s*([^\n]+)/i))o.ingr=m[1].trim().slice(0,400);
 const mt=/\bmtl\b/i.test(t),dt=/\bdtl\b/i.test(t);if(mt&&dt)o.use='beide';else if(mt)o.use='MTL';else if(dt)o.use='DTL';
 if(m=t.match(/CAS\s*(?:no\.?|number|nr\.?|#)?\s*[:#]?\s*(\d{2,7}-\d{2}-\d)/i))o.cas=m[1];
 if(m=t.match(/\b(\d{12,13})\b/))o.barcode=m[1];
 if(m=t.match(/https?:\/\/\S+/))o.url=m[0].replace(/[)\].,]+$/,'');
 const d=L.find(l=>l.length>50&&l!==first&&!/^(https?:|price|prijs|recommended|steep|max|density|ingredients?)/i.test(l));if(d)o.desc=d.slice(0,500);
 const nm=o._name||'',g=addGuess(nm);if(g){o.kind='add';o.addType=g}else if(nm){const w=catOf(nm);if(w)o.cat=Object.keys(w).sort((a,b)=>w[b]-w[a])[0]}
 return o}
function aiGo(){const t=$('aiIn').value;if(!t.trim()){ai=null;$('aiOut').innerHTML='';return}ai=aiParse(t);aiShow()}
function aiShow(){
 const el=$('aiOut');if(!ai)return;const keys=Object.keys(ai).filter(k=>k[0]!=='_');
 const val=(k,v)=>{const f=ITFM[k];if(f&&f[2]==='s'){const o=(itfOpts(f)||[]).find(x=>String(x[0])===String(v));return o?o[1]:v}return v};
 if(!keys.length&&!ai._name){el.innerHTML='<p class="note" style="margin-top:10px">Ik herken hier geen gegevens in. Plak de tekst van een productpagina met bijvoorbeeld aanbevolen percentage, steeptijd of ingrediënten.</p>';return}
 el.innerHTML=`<div class="fg" style="margin-top:12px"><label>Voor welk aroma?</label><select id="aiTgt" onchange="$('aiNameBox').style.display=this.value===''?'':'none'"><option value="">➕ Nieuw aroma of additief</option>${inventory.map((it,i)=>`<option value="${i}"${findInv(ai._name)===it?' selected':''}>${esc(it.name)}</option>`).join('')}</select></div><div class="fg" id="aiNameBox" style="${findInv(ai._name)?'display:none':''}"><label>Naam voor het nieuwe item</label><input id="aiName" value="${esc(ai._name||'')}"></div>`+
 `<div class="it" style="display:block;margin-top:6px">`+(keys.map(k=>`<div class="sub" style="display:flex;justify-content:space-between;gap:8px;margin-top:3px"><span>${esc((ITFM[k]||[0,k])[1])}</span><b style="text-align:right">${esc(String(val(k,ai[k])).slice(0,60))}</b></div>`).join('')||'<div class="sub">Alleen een naam gevonden.</div>')+`</div><label class="sub" style="display:flex;gap:8px;align-items:center;margin-top:8px"><input type="checkbox" id="aiOw" style="width:auto"> Bestaande waarden overschrijven</label><button class="b1" style="margin-top:10px;width:100%" onclick="aiApply()">Toepassen</button>`}
function aiApply(){
 if(!ai)return;const tg=$('aiTgt').value;let it;
 undoPush('Aromagegevens toegepast');
 if(tg===''){const name=($('aiName').value||'').trim();if(!name)return toast('⚠️ Geef een naam op');it=findInv(name);if(!it){it={id:Date.now(),name,ml:0,size:0,price:0,wish:true};inventory.push(it)}}
 else it=inventory[+tg];
 const ow=$('aiOw').checked,fl=it.fl&&it.fl.length;
 Object.keys(ai).forEach(k=>{if(k[0]==='_'||(fl&&(k==='size'||k==='price')))return;if(ow||it[k]==null||it[k]===''||it[k]===0)it[k]=ai[k]});
 renderInventory();renderFlavors();dlFill();toast('📋 Gegevens toegepast op '+it.name);ai=null;$('aiIn').value='';$('aiOut').innerHTML=''}

/* --- CSV met alle velden --- */
function csvAll(){
 const cols=[['name','Naam'],...ITF.map(f=>[f[0],f[1]])],lab=(f,v)=>{if(f&&f[2]==='s'){const o=(itfOpts(f)||[]).find(x=>String(x[0])===String(v));return o?o[1]:v}return v};
 const rows=inventory.map(it=>cols.map(([k])=>{const v=k==='name'?it.name:it[k];return v==null?'':lab(ITFM[k],v)}));
 outFile('eliquid_alle_gegevens_'+new Date().toISOString().slice(0,10)+'.csv',new Blob(['﻿'+[cols.map(c=>c[1])].concat(rows).map(r=>r.map(csvEsc).join(';')).join('\r\n')],{type:'text/csv'}));toast('📄 '+rows.length+' rijen geëxporteerd')}
function csvParse(t){
 t=String(t||'').replace(/^﻿/,'').replace(/\r/g,'');const l0=t.split('\n')[0]||'',d=(l0.match(/;/g)||[]).length?';':(l0.match(/\t/g)||[]).length?'\t':',';
 const rows=[];let r=[],c='',q=false;
 for(let i=0;i<t.length;i++){const ch=t[i];
  if(q){if(ch==='"'){if(t[i+1]==='"'){c+='"';i++}else q=false}else c+=ch}
  else if(ch==='"')q=true;else if(ch===d){r.push(c);c=''}else if(ch==='\n'){r.push(c);rows.push(r);r=[];c=''}else c+=ch}
 if(c!==''||r.length){r.push(c);rows.push(r)}return rows.filter(x=>x.some(y=>String(y).trim()))}
const HALIAS={aroma:'name',naam:'name',name:'name',voorraad:'ml','voorraad ml':'ml','aanbevolen %':'rec','max %':'max','steep dagen':'steep','herbestel bij ml':'min','categorie':'cat','notitie':'note','prijs':'price','prijs flesje':'price'};
function csvMap(h){const m={};ITF.forEach(f=>{m[akey(f[1])]=f[0];m[akey(f[0])]=f[0]});Object.entries(HALIAS).forEach(([a,k])=>m[akey(a)]=k);m[akey('Naam')]='name';return m[akey(h)]||null}
function csvConv(k,v){const f=ITFM[k];v=String(v).trim();if(v==='')return undefined;
 if(f&&f[2]==='n'){const x=parseFloat(v.replace(',','.'));return isNaN(x)?undefined:x}
 if(f&&f[2]==='s'){const o=(itfOpts(f)||[]).find(x=>akey(x[1])===akey(v)||akey(x[0])===akey(v));if(o)return o[0];if(k==='kind'&&/add/i.test(v))return'add';return undefined}
 return v}
function csvIn(text){
 const rows=csvParse(text);if(rows.length<2){csvRows=null;$("csvPrev").innerHTML='<p class="note" style="margin-top:10px">Geen gegevens gevonden. De eerste regel moet de kolomnamen bevatten.</p>';return}
 const keys=rows[0].map(csvMap);if(!keys.includes('name')){csvRows=null;$("csvPrev").innerHTML='<p class="note" style="margin-top:10px">Ik mis een kolom "Naam" of "Aroma".</p>';return}
 csvRows=rows.slice(1).map(r=>{const o={};keys.forEach((k,i)=>{if(k&&k!=='name'||k==='name'){const v=csvConv(k,r[i]==null?'':r[i]);if(v!==undefined)o[k]=v}});return o}).filter(o=>o.name);
 const nw=csvRows.filter(o=>!findInv(o.name)).length,un=keys.filter((k,i)=>!k).length;
 $("csvPrev").innerHTML=`<div class="it" style="display:block;margin-top:10px"><div class="sub"><b>${csvRows.length}</b> rijen · ${nw} nieuw · ${csvRows.length-nw} bijwerken${un?' · '+un+' onbekende kolommen genegeerd':''}</div><label class="sub" style="display:flex;gap:8px;align-items:center;margin-top:6px"><input type="checkbox" id="csvOw" checked style="width:auto"> Bestaande waarden overschrijven</label><button class="b1" style="margin-top:8px;width:100%" onclick="csvApply()">Importeren</button></div>`}
function csvApply(){
 if(!csvRows||!csvRows.length)return;undoPush('CSV geïmporteerd');const ow=$('csvOw').checked;let nw=0,up=0;
 csvRows.forEach(o=>{let it=findInv(o.name);if(!it){it={id:Date.now()+nw+up,name:o.name,ml:0,size:0,price:0};inventory.push(it);nw++;if(!(o.ml>0))it.wish=true}else up++;
  const fl=it.fl&&it.fl.length;Object.keys(o).forEach(k=>{if(k==='name'||(fl&&(k==='ml'||k==='size'||k==='price')))return;if(ow||it[k]==null||it[k]===''||it[k]===0)it[k]=o[k]});
  if(it.kind==='add'&&!it.addType)it.addType=addGuess(it.name)||'overig';if(it.ml>0)delete it.wish});
 renderInventory();renderFlavors();dlFill();toast('📊 '+nw+' nieuw, '+up+' bijgewerkt');csvRows=null;$("csvPrev").innerHTML='';$('csvPaste').value=''}
function csvFileIn(e){const f=e.target.files[0];if(!f)return;const r=new FileReader();r.onload=()=>{$('csvPaste').value=r.result;csvIn(r.result)};r.readAsText(f);e.target.value=''}

var DILRX=/\s*\(?\b(\d+(?:[.,]\d+)?)\s*%\s*(?:in|solution in|opl(?:ossing)? in)\s+(pg|vg|water|ethanol|alcohol|pga)\b\)?/i;
const dilCar=c=>({pg:'PG',pga:'PG',vg:'VG',water:'H2O',ethanol:'ETOH',alcohol:'ETOH'})[String(c).toLowerCase()]||'';
/* --- filters, vandaag --- */
function kindChips(){const n=k=>inventory.filter(i=>k==='add'?i.kind==='add':i.kind!=='add').length;return`<span class="chip${invKind===''?' on':''}" onclick="setKind('')">Alles</span><span class="chip${invKind==='aroma'?' on':''}" onclick="setKind('aroma')">🍓 Aroma's (${n('aroma')})</span><span class="chip${invKind==='add'?' on':''}" onclick="setKind('add')">🧂 Additieven (${n('add')})</span>`}
function setKind(k){invKind=k;renderInventory()}
inventory.forEach(it=>{if(it.kind===undefined){const t=addGuess(it.name);if(t){it.kind='add';it.addType=t}}});
const SETK=['vape_cfg','vape_cgoal','vape_cig','vape_res','vape_radT','vape_tagsel','vape_taste','vape_dpm','vape_bkint','vape_shipfree','vape_podlead','vape_dgoal','vape_fillauto','vape_ntf','vape_ntquiet'];
function backupSettings(){const o={};SETK.forEach(k=>{let v=null;try{const r=localStorage.getItem(k);if(r!==null)v=JSON.parse(r)}catch{}if(v!==null&&v!==undefined)o[k]=v});if(o.vape_cfg)o.vape_cfg={...o.vape_cfg,key:'',ok:false};return o}
function restoreSettings(s){let n=0;SETK.forEach(k=>{if(!(k in s)||s[k]===null)return;let v=s[k];if(k==='vape_cfg'&&v&&typeof v==='object'){const cur=load('vape_cfg',{});v={...v,key:cur.key||'',ok:!!cur.ok}}store(k,v);n++});return n>0}
function exportBackup(){markBackup();outFile(`vape_lab_backup_${new Date().toISOString().slice(0,10)}.json`,new Blob([JSON.stringify({inventory,steepBatches:steep,savedRecipes:saved,mixLog:log,prices:price,bases,liquids,bottles,devices:devs,podinv,gear,setups,disp,dispu,settings:backupSettings(),badges:badgeSt,counters:cnt,meas,version:'5.5',exportDate:new Date().toISOString()},null,2)],{type:'application/json'}))}
function importBackup(e){const f=e.target.files[0];if(!f)return;const r=new FileReader();r.onload=()=>{try{const d=JSON.parse(r.result);['inventory','steepBatches','savedRecipes','mixLog','bases','liquids','bottles','devices','podinv','gear','setups','disp','dispu','meas'].forEach(k=>{if(Array.isArray(d[k]))d[k]=d[k].filter(x=>x&&typeof x==='object')});if(Array.isArray(d.liquids))d.liquids=d.liquids.map(l=>({name:'Liquid',ml:0,nic:0,vg:50,nt:'freebase',...l,flavors:Array.isArray(l.flavors)?l.flavors:[]}));undoPush('Backup geïmporteerd');if(Array.isArray(d.inventory))inventory=d.inventory;if(Array.isArray(d.steepBatches))steep=d.steepBatches;if(Array.isArray(d.savedRecipes))saved=d.savedRecipes;if(d.badges&&typeof d.badges==='object'){Object.assign(badgeSt,d.badges);store('vape_badges',badgeSt)}if(d.counters&&typeof d.counters==='object'){Object.assign(cnt,d.counters);store('vape_cnt',cnt)}if(Array.isArray(d.meas)){meas.length=0;meas.push(...d.meas);store('vape_meas',meas)}if(Array.isArray(d.devices)){devs=d.devices;store('vape_devs',devs);renderDev()}if(Array.isArray(d.podinv)){podinv=d.podinv;store('vape_podinv',podinv)}if(Array.isArray(d.gear)){gear=d.gear;gzMig();store('vape_gear',gear)}if(Array.isArray(d.setups)){setups=d.setups;store('vape_setups',setups)}if(Array.isArray(d.disp)){disp=d.disp;store('vape_disp',disp)}if(Array.isArray(d.dispu)){dispu=d.dispu;store('vape_dispu',dispu)}if(Array.isArray(d.bottles)){bottles=d.bottles;store('vape_bottles',bottles);renderBottle()}if(Array.isArray(d.liquids)){liquids=d.liquids;store('vape_liquids',liquids);renderLiquids();renderBlend()}if(Array.isArray(d.bases)){bases=d.bases;store('vape_bases',bases);renderBases()}if(d.prices){Object.assign(price,d.prices);store('vape_prices',price);initCfg()}if(Array.isArray(d.mixLog)){log=d.mixLog;store('vape_log',log);renderLog()}let rs=false;if(d.settings&&typeof d.settings==='object')rs=restoreSettings(d.settings);store('vape_saved_recipes',saved);renderInventory();renderSteep();renderSaved();renderFlavors();toast('✅ Backup geïmporteerd'+(rs?' · instellingen worden herladen':''));if(rs)setTimeout(()=>location.reload(),1200)}catch{toast('❌ Ongeldig JSON-bestand')}};r.readAsText(f)}

renderFlavors();renderInventory();renderSteep();renderSaved();renderSuggestions();try{navigator.storage?.persist?.()}catch{}renderLiquids();renderBlend();renderBottle();renderBases();calcCorrection();initCfg();renderLog();checkBadges(true);drawRadar();renderMtl();renderCalcBottle();renderUse();
/* PWA-updates: zoek bij start en bij terugkeren naar de app, toon een balk als er iets nieuws klaarstaat */
let swReg=null,swReload=false;
function updBar(){const b=$('bkBar');if(!b)return;b.innerHTML='<span style="flex:1">🔄 Nieuwe versie van de app beschikbaar.</span><button class="b1 sm" onclick="updApply()">Vernieuwen</button><button class="x" onclick="this.parentNode.style.display=\'none\'">✕</button>';b.style.display='flex'}
function updApply(){swReload=true;if(swReg&&swReg.waiting)swReg.waiting.postMessage('skip');else location.reload()}
async function updCheck(manual){if(!swReg){if(manual)toast('Updates werken alleen in de geïnstalleerde app');return}
 try{await swReg.update();if(manual){setTimeout(()=>{if(!(swReg.waiting||swReg.installing))toast('✅ Je hebt de nieuwste versie')},1500)}}catch{if(manual)toast('Geen verbinding om te controleren')}}
if('serviceWorker' in navigator&&location.protocol!=='file:'){
 window.addEventListener('load',()=>navigator.serviceWorker.register('sw.js',{updateViaCache:'none'}).then(r=>{swReg=r;
  if(r.waiting&&navigator.serviceWorker.controller)updBar();
  r.addEventListener('updatefound',()=>{const w=r.installing;if(w)w.addEventListener('statechange',()=>{if(w.state==='installed'&&navigator.serviceWorker.controller)updBar()})});
  updCheck(false)}).catch(()=>{}));
 navigator.serviceWorker.addEventListener('controllerchange',()=>{if(swReload)location.reload()});
 document.addEventListener('visibilitychange',()=>{if(!document.hidden)updCheck(false)});
 setInterval(()=>updCheck(false),60*60000)}

