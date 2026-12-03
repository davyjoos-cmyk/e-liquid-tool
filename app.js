
const $=id=>document.getElementById(id);
const esc=s=>String(s??'').replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
const num=(id,d=0)=>{const v=parseFloat($(id).value);return isNaN(v)?d:v};
const today=()=>new Date().toLocaleDateString('nl-BE');
const load=(k,d)=>{try{return JSON.parse(localStorage.getItem(k))||d}catch{return d}};
let chgT=0;const CHGK=['vape_disp','vape_dispu','vape_setups','vape_gear','vape_inv_master','vape_steep_master','vape_saved_recipes','vape_log','vape_liquids','vape_bases','vape_bottles','vape_devs','vape_prices'];
let fullT=0;const store=(k,v)=>{try{localStorage.setItem(k,JSON.stringify(v));if(CHGK.includes(k)&&Date.now()-chgT>60000){chgT=Date.now();localStorage.setItem('vape_chg',String((+localStorage.getItem('vape_chg')||0)+1))}}catch{if(Date.now()-fullT>8000){fullT=Date.now();try{toast('⚠️ Opslag vol: wijziging NIET bewaard. Maak een backup en ruim op.')}catch{}}}};
let tt;const toast=m=>{if(typeof humErr==='function')m=humErr(m);const t=$('toast');t.textContent=m;t.classList.add('on');clearTimeout(tt);tt=setTimeout(()=>t.classList.remove('on'),2800)};
const copy=async(t,m)=>{try{await navigator.clipboard.writeText(t);toast(m)}catch{toast('⚠️ Kopiëren niet mogelijk in deze omgeving')}};
const D={NIC:1.1,FL:1.04,VG:1.26,PG:1.036},P={fl:.25};

let nicType='freebase',flavors=[{name:'Capella - Sweet Strawberry',pct:6},{name:'TPA - Bavarian Cream',pct:3}];
let inventory=load('vape_inv_master',[{id:1,name:'Capella - Sweet Strawberry',ml:30,rec:6,max:10,steep:5,base:'PG'},{id:2,name:'TPA - Bavarian Cream',ml:4,rec:3,max:5,steep:10,base:'PG'},{id:3,name:'Inawera - Custard',ml:50,rec:4,max:8,steep:14,base:'PG'},{id:4,name:'TPA - Peppermint',ml:15,rec:2,max:4,steep:3,base:'PG'}]);
let steep=load('vape_steep_master',[{id:1,name:'Vanilla Strawberry Custard',date:today(),start:Date.now()-5*864e5,days:14,rating:5,notes:'Heerlijk romig!'}]);
let saved=load('vape_saved_recipes',[{id:1,name:'Strawberry Bavarian Custard',targetMl:60,targetNic:3,targetVg:70,nicType:'freebase',flavors:[{name:'Capella - Sweet Strawberry',pct:6},{name:'TPA - Bavarian Cream',pct:3}]}]);
const presets=[
 {name:'Vanilla Strawberry Custard',required:['Capella - Sweet Strawberry','TPA - Bavarian Cream'],flavors:[{name:'Capella - Sweet Strawberry',pct:6},{name:'TPA - Bavarian Cream',pct:4},{name:'Inawera - Custard',pct:2}]},
 {name:'Peppermint Breeze',required:['TPA - Peppermint'],flavors:[{name:'TPA - Peppermint',pct:5}]}];

const TABS=[['calc','🧪','Mixen'],['saved','📖','Recepten'],['inv','📦','Voorraad'],['liq','🍶','Liquids'],['today','📅','Vandaag'],['insights','💡','Inzichten'],['rep','🖨️','Rapport']];
$('nav').innerHTML=TABS.map(([id,i,l],n)=>`<button data-tab="${id}" class="${n?'':'on'}"><i>${i}</i>${l}</button>`).join('');
$('nav').onclick=e=>{const b=e.target.closest('button');if(b)switchTab(b.dataset.tab,1)};
const R={bkp:()=>{try{bkInfo()}catch{}try{apkRender()}catch{}},gear:()=>{gzFormUI();gzRender();dpRender();try{bcInit()}catch{}try{csRender();cdRender();tfRender()}catch{}},fles:()=>renderBottle(),liq:()=>{try{pkRender()}catch{}try{lvRender();spRender()}catch{}renderLiquids();renderSteep();renderBottle()},calc:()=>calcCorrection(),today:()=>{try{fuRender();podRender()}catch{}try{mtRender();hmRender()}catch{}renderToday();try{smRender()}catch{}renderDash();checkBadges()},dash:()=>{try{bkInfo()}catch{}try{apkRender()}catch{}try{wvRender();fcRender();tmRender()}catch{}renderDash();renderBadges();checkBadges();renderToday();renderLog()},suggest:()=>{try{gRender();spfRender()}catch{}try{dsRender()}catch{}nRender();renderTaste();renderSuggestions();renderMatcher();renderCook();renderMyTaste();renderBuy();ingFill();renderInvMap()},inv:()=>{try{gBulkInfo();shopRender();laInit()}catch{}try{pwRender()}catch{}try{akInit();rmCalc();rmMix();dnLoad();adCalc();lrRender()}catch{}},saved:()=>{try{wlRender();fxInit();cbInit();cbRun();tpInit();vsInit()}catch{}try{lbInit();rsInit()}catch{}try{shRender()}catch{}renderSaved();renderCmp();updateLabel()},label:()=>{updateLabel();autoAI()},correct:()=>calcCorrection(),steep:()=>renderSteep()};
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
 const flVg=flavors.reduce((a,f)=>a+aVg(f.name)*Math.max(0,+f.pct||0),0)*ml/100,flW=flavors.reduce((a,f)=>a+aW(f.name)*Math.max(0,+f.pct||0),0)*ml/100,vN=(ml-flW)*vg/100-nVg-flVg-blVg,pN=(ml-flW)*pg/100-nPg-(flMl-flVg-flW)-(bMl-blVg);
 const px=bases.find(b=>b.kind==='mix'&&String(b.id)===$('mixSel').value),r=px?(px.vg||0)/100:0;let mixMl=0,capped=false;
 if(px){const nv=Math.max(vN,0),np=Math.max(pN,0),x=r>=1?nv:r<=0?np:Math.min(nv/r,np/(1-r));mixMl=Math.min(x,px.ml);capped=x>px.ml+.05}
 return{oor,ml,nic,vg,pg,bm,nicMl,flPct,flMl,vN,pN,bMl,blNic,bCost,mixMl,capped,mixVgPct:px?px.vg:0,vgMl:Math.max(0,vN-mixMl*r),pgMl:Math.max(0,pN-mixMl*(1-r))};
}
let raf=0;function calculate(){cancelAnimationFrame(raf);raf=requestAnimationFrame(calcNow)}
function calcNow(){$('vgSlider').value=num('targetVg');
 const c=calc();$('ratio').textContent=`${c.vg}VG / ${c.pg}PG`;
 let cost=c.nicMl*price.nic/10+c.vgMl*price.vg/1000+c.pgMl*price.pg/1000+c.mixMl*(c.mixVgPct/100*price.vg+(1-c.mixVgPct/100)*price.pg)/1000+c.bCost;
 flavors.forEach(f=>{const L=findInv(f.name);cost+=c.ml*Math.max(0,+f.pct||0)/100*(L&&L.price&&L.size?L.price/L.size:P.fl)});
 const it=blend.filter(x=>x.ml>0&&liq(x.id)).map(x=>{const L=liq(x.id),v=L.vg/100;return['var(--pk)',`🍶 ${esc(L.name)}`,x.ml,D.VG*v+D.PG*(1-v)]});if(c.nicMl>0){if(c.nm)c.nm.forEach(p=>it.push(['var(--pu)',`Nic ${p.t==='salts'?'Salt':'Freebase'} ${p.mg}mg · ${(p.ml/10).toFixed(1)}×10ml`,p.ml,D.NIC]));else it.push(['var(--pu)',`Nic ${nicType==='salts'?'Salt':'Freebase'} ${c.bm}mg · ${(c.nicMl/10).toFixed(1)}×10ml`,c.nicMl,D.NIC])}
 flavors.forEach(f=>it.push(['var(--am)',`${esc(f.name||'Aroma')} (${f.pct}%${' · '+flDr(f)+' dr'}${aVg(f.name)>=1?' · VG':aVg(f.name)>0?' · '+Math.round(aVg(f.name)*100)+'% VG':''})`,c.ml*Math.max(0,+f.pct||0)/100,(+(findInv(f.name)||{}).dens>0?+findInv(f.name).dens:D.FL)]));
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
 let rsE=false;{const g=steepGuess();if(g>rs){rs=g;rsE=true}}recSteep=rs;
 if(rs)w.push(['i',`⏳ ${rsE?'Geschatte':'Aanbevolen'} steep: ${rs} dagen${rsE?' (op smaakcategorie)':''} (tik om te gebruiken)`]);
 try{recCheck(curRecipe(),1).forEach(x=>w.push([x.l==='e'?'e':'',x.t]))}catch{}
 const nbS=bases.find(b=>b.kind==='nic'&&String(b.id)===$('nicSel').value);{const n1=c.nm?c.nm[0].ml:c.nicMl;if(nbS&&n1>nbS.ml)w.push(['e',`${esc(nbS.name)}: voorraad ${nbS.ml} ml, nodig ${n1.toFixed(1)} ml.`])}
 [['vg',c.vgMl,'VG'],['pg',c.pgMl,'PG']].forEach(([k,v,l])=>{const t=bases.filter(b=>b.kind===k).reduce((a,b)=>a+b.ml,0);if(bases.some(b=>b.kind===k)&&v>t)w.push(['e',`${l}-voorraad onvoldoende: nodig ${v.toFixed(1)} ml, beschikbaar ${t.toFixed(0)} ml.`])});
 if(c.capped)w.push(['i','ℹ️ De voorgemengde base is op: de rest wordt aangevuld met pure VG/PG.']);try{vgChk(c,w)}catch{}
 blend.forEach(x=>{const L=liq(x.id);if(L&&x.ml>L.ml)w.push(['e',`${esc(L.name)}: voorraad ${L.ml} ml, nodig ${x.ml} ml.`])});
 if(c.bMl>c.ml+.01)w.push(['e',`De liquids (${c.bMl.toFixed(1)} ml) zijn meer dan het batchvolume (${c.ml} ml).`]);
 if(c.blNic>c.ml*c.nic+.01)w.push(['e',`De gebruikte liquids bevatten al meer nicotine dan het doel: minstens ${(c.blNic/c.ml).toFixed(2)} mg/ml.`]);
 if(blend.some(x=>liq(x.id)&&x.ml>0)){const pr=aromaProfile();if(pr.length)w.push(['i',`🍓 Resulterend aromaprofiel: ${pr.map(f=>`${esc(f.name)} ${f.pct}%`).join(' · ')}`])}
 $('calcWarn').innerHTML=w.map(x=>`<div class="${x[0]}"${x[0]==='i'?' onclick="useSteep()" style="cursor:pointer"':''}>${x[0]==='i'?'':'⚠️ '}${x[1]}</div>`).join('');
 updateLabel();
}
function roundShots(){const n=num('targetNic'),bm=num('nicBaseMg',20)||20,ml=num('targetMl',60);if(n<=0)return toast('⚠️ Voer eerst nicotine in');const s=Math.max(1,Math.round(ml*n/bm/10)),m=Math.round(s*10*bm/n);$('targetMl').value=m;calculate();toast(`🎯 ${m} ml = ${s} volle shot(s)`)}
function copySheet(){const c=calc();let t=`${$('recipeName').value}\n${c.ml}ml · ${c.vg}VG/${c.pg}PG · ${c.nic}mg ${nicType}\n\n`;if(c.nic>0){if(c.nm)c.nm.forEach(p=>t+=`Nic ${p.t==='salts'?'salt':'freebase'} ${p.mg} mg/ml: ${p.ml.toFixed(2)} ml\n`);else t+=`Nic: ${c.nicMl.toFixed(2)} ml\n`}flavors.forEach(f=>t+=`${f.name}: ${(c.ml*f.pct/100).toFixed(2)} ml\n`);if(c.mixMl>0)t+=`Premix ${c.mixVgPct}VG/${100-c.mixVgPct}PG: ${c.mixMl.toFixed(2)} ml\n`;t+=`VG: ${c.vgMl.toFixed(2)} ml (${(c.vgMl*D.VG).toFixed(2)} g)\nPG: ${c.pgMl.toFixed(2)} ml (${(c.pgMl*D.PG).toFixed(2)} g)`;copy(t,'📋 Mixlijst gekopieerd')}

const curRecipe=()=>({id:Date.now(),name:$('recipeName').value||'Mijn Recept',targetMl:num('targetMl',60),targetNic:num('targetNic',3),targetVg:num('targetVg',70),nicType,dev:recDev.id,watt:recDev.w,flavors:structuredClone(flavors),blend:structuredClone(blend),...(typeof NB2!=='undefined'&&NB2.on?{nb2:{mg1:NB2.mg1,vg1:NB2.vg1,t2:NB2.t2,mg2:NB2.mg2,vg2:NB2.vg2,share:NB2.share}}:{})});
const saveRecipe=()=>{const r={...curRecipe(),...(recMeta||{})};saved.push(r);store('vape_saved_recipes',saved);toast(`✅ "${r.name}" opgeslagen`);checkBadges();try{const k=recCheck(r);if(k.length)setTimeout(()=>toast('⚠️ '+k.length+' opmerking(en): '+k[0].t.replace(/<[^>]*>/g,'').slice(0,80)),1900)}catch{}};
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
  return`<div class="it" style="flex-direction:column;align-items:stretch;gap:8px"><div style="display:flex;gap:8px 12px;align-items:center;flex-wrap:wrap">
  <div class="ring" style="background:conic-gradient(${done?'var(--ok)':'var(--ac)'} ${p}%,var(--bd) 0)"><span>${done?'✓':left+'d'}</span></div>
  <div style="flex:1;min-width:120px"><b style="font-size:.86rem">${esc(b.name)}</b><div class="sub">Start ${esc(b.date)} · ${b.days} dagen · ${done?'klaar om te vapen!':left+' dagen te gaan'}</div><input type="date" class="dqi" title="Startdatum aanpassen" value="${dqD(b.start||b.id)}" max="${dqMax()}" onchange="stDate(${i},this.value)"></div><button class="b2 sm" onclick="tsTog(${i})" title="Proefkaart">📝</button><button class="b2 sm" onclick="stGrTog(${i})" title="Steep-verloop">📈</button><button class="b2 sm" onclick="tmTog(${i})" title="Proefmoment">🥄</button><button class="b2 sm" onclick="icsOne(${i})" title="In agenda">📅</button><button class="x" onclick="rmSteep(${i})">✕</button></div>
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
 const nb=bases.find(b=>b.kind==='nic'&&String(b.id)===$('nicSel').value);if(nb)p.push(`nic ${Math.max(0,nb.ml-(c.nm?c.nm[0].ml:c.nicMl)).toFixed(0)} ml`);
 $('afterMix').innerHTML=p.length?`🧴 Voorraad na dit mengsel: ${p.join(' · ')}`:''}
function takeKind(kind,ml,label,miss){
 if(!bases.some(x=>x.kind===kind))return;let need=ml;
 for(const b of bases.filter(x=>x.kind===kind&&x.ml>0)){const t=Math.min(b.ml,need);b.ml=+(b.ml-t).toFixed(2);need-=t;if(need<=1e-9)break}
 if(need>.05)miss.push(`${label} (${need.toFixed(1)} ml tekort)`)}
function useBases(miss,ov){blend.forEach(x=>{const L=liq(x.id),q=ov&&ov.liq&&ov.liq[x.id]!=null?ov.liq[x.id]:x.ml;if(!L||!(q>0))return;if(L.ml<q)miss.push(`${L.name} (${(q-L.ml).toFixed(1)} ml tekort)`);L.ml=Math.max(0,+(L.ml-q).toFixed(2))});store('vape_liquids',liquids);
 const c=calc(),nb=bases.find(b=>b.kind==='nic'&&String(b.id)===$('nicSel').value),px=bases.find(b=>b.kind==='mix'&&String(b.id)===$('mixSel').value);if(ov){c.nicMl=ov.nic;c.mixMl=ov.mix;c.vgMl=ov.vg;c.pgMl=ov.pg}
 if(c.nicMl>0){const n1=c.nm?c.nicMl*c.nm[0].ml/(c.nm[0].ml+c.nm[1].ml):c.nicMl,n2=c.nicMl-n1;if(nb&&n1>0){const t=Math.min(nb.ml,n1);nb.ml=+(nb.ml-t).toFixed(2);if(n1-t>.05)miss.push(`${nb.name} (${(n1-t).toFixed(1)} ml tekort)`)}const nb2s=c.nm&&bases.find(b=>b.kind==='nic'&&String(b.id)===($('nicSel2')||{}).value);if(nb2s&&n2>0){const t=Math.min(nb2s.ml,n2);nb2s.ml=+(nb2s.ml-t).toFixed(2);if(n2-t>.05)miss.push(`${nb2s.name} (${(n2-t).toFixed(1)} ml tekort)`)}}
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
 const a=document.createElement('a');a.href=URL.createObjectURL(blob);a.download=name;document.body.appendChild(a);a.click();setTimeout(()=>{a.remove();URL.revokeObjectURL(a.href)},1500);try{toast('📂 '+name+' wordt bewaard in je map Downloads. Zie je niets, controleer dan de downloadmelding van je browser.')}catch(e){}}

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
 if(c.nicMl>0){if(c.nm)c.nm.forEach(p=>o.push({k:'nic',vgf:p.vg/100,mg:p.mg,col:'var(--pu)',name:`Nicotine ${p.t==='salts'?'Salt':'Freebase'} ${p.mg} mg`,ml:p.ml,d:D.NIC}));else o.push({k:'nic',vgf:bv,mg:c.bm,col:'var(--pu)',name:`Nicotine ${nicType==='salts'?'Salt':'Freebase'} ${c.bm} mg`,ml:c.nicMl,d:D.NIC})}
 flavors.forEach(f=>{const m=c.ml*(+f.pct||0)/100;if(m>0)o.push({k:'aroma',nm:f.name||'',vgf:aVg(f.name),col:'var(--am)',name:f.name||'Aroma',ml:m,d:(+(findInv(f.name)||{}).dens>0?+findInv(f.name).dens:D.FL)})});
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
 if($('tab-insights').classList.contains('on'))renderBadges()}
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
 const tot=all.reduce((a,f)=>a+f.pct,0),ml=c.ml,bm=c.bm,bv=num('nicBaseVg'),nicMl=ml*nic/bm,nVg=nicMl*bv/100,nPg=nicMl-nVg,flMl=ml*tot/100,flVg=all.reduce((a,f)=>a+aVg(f.name)*f.pct,0)*ml/100;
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
 const due=steep.filter(b=>!b.notified&&tasteAt(b)<=Date.now());if(!due.length)return;
 due.forEach(b=>b.notified=true);store('vape_steep_master',steep);
 const nm=due.map(b=>b.name).join(', ');toast('⏳ Klaar om te proeven: '+nm);try{navigator.vibrate?.([120,60,120])}catch{}
 try{if('Notification' in window&&Notification.permission==='granted'){const t='⏳ Steep klaar',o={body:nm,tag:'steep'},p=navigator.serviceWorker&&navigator.serviceWorker.getRegistration?navigator.serviceWorker.getRegistration():null;(p?p.then(r=>r?r.showNotification(t,o):new Notification(t,o)):Promise.resolve(new Notification(t,o))).catch(()=>{})}}catch{}
 if($('tab-liq')&&$('tab-liq').classList.contains('on')&&liqSecCur==='steep')renderSteep()}
setTimeout(steepCheck,1500);(window.TK=window.TK||[]).push(steepCheck);document.addEventListener('visibilitychange',()=>{if(!document.hidden)steepCheck()});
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
 if(typeof NAT!=='undefined'&&NAT.ok){return natScanCode(c=>scanDone(c))}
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
 try{rpSnap(label,/import|backup|verwijder|wis|herstel|bulk|samenvoeg|leeg/i.test(String(label)))}catch{}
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
 $('chkOv').innerHTML=`<div style="max-width:560px;width:100%;margin:0 auto;display:flex;flex-direction:column;gap:10px;min-height:0;flex:1"><div style="display:flex;align-items:center;gap:10px"><button class="x" onclick="ckClose()" aria-label="Sluiten">✕</button><b style="flex:1">📋 Mixlijst · ${n}/${st.length}</b><div class="tg"><button class="${CK.u==='ml'?'fb':''}" onclick="ckUnit('ml')">ml</button><button class="${CK.u==='g'?'salt':''}" onclick="ckUnit('g')">gram</button><button class="${CK.u==='d'?'salt':''}" onclick="ckUnit('d')">💧</button></div></div><div class="sub">${esc($('recipeName').value)} · ${c.ml} ml · ${c.vg}VG/${c.pg}PG · ${c.nic} mg/ml · scherm blijft aan</div><div style="height:6px;border-radius:4px;background:var(--bd)"><i style="display:block;height:100%;width:${(n/Math.max(1,st.length)*100).toFixed(0)}%;background:var(--ok);border-radius:4px"></i></div><div style="overflow:auto;flex:1;display:flex;flex-direction:column;gap:8px">${st.map((x,i)=>`<label class="it" style="cursor:pointer;gap:12px;${CK.d[i]?'opacity:.5;text-decoration:line-through':''}"><input type="checkbox" ${CK.d[i]?'checked':''} onchange="ckTog(${i},this.checked)" style="width:26px;height:26px;flex:none"><span style="flex:1;min-width:0;color:${x.col}"><b>${esc(x.name)}</b></span><span style="text-align:right;white-space:nowrap"><b style="font-size:1.05rem">${fmt(x)}</b><div class="sub" style="font-size:.7rem">fles leest ${ckCum(i)}</div></span></label>`).join('')}</div>${n===st.length&&st.length?`<button class="b1" onclick="ckFinish()">📉 Trek voorraad af &amp; sla batch op</button>`:''}</div>`}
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
  try{window._gFix=0;const j=gJson(t);close();if(window._gFix)toast('⚠️ Antwoord leek afgekapt: ik heb het hersteld, het laatste onderdeel kan ontbreken');res(j)}catch(x){$('gDe').textContent='Dit antwoord kon ik niet lezen ('+String(x&&x.message||x).slice(0,90)+'). Vraag Gemini om alleen de JSON te geven en plak opnieuw.'}}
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
async function gFill(idx){const items=idx.map(i=>inventory[i]).filter(Boolean).slice(0,GN());if(!items.length)return toast('Kies eerst een aroma');
 try{toast('⏳ Gemini zoekt gegevens…');const names=items.map(x=>x.name),cats=CATS.map(c=>c[0]);
  const j=await gText(`Geef bekende gegevens over deze e-liquid aroma's: ${JSON.stringify(names)}.\nGeef JSON: een object met per exacte naam een object met (laat een veld weg of null als je het niet zeker weet): "brand" (merk), "recLo" (aanbevolen vanaf %), "rec" (aanbevolen tot %), "max" (maximum %), "steep" (dagen), "use" ("MTL"|"DTL"|"beide"), "carrier" ("PG"|"VG"|"ETOH"|"H2O"|"TRI"|"PUUR"), "dk" ("vrij"|"bevat"), "cat" (een van ${JSON.stringify(cats)}), "desc" (smaakbeschrijving, max 15 woorden), "pair" (past goed bij, kort), "avoid" (liever niet met, kort). Verzin niets: onbekend = weglaten. Geen uitleg, houd elke tekst kort.`,{json:true,t:.1});
  let n=0,f=0;gTrim(j,items,it=>it.name,it=>gTried.delete(it.id||it.name));items.forEach(it=>{const d=j&&j[it.name];if(!d||typeof d!=='object')return;let ch=0;const num=(k,a,b)=>{if(it[k]!=null&&it[k]!==''&&it[k]!==0)return;const v=gClamp(d[k],a,b);if(v!=null&&v>0){it[k]=v;ch++}},txt=(k,ok)=>{if(it[k]!=null&&it[k]!=='')return;const v=String(d[k]==null?'':d[k]).trim();if(v&&(!ok||ok.includes(v))){it[k]=v.slice(0,200);ch++}};
   num('recLo',0,30);num('rec',0,30);num('max',0,30);num('steep',0,120);txt('use',['MTL','DTL','beide']);txt('carrier',['PG','VG','ETOH','H2O','TRI','PUUR']);txt('dk',['vrij','bevat']);txt('cat',cats);txt('brand');txt('desc');txt('pair');txt('avoid');
   if(ch){it.ai=true;n++;f+=ch}});
  store('vape_inv_master',inventory);renderInventory();toast((n?'✅ '+f+' lege velden ingevuld bij '+n+' aroma\'s (AI-schatting, controleer)':'Gemini had geen extra gegevens')+gMissTxt())}catch(e){toast('⚠️ '+e.message)}}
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
function bkInfo(){try{abRender()}catch{}const e=$('bkInfo');if(!e)return;const t=load('vape_lastbackup',0);e.textContent=t?'Laatste back-up: '+new Date(t).toLocaleDateString('nl-BE',{day:'numeric',month:'long'})+' ('+Math.floor((Date.now()-t)/864e5)+' dagen geleden)':'Nog geen back-up gemaakt.';const s=$('bkInt');if(s)s.value=String(bkDays())}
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
  return`<div class="it" style="display:block;margin-bottom:8px"><div style="display:flex;justify-content:space-between;gap:8px"><b style="font-size:.86rem">🛒 ${esc(s)}</b><span class="sub">${L.length}× · ca. €${tot.toFixed(2)}</span></div>${L.map(x=>`<div class="sub">${esc(x.name)}${x.wish?' (verlanglijst)':' · nog '+(+x.ml||0)+' ml'}${+x.price?' · €'+(+x.price).toFixed(2):''}</div>`).join('')}<div style="display:flex;gap:6px;align-items:center;margin-top:6px;flex-wrap:wrap"><input type="number" step="0.01" placeholder="gratis verzending vanaf €" value="${fr||''}" onchange="shopFree(${JSON.stringify(s).replace(/"/g,'&quot;')},this.value);shopRender()" style="flex:1;min-width:140px">${left==null?'':`<span class="sub" style="color:${left?'var(--am)':'var(--ok)'}">${left?'nog €'+left.toFixed(2)+' voor gratis verzending':'✅ gratis verzending'}</span>`}</div>${shipTip(s,L,left)}<button class="b2 sm" style="margin-top:6px" onclick="shopCopy(${si})">📋 Kopieer lijst</button></div>`}).join('');window._SHOPG=Object.keys(G).sort().map(s=>[s,G[s]])}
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
 $('lvGt').style.display=m==='g'?'':'none';$('lvCp').style.display=m==='pct'||m==='mm'?'':'none';$('lvHt').style.display=m==='mm'?'':'none';{const g=$('lvBg');if(g){g.style.display=m==='pct'||m==='mm'?'':'none';lvBtFill();if(me.bt&&[...$('lvBt').options].some(o=>o.value===me.bt))$('lvBt').value=me.bt}}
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
 if(r.err)return toast('⚠️ '+r.err);const ml=+r.ml.toFixed(1);undoPush('Niveau gemeten');if(m==='pct'||m==='mm'){l.meas=l.meas||{};l.meas.bt=($('lvBt')||{}).value||''}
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
 <div style="display:flex;gap:6px;margin-top:8px;flex-wrap:wrap">${podTypeSel(d)}${p?`<select id="pr-${d.id}" style="flex:1;min-width:130px"><option value="op">Op / einde levensduur</option><option value="smaak">Smaak weg</option><option value="lek">Lekt</option><option value="droog">Droge trek / verbrand</option><option value="preventief">Preventief</option><option value="anders">Anders</option></select><button class="b1 sm big" onclick="podSwap('${d.id}')">🔄 Pod vervangen</button>`:`<button class="b1 sm big" style="flex:1" onclick="podSwap('${d.id}')">▶️ Start pod-teller</button>`}${(d.pods||[]).length?`<button class="b2 sm" onclick="podUndo('${d.id}')">↩️ Laatste terug</button>`:''}</div>${pfSetBlock(d)}</div>`}).join('');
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
 <div class="g2" style="margin-top:8px"><div class="fg"><label>Podtype</label><select onchange="pfSet('${d.id}','podType',this.value)">${opt}</select></div><div class="fg"><label>ml per vulling</label><input type="number" min="0.1" step="0.1" value="${ml}" onchange="pfSet('${d.id}','fillMl',this.value)"></div></div>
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
 <div class="sub">${used.length?'Gebruikt in: '+esc(used.join(', ')):'Nog aan geen toestel gekoppeld'}${dl?' · reikt nog ca. '+Math.round(dl)+' dagen':''}</div>${piLinkHTML(x)}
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
 window._ntItems=items;try{natSync()}catch{}const c=await caches.open('eliquid-alerts');await c.put('snap',new Response(JSON.stringify({on:ntOn()?1:0,quiet:lsNum('vape_ntquiet',1),items})))}catch{}}
async function ntPeriodic(){try{const reg=await navigator.serviceWorker?.ready;if(reg&&reg.periodicSync){const st=await navigator.permissions.query({name:'periodic-background-sync'});if(st.state==='granted')await reg.periodicSync.register('eliquid-alerts',{minInterval:12*36e5})}}catch{}}
function ntUI(){const sup=ntSup(),on=ntOn(),den=sup&&Notification.permission==='denied';
 return`<div style="margin-top:10px;border-top:1px solid var(--bd);padding-top:8px"><b style="font-size:.84rem">🔔 Meldingen</b><div class="sub" style="margin-top:4px">${!sup?'Niet beschikbaar in deze weergave. Open de geïnstalleerde app (https).':den?'Geblokkeerd in je browser. Sta meldingen toe in de site-instellingen.':on?'Aan: pod bijna op of vervangen, voorraad laag en dagdoel overschreden.':'Uit. Je krijgt een melding bij pod bijna op of vervangen, lage voorraad en overschreden dagdoel.'}</div>
 ${sup&&!den?`<div style="display:flex;gap:6px;margin-top:6px"><button class="${on?'b2':'b1'} sm" onclick="${on?'ntOff()':'ntEnable()'}">${on?'🔕 Uitzetten':'🔔 Aanzetten'}</button>${on?`<button class="b2 sm" onclick="ntCheck().then(n=>toast(n?'🔔 '+n+' melding'+(n>1?'en':'')+' verstuurd':'Niets nieuws om te melden'))">Test nu</button>`:''}</div><label style="display:flex;gap:8px;align-items:center;margin-top:6px;font-size:.8rem"><input type="checkbox" class="cbx" ${lsNum('vape_ntquiet',1)?'checked':''} onchange="pfCfg('vape_ntquiet',this.checked?1:0)"> Geen meldingen tussen 23u en 8u</label>`:''}
 <div class="sub" style="margin-top:6px">Meldingen komen terwijl de app open staat of op de achtergrond draait. Is de app helemaal gesloten, dan lukt dat alleen voor pods op basis van leeftijd, en alleen als Android dat toestaat.</div></div>`}
(window.TK=window.TK||[]).push(()=>{try{ntCheck()}catch{}});document.addEventListener('visibilitychange',()=>{if(!document.hidden){try{ntCheck();ntSnap()}catch{}}});setTimeout(()=>{try{ntCheck();ntSnap();ntPeriodic()}catch{}},6000);
/* back-up naar Drive via het deelmenu */
function bkDrive(){const o=window.outFile;window.outFile=async(n,b)=>{window.outFile=o;try{const f=new File([b],n,{type:b.type||'application/json'});if(navigator.canShare&&navigator.canShare({files:[f]})){await navigator.share({files:[f],title:n});toast('☁️ Kies Google Drive in het deelmenu')}else{await o(n,b);toast('⬇️ Bestand gedownload. Upload het naar Google Drive.')}}catch(e){if(!(e&&e.name==='AbortError')){try{await o(n,b)}catch{}toast('⚠️ Delen mislukt, het bestand is gedownload')}}};exportBackup();setTimeout(()=>{window.outFile=o},2000)}
try{const q=new URLSearchParams(location.search).get('act');if(q){setTimeout(()=>{try{if(q==='fill'){switchTab('today');qfOpen()}else if(q==='podswap'){switchTab('today');setTimeout(podSwapQuick,700)}else if(q==='pods'){switchTab('today');setTimeout(()=>{const c=$('piCard');if(c)c.scrollIntoView()},300)}history.replaceState(null,'',location.pathname)}catch{}},900)}}catch{}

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


/* jsQR 1.4.0, (c) Cosmo Wolfe, Apache License 2.0, https://github.com/cozmo/jsQR */
var jsQR=(function(){var module={exports:{}},exports=module.exports,define=void 0;(function(h,b){typeof exports=="object"&&typeof module=="object"?module.exports=b():typeof define=="function"&&define.amd?define([],b):typeof exports=="object"?exports.jsQR=b():h.jsQR=b()})(typeof self<"u"?self:this,function(){return(function(G){var h={};function b(g){if(h[g])return h[g].exports;var m=h[g]={i:g,l:!1,exports:{}};return G[g].call(m.exports,m,m.exports,b),m.l=!0,m.exports}return b.m=G,b.c=h,b.d=function(g,m,l){b.o(g,m)||Object.defineProperty(g,m,{configurable:!1,enumerable:!0,get:l})},b.n=function(g){var m=g&&g.__esModule?function(){return g.default}:function(){return g};return b.d(m,"a",m),m},b.o=function(g,m){return Object.prototype.hasOwnProperty.call(g,m)},b.p="",b(b.s=3)})([(function(G,h,b){"use strict";Object.defineProperty(h,"__esModule",{value:!0});var g=(function(){function m(l,s){this.width=s,this.height=l.length/s,this.data=l}return m.createEmpty=function(l,s){return new m(new Uint8ClampedArray(l*s),l)},m.prototype.get=function(l,s){return l<0||l>=this.width||s<0||s>=this.height?!1:!!this.data[s*this.width+l]},m.prototype.set=function(l,s,c){this.data[s*this.width+l]=c?1:0},m.prototype.setRegion=function(l,s,c,o,E){for(var r=s;r<s+o;r++)for(var a=l;a<l+c;a++)this.set(a,r,!!E)},m})();h.BitMatrix=g}),(function(G,h,b){"use strict";Object.defineProperty(h,"__esModule",{value:!0});var g=b(2);function m(s,c){return s^c}h.addOrSubtractGF=m;var l=(function(){function s(c,o,E){this.primitive=c,this.size=o,this.generatorBase=E,this.expTable=new Array(this.size),this.logTable=new Array(this.size);for(var r=1,a=0;a<this.size;a++)this.expTable[a]=r,r=r*2,r>=this.size&&(r=(r^this.primitive)&this.size-1);for(var a=0;a<this.size-1;a++)this.logTable[this.expTable[a]]=a;this.zero=new g.default(this,Uint8ClampedArray.from([0])),this.one=new g.default(this,Uint8ClampedArray.from([1]))}return s.prototype.multiply=function(c,o){return c===0||o===0?0:this.expTable[(this.logTable[c]+this.logTable[o])%(this.size-1)]},s.prototype.inverse=function(c){if(c===0)throw new Error("Can't invert 0");return this.expTable[this.size-this.logTable[c]-1]},s.prototype.buildMonomial=function(c,o){if(c<0)throw new Error("Invalid monomial degree less than 0");if(o===0)return this.zero;var E=new Uint8ClampedArray(c+1);return E[0]=o,new g.default(this,E)},s.prototype.log=function(c){if(c===0)throw new Error("Can't take log(0)");return this.logTable[c]},s.prototype.exp=function(c){return this.expTable[c]},s})();h.default=l}),(function(G,h,b){"use strict";Object.defineProperty(h,"__esModule",{value:!0});var g=b(1),m=(function(){function l(s,c){if(c.length===0)throw new Error("No coefficients.");this.field=s;var o=c.length;if(o>1&&c[0]===0){for(var E=1;E<o&&c[E]===0;)E++;if(E===o)this.coefficients=s.zero.coefficients;else{this.coefficients=new Uint8ClampedArray(o-E);for(var r=0;r<this.coefficients.length;r++)this.coefficients[r]=c[E+r]}}else this.coefficients=c}return l.prototype.degree=function(){return this.coefficients.length-1},l.prototype.isZero=function(){return this.coefficients[0]===0},l.prototype.getCoefficient=function(s){return this.coefficients[this.coefficients.length-1-s]},l.prototype.addOrSubtract=function(s){var c;if(this.isZero())return s;if(s.isZero())return this;var o=this.coefficients,E=s.coefficients;o.length>E.length&&(c=[E,o],o=c[0],E=c[1]);for(var r=new Uint8ClampedArray(E.length),a=E.length-o.length,F=0;F<a;F++)r[F]=E[F];for(var F=a;F<E.length;F++)r[F]=g.addOrSubtractGF(o[F-a],E[F]);return new l(this.field,r)},l.prototype.multiply=function(s){if(s===0)return this.field.zero;if(s===1)return this;for(var c=this.coefficients.length,o=new Uint8ClampedArray(c),E=0;E<c;E++)o[E]=this.field.multiply(this.coefficients[E],s);return new l(this.field,o)},l.prototype.multiplyPoly=function(s){if(this.isZero()||s.isZero())return this.field.zero;for(var c=this.coefficients,o=c.length,E=s.coefficients,r=E.length,a=new Uint8ClampedArray(o+r-1),F=0;F<o;F++)for(var d=c[F],D=0;D<r;D++)a[F+D]=g.addOrSubtractGF(a[F+D],this.field.multiply(d,E[D]));return new l(this.field,a)},l.prototype.multiplyByMonomial=function(s,c){if(s<0)throw new Error("Invalid degree less than 0");if(c===0)return this.field.zero;for(var o=this.coefficients.length,E=new Uint8ClampedArray(o+s),r=0;r<o;r++)E[r]=this.field.multiply(this.coefficients[r],c);return new l(this.field,E)},l.prototype.evaluateAt=function(s){var c=0;if(s===0)return this.getCoefficient(0);var o=this.coefficients.length;if(s===1)return this.coefficients.forEach(function(r){c=g.addOrSubtractGF(c,r)}),c;c=this.coefficients[0];for(var E=1;E<o;E++)c=g.addOrSubtractGF(this.field.multiply(s,c),this.coefficients[E]);return c},l})();h.default=m}),(function(G,h,b){"use strict";Object.defineProperty(h,"__esModule",{value:!0});var g=b(4),m=b(5),l=b(11),s=b(12);function c(r){var a=s.locate(r);if(!a)return null;for(var F=0,d=a;F<d.length;F++){var D=d[F],i=l.extract(r,D),v=m.decode(i.matrix);if(v)return{binaryData:v.bytes,data:v.text,chunks:v.chunks,version:v.version,location:{topRightCorner:i.mappingFunction(D.dimension,0),topLeftCorner:i.mappingFunction(0,0),bottomRightCorner:i.mappingFunction(D.dimension,D.dimension),bottomLeftCorner:i.mappingFunction(0,D.dimension),topRightFinderPattern:D.topRight,topLeftFinderPattern:D.topLeft,bottomLeftFinderPattern:D.bottomLeft,bottomRightAlignmentPattern:D.alignmentPattern}}}return null}var o={inversionAttempts:"attemptBoth"};function E(r,a,F,d){d===void 0&&(d={});var D=o;Object.keys(D||{}).forEach(function(C){D[C]=d[C]||D[C]});var i=D.inversionAttempts==="attemptBoth"||D.inversionAttempts==="invertFirst",v=D.inversionAttempts==="onlyInvert"||D.inversionAttempts==="invertFirst",A=g.binarize(r,a,F,i),x=A.binarized,B=A.inverted,e=c(v?B:x);return!e&&(D.inversionAttempts==="attemptBoth"||D.inversionAttempts==="invertFirst")&&(e=c(v?x:B)),e}E.default=E,h.default=E}),(function(G,h,b){"use strict";Object.defineProperty(h,"__esModule",{value:!0});var g=b(0),m=8,l=24;function s(E,r,a){return E<r?r:E>a?a:E}var c=(function(){function E(r,a){this.width=r,this.data=new Uint8ClampedArray(r*a)}return E.prototype.get=function(r,a){return this.data[a*this.width+r]},E.prototype.set=function(r,a,F){this.data[a*this.width+r]=F},E})();function o(E,r,a,F){if(E.length!==r*a*4)throw new Error("Malformed data passed to binarizer.");for(var d=new c(r,a),D=0;D<r;D++)for(var i=0;i<a;i++){var v=E[(i*r+D)*4+0],A=E[(i*r+D)*4+1],x=E[(i*r+D)*4+2];d.set(D,i,.2126*v+.7152*A+.0722*x)}for(var B=Math.ceil(r/m),e=Math.ceil(a/m),C=new c(B,e),t=0;t<e;t++)for(var n=0;n<B;n++){for(var k=0,u=1/0,f=0,i=0;i<m;i++)for(var D=0;D<m;D++){var p=d.get(n*m+D,t*m+i);k+=p,u=Math.min(u,p),f=Math.max(f,p)}var y=k/Math.pow(m,2);if(f-u<=l&&(y=u/2,t>0&&n>0)){var P=(C.get(n,t-1)+2*C.get(n-1,t)+C.get(n-1,t-1))/4;u<P&&(y=P)}C.set(n,t,y)}var I=g.BitMatrix.createEmpty(r,a),M=null;F&&(M=g.BitMatrix.createEmpty(r,a));for(var t=0;t<e;t++)for(var n=0;n<B;n++){for(var N=s(n,2,B-3),S=s(t,2,e-3),k=0,O=-2;O<=2;O++)for(var w=-2;w<=2;w++)k+=C.get(N+O,S+w);for(var T=k/25,O=0;O<m;O++)for(var w=0;w<m;w++){var D=n*m+O,i=t*m+w,X=d.get(D,i);I.set(D,i,X<=T),F&&M.set(D,i,!(X<=T))}}return F?{binarized:I,inverted:M}:{binarized:I}}h.binarize=o}),(function(G,h,b){"use strict";Object.defineProperty(h,"__esModule",{value:!0});var g=b(0),m=b(6),l=b(9),s=b(10);function c(x,B){for(var e=x^B,C=0;e;)C++,e&=e-1;return C}function o(x,B){return B<<1|x}var E=[{bits:21522,formatInfo:{errorCorrectionLevel:1,dataMask:0}},{bits:20773,formatInfo:{errorCorrectionLevel:1,dataMask:1}},{bits:24188,formatInfo:{errorCorrectionLevel:1,dataMask:2}},{bits:23371,formatInfo:{errorCorrectionLevel:1,dataMask:3}},{bits:17913,formatInfo:{errorCorrectionLevel:1,dataMask:4}},{bits:16590,formatInfo:{errorCorrectionLevel:1,dataMask:5}},{bits:20375,formatInfo:{errorCorrectionLevel:1,dataMask:6}},{bits:19104,formatInfo:{errorCorrectionLevel:1,dataMask:7}},{bits:30660,formatInfo:{errorCorrectionLevel:0,dataMask:0}},{bits:29427,formatInfo:{errorCorrectionLevel:0,dataMask:1}},{bits:32170,formatInfo:{errorCorrectionLevel:0,dataMask:2}},{bits:30877,formatInfo:{errorCorrectionLevel:0,dataMask:3}},{bits:26159,formatInfo:{errorCorrectionLevel:0,dataMask:4}},{bits:25368,formatInfo:{errorCorrectionLevel:0,dataMask:5}},{bits:27713,formatInfo:{errorCorrectionLevel:0,dataMask:6}},{bits:26998,formatInfo:{errorCorrectionLevel:0,dataMask:7}},{bits:5769,formatInfo:{errorCorrectionLevel:3,dataMask:0}},{bits:5054,formatInfo:{errorCorrectionLevel:3,dataMask:1}},{bits:7399,formatInfo:{errorCorrectionLevel:3,dataMask:2}},{bits:6608,formatInfo:{errorCorrectionLevel:3,dataMask:3}},{bits:1890,formatInfo:{errorCorrectionLevel:3,dataMask:4}},{bits:597,formatInfo:{errorCorrectionLevel:3,dataMask:5}},{bits:3340,formatInfo:{errorCorrectionLevel:3,dataMask:6}},{bits:2107,formatInfo:{errorCorrectionLevel:3,dataMask:7}},{bits:13663,formatInfo:{errorCorrectionLevel:2,dataMask:0}},{bits:12392,formatInfo:{errorCorrectionLevel:2,dataMask:1}},{bits:16177,formatInfo:{errorCorrectionLevel:2,dataMask:2}},{bits:14854,formatInfo:{errorCorrectionLevel:2,dataMask:3}},{bits:9396,formatInfo:{errorCorrectionLevel:2,dataMask:4}},{bits:8579,formatInfo:{errorCorrectionLevel:2,dataMask:5}},{bits:11994,formatInfo:{errorCorrectionLevel:2,dataMask:6}},{bits:11245,formatInfo:{errorCorrectionLevel:2,dataMask:7}}],r=[function(x){return(x.y+x.x)%2===0},function(x){return x.y%2===0},function(x){return x.x%3===0},function(x){return(x.y+x.x)%3===0},function(x){return(Math.floor(x.y/2)+Math.floor(x.x/3))%2===0},function(x){return x.x*x.y%2+x.x*x.y%3===0},function(x){return(x.y*x.x%2+x.y*x.x%3)%2===0},function(x){return((x.y+x.x)%2+x.y*x.x%3)%2===0}];function a(x){var B=17+4*x.versionNumber,e=g.BitMatrix.createEmpty(B,B);e.setRegion(0,0,9,9,!0),e.setRegion(B-8,0,8,9,!0),e.setRegion(0,B-8,9,8,!0);for(var C=0,t=x.alignmentPatternCenters;C<t.length;C++)for(var n=t[C],k=0,u=x.alignmentPatternCenters;k<u.length;k++){var f=u[k];n===6&&f===6||n===6&&f===B-7||n===B-7&&f===6||e.setRegion(n-2,f-2,5,5,!0)}return e.setRegion(6,9,1,B-17,!0),e.setRegion(9,6,B-17,1,!0),x.versionNumber>6&&(e.setRegion(B-11,0,3,6,!0),e.setRegion(0,B-11,6,3,!0)),e}function F(x,B,e){for(var C=r[e.dataMask],t=x.height,n=a(B),k=[],u=0,f=0,p=!0,y=t-1;y>0;y-=2){y===6&&y--;for(var P=0;P<t;P++)for(var I=p?t-1-P:P,M=0;M<2;M++){var N=y-M;if(!n.get(N,I)){f++;var S=x.get(N,I);C({y:I,x:N})&&(S=!S),u=o(S,u),f===8&&(k.push(u),f=0,u=0)}}p=!p}return k}function d(x){var B=x.height,e=Math.floor((B-17)/4);if(e<=6)return s.VERSIONS[e-1];for(var C=0,t=5;t>=0;t--)for(var n=B-9;n>=B-11;n--)C=o(x.get(n,t),C);for(var k=0,n=5;n>=0;n--)for(var t=B-9;t>=B-11;t--)k=o(x.get(n,t),k);for(var u=1/0,f,p=0,y=s.VERSIONS;p<y.length;p++){var P=y[p];if(P.infoBits===C||P.infoBits===k)return P;var I=c(C,P.infoBits);I<u&&(f=P,u=I),I=c(k,P.infoBits),I<u&&(f=P,u=I)}if(u<=3)return f}function D(x){for(var B=0,e=0;e<=8;e++)e!==6&&(B=o(x.get(e,8),B));for(var C=7;C>=0;C--)C!==6&&(B=o(x.get(8,C),B));for(var t=x.height,n=0,C=t-1;C>=t-7;C--)n=o(x.get(8,C),n);for(var e=t-8;e<t;e++)n=o(x.get(e,8),n);for(var k=1/0,u=null,f=0,p=E;f<p.length;f++){var y=p[f],P=y.bits,I=y.formatInfo;if(P===B||P===n)return I;var M=c(B,P);M<k&&(u=I,k=M),B!==n&&(M=c(n,P),M<k&&(u=I,k=M))}return k<=3?u:null}function i(x,B,e){var C=B.errorCorrectionLevels[e],t=[],n=0;if(C.ecBlocks.forEach(function(S){for(var O=0;O<S.numBlocks;O++)t.push({numDataCodewords:S.dataCodewordsPerBlock,codewords:[]}),n+=S.dataCodewordsPerBlock+C.ecCodewordsPerBlock}),x.length<n)return null;x=x.slice(0,n);for(var k=C.ecBlocks[0].dataCodewordsPerBlock,u=0;u<k;u++)for(var f=0,p=t;f<p.length;f++){var y=p[f];y.codewords.push(x.shift())}if(C.ecBlocks.length>1)for(var P=C.ecBlocks[0].numBlocks,I=C.ecBlocks[1].numBlocks,u=0;u<I;u++)t[P+u].codewords.push(x.shift());for(;x.length>0;)for(var M=0,N=t;M<N.length;M++){var y=N[M];y.codewords.push(x.shift())}return t}function v(x){var B=d(x);if(!B)return null;var e=D(x);if(!e)return null;var C=F(x,B,e),t=i(C,B,e.errorCorrectionLevel);if(!t)return null;for(var n=t.reduce(function(M,N){return M+N.numDataCodewords},0),k=new Uint8ClampedArray(n),u=0,f=0,p=t;f<p.length;f++){var y=p[f],P=l.decode(y.codewords,y.codewords.length-y.numDataCodewords);if(!P)return null;for(var I=0;I<y.numDataCodewords;I++)k[u++]=P[I]}try{return m.decode(k,B.versionNumber)}catch{return null}}function A(x){if(x==null)return null;var B=v(x);if(B)return B;for(var e=0;e<x.width;e++)for(var C=e+1;C<x.height;C++)x.get(e,C)!==x.get(C,e)&&(x.set(e,C,!x.get(e,C)),x.set(C,e,!x.get(C,e)));return v(x)}h.decode=A}),(function(G,h,b){"use strict";Object.defineProperty(h,"__esModule",{value:!0});var g=b(7),m=b(8),l;(function(d){d.Numeric="numeric",d.Alphanumeric="alphanumeric",d.Byte="byte",d.Kanji="kanji",d.ECI="eci"})(l=h.Mode||(h.Mode={}));var s;(function(d){d[d.Terminator=0]="Terminator",d[d.Numeric=1]="Numeric",d[d.Alphanumeric=2]="Alphanumeric",d[d.Byte=4]="Byte",d[d.Kanji=8]="Kanji",d[d.ECI=7]="ECI"})(s||(s={}));function c(d,D){for(var i=[],v="",A=[10,12,14][D],x=d.readBits(A);x>=3;){var B=d.readBits(10);if(B>=1e3)throw new Error("Invalid numeric value above 999");var e=Math.floor(B/100),C=Math.floor(B/10)%10,t=B%10;i.push(48+e,48+C,48+t),v+=e.toString()+C.toString()+t.toString(),x-=3}if(x===2){var B=d.readBits(7);if(B>=100)throw new Error("Invalid numeric value above 99");var e=Math.floor(B/10),C=B%10;i.push(48+e,48+C),v+=e.toString()+C.toString()}else if(x===1){var B=d.readBits(4);if(B>=10)throw new Error("Invalid numeric value above 9");i.push(48+B),v+=B.toString()}return{bytes:i,text:v}}var o=["0","1","2","3","4","5","6","7","8","9","A","B","C","D","E","F","G","H","I","J","K","L","M","N","O","P","Q","R","S","T","U","V","W","X","Y","Z"," ","$","%","*","+","-",".","/",":"];function E(d,D){for(var i=[],v="",A=[9,11,13][D],x=d.readBits(A);x>=2;){var B=d.readBits(11),e=Math.floor(B/45),C=B%45;i.push(o[e].charCodeAt(0),o[C].charCodeAt(0)),v+=o[e]+o[C],x-=2}if(x===1){var e=d.readBits(6);i.push(o[e].charCodeAt(0)),v+=o[e]}return{bytes:i,text:v}}function r(d,D){for(var i=[],v="",A=[8,16,16][D],x=d.readBits(A),B=0;B<x;B++){var e=d.readBits(8);i.push(e)}try{v+=decodeURIComponent(i.map(function(C){return"%"+("0"+C.toString(16)).substr(-2)}).join(""))}catch{}return{bytes:i,text:v}}function a(d,D){for(var i=[],v="",A=[8,10,12][D],x=d.readBits(A),B=0;B<x;B++){var e=d.readBits(13),C=Math.floor(e/192)<<8|e%192;C<7936?C+=33088:C+=49472,i.push(C>>8,C&255),v+=String.fromCharCode(m.shiftJISTable[C])}return{bytes:i,text:v}}function F(d,D){for(var i,v,A,x,B=new g.BitStream(d),e=D<=9?0:D<=26?1:2,C={text:"",bytes:[],chunks:[],version:D};B.available()>=4;){var t=B.readBits(4);if(t===s.Terminator)return C;if(t===s.ECI)B.readBits(1)===0?C.chunks.push({type:l.ECI,assignmentNumber:B.readBits(7)}):B.readBits(1)===0?C.chunks.push({type:l.ECI,assignmentNumber:B.readBits(14)}):B.readBits(1)===0?C.chunks.push({type:l.ECI,assignmentNumber:B.readBits(21)}):C.chunks.push({type:l.ECI,assignmentNumber:-1});else if(t===s.Numeric){var n=c(B,e);C.text+=n.text,(i=C.bytes).push.apply(i,n.bytes),C.chunks.push({type:l.Numeric,text:n.text})}else if(t===s.Alphanumeric){var k=E(B,e);C.text+=k.text,(v=C.bytes).push.apply(v,k.bytes),C.chunks.push({type:l.Alphanumeric,text:k.text})}else if(t===s.Byte){var u=r(B,e);C.text+=u.text,(A=C.bytes).push.apply(A,u.bytes),C.chunks.push({type:l.Byte,bytes:u.bytes,text:u.text})}else if(t===s.Kanji){var f=a(B,e);C.text+=f.text,(x=C.bytes).push.apply(x,f.bytes),C.chunks.push({type:l.Kanji,bytes:f.bytes,text:f.text})}}if(B.available()===0||B.readBits(B.available())===0)return C}h.decode=F}),(function(G,h,b){"use strict";Object.defineProperty(h,"__esModule",{value:!0});var g=(function(){function m(l){this.byteOffset=0,this.bitOffset=0,this.bytes=l}return m.prototype.readBits=function(l){if(l<1||l>32||l>this.available())throw new Error("Cannot read "+l.toString()+" bits");var s=0;if(this.bitOffset>0){var c=8-this.bitOffset,o=l<c?l:c,E=c-o,r=255>>8-o<<E;s=(this.bytes[this.byteOffset]&r)>>E,l-=o,this.bitOffset+=o,this.bitOffset===8&&(this.bitOffset=0,this.byteOffset++)}if(l>0){for(;l>=8;)s=s<<8|this.bytes[this.byteOffset]&255,this.byteOffset++,l-=8;if(l>0){var E=8-l,r=255>>E<<E;s=s<<l|(this.bytes[this.byteOffset]&r)>>E,this.bitOffset+=l}}return s},m.prototype.available=function(){return 8*(this.bytes.length-this.byteOffset)-this.bitOffset},m})();h.BitStream=g}),(function(G,h,b){"use strict";Object.defineProperty(h,"__esModule",{value:!0}),h.shiftJISTable={32:32,33:33,34:34,35:35,36:36,37:37,38:38,39:39,40:40,41:41,42:42,43:43,44:44,45:45,46:46,47:47,48:48,49:49,50:50,51:51,52:52,53:53,54:54,55:55,56:56,57:57,58:58,59:59,60:60,61:61,62:62,63:63,64:64,65:65,66:66,67:67,68:68,69:69,70:70,71:71,72:72,73:73,74:74,75:75,76:76,77:77,78:78,79:79,80:80,81:81,82:82,83:83,84:84,85:85,86:86,87:87,88:88,89:89,90:90,91:91,92:165,93:93,94:94,95:95,96:96,97:97,98:98,99:99,100:100,101:101,102:102,103:103,104:104,105:105,106:106,107:107,108:108,109:109,110:110,111:111,112:112,113:113,114:114,115:115,116:116,117:117,118:118,119:119,120:120,121:121,122:122,123:123,124:124,125:125,126:8254,33088:12288,33089:12289,33090:12290,33091:65292,33092:65294,33093:12539,33094:65306,33095:65307,33096:65311,33097:65281,33098:12443,33099:12444,33100:180,33101:65344,33102:168,33103:65342,33104:65507,33105:65343,33106:12541,33107:12542,33108:12445,33109:12446,33110:12291,33111:20189,33112:12293,33113:12294,33114:12295,33115:12540,33116:8213,33117:8208,33118:65295,33119:92,33120:12316,33121:8214,33122:65372,33123:8230,33124:8229,33125:8216,33126:8217,33127:8220,33128:8221,33129:65288,33130:65289,33131:12308,33132:12309,33133:65339,33134:65341,33135:65371,33136:65373,33137:12296,33138:12297,33139:12298,33140:12299,33141:12300,33142:12301,33143:12302,33144:12303,33145:12304,33146:12305,33147:65291,33148:8722,33149:177,33150:215,33152:247,33153:65309,33154:8800,33155:65308,33156:65310,33157:8806,33158:8807,33159:8734,33160:8756,33161:9794,33162:9792,33163:176,33164:8242,33165:8243,33166:8451,33167:65509,33168:65284,33169:162,33170:163,33171:65285,33172:65283,33173:65286,33174:65290,33175:65312,33176:167,33177:9734,33178:9733,33179:9675,33180:9679,33181:9678,33182:9671,33183:9670,33184:9633,33185:9632,33186:9651,33187:9650,33188:9661,33189:9660,33190:8251,33191:12306,33192:8594,33193:8592,33194:8593,33195:8595,33196:12307,33208:8712,33209:8715,33210:8838,33211:8839,33212:8834,33213:8835,33214:8746,33215:8745,33224:8743,33225:8744,33226:172,33227:8658,33228:8660,33229:8704,33230:8707,33242:8736,33243:8869,33244:8978,33245:8706,33246:8711,33247:8801,33248:8786,33249:8810,33250:8811,33251:8730,33252:8765,33253:8733,33254:8757,33255:8747,33256:8748,33264:8491,33265:8240,33266:9839,33267:9837,33268:9834,33269:8224,33270:8225,33271:182,33276:9711,33359:65296,33360:65297,33361:65298,33362:65299,33363:65300,33364:65301,33365:65302,33366:65303,33367:65304,33368:65305,33376:65313,33377:65314,33378:65315,33379:65316,33380:65317,33381:65318,33382:65319,33383:65320,33384:65321,33385:65322,33386:65323,33387:65324,33388:65325,33389:65326,33390:65327,33391:65328,33392:65329,33393:65330,33394:65331,33395:65332,33396:65333,33397:65334,33398:65335,33399:65336,33400:65337,33401:65338,33409:65345,33410:65346,33411:65347,33412:65348,33413:65349,33414:65350,33415:65351,33416:65352,33417:65353,33418:65354,33419:65355,33420:65356,33421:65357,33422:65358,33423:65359,33424:65360,33425:65361,33426:65362,33427:65363,33428:65364,33429:65365,33430:65366,33431:65367,33432:65368,33433:65369,33434:65370,33439:12353,33440:12354,33441:12355,33442:12356,33443:12357,33444:12358,33445:12359,33446:12360,33447:12361,33448:12362,33449:12363,33450:12364,33451:12365,33452:12366,33453:12367,33454:12368,33455:12369,33456:12370,33457:12371,33458:12372,33459:12373,33460:12374,33461:12375,33462:12376,33463:12377,33464:12378,33465:12379,33466:12380,33467:12381,33468:12382,33469:12383,33470:12384,33471:12385,33472:12386,33473:12387,33474:12388,33475:12389,33476:12390,33477:12391,33478:12392,33479:12393,33480:12394,33481:12395,33482:12396,33483:12397,33484:12398,33485:12399,33486:12400,33487:12401,33488:12402,33489:12403,33490:12404,33491:12405,33492:12406,33493:12407,33494:12408,33495:12409,33496:12410,33497:12411,33498:12412,33499:12413,33500:12414,33501:12415,33502:12416,33503:12417,33504:12418,33505:12419,33506:12420,33507:12421,33508:12422,33509:12423,33510:12424,33511:12425,33512:12426,33513:12427,33514:12428,33515:12429,33516:12430,33517:12431,33518:12432,33519:12433,33520:12434,33521:12435,33600:12449,33601:12450,33602:12451,33603:12452,33604:12453,33605:12454,33606:12455,33607:12456,33608:12457,33609:12458,33610:12459,33611:12460,33612:12461,33613:12462,33614:12463,33615:12464,33616:12465,33617:12466,33618:12467,33619:12468,33620:12469,33621:12470,33622:12471,33623:12472,33624:12473,33625:12474,33626:12475,33627:12476,33628:12477,33629:12478,33630:12479,33631:12480,33632:12481,33633:12482,33634:12483,33635:12484,33636:12485,33637:12486,33638:12487,33639:12488,33640:12489,33641:12490,33642:12491,33643:12492,33644:12493,33645:12494,33646:12495,33647:12496,33648:12497,33649:12498,33650:12499,33651:12500,33652:12501,33653:12502,33654:12503,33655:12504,33656:12505,33657:12506,33658:12507,33659:12508,33660:12509,33661:12510,33662:12511,33664:12512,33665:12513,33666:12514,33667:12515,33668:12516,33669:12517,33670:12518,33671:12519,33672:12520,33673:12521,33674:12522,33675:12523,33676:12524,33677:12525,33678:12526,33679:12527,33680:12528,33681:12529,33682:12530,33683:12531,33684:12532,33685:12533,33686:12534,33695:913,33696:914,33697:915,33698:916,33699:917,33700:918,33701:919,33702:920,33703:921,33704:922,33705:923,33706:924,33707:925,33708:926,33709:927,33710:928,33711:929,33712:931,33713:932,33714:933,33715:934,33716:935,33717:936,33718:937,33727:945,33728:946,33729:947,33730:948,33731:949,33732:950,33733:951,33734:952,33735:953,33736:954,33737:955,33738:956,33739:957,33740:958,33741:959,33742:960,33743:961,33744:963,33745:964,33746:965,33747:966,33748:967,33749:968,33750:969,33856:1040,33857:1041,33858:1042,33859:1043,33860:1044,33861:1045,33862:1025,33863:1046,33864:1047,33865:1048,33866:1049,33867:1050,33868:1051,33869:1052,33870:1053,33871:1054,33872:1055,33873:1056,33874:1057,33875:1058,33876:1059,33877:1060,33878:1061,33879:1062,33880:1063,33881:1064,33882:1065,33883:1066,33884:1067,33885:1068,33886:1069,33887:1070,33888:1071,33904:1072,33905:1073,33906:1074,33907:1075,33908:1076,33909:1077,33910:1105,33911:1078,33912:1079,33913:1080,33914:1081,33915:1082,33916:1083,33917:1084,33918:1085,33920:1086,33921:1087,33922:1088,33923:1089,33924:1090,33925:1091,33926:1092,33927:1093,33928:1094,33929:1095,33930:1096,33931:1097,33932:1098,33933:1099,33934:1100,33935:1101,33936:1102,33937:1103,33951:9472,33952:9474,33953:9484,33954:9488,33955:9496,33956:9492,33957:9500,33958:9516,33959:9508,33960:9524,33961:9532,33962:9473,33963:9475,33964:9487,33965:9491,33966:9499,33967:9495,33968:9507,33969:9523,33970:9515,33971:9531,33972:9547,33973:9504,33974:9519,33975:9512,33976:9527,33977:9535,33978:9501,33979:9520,33980:9509,33981:9528,33982:9538,34975:20124,34976:21782,34977:23043,34978:38463,34979:21696,34980:24859,34981:25384,34982:23030,34983:36898,34984:33909,34985:33564,34986:31312,34987:24746,34988:25569,34989:28197,34990:26093,34991:33894,34992:33446,34993:39925,34994:26771,34995:22311,34996:26017,34997:25201,34998:23451,34999:22992,35e3:34427,35001:39156,35002:32098,35003:32190,35004:39822,35005:25110,35006:31903,35007:34999,35008:23433,35009:24245,35010:25353,35011:26263,35012:26696,35013:38343,35014:38797,35015:26447,35016:20197,35017:20234,35018:20301,35019:20381,35020:20553,35021:22258,35022:22839,35023:22996,35024:23041,35025:23561,35026:24799,35027:24847,35028:24944,35029:26131,35030:26885,35031:28858,35032:30031,35033:30064,35034:31227,35035:32173,35036:32239,35037:32963,35038:33806,35039:34915,35040:35586,35041:36949,35042:36986,35043:21307,35044:20117,35045:20133,35046:22495,35047:32946,35048:37057,35049:30959,35050:19968,35051:22769,35052:28322,35053:36920,35054:31282,35055:33576,35056:33419,35057:39983,35058:20801,35059:21360,35060:21693,35061:21729,35062:22240,35063:23035,35064:24341,35065:39154,35066:28139,35067:32996,35068:34093,35136:38498,35137:38512,35138:38560,35139:38907,35140:21515,35141:21491,35142:23431,35143:28879,35144:32701,35145:36802,35146:38632,35147:21359,35148:40284,35149:31418,35150:19985,35151:30867,35152:33276,35153:28198,35154:22040,35155:21764,35156:27421,35157:34074,35158:39995,35159:23013,35160:21417,35161:28006,35162:29916,35163:38287,35164:22082,35165:20113,35166:36939,35167:38642,35168:33615,35169:39180,35170:21473,35171:21942,35172:23344,35173:24433,35174:26144,35175:26355,35176:26628,35177:27704,35178:27891,35179:27945,35180:29787,35181:30408,35182:31310,35183:38964,35184:33521,35185:34907,35186:35424,35187:37613,35188:28082,35189:30123,35190:30410,35191:39365,35192:24742,35193:35585,35194:36234,35195:38322,35196:27022,35197:21421,35198:20870,35200:22290,35201:22576,35202:22852,35203:23476,35204:24310,35205:24616,35206:25513,35207:25588,35208:27839,35209:28436,35210:28814,35211:28948,35212:29017,35213:29141,35214:29503,35215:32257,35216:33398,35217:33489,35218:34199,35219:36960,35220:37467,35221:40219,35222:22633,35223:26044,35224:27738,35225:29989,35226:20985,35227:22830,35228:22885,35229:24448,35230:24540,35231:25276,35232:26106,35233:27178,35234:27431,35235:27572,35236:29579,35237:32705,35238:35158,35239:40236,35240:40206,35241:40644,35242:23713,35243:27798,35244:33659,35245:20740,35246:23627,35247:25014,35248:33222,35249:26742,35250:29281,35251:20057,35252:20474,35253:21368,35254:24681,35255:28201,35256:31311,35257:38899,35258:19979,35259:21270,35260:20206,35261:20309,35262:20285,35263:20385,35264:20339,35265:21152,35266:21487,35267:22025,35268:22799,35269:23233,35270:23478,35271:23521,35272:31185,35273:26247,35274:26524,35275:26550,35276:27468,35277:27827,35278:28779,35279:29634,35280:31117,35281:31166,35282:31292,35283:31623,35284:33457,35285:33499,35286:33540,35287:33655,35288:33775,35289:33747,35290:34662,35291:35506,35292:22057,35293:36008,35294:36838,35295:36942,35296:38686,35297:34442,35298:20420,35299:23784,35300:25105,35301:29273,35302:30011,35303:33253,35304:33469,35305:34558,35306:36032,35307:38597,35308:39187,35309:39381,35310:20171,35311:20250,35312:35299,35313:22238,35314:22602,35315:22730,35316:24315,35317:24555,35318:24618,35319:24724,35320:24674,35321:25040,35322:25106,35323:25296,35324:25913,35392:39745,35393:26214,35394:26800,35395:28023,35396:28784,35397:30028,35398:30342,35399:32117,35400:33445,35401:34809,35402:38283,35403:38542,35404:35997,35405:20977,35406:21182,35407:22806,35408:21683,35409:23475,35410:23830,35411:24936,35412:27010,35413:28079,35414:30861,35415:33995,35416:34903,35417:35442,35418:37799,35419:39608,35420:28012,35421:39336,35422:34521,35423:22435,35424:26623,35425:34510,35426:37390,35427:21123,35428:22151,35429:21508,35430:24275,35431:25313,35432:25785,35433:26684,35434:26680,35435:27579,35436:29554,35437:30906,35438:31339,35439:35226,35440:35282,35441:36203,35442:36611,35443:37101,35444:38307,35445:38548,35446:38761,35447:23398,35448:23731,35449:27005,35450:38989,35451:38990,35452:25499,35453:31520,35454:27179,35456:27263,35457:26806,35458:39949,35459:28511,35460:21106,35461:21917,35462:24688,35463:25324,35464:27963,35465:28167,35466:28369,35467:33883,35468:35088,35469:36676,35470:19988,35471:39993,35472:21494,35473:26907,35474:27194,35475:38788,35476:26666,35477:20828,35478:31427,35479:33970,35480:37340,35481:37772,35482:22107,35483:40232,35484:26658,35485:33541,35486:33841,35487:31909,35488:21e3,35489:33477,35490:29926,35491:20094,35492:20355,35493:20896,35494:23506,35495:21002,35496:21208,35497:21223,35498:24059,35499:21914,35500:22570,35501:23014,35502:23436,35503:23448,35504:23515,35505:24178,35506:24185,35507:24739,35508:24863,35509:24931,35510:25022,35511:25563,35512:25954,35513:26577,35514:26707,35515:26874,35516:27454,35517:27475,35518:27735,35519:28450,35520:28567,35521:28485,35522:29872,35523:29976,35524:30435,35525:30475,35526:31487,35527:31649,35528:31777,35529:32233,35530:32566,35531:32752,35532:32925,35533:33382,35534:33694,35535:35251,35536:35532,35537:36011,35538:36996,35539:37969,35540:38291,35541:38289,35542:38306,35543:38501,35544:38867,35545:39208,35546:33304,35547:20024,35548:21547,35549:23736,35550:24012,35551:29609,35552:30284,35553:30524,35554:23721,35555:32747,35556:36107,35557:38593,35558:38929,35559:38996,35560:39e3,35561:20225,35562:20238,35563:21361,35564:21916,35565:22120,35566:22522,35567:22855,35568:23305,35569:23492,35570:23696,35571:24076,35572:24190,35573:24524,35574:25582,35575:26426,35576:26071,35577:26082,35578:26399,35579:26827,35580:26820,35648:27231,35649:24112,35650:27589,35651:27671,35652:27773,35653:30079,35654:31048,35655:23395,35656:31232,35657:32e3,35658:24509,35659:35215,35660:35352,35661:36020,35662:36215,35663:36556,35664:36637,35665:39138,35666:39438,35667:39740,35668:20096,35669:20605,35670:20736,35671:22931,35672:23452,35673:25135,35674:25216,35675:25836,35676:27450,35677:29344,35678:30097,35679:31047,35680:32681,35681:34811,35682:35516,35683:35696,35684:25516,35685:33738,35686:38816,35687:21513,35688:21507,35689:21931,35690:26708,35691:27224,35692:35440,35693:30759,35694:26485,35695:40653,35696:21364,35697:23458,35698:33050,35699:34384,35700:36870,35701:19992,35702:20037,35703:20167,35704:20241,35705:21450,35706:21560,35707:23470,35708:24339,35709:24613,35710:25937,35712:26429,35713:27714,35714:27762,35715:27875,35716:28792,35717:29699,35718:31350,35719:31406,35720:31496,35721:32026,35722:31998,35723:32102,35724:26087,35725:29275,35726:21435,35727:23621,35728:24040,35729:25298,35730:25312,35731:25369,35732:28192,35733:34394,35734:35377,35735:36317,35736:37624,35737:28417,35738:31142,35739:39770,35740:20136,35741:20139,35742:20140,35743:20379,35744:20384,35745:20689,35746:20807,35747:31478,35748:20849,35749:20982,35750:21332,35751:21281,35752:21375,35753:21483,35754:21932,35755:22659,35756:23777,35757:24375,35758:24394,35759:24623,35760:24656,35761:24685,35762:25375,35763:25945,35764:27211,35765:27841,35766:29378,35767:29421,35768:30703,35769:33016,35770:33029,35771:33288,35772:34126,35773:37111,35774:37857,35775:38911,35776:39255,35777:39514,35778:20208,35779:20957,35780:23597,35781:26241,35782:26989,35783:23616,35784:26354,35785:26997,35786:29577,35787:26704,35788:31873,35789:20677,35790:21220,35791:22343,35792:24062,35793:37670,35794:26020,35795:27427,35796:27453,35797:29748,35798:31105,35799:31165,35800:31563,35801:32202,35802:33465,35803:33740,35804:34943,35805:35167,35806:35641,35807:36817,35808:37329,35809:21535,35810:37504,35811:20061,35812:20534,35813:21477,35814:21306,35815:29399,35816:29590,35817:30697,35818:33510,35819:36527,35820:39366,35821:39368,35822:39378,35823:20855,35824:24858,35825:34398,35826:21936,35827:31354,35828:20598,35829:23507,35830:36935,35831:38533,35832:20018,35833:27355,35834:37351,35835:23633,35836:23624,35904:25496,35905:31391,35906:27795,35907:38772,35908:36705,35909:31402,35910:29066,35911:38536,35912:31874,35913:26647,35914:32368,35915:26705,35916:37740,35917:21234,35918:21531,35919:34219,35920:35347,35921:32676,35922:36557,35923:37089,35924:21350,35925:34952,35926:31041,35927:20418,35928:20670,35929:21009,35930:20804,35931:21843,35932:22317,35933:29674,35934:22411,35935:22865,35936:24418,35937:24452,35938:24693,35939:24950,35940:24935,35941:25001,35942:25522,35943:25658,35944:25964,35945:26223,35946:26690,35947:28179,35948:30054,35949:31293,35950:31995,35951:32076,35952:32153,35953:32331,35954:32619,35955:33550,35956:33610,35957:34509,35958:35336,35959:35427,35960:35686,35961:36605,35962:38938,35963:40335,35964:33464,35965:36814,35966:39912,35968:21127,35969:25119,35970:25731,35971:28608,35972:38553,35973:26689,35974:20625,35975:27424,35976:27770,35977:28500,35978:31348,35979:32080,35980:34880,35981:35363,35982:26376,35983:20214,35984:20537,35985:20518,35986:20581,35987:20860,35988:21048,35989:21091,35990:21927,35991:22287,35992:22533,35993:23244,35994:24314,35995:25010,35996:25080,35997:25331,35998:25458,35999:26908,36e3:27177,36001:29309,36002:29356,36003:29486,36004:30740,36005:30831,36006:32121,36007:30476,36008:32937,36009:35211,36010:35609,36011:36066,36012:36562,36013:36963,36014:37749,36015:38522,36016:38997,36017:39443,36018:40568,36019:20803,36020:21407,36021:21427,36022:24187,36023:24358,36024:28187,36025:28304,36026:29572,36027:29694,36028:32067,36029:33335,36030:35328,36031:35578,36032:38480,36033:20046,36034:20491,36035:21476,36036:21628,36037:22266,36038:22993,36039:23396,36040:24049,36041:24235,36042:24359,36043:25144,36044:25925,36045:26543,36046:28246,36047:29392,36048:31946,36049:34996,36050:32929,36051:32993,36052:33776,36053:34382,36054:35463,36055:36328,36056:37431,36057:38599,36058:39015,36059:40723,36060:20116,36061:20114,36062:20237,36063:21320,36064:21577,36065:21566,36066:23087,36067:24460,36068:24481,36069:24735,36070:26791,36071:27278,36072:29786,36073:30849,36074:35486,36075:35492,36076:35703,36077:37264,36078:20062,36079:39881,36080:20132,36081:20348,36082:20399,36083:20505,36084:20502,36085:20809,36086:20844,36087:21151,36088:21177,36089:21246,36090:21402,36091:21475,36092:21521,36160:21518,36161:21897,36162:22353,36163:22434,36164:22909,36165:23380,36166:23389,36167:23439,36168:24037,36169:24039,36170:24055,36171:24184,36172:24195,36173:24218,36174:24247,36175:24344,36176:24658,36177:24908,36178:25239,36179:25304,36180:25511,36181:25915,36182:26114,36183:26179,36184:26356,36185:26477,36186:26657,36187:26775,36188:27083,36189:27743,36190:27946,36191:28009,36192:28207,36193:28317,36194:30002,36195:30343,36196:30828,36197:31295,36198:31968,36199:32005,36200:32024,36201:32094,36202:32177,36203:32789,36204:32771,36205:32943,36206:32945,36207:33108,36208:33167,36209:33322,36210:33618,36211:34892,36212:34913,36213:35611,36214:36002,36215:36092,36216:37066,36217:37237,36218:37489,36219:30783,36220:37628,36221:38308,36222:38477,36224:38917,36225:39321,36226:39640,36227:40251,36228:21083,36229:21163,36230:21495,36231:21512,36232:22741,36233:25335,36234:28640,36235:35946,36236:36703,36237:40633,36238:20811,36239:21051,36240:21578,36241:22269,36242:31296,36243:37239,36244:40288,36245:40658,36246:29508,36247:28425,36248:33136,36249:29969,36250:24573,36251:24794,36252:39592,36253:29403,36254:36796,36255:27492,36256:38915,36257:20170,36258:22256,36259:22372,36260:22718,36261:23130,36262:24680,36263:25031,36264:26127,36265:26118,36266:26681,36267:26801,36268:28151,36269:30165,36270:32058,36271:33390,36272:39746,36273:20123,36274:20304,36275:21449,36276:21766,36277:23919,36278:24038,36279:24046,36280:26619,36281:27801,36282:29811,36283:30722,36284:35408,36285:37782,36286:35039,36287:22352,36288:24231,36289:25387,36290:20661,36291:20652,36292:20877,36293:26368,36294:21705,36295:22622,36296:22971,36297:23472,36298:24425,36299:25165,36300:25505,36301:26685,36302:27507,36303:28168,36304:28797,36305:37319,36306:29312,36307:30741,36308:30758,36309:31085,36310:25998,36311:32048,36312:33756,36313:35009,36314:36617,36315:38555,36316:21092,36317:22312,36318:26448,36319:32618,36320:36001,36321:20916,36322:22338,36323:38442,36324:22586,36325:27018,36326:32948,36327:21682,36328:23822,36329:22524,36330:30869,36331:40442,36332:20316,36333:21066,36334:21643,36335:25662,36336:26152,36337:26388,36338:26613,36339:31364,36340:31574,36341:32034,36342:37679,36343:26716,36344:39853,36345:31545,36346:21273,36347:20874,36348:21047,36416:23519,36417:25334,36418:25774,36419:25830,36420:26413,36421:27578,36422:34217,36423:38609,36424:30352,36425:39894,36426:25420,36427:37638,36428:39851,36429:30399,36430:26194,36431:19977,36432:20632,36433:21442,36434:23665,36435:24808,36436:25746,36437:25955,36438:26719,36439:29158,36440:29642,36441:29987,36442:31639,36443:32386,36444:34453,36445:35715,36446:36059,36447:37240,36448:39184,36449:26028,36450:26283,36451:27531,36452:20181,36453:20180,36454:20282,36455:20351,36456:21050,36457:21496,36458:21490,36459:21987,36460:22235,36461:22763,36462:22987,36463:22985,36464:23039,36465:23376,36466:23629,36467:24066,36468:24107,36469:24535,36470:24605,36471:25351,36472:25903,36473:23388,36474:26031,36475:26045,36476:26088,36477:26525,36478:27490,36480:27515,36481:27663,36482:29509,36483:31049,36484:31169,36485:31992,36486:32025,36487:32043,36488:32930,36489:33026,36490:33267,36491:35222,36492:35422,36493:35433,36494:35430,36495:35468,36496:35566,36497:36039,36498:36060,36499:38604,36500:39164,36501:27503,36502:20107,36503:20284,36504:20365,36505:20816,36506:23383,36507:23546,36508:24904,36509:25345,36510:26178,36511:27425,36512:28363,36513:27835,36514:29246,36515:29885,36516:30164,36517:30913,36518:31034,36519:32780,36520:32819,36521:33258,36522:33940,36523:36766,36524:27728,36525:40575,36526:24335,36527:35672,36528:40235,36529:31482,36530:36600,36531:23437,36532:38635,36533:19971,36534:21489,36535:22519,36536:22833,36537:23241,36538:23460,36539:24713,36540:28287,36541:28422,36542:30142,36543:36074,36544:23455,36545:34048,36546:31712,36547:20594,36548:26612,36549:33437,36550:23649,36551:34122,36552:32286,36553:33294,36554:20889,36555:23556,36556:25448,36557:36198,36558:26012,36559:29038,36560:31038,36561:32023,36562:32773,36563:35613,36564:36554,36565:36974,36566:34503,36567:37034,36568:20511,36569:21242,36570:23610,36571:26451,36572:28796,36573:29237,36574:37196,36575:37320,36576:37675,36577:33509,36578:23490,36579:24369,36580:24825,36581:20027,36582:21462,36583:23432,36584:25163,36585:26417,36586:27530,36587:29417,36588:29664,36589:31278,36590:33131,36591:36259,36592:37202,36593:39318,36594:20754,36595:21463,36596:21610,36597:23551,36598:25480,36599:27193,36600:32172,36601:38656,36602:22234,36603:21454,36604:21608,36672:23447,36673:23601,36674:24030,36675:20462,36676:24833,36677:25342,36678:27954,36679:31168,36680:31179,36681:32066,36682:32333,36683:32722,36684:33261,36685:33311,36686:33936,36687:34886,36688:35186,36689:35728,36690:36468,36691:36655,36692:36913,36693:37195,36694:37228,36695:38598,36696:37276,36697:20160,36698:20303,36699:20805,36700:21313,36701:24467,36702:25102,36703:26580,36704:27713,36705:28171,36706:29539,36707:32294,36708:37325,36709:37507,36710:21460,36711:22809,36712:23487,36713:28113,36714:31069,36715:32302,36716:31899,36717:22654,36718:29087,36719:20986,36720:34899,36721:36848,36722:20426,36723:23803,36724:26149,36725:30636,36726:31459,36727:33308,36728:39423,36729:20934,36730:24490,36731:26092,36732:26991,36733:27529,36734:28147,36736:28310,36737:28516,36738:30462,36739:32020,36740:24033,36741:36981,36742:37255,36743:38918,36744:20966,36745:21021,36746:25152,36747:26257,36748:26329,36749:28186,36750:24246,36751:32210,36752:32626,36753:26360,36754:34223,36755:34295,36756:35576,36757:21161,36758:21465,36759:22899,36760:24207,36761:24464,36762:24661,36763:37604,36764:38500,36765:20663,36766:20767,36767:21213,36768:21280,36769:21319,36770:21484,36771:21736,36772:21830,36773:21809,36774:22039,36775:22888,36776:22974,36777:23100,36778:23477,36779:23558,36780:23567,36781:23569,36782:23578,36783:24196,36784:24202,36785:24288,36786:24432,36787:25215,36788:25220,36789:25307,36790:25484,36791:25463,36792:26119,36793:26124,36794:26157,36795:26230,36796:26494,36797:26786,36798:27167,36799:27189,36800:27836,36801:28040,36802:28169,36803:28248,36804:28988,36805:28966,36806:29031,36807:30151,36808:30465,36809:30813,36810:30977,36811:31077,36812:31216,36813:31456,36814:31505,36815:31911,36816:32057,36817:32918,36818:33750,36819:33931,36820:34121,36821:34909,36822:35059,36823:35359,36824:35388,36825:35412,36826:35443,36827:35937,36828:36062,36829:37284,36830:37478,36831:37758,36832:37912,36833:38556,36834:38808,36835:19978,36836:19976,36837:19998,36838:20055,36839:20887,36840:21104,36841:22478,36842:22580,36843:22732,36844:23330,36845:24120,36846:24773,36847:25854,36848:26465,36849:26454,36850:27972,36851:29366,36852:30067,36853:31331,36854:33976,36855:35698,36856:37304,36857:37664,36858:22065,36859:22516,36860:39166,36928:25325,36929:26893,36930:27542,36931:29165,36932:32340,36933:32887,36934:33394,36935:35302,36936:39135,36937:34645,36938:36785,36939:23611,36940:20280,36941:20449,36942:20405,36943:21767,36944:23072,36945:23517,36946:23529,36947:24515,36948:24910,36949:25391,36950:26032,36951:26187,36952:26862,36953:27035,36954:28024,36955:28145,36956:30003,36957:30137,36958:30495,36959:31070,36960:31206,36961:32051,36962:33251,36963:33455,36964:34218,36965:35242,36966:35386,36967:36523,36968:36763,36969:36914,36970:37341,36971:38663,36972:20154,36973:20161,36974:20995,36975:22645,36976:22764,36977:23563,36978:29978,36979:23613,36980:33102,36981:35338,36982:36805,36983:38499,36984:38765,36985:31525,36986:35535,36987:38920,36988:37218,36989:22259,36990:21416,36992:36887,36993:21561,36994:22402,36995:24101,36996:25512,36997:27700,36998:28810,36999:30561,37e3:31883,37001:32736,37002:34928,37003:36930,37004:37204,37005:37648,37006:37656,37007:38543,37008:29790,37009:39620,37010:23815,37011:23913,37012:25968,37013:26530,37014:36264,37015:38619,37016:25454,37017:26441,37018:26905,37019:33733,37020:38935,37021:38592,37022:35070,37023:28548,37024:25722,37025:23544,37026:19990,37027:28716,37028:30045,37029:26159,37030:20932,37031:21046,37032:21218,37033:22995,37034:24449,37035:24615,37036:25104,37037:25919,37038:25972,37039:26143,37040:26228,37041:26866,37042:26646,37043:27491,37044:28165,37045:29298,37046:29983,37047:30427,37048:31934,37049:32854,37050:22768,37051:35069,37052:35199,37053:35488,37054:35475,37055:35531,37056:36893,37057:37266,37058:38738,37059:38745,37060:25993,37061:31246,37062:33030,37063:38587,37064:24109,37065:24796,37066:25114,37067:26021,37068:26132,37069:26512,37070:30707,37071:31309,37072:31821,37073:32318,37074:33034,37075:36012,37076:36196,37077:36321,37078:36447,37079:30889,37080:20999,37081:25305,37082:25509,37083:25666,37084:25240,37085:35373,37086:31363,37087:31680,37088:35500,37089:38634,37090:32118,37091:33292,37092:34633,37093:20185,37094:20808,37095:21315,37096:21344,37097:23459,37098:23554,37099:23574,37100:24029,37101:25126,37102:25159,37103:25776,37104:26643,37105:26676,37106:27849,37107:27973,37108:27927,37109:26579,37110:28508,37111:29006,37112:29053,37113:26059,37114:31359,37115:31661,37116:32218,37184:32330,37185:32680,37186:33146,37187:33307,37188:33337,37189:34214,37190:35438,37191:36046,37192:36341,37193:36984,37194:36983,37195:37549,37196:37521,37197:38275,37198:39854,37199:21069,37200:21892,37201:28472,37202:28982,37203:20840,37204:31109,37205:32341,37206:33203,37207:31950,37208:22092,37209:22609,37210:23720,37211:25514,37212:26366,37213:26365,37214:26970,37215:29401,37216:30095,37217:30094,37218:30990,37219:31062,37220:31199,37221:31895,37222:32032,37223:32068,37224:34311,37225:35380,37226:38459,37227:36961,37228:40736,37229:20711,37230:21109,37231:21452,37232:21474,37233:20489,37234:21930,37235:22766,37236:22863,37237:29245,37238:23435,37239:23652,37240:21277,37241:24803,37242:24819,37243:25436,37244:25475,37245:25407,37246:25531,37248:25805,37249:26089,37250:26361,37251:24035,37252:27085,37253:27133,37254:28437,37255:29157,37256:20105,37257:30185,37258:30456,37259:31379,37260:31967,37261:32207,37262:32156,37263:32865,37264:33609,37265:33624,37266:33900,37267:33980,37268:34299,37269:35013,37270:36208,37271:36865,37272:36973,37273:37783,37274:38684,37275:39442,37276:20687,37277:22679,37278:24974,37279:33235,37280:34101,37281:36104,37282:36896,37283:20419,37284:20596,37285:21063,37286:21363,37287:24687,37288:25417,37289:26463,37290:28204,37291:36275,37292:36895,37293:20439,37294:23646,37295:36042,37296:26063,37297:32154,37298:21330,37299:34966,37300:20854,37301:25539,37302:23384,37303:23403,37304:23562,37305:25613,37306:26449,37307:36956,37308:20182,37309:22810,37310:22826,37311:27760,37312:35409,37313:21822,37314:22549,37315:22949,37316:24816,37317:25171,37318:26561,37319:33333,37320:26965,37321:38464,37322:39364,37323:39464,37324:20307,37325:22534,37326:23550,37327:32784,37328:23729,37329:24111,37330:24453,37331:24608,37332:24907,37333:25140,37334:26367,37335:27888,37336:28382,37337:32974,37338:33151,37339:33492,37340:34955,37341:36024,37342:36864,37343:36910,37344:38538,37345:40667,37346:39899,37347:20195,37348:21488,37349:22823,37350:31532,37351:37261,37352:38988,37353:40441,37354:28381,37355:28711,37356:21331,37357:21828,37358:23429,37359:25176,37360:25246,37361:25299,37362:27810,37363:28655,37364:29730,37365:35351,37366:37944,37367:28609,37368:35582,37369:33592,37370:20967,37371:34552,37372:21482,37440:21481,37441:20294,37442:36948,37443:36784,37444:22890,37445:33073,37446:24061,37447:31466,37448:36799,37449:26842,37450:35895,37451:29432,37452:40008,37453:27197,37454:35504,37455:20025,37456:21336,37457:22022,37458:22374,37459:25285,37460:25506,37461:26086,37462:27470,37463:28129,37464:28251,37465:28845,37466:30701,37467:31471,37468:31658,37469:32187,37470:32829,37471:32966,37472:34507,37473:35477,37474:37723,37475:22243,37476:22727,37477:24382,37478:26029,37479:26262,37480:27264,37481:27573,37482:30007,37483:35527,37484:20516,37485:30693,37486:22320,37487:24347,37488:24677,37489:26234,37490:27744,37491:30196,37492:31258,37493:32622,37494:33268,37495:34584,37496:36933,37497:39347,37498:31689,37499:30044,37500:31481,37501:31569,37502:33988,37504:36880,37505:31209,37506:31378,37507:33590,37508:23265,37509:30528,37510:20013,37511:20210,37512:23449,37513:24544,37514:25277,37515:26172,37516:26609,37517:27880,37518:34411,37519:34935,37520:35387,37521:37198,37522:37619,37523:39376,37524:27159,37525:28710,37526:29482,37527:33511,37528:33879,37529:36015,37530:19969,37531:20806,37532:20939,37533:21899,37534:23541,37535:24086,37536:24115,37537:24193,37538:24340,37539:24373,37540:24427,37541:24500,37542:25074,37543:25361,37544:26274,37545:26397,37546:28526,37547:29266,37548:30010,37549:30522,37550:32884,37551:33081,37552:33144,37553:34678,37554:35519,37555:35548,37556:36229,37557:36339,37558:37530,37559:38263,37560:38914,37561:40165,37562:21189,37563:25431,37564:30452,37565:26389,37566:27784,37567:29645,37568:36035,37569:37806,37570:38515,37571:27941,37572:22684,37573:26894,37574:27084,37575:36861,37576:37786,37577:30171,37578:36890,37579:22618,37580:26626,37581:25524,37582:27131,37583:20291,37584:28460,37585:26584,37586:36795,37587:34086,37588:32180,37589:37716,37590:26943,37591:28528,37592:22378,37593:22775,37594:23340,37595:32044,37596:29226,37597:21514,37598:37347,37599:40372,37600:20141,37601:20302,37602:20572,37603:20597,37604:21059,37605:35998,37606:21576,37607:22564,37608:23450,37609:24093,37610:24213,37611:24237,37612:24311,37613:24351,37614:24716,37615:25269,37616:25402,37617:25552,37618:26799,37619:27712,37620:30855,37621:31118,37622:31243,37623:32224,37624:33351,37625:35330,37626:35558,37627:36420,37628:36883,37696:37048,37697:37165,37698:37336,37699:40718,37700:27877,37701:25688,37702:25826,37703:25973,37704:28404,37705:30340,37706:31515,37707:36969,37708:37841,37709:28346,37710:21746,37711:24505,37712:25764,37713:36685,37714:36845,37715:37444,37716:20856,37717:22635,37718:22825,37719:23637,37720:24215,37721:28155,37722:32399,37723:29980,37724:36028,37725:36578,37726:39003,37727:28857,37728:20253,37729:27583,37730:28593,37731:3e4,37732:38651,37733:20814,37734:21520,37735:22581,37736:22615,37737:22956,37738:23648,37739:24466,37740:26007,37741:26460,37742:28193,37743:30331,37744:33759,37745:36077,37746:36884,37747:37117,37748:37709,37749:30757,37750:30778,37751:21162,37752:24230,37753:22303,37754:22900,37755:24594,37756:20498,37757:20826,37758:20908,37760:20941,37761:20992,37762:21776,37763:22612,37764:22616,37765:22871,37766:23445,37767:23798,37768:23947,37769:24764,37770:25237,37771:25645,37772:26481,37773:26691,37774:26812,37775:26847,37776:30423,37777:28120,37778:28271,37779:28059,37780:28783,37781:29128,37782:24403,37783:30168,37784:31095,37785:31561,37786:31572,37787:31570,37788:31958,37789:32113,37790:21040,37791:33891,37792:34153,37793:34276,37794:35342,37795:35588,37796:35910,37797:36367,37798:36867,37799:36879,37800:37913,37801:38518,37802:38957,37803:39472,37804:38360,37805:20685,37806:21205,37807:21516,37808:22530,37809:23566,37810:24999,37811:25758,37812:27934,37813:30643,37814:31461,37815:33012,37816:33796,37817:36947,37818:37509,37819:23776,37820:40199,37821:21311,37822:24471,37823:24499,37824:28060,37825:29305,37826:30563,37827:31167,37828:31716,37829:27602,37830:29420,37831:35501,37832:26627,37833:27233,37834:20984,37835:31361,37836:26932,37837:23626,37838:40182,37839:33515,37840:23493,37841:37193,37842:28702,37843:22136,37844:23663,37845:24775,37846:25958,37847:27788,37848:35930,37849:36929,37850:38931,37851:21585,37852:26311,37853:37389,37854:22856,37855:37027,37856:20869,37857:20045,37858:20970,37859:34201,37860:35598,37861:28760,37862:25466,37863:37707,37864:26978,37865:39348,37866:32260,37867:30071,37868:21335,37869:26976,37870:36575,37871:38627,37872:27741,37873:20108,37874:23612,37875:24336,37876:36841,37877:21250,37878:36049,37879:32905,37880:34425,37881:24319,37882:26085,37883:20083,37884:20837,37952:22914,37953:23615,37954:38894,37955:20219,37956:22922,37957:24525,37958:35469,37959:28641,37960:31152,37961:31074,37962:23527,37963:33905,37964:29483,37965:29105,37966:24180,37967:24565,37968:25467,37969:25754,37970:29123,37971:31896,37972:20035,37973:24316,37974:20043,37975:22492,37976:22178,37977:24745,37978:28611,37979:32013,37980:33021,37981:33075,37982:33215,37983:36786,37984:35223,37985:34468,37986:24052,37987:25226,37988:25773,37989:35207,37990:26487,37991:27874,37992:27966,37993:29750,37994:30772,37995:23110,37996:32629,37997:33453,37998:39340,37999:20467,38e3:24259,38001:25309,38002:25490,38003:25943,38004:26479,38005:30403,38006:29260,38007:32972,38008:32954,38009:36649,38010:37197,38011:20493,38012:22521,38013:23186,38014:26757,38016:26995,38017:29028,38018:29437,38019:36023,38020:22770,38021:36064,38022:38506,38023:36889,38024:34687,38025:31204,38026:30695,38027:33833,38028:20271,38029:21093,38030:21338,38031:25293,38032:26575,38033:27850,38034:30333,38035:31636,38036:31893,38037:33334,38038:34180,38039:36843,38040:26333,38041:28448,38042:29190,38043:32283,38044:33707,38045:39361,38046:40614,38047:20989,38048:31665,38049:30834,38050:31672,38051:32903,38052:31560,38053:27368,38054:24161,38055:32908,38056:30033,38057:30048,38058:20843,38059:37474,38060:28300,38061:30330,38062:37271,38063:39658,38064:20240,38065:32624,38066:25244,38067:31567,38068:38309,38069:40169,38070:22138,38071:22617,38072:34532,38073:38588,38074:20276,38075:21028,38076:21322,38077:21453,38078:21467,38079:24070,38080:25644,38081:26001,38082:26495,38083:27710,38084:27726,38085:29256,38086:29359,38087:29677,38088:30036,38089:32321,38090:33324,38091:34281,38092:36009,38093:31684,38094:37318,38095:29033,38096:38930,38097:39151,38098:25405,38099:26217,38100:30058,38101:30436,38102:30928,38103:34115,38104:34542,38105:21290,38106:21329,38107:21542,38108:22915,38109:24199,38110:24444,38111:24754,38112:25161,38113:25209,38114:25259,38115:26e3,38116:27604,38117:27852,38118:30130,38119:30382,38120:30865,38121:31192,38122:32203,38123:32631,38124:32933,38125:34987,38126:35513,38127:36027,38128:36991,38129:38750,38130:39131,38131:27147,38132:31800,38133:20633,38134:23614,38135:24494,38136:26503,38137:27608,38138:29749,38139:30473,38140:32654,38208:40763,38209:26570,38210:31255,38211:21305,38212:30091,38213:39661,38214:24422,38215:33181,38216:33777,38217:32920,38218:24380,38219:24517,38220:30050,38221:31558,38222:36924,38223:26727,38224:23019,38225:23195,38226:32016,38227:30334,38228:35628,38229:20469,38230:24426,38231:27161,38232:27703,38233:28418,38234:29922,38235:31080,38236:34920,38237:35413,38238:35961,38239:24287,38240:25551,38241:30149,38242:31186,38243:33495,38244:37672,38245:37618,38246:33948,38247:34541,38248:39981,38249:21697,38250:24428,38251:25996,38252:27996,38253:28693,38254:36007,38255:36051,38256:38971,38257:25935,38258:29942,38259:19981,38260:20184,38261:22496,38262:22827,38263:23142,38264:23500,38265:20904,38266:24067,38267:24220,38268:24598,38269:25206,38270:25975,38272:26023,38273:26222,38274:28014,38275:29238,38276:31526,38277:33104,38278:33178,38279:33433,38280:35676,38281:36e3,38282:36070,38283:36212,38284:38428,38285:38468,38286:20398,38287:25771,38288:27494,38289:33310,38290:33889,38291:34154,38292:37096,38293:23553,38294:26963,38295:39080,38296:33914,38297:34135,38298:20239,38299:21103,38300:24489,38301:24133,38302:26381,38303:31119,38304:33145,38305:35079,38306:35206,38307:28149,38308:24343,38309:25173,38310:27832,38311:20175,38312:29289,38313:39826,38314:20998,38315:21563,38316:22132,38317:22707,38318:24996,38319:25198,38320:28954,38321:22894,38322:31881,38323:31966,38324:32027,38325:38640,38326:25991,38327:32862,38328:19993,38329:20341,38330:20853,38331:22592,38332:24163,38333:24179,38334:24330,38335:26564,38336:20006,38337:34109,38338:38281,38339:38491,38340:31859,38341:38913,38342:20731,38343:22721,38344:30294,38345:30887,38346:21029,38347:30629,38348:34065,38349:31622,38350:20559,38351:22793,38352:29255,38353:31687,38354:32232,38355:36794,38356:36820,38357:36941,38358:20415,38359:21193,38360:23081,38361:24321,38362:38829,38363:20445,38364:33303,38365:37610,38366:22275,38367:25429,38368:27497,38369:29995,38370:35036,38371:36628,38372:31298,38373:21215,38374:22675,38375:24917,38376:25098,38377:26286,38378:27597,38379:31807,38380:33769,38381:20515,38382:20472,38383:21253,38384:21574,38385:22577,38386:22857,38387:23453,38388:23792,38389:23791,38390:23849,38391:24214,38392:25265,38393:25447,38394:25918,38395:26041,38396:26379,38464:27861,38465:27873,38466:28921,38467:30770,38468:32299,38469:32990,38470:33459,38471:33804,38472:34028,38473:34562,38474:35090,38475:35370,38476:35914,38477:37030,38478:37586,38479:39165,38480:40179,38481:40300,38482:20047,38483:20129,38484:20621,38485:21078,38486:22346,38487:22952,38488:24125,38489:24536,38490:24537,38491:25151,38492:26292,38493:26395,38494:26576,38495:26834,38496:20882,38497:32033,38498:32938,38499:33192,38500:35584,38501:35980,38502:36031,38503:37502,38504:38450,38505:21536,38506:38956,38507:21271,38508:20693,38509:21340,38510:22696,38511:25778,38512:26420,38513:29287,38514:30566,38515:31302,38516:37350,38517:21187,38518:27809,38519:27526,38520:22528,38521:24140,38522:22868,38523:26412,38524:32763,38525:20961,38526:30406,38528:25705,38529:30952,38530:39764,38531:40635,38532:22475,38533:22969,38534:26151,38535:26522,38536:27598,38537:21737,38538:27097,38539:24149,38540:33180,38541:26517,38542:39850,38543:26622,38544:40018,38545:26717,38546:20134,38547:20451,38548:21448,38549:25273,38550:26411,38551:27819,38552:36804,38553:20397,38554:32365,38555:40639,38556:19975,38557:24930,38558:28288,38559:28459,38560:34067,38561:21619,38562:26410,38563:39749,38564:24051,38565:31637,38566:23724,38567:23494,38568:34588,38569:28234,38570:34001,38571:31252,38572:33032,38573:22937,38574:31885,38575:27665,38576:30496,38577:21209,38578:22818,38579:28961,38580:29279,38581:30683,38582:38695,38583:40289,38584:26891,38585:23167,38586:23064,38587:20901,38588:21517,38589:21629,38590:26126,38591:30431,38592:36855,38593:37528,38594:40180,38595:23018,38596:29277,38597:28357,38598:20813,38599:26825,38600:32191,38601:32236,38602:38754,38603:40634,38604:25720,38605:27169,38606:33538,38607:22916,38608:23391,38609:27611,38610:29467,38611:30450,38612:32178,38613:32791,38614:33945,38615:20786,38616:26408,38617:40665,38618:30446,38619:26466,38620:21247,38621:39173,38622:23588,38623:25147,38624:31870,38625:36016,38626:21839,38627:24758,38628:32011,38629:38272,38630:21249,38631:20063,38632:20918,38633:22812,38634:29242,38635:32822,38636:37326,38637:24357,38638:30690,38639:21380,38640:24441,38641:32004,38642:34220,38643:35379,38644:36493,38645:38742,38646:26611,38647:34222,38648:37971,38649:24841,38650:24840,38651:27833,38652:30290,38720:35565,38721:36664,38722:21807,38723:20305,38724:20778,38725:21191,38726:21451,38727:23461,38728:24189,38729:24736,38730:24962,38731:25558,38732:26377,38733:26586,38734:28263,38735:28044,38736:29494,38737:29495,38738:30001,38739:31056,38740:35029,38741:35480,38742:36938,38743:37009,38744:37109,38745:38596,38746:34701,38747:22805,38748:20104,38749:20313,38750:19982,38751:35465,38752:36671,38753:38928,38754:20653,38755:24188,38756:22934,38757:23481,38758:24248,38759:25562,38760:25594,38761:25793,38762:26332,38763:26954,38764:27096,38765:27915,38766:28342,38767:29076,38768:29992,38769:31407,38770:32650,38771:32768,38772:33865,38773:33993,38774:35201,38775:35617,38776:36362,38777:36965,38778:38525,38779:39178,38780:24958,38781:25233,38782:27442,38784:27779,38785:28020,38786:32716,38787:32764,38788:28096,38789:32645,38790:34746,38791:35064,38792:26469,38793:33713,38794:38972,38795:38647,38796:27931,38797:32097,38798:33853,38799:37226,38800:20081,38801:21365,38802:23888,38803:27396,38804:28651,38805:34253,38806:34349,38807:35239,38808:21033,38809:21519,38810:23653,38811:26446,38812:26792,38813:29702,38814:29827,38815:30178,38816:35023,38817:35041,38818:37324,38819:38626,38820:38520,38821:24459,38822:29575,38823:31435,38824:33870,38825:25504,38826:30053,38827:21129,38828:27969,38829:28316,38830:29705,38831:30041,38832:30827,38833:31890,38834:38534,38835:31452,38836:40845,38837:20406,38838:24942,38839:26053,38840:34396,38841:20102,38842:20142,38843:20698,38844:20001,38845:20940,38846:23534,38847:26009,38848:26753,38849:28092,38850:29471,38851:30274,38852:30637,38853:31260,38854:31975,38855:33391,38856:35538,38857:36988,38858:37327,38859:38517,38860:38936,38861:21147,38862:32209,38863:20523,38864:21400,38865:26519,38866:28107,38867:29136,38868:29747,38869:33256,38870:36650,38871:38563,38872:40023,38873:40607,38874:29792,38875:22593,38876:28057,38877:32047,38878:39006,38879:20196,38880:20278,38881:20363,38882:20919,38883:21169,38884:23994,38885:24604,38886:29618,38887:31036,38888:33491,38889:37428,38890:38583,38891:38646,38892:38666,38893:40599,38894:40802,38895:26278,38896:27508,38897:21015,38898:21155,38899:28872,38900:35010,38901:24265,38902:24651,38903:24976,38904:28451,38905:29001,38906:31806,38907:32244,38908:32879,38976:34030,38977:36899,38978:37676,38979:21570,38980:39791,38981:27347,38982:28809,38983:36034,38984:36335,38985:38706,38986:21172,38987:23105,38988:24266,38989:24324,38990:26391,38991:27004,38992:27028,38993:28010,38994:28431,38995:29282,38996:29436,38997:31725,38998:32769,38999:32894,39e3:34635,39001:37070,39002:20845,39003:40595,39004:31108,39005:32907,39006:37682,39007:35542,39008:20525,39009:21644,39010:35441,39011:27498,39012:36036,39013:33031,39014:24785,39015:26528,39016:40434,39017:20121,39018:20120,39019:39952,39020:35435,39021:34241,39022:34152,39023:26880,39024:28286,39025:30871,39026:33109,39071:24332,39072:19984,39073:19989,39074:20010,39075:20017,39076:20022,39077:20028,39078:20031,39079:20034,39080:20054,39081:20056,39082:20098,39083:20101,39084:35947,39085:20106,39086:33298,39087:24333,39088:20110,39089:20126,39090:20127,39091:20128,39092:20130,39093:20144,39094:20147,39095:20150,39096:20174,39097:20173,39098:20164,39099:20166,39100:20162,39101:20183,39102:20190,39103:20205,39104:20191,39105:20215,39106:20233,39107:20314,39108:20272,39109:20315,39110:20317,39111:20311,39112:20295,39113:20342,39114:20360,39115:20367,39116:20376,39117:20347,39118:20329,39119:20336,39120:20369,39121:20335,39122:20358,39123:20374,39124:20760,39125:20436,39126:20447,39127:20430,39128:20440,39129:20443,39130:20433,39131:20442,39132:20432,39133:20452,39134:20453,39135:20506,39136:20520,39137:20500,39138:20522,39139:20517,39140:20485,39141:20252,39142:20470,39143:20513,39144:20521,39145:20524,39146:20478,39147:20463,39148:20497,39149:20486,39150:20547,39151:20551,39152:26371,39153:20565,39154:20560,39155:20552,39156:20570,39157:20566,39158:20588,39159:20600,39160:20608,39161:20634,39162:20613,39163:20660,39164:20658,39232:20681,39233:20682,39234:20659,39235:20674,39236:20694,39237:20702,39238:20709,39239:20717,39240:20707,39241:20718,39242:20729,39243:20725,39244:20745,39245:20737,39246:20738,39247:20758,39248:20757,39249:20756,39250:20762,39251:20769,39252:20794,39253:20791,39254:20796,39255:20795,39256:20799,39257:20800,39258:20818,39259:20812,39260:20820,39261:20834,39262:31480,39263:20841,39264:20842,39265:20846,39266:20864,39267:20866,39268:22232,39269:20876,39270:20873,39271:20879,39272:20881,39273:20883,39274:20885,39275:20886,39276:20900,39277:20902,39278:20898,39279:20905,39280:20906,39281:20907,39282:20915,39283:20913,39284:20914,39285:20912,39286:20917,39287:20925,39288:20933,39289:20937,39290:20955,39291:20960,39292:34389,39293:20969,39294:20973,39296:20976,39297:20981,39298:20990,39299:20996,39300:21003,39301:21012,39302:21006,39303:21031,39304:21034,39305:21038,39306:21043,39307:21049,39308:21071,39309:21060,39310:21067,39311:21068,39312:21086,39313:21076,39314:21098,39315:21108,39316:21097,39317:21107,39318:21119,39319:21117,39320:21133,39321:21140,39322:21138,39323:21105,39324:21128,39325:21137,39326:36776,39327:36775,39328:21164,39329:21165,39330:21180,39331:21173,39332:21185,39333:21197,39334:21207,39335:21214,39336:21219,39337:21222,39338:39149,39339:21216,39340:21235,39341:21237,39342:21240,39343:21241,39344:21254,39345:21256,39346:30008,39347:21261,39348:21264,39349:21263,39350:21269,39351:21274,39352:21283,39353:21295,39354:21297,39355:21299,39356:21304,39357:21312,39358:21318,39359:21317,39360:19991,39361:21321,39362:21325,39363:20950,39364:21342,39365:21353,39366:21358,39367:22808,39368:21371,39369:21367,39370:21378,39371:21398,39372:21408,39373:21414,39374:21413,39375:21422,39376:21424,39377:21430,39378:21443,39379:31762,39380:38617,39381:21471,39382:26364,39383:29166,39384:21486,39385:21480,39386:21485,39387:21498,39388:21505,39389:21565,39390:21568,39391:21548,39392:21549,39393:21564,39394:21550,39395:21558,39396:21545,39397:21533,39398:21582,39399:21647,39400:21621,39401:21646,39402:21599,39403:21617,39404:21623,39405:21616,39406:21650,39407:21627,39408:21632,39409:21622,39410:21636,39411:21648,39412:21638,39413:21703,39414:21666,39415:21688,39416:21669,39417:21676,39418:21700,39419:21704,39420:21672,39488:21675,39489:21698,39490:21668,39491:21694,39492:21692,39493:21720,39494:21733,39495:21734,39496:21775,39497:21780,39498:21757,39499:21742,39500:21741,39501:21754,39502:21730,39503:21817,39504:21824,39505:21859,39506:21836,39507:21806,39508:21852,39509:21829,39510:21846,39511:21847,39512:21816,39513:21811,39514:21853,39515:21913,39516:21888,39517:21679,39518:21898,39519:21919,39520:21883,39521:21886,39522:21912,39523:21918,39524:21934,39525:21884,39526:21891,39527:21929,39528:21895,39529:21928,39530:21978,39531:21957,39532:21983,39533:21956,39534:21980,39535:21988,39536:21972,39537:22036,39538:22007,39539:22038,39540:22014,39541:22013,39542:22043,39543:22009,39544:22094,39545:22096,39546:29151,39547:22068,39548:22070,39549:22066,39550:22072,39552:22123,39553:22116,39554:22063,39555:22124,39556:22122,39557:22150,39558:22144,39559:22154,39560:22176,39561:22164,39562:22159,39563:22181,39564:22190,39565:22198,39566:22196,39567:22210,39568:22204,39569:22209,39570:22211,39571:22208,39572:22216,39573:22222,39574:22225,39575:22227,39576:22231,39577:22254,39578:22265,39579:22272,39580:22271,39581:22276,39582:22281,39583:22280,39584:22283,39585:22285,39586:22291,39587:22296,39588:22294,39589:21959,39590:22300,39591:22310,39592:22327,39593:22328,39594:22350,39595:22331,39596:22336,39597:22351,39598:22377,39599:22464,39600:22408,39601:22369,39602:22399,39603:22409,39604:22419,39605:22432,39606:22451,39607:22436,39608:22442,39609:22448,39610:22467,39611:22470,39612:22484,39613:22482,39614:22483,39615:22538,39616:22486,39617:22499,39618:22539,39619:22553,39620:22557,39621:22642,39622:22561,39623:22626,39624:22603,39625:22640,39626:27584,39627:22610,39628:22589,39629:22649,39630:22661,39631:22713,39632:22687,39633:22699,39634:22714,39635:22750,39636:22715,39637:22712,39638:22702,39639:22725,39640:22739,39641:22737,39642:22743,39643:22745,39644:22744,39645:22757,39646:22748,39647:22756,39648:22751,39649:22767,39650:22778,39651:22777,39652:22779,39653:22780,39654:22781,39655:22786,39656:22794,39657:22800,39658:22811,39659:26790,39660:22821,39661:22828,39662:22829,39663:22834,39664:22840,39665:22846,39666:31442,39667:22869,39668:22864,39669:22862,39670:22874,39671:22872,39672:22882,39673:22880,39674:22887,39675:22892,39676:22889,39744:22904,39745:22913,39746:22941,39747:20318,39748:20395,39749:22947,39750:22962,39751:22982,39752:23016,39753:23004,39754:22925,39755:23001,39756:23002,39757:23077,39758:23071,39759:23057,39760:23068,39761:23049,39762:23066,39763:23104,39764:23148,39765:23113,39766:23093,39767:23094,39768:23138,39769:23146,39770:23194,39771:23228,39772:23230,39773:23243,39774:23234,39775:23229,39776:23267,39777:23255,39778:23270,39779:23273,39780:23254,39781:23290,39782:23291,39783:23308,39784:23307,39785:23318,39786:23346,39787:23248,39788:23338,39789:23350,39790:23358,39791:23363,39792:23365,39793:23360,39794:23377,39795:23381,39796:23386,39797:23387,39798:23397,39799:23401,39800:23408,39801:23411,39802:23413,39803:23416,39804:25992,39805:23418,39806:23424,39808:23427,39809:23462,39810:23480,39811:23491,39812:23495,39813:23497,39814:23508,39815:23504,39816:23524,39817:23526,39818:23522,39819:23518,39820:23525,39821:23531,39822:23536,39823:23542,39824:23539,39825:23557,39826:23559,39827:23560,39828:23565,39829:23571,39830:23584,39831:23586,39832:23592,39833:23608,39834:23609,39835:23617,39836:23622,39837:23630,39838:23635,39839:23632,39840:23631,39841:23409,39842:23660,39843:23662,39844:20066,39845:23670,39846:23673,39847:23692,39848:23697,39849:23700,39850:22939,39851:23723,39852:23739,39853:23734,39854:23740,39855:23735,39856:23749,39857:23742,39858:23751,39859:23769,39860:23785,39861:23805,39862:23802,39863:23789,39864:23948,39865:23786,39866:23819,39867:23829,39868:23831,39869:23900,39870:23839,39871:23835,39872:23825,39873:23828,39874:23842,39875:23834,39876:23833,39877:23832,39878:23884,39879:23890,39880:23886,39881:23883,39882:23916,39883:23923,39884:23926,39885:23943,39886:23940,39887:23938,39888:23970,39889:23965,39890:23980,39891:23982,39892:23997,39893:23952,39894:23991,39895:23996,39896:24009,39897:24013,39898:24019,39899:24018,39900:24022,39901:24027,39902:24043,39903:24050,39904:24053,39905:24075,39906:24090,39907:24089,39908:24081,39909:24091,39910:24118,39911:24119,39912:24132,39913:24131,39914:24128,39915:24142,39916:24151,39917:24148,39918:24159,39919:24162,39920:24164,39921:24135,39922:24181,39923:24182,39924:24186,39925:40636,39926:24191,39927:24224,39928:24257,39929:24258,39930:24264,39931:24272,39932:24271,4e4:24278,40001:24291,40002:24285,40003:24282,40004:24283,40005:24290,40006:24289,40007:24296,40008:24297,40009:24300,40010:24305,40011:24307,40012:24304,40013:24308,40014:24312,40015:24318,40016:24323,40017:24329,40018:24413,40019:24412,40020:24331,40021:24337,40022:24342,40023:24361,40024:24365,40025:24376,40026:24385,40027:24392,40028:24396,40029:24398,40030:24367,40031:24401,40032:24406,40033:24407,40034:24409,40035:24417,40036:24429,40037:24435,40038:24439,40039:24451,40040:24450,40041:24447,40042:24458,40043:24456,40044:24465,40045:24455,40046:24478,40047:24473,40048:24472,40049:24480,40050:24488,40051:24493,40052:24508,40053:24534,40054:24571,40055:24548,40056:24568,40057:24561,40058:24541,40059:24755,40060:24575,40061:24609,40062:24672,40064:24601,40065:24592,40066:24617,40067:24590,40068:24625,40069:24603,40070:24597,40071:24619,40072:24614,40073:24591,40074:24634,40075:24666,40076:24641,40077:24682,40078:24695,40079:24671,40080:24650,40081:24646,40082:24653,40083:24675,40084:24643,40085:24676,40086:24642,40087:24684,40088:24683,40089:24665,40090:24705,40091:24717,40092:24807,40093:24707,40094:24730,40095:24708,40096:24731,40097:24726,40098:24727,40099:24722,40100:24743,40101:24715,40102:24801,40103:24760,40104:24800,40105:24787,40106:24756,40107:24560,40108:24765,40109:24774,40110:24757,40111:24792,40112:24909,40113:24853,40114:24838,40115:24822,40116:24823,40117:24832,40118:24820,40119:24826,40120:24835,40121:24865,40122:24827,40123:24817,40124:24845,40125:24846,40126:24903,40127:24894,40128:24872,40129:24871,40130:24906,40131:24895,40132:24892,40133:24876,40134:24884,40135:24893,40136:24898,40137:24900,40138:24947,40139:24951,40140:24920,40141:24921,40142:24922,40143:24939,40144:24948,40145:24943,40146:24933,40147:24945,40148:24927,40149:24925,40150:24915,40151:24949,40152:24985,40153:24982,40154:24967,40155:25004,40156:24980,40157:24986,40158:24970,40159:24977,40160:25003,40161:25006,40162:25036,40163:25034,40164:25033,40165:25079,40166:25032,40167:25027,40168:25030,40169:25018,40170:25035,40171:32633,40172:25037,40173:25062,40174:25059,40175:25078,40176:25082,40177:25076,40178:25087,40179:25085,40180:25084,40181:25086,40182:25088,40183:25096,40184:25097,40185:25101,40186:25100,40187:25108,40188:25115,40256:25118,40257:25121,40258:25130,40259:25134,40260:25136,40261:25138,40262:25139,40263:25153,40264:25166,40265:25182,40266:25187,40267:25179,40268:25184,40269:25192,40270:25212,40271:25218,40272:25225,40273:25214,40274:25234,40275:25235,40276:25238,40277:25300,40278:25219,40279:25236,40280:25303,40281:25297,40282:25275,40283:25295,40284:25343,40285:25286,40286:25812,40287:25288,40288:25308,40289:25292,40290:25290,40291:25282,40292:25287,40293:25243,40294:25289,40295:25356,40296:25326,40297:25329,40298:25383,40299:25346,40300:25352,40301:25327,40302:25333,40303:25424,40304:25406,40305:25421,40306:25628,40307:25423,40308:25494,40309:25486,40310:25472,40311:25515,40312:25462,40313:25507,40314:25487,40315:25481,40316:25503,40317:25525,40318:25451,40320:25449,40321:25534,40322:25577,40323:25536,40324:25542,40325:25571,40326:25545,40327:25554,40328:25590,40329:25540,40330:25622,40331:25652,40332:25606,40333:25619,40334:25638,40335:25654,40336:25885,40337:25623,40338:25640,40339:25615,40340:25703,40341:25711,40342:25718,40343:25678,40344:25898,40345:25749,40346:25747,40347:25765,40348:25769,40349:25736,40350:25788,40351:25818,40352:25810,40353:25797,40354:25799,40355:25787,40356:25816,40357:25794,40358:25841,40359:25831,40360:33289,40361:25824,40362:25825,40363:25260,40364:25827,40365:25839,40366:25900,40367:25846,40368:25844,40369:25842,40370:25850,40371:25856,40372:25853,40373:25880,40374:25884,40375:25861,40376:25892,40377:25891,40378:25899,40379:25908,40380:25909,40381:25911,40382:25910,40383:25912,40384:30027,40385:25928,40386:25942,40387:25941,40388:25933,40389:25944,40390:25950,40391:25949,40392:25970,40393:25976,40394:25986,40395:25987,40396:35722,40397:26011,40398:26015,40399:26027,40400:26039,40401:26051,40402:26054,40403:26049,40404:26052,40405:26060,40406:26066,40407:26075,40408:26073,40409:26080,40410:26081,40411:26097,40412:26482,40413:26122,40414:26115,40415:26107,40416:26483,40417:26165,40418:26166,40419:26164,40420:26140,40421:26191,40422:26180,40423:26185,40424:26177,40425:26206,40426:26205,40427:26212,40428:26215,40429:26216,40430:26207,40431:26210,40432:26224,40433:26243,40434:26248,40435:26254,40436:26249,40437:26244,40438:26264,40439:26269,40440:26305,40441:26297,40442:26313,40443:26302,40444:26300,40512:26308,40513:26296,40514:26326,40515:26330,40516:26336,40517:26175,40518:26342,40519:26345,40520:26352,40521:26357,40522:26359,40523:26383,40524:26390,40525:26398,40526:26406,40527:26407,40528:38712,40529:26414,40530:26431,40531:26422,40532:26433,40533:26424,40534:26423,40535:26438,40536:26462,40537:26464,40538:26457,40539:26467,40540:26468,40541:26505,40542:26480,40543:26537,40544:26492,40545:26474,40546:26508,40547:26507,40548:26534,40549:26529,40550:26501,40551:26551,40552:26607,40553:26548,40554:26604,40555:26547,40556:26601,40557:26552,40558:26596,40559:26590,40560:26589,40561:26594,40562:26606,40563:26553,40564:26574,40565:26566,40566:26599,40567:27292,40568:26654,40569:26694,40570:26665,40571:26688,40572:26701,40573:26674,40574:26702,40576:26803,40577:26667,40578:26713,40579:26723,40580:26743,40581:26751,40582:26783,40583:26767,40584:26797,40585:26772,40586:26781,40587:26779,40588:26755,40589:27310,40590:26809,40591:26740,40592:26805,40593:26784,40594:26810,40595:26895,40596:26765,40597:26750,40598:26881,40599:26826,40600:26888,40601:26840,40602:26914,40603:26918,40604:26849,40605:26892,40606:26829,40607:26836,40608:26855,40609:26837,40610:26934,40611:26898,40612:26884,40613:26839,40614:26851,40615:26917,40616:26873,40617:26848,40618:26863,40619:26920,40620:26922,40621:26906,40622:26915,40623:26913,40624:26822,40625:27001,40626:26999,40627:26972,40628:27e3,40629:26987,40630:26964,40631:27006,40632:26990,40633:26937,40634:26996,40635:26941,40636:26969,40637:26928,40638:26977,40639:26974,40640:26973,40641:27009,40642:26986,40643:27058,40644:27054,40645:27088,40646:27071,40647:27073,40648:27091,40649:27070,40650:27086,40651:23528,40652:27082,40653:27101,40654:27067,40655:27075,40656:27047,40657:27182,40658:27025,40659:27040,40660:27036,40661:27029,40662:27060,40663:27102,40664:27112,40665:27138,40666:27163,40667:27135,40668:27402,40669:27129,40670:27122,40671:27111,40672:27141,40673:27057,40674:27166,40675:27117,40676:27156,40677:27115,40678:27146,40679:27154,40680:27329,40681:27171,40682:27155,40683:27204,40684:27148,40685:27250,40686:27190,40687:27256,40688:27207,40689:27234,40690:27225,40691:27238,40692:27208,40693:27192,40694:27170,40695:27280,40696:27277,40697:27296,40698:27268,40699:27298,40700:27299,40768:27287,40769:34327,40770:27323,40771:27331,40772:27330,40773:27320,40774:27315,40775:27308,40776:27358,40777:27345,40778:27359,40779:27306,40780:27354,40781:27370,40782:27387,40783:27397,40784:34326,40785:27386,40786:27410,40787:27414,40788:39729,40789:27423,40790:27448,40791:27447,40792:30428,40793:27449,40794:39150,40795:27463,40796:27459,40797:27465,40798:27472,40799:27481,40800:27476,40801:27483,40802:27487,40803:27489,40804:27512,40805:27513,40806:27519,40807:27520,40808:27524,40809:27523,40810:27533,40811:27544,40812:27541,40813:27550,40814:27556,40815:27562,40816:27563,40817:27567,40818:27570,40819:27569,40820:27571,40821:27575,40822:27580,40823:27590,40824:27595,40825:27603,40826:27615,40827:27628,40828:27627,40829:27635,40830:27631,40832:40638,40833:27656,40834:27667,40835:27668,40836:27675,40837:27684,40838:27683,40839:27742,40840:27733,40841:27746,40842:27754,40843:27778,40844:27789,40845:27802,40846:27777,40847:27803,40848:27774,40849:27752,40850:27763,40851:27794,40852:27792,40853:27844,40854:27889,40855:27859,40856:27837,40857:27863,40858:27845,40859:27869,40860:27822,40861:27825,40862:27838,40863:27834,40864:27867,40865:27887,40866:27865,40867:27882,40868:27935,40869:34893,40870:27958,40871:27947,40872:27965,40873:27960,40874:27929,40875:27957,40876:27955,40877:27922,40878:27916,40879:28003,40880:28051,40881:28004,40882:27994,40883:28025,40884:27993,40885:28046,40886:28053,40887:28644,40888:28037,40889:28153,40890:28181,40891:28170,40892:28085,40893:28103,40894:28134,40895:28088,40896:28102,40897:28140,40898:28126,40899:28108,40900:28136,40901:28114,40902:28101,40903:28154,40904:28121,40905:28132,40906:28117,40907:28138,40908:28142,40909:28205,40910:28270,40911:28206,40912:28185,40913:28274,40914:28255,40915:28222,40916:28195,40917:28267,40918:28203,40919:28278,40920:28237,40921:28191,40922:28227,40923:28218,40924:28238,40925:28196,40926:28415,40927:28189,40928:28216,40929:28290,40930:28330,40931:28312,40932:28361,40933:28343,40934:28371,40935:28349,40936:28335,40937:28356,40938:28338,40939:28372,40940:28373,40941:28303,40942:28325,40943:28354,40944:28319,40945:28481,40946:28433,40947:28748,40948:28396,40949:28408,40950:28414,40951:28479,40952:28402,40953:28465,40954:28399,40955:28466,40956:28364,161:65377,162:65378,163:65379,164:65380,165:65381,166:65382,167:65383,168:65384,169:65385,170:65386,171:65387,172:65388,173:65389,174:65390,175:65391,176:65392,177:65393,178:65394,179:65395,180:65396,181:65397,182:65398,183:65399,184:65400,185:65401,186:65402,187:65403,188:65404,189:65405,190:65406,191:65407,192:65408,193:65409,194:65410,195:65411,196:65412,197:65413,198:65414,199:65415,200:65416,201:65417,202:65418,203:65419,204:65420,205:65421,206:65422,207:65423,208:65424,209:65425,210:65426,211:65427,212:65428,213:65429,214:65430,215:65431,216:65432,217:65433,218:65434,219:65435,220:65436,221:65437,222:65438,223:65439,57408:28478,57409:28435,57410:28407,57411:28550,57412:28538,57413:28536,57414:28545,57415:28544,57416:28527,57417:28507,57418:28659,57419:28525,57420:28546,57421:28540,57422:28504,57423:28558,57424:28561,57425:28610,57426:28518,57427:28595,57428:28579,57429:28577,57430:28580,57431:28601,57432:28614,57433:28586,57434:28639,57435:28629,57436:28652,57437:28628,57438:28632,57439:28657,57440:28654,57441:28635,57442:28681,57443:28683,57444:28666,57445:28689,57446:28673,57447:28687,57448:28670,57449:28699,57450:28698,57451:28532,57452:28701,57453:28696,57454:28703,57455:28720,57456:28734,57457:28722,57458:28753,57459:28771,57460:28825,57461:28818,57462:28847,57463:28913,57464:28844,57465:28856,57466:28851,57467:28846,57468:28895,57469:28875,57470:28893,57472:28889,57473:28937,57474:28925,57475:28956,57476:28953,57477:29029,57478:29013,57479:29064,57480:29030,57481:29026,57482:29004,57483:29014,57484:29036,57485:29071,57486:29179,57487:29060,57488:29077,57489:29096,57490:29100,57491:29143,57492:29113,57493:29118,57494:29138,57495:29129,57496:29140,57497:29134,57498:29152,57499:29164,57500:29159,57501:29173,57502:29180,57503:29177,57504:29183,57505:29197,57506:29200,57507:29211,57508:29224,57509:29229,57510:29228,57511:29232,57512:29234,57513:29243,57514:29244,57515:29247,57516:29248,57517:29254,57518:29259,57519:29272,57520:29300,57521:29310,57522:29314,57523:29313,57524:29319,57525:29330,57526:29334,57527:29346,57528:29351,57529:29369,57530:29362,57531:29379,57532:29382,57533:29380,57534:29390,57535:29394,57536:29410,57537:29408,57538:29409,57539:29433,57540:29431,57541:20495,57542:29463,57543:29450,57544:29468,57545:29462,57546:29469,57547:29492,57548:29487,57549:29481,57550:29477,57551:29502,57552:29518,57553:29519,57554:40664,57555:29527,57556:29546,57557:29544,57558:29552,57559:29560,57560:29557,57561:29563,57562:29562,57563:29640,57564:29619,57565:29646,57566:29627,57567:29632,57568:29669,57569:29678,57570:29662,57571:29858,57572:29701,57573:29807,57574:29733,57575:29688,57576:29746,57577:29754,57578:29781,57579:29759,57580:29791,57581:29785,57582:29761,57583:29788,57584:29801,57585:29808,57586:29795,57587:29802,57588:29814,57589:29822,57590:29835,57591:29854,57592:29863,57593:29898,57594:29903,57595:29908,57596:29681,57664:29920,57665:29923,57666:29927,57667:29929,57668:29934,57669:29938,57670:29936,57671:29937,57672:29944,57673:29943,57674:29956,57675:29955,57676:29957,57677:29964,57678:29966,57679:29965,57680:29973,57681:29971,57682:29982,57683:29990,57684:29996,57685:30012,57686:30020,57687:30029,57688:30026,57689:30025,57690:30043,57691:30022,57692:30042,57693:30057,57694:30052,57695:30055,57696:30059,57697:30061,57698:30072,57699:30070,57700:30086,57701:30087,57702:30068,57703:30090,57704:30089,57705:30082,57706:30100,57707:30106,57708:30109,57709:30117,57710:30115,57711:30146,57712:30131,57713:30147,57714:30133,57715:30141,57716:30136,57717:30140,57718:30129,57719:30157,57720:30154,57721:30162,57722:30169,57723:30179,57724:30174,57725:30206,57726:30207,57728:30204,57729:30209,57730:30192,57731:30202,57732:30194,57733:30195,57734:30219,57735:30221,57736:30217,57737:30239,57738:30247,57739:30240,57740:30241,57741:30242,57742:30244,57743:30260,57744:30256,57745:30267,57746:30279,57747:30280,57748:30278,57749:30300,57750:30296,57751:30305,57752:30306,57753:30312,57754:30313,57755:30314,57756:30311,57757:30316,57758:30320,57759:30322,57760:30326,57761:30328,57762:30332,57763:30336,57764:30339,57765:30344,57766:30347,57767:30350,57768:30358,57769:30355,57770:30361,57771:30362,57772:30384,57773:30388,57774:30392,57775:30393,57776:30394,57777:30402,57778:30413,57779:30422,57780:30418,57781:30430,57782:30433,57783:30437,57784:30439,57785:30442,57786:34351,57787:30459,57788:30472,57789:30471,57790:30468,57791:30505,57792:30500,57793:30494,57794:30501,57795:30502,57796:30491,57797:30519,57798:30520,57799:30535,57800:30554,57801:30568,57802:30571,57803:30555,57804:30565,57805:30591,57806:30590,57807:30585,57808:30606,57809:30603,57810:30609,57811:30624,57812:30622,57813:30640,57814:30646,57815:30649,57816:30655,57817:30652,57818:30653,57819:30651,57820:30663,57821:30669,57822:30679,57823:30682,57824:30684,57825:30691,57826:30702,57827:30716,57828:30732,57829:30738,57830:31014,57831:30752,57832:31018,57833:30789,57834:30862,57835:30836,57836:30854,57837:30844,57838:30874,57839:30860,57840:30883,57841:30901,57842:30890,57843:30895,57844:30929,57845:30918,57846:30923,57847:30932,57848:30910,57849:30908,57850:30917,57851:30922,57852:30956,57920:30951,57921:30938,57922:30973,57923:30964,57924:30983,57925:30994,57926:30993,57927:31001,57928:31020,57929:31019,57930:31040,57931:31072,57932:31063,57933:31071,57934:31066,57935:31061,57936:31059,57937:31098,57938:31103,57939:31114,57940:31133,57941:31143,57942:40779,57943:31146,57944:31150,57945:31155,57946:31161,57947:31162,57948:31177,57949:31189,57950:31207,57951:31212,57952:31201,57953:31203,57954:31240,57955:31245,57956:31256,57957:31257,57958:31264,57959:31263,57960:31104,57961:31281,57962:31291,57963:31294,57964:31287,57965:31299,57966:31319,57967:31305,57968:31329,57969:31330,57970:31337,57971:40861,57972:31344,57973:31353,57974:31357,57975:31368,57976:31383,57977:31381,57978:31384,57979:31382,57980:31401,57981:31432,57982:31408,57984:31414,57985:31429,57986:31428,57987:31423,57988:36995,57989:31431,57990:31434,57991:31437,57992:31439,57993:31445,57994:31443,57995:31449,57996:31450,57997:31453,57998:31457,57999:31458,58e3:31462,58001:31469,58002:31472,58003:31490,58004:31503,58005:31498,58006:31494,58007:31539,58008:31512,58009:31513,58010:31518,58011:31541,58012:31528,58013:31542,58014:31568,58015:31610,58016:31492,58017:31565,58018:31499,58019:31564,58020:31557,58021:31605,58022:31589,58023:31604,58024:31591,58025:31600,58026:31601,58027:31596,58028:31598,58029:31645,58030:31640,58031:31647,58032:31629,58033:31644,58034:31642,58035:31627,58036:31634,58037:31631,58038:31581,58039:31641,58040:31691,58041:31681,58042:31692,58043:31695,58044:31668,58045:31686,58046:31709,58047:31721,58048:31761,58049:31764,58050:31718,58051:31717,58052:31840,58053:31744,58054:31751,58055:31763,58056:31731,58057:31735,58058:31767,58059:31757,58060:31734,58061:31779,58062:31783,58063:31786,58064:31775,58065:31799,58066:31787,58067:31805,58068:31820,58069:31811,58070:31828,58071:31823,58072:31808,58073:31824,58074:31832,58075:31839,58076:31844,58077:31830,58078:31845,58079:31852,58080:31861,58081:31875,58082:31888,58083:31908,58084:31917,58085:31906,58086:31915,58087:31905,58088:31912,58089:31923,58090:31922,58091:31921,58092:31918,58093:31929,58094:31933,58095:31936,58096:31941,58097:31938,58098:31960,58099:31954,58100:31964,58101:31970,58102:39739,58103:31983,58104:31986,58105:31988,58106:31990,58107:31994,58108:32006,58176:32002,58177:32028,58178:32021,58179:32010,58180:32069,58181:32075,58182:32046,58183:32050,58184:32063,58185:32053,58186:32070,58187:32115,58188:32086,58189:32078,58190:32114,58191:32104,58192:32110,58193:32079,58194:32099,58195:32147,58196:32137,58197:32091,58198:32143,58199:32125,58200:32155,58201:32186,58202:32174,58203:32163,58204:32181,58205:32199,58206:32189,58207:32171,58208:32317,58209:32162,58210:32175,58211:32220,58212:32184,58213:32159,58214:32176,58215:32216,58216:32221,58217:32228,58218:32222,58219:32251,58220:32242,58221:32225,58222:32261,58223:32266,58224:32291,58225:32289,58226:32274,58227:32305,58228:32287,58229:32265,58230:32267,58231:32290,58232:32326,58233:32358,58234:32315,58235:32309,58236:32313,58237:32323,58238:32311,58240:32306,58241:32314,58242:32359,58243:32349,58244:32342,58245:32350,58246:32345,58247:32346,58248:32377,58249:32362,58250:32361,58251:32380,58252:32379,58253:32387,58254:32213,58255:32381,58256:36782,58257:32383,58258:32392,58259:32393,58260:32396,58261:32402,58262:32400,58263:32403,58264:32404,58265:32406,58266:32398,58267:32411,58268:32412,58269:32568,58270:32570,58271:32581,58272:32588,58273:32589,58274:32590,58275:32592,58276:32593,58277:32597,58278:32596,58279:32600,58280:32607,58281:32608,58282:32616,58283:32617,58284:32615,58285:32632,58286:32642,58287:32646,58288:32643,58289:32648,58290:32647,58291:32652,58292:32660,58293:32670,58294:32669,58295:32666,58296:32675,58297:32687,58298:32690,58299:32697,58300:32686,58301:32694,58302:32696,58303:35697,58304:32709,58305:32710,58306:32714,58307:32725,58308:32724,58309:32737,58310:32742,58311:32745,58312:32755,58313:32761,58314:39132,58315:32774,58316:32772,58317:32779,58318:32786,58319:32792,58320:32793,58321:32796,58322:32801,58323:32808,58324:32831,58325:32827,58326:32842,58327:32838,58328:32850,58329:32856,58330:32858,58331:32863,58332:32866,58333:32872,58334:32883,58335:32882,58336:32880,58337:32886,58338:32889,58339:32893,58340:32895,58341:32900,58342:32902,58343:32901,58344:32923,58345:32915,58346:32922,58347:32941,58348:20880,58349:32940,58350:32987,58351:32997,58352:32985,58353:32989,58354:32964,58355:32986,58356:32982,58357:33033,58358:33007,58359:33009,58360:33051,58361:33065,58362:33059,58363:33071,58364:33099,58432:38539,58433:33094,58434:33086,58435:33107,58436:33105,58437:33020,58438:33137,58439:33134,58440:33125,58441:33126,58442:33140,58443:33155,58444:33160,58445:33162,58446:33152,58447:33154,58448:33184,58449:33173,58450:33188,58451:33187,58452:33119,58453:33171,58454:33193,58455:33200,58456:33205,58457:33214,58458:33208,58459:33213,58460:33216,58461:33218,58462:33210,58463:33225,58464:33229,58465:33233,58466:33241,58467:33240,58468:33224,58469:33242,58470:33247,58471:33248,58472:33255,58473:33274,58474:33275,58475:33278,58476:33281,58477:33282,58478:33285,58479:33287,58480:33290,58481:33293,58482:33296,58483:33302,58484:33321,58485:33323,58486:33336,58487:33331,58488:33344,58489:33369,58490:33368,58491:33373,58492:33370,58493:33375,58494:33380,58496:33378,58497:33384,58498:33386,58499:33387,58500:33326,58501:33393,58502:33399,58503:33400,58504:33406,58505:33421,58506:33426,58507:33451,58508:33439,58509:33467,58510:33452,58511:33505,58512:33507,58513:33503,58514:33490,58515:33524,58516:33523,58517:33530,58518:33683,58519:33539,58520:33531,58521:33529,58522:33502,58523:33542,58524:33500,58525:33545,58526:33497,58527:33589,58528:33588,58529:33558,58530:33586,58531:33585,58532:33600,58533:33593,58534:33616,58535:33605,58536:33583,58537:33579,58538:33559,58539:33560,58540:33669,58541:33690,58542:33706,58543:33695,58544:33698,58545:33686,58546:33571,58547:33678,58548:33671,58549:33674,58550:33660,58551:33717,58552:33651,58553:33653,58554:33696,58555:33673,58556:33704,58557:33780,58558:33811,58559:33771,58560:33742,58561:33789,58562:33795,58563:33752,58564:33803,58565:33729,58566:33783,58567:33799,58568:33760,58569:33778,58570:33805,58571:33826,58572:33824,58573:33725,58574:33848,58575:34054,58576:33787,58577:33901,58578:33834,58579:33852,58580:34138,58581:33924,58582:33911,58583:33899,58584:33965,58585:33902,58586:33922,58587:33897,58588:33862,58589:33836,58590:33903,58591:33913,58592:33845,58593:33994,58594:33890,58595:33977,58596:33983,58597:33951,58598:34009,58599:33997,58600:33979,58601:34010,58602:34e3,58603:33985,58604:33990,58605:34006,58606:33953,58607:34081,58608:34047,58609:34036,58610:34071,58611:34072,58612:34092,58613:34079,58614:34069,58615:34068,58616:34044,58617:34112,58618:34147,58619:34136,58620:34120,58688:34113,58689:34306,58690:34123,58691:34133,58692:34176,58693:34212,58694:34184,58695:34193,58696:34186,58697:34216,58698:34157,58699:34196,58700:34203,58701:34282,58702:34183,58703:34204,58704:34167,58705:34174,58706:34192,58707:34249,58708:34234,58709:34255,58710:34233,58711:34256,58712:34261,58713:34269,58714:34277,58715:34268,58716:34297,58717:34314,58718:34323,58719:34315,58720:34302,58721:34298,58722:34310,58723:34338,58724:34330,58725:34352,58726:34367,58727:34381,58728:20053,58729:34388,58730:34399,58731:34407,58732:34417,58733:34451,58734:34467,58735:34473,58736:34474,58737:34443,58738:34444,58739:34486,58740:34479,58741:34500,58742:34502,58743:34480,58744:34505,58745:34851,58746:34475,58747:34516,58748:34526,58749:34537,58750:34540,58752:34527,58753:34523,58754:34543,58755:34578,58756:34566,58757:34568,58758:34560,58759:34563,58760:34555,58761:34577,58762:34569,58763:34573,58764:34553,58765:34570,58766:34612,58767:34623,58768:34615,58769:34619,58770:34597,58771:34601,58772:34586,58773:34656,58774:34655,58775:34680,58776:34636,58777:34638,58778:34676,58779:34647,58780:34664,58781:34670,58782:34649,58783:34643,58784:34659,58785:34666,58786:34821,58787:34722,58788:34719,58789:34690,58790:34735,58791:34763,58792:34749,58793:34752,58794:34768,58795:38614,58796:34731,58797:34756,58798:34739,58799:34759,58800:34758,58801:34747,58802:34799,58803:34802,58804:34784,58805:34831,58806:34829,58807:34814,58808:34806,58809:34807,58810:34830,58811:34770,58812:34833,58813:34838,58814:34837,58815:34850,58816:34849,58817:34865,58818:34870,58819:34873,58820:34855,58821:34875,58822:34884,58823:34882,58824:34898,58825:34905,58826:34910,58827:34914,58828:34923,58829:34945,58830:34942,58831:34974,58832:34933,58833:34941,58834:34997,58835:34930,58836:34946,58837:34967,58838:34962,58839:34990,58840:34969,58841:34978,58842:34957,58843:34980,58844:34992,58845:35007,58846:34993,58847:35011,58848:35012,58849:35028,58850:35032,58851:35033,58852:35037,58853:35065,58854:35074,58855:35068,58856:35060,58857:35048,58858:35058,58859:35076,58860:35084,58861:35082,58862:35091,58863:35139,58864:35102,58865:35109,58866:35114,58867:35115,58868:35137,58869:35140,58870:35131,58871:35126,58872:35128,58873:35148,58874:35101,58875:35168,58876:35166,58944:35174,58945:35172,58946:35181,58947:35178,58948:35183,58949:35188,58950:35191,58951:35198,58952:35203,58953:35208,58954:35210,58955:35219,58956:35224,58957:35233,58958:35241,58959:35238,58960:35244,58961:35247,58962:35250,58963:35258,58964:35261,58965:35263,58966:35264,58967:35290,58968:35292,58969:35293,58970:35303,58971:35316,58972:35320,58973:35331,58974:35350,58975:35344,58976:35340,58977:35355,58978:35357,58979:35365,58980:35382,58981:35393,58982:35419,58983:35410,58984:35398,58985:35400,58986:35452,58987:35437,58988:35436,58989:35426,58990:35461,58991:35458,58992:35460,58993:35496,58994:35489,58995:35473,58996:35493,58997:35494,58998:35482,58999:35491,59e3:35524,59001:35533,59002:35522,59003:35546,59004:35563,59005:35571,59006:35559,59008:35556,59009:35569,59010:35604,59011:35552,59012:35554,59013:35575,59014:35550,59015:35547,59016:35596,59017:35591,59018:35610,59019:35553,59020:35606,59021:35600,59022:35607,59023:35616,59024:35635,59025:38827,59026:35622,59027:35627,59028:35646,59029:35624,59030:35649,59031:35660,59032:35663,59033:35662,59034:35657,59035:35670,59036:35675,59037:35674,59038:35691,59039:35679,59040:35692,59041:35695,59042:35700,59043:35709,59044:35712,59045:35724,59046:35726,59047:35730,59048:35731,59049:35734,59050:35737,59051:35738,59052:35898,59053:35905,59054:35903,59055:35912,59056:35916,59057:35918,59058:35920,59059:35925,59060:35938,59061:35948,59062:35960,59063:35962,59064:35970,59065:35977,59066:35973,59067:35978,59068:35981,59069:35982,59070:35988,59071:35964,59072:35992,59073:25117,59074:36013,59075:36010,59076:36029,59077:36018,59078:36019,59079:36014,59080:36022,59081:36040,59082:36033,59083:36068,59084:36067,59085:36058,59086:36093,59087:36090,59088:36091,59089:36100,59090:36101,59091:36106,59092:36103,59093:36111,59094:36109,59095:36112,59096:40782,59097:36115,59098:36045,59099:36116,59100:36118,59101:36199,59102:36205,59103:36209,59104:36211,59105:36225,59106:36249,59107:36290,59108:36286,59109:36282,59110:36303,59111:36314,59112:36310,59113:36300,59114:36315,59115:36299,59116:36330,59117:36331,59118:36319,59119:36323,59120:36348,59121:36360,59122:36361,59123:36351,59124:36381,59125:36382,59126:36368,59127:36383,59128:36418,59129:36405,59130:36400,59131:36404,59132:36426,59200:36423,59201:36425,59202:36428,59203:36432,59204:36424,59205:36441,59206:36452,59207:36448,59208:36394,59209:36451,59210:36437,59211:36470,59212:36466,59213:36476,59214:36481,59215:36487,59216:36485,59217:36484,59218:36491,59219:36490,59220:36499,59221:36497,59222:36500,59223:36505,59224:36522,59225:36513,59226:36524,59227:36528,59228:36550,59229:36529,59230:36542,59231:36549,59232:36552,59233:36555,59234:36571,59235:36579,59236:36604,59237:36603,59238:36587,59239:36606,59240:36618,59241:36613,59242:36629,59243:36626,59244:36633,59245:36627,59246:36636,59247:36639,59248:36635,59249:36620,59250:36646,59251:36659,59252:36667,59253:36665,59254:36677,59255:36674,59256:36670,59257:36684,59258:36681,59259:36678,59260:36686,59261:36695,59262:36700,59264:36706,59265:36707,59266:36708,59267:36764,59268:36767,59269:36771,59270:36781,59271:36783,59272:36791,59273:36826,59274:36837,59275:36834,59276:36842,59277:36847,59278:36999,59279:36852,59280:36869,59281:36857,59282:36858,59283:36881,59284:36885,59285:36897,59286:36877,59287:36894,59288:36886,59289:36875,59290:36903,59291:36918,59292:36917,59293:36921,59294:36856,59295:36943,59296:36944,59297:36945,59298:36946,59299:36878,59300:36937,59301:36926,59302:36950,59303:36952,59304:36958,59305:36968,59306:36975,59307:36982,59308:38568,59309:36978,59310:36994,59311:36989,59312:36993,59313:36992,59314:37002,59315:37001,59316:37007,59317:37032,59318:37039,59319:37041,59320:37045,59321:37090,59322:37092,59323:25160,59324:37083,59325:37122,59326:37138,59327:37145,59328:37170,59329:37168,59330:37194,59331:37206,59332:37208,59333:37219,59334:37221,59335:37225,59336:37235,59337:37234,59338:37259,59339:37257,59340:37250,59341:37282,59342:37291,59343:37295,59344:37290,59345:37301,59346:37300,59347:37306,59348:37312,59349:37313,59350:37321,59351:37323,59352:37328,59353:37334,59354:37343,59355:37345,59356:37339,59357:37372,59358:37365,59359:37366,59360:37406,59361:37375,59362:37396,59363:37420,59364:37397,59365:37393,59366:37470,59367:37463,59368:37445,59369:37449,59370:37476,59371:37448,59372:37525,59373:37439,59374:37451,59375:37456,59376:37532,59377:37526,59378:37523,59379:37531,59380:37466,59381:37583,59382:37561,59383:37559,59384:37609,59385:37647,59386:37626,59387:37700,59388:37678,59456:37657,59457:37666,59458:37658,59459:37667,59460:37690,59461:37685,59462:37691,59463:37724,59464:37728,59465:37756,59466:37742,59467:37718,59468:37808,59469:37804,59470:37805,59471:37780,59472:37817,59473:37846,59474:37847,59475:37864,59476:37861,59477:37848,59478:37827,59479:37853,59480:37840,59481:37832,59482:37860,59483:37914,59484:37908,59485:37907,59486:37891,59487:37895,59488:37904,59489:37942,59490:37931,59491:37941,59492:37921,59493:37946,59494:37953,59495:37970,59496:37956,59497:37979,59498:37984,59499:37986,59500:37982,59501:37994,59502:37417,59503:38e3,59504:38005,59505:38007,59506:38013,59507:37978,59508:38012,59509:38014,59510:38017,59511:38015,59512:38274,59513:38279,59514:38282,59515:38292,59516:38294,59517:38296,59518:38297,59520:38304,59521:38312,59522:38311,59523:38317,59524:38332,59525:38331,59526:38329,59527:38334,59528:38346,59529:28662,59530:38339,59531:38349,59532:38348,59533:38357,59534:38356,59535:38358,59536:38364,59537:38369,59538:38373,59539:38370,59540:38433,59541:38440,59542:38446,59543:38447,59544:38466,59545:38476,59546:38479,59547:38475,59548:38519,59549:38492,59550:38494,59551:38493,59552:38495,59553:38502,59554:38514,59555:38508,59556:38541,59557:38552,59558:38549,59559:38551,59560:38570,59561:38567,59562:38577,59563:38578,59564:38576,59565:38580,59566:38582,59567:38584,59568:38585,59569:38606,59570:38603,59571:38601,59572:38605,59573:35149,59574:38620,59575:38669,59576:38613,59577:38649,59578:38660,59579:38662,59580:38664,59581:38675,59582:38670,59583:38673,59584:38671,59585:38678,59586:38681,59587:38692,59588:38698,59589:38704,59590:38713,59591:38717,59592:38718,59593:38724,59594:38726,59595:38728,59596:38722,59597:38729,59598:38748,59599:38752,59600:38756,59601:38758,59602:38760,59603:21202,59604:38763,59605:38769,59606:38777,59607:38789,59608:38780,59609:38785,59610:38778,59611:38790,59612:38795,59613:38799,59614:38800,59615:38812,59616:38824,59617:38822,59618:38819,59619:38835,59620:38836,59621:38851,59622:38854,59623:38856,59624:38859,59625:38876,59626:38893,59627:40783,59628:38898,59629:31455,59630:38902,59631:38901,59632:38927,59633:38924,59634:38968,59635:38948,59636:38945,59637:38967,59638:38973,59639:38982,59640:38991,59641:38987,59642:39019,59643:39023,59644:39024,59712:39025,59713:39028,59714:39027,59715:39082,59716:39087,59717:39089,59718:39094,59719:39108,59720:39107,59721:39110,59722:39145,59723:39147,59724:39171,59725:39177,59726:39186,59727:39188,59728:39192,59729:39201,59730:39197,59731:39198,59732:39204,59733:39200,59734:39212,59735:39214,59736:39229,59737:39230,59738:39234,59739:39241,59740:39237,59741:39248,59742:39243,59743:39249,59744:39250,59745:39244,59746:39253,59747:39319,59748:39320,59749:39333,59750:39341,59751:39342,59752:39356,59753:39391,59754:39387,59755:39389,59756:39384,59757:39377,59758:39405,59759:39406,59760:39409,59761:39410,59762:39419,59763:39416,59764:39425,59765:39439,59766:39429,59767:39394,59768:39449,59769:39467,59770:39479,59771:39493,59772:39490,59773:39488,59774:39491,59776:39486,59777:39509,59778:39501,59779:39515,59780:39511,59781:39519,59782:39522,59783:39525,59784:39524,59785:39529,59786:39531,59787:39530,59788:39597,59789:39600,59790:39612,59791:39616,59792:39631,59793:39633,59794:39635,59795:39636,59796:39646,59797:39647,59798:39650,59799:39651,59800:39654,59801:39663,59802:39659,59803:39662,59804:39668,59805:39665,59806:39671,59807:39675,59808:39686,59809:39704,59810:39706,59811:39711,59812:39714,59813:39715,59814:39717,59815:39719,59816:39720,59817:39721,59818:39722,59819:39726,59820:39727,59821:39730,59822:39748,59823:39747,59824:39759,59825:39757,59826:39758,59827:39761,59828:39768,59829:39796,59830:39827,59831:39811,59832:39825,59833:39830,59834:39831,59835:39839,59836:39840,59837:39848,59838:39860,59839:39872,59840:39882,59841:39865,59842:39878,59843:39887,59844:39889,59845:39890,59846:39907,59847:39906,59848:39908,59849:39892,59850:39905,59851:39994,59852:39922,59853:39921,59854:39920,59855:39957,59856:39956,59857:39945,59858:39955,59859:39948,59860:39942,59861:39944,59862:39954,59863:39946,59864:39940,59865:39982,59866:39963,59867:39973,59868:39972,59869:39969,59870:39984,59871:40007,59872:39986,59873:40006,59874:39998,59875:40026,59876:40032,59877:40039,59878:40054,59879:40056,59880:40167,59881:40172,59882:40176,59883:40201,59884:40200,59885:40171,59886:40195,59887:40198,59888:40234,59889:40230,59890:40367,59891:40227,59892:40223,59893:40260,59894:40213,59895:40210,59896:40257,59897:40255,59898:40254,59899:40262,59900:40264,59968:40285,59969:40286,59970:40292,59971:40273,59972:40272,59973:40281,59974:40306,59975:40329,59976:40327,59977:40363,59978:40303,59979:40314,59980:40346,59981:40356,59982:40361,59983:40370,59984:40388,59985:40385,59986:40379,59987:40376,59988:40378,59989:40390,59990:40399,59991:40386,59992:40409,59993:40403,59994:40440,59995:40422,59996:40429,59997:40431,59998:40445,59999:40474,6e4:40475,60001:40478,60002:40565,60003:40569,60004:40573,60005:40577,60006:40584,60007:40587,60008:40588,60009:40594,60010:40597,60011:40593,60012:40605,60013:40613,60014:40617,60015:40632,60016:40618,60017:40621,60018:38753,60019:40652,60020:40654,60021:40655,60022:40656,60023:40660,60024:40668,60025:40670,60026:40669,60027:40672,60028:40677,60029:40680,60030:40687,60032:40692,60033:40694,60034:40695,60035:40697,60036:40699,60037:40700,60038:40701,60039:40711,60040:40712,60041:30391,60042:40725,60043:40737,60044:40748,60045:40766,60046:40778,60047:40786,60048:40788,60049:40803,60050:40799,60051:40800,60052:40801,60053:40806,60054:40807,60055:40812,60056:40810,60057:40823,60058:40818,60059:40822,60060:40853,60061:40860,60062:40864,60063:22575,60064:27079,60065:36953,60066:29796,60067:20956,60068:29081}}),(function(G,h,b){"use strict";Object.defineProperty(h,"__esModule",{value:!0});var g=b(1),m=b(2);function l(E,r,a,F){var d;r.degree()<a.degree()&&(d=[a,r],r=d[0],a=d[1]);for(var D=r,i=a,v=E.zero,A=E.one;i.degree()>=F/2;){var x=D,B=v;if(D=i,v=A,D.isZero())return null;i=x;for(var e=E.zero,C=D.getCoefficient(D.degree()),t=E.inverse(C);i.degree()>=D.degree()&&!i.isZero();){var n=i.degree()-D.degree(),k=E.multiply(i.getCoefficient(i.degree()),t);e=e.addOrSubtract(E.buildMonomial(n,k)),i=i.addOrSubtract(D.multiplyByMonomial(n,k))}if(A=e.multiplyPoly(v).addOrSubtract(B),i.degree()>=D.degree())return null}var u=A.getCoefficient(0);if(u===0)return null;var f=E.inverse(u);return[A.multiply(f),i.multiply(f)]}function s(E,r){var a=r.degree();if(a===1)return[r.getCoefficient(1)];for(var F=new Array(a),d=0,D=1;D<E.size&&d<a;D++)r.evaluateAt(D)===0&&(F[d]=E.inverse(D),d++);return d!==a?null:F}function c(E,r,a){for(var F=a.length,d=new Array(F),D=0;D<F;D++){for(var i=E.inverse(a[D]),v=1,A=0;A<F;A++)D!==A&&(v=E.multiply(v,g.addOrSubtractGF(1,E.multiply(a[A],i))));d[D]=E.multiply(r.evaluateAt(i),E.inverse(v)),E.generatorBase!==0&&(d[D]=E.multiply(d[D],i))}return d}function o(E,r){var a=new Uint8ClampedArray(E.length);a.set(E);for(var F=new g.default(285,256,0),d=new m.default(F,a),D=new Uint8ClampedArray(r),i=!1,v=0;v<r;v++){var A=d.evaluateAt(F.exp(v+F.generatorBase));D[D.length-1-v]=A,A!==0&&(i=!0)}if(!i)return a;var x=new m.default(F,D),B=l(F,F.buildMonomial(r,1),x,r);if(B===null)return null;var e=s(F,B[0]);if(e==null)return null;for(var C=c(F,B[1],e),t=0;t<e.length;t++){var n=a.length-1-F.log(e[t]);if(n<0)return null;a[n]=g.addOrSubtractGF(a[n],C[t])}return a}h.decode=o}),(function(G,h,b){"use strict";Object.defineProperty(h,"__esModule",{value:!0}),h.VERSIONS=[{infoBits:null,versionNumber:1,alignmentPatternCenters:[],errorCorrectionLevels:[{ecCodewordsPerBlock:7,ecBlocks:[{numBlocks:1,dataCodewordsPerBlock:19}]},{ecCodewordsPerBlock:10,ecBlocks:[{numBlocks:1,dataCodewordsPerBlock:16}]},{ecCodewordsPerBlock:13,ecBlocks:[{numBlocks:1,dataCodewordsPerBlock:13}]},{ecCodewordsPerBlock:17,ecBlocks:[{numBlocks:1,dataCodewordsPerBlock:9}]}]},{infoBits:null,versionNumber:2,alignmentPatternCenters:[6,18],errorCorrectionLevels:[{ecCodewordsPerBlock:10,ecBlocks:[{numBlocks:1,dataCodewordsPerBlock:34}]},{ecCodewordsPerBlock:16,ecBlocks:[{numBlocks:1,dataCodewordsPerBlock:28}]},{ecCodewordsPerBlock:22,ecBlocks:[{numBlocks:1,dataCodewordsPerBlock:22}]},{ecCodewordsPerBlock:28,ecBlocks:[{numBlocks:1,dataCodewordsPerBlock:16}]}]},{infoBits:null,versionNumber:3,alignmentPatternCenters:[6,22],errorCorrectionLevels:[{ecCodewordsPerBlock:15,ecBlocks:[{numBlocks:1,dataCodewordsPerBlock:55}]},{ecCodewordsPerBlock:26,ecBlocks:[{numBlocks:1,dataCodewordsPerBlock:44}]},{ecCodewordsPerBlock:18,ecBlocks:[{numBlocks:2,dataCodewordsPerBlock:17}]},{ecCodewordsPerBlock:22,ecBlocks:[{numBlocks:2,dataCodewordsPerBlock:13}]}]},{infoBits:null,versionNumber:4,alignmentPatternCenters:[6,26],errorCorrectionLevels:[{ecCodewordsPerBlock:20,ecBlocks:[{numBlocks:1,dataCodewordsPerBlock:80}]},{ecCodewordsPerBlock:18,ecBlocks:[{numBlocks:2,dataCodewordsPerBlock:32}]},{ecCodewordsPerBlock:26,ecBlocks:[{numBlocks:2,dataCodewordsPerBlock:24}]},{ecCodewordsPerBlock:16,ecBlocks:[{numBlocks:4,dataCodewordsPerBlock:9}]}]},{infoBits:null,versionNumber:5,alignmentPatternCenters:[6,30],errorCorrectionLevels:[{ecCodewordsPerBlock:26,ecBlocks:[{numBlocks:1,dataCodewordsPerBlock:108}]},{ecCodewordsPerBlock:24,ecBlocks:[{numBlocks:2,dataCodewordsPerBlock:43}]},{ecCodewordsPerBlock:18,ecBlocks:[{numBlocks:2,dataCodewordsPerBlock:15},{numBlocks:2,dataCodewordsPerBlock:16}]},{ecCodewordsPerBlock:22,ecBlocks:[{numBlocks:2,dataCodewordsPerBlock:11},{numBlocks:2,dataCodewordsPerBlock:12}]}]},{infoBits:null,versionNumber:6,alignmentPatternCenters:[6,34],errorCorrectionLevels:[{ecCodewordsPerBlock:18,ecBlocks:[{numBlocks:2,dataCodewordsPerBlock:68}]},{ecCodewordsPerBlock:16,ecBlocks:[{numBlocks:4,dataCodewordsPerBlock:27}]},{ecCodewordsPerBlock:24,ecBlocks:[{numBlocks:4,dataCodewordsPerBlock:19}]},{ecCodewordsPerBlock:28,ecBlocks:[{numBlocks:4,dataCodewordsPerBlock:15}]}]},{infoBits:31892,versionNumber:7,alignmentPatternCenters:[6,22,38],errorCorrectionLevels:[{ecCodewordsPerBlock:20,ecBlocks:[{numBlocks:2,dataCodewordsPerBlock:78}]},{ecCodewordsPerBlock:18,ecBlocks:[{numBlocks:4,dataCodewordsPerBlock:31}]},{ecCodewordsPerBlock:18,ecBlocks:[{numBlocks:2,dataCodewordsPerBlock:14},{numBlocks:4,dataCodewordsPerBlock:15}]},{ecCodewordsPerBlock:26,ecBlocks:[{numBlocks:4,dataCodewordsPerBlock:13},{numBlocks:1,dataCodewordsPerBlock:14}]}]},{infoBits:34236,versionNumber:8,alignmentPatternCenters:[6,24,42],errorCorrectionLevels:[{ecCodewordsPerBlock:24,ecBlocks:[{numBlocks:2,dataCodewordsPerBlock:97}]},{ecCodewordsPerBlock:22,ecBlocks:[{numBlocks:2,dataCodewordsPerBlock:38},{numBlocks:2,dataCodewordsPerBlock:39}]},{ecCodewordsPerBlock:22,ecBlocks:[{numBlocks:4,dataCodewordsPerBlock:18},{numBlocks:2,dataCodewordsPerBlock:19}]},{ecCodewordsPerBlock:26,ecBlocks:[{numBlocks:4,dataCodewordsPerBlock:14},{numBlocks:2,dataCodewordsPerBlock:15}]}]},{infoBits:39577,versionNumber:9,alignmentPatternCenters:[6,26,46],errorCorrectionLevels:[{ecCodewordsPerBlock:30,ecBlocks:[{numBlocks:2,dataCodewordsPerBlock:116}]},{ecCodewordsPerBlock:22,ecBlocks:[{numBlocks:3,dataCodewordsPerBlock:36},{numBlocks:2,dataCodewordsPerBlock:37}]},{ecCodewordsPerBlock:20,ecBlocks:[{numBlocks:4,dataCodewordsPerBlock:16},{numBlocks:4,dataCodewordsPerBlock:17}]},{ecCodewordsPerBlock:24,ecBlocks:[{numBlocks:4,dataCodewordsPerBlock:12},{numBlocks:4,dataCodewordsPerBlock:13}]}]},{infoBits:42195,versionNumber:10,alignmentPatternCenters:[6,28,50],errorCorrectionLevels:[{ecCodewordsPerBlock:18,ecBlocks:[{numBlocks:2,dataCodewordsPerBlock:68},{numBlocks:2,dataCodewordsPerBlock:69}]},{ecCodewordsPerBlock:26,ecBlocks:[{numBlocks:4,dataCodewordsPerBlock:43},{numBlocks:1,dataCodewordsPerBlock:44}]},{ecCodewordsPerBlock:24,ecBlocks:[{numBlocks:6,dataCodewordsPerBlock:19},{numBlocks:2,dataCodewordsPerBlock:20}]},{ecCodewordsPerBlock:28,ecBlocks:[{numBlocks:6,dataCodewordsPerBlock:15},{numBlocks:2,dataCodewordsPerBlock:16}]}]},{infoBits:48118,versionNumber:11,alignmentPatternCenters:[6,30,54],errorCorrectionLevels:[{ecCodewordsPerBlock:20,ecBlocks:[{numBlocks:4,dataCodewordsPerBlock:81}]},{ecCodewordsPerBlock:30,ecBlocks:[{numBlocks:1,dataCodewordsPerBlock:50},{numBlocks:4,dataCodewordsPerBlock:51}]},{ecCodewordsPerBlock:28,ecBlocks:[{numBlocks:4,dataCodewordsPerBlock:22},{numBlocks:4,dataCodewordsPerBlock:23}]},{ecCodewordsPerBlock:24,ecBlocks:[{numBlocks:3,dataCodewordsPerBlock:12},{numBlocks:8,dataCodewordsPerBlock:13}]}]},{infoBits:51042,versionNumber:12,alignmentPatternCenters:[6,32,58],errorCorrectionLevels:[{ecCodewordsPerBlock:24,ecBlocks:[{numBlocks:2,dataCodewordsPerBlock:92},{numBlocks:2,dataCodewordsPerBlock:93}]},{ecCodewordsPerBlock:22,ecBlocks:[{numBlocks:6,dataCodewordsPerBlock:36},{numBlocks:2,dataCodewordsPerBlock:37}]},{ecCodewordsPerBlock:26,ecBlocks:[{numBlocks:4,dataCodewordsPerBlock:20},{numBlocks:6,dataCodewordsPerBlock:21}]},{ecCodewordsPerBlock:28,ecBlocks:[{numBlocks:7,dataCodewordsPerBlock:14},{numBlocks:4,dataCodewordsPerBlock:15}]}]},{infoBits:55367,versionNumber:13,alignmentPatternCenters:[6,34,62],errorCorrectionLevels:[{ecCodewordsPerBlock:26,ecBlocks:[{numBlocks:4,dataCodewordsPerBlock:107}]},{ecCodewordsPerBlock:22,ecBlocks:[{numBlocks:8,dataCodewordsPerBlock:37},{numBlocks:1,dataCodewordsPerBlock:38}]},{ecCodewordsPerBlock:24,ecBlocks:[{numBlocks:8,dataCodewordsPerBlock:20},{numBlocks:4,dataCodewordsPerBlock:21}]},{ecCodewordsPerBlock:22,ecBlocks:[{numBlocks:12,dataCodewordsPerBlock:11},{numBlocks:4,dataCodewordsPerBlock:12}]}]},{infoBits:58893,versionNumber:14,alignmentPatternCenters:[6,26,46,66],errorCorrectionLevels:[{ecCodewordsPerBlock:30,ecBlocks:[{numBlocks:3,dataCodewordsPerBlock:115},{numBlocks:1,dataCodewordsPerBlock:116}]},{ecCodewordsPerBlock:24,ecBlocks:[{numBlocks:4,dataCodewordsPerBlock:40},{numBlocks:5,dataCodewordsPerBlock:41}]},{ecCodewordsPerBlock:20,ecBlocks:[{numBlocks:11,dataCodewordsPerBlock:16},{numBlocks:5,dataCodewordsPerBlock:17}]},{ecCodewordsPerBlock:24,ecBlocks:[{numBlocks:11,dataCodewordsPerBlock:12},{numBlocks:5,dataCodewordsPerBlock:13}]}]},{infoBits:63784,versionNumber:15,alignmentPatternCenters:[6,26,48,70],errorCorrectionLevels:[{ecCodewordsPerBlock:22,ecBlocks:[{numBlocks:5,dataCodewordsPerBlock:87},{numBlocks:1,dataCodewordsPerBlock:88}]},{ecCodewordsPerBlock:24,ecBlocks:[{numBlocks:5,dataCodewordsPerBlock:41},{numBlocks:5,dataCodewordsPerBlock:42}]},{ecCodewordsPerBlock:30,ecBlocks:[{numBlocks:5,dataCodewordsPerBlock:24},{numBlocks:7,dataCodewordsPerBlock:25}]},{ecCodewordsPerBlock:24,ecBlocks:[{numBlocks:11,dataCodewordsPerBlock:12},{numBlocks:7,dataCodewordsPerBlock:13}]}]},{infoBits:68472,versionNumber:16,alignmentPatternCenters:[6,26,50,74],errorCorrectionLevels:[{ecCodewordsPerBlock:24,ecBlocks:[{numBlocks:5,dataCodewordsPerBlock:98},{numBlocks:1,dataCodewordsPerBlock:99}]},{ecCodewordsPerBlock:28,ecBlocks:[{numBlocks:7,dataCodewordsPerBlock:45},{numBlocks:3,dataCodewordsPerBlock:46}]},{ecCodewordsPerBlock:24,ecBlocks:[{numBlocks:15,dataCodewordsPerBlock:19},{numBlocks:2,dataCodewordsPerBlock:20}]},{ecCodewordsPerBlock:30,ecBlocks:[{numBlocks:3,dataCodewordsPerBlock:15},{numBlocks:13,dataCodewordsPerBlock:16}]}]},{infoBits:70749,versionNumber:17,alignmentPatternCenters:[6,30,54,78],errorCorrectionLevels:[{ecCodewordsPerBlock:28,ecBlocks:[{numBlocks:1,dataCodewordsPerBlock:107},{numBlocks:5,dataCodewordsPerBlock:108}]},{ecCodewordsPerBlock:28,ecBlocks:[{numBlocks:10,dataCodewordsPerBlock:46},{numBlocks:1,dataCodewordsPerBlock:47}]},{ecCodewordsPerBlock:28,ecBlocks:[{numBlocks:1,dataCodewordsPerBlock:22},{numBlocks:15,dataCodewordsPerBlock:23}]},{ecCodewordsPerBlock:28,ecBlocks:[{numBlocks:2,dataCodewordsPerBlock:14},{numBlocks:17,dataCodewordsPerBlock:15}]}]},{infoBits:76311,versionNumber:18,alignmentPatternCenters:[6,30,56,82],errorCorrectionLevels:[{ecCodewordsPerBlock:30,ecBlocks:[{numBlocks:5,dataCodewordsPerBlock:120},{numBlocks:1,dataCodewordsPerBlock:121}]},{ecCodewordsPerBlock:26,ecBlocks:[{numBlocks:9,dataCodewordsPerBlock:43},{numBlocks:4,dataCodewordsPerBlock:44}]},{ecCodewordsPerBlock:28,ecBlocks:[{numBlocks:17,dataCodewordsPerBlock:22},{numBlocks:1,dataCodewordsPerBlock:23}]},{ecCodewordsPerBlock:28,ecBlocks:[{numBlocks:2,dataCodewordsPerBlock:14},{numBlocks:19,dataCodewordsPerBlock:15}]}]},{infoBits:79154,versionNumber:19,alignmentPatternCenters:[6,30,58,86],errorCorrectionLevels:[{ecCodewordsPerBlock:28,ecBlocks:[{numBlocks:3,dataCodewordsPerBlock:113},{numBlocks:4,dataCodewordsPerBlock:114}]},{ecCodewordsPerBlock:26,ecBlocks:[{numBlocks:3,dataCodewordsPerBlock:44},{numBlocks:11,dataCodewordsPerBlock:45}]},{ecCodewordsPerBlock:26,ecBlocks:[{numBlocks:17,dataCodewordsPerBlock:21},{numBlocks:4,dataCodewordsPerBlock:22}]},{ecCodewordsPerBlock:26,ecBlocks:[{numBlocks:9,dataCodewordsPerBlock:13},{numBlocks:16,dataCodewordsPerBlock:14}]}]},{infoBits:84390,versionNumber:20,alignmentPatternCenters:[6,34,62,90],errorCorrectionLevels:[{ecCodewordsPerBlock:28,ecBlocks:[{numBlocks:3,dataCodewordsPerBlock:107},{numBlocks:5,dataCodewordsPerBlock:108}]},{ecCodewordsPerBlock:26,ecBlocks:[{numBlocks:3,dataCodewordsPerBlock:41},{numBlocks:13,dataCodewordsPerBlock:42}]},{ecCodewordsPerBlock:30,ecBlocks:[{numBlocks:15,dataCodewordsPerBlock:24},{numBlocks:5,dataCodewordsPerBlock:25}]},{ecCodewordsPerBlock:28,ecBlocks:[{numBlocks:15,dataCodewordsPerBlock:15},{numBlocks:10,dataCodewordsPerBlock:16}]}]},{infoBits:87683,versionNumber:21,alignmentPatternCenters:[6,28,50,72,94],errorCorrectionLevels:[{ecCodewordsPerBlock:28,ecBlocks:[{numBlocks:4,dataCodewordsPerBlock:116},{numBlocks:4,dataCodewordsPerBlock:117}]},{ecCodewordsPerBlock:26,ecBlocks:[{numBlocks:17,dataCodewordsPerBlock:42}]},{ecCodewordsPerBlock:28,ecBlocks:[{numBlocks:17,dataCodewordsPerBlock:22},{numBlocks:6,dataCodewordsPerBlock:23}]},{ecCodewordsPerBlock:30,ecBlocks:[{numBlocks:19,dataCodewordsPerBlock:16},{numBlocks:6,dataCodewordsPerBlock:17}]}]},{infoBits:92361,versionNumber:22,alignmentPatternCenters:[6,26,50,74,98],errorCorrectionLevels:[{ecCodewordsPerBlock:28,ecBlocks:[{numBlocks:2,dataCodewordsPerBlock:111},{numBlocks:7,dataCodewordsPerBlock:112}]},{ecCodewordsPerBlock:28,ecBlocks:[{numBlocks:17,dataCodewordsPerBlock:46}]},{ecCodewordsPerBlock:30,ecBlocks:[{numBlocks:7,dataCodewordsPerBlock:24},{numBlocks:16,dataCodewordsPerBlock:25}]},{ecCodewordsPerBlock:24,ecBlocks:[{numBlocks:34,dataCodewordsPerBlock:13}]}]},{infoBits:96236,versionNumber:23,alignmentPatternCenters:[6,30,54,74,102],errorCorrectionLevels:[{ecCodewordsPerBlock:30,ecBlocks:[{numBlocks:4,dataCodewordsPerBlock:121},{numBlocks:5,dataCodewordsPerBlock:122}]},{ecCodewordsPerBlock:28,ecBlocks:[{numBlocks:4,dataCodewordsPerBlock:47},{numBlocks:14,dataCodewordsPerBlock:48}]},{ecCodewordsPerBlock:30,ecBlocks:[{numBlocks:11,dataCodewordsPerBlock:24},{numBlocks:14,dataCodewordsPerBlock:25}]},{ecCodewordsPerBlock:30,ecBlocks:[{numBlocks:16,dataCodewordsPerBlock:15},{numBlocks:14,dataCodewordsPerBlock:16}]}]},{infoBits:102084,versionNumber:24,alignmentPatternCenters:[6,28,54,80,106],errorCorrectionLevels:[{ecCodewordsPerBlock:30,ecBlocks:[{numBlocks:6,dataCodewordsPerBlock:117},{numBlocks:4,dataCodewordsPerBlock:118}]},{ecCodewordsPerBlock:28,ecBlocks:[{numBlocks:6,dataCodewordsPerBlock:45},{numBlocks:14,dataCodewordsPerBlock:46}]},{ecCodewordsPerBlock:30,ecBlocks:[{numBlocks:11,dataCodewordsPerBlock:24},{numBlocks:16,dataCodewordsPerBlock:25}]},{ecCodewordsPerBlock:30,ecBlocks:[{numBlocks:30,dataCodewordsPerBlock:16},{numBlocks:2,dataCodewordsPerBlock:17}]}]},{infoBits:102881,versionNumber:25,alignmentPatternCenters:[6,32,58,84,110],errorCorrectionLevels:[{ecCodewordsPerBlock:26,ecBlocks:[{numBlocks:8,dataCodewordsPerBlock:106},{numBlocks:4,dataCodewordsPerBlock:107}]},{ecCodewordsPerBlock:28,ecBlocks:[{numBlocks:8,dataCodewordsPerBlock:47},{numBlocks:13,dataCodewordsPerBlock:48}]},{ecCodewordsPerBlock:30,ecBlocks:[{numBlocks:7,dataCodewordsPerBlock:24},{numBlocks:22,dataCodewordsPerBlock:25}]},{ecCodewordsPerBlock:30,ecBlocks:[{numBlocks:22,dataCodewordsPerBlock:15},{numBlocks:13,dataCodewordsPerBlock:16}]}]},{infoBits:110507,versionNumber:26,alignmentPatternCenters:[6,30,58,86,114],errorCorrectionLevels:[{ecCodewordsPerBlock:28,ecBlocks:[{numBlocks:10,dataCodewordsPerBlock:114},{numBlocks:2,dataCodewordsPerBlock:115}]},{ecCodewordsPerBlock:28,ecBlocks:[{numBlocks:19,dataCodewordsPerBlock:46},{numBlocks:4,dataCodewordsPerBlock:47}]},{ecCodewordsPerBlock:28,ecBlocks:[{numBlocks:28,dataCodewordsPerBlock:22},{numBlocks:6,dataCodewordsPerBlock:23}]},{ecCodewordsPerBlock:30,ecBlocks:[{numBlocks:33,dataCodewordsPerBlock:16},{numBlocks:4,dataCodewordsPerBlock:17}]}]},{infoBits:110734,versionNumber:27,alignmentPatternCenters:[6,34,62,90,118],errorCorrectionLevels:[{ecCodewordsPerBlock:30,ecBlocks:[{numBlocks:8,dataCodewordsPerBlock:122},{numBlocks:4,dataCodewordsPerBlock:123}]},{ecCodewordsPerBlock:28,ecBlocks:[{numBlocks:22,dataCodewordsPerBlock:45},{numBlocks:3,dataCodewordsPerBlock:46}]},{ecCodewordsPerBlock:30,ecBlocks:[{numBlocks:8,dataCodewordsPerBlock:23},{numBlocks:26,dataCodewordsPerBlock:24}]},{ecCodewordsPerBlock:30,ecBlocks:[{numBlocks:12,dataCodewordsPerBlock:15},{numBlocks:28,dataCodewordsPerBlock:16}]}]},{infoBits:117786,versionNumber:28,alignmentPatternCenters:[6,26,50,74,98,122],errorCorrectionLevels:[{ecCodewordsPerBlock:30,ecBlocks:[{numBlocks:3,dataCodewordsPerBlock:117},{numBlocks:10,dataCodewordsPerBlock:118}]},{ecCodewordsPerBlock:28,ecBlocks:[{numBlocks:3,dataCodewordsPerBlock:45},{numBlocks:23,dataCodewordsPerBlock:46}]},{ecCodewordsPerBlock:30,ecBlocks:[{numBlocks:4,dataCodewordsPerBlock:24},{numBlocks:31,dataCodewordsPerBlock:25}]},{ecCodewordsPerBlock:30,ecBlocks:[{numBlocks:11,dataCodewordsPerBlock:15},{numBlocks:31,dataCodewordsPerBlock:16}]}]},{infoBits:119615,versionNumber:29,alignmentPatternCenters:[6,30,54,78,102,126],errorCorrectionLevels:[{ecCodewordsPerBlock:30,ecBlocks:[{numBlocks:7,dataCodewordsPerBlock:116},{numBlocks:7,dataCodewordsPerBlock:117}]},{ecCodewordsPerBlock:28,ecBlocks:[{numBlocks:21,dataCodewordsPerBlock:45},{numBlocks:7,dataCodewordsPerBlock:46}]},{ecCodewordsPerBlock:30,ecBlocks:[{numBlocks:1,dataCodewordsPerBlock:23},{numBlocks:37,dataCodewordsPerBlock:24}]},{ecCodewordsPerBlock:30,ecBlocks:[{numBlocks:19,dataCodewordsPerBlock:15},{numBlocks:26,dataCodewordsPerBlock:16}]}]},{infoBits:126325,versionNumber:30,alignmentPatternCenters:[6,26,52,78,104,130],errorCorrectionLevels:[{ecCodewordsPerBlock:30,ecBlocks:[{numBlocks:5,dataCodewordsPerBlock:115},{numBlocks:10,dataCodewordsPerBlock:116}]},{ecCodewordsPerBlock:28,ecBlocks:[{numBlocks:19,dataCodewordsPerBlock:47},{numBlocks:10,dataCodewordsPerBlock:48}]},{ecCodewordsPerBlock:30,ecBlocks:[{numBlocks:15,dataCodewordsPerBlock:24},{numBlocks:25,dataCodewordsPerBlock:25}]},{ecCodewordsPerBlock:30,ecBlocks:[{numBlocks:23,dataCodewordsPerBlock:15},{numBlocks:25,dataCodewordsPerBlock:16}]}]},{infoBits:127568,versionNumber:31,alignmentPatternCenters:[6,30,56,82,108,134],errorCorrectionLevels:[{ecCodewordsPerBlock:30,ecBlocks:[{numBlocks:13,dataCodewordsPerBlock:115},{numBlocks:3,dataCodewordsPerBlock:116}]},{ecCodewordsPerBlock:28,ecBlocks:[{numBlocks:2,dataCodewordsPerBlock:46},{numBlocks:29,dataCodewordsPerBlock:47}]},{ecCodewordsPerBlock:30,ecBlocks:[{numBlocks:42,dataCodewordsPerBlock:24},{numBlocks:1,dataCodewordsPerBlock:25}]},{ecCodewordsPerBlock:30,ecBlocks:[{numBlocks:23,dataCodewordsPerBlock:15},{numBlocks:28,dataCodewordsPerBlock:16}]}]},{infoBits:133589,versionNumber:32,alignmentPatternCenters:[6,34,60,86,112,138],errorCorrectionLevels:[{ecCodewordsPerBlock:30,ecBlocks:[{numBlocks:17,dataCodewordsPerBlock:115}]},{ecCodewordsPerBlock:28,ecBlocks:[{numBlocks:10,dataCodewordsPerBlock:46},{numBlocks:23,dataCodewordsPerBlock:47}]},{ecCodewordsPerBlock:30,ecBlocks:[{numBlocks:10,dataCodewordsPerBlock:24},{numBlocks:35,dataCodewordsPerBlock:25}]},{ecCodewordsPerBlock:30,ecBlocks:[{numBlocks:19,dataCodewordsPerBlock:15},{numBlocks:35,dataCodewordsPerBlock:16}]}]},{infoBits:136944,versionNumber:33,alignmentPatternCenters:[6,30,58,86,114,142],errorCorrectionLevels:[{ecCodewordsPerBlock:30,ecBlocks:[{numBlocks:17,dataCodewordsPerBlock:115},{numBlocks:1,dataCodewordsPerBlock:116}]},{ecCodewordsPerBlock:28,ecBlocks:[{numBlocks:14,dataCodewordsPerBlock:46},{numBlocks:21,dataCodewordsPerBlock:47}]},{ecCodewordsPerBlock:30,ecBlocks:[{numBlocks:29,dataCodewordsPerBlock:24},{numBlocks:19,dataCodewordsPerBlock:25}]},{ecCodewordsPerBlock:30,ecBlocks:[{numBlocks:11,dataCodewordsPerBlock:15},{numBlocks:46,dataCodewordsPerBlock:16}]}]},{infoBits:141498,versionNumber:34,alignmentPatternCenters:[6,34,62,90,118,146],errorCorrectionLevels:[{ecCodewordsPerBlock:30,ecBlocks:[{numBlocks:13,dataCodewordsPerBlock:115},{numBlocks:6,dataCodewordsPerBlock:116}]},{ecCodewordsPerBlock:28,ecBlocks:[{numBlocks:14,dataCodewordsPerBlock:46},{numBlocks:23,dataCodewordsPerBlock:47}]},{ecCodewordsPerBlock:30,ecBlocks:[{numBlocks:44,dataCodewordsPerBlock:24},{numBlocks:7,dataCodewordsPerBlock:25}]},{ecCodewordsPerBlock:30,ecBlocks:[{numBlocks:59,dataCodewordsPerBlock:16},{numBlocks:1,dataCodewordsPerBlock:17}]}]},{infoBits:145311,versionNumber:35,alignmentPatternCenters:[6,30,54,78,102,126,150],errorCorrectionLevels:[{ecCodewordsPerBlock:30,ecBlocks:[{numBlocks:12,dataCodewordsPerBlock:121},{numBlocks:7,dataCodewordsPerBlock:122}]},{ecCodewordsPerBlock:28,ecBlocks:[{numBlocks:12,dataCodewordsPerBlock:47},{numBlocks:26,dataCodewordsPerBlock:48}]},{ecCodewordsPerBlock:30,ecBlocks:[{numBlocks:39,dataCodewordsPerBlock:24},{numBlocks:14,dataCodewordsPerBlock:25}]},{ecCodewordsPerBlock:30,ecBlocks:[{numBlocks:22,dataCodewordsPerBlock:15},{numBlocks:41,dataCodewordsPerBlock:16}]}]},{infoBits:150283,versionNumber:36,alignmentPatternCenters:[6,24,50,76,102,128,154],errorCorrectionLevels:[{ecCodewordsPerBlock:30,ecBlocks:[{numBlocks:6,dataCodewordsPerBlock:121},{numBlocks:14,dataCodewordsPerBlock:122}]},{ecCodewordsPerBlock:28,ecBlocks:[{numBlocks:6,dataCodewordsPerBlock:47},{numBlocks:34,dataCodewordsPerBlock:48}]},{ecCodewordsPerBlock:30,ecBlocks:[{numBlocks:46,dataCodewordsPerBlock:24},{numBlocks:10,dataCodewordsPerBlock:25}]},{ecCodewordsPerBlock:30,ecBlocks:[{numBlocks:2,dataCodewordsPerBlock:15},{numBlocks:64,dataCodewordsPerBlock:16}]}]},{infoBits:152622,versionNumber:37,alignmentPatternCenters:[6,28,54,80,106,132,158],errorCorrectionLevels:[{ecCodewordsPerBlock:30,ecBlocks:[{numBlocks:17,dataCodewordsPerBlock:122},{numBlocks:4,dataCodewordsPerBlock:123}]},{ecCodewordsPerBlock:28,ecBlocks:[{numBlocks:29,dataCodewordsPerBlock:46},{numBlocks:14,dataCodewordsPerBlock:47}]},{ecCodewordsPerBlock:30,ecBlocks:[{numBlocks:49,dataCodewordsPerBlock:24},{numBlocks:10,dataCodewordsPerBlock:25}]},{ecCodewordsPerBlock:30,ecBlocks:[{numBlocks:24,dataCodewordsPerBlock:15},{numBlocks:46,dataCodewordsPerBlock:16}]}]},{infoBits:158308,versionNumber:38,alignmentPatternCenters:[6,32,58,84,110,136,162],errorCorrectionLevels:[{ecCodewordsPerBlock:30,ecBlocks:[{numBlocks:4,dataCodewordsPerBlock:122},{numBlocks:18,dataCodewordsPerBlock:123}]},{ecCodewordsPerBlock:28,ecBlocks:[{numBlocks:13,dataCodewordsPerBlock:46},{numBlocks:32,dataCodewordsPerBlock:47}]},{ecCodewordsPerBlock:30,ecBlocks:[{numBlocks:48,dataCodewordsPerBlock:24},{numBlocks:14,dataCodewordsPerBlock:25}]},{ecCodewordsPerBlock:30,ecBlocks:[{numBlocks:42,dataCodewordsPerBlock:15},{numBlocks:32,dataCodewordsPerBlock:16}]}]},{infoBits:161089,versionNumber:39,alignmentPatternCenters:[6,26,54,82,110,138,166],errorCorrectionLevels:[{ecCodewordsPerBlock:30,ecBlocks:[{numBlocks:20,dataCodewordsPerBlock:117},{numBlocks:4,dataCodewordsPerBlock:118}]},{ecCodewordsPerBlock:28,ecBlocks:[{numBlocks:40,dataCodewordsPerBlock:47},{numBlocks:7,dataCodewordsPerBlock:48}]},{ecCodewordsPerBlock:30,ecBlocks:[{numBlocks:43,dataCodewordsPerBlock:24},{numBlocks:22,dataCodewordsPerBlock:25}]},{ecCodewordsPerBlock:30,ecBlocks:[{numBlocks:10,dataCodewordsPerBlock:15},{numBlocks:67,dataCodewordsPerBlock:16}]}]},{infoBits:167017,versionNumber:40,alignmentPatternCenters:[6,30,58,86,114,142,170],errorCorrectionLevels:[{ecCodewordsPerBlock:30,ecBlocks:[{numBlocks:19,dataCodewordsPerBlock:118},{numBlocks:6,dataCodewordsPerBlock:119}]},{ecCodewordsPerBlock:28,ecBlocks:[{numBlocks:18,dataCodewordsPerBlock:47},{numBlocks:31,dataCodewordsPerBlock:48}]},{ecCodewordsPerBlock:30,ecBlocks:[{numBlocks:34,dataCodewordsPerBlock:24},{numBlocks:34,dataCodewordsPerBlock:25}]},{ecCodewordsPerBlock:30,ecBlocks:[{numBlocks:20,dataCodewordsPerBlock:15},{numBlocks:61,dataCodewordsPerBlock:16}]}]}]}),(function(G,h,b){"use strict";Object.defineProperty(h,"__esModule",{value:!0});var g=b(0);function m(o,E,r,a){var F=o.x-E.x+r.x-a.x,d=o.y-E.y+r.y-a.y;if(F===0&&d===0)return{a11:E.x-o.x,a12:E.y-o.y,a13:0,a21:r.x-E.x,a22:r.y-E.y,a23:0,a31:o.x,a32:o.y,a33:1};var D=E.x-r.x,i=a.x-r.x,v=E.y-r.y,A=a.y-r.y,x=D*A-i*v,B=(F*A-i*d)/x,e=(D*d-F*v)/x;return{a11:E.x-o.x+B*E.x,a12:E.y-o.y+B*E.y,a13:B,a21:a.x-o.x+e*a.x,a22:a.y-o.y+e*a.y,a23:e,a31:o.x,a32:o.y,a33:1}}function l(o,E,r,a){var F=m(o,E,r,a);return{a11:F.a22*F.a33-F.a23*F.a32,a12:F.a13*F.a32-F.a12*F.a33,a13:F.a12*F.a23-F.a13*F.a22,a21:F.a23*F.a31-F.a21*F.a33,a22:F.a11*F.a33-F.a13*F.a31,a23:F.a13*F.a21-F.a11*F.a23,a31:F.a21*F.a32-F.a22*F.a31,a32:F.a12*F.a31-F.a11*F.a32,a33:F.a11*F.a22-F.a12*F.a21}}function s(o,E){return{a11:o.a11*E.a11+o.a21*E.a12+o.a31*E.a13,a12:o.a12*E.a11+o.a22*E.a12+o.a32*E.a13,a13:o.a13*E.a11+o.a23*E.a12+o.a33*E.a13,a21:o.a11*E.a21+o.a21*E.a22+o.a31*E.a23,a22:o.a12*E.a21+o.a22*E.a22+o.a32*E.a23,a23:o.a13*E.a21+o.a23*E.a22+o.a33*E.a23,a31:o.a11*E.a31+o.a21*E.a32+o.a31*E.a33,a32:o.a12*E.a31+o.a22*E.a32+o.a32*E.a33,a33:o.a13*E.a31+o.a23*E.a32+o.a33*E.a33}}function c(o,E){for(var r=l({x:3.5,y:3.5},{x:E.dimension-3.5,y:3.5},{x:E.dimension-6.5,y:E.dimension-6.5},{x:3.5,y:E.dimension-3.5}),a=m(E.topLeft,E.topRight,E.alignmentPattern,E.bottomLeft),F=s(a,r),d=g.BitMatrix.createEmpty(E.dimension,E.dimension),D=function(e,C){var t=F.a13*e+F.a23*C+F.a33;return{x:(F.a11*e+F.a21*C+F.a31)/t,y:(F.a12*e+F.a22*C+F.a32)/t}},i=0;i<E.dimension;i++)for(var v=0;v<E.dimension;v++){var A=v+.5,x=i+.5,B=D(A,x);d.set(v,i,o.get(Math.floor(B.x),Math.floor(B.y)))}return{matrix:d,mappingFunction:D}}h.extract=c}),(function(G,h,b){"use strict";Object.defineProperty(h,"__esModule",{value:!0});var g=4,m=.5,l=1.5,s=function(A,x){return Math.sqrt(Math.pow(x.x-A.x,2)+Math.pow(x.y-A.y,2))};function c(A){return A.reduce(function(x,B){return x+B})}function o(A,x,B){var e,C,t,n,k=s(A,x),u=s(x,B),f=s(A,B),p,y,P;return u>=k&&u>=f?(e=[x,A,B],p=e[0],y=e[1],P=e[2]):f>=u&&f>=k?(C=[A,x,B],p=C[0],y=C[1],P=C[2]):(t=[A,B,x],p=t[0],y=t[1],P=t[2]),(P.x-y.x)*(p.y-y.y)-(P.y-y.y)*(p.x-y.x)<0&&(n=[P,p],p=n[0],P=n[1]),{bottomLeft:p,topLeft:y,topRight:P}}function E(A,x,B,e){var C=(c(a(A,B,e,5))/7+c(a(A,x,e,5))/7+c(a(B,A,e,5))/7+c(a(x,A,e,5))/7)/4;if(C<1)throw new Error("Invalid module size");var t=Math.round(s(A,x)/C),n=Math.round(s(A,B)/C),k=Math.floor((t+n)/2)+7;switch(k%4){case 0:k++;break;case 2:k--;break}return{dimension:k,moduleSize:C}}function r(A,x,B,e){var C=[{x:Math.floor(A.x),y:Math.floor(A.y)}],t=Math.abs(x.y-A.y)>Math.abs(x.x-A.x),n,k,u,f;t?(n=Math.floor(A.y),k=Math.floor(A.x),u=Math.floor(x.y),f=Math.floor(x.x)):(n=Math.floor(A.x),k=Math.floor(A.y),u=Math.floor(x.x),f=Math.floor(x.y));for(var p=Math.abs(u-n),y=Math.abs(f-k),P=Math.floor(-p/2),I=n<u?1:-1,M=k<f?1:-1,N=!0,S=n,O=k;S!==u+I;S+=I){var w=t?O:S,T=t?S:O;if(B.get(w,T)!==N&&(N=!N,C.push({x:w,y:T}),C.length===e+1))break;if(P+=y,P>0){if(O===f)break;O+=M,P-=p}}for(var X=[],L=0;L<e;L++)C[L]&&C[L+1]?X.push(s(C[L],C[L+1])):X.push(0);return X}function a(A,x,B,e){var C,t=x.y-A.y,n=x.x-A.x,k=r(A,x,B,Math.ceil(e/2)),u=r(A,{x:A.x-n,y:A.y-t},B,Math.ceil(e/2)),f=k.shift()+u.shift()-1;return(C=u.concat(f)).concat.apply(C,k)}function F(A,x){var B=c(A)/c(x),e=0;return x.forEach(function(C,t){e+=Math.pow(A[t]-C*B,2)}),{averageSize:B,error:e}}function d(A,x,B){try{var e=a(A,{x:-1,y:A.y},B,x.length),C=a(A,{x:A.x,y:-1},B,x.length),t={x:Math.max(0,A.x-A.y)-1,y:Math.max(0,A.y-A.x)-1},n=a(A,t,B,x.length),k={x:Math.min(B.width,A.x+A.y)+1,y:Math.min(B.height,A.y+A.x)+1},u=a(A,k,B,x.length),f=F(e,x),p=F(C,x),y=F(n,x),P=F(u,x),I=Math.sqrt(f.error*f.error+p.error*p.error+y.error*y.error+P.error*P.error),M=(f.averageSize+p.averageSize+y.averageSize+P.averageSize)/4,N=(Math.pow(f.averageSize-M,2)+Math.pow(p.averageSize-M,2)+Math.pow(y.averageSize-M,2)+Math.pow(P.averageSize-M,2))/M;return I+N}catch{return 1/0}}function D(A,x){for(var B=Math.round(x.x);A.get(B,Math.round(x.y));)B--;for(var e=Math.round(x.x);A.get(e,Math.round(x.y));)e++;for(var C=(B+e)/2,t=Math.round(x.y);A.get(Math.round(C),t);)t--;for(var n=Math.round(x.y);A.get(Math.round(C),n);)n++;var k=(t+n)/2;return{x:C,y:k}}function i(A){for(var x=[],B=[],e=[],C=[],t=function(w){for(var T=0,X=!1,L=[0,0,0,0,0],K=function(z){var W=A.get(z,w);if(W===X)T++;else{L=[L[1],L[2],L[3],L[4],T],T=1,X=W;var _=c(L)/7,q=Math.abs(L[0]-_)<_&&Math.abs(L[1]-_)<_&&Math.abs(L[2]-3*_)<3*_&&Math.abs(L[3]-_)<_&&Math.abs(L[4]-_)<_&&!W,V=c(L.slice(-3))/3,x0=Math.abs(L[2]-V)<V&&Math.abs(L[3]-V)<V&&Math.abs(L[4]-V)<V&&W;if(q){var H=z-L[3]-L[4],Y=H-L[2],Q={startX:Y,endX:H,y:w},Z=B.filter(function(U){return Y>=U.bottom.startX&&Y<=U.bottom.endX||H>=U.bottom.startX&&Y<=U.bottom.endX||Y<=U.bottom.startX&&H>=U.bottom.endX&&L[2]/(U.bottom.endX-U.bottom.startX)<l&&L[2]/(U.bottom.endX-U.bottom.startX)>m});Z.length>0?Z[0].bottom=Q:B.push({top:Q,bottom:Q})}if(x0){var $=z-L[4],J=$-L[3],Q={startX:J,y:w,endX:$},Z=C.filter(function(R){return J>=R.bottom.startX&&J<=R.bottom.endX||$>=R.bottom.startX&&J<=R.bottom.endX||J<=R.bottom.startX&&$>=R.bottom.endX&&L[2]/(R.bottom.endX-R.bottom.startX)<l&&L[2]/(R.bottom.endX-R.bottom.startX)>m});Z.length>0?Z[0].bottom=Q:C.push({top:Q,bottom:Q})}}},j=-1;j<=A.width;j++)K(j);x.push.apply(x,B.filter(function(z){return z.bottom.y!==w&&z.bottom.y-z.top.y>=2})),B=B.filter(function(z){return z.bottom.y===w}),e.push.apply(e,C.filter(function(z){return z.bottom.y!==w})),C=C.filter(function(z){return z.bottom.y===w})},n=0;n<=A.height;n++)t(n);x.push.apply(x,B.filter(function(w){return w.bottom.y-w.top.y>=2})),e.push.apply(e,C);var k=x.filter(function(w){return w.bottom.y-w.top.y>=2}).map(function(w){var T=(w.top.startX+w.top.endX+w.bottom.startX+w.bottom.endX)/4,X=(w.top.y+w.bottom.y+1)/2;if(A.get(Math.round(T),Math.round(X))){var L=[w.top.endX-w.top.startX,w.bottom.endX-w.bottom.startX,w.bottom.y-w.top.y+1],K=c(L)/L.length,j=d({x:Math.round(T),y:Math.round(X)},[1,1,3,1,1],A);return{score:j,x:T,y:X,size:K}}}).filter(function(w){return!!w}).sort(function(w,T){return w.score-T.score}).map(function(w,T,X){if(T>g)return null;var L=X.filter(function(j,z){return T!==z}).map(function(j){return{x:j.x,y:j.y,score:j.score+Math.pow(j.size-w.size,2)/w.size,size:j.size}}).sort(function(j,z){return j.score-z.score});if(L.length<2)return null;var K=w.score+L[0].score+L[1].score;return{points:[w].concat(L.slice(0,2)),score:K}}).filter(function(w){return!!w}).sort(function(w,T){return w.score-T.score});if(k.length===0)return null;var u=o(k[0].points[0],k[0].points[1],k[0].points[2]),f=u.topRight,p=u.topLeft,y=u.bottomLeft,P=v(A,e,f,p,y),I=[];P&&I.push({alignmentPattern:{x:P.alignmentPattern.x,y:P.alignmentPattern.y},bottomLeft:{x:y.x,y:y.y},dimension:P.dimension,topLeft:{x:p.x,y:p.y},topRight:{x:f.x,y:f.y}});var M=D(A,f),N=D(A,p),S=D(A,y),O=v(A,e,M,N,S);return O&&I.push({alignmentPattern:{x:O.alignmentPattern.x,y:O.alignmentPattern.y},bottomLeft:{x:S.x,y:S.y},topLeft:{x:N.x,y:N.y},topRight:{x:M.x,y:M.y},dimension:O.dimension}),I.length===0?null:I}h.locate=i;function v(A,x,B,e,C){var t,n,k;try{t=E(e,B,C,A),n=t.dimension,k=t.moduleSize}catch{return null}var u={x:B.x-e.x+C.x,y:B.y-e.y+C.y},f=(s(e,C)+s(e,B))/2/k,p=1-3/f,y={x:e.x+p*(u.x-e.x),y:e.y+p*(u.y-e.y)},P=x.map(function(M){var N=(M.top.startX+M.top.endX+M.bottom.startX+M.bottom.endX)/4,S=(M.top.y+M.bottom.y+1)/2;if(A.get(Math.floor(N),Math.floor(S))){var O=d({x:Math.floor(N),y:Math.floor(S)},[1,1,1],A),w=O+s({x:N,y:S},y);return{x:N,y:S,score:w}}}).filter(function(M){return!!M}).sort(function(M,N){return M.score-N.score}),I=f>=15&&P.length?P[0]:y;return{alignmentPattern:I,dimension:n}}})]).default});
;return module.exports})();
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
async function qsOpen(){if(typeof NAT!=='undefined'&&NAT.ok){return natScanCode(t=>elHandle(t),true)}$('qsOv').style.display='flex';$('qsMsg').textContent='';const v=$('qsVid');v.style.display='none';
 qsx.det=null;if('BarcodeDetector' in window){try{qsx.det=new BarcodeDetector({formats:['qr_code']})}catch{}}
 if(!qsx.det&&typeof jsQR!=='function'){$('qsMsg').textContent='Deze browser kan QR-codes niet zelf lezen. Scan de code met de camera-app van je telefoon (die opent de link) of plak de code.';return}
 try{qsx.stream=await navigator.mediaDevices.getUserMedia({video:{facingMode:{ideal:'environment'}},audio:false});v.srcObject=qsx.stream;v.style.display='block';await v.play();qsLoop()}catch{qsStop();$('qsMsg').textContent='Camera niet beschikbaar of geweigerd. Kies een foto of plak de code.'}}
var qsx={stream:null,det:null,t:0,busy:false};
function qsDecodeCanvas(c){try{const d=c.getContext('2d',{willReadFrequently:true}).getImageData(0,0,c.width,c.height),r=jsQR(d.data,d.width,d.height,{inversionAttempts:'attemptBoth'});return r&&r.data?r.data:null}catch{return null}}
function qsDrawSrc(src,max){const w=src.videoWidth||src.naturalWidth||src.width,h=src.videoHeight||src.naturalHeight||src.height;if(!w||!h)return null;const k=Math.min(1,max/Math.max(w,h)),c=qsx.cv||(qsx.cv=document.createElement('canvas'));c.width=Math.max(1,Math.round(w*k));c.height=Math.max(1,Math.round(h*k));c.getContext('2d',{willReadFrequently:true}).drawImage(src,0,0,c.width,c.height);return c}
async function qsDetect(src,still){if(qsx.det){try{const r=await qsx.det.detect(src);if(r&&r[0]&&r[0].rawValue)return r[0].rawValue}catch{}}
 if(typeof jsQR==='function'){for(const m of still?[1400,800]:[720]){const c=qsDrawSrc(src,m),t=c&&qsDecodeCanvas(c);if(t)return t}}return null}
function qsLoop(){if(!qsx.stream)return;const v=$('qsVid');if(!qsx.busy&&v.readyState>=2){qsx.busy=true;qsDetect(v,false).then(x=>{qsx.busy=false;if(x&&qsx.stream){qsClose();elHandle(x)}}).catch(()=>{qsx.busy=false})}qsx.t=setTimeout(qsLoop,qsx.det?250:350)}
function qsStop(){clearTimeout(qsx.t);if(qsx.stream){qsx.stream.getTracks().forEach(t=>t.stop());qsx.stream=null}const v=$('qsVid');if(v)v.srcObject=null}
function qsClose(){qsStop();$('qsOv').style.display='none'}
async function qsFile(inp){const f=inp.files&&inp.files[0];inp.value='';if(!f)return;let src;try{src=await createImageBitmap(f)}catch{return toast('⚠️ Foto kon niet gelezen worden')}
 qsx.det=null;if('BarcodeDetector' in window){try{qsx.det=new BarcodeDetector({formats:['qr_code']})}catch{}}
 if(!qsx.det&&typeof jsQR!=='function')return toast('⚠️ Deze browser kan geen QR lezen. Plak de code of gebruik de camera-app.');
 const t=await qsDetect(src,true);if(t){qsClose();elHandle(t)}else toast('⚠️ Geen QR-code gevonden in de foto')}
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
 if(typeof NAT!=='undefined'&&NAT.ok){try{const t=await ocrFile(f);if(t){$('lsTxt').value=t;lsRun();return}}catch(e){toast('❌ '+natMsg(e).slice(0,60))}}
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

(function(){if(typeof location!=='undefined'&&location.hash&&location.hash.indexOf('#el1=')===0){const t=location.hash;try{history.replaceState(null,'',location.pathname+location.search)}catch{}setTimeout(()=>{try{elHandle(t)}catch{}},900)}})();

/* ===== v5.19.0: bouwcalculator (coil) + wet van Ohm ===== */
var BC_MAT={'Kanthal A1':1.45,'Ni80':1.09,'SS316L':0.74,'Ni200':0.096,'Titanium':0.55};
function bcDia(awg){return awg>0?0.127*Math.pow(92,(36-awg)/39):0}
function bcRead(){const n=id=>{const v=parseFloat(String($(id).value).replace(',','.'));return isFinite(v)?v:0},mat=$('bcMat').value,rho=n('bcRho')>0?n('bcRho'):(BC_MAT[mat]||0),dmm=n('bcDmm'),d=dmm>0?dmm:bcDia(n('bcAwg'));
 return{mat,rho,d,awg:n('bcAwg'),id:n('bcId'),wr:n('bcWr'),leg:n('bcLeg'),st:Math.max(1,Math.round(n('bcSt'))||1),nc:Math.max(1,Math.round(n('bcNc'))||1),P:n('bcP'),cells:Math.max(1,Math.round(n('bcCells'))||1),bat:$('bcBat').value}}
function bcCalcR(o){if(!(o.rho>0&&o.d>0&&o.id>=0&&o.wr>0))return null;const per=Math.PI*(o.id+o.d),Lh=o.wr*per,A=o.st*Math.PI*o.d*o.d/4,Rc=o.rho*((Lh+o.leg)/1000)/A,R=Rc/o.nc,S=Math.PI*o.d*Lh*o.st;
 return{R,Rc,Lh,S,per,A,wmin:100*S*o.nc/1000,wmax:200*S*o.nc/1000}}
function bcCalc(){if(!$('bcOut'))return;const o=bcRead(),r=bcCalcR(o),f=(v,n)=>v.toFixed(n==null?2:n).replace('.',',');
 if(!r){$('bcOut').innerHTML='<p class="note">Vul draad, AWG (of diameter), binnendiameter en wraps in.</p>';bc.r=null;return}
 bc.r=r;bc.o=o;const P=o.P>0?o.P:(r.wmin+r.wmax)/2,V=Math.sqrt(P*r.R),I=V/r.R,flux=P*1000/(o.nc*r.S),Ib=P/(3.2*o.cells*.9),g=(typeof gear!=='undefined'?gear:[]).find(x=>x.k==='bat'&&String(x.id)===String(o.bat)),cdr=g&&+g.cdr>0?+g.cdr:0;
 const fl=flux<100?['koel','var(--ac)']:flux<=200?['normaal tot warm','var(--ok)']:['heet','var(--no)'];let w='';
 if(r.R<0.1)w+='<div class="warn">⛔ Onder 0,1 Ω: gevaarlijk laag voor een gewoon toestel. Alleen voor bewuste mechanische setups, met een batterij die dat aankan.</div>';else if(r.R<0.15)w+='<div class="warn">⚠️ Heel lage weerstand. Controleer of je toestel en batterij dit aankunnen.</div>';
 if(cdr&&Ib>cdr)w+=`<div class="warn" style="border-color:var(--no)">⛔ Batterijstroom ±${f(Ib,1)} A is hoger dan de CDR van ${cdr} A (${esc(g.uid||'')} ${esc(g.name||'')}). Verlaag het vermogen of gebruik een sterkere cel.</div>`;else if(cdr&&Ib>=cdr*.85)w+=`<div class="warn">⚠️ Batterijstroom ±${f(Ib,1)} A zit dicht bij de CDR van ${cdr} A.</div>`;
 $('bcOut').innerHTML=`<div class="stats" style="margin:8px 0"><div class="st"><b>${f(r.R,3)} Ω</b><span>weerstand${o.nc>1?' (parallel)':''}</span></div><div class="st"><b>${f(r.Lh,1)} mm</b><span>draad per coil</span></div><div class="st"><b>${f(o.d,3)} mm</b><span>diameter</span></div></div>
 <div class="rr"><span>Draad per wrap</span><span class="rv">${f(r.per,1)} mm</span></div><div class="rr"><span>Oppervlak per coil</span><span class="rv">${f(r.S,0)} mm²</span></div><div class="rr"><span>Richtvermogen (100 tot 200 mW/mm²)</span><span class="rv">${f(r.wmin,0)} tot ${f(r.wmax,0)} W</span></div>
 <div class="rr"><span>Bij ${f(P,0)} W${o.P>0?'':' (midden)'}</span><span class="rv">${f(V,2)} V · ${f(I,1)} A</span></div><div class="rr"><span>Warmteflux</span><span class="rv" style="color:${fl[1]}">${f(flux,0)} mW/mm² (${fl[0]})</span></div><div class="rr"><span>Batterijstroom (3,2 V, 90%, ${o.cells} cel${o.cells>1?'len':''})</span><span class="rv">±${f(Ib,1)} A${cdr?' van '+cdr+' A CDR':''}</span></div>${w}`}
var bc={r:null,o:null};
function bcSolve(){const o=bcRead(),T=parseFloat(String($('bcTgt').value).replace(',','.'));if(!(T>0))return toast('⚠️ Vul een doelweerstand in');if(!(o.rho>0&&o.d>0))return toast('⚠️ Vul eerst draad en AWG in');
 const A=o.st*Math.PI*o.d*o.d/4,Lt=T*o.nc*A/o.rho*1000,per=Math.PI*(o.id+o.d),wr=(Lt-o.leg)/per,f=(v,n)=>v.toFixed(n).replace('.',',');if(!(wr>0))return toast('⚠️ Met deze pootjes kan die weerstand niet bereikt worden');
 const at=w=>bcCalcR({...o,wr:w}).R,lo=Math.floor(wr*2)/2,hi=lo+.5;$('bcOut').insertAdjacentHTML('afterbegin',`<div class="it" style="display:block;border-color:var(--ok);margin-top:8px"><b>Voor ${f(T,3)} Ω heb je ±${f(wr,1)} wraps nodig</b><div class="sub">${f(lo,1)} wraps ≈ ${f(at(lo),3)} Ω · ${f(hi,1)} wraps ≈ ${f(at(hi),3)} Ω</div><button class="b2 sm" style="margin-top:6px" onclick="$('bcWr').value=${Math.round(wr*2)/2};bcCalc()">Gebruik ${f(Math.round(wr*2)/2,1)} wraps</button></div>`)}
function bcSave(){if(!bc.r)return toast('⚠️ Vul eerst een bouw in');const o=bc.o,r=bc.r,nm=$('bcName').value.trim()||`${o.mat} ${o.awg||Math.round(o.d*100)/100}${o.awg?' AWG':' mm'} · ${o.wr} wraps · ${o.id} mm${o.nc>1?' · dual':''}`;
 undoPush('Build opgeslagen');gear.push({id:Date.now(),k:'rba',name:nm,wire:['Kanthal A1','Ni80','SS316L'].includes(o.mat)?o.mat:'Andere',...(o.awg>0?{awg:o.awg}:{}),idm:o.id,wraps:o.wr,ohm:+r.R.toFixed(3),wmin:Math.round(r.wmin),wmax:Math.round(r.wmax)});gzSave();try{gzRender()}catch{}$('bcName').value='';toast('✅ Build opgeslagen bij je Gear (berekende weerstand)')}
function bcInit(){const s=$('bcBat');if(!s)return;const cur=s.value;s.innerHTML='<option value="">Geen</option>'+(gear||[]).filter(x=>x.k==='bat').map(x=>`<option value="${x.id}">${esc(x.uid||'')} ${esc(x.name||'')}${x.cdr?' · '+x.cdr+' A':''}</option>`).join('');if(cur&&[...s.options].some(o=>o.value===cur))s.value=cur;bcCalc()}
function ohCalc(){const g=id=>{const v=parseFloat(String($(id).value).replace(',','.'));return v>0?v:0},v={V:g('ohV'),I:g('ohA'),R:g('ohR'),P:g('ohW')},k=Object.keys(v).filter(x=>v[x]>0);
 if(k.length!==2)return toast('⚠️ Vul precies twee waarden in');let{V,I,R,P}=v;
 if(V&&I){R=V/I;P=V*I}else if(V&&R){I=V/R;P=V*V/R}else if(V&&P){I=P/V;R=V*V/P}else if(I&&R){V=I*R;P=I*I*R}else if(I&&P){V=P/I;R=P/(I*I)}else{V=Math.sqrt(P*R);I=Math.sqrt(P/R)}
 const s=x=>String(+x.toPrecision(4));$('ohV').value=s(V);$('ohA').value=s(I);$('ohR').value=s(R);$('ohW').value=s(P)}
function ohClear(){['ohV','ohA','ohR','ohW'].forEach(i=>$(i).value='')}

/* ===== v5.20.0: aroma-kaart, ranking, vervangers, remix, mixblad, coil-status, forum-export ===== */
function fxBrand(n){const m=String(n||'').match(/^(.+?)\s+[-–]\s+(.+)$/);return m?{b:m[1].trim(),n:m[2].trim()}:{b:'',n:String(n||'').trim()}}
function fxName(nm){const x=fxBrand(nm),it=findInv(nm),b=(it&&it.brand)||x.b;return b?`${x.n} (${b})`:x.n}
function fxData(v){if(v==='cur'||v===''||v==null)return{name:($('recipeName').value||'Mijn recept').trim(),ml:+$('targetMl').value||0,nic:+$('targetNic').value||0,vg:+$('targetVg').value,fl:(flavors||[]).filter(f=>f.name&&+f.pct>0)};
 const r=saved[+v];return r?{name:r.name,ml:+r.targetMl||0,nic:+r.targetNic||0,vg:+r.targetVg,fl:(r.flavors||[]).filter(f=>f.name&&+f.pct>0)}:null}
function fxText(v,style){const d=fxData(v);if(!d||!d.fl.length)return'';const f2=n=>String(+(+n).toFixed(2)),tot=d.fl.reduce((s,f)=>s+(+f.pct),0),vg=isFinite(d.vg)?d.vg:70,st=Math.max(0,...d.fl.map(f=>{const it=findInv(f.name);return it&&+it.steep||0}));
 const head=[d.name,`Strength: ${f2(d.nic)} mg/ml`,`PG/VG: ${100-vg}/${vg}`];
 const body=style==='lijst'?d.fl.map(f=>`${f2(f.pct)}% ${fxName(f.name)}`):['','Ingredient | %','---|---'].concat(d.fl.map(f=>`${fxName(f.name)} | ${f2(f.pct)}`));
 return head.concat(body,['',`Flavor total: ${f2(tot)}%`,st?`Steep: ${st} dagen`:'']).filter((x,i,a)=>x!==''||a[i-1]!=='').join('\n').trim()}
function fxInit(){const s=$('fxSel');if(!s)return;const cur=s.value;s.innerHTML='<option value="cur">Huidig recept (calculator)</option>'+saved.map((r,i)=>`<option value="${i}">${esc(r.name)}</option>`).join('');if(cur&&[...s.options].some(o=>o.value===cur))s.value=cur;fxShow()}
function fxShow(){try{fxShowPie()}catch{}if(!$('fxOut'))return;const t=fxText($('fxSel').value,$('fxSt').value);$('fxOut').textContent=t||'Dit recept heeft nog geen aroma\'s.'}
function fxCopy(){const t=fxText($('fxSel').value,$('fxSt').value);if(!t)return toast('⚠️ Geen aroma\'s om te delen');copy(t,'📋 Recept gekopieerd')}
function mbRun(){const v=$('fxSel').value;if(v!=='cur'){if(!saved[+v])return;applyR(saved[+v]);toast('ℹ️ Recept geladen in de calculator')}
 try{calculate()}catch{}const st=mixList();if(!st.length)return toast('⚠️ Er is niets te mixen: vul eerst een recept in');
 const nm=esc(($('recipeName').value||'Mijn recept').trim()),tot=st.reduce((s,x)=>s+x.ml,0),tg=st.reduce((s,x)=>s+x.ml*(x.d||1),0),dt=new Date().toLocaleDateString('nl-BE'),f2=(n,k)=>(+n).toFixed(k).replace('.',','),steep=Math.max(0,...(flavors||[]).map(f=>{const it=findInv(f.name);return it&&+it.steep||0}));
 let cm=0;const rows=st.map(x=>{cm+=x.ml;return`<tr><td style="width:7mm;font-size:16px">☐</td><td>${esc(x.name)}</td><td style="text-align:right">${f2(x.ml,2)} ml</td><td style="text-align:right">${f2(x.ml*(x.d||1),2)} g</td><td style="text-align:right">${f2(cm,2)} ml</td></tr>`}).join('');
 const html=`<div style="font-family:Arial,sans-serif;color:#000;background:#fff;padding:4px"><h2 style="margin:0 0 4px">🧪 ${nm}</h2><div style="font-size:12px;margin-bottom:8px">Mixblad · ${dt} · ${f2(tot,1)} ml · ${f2(+$('targetNic').value||0,1)} mg/ml · ${100-(+$('targetVg').value||0)}/${+$('targetVg').value||0} PG/VG</div><table style="width:100%;border-collapse:collapse;font-size:14px" border="1" cellpadding="6"><tr style="background:#eee"><th></th><th style="text-align:left">Ingrediënt</th><th>Volume</th><th>Gewicht</th><th>Fles leest</th></tr>${rows}<tr><td></td><td><b>Totaal</b></td><td style="text-align:right"><b>${f2(tot,2)} ml</b></td><td style="text-align:right"><b>${f2(tg,2)} g</b></td><td></td></tr></table><div style="margin-top:10px;font-size:13px">${steep?`⏳ Steep: ${steep} dagen · `:''}Datum klaar: ______________</div><div style="margin-top:10px;font-size:13px">Proefnotities:<br>__________________________________________<br>__________________________________________<br>★ ☆ ☆ ☆ ☆</div></div>`;
 printHTML(html,st.map(x=>`${x.name}: ${f2(x.ml,2)} ml`).join('\n'))}

function wlScore(p,n){if(!(n>0))return 0;const z=1.96,q=p/n;return(q+z*z/(2*n)-z*Math.sqrt((q*(1-q)+z*z/(4*n))/n))/(1+z*z/n)}
function wlRows(){const m={};steep.forEach(b=>{if(b&&b.name&&+b.rating>0)(m[b.name]=m[b.name]||[]).push(+b.rating)});
 return Object.entries(m).map(([name,a])=>{const n=a.length,pos=a.filter(x=>x>=4).length,idx=saved.findIndex(r=>r.name===name);return{name,n,idx,avg:a.reduce((s,x)=>s+x,0)/n,w:wlScore(pos,n)}}).sort((a,b)=>b.w-a.w||b.avg-a.avg)}
function wlRender(){const el=$('wlOut');if(!el)return;const r=wlRows().slice(0,10);
 if(!r.length){el.innerHTML='<p class="note">Geef je batches een beoordeling (tab Steep) en hier verschijnt een eerlijke ranking van je recepten.</p>';return}
 el.innerHTML=r.map((x,i)=>`<div class="it" style="display:block"><div style="display:flex;justify-content:space-between;gap:8px"><b style="font-size:.86rem;min-width:0">${i+1}. ${esc(x.name)}</b><span style="color:var(--am);font-size:.8rem;white-space:nowrap">★${x.avg.toFixed(1).replace('.',',')} · ${x.n}×</span></div><div class="mt"><i style="width:${Math.round(x.w*100)}%"></i></div><div class="sub">Betrouwbare score ${Math.round(x.w*100)}%${x.n<3?' · nog weinig beoordelingen':''}${x.idx>=0?` · <a href="#" onclick="loadSaved(${x.idx});return false" style="color:var(--ac)">laden</a>`:''}</div></div>`).join('')}

function vzRun(){const nm=$('vzIn').value.trim(),c=$('vzCat').value;let p=nm?catOf(nm):null;if(!p&&c)p={[c]:1};if(!p)return $('vzOut').innerHTML='<p class="note">Dit aroma ken ik niet. Kies hieronder een smaakcategorie, dan zoek ik passende aroma\'s uit je voorraad.</p>';
 const src=nm?findInv(nm):null,pct=parseFloat(String($('vzPct').value).replace(',','.'))||0,ref=+(src&&src.rec)||0;
 const a=altCore(p,src||null,false).filter(o=>!src||o.x!==src);if(!a.length)return $('vzOut').innerHTML='<p class="note">Geen duidelijke vervanger in je voorraad.</p>';
 $('vzOut').innerHTML=a.map(o=>{const rec=+o.x.rec||0;let s=pct;if(pct>0&&ref>0&&rec>0)s=pct*rec/ref;else if(pct<=0&&rec>0)s=rec;if(+o.x.max>0&&s>+o.x.max)s=+o.x.max;const sg=s>0?` · start met <b>${(+s.toFixed(2)).toString().replace('.',',')}%</b>`:'';
  return`<div class="it" style="display:block"><b style="font-size:.86rem">${esc(o.x.name)}</b><div class="sub">${Math.round(Math.min(1,o.sim)*100)}% gelijkenis · ${(+o.x.ml).toFixed(0)} ml${o.x.rec?` · aanb. ${o.x.rec}%`:''}${sg}</div></div>`}).join('')+'<p class="note">Vuistregel op smaakcategorie en aanbevolen percentage: proef altijd eerst een kleine batch.</p>'}

function akInit(){const s=$('akSel');if(!s)return;const cur=s.value;s.innerHTML='<option value="">Kies een aroma</option>'+inventory.map((it,i)=>it.wish?'':`<option value="${i}">${esc(it.name)}</option>`).join('');if(cur&&[...s.options].some(o=>o.value===cur))s.value=cur;akRender()}
function akSet(i,k,v){setInvF(i,k,v);akInit()}
function akRender(){const el=$('akOut');if(!el)return;const i=$('akSel').value,it=inventory[+i];if(i===''||!it){el.innerHTML='';return}
 const lc=it.name.toLowerCase(),use=saved.map((r,ix)=>({r,ix,f:(r.flavors||[]).find(f=>String(f.name||'').toLowerCase()===lc)})).filter(x=>x.f),pcts=use.map(x=>+x.f.pct||0).filter(x=>x>0),avgP=pcts.length?pcts.reduce((s,x)=>s+x,0)/pcts.length:0,rt=use.map(x=>rate1(x.r.name)).filter(x=>x>0),avgR=rt.length?rt.reduce((s,x)=>s+x,0)/rt.length:0,w=catOf(it.name),dom=w?Object.entries(w).sort((a,b)=>b[1]-a[1])[0][0]:'',cat=dom?((CATS.find(c=>c[0]===dom)||[])[2]||'')+' '+(CN[dom]||''):'niet herkend',al=altCore(w,it,it.kind==='add'),b=fxBrand(it.name),f1=n=>String(+(+n).toFixed(1)).replace('.',',');
 el.innerHTML=`<div class="it" style="display:block;margin-top:8px"><b>${esc(b.n)}</b><div class="sub">${esc(it.brand||b.b||'merk onbekend')} · ${cat} · ${f1(+it.ml||0)} ml op voorraad</div>
 <div class="g2" style="margin-top:8px"><div class="fg"><label>Aanbevolen %</label><input type="number" min="0" step="0.1" value="${it.rec||''}" onchange="akSet(${i},'rec',this.value)"></div><div class="fg"><label>Max. %</label><input type="number" min="0" step="0.1" value="${it.max||''}" onchange="akSet(${i},'max',this.value)"></div>
 <div class="fg"><label>Steep (dagen)</label><input type="number" min="0" step="1" value="${it.steep||''}" onchange="akSet(${i},'steep',this.value)"></div><div class="fg"><label>Mijn beoordeling</label><select onchange="akSet(${i},'rate',this.value)"><option value="0">–</option>${[1,2,3,4,5].map(n=>`<option value="${n}"${+it.rate===n?' selected':''}>${'★'.repeat(n)}</option>`).join('')}</select></div><div class="fg"><label>Dichtheid (g/ml)</label><input type="number" min="0.5" max="3" step="0.01" value="${it.dens||''}" placeholder="${D.FL}" onchange="akSet(${i},'dens',this.value)"></div></div>
 <div class="fg" style="margin-top:8px"><label>Notitie</label><input type="text" value="${esc(it.note||'')}" placeholder="bv. fijn in romige mixes, niet boven 4%" onchange="akSet(${i},'note',this.value)"></div>
 <div class="rr" style="margin-top:8px"><span>Gebruikt in recepten</span><span class="rv">${use.length}${avgP?` · gem. ${f1(avgP)}%`:''}</span></div>${avgR?`<div class="rr"><span>Gem. beoordeling van die recepten</span><span class="rv" style="color:var(--am)">★${f1(avgR)}</span></div>`:''}
 ${use.slice(0,6).map(x=>`<div class="sub">• ${esc(x.r.name)} (${f1(x.f.pct)}%)${rate1(x.r.name)?' ★'+f1(rate1(x.r.name)):''}</div>`).join('')}
 <div class="sub" style="margin-top:8px"><b>🔁 Vervangers uit je voorraad</b></div>${al.length?al.slice(0,4).map(o=>`<div class="sub">• ${esc(o.x.name)} · ${Math.round(Math.min(1,o.sim)*100)}%</div>`).join(''):'<div class="sub">Geen duidelijke vervanger gevonden.</div>'}</div>`}

function rmN(id){const v=parseFloat(String($(id).value).replace(',','.'));return isFinite(v)?v:0}
function rmCalc(){const V0=rmN('rmMl'),n0=rmN('rmNic'),v0=rmN('rmVg')/100,Vt=rmN('rmTMl'),nt=rmN('rmTNic'),vt=rmN('rmTVg')/100,S=rmN('rmS'),sv=rmN('rmSv')/100,F=rmN('rmF'),f2=(n,k)=>(+n).toFixed(k==null?1:k).replace('.',','),el=$('rmOut');
 if(!(V0>0&&Vt>0&&S>0))return el.innerHTML='<p class="note">Vul de huidige fles, het doel en de sterkte van je nicshot in.</p>';
 if(Vt<V0)return el.innerHTML='<p class="note">⚠️ Het doelvolume moet groter zijn dan wat je al hebt: je kunt alleen bijvullen.</p>';
 const a=(Vt*nt-V0*n0)/S;if(a<-1e-9){const maxV=nt>0?V0*n0/nt:0;return el.innerHTML=`<p class="warn">⚠️ Je fles is al sterker dan ${f2(nt,1)} mg/ml: zelfs zonder nicshot kom je met ${f2(Vt,0)} ml niet lager. Met ±${f2(maxV,0)} ml (alleen basis bijvullen) haal je ${f2(nt,1)} mg/ml.</p>`}
 const g=Vt*vt-V0*v0-a*sv,p=Vt-V0-a-g,w=[];if(a>Vt-V0+1e-9)w.push('De nicshot past niet in het bijvolume: kies een groter doelvolume of een sterkere nicshot.');
 if(g<-.005)w.push('Er is al te veel VG: je haalt dat VG-percentage niet door bij te vullen.');if(p<-.005)w.push('Er is al te veel PG of de nicshot brengt te veel PG mee voor dat doel.');
 const nf=F>0?F*V0/Vt:0;
 el.innerHTML=(w.length?w.map(x=>`<p class="warn">⚠️ ${x}</p>`).join(''):`<div class="stats" style="margin:8px 0"><div class="st"><b>${f2(Math.max(0,a),2)} ml</b><span>nicshot</span></div><div class="st"><b>${f2(Math.max(0,g),2)} ml</b><span>VG</span></div><div class="st"><b>${f2(Math.max(0,p),2)} ml</b><span>PG</span></div></div><div class="rr"><span>Resultaat</span><span class="rv">${f2(Vt,0)} ml · ${f2(nt,1)} mg/ml · ${f2(vt*100,0)}% VG</span></div>`)+(F>0&&!w.length?`<div class="rr"><span>Smaak daalt van ${f2(F,1)}% naar</span><span class="rv" style="color:${nf<F*.6?'var(--no)':'var(--am)'}">${f2(nf,2)}%</span></div>${nf<F*.8?'<div class="sub">De smaak wordt flink dunner: overweeg extra aroma bij te voegen (ongeveer '+f2(F-nf,2)+'% van '+f2(Vt,0)+' ml = '+f2((F-nf)*Vt/100,2)+' ml).</div>':''}`:'')}
function rmMix(){const A=rmN('rmAMl'),B=rmN('rmBMl'),T=A+B,el=$('rmOut2');if(!(T>0))return el.innerHTML='';const nic=(A*rmN('rmANic')+B*rmN('rmBNic'))/T,vg=(A*rmN('rmAVg')+B*rmN('rmBVg'))/T,f=n=>(+n).toFixed(1).replace('.',',');
 el.innerHTML=`<div class="rr"><span>Samen</span><span class="rv">${f(T)} ml · ${f(nic)} mg/ml · ${f(vg)}% VG</span></div>`}

function csRender(){const el=$('csOut');if(!el)return;const rows=[];devs.forEach(d=>{const c=gzCur(d);if(!c)return;const it=c.c?gzGet(c.c):null,u=gzUse(d,c),L=it?gzCoilLife(it):0,M=it?gzCoilMl(it):0,fd=L>0?u.days/L:0,fm=M>0?u.ml/M:0,fr=Math.max(fd,fm);rows.push({d,c,it,u,L,M,fr})});
 if(!rows.length){el.innerHTML='<p class="note">Zodra je op een toestel een coil in gebruik neemt (tab Gear), zie je hier hoe lang die nog meegaat.</p>';return}
 rows.sort((a,b)=>b.fr-a.fr);const f0=n=>Math.round(n);
 el.innerHTML=rows.map(r=>{const col=r.fr>=1?'var(--no)':r.fr>=.85?'var(--am)':'var(--ok)',lb=!(r.L>0||r.M>0)?'nog geen gemiddelde (twee afgesloten coils nodig, of stel een levensduur in)':r.fr>=1?'🔴 vervang nu':r.fr>=.85?'🟠 bijna aan vervanging toe':'🟢 in orde',left=r.L>0?Math.max(0,r.L-r.u.days):0;
  return`<div class="it" style="display:block"><div style="display:flex;justify-content:space-between;gap:8px"><b style="font-size:.86rem">${esc(r.d.name||'Toestel')}</b><span style="font-size:.78rem;color:${col}">${lb}</span></div><div class="sub">${esc(r.c.n||'Coil')} · dag ${f0(r.u.days)}${r.L>0?' van ±'+f0(r.L):''}${r.u.ml>0?' · '+r.u.ml.toFixed(0)+' ml'+(r.M>0?' van ±'+f0(r.M):''):''}${r.L>0&&r.fr<1?' · nog ±'+f0(left)+' dagen':''}</div>${r.fr>0?`<div class="mt"><i style="width:${Math.min(100,Math.round(r.fr*100))}%;background:${col}"></i></div>`:''}</div>`}).join('')}

/* ===== v5.21.0: dichtheden, steep-schatting, VG-controle, combineren, aroma bijstellen, import, taartdiagram, Excel/PDF ===== */
try{const _d=load('vape_dens',null);if(_d)['VG','PG','NIC','FL'].forEach(k=>{if(+_d[k]>.5&&+_d[k]<3)D[k]=+_d[k]})}catch{}
var STEEPCAT={fris:3,fruit:7,zoet:7,drank:10,romig:14,bakkerij:14,tabak:21};
function steepGuess(){let m=0;(flavors||[]).forEach(f=>{if(!(+f.pct>0))return;const L=findInv(f.name);if(L&&+L.steep>0)return;const w=catOf(f.name);if(!w)return;const dom=Object.entries(w).sort((a,b)=>b[1]-a[1])[0][0];m=Math.max(m,STEEPCAT[dom]||0)});return m}
function vgChk(c,w){if(!(c.ml>0))return;let vg=c.vgMl+c.nicMl*(num('nicBaseVg')/100)+c.mixMl*(c.mixVgPct/100);
 (flavors||[]).forEach(f=>{const L=findInv(f.name);if(L)vg+=c.ml*(+f.pct||0)/100*aVg(f.name)});(blend||[]).forEach(x=>{const L=liq(x.id);if(L&&x.ml>0)vg+=x.ml*(L.vg/100)});
 const got=vg/c.ml*100,tg=+$('targetVg').value;if(isFinite(got)&&isFinite(tg)&&Math.abs(got-tg)>.6)w.push(['e',`Het resultaat komt uit op ${got.toFixed(1).replace('.',',')}% VG in plaats van ${tg}%. Controleer je basis, shot en aroma-basis.`])}
function dnLoad(){const el=$('dnCard');if(!el)return;['VG','PG','NIC','FL'].forEach(k=>{const i=$('dn'+k);if(i)i.value=D[k]})}
function dnSave(){const o={};for(const k of['VG','PG','NIC','FL']){const v=parseFloat(String($('dn'+k).value).replace(',','.'));if(!(v>.5&&v<3))return toast('⚠️ Dichtheid tussen 0,5 en 3 g/ml');o[k]=v}store('vape_dens',o);Object.assign(D,o);try{calculate()}catch{}toast('✅ Dichtheden opgeslagen')}
function dnReset(){const o={NIC:1.1,FL:1.04,VG:1.26,PG:1.036};store('vape_dens',o);Object.assign(D,o);dnLoad();try{calculate()}catch{}toast('↩️ Standaarddichtheden hersteld')}

/* taartdiagram en bladen */
var PIEC=['#fbbf24','#34d399','#22d3ee','#a78bfa','#fb7185','#f472b6','#60a5fa','#fb923c','#a3e635','#e879f9'];
function pieSvg(parts,sz){sz=sz||150;const r=sz*.36,cx=sz/2,C=2*Math.PI*r,T=parts.reduce((s,p)=>s+p.v,0)||1;let off=0;
 return`<svg viewBox="0 0 ${sz} ${sz}" width="${sz}" height="${sz}" role="img">`+parts.map((p,i)=>{const L=p.v/T*C,s=`<circle cx="${cx}" cy="${cx}" r="${r}" fill="none" stroke="${p.c}" stroke-width="${sz*.2}" stroke-dasharray="${L} ${C-L}" stroke-dashoffset="${-off}" transform="rotate(-90 ${cx} ${cx})"/>`;off+=L;return s}).join('')+'</svg>'}
function fxParts(d){const tot=d.fl.reduce((s,f)=>s+(+f.pct),0),a=d.fl.map((f,i)=>({n:fxName(f.name),v:+f.pct,c:PIEC[i%PIEC.length]}));a.push({n:'Basis (PG/VG/nic)',v:Math.max(0,100-tot),c:'#64748b'});return a}
function fxPieHTML(d,sz){const p=fxParts(d),f2=n=>String(+(+n).toFixed(2)).replace('.',',');return`<div style="display:flex;gap:12px;align-items:center;flex-wrap:wrap">${pieSvg(p,sz)}<div style="font-size:.78rem;min-width:0">${p.map(x=>`<div><span style="display:inline-block;width:10px;height:10px;border-radius:2px;background:${x.c};margin-right:6px"></span>${esc(x.n)} ${f2(x.v)}%</div>`).join('')}</div></div>`}
function fxShowPie(){const el=$('fxPie');if(!el)return;const d=fxData($('fxSel').value);el.innerHTML=d&&d.fl.length?fxPieHTML(d,130):''}
function fxSheetHTML(v){const d=fxData(v);if(!d||!d.fl.length)return'';const f2=(n,k)=>(+n).toFixed(k).replace('.',','),ml=d.ml||0,tot=d.fl.reduce((s,f)=>s+(+f.pct),0),vg=isFinite(d.vg)?d.vg:70;
 const rows=d.fl.map(f=>{const it=findInv(f.name),dn=it&&+it.dens>0?+it.dens:D.FL,m=ml*(+f.pct)/100;return`<tr><td>${esc(fxName(f.name))}</td><td style="text-align:right">${f2(f.pct,2)}%</td><td style="text-align:right">${f2(m,2)} ml</td><td style="text-align:right">${f2(m*dn,2)} g</td></tr>`}).join('');
 return`<div style="font-family:Arial,sans-serif;color:#000;background:#fff;padding:4px"><h2 style="margin:0 0 4px">🧪 ${esc(d.name)}</h2><div style="font-size:12px;margin-bottom:8px">${f2(ml,0)} ml · ${f2(d.nic,1)} mg/ml · ${100-vg}/${vg} PG/VG · aroma totaal ${f2(tot,2)}%</div>${fxPieHTML(d,150)}<table style="width:100%;border-collapse:collapse;font-size:13px;margin-top:10px" border="1" cellpadding="5"><tr style="background:#eee"><th style="text-align:left">Aroma</th><th>%</th><th>ml</th><th>gram</th></tr>${rows}</table></div>`}
function fxPdf(){const h=fxSheetHTML($('fxSel').value);if(!h)return toast('⚠️ Geen aroma\'s om te exporteren');toast('🖨️ Kies "Opslaan als PDF" in het printvenster');printHTML(h,fxText($('fxSel').value,'lijst'))}
function fxXls(){const v=$('fxSel').value,d=fxData(v);if(!d||!d.fl.length)return toast('⚠️ Geen aroma\'s om te exporteren');const ml=d.ml||0,vg=isFinite(d.vg)?d.vg:70,e=s=>String(s).replace(/&/g,'&amp;').replace(/</g,'&lt;'),n=(x,k)=>(+x).toFixed(k).replace('.',',');
 const rows=d.fl.map(f=>{const it=findInv(f.name),dn=it&&+it.dens>0?+it.dens:D.FL,m=ml*(+f.pct)/100;return`<tr><td>${e(fxName(f.name))}</td><td>${n(f.pct,2)}</td><td>${n(m,2)}</td><td>${n(m*dn,2)}</td></tr>`}).join('');
 const html=`<html><head><meta charset="utf-8"></head><body><table border="1"><tr><td colspan="4"><b>${e(d.name)}</b></td></tr><tr><td>Volume (ml)</td><td>${n(ml,1)}</td><td>Nicotine (mg/ml)</td><td>${n(d.nic,1)}</td></tr><tr><td>PG/VG</td><td>${100-vg}/${vg}</td><td></td><td></td></tr><tr><td><b>Aroma</b></td><td><b>%</b></td><td><b>ml</b></td><td><b>gram</b></td></tr>${rows}<tr><td><b>Totaal aroma</b></td><td><b>${n(d.fl.reduce((s,f)=>s+(+f.pct),0),2)}</b></td><td></td><td></td></tr></table></body></html>`;
 outFile('recept_'+d.name.replace(/[^\w\-]+/g,'_').slice(0,40)+'_'+new Date().toISOString().slice(0,10)+'.xls',new Blob(['﻿'+html],{type:'application/vnd.ms-excel'}))}

/* recepten combineren */
function cbInit(){['cbA','cbB'].forEach(id=>{const s=$(id);if(!s)return;const cur=s.value;s.innerHTML='<option value="cur">Huidig recept (calculator)</option>'+saved.map((r,i)=>`<option value="${i}">${esc(r.name)}</option>`).join('');if(cur&&[...s.options].some(o=>o.value===cur))s.value=cur;else if(id==='cbB'&&saved.length)s.value='0'})}
function cbMerge(){const A=fxData($('cbA').value),B=fxData($('cbB').value),wa=Math.max(0,parseFloat($('cbWa').value)||0),wb=Math.max(0,parseFloat($('cbWb').value)||0),sum=$('cbM').value==='som';if(!A||!B)return null;const T=wa+wb;if(!(T>0))return null;
 const m=new Map(),add=(f,k)=>{const key=String(f.name).toLowerCase(),p=sum?(+f.pct):(+f.pct)*k/T;if(m.has(key))m.get(key).pct+=p;else m.set(key,{name:f.name,pct:p})};A.fl.forEach(f=>add(f,wa));B.fl.forEach(f=>add(f,wb));
 return{A,B,fl:[...m.values()].map(f=>({name:f.name,pct:+f.pct.toFixed(3)})).sort((x,y)=>y.pct-x.pct)}}
function cbRun(){const el=$('cbOut'),r=cbMerge();if(!r)return el.innerHTML='<p class="note">Kies twee recepten en geef de verhouding op.</p>';const tot=r.fl.reduce((s,f)=>s+f.pct,0),f2=n=>String(+(+n).toFixed(2)).replace('.',',');
 if(!r.fl.length)return el.innerHTML='<p class="note">Geen aroma\'s gevonden in deze recepten.</p>';
 el.innerHTML=r.fl.map(f=>`<div class="rr"><span>${esc(f.name)}</span><span class="rv">${f2(f.pct)}%</span></div>`).join('')+`<div class="rr"><span><b>Totaal aroma</b></span><span class="rv">${f2(tot)}%</span></div>${tot>20?'<p class="warn">⚠️ Heel hoog aromapercentage: de smaak kan verzadigen.</p>':''}<button class="b1" style="margin-top:8px" onclick="cbLoad()">📥 Laad in calculator</button>`}
function cbLoad(){const r=cbMerge();if(!r||!r.fl.length)return;applyR({name:(r.A.name+' + '+r.B.name).slice(0,60),targetMl:r.A.ml||30,targetNic:r.A.nic,targetVg:isFinite(r.A.vg)?r.A.vg:70,flavors:r.fl});toast('✅ Gecombineerd recept geladen in de calculator')}

/* aroma bijstellen */
function adCalc(){const V=rmN('adV'),p=rmN('adP'),q=rmN('adQ'),n=rmN('adN'),el=$('adOut'),f2=(x,k)=>(+x).toFixed(k==null?2:k).replace('.',',');
 if(!(V>0&&q>0&&q<100))return el.innerHTML='<p class="note">Vul het volume, het huidige en het gewenste aromapercentage in.</p>';
 if(Math.abs(q-p)<1e-9)return el.innerHTML='<p class="note">Huidig en gewenst percentage zijn gelijk.</p>';
 if(q>p){const x=V*(q-p)/(100-q);el.innerHTML=`<div class="stats" style="margin:8px 0"><div class="st"><b>${f2(x)} ml</b><span>aroma erbij</span></div><div class="st"><b>${f2(V+x,1)} ml</b><span>nieuw volume</span></div></div>${n>0?`<div class="rr"><span>Nicotine daalt naar</span><span class="rv">${f2(n*V/(V+x),2)} mg/ml</span></div>`:''}<div class="sub">Andere aroma's in de fles worden ${f2(V/(V+x)*100,0)}% van hun oude sterkte. Past het niet in je fles, giet dan eerst wat af.</div>`}
 else{const y=V*(p-q)/q;el.innerHTML=`<div class="stats" style="margin:8px 0"><div class="st"><b>${f2(y)} ml</b><span>basis erbij</span></div><div class="st"><b>${f2(V+y,1)} ml</b><span>nieuw volume</span></div></div>${n>0?`<div class="rr"><span>Nicotine daalt naar</span><span class="rv">${f2(n*V/(V+y),2)} mg/ml</span></div>`:''}<div class="sub">Gebruik je PG/VG-basis in dezelfde verhouding als de fles, zodat die niet verschuift.</div>`}}

/* recept importeren uit tekst */
function imNz(s){return String(s||'').toLowerCase().replace(/[^a-z0-9]/g,'')}
function imMatch(raw){const m=raw.match(/^(.*?)\s*\(([^)]+)\)\s*$/),n=(m?m[1]:raw).trim(),b=m?m[2].trim():'',nn=imNz(n),nb=imNz(b);if(!nn)return null;
 let hit=inventory.find(it=>imNz(it.name)===imNz(b+n)||imNz(it.name)===imNz(n));
 if(!hit)hit=inventory.find(it=>{const x=imNz(it.name),br=imNz(it.brand||fxBrand(it.name).b);return x.includes(nn)&&(!nb||x.includes(nb)||(br&&(br.includes(nb)||nb.includes(br))))});
 return{name:hit?hit.name:(b?`${b} - ${n}`:n),found:!!hit}}
function imParse(t){const out={name:'',nic:null,vg:null,fl:[]},skip=/^(flavor total|remember|steep|ingredient|---|total|strength|pg\/vg|vg\/pg|made|notes?)\b/i;let first=true;
 String(t||'').split(/\r?\n/).map(s=>s.replace(/^\s*[-*•]\s+/,'').trim()).filter(Boolean).forEach(l=>{
  let m;if(m=l.match(/(\d+(?:[.,]\d+)?)\s*mg/i)){if(out.nic==null)out.nic=parseFloat(m[1].replace(',','.'))}
  if(m=l.match(/(?:pg\s*\/\s*vg|vg\s*\/\s*pg)\D{0,6}(\d+)\s*[\/\\]\s*(\d+)/i)){const a=+m[1],b=+m[2];out.vg=/^vg/i.test(m[0])?a:b}
  if(/^(strength|pg\/vg|vg\/pg|flavor total|remember|steep|ingredient|---)/i.test(l)||/^[-| :]+$/.test(l)){first=false;return}
  let nm=null,pc=null;
  if(m=l.match(/^(.+?)\s*[|\t]\s*(\d+(?:[.,]\d+)?)\s*%?\s*(?:[|\t].*)?$/)){nm=m[1];pc=m[2]}
  else if(m=l.match(/^(\d+(?:[.,]\d+)?)\s*%\s*(.+)$/)){pc=m[1];nm=m[2]}
  else if(m=l.match(/^(.+?)\s+(\d+(?:[.,]\d+)?)\s*%$/)){nm=m[1];pc=m[2]}
  else if(m=l.match(/^(.+?\))\s*(\d+(?:[.,]\d+)?)$/)){nm=m[1];pc=m[2]}
  else if(m=l.match(/^(.+?)\s*[:–-]\s*(\d+(?:[.,]\d+)?)\s*%?$/)){nm=m[1];pc=m[2]}
  if(nm&&pc&&!skip.test(nm.trim())){const mt=imMatch(nm.trim()),p=parseFloat(String(pc).replace(',','.'));if(mt&&p>0&&p<100)out.fl.push({name:mt.name,pct:p,found:mt.found})}
  else if(first&&!out.name&&!/\d+\s*(mg|ml)/i.test(l)&&l.length<80)out.name=l.replace(/^#+\s*/,'');first=false});return out}
var imR=null;
function imRun(){const el=$('imOut');imR=imParse($('imTxt').value);if(!imR.fl.length){imR=null;return el.innerHTML='<p class="note">Ik vond geen aroma\'s. Gebruik regels zoals "Naam (Merk) | 3", "3% Naam (Merk)" of "Naam (Merk) 3%".</p>'}
 const miss=imR.fl.filter(f=>!f.found).length,f2=n=>String(+(+n).toFixed(2)).replace('.',',');
 el.innerHTML=`<div class="sub"><b>${esc(imR.name||'Naamloos recept')}</b>${imR.nic!=null?' · '+f2(imR.nic)+' mg/ml':''}${imR.vg!=null?' · '+imR.vg+'% VG':''}</div>`+imR.fl.map(f=>`<div class="rr"><span>${f.found?'✅':'❔'} ${esc(f.name)}</span><span class="rv">${f2(f.pct)}%</span></div>`).join('')+(miss?`<p class="note">❔ = niet in je voorraad (${miss}). Ze komen toch in het recept, met de naam zoals in de tekst.</p>`:'')+`<button class="b1" style="margin-top:8px" onclick="imLoad()">📥 Laad in calculator</button>`}
function imLoad(){if(!imR||!imR.fl.length)return;applyR({name:imR.name||'Geïmporteerd recept',targetMl:+$('targetMl').value||30,targetNic:imR.nic!=null?imR.nic:(+$('targetNic').value||0),targetVg:imR.vg!=null?imR.vg:(isFinite(+$('targetVg').value)?+$('targetVg').value:70),flavors:imR.fl.map(f=>({name:f.name,pct:f.pct}))});toast('✅ Recept geladen in de calculator')}

function ckCum(i){let s=0;for(let k=0;k<=i;k++){const x=CK.st[k];s+=CK.u==='g'?x.ml*x.d:CK.u==='d'?Math.round(x.ml*DPM()):x.ml}return CK.u==='g'?s.toFixed(2)+' g':CK.u==='d'?s+' druppels':s.toFixed(2)+' ml'}

/* ===== v5.22.0: smaakkaart, versies, dosering leren, coil-dagboek, tankvulling, auto-snapshots ===== */
var TPD=[['zoet','Zoet'],['fris','Fris'],['romig','Romig'],['fruit','Fruitig'],['body','Volle mond'],['keel','Keelslag']];
function tpAll(){return load('vape_tpro',{})}
function tpInit(){const s=$('tpSel');if(!s)return;const cur=s.value,names=[...new Set([...saved.map(r=>r.name),...Object.keys(tpAll())])];s.innerHTML='<option value="">Kies een recept</option>'+names.map(n=>`<option value="${esc(n)}">${esc(n)}</option>`).join('');if(cur&&names.includes(cur))s.value=cur;tpRender()}
function tpDim(n){return(tpAll()[n]||{}).d||{}}
function tpRender(){const el=$('tpOut');if(!el)return;const n=$('tpSel').value;if(!n){el.innerHTML='';return}const d=tpDim(n),all=tpAll();
 el.innerHTML=TPD.map(([k,l])=>`<div class="fg" style="margin-top:6px"><label>${l}: <b id="tpv-${k}">${d[k]||0}</b>/5</label><input type="range" min="0" max="5" step="1" value="${d[k]||0}" oninput="$('tpv-${k}').textContent=this.value" id="tp-${k}" style="width:100%"></div>`).join('')+`<button class="b1" style="margin-top:8px" onclick="tpSave()">💾 Smaakkaart opslaan</button>`+tpSim(n,all)}
function tpSave(){const n=$('tpSel').value;if(!n)return;const o=tpAll(),d={};TPD.forEach(([k])=>d[k]=+$('tp-'+k).value||0);o[n]={d,t:Date.now()};store('vape_tpro',o);toast('✅ Smaakkaart opgeslagen');tpRender()}
function tpSim(n,all){const a=tpDim(n);if(!Object.keys(a).length)return'';const rows=Object.entries(all).filter(([k,v])=>k!==n&&v&&v.d).map(([k,v])=>({k,s:Math.sqrt(TPD.reduce((s,[x])=>s+((a[x]||0)-(v.d[x]||0))**2,0))})).sort((p,q)=>p.s-q.s).slice(0,3);
 return rows.length?`<div class="sub" style="margin-top:10px"><b>Lijkt qua smaak op</b></div>`+rows.map(r=>`<div class="sub">• ${esc(r.k)} (afstand ${r.s.toFixed(1).replace('.',',')})</div>`).join(''):''}

function vsAll(){return load('vape_vers',{})}
function vsInit(){const s=$('vsSel');if(!s)return;const cur=s.value,names=[...new Set([...(saved||[]).map(r=>r.name),...Object.keys(vsAll())])];s.innerHTML='<option value="">Kies een recept</option>'+names.map(n=>`<option value="${esc(n)}">${esc(n)}</option>`).join('');if(cur&&names.includes(cur))s.value=cur;vsRender()}
function vsSnap(){const f=(flavors||[]).filter(x=>x.name&&+x.pct>0).map(x=>({name:x.name,pct:+x.pct}));return{nic:+$('targetNic').value||0,vg:+$('targetVg').value,ml:+$('targetMl').value||0,fl:f}}
function vsDiff(a,b){const o=[],fa=new Map((a?a.fl:[]).map(x=>[x.name.toLowerCase(),x])),fb=new Map(b.fl.map(x=>[x.name.toLowerCase(),x])),f2=n=>String(+(+n).toFixed(2)).replace('.',',');
 b.fl.forEach(x=>{const y=fa.get(x.name.toLowerCase());if(!y)o.push(`➕ ${x.name} ${f2(x.pct)}%`);else if(Math.abs(y.pct-x.pct)>.004)o.push(`✏️ ${x.name} ${f2(y.pct)} → ${f2(x.pct)}%`)});
 if(a)a.fl.forEach(x=>{if(!fb.has(x.name.toLowerCase()))o.push(`➖ ${x.name}`)});if(a){if(a.nic!==b.nic)o.push(`✏️ Nicotine ${f2(a.nic)} → ${f2(b.nic)} mg/ml`);if(a.vg!==b.vg&&isFinite(a.vg)&&isFinite(b.vg))o.push(`✏️ VG ${a.vg} → ${b.vg}%`)}return o}
function vsSave(){const n=($('vsSel').value||$('recipeName').value||'').trim();if(!n)return toast('⚠️ Kies of noem eerst een recept');const s=vsSnap();if(!s.fl.length)return toast('⚠️ Het recept in de calculator heeft nog geen aroma\'s');
 const all=vsAll(),L=all[n]=all[n]||[],last=L[L.length-1];if(last&&!vsDiff(last,s).length)return toast('ℹ️ Dit is al identiek aan de laatste versie');
 L.push({v:(last?last.v:0)+1,t:Date.now(),note:($('vsNote').value||'').trim().slice(0,200),...s});all[n]=L.slice(-30);store('vape_vers',all);$('vsNote').value='';toast(`📌 Versie ${L[L.length-1].v} opgeslagen`);vsInit();$('vsSel').value=n;vsRender()}
function vsRender(){const el=$('vsOut');if(!el)return;const n=$('vsSel').value;if(!n){el.innerHTML='<p class="note">Kies een recept, of stel het in de calculator in en bewaar het als versie.</p>';return}const L=vsAll()[n]||[];
 if(!L.length){el.innerHTML='<p class="note">Nog geen versies. Zet je recept in de calculator en druk op "Bewaar als nieuwe versie".</p>';return}
 el.innerHTML=L.slice().reverse().map(x=>{const i=L.indexOf(x),d=vsDiff(i>0?L[i-1]:null,x),r=rate1(n);return`<div class="it" style="display:block"><div style="display:flex;justify-content:space-between;gap:8px"><b style="font-size:.86rem">v${x.v}</b><span class="sub">${new Date(x.t).toLocaleDateString('nl-BE',{day:'numeric',month:'short'})}</span></div>${x.note?`<div class="sub">📝 ${esc(x.note)}</div>`:''}${(i>0?d:x.fl.map(f=>`${esc(f.name)} ${String(+f.pct.toFixed(2)).replace('.',',')}%`)).slice(0,8).map(t=>`<div class="sub">${i>0?esc(t):t}</div>`).join('')||'<div class="sub">Geen wijzigingen</div>'}<button class="b2 sm" style="margin-top:6px" onclick="vsLoad(decodeURIComponent('${encodeURIComponent(n).replace(/'/g,'%27')}'),${i})">📥 Laden</button></div>`}).join('')}
function vsLoad(n,i){const x=(vsAll()[n]||[])[i];if(!x)return;applyR({name:n,targetMl:x.ml||30,targetNic:x.nic,targetVg:isFinite(x.vg)?x.vg:70,flavors:x.fl.map(f=>({name:f.name,pct:f.pct}))});toast(`✅ Versie ${x.v} geladen in de calculator`)}

function lrData(){const src=new Map();[...(saved||[]),...(liquids||[])].forEach(r=>{if(r&&r.name&&!src.has(r.name))src.set(r.name,r)});const m=new Map();
 src.forEach((r,name)=>{const rt=rate1(name);if(rt<4)return;(r.flavors||[]).forEach(f=>{if(!f.name||!(+f.pct>0))return;const k=f.name.toLowerCase(),e=m.get(k)||{name:f.name,w:0,s:0,n:0};e.w+=rt;e.s+=rt*(+f.pct);e.n++;m.set(k,e)})});
 return[...m.values()].filter(e=>e.n>=1).map(e=>({name:e.name,pct:e.s/e.w,n:e.n,it:findInv(e.name)})).sort((a,b)=>b.n-a.n||a.name.localeCompare(b.name))}
function lrRender(){const el=$('lrOut');if(!el)return;const r=lrData();if(!r.length){el.innerHTML='<p class="note">Geef je batches een beoordeling van 4 of meer sterren (tab Steep). Dan leer ik per aroma welk percentage bij jou werkt.</p>';return}
 el.innerHTML=r.slice(0,12).map(x=>{const p=+x.pct.toFixed(1),cur=x.it&&+x.it.rec>0?+x.it.rec:0,diff=cur&&Math.abs(cur-p)>=.3,ix=x.it?inventory.indexOf(x.it):-1,f1=n=>String(n).replace('.',',');
  return`<div class="it" style="display:block"><div style="display:flex;justify-content:space-between;gap:8px"><b style="font-size:.84rem;min-width:0">${esc(x.name)}</b><span style="color:var(--am);font-size:.82rem;white-space:nowrap">${f1(p)}%</span></div><div class="sub">uit ${x.n} goed beoordeeld${x.n>1?'e recepten':' recept'}${cur?` · nu aanbevolen ${f1(cur)}%`:' · nog geen aanbevolen %'}</div>${ix>=0&&(!cur||diff)?`<button class="b2 sm" style="margin-top:6px" onclick="lrUse(${ix},${p})">Gebruik ${f1(p)}% als aanbevolen</button>`:''}</div>`}).join('')}
function lrUse(i,p){if(!inventory[i])return;undoPush('Aanbevolen % aangepast');inventory[i].rec=p;try{renderInventory();renderFlavors()}catch{}store('vape_inv_master',inventory);toast('✅ Aanbevolen % aangepast');lrRender()}

/* coil-dagboek */
var CDT=[['sm','🍬 Top smaak'],['dh','🔥 Dry hit'],['lk','💧 Lekt'],['gb','🫧 Gorgelt'],['vb','☠️ Verbrand']];
function cdEntries(){const a=[];devs.forEach(d=>(d.coils||[]).forEach((c,ci)=>a.push({d,c,ci})));return a.sort((x,y)=>(y.c.t||0)-(x.c.t||0))}
function cdSave(){store('vape_devs',devs)}
function cdRate(di,ci,v){const d=devs.find(x=>String(x.id)===String(di));if(!d||!d.coils[ci])return;d.coils[ci].q=+d.coils[ci].q===+v?0:+v;cdSave();cdRender()}
function cdTag(di,ci,t){const d=devs.find(x=>String(x.id)===String(di));if(!d||!d.coils[ci])return;const a=d.coils[ci].tg=d.coils[ci].tg||[],i=a.indexOf(t);if(i>=0)a.splice(i,1);else a.push(t);cdSave();cdRender()}
function cdNote(di,ci,v){const d=devs.find(x=>String(x.id)===String(di));if(!d||!d.coils[ci])return;d.coils[ci].nt=String(v||'').slice(0,200);cdSave()}
function cdRender(){const el=$('cdOut');if(!el)return;const E=cdEntries();if(!E.length){el.innerHTML='<p class="note">Zodra je op een toestel een coil in gebruik neemt (tab Gear), kun je hier je ervaring noteren.</p>';return}
 const g={};E.forEach(x=>{if(+x.c.q>0){const k=x.c.n||'Coil';(g[k]=g[k]||[]).push(x.c)}});
 const sum=Object.entries(g).map(([n,a])=>({n,q:a.reduce((s,c)=>s+(+c.q),0)/a.length,k:a.length,days:a.filter(c=>c.end).map(c=>(c.end-c.t)/864e5)})).sort((a,b)=>b.q-a.q).slice(0,4);
 el.innerHTML=(sum.length?`<div class="sub" style="margin-bottom:6px"><b>Jouw beste coils</b></div>`+sum.map(s=>`<div class="rr"><span>${esc(s.n)} (${s.k}×)</span><span class="rv" style="color:var(--am)">★${s.q.toFixed(1).replace('.',',')}${s.days.length?' · ±'+Math.round(s.days.reduce((x,y)=>x+y,0)/s.days.length)+' d':''}</span></div>`).join(''):'')+
 E.slice(0,8).map(x=>{const c=x.c,days=Math.max(0,((c.end||Date.now())-c.t)/864e5),id=String(x.d.id).replace(/'/g,"\\'");
  return`<div class="it" style="display:block;margin-top:8px"><div style="display:flex;justify-content:space-between;gap:8px"><b style="font-size:.84rem;min-width:0">${esc(x.d.name||'Toestel')} · ${esc(c.n||'Coil')}</b><span class="sub" style="white-space:nowrap">${c.end?'dag '+Math.round(days):'in gebruik · dag '+Math.round(days)}</span></div>
  <div style="margin:4px 0">${[1,2,3,4,5].map(n=>`<span onclick="cdRate('${id}',${x.ci},${n})" style="cursor:pointer;font-size:1.3rem;color:${n<=(+c.q||0)?'var(--am)':'var(--bd)'}">★</span>`).join('')}</div>
  <div class="chips">${CDT.map(([k,l])=>`<span class="chip${(c.tg||[]).includes(k)?' on':''}" onclick="cdTag('${id}',${x.ci},'${k}')">${l}</span>`).join('')}</div>
  <input type="text" value="${esc(c.nt||'')}" placeholder="Notitie, bv. wicking, wattage, smaak" onchange="cdNote('${id}',${x.ci},this.value)" style="margin-top:6px;width:100%"></div>`}).join('')}

/* volgende tankvulling */
function tfRows(){const now=Date.now(),R=[];devs.forEach(d=>{if(d.status==='sold'||d.status==='old')return;const f=(d.fills||[]).filter(x=>x.t>now-30*864e5).sort((a,b)=>a.t-b.t);if(f.length<4)return;
 const g=[];for(let i=1;i<f.length;i++){const h=(f[i].t-f[i-1].t)/36e5;if(h>=.5&&h<=48)g.push(h)}if(g.length<3)return;const s=g.slice(-8).sort((a,b)=>a-b),med=s.length%2?s[(s.length-1)/2]:(s[s.length/2-1]+s[s.length/2])/2,last=f[f.length-1].t,since=(now-last)/36e5,ml=f.slice(-8).reduce((a,x)=>a+(+x.ml||0),0)/Math.min(8,f.length);
 R.push({d,med,since,left:med-since,ml})});return R.sort((a,b)=>a.left-b.left)}
function tfRender(){const el=$('tfOut');if(!el)return;const R=tfRows();if(!R.length){el.innerHTML='<p class="note">Zodra je een toestel minstens vier keer hebt gevuld (via je vullogboek) en er drie tussenpozen zijn, schat ik hier wanneer de volgende vulling aan de beurt is.</p>';return}
 const hh=h=>{const a=Math.abs(h);return a<1?Math.round(a*60)+' min':a<36?(Math.round(a*2)/2+'').replace('.',',')+' u':Math.round(a/24*2)/2+' dagen'};
 el.innerHTML=R.map(r=>{const late=r.left<=0,soon=r.left>0&&r.left<=r.med*.2;return`<div class="it" style="display:block"><div style="display:flex;justify-content:space-between;gap:8px"><b style="font-size:.86rem">${esc(r.d.name||'Toestel')}</b><span style="font-size:.78rem;color:${late?'var(--no)':soon?'var(--am)':'var(--ok)'}">${late?'🔴 waarschijnlijk aan de beurt':soon?'🟠 binnenkort':'🟢 nog even'}</span></div><div class="sub">Laatste vulling ${hh(r.since)} geleden · normaal om de ±${hh(r.med)}${r.ml>0?' · gem. '+r.ml.toFixed(1).replace('.',',')+' ml':''}${late?'':' · volgende over ±'+hh(r.left)}</div></div>`}).join('')}

/* automatische dagelijkse snapshots (in de browser) */
function abDB(){return new Promise((ok,no)=>{try{const r=indexedDB.open('eliquid_ab',1);r.onupgradeneeded=()=>r.result.createObjectStore('s',{keyPath:'k'});r.onsuccess=()=>ok(r.result);r.onerror=()=>no(r.error)}catch(e){no(e)}})}
function abTx(db,m,fn){return new Promise((ok,no)=>{const t=db.transaction('s',m),s=t.objectStore('s'),r=fn(s);t.oncomplete=()=>ok(r&&r.result);t.onerror=()=>no(t.error);t.onabort=()=>no(t.error)})}
function abDump(){const o={};for(let i=0;i<localStorage.length;i++){const k=localStorage.key(i);if(k&&k.indexOf('vape_')===0&&k!=='vape_abkeep')o[k]=localStorage.getItem(k)}return o}
async function abList(){const db=await abDB(),a=await abTx(db,'readonly',s=>s.getAll());db.close();return(a||[]).sort((x,y)=>y.t-x.t)}
async function abSnap(label){const db=await abDB(),t=Date.now(),k=(label?'x':'d')+new Date(t).toISOString().slice(0,10)+(label?'-'+t:'');await abTx(db,'readwrite',s=>s.put({k,t,label:label||'',d:abDump()}));
 const all=await abTx(db,'readonly',s=>s.getAll()),del=(all||[]).sort((x,y)=>y.t-x.t).slice(8);if(del.length)await abTx(db,'readwrite',s=>{del.forEach(x=>s.delete(x.k))});db.close();return k}
async function abAuto(){try{if(!(log.length||saved.length||inventory.length))return;const L=await abList(),last=L.length?L[0].t:0;if(Date.now()-last>20*36e5)await abSnap('');abRender()}catch{}}
async function abRender(){const el=$('abOut');if(!el)return;try{const L=await abList();el.innerHTML=L.length?L.map(x=>`<div class="rr"><span>${new Date(x.t).toLocaleString('nl-BE',{day:'numeric',month:'short',hour:'2-digit',minute:'2-digit'})}${x.label?' · '+esc(x.label):''}</span><button class="b2 sm" onclick="abRestore('${x.k}')">Terugzetten</button></div>`).join(''):'<p class="note">Nog geen automatische back-up. Die verschijnt zodra je de app een dag gebruikt.</p>'}catch{el.innerHTML='<p class="note">Automatische back-ups zijn in deze omgeving niet beschikbaar (de browser blokkeert opslag).</p>'}}
async function abNow(){try{await abSnap('handmatig');toast('✅ Back-up in de browser opgeslagen');abRender()}catch{toast('⚠️ Opslaan lukt hier niet')}}
async function abRestore(k){try{const db=await abDB(),r=await abTx(db,'readonly',s=>s.get(k));db.close();if(!r||!r.d)return toast('⚠️ Back-up niet gevonden');
 if(!confirm('Alle gegevens in de app worden vervangen door de back-up van '+new Date(r.t).toLocaleString('nl-BE')+'. Eerst wordt een kopie van nu bewaard. Doorgaan?'))return;
 await abSnap('voor terugzetten');const keep=Object.keys(r.d);for(let i=localStorage.length-1;i>=0;i--){const kk=localStorage.key(i);if(kk&&kk.indexOf('vape_')===0&&!keep.includes(kk))localStorage.removeItem(kk)}keep.forEach(kk=>localStorage.setItem(kk,r.d[kk]));location.reload()}catch{toast('⚠️ Terugzetten mislukt')}}
setTimeout(()=>{try{abAuto()}catch{}},3500);


/* ===== v5.23.0: zakflesje (navulflesje dat je uit andere flessen vult) ===== */
function pkAll(){return liquids.filter(l=>l&&l.pocket)}
function pkGet(id){return liquids.find(l=>l&&l.pocket&&String(l.id)===String(id))||null}
function pkMixNorm(P){const m=P.mix||{},s=Object.values(m).reduce((a,b)=>a+b,0);if(!(s>0)||!(P.ml>0)){P.mix={};return}const k=P.ml/s;Object.keys(m).forEach(n=>m[n]=m[n]*k);P.mix=m}
function pkNote(P){const m=P.mix||{},s=Object.values(m).reduce((a,b)=>a+b,0);P.note=s>0?'Zakflesje: '+Object.entries(m).sort((a,b)=>b[1]-a[1]).map(([n,v])=>Math.round(v/s*100)+'% '+n).join(' · '):'Zakflesje (leeg)'}
function pkNew(){if(pkAll().length>=4)return toast('ℹ️ Maximaal 4 zakflesjes');const n=pkAll().length,nm=($('pkName').value||'').trim()||('👜 Zakflesje'+(n?' '+(n+1):'')),cap=Math.max(0,parseFloat(String($('pkCap').value).replace(',','.'))||0);const t=Date.now();undoPush('Zakflesje aangemaakt');
 liquids.unshift({id:t,t,name:nm,ml:0,nic:0,vg:0,nt:'freebase',flavors:[],note:'Zakflesje (leeg)',date:dqLoc(t),cpm:0,pocket:true,cap,mix:{}});svLiq();try{renderLiquids();renderBlend()}catch{}pkRender();toast('✅ '+nm+' aangemaakt')}
function pkAdd(id){const P=pkGet(id),S=liq(($('pkSrc-'+id)||{}).value);if(!P)return;if(!S||S.pocket)return toast('⚠️ Kies de fles waaruit je vult');let a=parseFloat(String($('pkMl-'+id).value).replace(',','.'))||0;if(!(a>0))return toast('⚠️ Geef het aantal ml');
 if(a>(+S.ml||0)){a=+S.ml||0;if(!(a>0))return toast('⚠️ Die fles is leeg');toast('ℹ️ Maar '+fmtMl(a)+' ml beschikbaar in '+S.name)}
 if(P.cap>0&&P.ml+a>P.cap+1e-9){a=Math.max(0,P.cap-P.ml);if(!(a>0))return toast('⚠️ Het zakflesje is vol');toast('ℹ️ Beperkt tot '+fmtMl(a)+' ml: het zakflesje is dan vol')}
 if(P.ml>0&&S.nt&&P.nt&&S.nt!==P.nt&&!confirm('Je mengt '+(S.nt==='salts'?'nic-salt':'freebase')+' met '+(P.nt==='salts'?'nic-salt':'freebase')+' in je zakflesje. Doorgaan?'))return;
 undoPush('Zakflesje bijgevuld');pkMixNorm(P);const m0=+P.ml||0,m1=m0+a,w0=m0/m1,wa=a/m1;
 P.nic=+(w0*(+P.nic||0)+wa*(+S.nic||0)).toFixed(3);P.vg=+(w0*(+P.vg||0)+wa*(+S.vg||0)).toFixed(2);P.cpm=+(w0*(+P.cpm||0)+wa*(+S.cpm||0)).toFixed(5);
 const f=new Map();(P.flavors||[]).forEach(x=>f.set(x.name,w0*(+x.pct||0)));(S.flavors||[]).forEach(x=>f.set(x.name,(f.get(x.name)||0)+wa*(+x.pct||0)));P.flavors=[...f.entries()].map(([name,pct])=>({name,pct:+pct.toFixed(3)})).filter(x=>x.pct>.001).sort((x,y)=>y.pct-x.pct);
 if(m0<=0)P.nt=S.nt||P.nt;P.mix=P.mix||{};P.mix[S.name]=(P.mix[S.name]||0)+a;P.ml=+m1.toFixed(2);S.ml=+Math.max(0,(+S.ml||0)-a).toFixed(2);pkNote(P);
 svLiq();try{renderLiquids();renderBlend()}catch{}pkRender();toast(`👜 +${fmtMl(a)} ml uit ${S.name} · ${P.name} ${fmtMl(P.ml)} ml`)}
function pkFill(did,srcId){const d=devOf(did);if(!d)return;const L=liq(srcId);if(!L)return toast('⚠️ Geen bron gevonden');if(!(+L.ml>0))return toast('⚠️ '+L.name+' is leeg');
 const old=d.liq;d.liq=L.id;try{pfAdd(did)}finally{d.liq=old;store('vape_devs',devs)}pkRender()}
function pkFillFrom(did){const v=($('pkAlt')||{}).value;if(!v)return toast('⚠️ Kies eerst de fles waaruit je rechtstreeks vult');pkFill(did,v)}
function pkEmpty(id){const P=pkGet(id);if(!P||!confirm(P.name+' leegmaken? De rest ('+fmtMl(P.ml)+' ml) wordt niet teruggeboekt.'))return;undoPush('Zakflesje leeggemaakt');P.ml=0;P.mix={};P.flavors=[];pkNote(P);svLiq();try{renderLiquids();renderBlend()}catch{}pkRender();toast('🧴 '+P.name+' is leeg')}
function pkDel(id){const P=pkGet(id);if(!P||!confirm(P.name+' verwijderen? Vullogs blijven bestaan.'))return;undoPush('Zakflesje verwijderd');liquids.splice(liquids.indexOf(P),1);svLiq();try{renderLiquids();renderBlend()}catch{}pkRender();toast('🗑️ Zakflesje verwijderd')}
function pkRender(){const el=$('pkOut');if(!el)return;const A=pkAll(),f1=n=>String(+(+n).toFixed(1)).replace('.',','),src=liquids.filter(l=>!l.pocket&&+l.ml>0),opt='<option value="">Kies een fles</option>'+src.map(l=>`<option value="${l.id}">${esc(l.name)} · ${fmtMl(l.ml)} ml · ${f1(l.nic)} mg · ${f1(l.vg)}% VG</option>`).join(''),dv=devs.filter(d=>d.status!=='sold'&&d.status!=='old');
 const one=P=>{const pct=P.cap>0?Math.min(100,P.ml/P.cap*100):0,low=P.cap>0?P.ml<=P.cap*.2:P.ml<3,m=P.mix||{},s=Object.values(m).reduce((a,b)=>a+b,0);
  return`<div class="it" style="display:block;margin-bottom:10px"><div style="display:flex;justify-content:space-between;gap:8px"><b>${esc(P.name)}</b><span style="color:${low?'var(--no)':'var(--ok)'}">${f1(P.ml)}${P.cap>0?' / '+f1(P.cap):''} ml</span></div>${P.cap>0?`<div class="mt"><i style="width:${pct.toFixed(0)}%;background:${low?'var(--no)':'var(--ok)'}"></i></div>`:''}${low?'<div class="warn">⚠️ Bijna leeg: tijd om bij te vullen.</div>':''}
  <div class="stats" style="margin:8px 0"><div class="st"><b>${f1(P.nic)} mg</b><span>nicotine</span></div><div class="st"><b>${f1(P.vg)}%</b><span>VG</span></div><div class="st"><b>${P.cpm>0?'€'+(P.cpm*10).toFixed(2).replace('.',','):'–'}</b><span>per 10 ml</span></div></div>
  ${s>0?`<div class="sub"><b>Wat zit erin</b></div>`+Object.entries(m).sort((a,b)=>b[1]-a[1]).map(([n,v])=>`<div class="rr"><span>${esc(n)}</span><span class="rv">${Math.round(v/s*100)}%</span></div>`).join(''):'<div class="sub">Leeg.</div>'}
  ${(P.flavors||[]).length?`<div class="sub" style="margin-top:6px">Aroma's: ${P.flavors.slice(0,5).map(x=>esc(x.name)+' '+String(+x.pct.toFixed(2)).replace('.',',')+'%').join(' · ')}</div>`:''}
  <div class="sub" style="margin-top:10px"><b>Bijvullen uit een fles</b></div><div class="g2"><div class="fg"><label>Fles</label><select id="pkSrc-${P.id}">${opt}</select></div><div class="fg"><label>Hoeveel (ml)</label><input type="number" id="pkMl-${P.id}" min="0" step="0.5"></div></div><div class="g2" style="margin-top:8px"><button class="b1" onclick="pkAdd('${P.id}')">➕ Bijvullen</button><button class="b2" onclick="pkEmpty('${P.id}')">🧴 Leegmaken</button></div><button class="b2 sm" style="margin-top:6px" onclick="pkDel('${P.id}')">🗑️ Verwijderen</button></div>`};
 el.innerHTML=(A.length?A.map(one).join(''):'<p class="note" style="margin-top:0">Een flesje dat je zelf bijvult uit andere flessen. De app houdt bij wat erin zit, trekt de ml van de bronfles af, en je kunt je pod of tank ermee vullen. Je kunt tot 4 zakflesjes aanmaken.</p>')+
 (A.length?`<div class="sub"><b>Pod of tank gevuld</b></div>${dv.length?`<div class="fg"><label>Rechtstreeks uit een andere fles (optioneel)</label><select id="pkAlt">${opt}</select></div>`+dv.map(d=>`<div class="it" style="display:block"><b style="font-size:.84rem">${esc(d.name||'Toestel')}</b> <span class="sub">· ${fmtMl(fillMl(d))} ml per vulling</span><div style="display:flex;flex-wrap:wrap;gap:6px;margin-top:6px">${A.map(P=>`<button class="b2 sm" onclick="pkFill('${d.id}','${P.id}')">👜 Uit ${esc(P.name)}</button>`).join('')}<button class="b2 sm" onclick="pkFillFrom('${d.id}')">🍶 Uit andere fles</button></div></div>`).join(''):'<p class="note">Voeg eerst een toestel toe (tab Vandaag of Gear) om vullingen te loggen.</p>'}`:'')+
 (A.length<4?`<div class="sub" style="margin-top:12px"><b>${A.length?'Nog een zakflesje toevoegen':'Zakflesje aanmaken'}</b></div><div class="g2"><div class="fg"><label>Naam</label><input id="pkName" placeholder="👜 Zakflesje${A.length?' '+(A.length+1):''}"></div><div class="fg"><label>Inhoud (ml)</label><input type="number" id="pkCap" value="10" min="0" step="1"></div></div><button class="b1" style="margin-top:8px" onclick="pkNew()">➕ Aanmaken</button>`:'')}
/* ===== v5.25.0: label-scanner, doelsmaak, schalen, maandverbruik, verzendtip, momentenpatroon */
function rcList(){const o=[['cur','📍 Recept in de calculator']];(Array.isArray(saved)?saved:[]).forEach((r,i)=>{if(r&&r.name)o.push([String(i),r.name])});return o}
function rcGet(v){if(v==='cur'||v==null||v==='')return curRecipe();const r=saved[+v];return r?structuredClone(r):null}
function rcOpts(cur){return rcList().map(([k,n])=>`<option value="${k}"${String(cur)===k?' selected':''}>${esc(n)}</option>`).join('')}
function rcComp(r,ml){if(!r)return null;const T=+r.targetMl||0;ml=ml>0?ml:T;if(!(ml>0))return null;const f=ml/(T||ml),cl=(x,a,b)=>Math.min(b,Math.max(a,x)),nic=Math.max(0,+r.targetNic||0),vg=cl(+r.targetVg||0,0,100),bm=Math.max(0,num('nicBaseMg',20))||20,bv=cl(num('nicBaseVg'),0,100);
 const bl=(r.blend||[]).map(x=>({L:liq(x.id),ml:(+x.ml||0)*f})).filter(x=>x.L&&x.ml>0),bMl=bl.reduce((a,x)=>a+x.ml,0),blNic=bl.reduce((a,x)=>a+x.ml*(+x.L.nic||0),0),blVg=bl.reduce((a,x)=>a+x.ml*(+x.L.vg||0)/100,0);
 const nicMl=Math.max(0,ml*nic-blNic)/bm,nVg=nicMl*bv/100;const fl=(r.flavors||[]).filter(x=>x&&x.name&&+x.pct>0).map(x=>{const m=ml*x.pct/100,v=m*aVg(x.name);return{name:x.name,pct:+x.pct,ml:m,vgPart:v}});
 const flMl=fl.reduce((a,x)=>a+x.ml,0),flVg=fl.reduce((a,x)=>a+x.vgPart,0),vN=ml*vg/100-nVg-flVg-blVg,pN=ml*(100-vg)/100-(nicMl-nVg)-(flMl-flVg)-(bMl-blVg);
 return{r,ml,nic,vg,bm,bv,nicMl,nVg,fl,flMl,flVg,bl,bMl,blNic,blVg,vN,pN,ok:vN>=-.005&&pN>=-.005,flPct:fl.reduce((a,x)=>a+x.pct,0)}}
const n1=n=>String(+(+n).toFixed(1)).replace('.',','),n2=n=>String(+(+n).toFixed(2)).replace('.',',');
/* 1: label */
var lbSel='cur',lbA=50,lbS=18;
function lbInit(){const e=$('lbSelect');if(e)e.innerHTML=rcOpts(lbSel);lbRender()}
function lbSet(k,v){if(k==='sel')lbSel=v;else if(k==='a')lbA=+v||50;else lbS=+v||18;lbRender()}
function lbRender(){const el=$('lbOut');if(!el)return;const r=rcGet(lbSel),c=rcComp(r);if(!c){el.innerHTML='<p class="note">Kies een recept met een volume.</p>';return}
 const vgp=Math.round(c.vg*10)/10,pgp=Math.round((100-c.vg)*10)/10,tn=c.nic,A=lbA,s=lbS,n0=tn>0&&s>tn?Math.max(0,Math.round(tn*A/(10*(s-tn)))):0,mg=n=>10*n*s/(A+10*n),T=A+10*n0;
 el.innerHTML=`<div class="it" style="display:block;border-color:var(--ac)"><b>${n1(c.ml)} ml · ${n1(tn)} mg/ml · ${n1(vgp)}VG/${n1(pgp)}PG</b><div class="sub">Aroma: ${n1(c.flPct)}%${c.ok?'':' · ⚠️ past niet in dit VG/PG-doel'}</div><div class="sub">Zo staat het op een gekochte fles. Aroma-dragers en nicbasis zitten in de VG/PG-verhouding, zoals bij het recept.</div></div>
 <div class="sub" style="margin:10px 0 4px"><b>Als shortfill kopen</b></div><div class="g2"><div class="fg"><label>Shortfill</label><select onchange="lbSet('a',this.value)"><option value="50"${A===50?' selected':''}>50 ml in 60 ml fles</option><option value="100"${A===100?' selected':''}>100 ml in 120 ml fles</option></select></div><div class="fg"><label>Nicshot (mg/ml)</label><select onchange="lbSet('s',this.value)">${[10,18,20].map(v=>`<option value="${v}"${s===v?' selected':''}>${v} mg</option>`).join('')}</select></div></div>
 <div class="sub" style="margin-top:6px">${tn<=0?'Dit recept heeft geen nicotine: gebruik de shortfill zonder shots.':s<=tn?'De nicshot is niet sterk genoeg voor dit doel.':`Voor ${n1(tn)} mg/ml heb je ca. <b>${n0} nicshot${n0===1?'':'s'} van 10 ml</b> nodig: dat geeft ${n2(mg(n0))} mg/ml in ${T} ml. Met ${n0+1} shots: ${n2(mg(n0+1))} mg/ml.`}</div>`}
/* 3: schalen */
var rsSel='cur',rsMl=30,rsMode='0.1';
function rsInit(){const e=$('rsSelect');if(e)e.innerHTML=rcOpts(rsSel);const m=$('rsMl');if(m&&!m.value)m.value=rsMl;rsRender()}
function rsSet(k,v){if(k==='sel')rsSel=v;else if(k==='ml')rsMl=parseFloat(String(v).replace(',','.'))||0;else rsMode=v;if(k==='ml'&&$('rsMl'))$('rsMl').value=rsMl||'';rsRender()}
function rsStep(x){return rsMode==='0'?0:rsMode==='dr'?(x<3?1/DPM():.1):+rsMode}
function rsRound(x){const s=rsStep(x);return s>0?Math.round(x/s+1e-9)*s:x}
function rsFmt(x){return rsMode==='dr'&&x<3?Math.round(x*DPM())+' dr ('+n2(x)+' ml)':n2(x)+' ml'}
function rsCalcRows(){const r=rcGet(rsSel),c=rcComp(r,rsMl);if(!c)return null;const rows=[];if(c.nicMl>0)rows.push({n:'Nicshot '+n1(c.bm)+' mg/ml',x:c.nicMl,k:'nic'});c.bl.forEach(b=>rows.push({n:b.L.name,x:b.ml,k:'bl',L:b.L}));c.fl.forEach(f=>rows.push({n:f.name,x:f.ml,k:'fl',vg:f.vgPart}));rows.push({n:'VG',x:Math.max(0,c.vN),k:'vg'},{n:'PG',x:Math.max(0,c.pN),k:'pg'});rows.forEach(w=>w.y=rsRound(w.x));
 const tot=rows.reduce((a,w)=>a+w.y,0),get=k=>rows.filter(w=>w.k===k).reduce((a,w)=>a+w.y,0),nicY=rows.find(w=>w.k==='nic'),bl2=rows.filter(w=>w.k==='bl'),blMg=bl2.reduce((a,w)=>a+w.y*(+w.L.nic||0),0),blVg=bl2.reduce((a,w)=>a+w.y*(+w.L.vg||0)/100,0),flVg=rows.filter(w=>w.k==='fl').reduce((a,w)=>a+(w.vg>0?w.y:0),0),
 mg=(nicY?nicY.y*c.bm:0)+blMg,vgY=get('vg')+(nicY?nicY.y*c.bv/100:0)+flVg+blVg,fl=get('fl');return{c,rows,tot,nic:tot>0?mg/tot:0,vg:tot>0?vgY/tot*100:0,fl:tot>0?fl/tot*100:0}}
function rsRender(){const el=$('rsOut');if(!el)return;if(!(rsMl>0)){el.innerHTML='<p class="note">Geef het gewenste volume in ml.</p>';return}const R2=rsCalcRows();if(!R2){el.innerHTML='<p class="note">Kies een recept met een volume.</p>';return}const{c,rows,tot,nic,vg,fl}=R2,dn=nic-c.nic,dv=vg-c.vg;
 el.innerHTML=`<table style="width:100%;font-size:.84rem;border-collapse:collapse"><tr class="sub"><td>Ingrediënt</td><td style="text-align:right">Exact</td><td style="text-align:right">Afgerond</td></tr>${rows.map(w=>`<tr><td>${esc(w.n)}</td><td style="text-align:right" class="sub">${n2(w.x)}</td><td style="text-align:right"><b>${rsFmt(w.y)}</b></td></tr>`).join('')}<tr style="border-top:1px solid var(--bd)"><td><b>Totaal</b></td><td style="text-align:right" class="sub">${n2(c.ml)}</td><td style="text-align:right"><b>${n2(tot)} ml</b></td></tr></table>
 <div class="sub" style="margin-top:6px">Na afronding: <b>${n2(nic)} mg/ml</b> (doel ${n2(c.nic)}${Math.abs(dn)>=.005?', ' +(dn>0?'+':'')+n2(dn):''}) · <b>${n1(vg)}% VG</b> (doel ${n1(c.vg)}${Math.abs(dv)>=.05?', '+(dv>0?'+':'')+n1(dv):''}) · aroma ${n2(fl)}%</div>${c.ok?'':'<div class="warn">⚠️ Dit recept past niet exact in het VG/PG-doel; de rest is op 0 gezet.</div>'}${(c.r.blend||[]).length?'<div class="sub">Gemengde liquids zijn mee geschaald.</div>':''}
 <div class="g2" style="margin-top:8px"><button class="b2 sm" onclick="rsCopy()">📋 Kopieer</button><button class="b1 sm" onclick="rsGo()">▶ Naar calculator</button></div>`}
function rsCopy(){const R2=rsCalcRows();if(!R2)return;copy(`${R2.c.r.name||'Recept'} · ${n2(R2.tot)} ml\n`+R2.rows.map(w=>'• '+w.n+': '+rsFmt(w.y)).join('\n')+`\n≈ ${n2(R2.nic)} mg/ml · ${n1(R2.vg)}% VG`,'📋 Gekopieerd')}
function rsGo(){const r=rcGet(rsSel);if(!r||!(rsMl>0))return;const f=rsMl/((+r.targetMl)||rsMl);r.targetMl=rsMl;if(r.blend&&r.blend.length)r.blend=r.blend.map(x=>Object.assign({},x,{ml:+(x.ml*f).toFixed(2)}));applyR(r)}
/* 2: doelsmaak */
var dsV=load('vape_dsv',[0,0,0,0,0,0,0]);if(!Array.isArray(dsV)||dsV.length!==7)dsV=[0,0,0,0,0,0,0];var dsRes=[];
function dsRender(){const el=$('dsSl');if(!el)return;el.innerHTML=CATS.map(([k,n,ic],i)=>`<div style="display:flex;align-items:center;gap:8px;margin:4px 0"><span style="width:92px;font-size:.82rem">${ic} ${n}</span><input type="range" min="0" max="10" step="1" value="${dsV[i]}" style="flex:1" oninput="dsSet(${i},this.value)"><b id="dsv${i}" style="width:18px;text-align:right;font-size:.82rem">${dsV[i]}</b></div>`).join('')+(radT?'<button class="b2 sm" style="margin-top:6px" onclick="dsFromRadar()">🧭 Neem doel van de smaakradar</button>':'');dsCalc()}
function dsSet(i,v){dsV[i]=+v;const e=$('dsv'+i);if(e)e.textContent=v;store('vape_dsv',dsV);dsCalc()}
function dsFromRadar(){if(!radT)return;dsV=radT.map(v=>Math.round(v*10));store('vape_dsv',dsV);dsRender()}
function dsCalc(){const el=$('dsOut');if(!el)return;const s=dsV.reduce((a,b)=>a+b,0);if(s<=0){el.innerHTML='<p class="note">Zet een of meer schuiven open. Hoe hoger, hoe belangrijker die smaak.</p>';dsRes=[];return}
 const tn=dsV.map(v=>v/s),ks=CATS.map(c=>c[0]);let C=inventory.filter(it=>it&&it.kind!=='add'&&it.name&&(+it.ml||0)>0).map(it=>{const w=catOf(it.name);if(!w)return null;const v=ks.map(k=>w[k]||0),p=+it.rec>0?+it.rec:4;return{it,v,p,rel:v.reduce((a,x,i)=>a+x*tn[i],0)}}).filter(Boolean).sort((a,b)=>b.rel-a.rel).slice(0,22);
 if(C.length<2){el.innerHTML='<p class="note">Je hebt meer herkenbare aroma\'s in voorraad nodig (met ml &gt; 0).</p>';dsRes=[];return}
 const score=P=>{const t=P.reduce((a,x)=>a+x.p,0),pr=ks.map((_,i)=>P.reduce((a,x)=>a+x.p*x.v[i],0)/t),pt=pr.reduce((a,b)=>a+b,0)||1;return 100*(1-pr.reduce((a,v,i)=>a+Math.abs(v/pt-tn[i]),0)/2)},out=[];
 for(let i=0;i<C.length;i++)for(let j=i+1;j<C.length;j++){out.push([C[i],C[j]]);for(let k=j+1;k<C.length;k++)out.push([C[i],C[j],C[k]])}
 const R=out.filter(P=>P.reduce((a,x)=>a+x.p,0)<=25).map(P=>({P,sc:score(P)-(P.length===3?1.5:0)})).sort((a,b)=>b.sc-a.sc).slice(0,5);dsRes=R.map(x=>({sc:x.sc,fl:x.P.map(y=>({name:y.it.name,pct:y.p}))}));
 el.innerHTML=R.length?R.map((x,i)=>`<div class="it" style="display:block;margin-bottom:6px"><div style="display:flex;justify-content:space-between;gap:8px"><b style="font-size:.84rem">${x.P.map(y=>esc(y.it.name)+' '+n1(y.p)+'%').join(' + ')}</b><span style="color:${x.sc>=80?'var(--ok)':'var(--am)'}">${Math.round(x.sc)}%</span></div><button class="b2 sm" style="margin-top:6px" onclick="dsLoad(${i})">▶ Laad in calculator</button></div>`).join(''):'<p class="note">Geen combinatie gevonden.</p>'}
function dsLoad(i){const r=dsRes[i];if(!r)return;flavors=r.fl.map(x=>({name:x.name,pct:x.pct}));blend=[];try{renderBlend()}catch{}renderFlavors();switchTab('calc');calculate();toast('▶ Combinatie in de calculator gezet')}
/* 8: maandverbruik */
function mtData(){const f=devs.flatMap(d=>d.fills||[]).filter(x=>x&&x.t);if(!f.length)return null;const first=new Date(Math.min(...f.map(x=>x.t))),now=Date.now(),d=new Date(),M=[];let a=new Date(first.getFullYear(),first.getMonth(),1);const stop=new Date(d.getFullYear(),d.getMonth(),1);while(a<=stop){const b=new Date(a.getFullYear(),a.getMonth()+1,1),t1=Math.min(b.getTime(),now+1),t0=Math.max(a.getTime(),first.getTime()),days=Math.max(1,Math.ceil((t1-t0)/864e5)),w=wkWin(a.getTime(),t1),cnt={};f.filter(x=>x.t>=a.getTime()&&x.t<t1).forEach(x=>{const L=x.lq!=null&&liq(x.lq),nm=L?L.name:'?';cnt[nm]=(cnt[nm]||0)+(+x.ml||0)});const top=Object.entries(cnt).filter(e=>e[0]!=='?').sort((p,q)=>q[1]-p[1])[0];M.push({a:new Date(a),days,w,top});a=b}return M.slice(-12)}
function mtRender(){const el=$('mtBody');if(!el)return;const M=mtData();if(!M||!M.some(m=>m.w.n>0)){el.innerHTML='<p class="note">Log je vullingen met 💧, dan zie je hier je verbruik per maand.</p>';return}
 const lb=m=>m.a.toLocaleDateString('nl-BE',{month:'short',year:'2-digit'}),dl=(x,y)=>y>0?(x>=y?'▲ +':'▼ ')+Math.abs((x-y)/y*100).toFixed(0)+'%':'';
 el.innerHTML=`<div style="overflow-x:auto"><table style="width:100%;font-size:.8rem;border-collapse:collapse;min-width:300px"><tr class="sub"><td>Maand</td><td style="text-align:right">ml</td><td style="text-align:right">ml/dag</td><td style="text-align:right">mg nic</td><td style="text-align:right">€</td><td style="text-align:right">Δ ml</td></tr>${M.slice().reverse().map((m,i,A)=>{const p=A[i+1];return`<tr><td>${esc(lb(m))}</td><td style="text-align:right"><b>${n1(m.w.ml)}</b></td><td style="text-align:right">${n1(m.w.ml/m.days)}</td><td style="text-align:right">${Math.round(m.w.mg)}</td><td style="text-align:right">${n2(m.w.cost)}</td><td style="text-align:right" class="sub">${p?dl(m.w.ml,p.w.ml):''}</td></tr>`}).join('')}</table></div>`+
 (M.some(m=>m.top)?`<div class="sub" style="margin-top:6px">Meest gebruikt: ${M.slice().reverse().filter(m=>m.top).slice(0,4).map(m=>esc(lb(m))+' '+esc(m.top[0])).join(' · ')}</div>`:'')+`<div class="sub">De huidige maand is nog niet af. Kosten en nicotine zijn schattingen uit je gelogde vullingen.</div><button class="b2 sm" style="margin-top:6px" onclick="mtCopy()">📋 Kopieer tabel</button>`}
function mtCopy(){const M=mtData();if(!M)return;copy('Maand\tml\tml/dag\tmg nicotine\t€\n'+M.map(m=>m.a.toISOString().slice(0,7)+'\t'+n1(m.w.ml)+'\t'+n1(m.w.ml/m.days)+'\t'+Math.round(m.w.mg)+'\t'+n2(m.w.cost)).join('\n'),'📋 Tabel gekopieerd')}
/* 17: heatmap */
var hmP='30',hmM='n';
function hmSet(k,v){if(k==='p')hmP=v;else hmM=v;hmRender()}
function hmRender(){const el=$('hmBody');if(!el)return;const now=Date.now(),cut=hmP==='30'?now-30*864e5:0,f=devs.flatMap(d=>d.fills||[]).filter(x=>x&&x.t&&x.t>=cut),seg=(k,cur,it)=>it.map(([id,l])=>`<button class="${cur===id?'b1':'b2'} sm" style="flex:1 1 auto" onclick="hmSet('${k}','${id}')">${l}</button>`).join('');
 const ctl=`<div style="display:flex;gap:6px;margin-bottom:6px">${seg('p',hmP,[['30','30 dagen'],['all','Alles']])}</div><div style="display:flex;gap:6px;margin-bottom:8px">${seg('m',hmM,[['n','Vullingen'],['ml','Liquid (ml)']])}</div>`;
 if(f.length<7){el.innerHTML=ctl+'<p class="note">Na een week vullen verschijnt hier je patroon. Nu '+f.length+' vulling'+(f.length===1?'':'en')+' in deze periode.</p>';return}
 const G=Array.from({length:7},()=>Array(24).fill(0));f.forEach(x=>{const dt=new Date(x.t);G[(dt.getDay()+6)%7][dt.getHours()]+=hmM==='ml'?(+x.ml||0):1});const mx=Math.max(...G.flat(),1e-9),dn=['ma','di','wo','do','vr','za','zo'],cw=12.5,ch=15,lx=22,ty=12;
 let s=`<svg viewBox="0 0 ${lx+24*cw+4} ${ty+7*ch+4}" style="width:100%;height:auto">`;for(let h=0;h<24;h+=3)s+=`<text x="${(lx+h*cw+cw/2).toFixed(1)}" y="9" font-size="7" text-anchor="middle" style="fill:var(--mu)">${h}u</text>`;
 G.forEach((row,d)=>{s+=`<text x="2" y="${ty+d*ch+ch*.7}" font-size="8" style="fill:var(--mu)">${dn[d]}</text>`;row.forEach((v,h)=>{s+=`<rect x="${lx+h*cw+.5}" y="${ty+d*ch+.5}" width="${cw-1}" height="${ch-1}" rx="2" style="fill:${v>0?'var(--ac)':'var(--mu)'};opacity:${v>0?(.15+.85*v/mx).toFixed(2):.08}"><title>${dn[d]} ${h}u: ${hmM==='ml'?n1(v)+' ml':v}</title></rect>`})});s+='</svg>';
 const cells=[];G.forEach((r,d)=>r.forEach((v,h)=>{if(v>0)cells.push([v,d,h])}));cells.sort((a,b)=>b[0]-a[0]);const tot=G.flat().reduce((a,b)=>a+b,0),part=(a,b)=>Math.round(G.reduce((t,r)=>t+r.slice(a,b).reduce((x,y)=>x+y,0),0)/tot*100);
 el.innerHTML=ctl+s+`<div class="sub" style="margin-top:6px">📌 Drukste momenten: ${cells.slice(0,3).map(c=>'<b>'+dn[c[1]]+' '+c[2]+'u</b>').join(' · ')}</div><div class="sub">Nacht (0–6u) ${part(0,6)}% · ochtend (6–12u) ${part(6,12)}% · middag (12–18u) ${part(12,18)}% · avond (18–24u) ${part(18,24)}%</div>`}
/* 10: verzendtip */
function shipCost(s,v){const o=load('vape_shipcost',{});if(v===undefined)return +o[s]||0;o[s]=parseFloat(String(v).replace(',','.'))||0;store('vape_shipcost',o)}
function shipTip(s,L,left){const c=shipCost(s),q=JSON.stringify(s).replace(/"/g,'&quot;'),inp=`<div style="display:flex;gap:6px;align-items:center;margin-top:6px"><input type="number" step="0.01" placeholder="verzendkosten €" value="${c||''}" onchange="shipCost(${q},this.value);shopRender()" style="flex:1"><span class="sub">zonder gratis-drempel</span></div>`;
 if(!(left>0))return inp;const cand=inventory.filter(it=>it&&it.shop===s&&(+it.price||0)>0&&!L.includes(it)).sort((a,b)=>a.price-b.price);let best=null;
 cand.forEach(a=>{if(a.price>=left&&(!best||a.price<best.p))best={its:[a],p:+a.price}});if(!best)for(let i=0;i<cand.length;i++)for(let j=i+1;j<cand.length;j++){const p=+cand[i].price+ +cand[j].price;if(p>=left&&(!best||p<best.p))best={its:[cand[i],cand[j]],p}}
 if(!best)return inp+(cand.length?`<div class="sub" style="margin-top:4px">💡 Zelfs al je andere items bij deze shop dekken de resterende €${left.toFixed(2)} niet.</div>`:'<div class="sub" style="margin-top:4px">💡 Je hebt geen andere items met prijs bij deze shop om aan te vullen.</div>');
 const net=best.p-c;return inp+`<div class="it" style="display:block;margin-top:6px"><div class="sub">💡 Voeg <b>${best.its.map(x=>esc(x.name)).join(' + ')}</b> (€${best.p.toFixed(2)}) toe en de verzending is gratis.${c>0?` Je betaalt nu €${c.toFixed(2)} verzending: netto ${net>0?'€'+net.toFixed(2)+' extra uitgave voor items die je toch ooit nodig hebt':'bespaar je €'+Math.abs(net).toFixed(2)}.`:' Vul je verzendkosten in om te zien of het loont.'}</div></div>`}
/* ===== v5.26.0: aroma en shortfill plakken uit webshops */
var WS_BR=[['the flavor apprentice','TFA'],['the flavour apprentice','TFA'],['the perfumers apprentice',"TPA"],["the perfumer's apprentice",'TPA'],['fa flavor artisan','FA'],['flavor artisan','FA'],['flavour artisan','FA'],['flavourart','FA'],['flavour art','FA'],['flavorah','Flavorah'],['inawera','Inawera'],['capella','Capella'],['a&l','A&L'],['dreamods','Dreamods'],['nom nomz','Nom Nomz'],['bar juice','Bar Juice'],['hangsen','Hangsen'],['molinberry','Molinberry'],['wonder flavours','Wonder Flavours'],['wonderflavours','Wonder Flavours'],['vincent dans les vapes','VDLV'],['vdlv','VDLV'],['ritchy','Ritchy'],['jwell','Jwell'],['drops','Drops'],['tfa','TFA'],['tpa','TPA'],['flv','FLV'],['fa','FA'],['xian taima','XT'],['solub','Solubarome'],['solubarome','Solubarome'],['medicine flower','Medicine Flower'],['liqua','Liqua'],['azhad','Azhad'],['aroma di tabacco','Aroma di Tabacco']].sort((a,b)=>b[0].length-a[0].length);
var wsR=null;
function wsNum(s){const v=parseFloat(String(s).replace(',','.'));return isNaN(v)?0:v}
function wsBrand(t){for(const[k,v]of WS_BR){const re=new RegExp('(^|[^a-z0-9&])'+k.replace(/[.*+?^${}()|[\]\\]/g,'\\$&').replace(/ /g,'\\s+')+'(?![a-z0-9])','i'),m=re.exec(t);if(m)return{brand:v,text:t.slice(0,m.index+m[1].length)+' '+t.slice(m.index+m[0].length)}}return{brand:'',text:t}}
function wsParse(raw){const txt=String(raw||'').replace(/\r/g,'').replace(/\u00a0/g,' ').trim();if(txt.length<4)return null;const lines=txt.split('\n').map(x=>x.trim()).filter(Boolean);
 let tl=lines.find(l=>/^title\s*:/i.test(l));tl=tl?tl.replace(/^title\s*:\s*/i,''):lines.find(l=>l.length<150&&/(flavou?r|aroma|concentra|longfill|shortfill|short fill|one shot|big shot|drops)/i.test(l)&&!/^(recommended|maceration|steep|tiempo|porcentaje|ingredi|do not|for use|requires)/i.test(l))||lines[0];
 tl=tl.replace(/\s*[|–—-]\s*esmokingspain(?:\.\w+)?\s*$/i,'').replace(/^#+\s*/,'').replace(/^["“]|["”]$/g,'').trim();const tSize=(/(\d+(?:[.,]\d+)?)\s?ml/i.exec(tl)||[])[1];
 let nm=tl.replace(/\(\s*n[º°o]\s*\d+\s*\)/ig,' ');let b=wsBrand(nm),brand=b.brand;nm=b.text;if(!brand){const v=/(?:brand\/?vendor|vendor|brand|merk|marca)\s*:\s*"?([^\n"]+)/i.exec(txt);if(v){const bb=wsBrand(v[1]);brand=bb.brand||v[1].trim().slice(0,30)}}
 nm=nm.replace(/flavou?r\s+concentrate|aroma\s+concentrate|flavou?r\s+concentrado|concentrado|concentrate|aroma\s+org[aá]nico|\baroma\b|\bflavou?rings?\b|\blongfill\b|\bshortfill\b|\bshort\s?fill\b|\bone\s?shot\b|\bbig\s?shot\b|\ball in\b|\b\d{1,3}\s?%?\s?(?:VG|PG)\s*[\/-]\s*\d{1,3}\s?%?\s?(?:VG|PG)\b|\b\d+(?:[.,]\d+)?\s?mg\b|\bnic(?:otine)?\b/ig,' ').replace(/\b\d+(?:[.,]\d+)?\s?ml\b(\s*\/\s*\d+\s?ml)?/ig,' ').replace(/\s[-–—|]\s/g,' ').replace(/^[\s\-–—|:]+|[\s\-–—|:]+$/g,'').replace(/\s{2,}/g,' ').trim();
 const low=txt.toLowerCase(),isShort=/short\s?fill/i.test(txt),isLong=/long\s?fill|all in|bottle capacity|capacidad|one\s?shot|big\s?shot/i.test(txt);
 const pm=/(€|£|\$)\s?(\d{1,4}(?:[.,]\d{1,2})?)|(\d{1,4}(?:[.,]\d{1,2})?)\s?(€|£|\$|eur\b|gbp\b)/i.exec(txt);let price=0,cur='€';if(pm){price=wsNum(pm[2]||pm[3]);const c=(pm[1]||pm[4]||'').toLowerCase();cur=c==='£'||c==='gbp'?'£':c==='$'?'$':'€'}
 let ml=0,bot=0;const pair=/(\d+(?:[.,]\d+)?)\s?ml\s*(?:\/|in a?|in een|en|–|-)\s*(\d+(?:[.,]\d+)?)\s?ml/i.exec(txt),cap=/(?:bottle capacity|bottle size|capacidad|capaciteit|flesinhoud)[^\d]{0,14}(\d+(?:[.,]\d+)?)\s?ml/i.exec(txt),ofc=/(\d+(?:[.,]\d+)?)\s?ml\s+(?:of\s+)?(?:premium\s+)?(?:concentrate|aroma)[^.\n]{0,30}?(\d+(?:[.,]\d+)?)\s?ml\s*bottle/i.exec(txt);
 if(ofc){ml=wsNum(ofc[1]);bot=wsNum(ofc[2])}else if(pair&&wsNum(pair[2])>wsNum(pair[1])){ml=wsNum(pair[1]);bot=wsNum(pair[2])}else{ml=wsNum(tSize)||wsNum((/(\d+(?:[.,]\d+)?)\s?ml/i.exec(txt)||[])[1]);if(cap)bot=wsNum(cap[1])}
 const rm=/(?:recommended\s+(?:dosage|dose|dilution|percentage|use|usage)|porcentaje|dilution percentage|dosering|aanbevolen\s*(?:dosering|percentage)?|dosis(?:\s+recomendada)?)\s*[:\-]?\s*([<≤])?\s*(\d+(?:[.,]\d+)?)(?:\s*(?:-|–|to|a|tot)\s*(\d+(?:[.,]\d+)?))?\s*%/i.exec(txt);let rec=0,max=0;if(rm){const a=wsNum(rm[2]),c=rm[3]?wsNum(rm[3]):0;if(c>a){rec=+((a+c)/2).toFixed(2);max=c}else{rec=a;max=0}}
 const sm=/(?:maceraci[oó]n|maceration(?:\s+time)?|steep(?:ing)?(?:\s+time)?|steady\s+time|ripening\s+times?|rijping(?:stijd)?|maturation(?:\s+time)?)\s*[:\-]?\s*(\d+)(?:\s*(?:-|–|to|a|tot)\s*(\d+))?\s*(d[ií]as?|days?|dagen|weeks?|semanas?|weken)/i.exec(txt);let steep=0;if(sm){const u=/w|sem/i.test(sm[3])?7:1;steep=Math.round(wsNum(sm[2]||sm[1])*u)}
 let vg=0,pg=0,m;if(m=/(\d{1,3})\s?%?\s?PG\s*[\/\-]\s*(\d{1,3})\s?%?\s?VG/i.exec(txt)){pg=+m[1];vg=+m[2]}else if(m=/(\d{1,3})\s?%?\s?VG\s*[\/\-]\s*(\d{1,3})\s?%?\s?PG/i.exec(txt)){vg=+m[1];pg=+m[2]}else if(m=/(\d{2,3})\s?\/\s?(\d{1,3})\s*VG\s?\/\s?PG/i.exec(txt)){vg=+m[1];pg=+m[2]}else if(m=/(\d{2,3})\s?\/\s?(\d{1,3})\s*PG\s?\/\s?VG/i.exec(txt)){pg=+m[1];vg=+m[2]}
 const nm2=/nicotine(?:\s+strength)?\s*[:\-]?\s*((?:\d+(?:[.,]\d+)?\s*mg[\s,\/&]*(?:and|y|en)?[\s,\/&]*)+)/i.exec(txt),nics=nm2?(nm2[1].match(/\d+(?:[.,]\d+)?/g)||[]).map(wsNum):[];
 let carrier='';const ing=/ingredi[eë]nt\w*\s*:\s*([^\n]+)/i.exec(txt);if(ing){const g=ing[1];if(/propylene|propyleen|propilen|\bPG\b/i.test(g))carrier='PG';else if(/glycerin|glycerol|glicerin|\bVG\b/i.test(g))carrier='VG'}
 let kind='aroma';if(isShort&&!/long\s?fill|concentrate/i.test(txt)&&(ml>=30||!ml))kind='liquid';
 const shop=cur==='£'||/nom\s?nomz/i.test(txt)?'Nom Nomz':/esmokingspain|n[º°]\s*\d+|porcentaje|add to cart|tiempo maceraci/i.test(txt)?'esmokingspain':'';
 if(kind==='liquid'&&!ml)ml=bot;if(kind==='liquid'&&!vg&&!pg){vg=50}
 return{kind,name:nm||tl,brand,ml,bot,price,cur,rec,max,steep,vg:vg||(pg?100-pg:0),nics,carrier,shop,fill:isShort||isLong,url:(/https?:\/\/[^\s"<>]+/.exec(txt)||[''])[0]}}
function wsRun(){const el=$('wsOut');if(!el)return;wsR=wsParse($('wsTxt').value);if(!wsR){el.innerHTML='<p class="note">Plak eerst de tekst van een productpagina (naam, prijs, omschrijving).</p>';return}wsDraw()}
function wsDraw(){const el=$('wsOut'),r=wsR;if(!el||!r)return;const rate=load('vape_gbp',1.15),v=x=>x?String(x):'',inp=(id,l,val,t)=>`<div class="fg"><label>${l}</label><input id="${id}" ${t||'type="text"'} value="${esc(String(val==null?'':val))}"></div>`,eur=r.cur==='£'?r.price*rate:r.price;
 el.innerHTML=`<div class="it" style="display:block;border-color:var(--ac)"><div class="sub">Herkend: <b>${esc(r.name||'?')}</b>${r.brand?' ('+esc(r.brand)+')':''}${r.ml?' · '+r.ml+' ml':''}${r.price?' · '+r.cur+r.price:''}${r.rec?' · aanb. '+r.rec+'%':''}${r.steep?' · steep '+r.steep+' d':''}${r.vg?' · '+r.vg+'% VG':''}. Controleer de velden en pas aan waar nodig.</div></div>
 <div class="fg" style="margin-top:8px"><label>Toevoegen als</label><select id="wsK"><option value="aroma"${r.kind==='aroma'?' selected':''}>Aroma in voorraad (ook longfill-concentraat)</option><option value="liquid"${r.kind==='liquid'?' selected':''}>Kant-en-klare liquid / shortfill</option></select></div>
 <div class="g2">${inp('wsN','Naam',r.name)}${inp('wsB','Merk',r.brand)}</div>
 <div class="g2">${inp('wsMl','Inhoud (ml)',v(r.ml),'type="number" step="0.5"')}${inp('wsBot','Flesgrootte (ml, optioneel)',v(r.bot),'type="number" step="1"')}</div>
 <div class="g2">${inp('wsP','Prijs (€)',v(+eur.toFixed(2)),'type="number" step="0.01"')}${inp('wsShop','Webshop',r.shop)}</div>
 ${r.cur==='£'?`<div class="fg"><label>Koers £ → €</label><input id="wsRate" type="number" step="0.01" value="${rate}" oninput="wsRate(this.value)"><div class="sub">Prijs ${r.cur}${r.price} omgerekend met deze koers (een schatting: controleer de prijs).</div></div>`:''}
 <div class="g2">${inp('wsRec','Aanbevolen %',v(r.rec),'type="number" step="0.5"')}${inp('wsMax','Max %',v(r.max),'type="number" step="0.5"')}</div>
 <div class="g2">${inp('wsSt','Steep (dagen)',v(r.steep),'type="number" step="1"')}<div class="fg"><label>Drager</label><select id="wsCar">${['','PG','VG','ETOH','H2O'].map(c=>`<option value="${c}"${r.carrier===c?' selected':''}>${c||'onbekend'}</option>`).join('')}</select></div></div>
 <div class="g2">${inp('wsVg','VG% (liquid)',v(r.vg),'type="number" step="1"')}${inp('wsNic','Nicotine mg/ml (liquid)',0,'type="number" step="0.1"')}</div>
 ${r.nics.length?`<div class="sub">Op de pagina: nicotinesterkte ${r.nics.join(', ')} mg (als nicshot of pakket).</div>`:''}
 <div class="g2" style="margin-top:8px"><button class="b1" onclick="wsAdd()">➕ Toevoegen</button><button class="b2" onclick="wsClear()">✕ Wissen</button></div>`}
function wsRate(v){const x=wsNum(v);if(x>0)store('vape_gbp',x);if(wsR&&wsR.cur==='£'&&$('wsP'))$('wsP').value=String(+(wsR.price*(x||1.15)).toFixed(2))}
function wsClear(){wsR=null;$('wsTxt').value='';$('wsOut').innerHTML=''}
async function wsPaste(){try{const t=await navigator.clipboard.readText();if(!t)return toast('ℹ️ Het klembord is leeg');$('wsTxt').value=t;wsRun()}catch{toast('ℹ️ Plakken vanaf het klembord mislukt: plak de tekst zelf in het vak')}}
function wsAdd(){const r=wsR;if(!r)return;const g=id=>($(id)||{}).value||'',n=g('wsN').trim(),brand=g('wsB').trim();if(!n)return toast('⚠️ Geef een naam');const full=brand&&!new RegExp('\\('+brand.replace(/[.*+?^${}()|[\]\\]/g,'\\$&')+'\\)','i').test(n)?n+' ('+brand+')':n,ml=wsNum(g('wsMl')),bot=wsNum(g('wsBot')),price=wsNum(g('wsP')),shop=g('wsShop').trim(),rec=wsNum(g('wsRec')),max=wsNum(g('wsMax')),steep=wsNum(g('wsSt')),car=g('wsCar'),vg=wsNum(g('wsVg')),nic=wsNum(g('wsNic'));
 if(g('wsK')==='liquid'){if(!(ml>0))return toast('⚠️ Geef de inhoud in ml');undoPush('Liquid geplakt');const t=Date.now();liquids.unshift({id:t,t,name:full,ml,nic,vg,nt:'freebase',flavors:[],note:'Uit webshop geplakt'+(r.url?' ('+r.url+')':'')+(bot>ml?'. Fles '+bot+' ml: ruimte voor nicshots':'')+(r.nics.length?'. Pagina noemt '+r.nics.join('/')+' mg':''),date:dqLoc(t),cpm:ml>0&&price>0?+(price/ml).toFixed(5):0});svLiq();try{renderLiquids();renderBlend()}catch{}toast('✅ '+full+' toegevoegd aan je liquids')}
 else{undoPush('Aroma geplakt');const extra={};if(brand)extra.brand=brand;if(rec>0)extra.rec=rec;if(max>0)extra.max=max;if(steep>0)extra.steep=steep;if(car)extra.carrier=car;if(shop)extra.shop=shop;if(bot>ml&&ml>0)extra.desc='Fles van '+bot+' ml met '+ml+' ml concentraat: aanvullen met basis';if(r.url){extra.desc=(extra.desc?extra.desc+' · ':'')+'Link: '+r.url;extra.url=r.url}const ex=findInv(full);
  if(ex){let n2=0;Object.keys(extra).forEach(k=>{if(ex[k]==null||ex[k]===''||ex[k]===0){ex[k]=extra[k];n2++}});if(ml>0){invToFl(ex);ex.fl.push({id:Date.now(),size:ml,ml,price});invSync(ex)}toast('✅ '+ex.name+': flesje erbij'+(n2?', '+n2+' lege velden aangevuld':''))}
  else{inventory.push({id:Date.now(),name:full,ml,size:ml,price,...extra});toast('✅ '+full+' toegevoegd aan je voorraad')}
  store('vape_inv_master',inventory);try{renderInventory();renderFlavors()}catch{}}
 try{pwFromImport(r)}catch{}wsClear()}
/* v5.27.0: delen naar de app (Android: Delen → E-Liquid Lab) */
function wsShareIn(){try{const q=new URLSearchParams(location.search),t=q.get('title')||'',x=q.get('text')||'',u=q.get('url')||'';if(!(t||x||u))return false;
 const parts=[];[t,x,u].forEach(p=>{p=String(p).trim();if(p&&!parts.some(a=>a.includes(p)))parts.push(p)});const txt=parts.join('\n');try{history.replaceState(null,'',location.pathname)}catch{}
 switchTab('inv');$('wsTxt').value=txt;wsRun();const rich=/\d[.,]\d{2}\s?[€£]|[€£]\s?\d|porcentaje|recommended|%/i.test(x);
 if(typeof NAT!=='undefined'&&NAT.ok&&wsR&&wsR.url&&!rich)setTimeout(()=>wsFetch(wsR.url),250);setTimeout(()=>{try{$('wsCard').scrollIntoView({block:'start'})}catch{}},150);toast(rich?'📥 Gedeelde tekst herkend':'📥 Alleen titel en link ontvangen: selecteer de tekst op de pagina (prijs, aanbevolen %) en deel die');return true}catch{return false}}
setTimeout(()=>{try{wsShareIn()}catch{}},700);
/* ===== v5.28.0: apk-functies (meldingen, widget, back-up naar map, delen, shop ophalen, prijscontrole, scanner) */
var NAT={ok:false,c:{}};
try{const C=window.Capacitor;if(C&&C.isNativePlatform&&C.isNativePlatform()&&C.registerPlugin)NAT.ok=true}catch{}
function natP(n){if(!NAT.ok)throw new Error('alleen in de apk');return NAT.c[n]||(NAT.c[n]=window.Capacitor.registerPlugin(n))}
var NAT_UA='Mozilla/5.0 (Linux; Android 13; Pixel 7) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/124.0 Mobile Safari/537.36';
function natHash(s){let h=7;for(const ch of String(s))h=(h*31+ch.charCodeAt(0))>>>0;return 1+(h%2000000000)}
function natMsg(e){return String((e&&e.message)||e||'')}
/* acties vanuit widget, tegel, snelkoppeling en meldingen */
function natAct(a){try{if(a==='fill'){switchTab('today');qfOpen()}else if(a==='pods'){switchTab('today');setTimeout(()=>{const c=$('piCard');if(c)c.scrollIntoView()},300)}else if(a==='steep'){switchTab('steep')}else if(a==='today'){switchTab('today')}}catch{}}
/* 1,2,3: meldingen, eigen alarmen, dagsamenvatting */
function natQuietShift(t){if(!lsNum('vape_ntquiet',1))return t;const d=new Date(t),h=d.getHours();if(h>=23||h<8){const e=new Date(d);if(h>=23)e.setDate(e.getDate()+1);e.setHours(8,0,0,0);return e.getTime()}return t}
function natAlarms(){const a=load('vape_alarms',[]);return Array.isArray(a)?a:[]}
function natEvents(items){const now=Date.now(),ev=[];(items||[]).forEach(x=>{if(x&&x.at>now+5e3)ev.push({key:x.key,at:x.at,t:x.t,b:x.b,act:'pods'})});
 (steep||[]).forEach(b=>{if(!b||!b.start)return;const at=b.start+(+b.days||0)*864e5;if(at>now+5e3)ev.push({key:'steep:'+b.id,at,t:'⏳ Steep klaar',b:(b.name||'Batch')+' is klaar om te proeven.',act:'steep'})});
 natAlarms().forEach(a=>{if(a&&a.at>now+5e3)ev.push({key:'alarm:'+a.id,at:a.at,t:'⏰ '+a.t,b:'Je eigen alarm in E-Liquid Lab.',act:'today'})});return ev}
var natBusy=false;
async function natSync(){if(!NAT.ok||natBusy||!lsNum('vape_natnt',0))return;natBusy=true;try{const LN=natP('LocalNotifications');const pm=await LN.checkPermissions();if(pm.display!=='granted')return;
 const old=load('vape_natids',[]);if(old.length)await LN.cancel({notifications:old.map(id=>({id}))});
 const list=natEvents(window._ntItems).slice(0,60).map(e=>({id:natHash(e.key),title:e.t,body:e.b,schedule:{at:new Date(natQuietShift(e.at)),allowWhileIdle:true},extra:{act:e.act}}));
 const dly=load('vape_natdaily',{on:0,time:'21:00'});if(dly.on){const p=String(dly.time||'21:00').split(':').map(Number),td=devs.flatMap(d=>pfSince(d,pfDay0())),n=new Date();list.push({id:910001,title:'📊 Je dag in E-Liquid Lab',body:'Stand van '+String(n.getHours()).padStart(2,'0')+':'+String(n.getMinutes()).padStart(2,'0')+': '+td.length+'× gevuld, '+fmtMl(pfSum(td))+' ml. Tik voor de actuele stand.',schedule:{on:{hour:p[0]||0,minute:p[1]||0},allowWhileIdle:true},extra:{act:'today'}})}
 const seen={},uniq=list.filter(x=>seen[x.id]?false:(seen[x.id]=1));if(uniq.length)await LN.schedule({notifications:uniq});store('vape_natids',uniq.map(x=>x.id))}catch{}finally{natBusy=false}natStats()}
async function natCheck(){if(!NAT.ok||!lsNum('vape_natnt',0))return;try{const LN=natP('LocalNotifications');if((await LN.checkPermissions()).display!=='granted')return;const sent=load('vape_ntsent',{}),now=Date.now(),a=[];
 ntItems().forEach(it=>{if(!sent[it.key]&&!ntQuiet()){sent[it.key]=now;a.push({id:natHash('now:'+it.key),title:it.t,body:it.b,schedule:{at:new Date(now+1500)},extra:{act:'pods'}})}});if(a.length){await LN.schedule({notifications:a});store('vape_ntsent',sent)}}catch{}}
async function natEnable(){if(!NAT.ok)return;try{const LN=natP('LocalNotifications');let p=await LN.checkPermissions();if(p.display!=='granted')p=await LN.requestPermissions();if(p.display!=='granted'){store('vape_natnt',0);apkRender();return toast('Meldingen zijn niet toegestaan. Zet ze aan in de Android-instellingen van de app.')}
 try{const e=await LN.checkExactNotificationSetting();if(e&&e.exact_alarm==='denied')await LN.changeExactNotificationSetting()}catch{}
 store('vape_natnt',1);await natSync();apkRender();toast('🔔 Meldingen staan aan')}catch(e){toast('❌ Meldingen aanzetten mislukt: '+natMsg(e).slice(0,70))}}
function natOff(){store('vape_natnt',0);try{const old=load('vape_natids',[]);if(old.length)natP('LocalNotifications').cancel({notifications:old.map(id=>({id}))})}catch{}store('vape_natids',[]);apkRender()}
async function natTest(){try{await natP('LocalNotifications').schedule({notifications:[{id:910002,title:'E-Liquid Lab',body:'Testmelding: meldingen werken.',schedule:{at:new Date(Date.now()+2000)}}]});toast('🔔 Testmelding komt over 2 seconden')}catch(e){toast('❌ '+natMsg(e).slice(0,70))}}
function natDaily(){const on=$('natDon')&&$('natDon').checked?1:0,time=($('natDt')||{}).value||'21:00';store('vape_natdaily',{on,time});natSync();apkRender()}
function natAlarmAdd(){const t=(($('natAlT')||{}).value||'').trim(),d=($('natAlD')||{}).value||'',at=d?new Date(d).getTime():0;if(!t)return toast('⚠️ Geef het alarm een naam');if(!(at>Date.now()))return toast('⚠️ Kies een moment in de toekomst');const a=natAlarms();a.push({id:Date.now(),t,at});store('vape_alarms',a);if(!lsNum('vape_natnt',0))toast('ℹ️ Zet meldingen aan zodat het alarm afgaat');natSync();apkRender()}
function natAlarmDel(id){store('vape_alarms',natAlarms().filter(a=>a.id!==id));natSync();apkRender()}
/* 4: widget-tekst */
function natStats(){if(!NAT.ok)return;try{const td=devs.flatMap(d=>pfSince(d,pfDay0()));natP('WidgetBridge').setStats({line:'💧 '+fmtMl(pfSum(td))+' ml · '+td.length+'× vandaag'})}catch{}}
/* 7: back-up naar een gekozen map */
function natBackupText(){return new Promise((res,rej)=>{const oo=window.outFile,os=window.saveFile;let done=false;const back=()=>{window.outFile=oo;window.saveFile=os},get=async(n,b)=>{done=true;back();try{res(typeof b==='string'?b:await b.text())}catch(e){rej(e)}};window.outFile=get;window.saveFile=get;try{exportBackup()}catch(e){back();rej(e)}setTimeout(()=>{if(!done){back();rej(new Error('geen gegevens'))}},4000)})}
async function natBkPick(){try{const r=await natP('FolderBackup').pick();const s=load('vape_natbk',{});store('vape_natbk',{on:1,name:r.name||'',t:0});toast('📁 Map gekozen');await natBkRun(true)}catch(e){if(!/geannuleerd|cancel/i.test(natMsg(e)))toast('❌ Map kiezen mislukt: '+natMsg(e).slice(0,60))}apkRender()}
async function natBkRun(force){if(!NAT.ok)return;const s=load('vape_natbk',{});if(!s.on)return;if(!force&&Date.now()-(s.t||0)<20*36e5)return;try{const txt=await natBackupText(),d=new Date(),name='eliquid-backup-'+bkStamp()+'.json';await natP('FolderBackup').write({name,data:txt,keep:60});s.t=Date.now();store('vape_natbk',s);if(force)toast('✅ Back-up opgeslagen in je map')}catch(e){if(force)toast('❌ Back-up mislukt: '+natMsg(e).slice(0,70))}apkRender()}
/* 9: bestanden delen */
function natB64(b){return new Promise((res,rej)=>{const r=new FileReader();r.onload=()=>res(String(r.result).split(',')[1]||'');r.onerror=rej;r.readAsDataURL(b)})}
async function natShareBlob(name,blob){if(typeof blob==='string')blob=new Blob([blob],{type:'application/json'});const FS=natP('Filesystem'),SH=natP('Share');await FS.writeFile({path:name,data:await natB64(blob),directory:'CACHE'});const u=await FS.getUri({path:name,directory:'CACHE'});await SH.share({title:name,files:[u.uri],dialogTitle:'Delen of opslaan'})}
if(NAT.ok){window.outFile=async function(n,b){try{await natShareBlob(n,b)}catch(e){if(!/cancel|abort/i.test(natMsg(e)))toast('❌ Delen mislukt: '+natMsg(e).slice(0,70))}}}
function natInvCsv(){const q=v=>'"'+String(v==null?'':v).replace(/"/g,'""')+'"',H=['naam','merk','ml','flesgrootte','prijs','webshop','aanbevolen %','max %','steep dagen'];return '﻿'+H.join(';')+'\n'+(inventory||[]).map(i=>[i.name,i.brand,i.ml,i.size,i.price,i.shop,i.rec,i.max,i.steep].map(q).join(';')).join('\n')}
async function natShareInv(){try{await natShareBlob('eliquid-voorraad.csv',new Blob([natInvCsv()],{type:'text/csv'}))}catch(e){if(!/cancel|abort/i.test(natMsg(e)))toast('❌ '+natMsg(e).slice(0,70))}}
async function natShareRec(){try{await natShareBlob('eliquid-recepten.json',new Blob([JSON.stringify(saved,null,2)],{type:'application/json'}))}catch(e){if(!/cancel|abort/i.test(natMsg(e)))toast('❌ '+natMsg(e).slice(0,70))}}
/* 12: scanner (Google ML Kit) */
async function natScanCode(cb,qr){try{const B=natP('BarcodeScanner');try{const a=await B.isGoogleBarcodeScannerModuleAvailable();if(a&&a.available===false){toast('⬇️ Scanner-onderdeel wordt geïnstalleerd. Probeer het zo opnieuw.');await B.installGoogleBarcodeScannerModule();return}}catch{}
 try{await B.requestPermissions()}catch{}const r=await B.scan(qr?{formats:['QrCode']}:{}),c=r&&r.barcodes&&r.barcodes[0];if(c&&c.rawValue)cb(c.rawValue);else toast('ℹ️ Niets gescand')}catch(e){const m=natMsg(e);if(!/cancel|annul/i.test(m))toast('❌ Scannen mislukt: '+m.slice(0,80))}}
/* 10: productpagina ophalen */
function wsHtmlToText(html){let doc;try{doc=new DOMParser().parseFromString(html,'text/html')}catch{return''}let P=null;const sym={EUR:'€',GBP:'£',USD:'$'},og=n=>{const m=doc.querySelector('meta[property="'+n+'"],meta[name="'+n+'"]');return m?m.getAttribute('content')||'':''};
 doc.querySelectorAll('script[type="application/ld+json"]').forEach(s=>{try{const j=JSON.parse(s.textContent);[].concat(j,(j&&j['@graph'])||[]).forEach(o=>{if(o&&!P&&/Product/i.test(String(o['@type'])))P=o})}catch{}});
 const L=[],title=(P&&P.name)||og('og:title')||doc.title||'';L.push('Title: '+String(title).trim());const br=P&&P.brand&&(typeof P.brand==='string'?P.brand:P.brand.name);if(br)L.push('Brand: '+br);
 let pr='',cu='';if(P){let o=P.offers;if(Array.isArray(o))o=o[0];if(o){pr=o.price||o.lowPrice||(o.priceSpecification&&o.priceSpecification.price)||'';cu=o.priceCurrency||''}}
 if(!pr){pr=og('product:price:amount')||og('og:price:amount');cu=cu||og('product:price:currency')||og('og:price:currency')}
 if(!pr){const e=doc.querySelector('[itemprop=price]');if(e)pr=e.getAttribute('content')||e.textContent}
 pr=String(pr||'').trim().replace(/[^\d.,]/g,'');if(pr)L.push('Price: '+(sym[String(cu).toUpperCase()]||'€')+pr);
 doc.querySelectorAll('script,style,noscript,svg,nav,header,footer,form,iframe').forEach(e=>e.remove());const m=doc.querySelector('main,[role=main]')||doc.body;
 L.push(((m&&m.textContent)||'').replace(/\r/g,'').split('\n').map(x=>x.replace(/\s+/g,' ').trim()).filter(Boolean).join('\n').slice(0,6000));return L.join('\n')}
async function natGet(u){const r=await natP('CapacitorHttp').request({url:u,method:'GET',headers:{'User-Agent':NAT_UA,'Accept':'text/html,application/xhtml+xml','Accept-Language':'nl,en;q=0.8'},responseType:'text'});if(r.status>=400)throw new Error('HTTP '+r.status);return typeof r.data==='string'?r.data:JSON.stringify(r.data||'')}
async function wsFetch(u){u=String(u||($('wsUrl')||{}).value||'').trim();if(!NAT.ok)return toast('ℹ️ Rechtstreeks ophalen werkt alleen in de apk');if(!/^https?:\/\//i.test(u))return toast('⚠️ Geef een link die met https:// begint');toast('🌐 Pagina ophalen…');
 try{const t=wsHtmlToText(await natGet(u));if(!t||t.length<30)throw new Error('lege pagina');$('wsTxt').value=t+'\n'+u;if($('wsUrl'))$('wsUrl').value=u;wsRun();toast('✅ Pagina gelezen: controleer de velden')}catch(e){toast('❌ Ophalen mislukt ('+natMsg(e).slice(0,50)+'). Plak de tekst zelf in het vak.')}}
/* 11: prijscontrole */
function pwList(){const w=load('vape_pw',[]);return Array.isArray(w)?w:[]}
function pwFromImport(r){if(!NAT.ok||!r||!r.url||!(r.price>0))return;const w=pwList();if(w.some(x=>x.url===r.url))return;w.push({id:Date.now(),name:(r.name||'Product')+(r.brand?' ('+r.brand+')':''),url:r.url,cur:r.cur||'€',hist:[{t:Date.now(),p:r.price}]});store('vape_pw',w)}
async function pwAddManual(){const u=(($('pwUrl')||{}).value||'').trim();if(!/^https?:\/\//i.test(u))return toast('⚠️ Geef een link die met https:// begint');try{toast('🌐 Pagina ophalen…');const x=wsParse(wsHtmlToText(await natGet(u)));if(!x||!(x.price>0))throw new Error('geen prijs gevonden');const w=pwList();if(w.some(y=>y.url===u))return toast('ℹ️ Staat al in je lijst');w.push({id:Date.now(),name:x.name+(x.brand?' ('+x.brand+')':''),url:u,cur:x.cur,hist:[{t:Date.now(),p:x.price}]});store('vape_pw',w);if($('pwUrl'))$('pwUrl').value='';pwRender();toast('✅ Wordt gevolgd: '+x.name)}catch(e){toast('❌ '+natMsg(e).slice(0,70))}}
function pwDel(id){store('vape_pw',pwList().filter(x=>x.id!==id));pwRender()}
async function pwCheck(manual){if(!NAT.ok)return;const W=pwList();if(!W.length){if(manual)toast('ℹ️ Nog niets om te controleren');return}const drops=[];if(manual)toast('💰 Prijzen controleren…');
 for(const w of W.slice(0,25)){try{const x=wsParse(wsHtmlToText(await natGet(w.url)));if(!x||!(x.price>0))continue;const last=w.hist[w.hist.length-1];if(!last||last.p!==x.price){w.hist.push({t:Date.now(),p:x.price});w.hist=w.hist.slice(-30);w.cur=x.cur||w.cur}if(last&&x.price<last.p*.97)drops.push(w.name+': '+(w.cur||'€')+x.price+' (was '+(w.cur||'€')+last.p+')')}catch{}await new Promise(r=>setTimeout(r,400))}
 store('vape_pw',W);store('vape_pwt',Date.now());pwRender();if(drops.length){toast('💰 '+drops.length+' prijsdaling'+(drops.length>1?'en':''));try{await natP('LocalNotifications').schedule({notifications:[{id:natHash('pw'+Date.now()),title:'💰 Prijsdaling',body:drops.slice(0,3).join('\n'),schedule:{at:new Date(Date.now()+1500)},extra:{act:'today'}}]})}catch{}}else if(manual)toast('✅ Geen prijsdalingen gevonden')}
function pwRender(){const el=$('pwBody');if(!el)return;const W=pwList(),t=lsNum('vape_pwt',0);
 el.innerHTML=(W.length?W.map(w=>{const f=w.hist[0].p,l=w.hist[w.hist.length-1].p,d=f>0?(l-f)/f*100:0,c=w.cur||'€';return`<div class="it" style="display:block;margin-bottom:6px"><div style="display:flex;justify-content:space-between;gap:8px"><b style="font-size:.84rem">${esc(w.name)}</b><span style="color:${d<-0.5?'var(--ok)':d>0.5?'var(--no)':'var(--mu)'}">${c}${String(l).replace('.',',')}${Math.abs(d)>=.5?' ('+(d>0?'+':'')+d.toFixed(0)+'%)':''}</span></div><div class="sub">begonnen op ${c}${String(f).replace('.',',')} · ${w.hist.length} meting${w.hist.length===1?'':'en'}</div><button class="b2 sm" style="margin-top:4px" onclick="pwDel(${w.id})">✕ Niet meer volgen</button></div>`}).join(''):'<p class="note">Producten die je via een link importeert, komen hier vanzelf in. Je kunt ook zelf een link toevoegen.</p>')+
 `<div class="fg" style="margin-top:8px"><label>Link toevoegen</label><input id="pwUrl" type="url" placeholder="https://…"></div><div class="g2" style="margin-top:6px"><button class="b2" onclick="pwAddManual()">➕ Volgen</button><button class="b1" onclick="pwCheck(true)">💰 Nu controleren</button></div><div class="sub" style="margin-top:6px">${t?'Laatst gecontroleerd: '+new Date(t).toLocaleString('nl-BE'):'Nog niet gecontroleerd.'} De app controleert zelf eens per dag als je haar opent. Prijzen zijn die van de standaardvariant op de pagina.</div>`}
function pwAuto(){if(!NAT.ok||!pwList().length)return;if(Date.now()-lsNum('vape_pwt',0)>20*36e5)pwCheck(false)}
/* apk-kaart in Back-up en telefoon */
function apkRender(){const el=$('apkBody');if(!el)return;const on=!!lsNum('vape_natnt',0),dly=load('vape_natdaily',{on:0,time:'21:00'}),bk=load('vape_natbk',{}),AL=natAlarms().filter(a=>a.at>Date.now()).sort((a,b)=>a.at-b.at);
 el.innerHTML=`<div class="sub"><b>🔔 Meldingen</b></div><div class="sub" style="margin:4px 0">Steep klaar, pod bijna op, voorraad laag en je eigen alarmen, ook als de app dicht is.</div><div class="g2"><button class="${on?'b2':'b1'}" onclick="${on?'natOff()':'natEnable()'}">${on?'🔕 Uitzetten':'🔔 Aanzetten'}</button>${on?'<button class="b2" onclick="natTest()">Test</button>':'<span></span>'}</div>
 <div style="display:flex;gap:8px;align-items:center;margin-top:8px;flex-wrap:wrap"><label style="font-size:.84rem"><input type="checkbox" id="natDon" ${dly.on?'checked':''} onchange="natDaily()"> 📊 Dagsamenvatting om</label><input type="time" id="natDt" value="${esc(dly.time||'21:00')}" onchange="natDaily()" style="width:110px"></div>
 <div class="sub" style="margin-top:4px">De samenvatting toont de stand van de laatste keer dat je de app opende. Tik op de melding voor de actuele cijfers.</div>
 <div class="sub" style="margin-top:12px"><b>⏰ Eigen alarm</b></div><div class="g2" style="margin-top:4px"><div class="fg"><label>Wat</label><input id="natAlT" placeholder="Mix proeven"></div><div class="fg"><label>Wanneer</label><input type="datetime-local" id="natAlD"></div></div><button class="b2 sm" style="margin-top:6px" onclick="natAlarmAdd()">➕ Alarm toevoegen</button>${AL.map(a=>`<div class="sub" style="margin-top:4px">${esc(new Date(a.at).toLocaleString('nl-BE'))} · ${esc(a.t)} <button class="x" onclick="natAlarmDel(${a.id})">✕</button></div>`).join('')}
 <div class="sub" style="margin-top:12px"><b>💾 Automatische back-up</b></div><div class="sub" style="margin:4px 0">Elke dag een bestand in een map die jij kiest (bijvoorbeeld een map in Google Drive). Je behoudt de laatste 14.</div><div class="sub">${bk.on?'Map: <b>'+esc(bk.name||'gekozen')+'</b>'+(bk.t?' · laatst '+esc(new Date(bk.t).toLocaleString('nl-BE')):''):'Nog geen map gekozen.'}</div><div class="g2" style="margin-top:6px"><button class="b1" onclick="natBkPick()">📁 ${bk.on?'Andere map':'Map kiezen'}</button>${bk.on?'<button class="b2" onclick="natBkRun(true)">Nu back-uppen</button>':'<span></span>'}</div>
 <div class="sub" style="margin-top:12px"><b>📤 Delen als bestand</b></div><div style="display:flex;flex-wrap:wrap;gap:6px;margin-top:4px"><button class="b2 sm" onclick="natShareInv()">Voorraad (CSV)</button><button class="b2 sm" onclick="natShareRec()">Recepten</button><button class="b2 sm" onclick="exportBackup()">Back-up</button></div>
 <div class="sub" style="margin-top:12px"><b>📱 Widget, tegel en snelkoppelingen</b></div><div class="sub">Widget: houd je beginscherm ingedrukt → Widgets → E-Liquid Lab. Tegel: veeg je snelle instellingen open → potlood → sleep "Vulling loggen" erbij. Snelkoppelingen: houd het app-pictogram ingedrukt.</div>`}
function apkInit(){if(!NAT.ok)return;['apkCard','pwCard','wsNat'].forEach(i=>{const e=$(i);if(e)e.style.display=''});try{const LN=natP('LocalNotifications');LN.addListener('localNotificationActionPerformed',e=>{const a=e&&e.notification&&e.notification.extra&&e.notification.extra.act;if(a)natAct(a)})}catch{}apkRender();pwRender()}
if(NAT.ok){setTimeout(()=>{try{apkInit();natSync();natCheck();natStats()}catch{}},3500);setTimeout(()=>{try{natBkRun(false)}catch{}},9000);setTimeout(()=>{try{pwAuto()}catch{}},15000);setInterval(()=>{try{natCheck();natStats()}catch{}},120000);document.addEventListener('visibilitychange',()=>{try{if(document.hidden){natSync();natStats();natBkRun(false)}else natCheck()}catch{}})}
/* ===== v6.0.1: database extern openen en terugzetten */
async function dbOpenExt(){const nm='eliquid-database-'+bkStamp()+'.json';
 try{if(typeof NAT!=='undefined'&&NAT.ok){const t=await natBackupText();await natShareBlob(nm,t);markBackup();const i=$('dbExtInfo');if(i)i.textContent='Bestand klaar in het deelmenu: kies een editor of map. Naam: '+nm+'. Zet het bewerkte bestand hier terug.'}else{exportBackup();const i=$('dbExtInfo');if(i)i.textContent='Bestand opgeslagen in de map Downloads van je toestel (zie ook de melding van je browser). Naam: '+nm+'. Bewerk het en zet het hier terug.'}}
 catch(e){if(!/cancel|abort/i.test(String(e&&e.message||e)))toast('❌ '+String(e&&e.message||e).slice(0,70))}}
/* ===== v6.1.0: Bluetooth-labelprinter (58 mm, ESC/POS, bv. SK58) */
var BTP=load('vape_btp',{addr:'',rot:0,th:150});
function btpSave(){BTP={addr:($('btpSel')||{}).value||BTP.addr,rot:$('btpRot')&&$('btpRot').checked?1:0,th:+($('btpTh')||{}).value||150};store('vape_btp',BTP)}
function btpInit(){const bx=$('btpBox');if(!bx)return;const app=typeof NAT!=='undefined'&&NAT.ok;$('btpRot').checked=!!BTP.rot;$('btpTh').value=BTP.th||150;
 if(!app){bx.querySelectorAll('button,select,input').forEach(x=>x.disabled=true);$('btpInfo').textContent='Werkt alleen in de Android-app. Koppel de printer eerst in de Bluetooth-instellingen van je telefoon.';return}
 const s=$('btpSel');s.innerHTML=BTP.addr?'<option value="'+esc(BTP.addr)+'">'+esc(BTP.name||BTP.addr)+'</option>':'<option value="">Geen printer gekozen</option>'}
async function btpScan(){try{const r=await natP('BtPrinter').list();const L=r.devices||[];const s=$('btpSel');if(!L.length){s.innerHTML='<option value="">Geen gekoppelde printers</option>';$('btpInfo').textContent='Koppel de SK58 eerst in de Bluetooth-instellingen van Android (pincode meestal 0000 of 1234).';return}
 s.innerHTML=L.map(d=>'<option value="'+esc(d.address)+'">'+esc(d.name)+'</option>').join('');const sk=L.find(d=>/sk-?58/i.test(d.name));if(sk)s.value=sk.address;else if(BTP.addr&&L.some(d=>d.address===BTP.addr))s.value=BTP.addr;BTP.name=(L.find(d=>d.address===s.value)||{}).name;btpSave();$('btpInfo').textContent=L.length+' gekoppelde printer(s) gevonden.'}catch(e){$('btpInfo').textContent='❌ '+natMsg(e).slice(0,100)}}
async function btpPrint(){if(!labGuard())return;btpSave();if(!BTP.addr){toast('Kies eerst een printer (🔄 Printers zoeken)');return}
 try{const sp=labelSpec();let cv=drawLabel(sp.W,sp.H,$('lblMode').value);if(BTP.rot){const r=document.createElement('canvas');r.width=cv.height;r.height=cv.width;const x=r.getContext('2d');x.translate(r.width/2,r.height/2);x.rotate(Math.PI/2);x.drawImage(cv,-cv.width/2,-cv.height/2);cv=r}
  $('btpInfo').textContent='⏳ Verbinden en afdrukken…';await natP('BtPrinter').print({address:BTP.addr,data:cv.toDataURL('image/png').split(',')[1],dots:384,threshold:BTP.th||150});$('btpInfo').textContent='✅ Verstuurd naar de printer.';bump('labels')}catch(e){$('btpInfo').textContent='❌ '+natMsg(e).slice(0,120)}}
setTimeout(btpInit,0);
/* ===== v5.28.1: updatecontrole (knop bovenaan) */
var UPD_RAW='https://raw.githubusercontent.com/davyjoos-cmyk/e-liquid-tool/main/sw.js',UPD_PAGE='https://github.com/davyjoos-cmyk/e-liquid-tool',updBusy=false;
function updCur(){const m=/v(\d+\.\d+\.\d+)/.exec(($('hdrVer')||{}).textContent||'');return m?m[1]:''}
function updNewer(a,b){const x=a.split('.').map(Number),y=b.split('.').map(Number);for(let i=0;i<3;i++){if((x[i]||0)>(y[i]||0))return true;if((x[i]||0)<(y[i]||0))return false}return false}
async function updLatest(){const u=UPD_RAW+'?t='+Date.now();let t;if(typeof NAT!=='undefined'&&NAT.ok){const r=await natP('CapacitorHttp').request({url:u,method:'GET',responseType:'text'});if(r.status>=400)throw new Error('HTTP '+r.status);t=String(r.data)}else{const r=await fetch(u,{cache:'no-store'});if(!r.ok)throw new Error('HTTP '+r.status);t=await r.text()}const m=/eliquid-lab-v(\d+\.\d+\.\d+)/.exec(t);if(!m)throw new Error('geen versie');return m[1]}
async function updManual(){if(updBusy)return;updBusy=true;const b=$('upd');if(b)b.textContent='⏳';const cur=updCur();
 try{const last=await updLatest();
  if(cur&&updNewer(last,cur)){
   if(typeof swReg!=='undefined'&&swReg){toast('🔄 Versie '+last+' gevonden: wordt opgehaald…');try{await swReg.update()}catch{}setTimeout(()=>{if(!(swReg.waiting||swReg.installing)&&typeof updBar==='function')updBar()},2500)}
   else if(typeof NAT!=='undefined'&&NAT.ok)updApk(last)
   else updMsg('🔄 Nieuwe versie beschikbaar: v'+last,'Je gebruikt v'+cur+'. Open de app opnieuw vanaf je eigen link of installeer de nieuwste bestanden uit GitHub.')}
  else{toast('✅ Je hebt de nieuwste versie (v'+(cur||last)+')');if(typeof swReg!=='undefined'&&swReg){try{swReg.update()}catch{}}}}
 catch(e){toast('⚠️ Geen verbinding om te controleren')}
 finally{updBusy=false;const b2=$('upd');if(b2)b2.textContent='🔄'}}
function updMsg(t,s){const d=$('elDlg'),bd=$('elBody');if(!d||!bd){toast(t);return}bd.innerHTML='<b>'+esc(t)+'</b><p class="note" style="margin-top:8px">'+esc(s)+'</p><p class="note"><a href="'+UPD_PAGE+'/actions" target="_blank" rel="noopener">GitHub openen</a></p><button class="b2" style="margin-top:8px" onclick="$(\'elDlg\').style.display=\'none\'">Sluiten</button>';d.style.display='flex'}
/* ===== v5.28.2: flesmeter (visuele tool voor flesinhoud via diameter en niveau) */
var FM={drag:0,vh:300,yb:0,sc:1,Hf:60,pre:''};
function fmEnsure(){if($('fmDlg'))return;const d=document.createElement('div');d.id='fmDlg';d.className='mdl';
 d.innerHTML='<div class="mdlc" style="max-width:460px"><div style="display:flex;justify-content:space-between;align-items:center;gap:8px"><b>🍶 Flesinhoud meten</b><button class="b2 sm" onclick="fmClose()">✕ Sluiten</button></div><div id="fmBody"></div></div>';
 document.body.appendChild(d);d.addEventListener('click',e=>{if(e.target===d)fmClose()})}
function fmOpen(){fmEnsure();$('fmDlg').style.display='flex';document.body.style.overflow='hidden';fmRender()}
function fmClose(){const d=$('fmDlg');if(d)d.style.display='none';document.body.style.overflow=''}
function fmGeo(){const C=num('fC'),H=num('fH'),W=num('fW',2),B=num('fB',4),Mx=num('fMax'),ri=Math.max(0,C/(2*Math.PI)-W),ar=Math.PI*ri*ri/1000;return{C,H,W,B,Mx,ri,ar,D:C/Math.PI,ok:C>0&&ar>0}}
function fmPick(v){FM.pre=v;if(!v)return;if(v.startsWith('cg')){$('fCG').value=v;fCG()}else{$('fPre').value=v.slice(1);fLoad()}fmRender()}
function fmRender(){const g=fmGeo(),opts='<option value="">Kies een flesje…</option>'+CGP.map(p=>`<option value="${p[0]}"${FM.pre===p[0]?' selected':''}>${esc(p[1])}</option>`).join('')+bottles.map(b=>`<option value="b${b.id}"${FM.pre==='b'+b.id?' selected':''}>${esc(b.name)}</option>`).join('');
 $('fmBody').innerHTML=`<p class="note" style="margin:8px 0">Kies je flesje of vul de diameter in. Sleep daarna het vloeistofniveau in de tekening, of gebruik de schuif.</p>
 <div class="fg"><label>Flesje</label><select id="fmPre" onchange="fmPick(this.value)">${opts}</select></div>
 <div class="g2" style="margin-top:8px"><div class="fg"><label>Diameter buitenkant (mm)</label><input type="number" id="fmD" min="0" step="0.1" value="${g.D>0?g.D.toFixed(1):''}" oninput="fmIn()"></div><div class="fg"><label>Max. volume (ml)</label><input type="number" id="fmMx" min="0" value="${g.Mx>0?g.Mx:''}" oninput="fmIn()"></div></div>
 <div id="fmOut" class="stats" style="margin:10px 0 4px"></div>
 <svg id="fmSvg" viewBox="0 0 280 300" style="width:100%;max-width:340px;display:block;margin:6px auto;touch-action:none;cursor:ns-resize;user-select:none" onpointerdown="FM.drag=1;try{this.setPointerCapture(event.pointerId)}catch{}fmPt(event)" onpointermove="if(FM.drag)fmPt(event)" onpointerup="FM.drag=0" onpointercancel="FM.drag=0"></svg>
 <div class="fg"><label>Hoogte vloeistof (mm, van buitenkant bodem tot niveau)</label><div style="display:flex;gap:8px;align-items:center"><button class="b2 sm" onclick="fmNudge(-.5)" aria-label="Lager">−</button><input type="range" id="fmSl" min="0" max="60" step="0.5" value="0" style="flex:1;min-width:0" oninput="fmSl(this.value)"><button class="b2 sm" onclick="fmNudge(.5)" aria-label="Hoger">+</button><b id="fmHv" style="min-width:62px;text-align:right"></b></div></div>
 <div class="sub" style="margin:8px 0">Nauwkeuriger meten:</div>
 <div class="g2"><button class="b2" onclick="rlOpen()">📏 Liniaal op scherm</button><button class="b2" onclick="fmPhoto()">📷 Meten via foto</button></div>
 <div class="g2" style="margin-top:8px"><button class="b1" onclick="measLog()">📝 Meting loggen</button><button class="b2" onclick="fmSaveB()">💾 Flesje opslaan</button></div>
 <p class="note" style="margin-top:8px">Glasdikte (${g.W} mm) en bodem (${g.B} mm) zijn schattingen. Verfijn ze of kalibreer met een bekend volume in <a href="#" onclick="fmClose();switchTab('fles');return false">Liquids → Fles meten</a>.</p>`;
 fmDraw()}
function fmIn(){const d=parseFloat($('fmD').value),m=parseFloat($('fmMx').value);fSyncing=false;$('fD').value=d>0?d:'';fFromD();$('fMax').value=m>0?m:'';fCalc();fmDraw()}
function fmSl(v){$('fH').value=v;fCalc();fmDraw(1)}
function fmNudge(d){const g=fmGeo();fmSl(Math.max(0,Math.min(FM.Hf,g.H+d)));if($('fmSl'))$('fmSl').value=num('fH')}
function fmPt(e){const sv=$('fmSvg');if(!sv||!FM.sc)return;const r=sv.getBoundingClientRect(),y=(e.clientY-r.top)/r.height*FM.vh;let h=(FM.yb-y)/FM.sc;h=Math.round(Math.max(0,Math.min(FM.Hf,h))*2)/2;$('fH').value=h;fCalc();fmDraw()}
function fmDraw(keepSl){const g=fmGeo(),sv=$('fmSvg');if(!sv)return;const out=$('fmOut');
 if(!g.ok){sv.setAttribute('viewBox','0 0 280 120');FM.sc=0;sv.innerHTML='<text x="140" y="60" text-anchor="middle" font-size="13" fill="currentColor" opacity=".7">Kies een flesje of vul de diameter in</text>';out.innerHTML='';return}
 const Hf=g.Mx>0?g.Mx/g.ar+g.B:Math.max(g.H*1.3,60),H=Math.max(0,Math.min(Hf,g.H)),sc=Math.min(200/Hf,150/g.D),Dp=g.D*sc,x0=Math.max(20,(280-Dp)/2-14),top=34,yb=top+Hf*sc,vh=yb+26,nw=Math.min(Dp*.45,34),nx=x0+(Dp-nw)/2,wp=Math.max(2,g.W*sc),bp=Math.max(2,g.B*sc),yl=yb-H*sc;
 FM.vh=vh;FM.yb=yb;FM.sc=sc;FM.Hf=Hf;sv.setAttribute('viewBox','0 0 280 '+vh.toFixed(1));
 const st=g.Mx>0?(g.Mx<=35?5:10):10,tk=[];for(let v=st;(g.Mx>0?v<=g.Mx+.01:v/g.ar+g.B<=Hf)&&tk.length<16;v+=st){const y=yb-(v/g.ar+g.B)*sc;tk.push(`<line x1="${x0+Dp}" x2="${x0+Dp+7}" y1="${y.toFixed(1)}" y2="${y.toFixed(1)}" stroke="currentColor" opacity=".55"/><text x="${x0+Dp+10}" y="${(y+3.5).toFixed(1)}" font-size="10" fill="currentColor" opacity=".7">${v}</text>`)}
 const dens=fVgPct()?(fVgPct()/100*D.VG+(1-fVgPct()/100)*D.PG):1.2,est=fEst||0;
 sv.innerHTML=`<defs><clipPath id="fmc"><rect x="${x0}" y="${top}" width="${Dp}" height="${Hf*sc}" rx="10"/></clipPath></defs>
 <rect x="${nx}" y="${top-22}" width="${nw}" height="26" rx="3" fill="none" stroke="currentColor" opacity=".5" stroke-width="2"/><rect x="${nx-3}" y="${top-28}" width="${nw+6}" height="8" rx="3" style="fill:var(--ac)"/>
 <g clip-path="url(#fmc)"><rect x="${x0}" y="${yl}" width="${Dp}" height="${Math.max(0,yb-yl)}" style="fill:var(--pk)" opacity=".8"/><rect x="${x0}" y="${top}" width="${wp}" height="${Hf*sc}" fill="currentColor" opacity=".12"/><rect x="${x0+Dp-wp}" y="${top}" width="${wp}" height="${Hf*sc}" fill="currentColor" opacity=".12"/><rect x="${x0}" y="${yb-bp}" width="${Dp}" height="${bp}" fill="currentColor" opacity=".18"/></g>
 <rect x="${x0}" y="${top}" width="${Dp}" height="${Hf*sc}" rx="10" fill="none" stroke="currentColor" opacity=".7" stroke-width="2"/>${tk.join('')}
 <line x1="${x0-10}" x2="${x0+Dp+7}" y1="${yl}" y2="${yl}" style="stroke:var(--ac)" stroke-width="2.5"/><circle cx="${x0+Dp/2}" cy="${yl}" r="9" style="fill:var(--ac)" opacity=".9"/><path d="M${x0+Dp/2-3} ${yl-2}l3-3 3 3M${x0+Dp/2-3} ${yl+2}l3 3 3-3" stroke="#04202a" stroke-width="1.6" fill="none"/>
 <text x="${x0+Dp/2}" y="${Math.min(yb-6,yl+24)}" text-anchor="middle" font-size="14" font-weight="800" fill="#fff">${est?f1(est)+' ml':''}</text>
 <line x1="${x0}" x2="${x0+Dp}" y1="${vh-12}" y2="${vh-12}" stroke="currentColor" opacity=".5"/><text x="${x0+Dp/2}" y="${vh-2}" text-anchor="middle" font-size="10" fill="currentColor" opacity=".7">Ø ${g.D.toFixed(1)} mm</text>`;
 out.innerHTML=[[est?f1(est)+' ml':'–','geschat'],[est?f1(est*dens)+' g':'–','netto'],[g.Mx>0&&est?Math.min(100,est/g.Mx*100).toFixed(0)+'%':'–',g.Mx>0?'van '+g.Mx+' ml':'vulling'],[g.Mx>0&&est?f1(Math.max(0,g.Mx-est))+' ml':'–','ruimte over']].map(([v,l])=>`<div class="st"><b>${v}</b><span>${l}</span></div>`).join('');
 const sl=$('fmSl');if(sl){sl.max=Hf.toFixed(1);if(!keepSl)sl.value=H}if($('fmHv'))$('fmHv').textContent=H.toFixed(1).replace('.',',')+' mm'}
function fmPhoto(){fmClose();switchTab('fles');setTimeout(()=>{const b=$('phBox');if(b&&b.style.display==='none')phToggle();const c=$('msCard');if(c)c.scrollIntoView({behavior:'smooth',block:'start'})},200)}
function fmSaveB(){if(!$('fName').value.trim()&&!$('fPre').value){const g=fmGeo();$('fName').value='Flesje Ø '+g.D.toFixed(1).replace('.',',')+' mm'+(g.Mx>0?' ('+g.Mx+' ml)':'')}fSave();toast('💾 Opgeslagen als '+($('fName').value||'flesje'));fmClose()}
function fmRefresh(){const d=$('fmDlg');if(!d||d.style.display!=='flex')return;document.body.style.overflow='hidden';const g=fmGeo();if($('fmD'))$('fmD').value=g.D>0?g.D.toFixed(1):'';if($('fmMx'))$('fmMx').value=g.Mx>0?g.Mx:'';fmDraw()}
{const o=rlUse;rlUse=function(){const r=o.apply(this,arguments);try{fmRefresh()}catch{}return r}}
{const o=rlClose;rlClose=function(){const r=o.apply(this,arguments);try{fmRefresh()}catch{}return r}}
/* ===== v5.29.0: autocomplete, apk-update, foto-tekst, afdrukken, agenda, widgets, niveau-voorstel */
/* --- autocomplete in alle relevante tekstvelden (eigen lijst, werkt ook in de apk) --- */
var AX={pop:null,el:null,items:[],sel:-1,cache:{},busy:0};
var AX_NOTE=['romig','fris','zoet','droog','chemisch','parfumachtig','te sterk','te zwak','mooie smaak','scherp','vol','vlak','bitter','natuurlijk','kunstmatig','beter na steep','mist na steep'];
function axU(a){const s={},o=[];a.forEach(x=>{x=String(x==null?'':x).trim();const k=x.toLowerCase();if(x&&!s[k]){s[k]=1;o.push(x)}});return o}
function axH(k){const h=load('vape_ach_'+k,[]);return Array.isArray(h)?h:[]}
var AX_HIST={owner:1,batch:1,brand:1,shop:1,note:1,coil:1,gearbrand:1,gearmodel:1,device:1,bottle:1,liquid:1,room:1,case:1};
function axRem(el,k){if(!AX_HIST[k])return;const v=String(el.value||'').trim();if(v.length<2||v.length>60)return;store('vape_ach_'+k,[v].concat(axH(k).filter(x=>x!==v)).slice(0,40));delete AX.cache[k]}
var AX_SRC={
 aroma:()=>axU(inventory.map(i=>i.name).concat(catData().map(e=>e.d))),
 brand:()=>axU(axH('brand').concat(inventory.map(brandOf),WS_BR.map(x=>x[1]))),
 shop:()=>axU(axH('shop').concat(inventory.map(i=>i.shop),Object.keys(load('vape_shipcost',{})))),
 liquid:()=>axU(axH('liquid').concat(liquids.map(l=>l.name),saved.map(r=>r.name),steep.map(b=>b.name))),
 search:()=>axU(liquids.map(l=>l.name).concat(saved.map(r=>r.name),inventory.map(i=>i.name))),
 device:()=>axU(axH('device').concat(devs.map(d=>d.name),podinv.map(p=>p.name),gear.map(g=>g.name))),
 gearbrand:()=>axU(axH('gearbrand').concat(devs.map(d=>d.brand),gear.map(g=>g.brand))),
 gearmodel:()=>axU(axH('gearmodel').concat(devs.map(d=>d.model),gear.map(g=>g.model))),
 bottle:()=>axU(axH('bottle').concat(bottles.map(b=>b.name),CGP.map(p=>p[1]))),
 room:()=>axU(axH('room').concat(locVals('room'))),
 case:()=>axU(axH('case').concat(locVals('case'))),
 note:()=>axU(axH('note').concat(AX_NOTE)),
 owner:()=>axH('owner'),batch:()=>axH('batch'),coil:()=>axH('coil')};
var AX_ID={recipeName:'liquid',lName2:'liquid',steepName:'liquid',lq:'liquid',impName:'liquid',vzIn:'aroma',invName:'aroma',sfName:'aroma',invQ:'aroma',catQ:'aroma',q:'search',bName:'bottle',fName:'bottle',pkName:'bottle',dvName:'device',paName:'device',piN:'device',bcName:'coil',sbRoom:'room',sbCase:'case',sbBrand:'brand',lblOwner:'owner',lblBatch:'batch',tmN:'note'};
function axLabel(el){const f=el.closest('.fg'),l=f&&f.querySelector('label');return l?l.textContent.trim().toLowerCase():''}
function axKind(el){
 if(!el||el.tagName!=='INPUT'||el.readOnly||el.disabled)return'';
 const ty=(el.getAttribute('type')||'text').toLowerCase();if(ty!=='text'&&ty!=='search')return'';
 const d=el.dataset.ac;if(d)return d==='off'?'':d;
 if(AX_ID[el.id])return AX_ID[el.id];
 const li=el.getAttribute('list');if(li==='aromaDL')return'aroma';if(li==='dlRoom')return'room';if(li==='dlCase')return'case';
 const ph=el.getAttribute('placeholder')||'',lb=axLabel(el),gear=!!el.closest('#sec-gear');
 if(/^aroma$/i.test(ph))return'aroma';if(/kamer/i.test(ph)||lb==='kamer')return'room';if(/koffer/i.test(ph)||lb==='koffer')return'case';
 if(/merk/.test(lb))return gear?'gearbrand':'brand';
 if(lb==='model')return'gearmodel';
 if(/webshop|winkel|leverancier|^shop$/.test(lb)||/vapor-shop/i.test(ph))return'shop';
 if(gear&&lb==='naam')return'device';
 return''}
function axSrc(k){const c=AX.cache[k],n=Date.now();if(c&&n-c.t<2500)return c.v;const v=AX_SRC[k]?AX_SRC[k]():[];AX.cache[k]={t:n,v};return v}
function axHide(){if(AX.pop)AX.pop.style.display='none';AX.sel=-1}
function axMark(){[...AX.pop.children].forEach((d,i)=>d.classList.toggle('on',i===AX.sel))}
function axPos(){const el=AX.el,p=AX.pop;if(!el||!p||p.style.display==='none')return;const r=el.getBoundingClientRect(),vv=window.visualViewport,vh=vv?vv.height:innerHeight,vt=vv?vv.offsetTop:0;
 if(r.bottom<0||r.top>vh+vt){axHide();return}
 p.style.minWidth=Math.min(r.width,innerWidth-16)+'px';p.style.maxWidth=(innerWidth-16)+'px';
 const w=p.offsetWidth;p.style.left=Math.max(8,Math.min(r.left,innerWidth-w-8))+'px';
 const h=Math.min(p.scrollHeight,260),below=vh+vt-r.bottom-8,above=r.top-vt-8;
 if(below>=Math.min(h,150)||below>=above){p.style.maxHeight=Math.max(80,Math.min(260,below))+'px';p.style.top=(r.bottom+2)+'px'}
 else{const ah=Math.max(80,Math.min(260,above));p.style.maxHeight=ah+'px';p.style.top=Math.max(vt+4,r.top-Math.min(h,ah)-2)+'px'}}
function axShow(el){
 if(AX.busy)return;let k='';try{k=axKind(el)}catch{}
 if(!k){if(el&&el.tagName==='INPUT'||el!==AX.el)axHide();return}
 if(el.hasAttribute('list'))el.removeAttribute('list');
 el.setAttribute('autocomplete','off');
 let src;try{src=axSrc(k)}catch{src=[]}
 const q=el.value.trim().toLowerCase();let m;
 if(!q)m=src.length>14?[]:src.slice(0,8);
 else{const a=[],b=[],w=q.split(/\s+/);for(const s of src){const l=s.toLowerCase();if(l===q)continue;const i=l.indexOf(q);if(i===0)a.push(s);else if(i>0)b.push(s);else if(w.length>1&&w.every(x=>l.includes(x)))b.push(s)}m=a.concat(b).slice(0,8)}
 if(!m.length){axHide();return}
 AX.el=el;AX.items=m;AX.sel=-1;AX.pop.innerHTML=m.map((s,i)=>`<div data-i="${i}">${esc(s)}</div>`).join('');AX.pop.style.display='block';axPos()}
function axPick(i){const el=AX.el,v=AX.items[i];if(!el||v==null)return;AX.busy=1;try{el.value=v;el.dispatchEvent(new Event('input',{bubbles:true}));el.dispatchEvent(new Event('change',{bubbles:true}))}finally{AX.busy=0}try{const k=axKind(el);if(k)axRem(el,k)}catch{}axHide()}
function axKey(e){if(!AX.el||!AX.pop||AX.pop.style.display==='none'||e.target!==AX.el)return;const n=AX.items.length;
 if(e.key==='ArrowDown'){AX.sel=(AX.sel+1)%n;axMark();e.preventDefault()}else if(e.key==='ArrowUp'){AX.sel=(AX.sel-1+n)%n;axMark();e.preventDefault()}else if(e.key==='Enter'&&AX.sel>=0){e.preventDefault();axPick(AX.sel)}else if(e.key==='Escape')axHide()}
function axInit(){if(AX.pop)return;
 const st=document.createElement('style');st.textContent='#axPop{position:fixed;z-index:10001;display:none;background:#101a30;color:#e8eefc;border:1px solid var(--ac);border-radius:12px;box-shadow:0 10px 30px rgba(0,0,0,.45);overflow:auto;overscroll-behavior:contain;padding:4px;box-sizing:border-box}#axPop div{padding:10px 12px;border-radius:8px;font-size:.9rem;cursor:pointer;white-space:nowrap;overflow:hidden;text-overflow:ellipsis}#axPop div.on{background:var(--ac);color:#04202a}html[data-theme=light] #axPop{background:#fff;color:#0f172a}';document.head.appendChild(st);
 const p=document.createElement('div');p.id='axPop';document.body.appendChild(p);AX.pop=p;
 p.addEventListener('mousedown',e=>e.preventDefault());
 p.addEventListener('click',e=>{const d=e.target.closest('div[data-i]');if(d)axPick(+d.dataset.i)});
 document.addEventListener('focusin',e=>axShow(e.target),true);
 document.addEventListener('input',e=>axShow(e.target),true);
 document.addEventListener('focusout',e=>{try{const k=axKind(e.target);if(k)axRem(e.target,k)}catch{}setTimeout(()=>{if(document.activeElement!==AX.el)axHide()},180)},true);
 document.addEventListener('keydown',axKey,true);addEventListener('resize',axPos);
 document.addEventListener('scroll',e=>{if(AX.el&&!AX.pop.contains(e.target))axPos()},true)}
axInit();

/* --- apk-update: nieuwste apk ophalen en installeren --- */
var UPD_APK='https://github.com/davyjoos-cmyk/e-liquid-tool/releases/latest/download/e-liquid-lab.apk',updL=false;
function updApk(last){const d=$('elDlg'),bd=$('elBody');if(!d||!bd)return toast('🔄 Nieuwe apk beschikbaar: v'+last);
 bd.innerHTML='<b>🔄 Nieuwe versie beschikbaar: v'+esc(last)+'</b><p class="note" style="margin-top:8px">Je gebruikt v'+esc(updCur())+'. De app haalt de nieuwste apk op en Android vraagt daarna om de installatie te bevestigen. Je gegevens blijven bewaard.</p><p class="note" id="updPg"></p><div class="g2" style="margin-top:8px"><button class="b1" onclick="updGo()">⬇️ Downloaden en installeren</button><button class="b2" onclick="elClose()">Sluiten</button></div>';d.style.display='flex'}
async function updGo(){const pg=()=>$('updPg');try{const U=natP('AppUpdate');if(!updL){updL=true;U.addListener('progress',e=>{if(pg())pg().textContent='Downloaden… '+e.pct+'%'})}
 if(pg())pg().textContent='Downloaden…';const r=await U.install({url:UPD_APK,current:updCur()});
 if(r.needPermission){if(pg())pg().textContent='Sta eerst "Installeren van onbekende apps" toe voor E-Liquid Lab in het scherm dat opent, ga terug en tik opnieuw op Downloaden.';return}
 if(r.installed===false){if(pg())pg().textContent='De nieuwste apk (v'+r.version+') is nog niet klaar of staat al op je telefoon. Probeer het over enkele minuten opnieuw.';return}
 if(pg())pg().textContent='Klaar: bevestig de installatie van v'+r.version+' in het Android-scherm.'}catch(e){if(pg())pg().textContent='❌ '+natMsg(e).slice(0,100)}}

/* --- afdrukken via het Android-afdrukmenu --- */
if(NAT.ok){
 window.print=function(){return natP('LabelPrint').printPage({name:'E-Liquid Lab'}).catch(e=>toast('⚠️ Afdrukken mislukt: '+natMsg(e).slice(0,60)))};
 window.lbPrint=function(){document.body.classList.add('lbprint');let hid=false;const end=()=>{document.removeEventListener('visibilitychange',vc);document.body.classList.remove('lbprint')},vc=()=>{if(document.hidden)hid=true;else if(hid)end()};document.addEventListener('visibilitychange',vc);setTimeout(end,180000);natP('LabelPrint').printPage({name:'Etiketten'}).catch(e=>{end();toast('⚠️ Afdrukken mislukt: '+natMsg(e).slice(0,60))})};
 window.printLabel=async function(){if(!labGuard())return;const sp=labelSpec(),cv=drawLabel(sp.W,sp.H,$('lblMode').value);try{await natP('LabelPrint').printImage({data:cv.toDataURL('image/png').split(',')[1],wmm:sp.mw,hmm:sp.mh,name:'Etiket'})}catch(e){toast('⚠️ Afdrukken mislukt: '+natMsg(e).slice(0,60))}}}

/* --- tekst uit een foto lezen (ML Kit) --- */
function ocrImg(file){return new Promise((res,rej)=>{const u=URL.createObjectURL(file),im=new Image();im.onload=()=>{try{const k=Math.min(1,1800/Math.max(im.naturalWidth,im.naturalHeight)),cv=document.createElement('canvas');cv.width=Math.round(im.naturalWidth*k);cv.height=Math.round(im.naturalHeight*k);cv.getContext('2d').drawImage(im,0,0,cv.width,cv.height);URL.revokeObjectURL(u);res(cv.toDataURL('image/jpeg',.9).split(',')[1])}catch(e){rej(e)}};im.onerror=()=>{URL.revokeObjectURL(u);rej(new Error('foto onleesbaar'))};im.src=u})}
async function ocrFile(file){toast('🔎 Tekst lezen…');const d=await ocrImg(file),r=await natP('Ocr').recognize({data:d});return String((r&&r.text)||'').trim()}
function ocrPickWs(){const i=document.createElement('input');i.type='file';i.accept='image/*';i.setAttribute('capture','environment');i.onchange=async()=>{const f=i.files&&i.files[0];if(!f)return;try{const t=await ocrFile(f);if(!t)return toast('ℹ️ Geen tekst gevonden. Probeer een scherpere foto met meer licht.');$('wsTxt').value=t;wsRun();toast('✅ Tekst gelezen: controleer de velden')}catch(e){toast('❌ Foto lezen mislukt: '+natMsg(e).slice(0,70))}};i.click()}

/* --- agenda --- */
function calMap(){const m=load('vape_calmap',{});return m&&typeof m==='object'?m:{}}
async function calEnable(){if(!NAT.ok)return;try{const r=await natP('ElabCalendar').requestAccess();if(!r.granted){store('vape_natcal',0);apkRender();return toast('Agenda niet toegestaan. Zet de toestemming aan in de Android-instellingen van de app.')}store('vape_natcal',1);await calSync(true);apkRender();toast('📆 Agenda gekoppeld')}catch(e){toast('❌ Agenda koppelen mislukt: '+natMsg(e).slice(0,70))}}
function calOff(){store('vape_natcal',0);apkRender();toast('📆 Uitgezet. Bestaande afspraken blijven in je agenda staan.')}
var calBusy=false;
async function calSync(manual){if(!NAT.ok||calBusy||!lsNum('vape_natcal',0))return;calBusy=true;try{const C=natP('ElabCalendar');if(!(await C.status()).granted)return;const now=Date.now(),want={},map=calMap();
 natEvents(window._ntItems).filter(e=>/^(steep|alarm):/.test(e.key)).forEach(e=>{want[e.key]=e});
 for(const k of Object.keys(map)){const m=map[k];if(want[k]&&want[k].at===m.at)continue;if(m.at<now){if(m.at<now-7*864e5)delete map[k];continue}try{await C.remove({id:m.id})}catch{}delete map[k]}
 let n=0;for(const k of Object.keys(want)){if(map[k])continue;const e=want[k];try{const r=await C.add({title:e.t,start:e.at,end:e.at+30*6e4,desc:e.b});map[k]={id:r.id,at:e.at};n++}catch{}}
 store('vape_calmap',map);if(manual)toast('📆 Agenda bijgewerkt'+(n?': '+n+' nieuw':''))}catch(e){if(manual)toast('❌ Agenda: '+natMsg(e).slice(0,70))}finally{calBusy=false}}
{const o=natSync;natSync=async function(){try{await o.apply(this,arguments)}finally{try{calSync()}catch{}}}}

/* --- widgets: steep en voorraad --- */
function natWidgets(){if(!NAT.ok)return;try{const now=Date.now(),st=(steep||[]).filter(b=>b&&(b.start||b.id)).map(b=>({n:b.name||'Batch',e:steepEnd(b)})).sort((a,b)=>a.e-b.e).slice(0,5).map(x=>{const d=Math.ceil((x.e-now)/864e5);return d>0?'⏳ '+x.n+' · nog '+d+' d':'✅ '+x.n+' · klaar'}).join('\n')||'Geen batches',
 lw=inventory.filter(i=>i.kind!=='add'&&+i.ml>=0&&+i.ml<=5).sort((a,b)=>a.ml-b.ml).slice(0,4).map(i=>'🧪 '+i.name+' · '+fmtMl(+i.ml)+' ml').concat(podinv.filter(piLow).slice(0,2).map(x=>'📦 '+x.name+' · '+(+x.qty)+' stuks')).join('\n')||'Alles op voorraad';
 natP('WidgetBridge').setData({steep:st,stock:lw})}catch{}}
{const o=natStats;natStats=function(){o.apply(this,arguments);natWidgets()}}
{const o=natAct;natAct=function(a){if(a==='inv'){try{switchTab('inv')}catch{}return}return o.apply(this,arguments)}}

/* --- apk-kaart: extra onderdelen --- */
function apkExtra(){const cal=!!lsNum('vape_natcal',0);
 return`<div class="sub" style="margin-top:12px"><b>🔄 App-update</b></div><div class="sub" style="margin:4px 0">Je hebt v${esc(updCur())}. Tik om te zoeken naar een nieuwere apk en die meteen te installeren.</div><button class="b1" onclick="updManual()">🔄 Controleren en updaten</button>
 <div class="sub" style="margin-top:12px"><b>📆 Agenda</b></div><div class="sub" style="margin:4px 0">Zet "steep klaar" en je eigen alarmen als afspraak in de agenda van je telefoon.</div><div class="g2"><button class="${cal?'b2':'b1'}" onclick="${cal?'calOff()':'calEnable()'}">${cal?'📆 Uitzetten':'📆 Agenda koppelen'}</button>${cal?'<button class="b2" onclick="calSync(true)">Nu bijwerken</button>':'<span></span>'}</div>
 <div class="sub" style="margin-top:12px"><b>🖨️ Afdrukken en tekst uit foto's</b></div><div class="sub">Etiketten print je via het Android-afdrukmenu: elke printer of afdrukservice die je telefoon kent, ook als PDF. Tekst uit een foto lees je bij Etiket snelvuller en bij de webshop-import.</div>
 <div class="sub" style="margin-top:12px"><b>🧩 Extra widgets</b></div><div class="sub">Naast de snelknoppen-widget zijn er een Steep-widget (dagen te gaan) en een Voorraad-widget (bijna op).</div>`}
{const o=apkRender;apkRender=function(){o.apply(this,arguments);const el=$('apkBody');if(el)el.insertAdjacentHTML('beforeend',apkExtra())}}
{const o=apkInit;apkInit=function(){o.apply(this,arguments);try{natWidgets()}catch{}}}

/* --- niveau voorstellen in de fotometing --- */
function phAuto(){
 if(!ph.cv||ph.p.length<5)return toast('ℹ️ Zet eerst de referentie, de breedte van het flesje en het punt op de onderkant');
 const p=ph.p,A=p[2],B=p[3],bot=p[4],d=Math.hypot(B[0]-A[0],B[1]-A[1]);if(d<20)return toast('⚠️ De breedte van het flesje is te klein in beeld');
 const mx=(A[0]+B[0])/2,my=(A[1]+B[1])/2,ex=(B[0]-A[0])/d,ey=(B[1]-A[1])/d;let ux=-ey,uy=ex;if(uy>0){ux=-ux;uy=-uy}
 const t0=(bot[0]-mx)*ux+(bot[1]-my)*uy,sx=mx+ux*t0,sy=my+uy*t0,W=ph.cv.width,H=ph.cv.height,D=ph.cv.getContext('2d').getImageData(0,0,W,H).data,v=phVals();
 let N=0;while(true){const x=sx+ux*(N+1),y=sy+uy*(N+1);if(x<0||y<0||x>=W||y>=H)break;N++}
 let lim=d*3.6;const g=fmGeo&&fmGeo();if(v&&v.s&&g&&g.ok&&g.Mx>0)lim=(g.Mx/g.ar+g.B)/v.s*1.02;N=Math.min(N,Math.round(lim));
 const k=Math.max(3,Math.round(d*.04)),lo=Math.max(k+2,Math.round(d*.2)),hi=N-k-1;if(hi<=lo)return toast('⚠️ Te weinig beeld boven de onderkant om te zoeken');
 const L=[];for(let t=0;t<=N;t++){let s=0,c=0;for(let j=-6;j<=6;j++){const q=j*d*.045,x=Math.round(sx+ux*t+ex*q),y=Math.round(sy+uy*t+ey*q);if(x<0||y<0||x>=W||y>=H)continue;const i=(y*W+x)*4;s+=.299*D[i]+.587*D[i+1]+.114*D[i+2];c++}L.push(c?s/c:(L[t-1]||0))}
 const w=Math.max(1,Math.round(d*.015)),S=L.map((_,t)=>{let s=0,c=0;for(let j=-w;j<=w;j++){const q=L[t+j];if(q!=null){s+=q;c++}}return s/c});
 let best=-1,bv=0,sum=0,n=0;for(let t=lo;t<=hi;t++){const gr=Math.abs(S[t+k]-S[t-k]);sum+=gr;n++;if(gr>bv){bv=gr;best=t}}
 if(best<0||bv<4)return toast('ℹ️ Geen duidelijk niveau gevonden. Sleep het punt zelf naar het vloeistofniveau.');
 const conf=bv/Math.max(.1,sum/n),pt=[sx+ux*best,sy+uy*best];if(ph.p.length===5)ph.p.push(pt);else ph.p[5]=pt;phDraw();phCalc();
 toast(conf<2.2?'🤖 Voorstel gezet, maar niet zeker: controleer en sleep waar nodig':'🤖 Niveau voorgesteld: controleer en sleep waar nodig')}
/* ===== v5.30.0: herbouwen, drager per aroma, recept als bouwsteen, recept via link, import van andere formaten, synchroniseren ===== */
/* drager per aroma: eigen drager (PG/VG/water/alcohol) + verdunning meerekenen */
function aVg(n){const it=findInv(n);if(!it)return 0;const d=it.dil>0&&it.dil<100?it.dil/100:1;if(it.base==='VG')return 1;if(it.carrier==='VG')return d>=1?1:1-d;return 0}
function aW(n){const it=findInv(n);if(!it||it.base==='VG')return 0;const d=it.dil>0&&it.dil<100?it.dil/100:1;return(it.carrier==='H2O'||it.carrier==='ETOH'||it.carrier==='TRI')&&d<1?1-d:0}

/* 2. herbouwen: wat moet ik toevoegen aan wat ik al heb */
function rbSolve(p,T){const bm=RBB?Math.max(.1,RBB.mg):Math.max(.1,num('nicBaseMg',20)||20),bv=RBB?Math.min(100,Math.max(0,RBB.vg)):Math.min(100,Math.max(0,num('nicBaseVg')));
 const nic=(T*p.nT-p.V*p.n0)/bm,ar=(T*p.aT-p.V*p.a0)/100,vg=(T*p.vT-p.V*p.v0)/100-nic*bv/100,pg=T-p.V-nic-vg-ar;return{nic,ar,vg,pg,bm,bv}}
function rbOk(r){return r.nic>=-.005&&r.ar>=-.005&&r.vg>=-.005&&r.pg>=-.005}
function rbRun(){const el=$('rbOut');if(!el)return;
 const p={V:num('rbMl'),n0:num('rbNic'),v0:num('rbVg'),a0:num('rbAr'),nT:num('rbTNic'),vT:num('rbTVg'),aT:num('rbTAr')};let T=num('rbTMl');
 if(!(p.V>0))return el.innerHTML='<p class="note">Vul eerst in hoeveel liquid je nu hebt.</p>';
 if(!(T>0))T=p.V;
 let r=rbSolve(p,T),hint='';
 if(T<p.V-.001)hint='De eindinhoud is kleiner dan wat je hebt. Je kunt niets weghalen.';
 else if(!rbOk(r)){let f=0;const st=Math.max(.1,p.V/200);for(let t=Math.max(T,p.V);t<=p.V*40;t+=st){if(rbOk(rbSolve(p,t))){f=t;break}}
  hint=f?`Zo kan het niet. Het lukt vanaf een eindinhoud van <b>${f.toFixed(1)} ml</b> (dan moet je meer bijmaken).`:'Zo kan het niet, ook niet met een grotere eindinhoud. Je liquid heeft te veel nicotine of aroma voor dit doel, of de VG-verhouding klopt niet.'}
 const row=(l,v,s)=>`<div class="it"><div style="min-width:0"><b style="font-size:.86rem">${l}</b>${s?`<div class="sub">${s}</div>`:''}</div><b style="margin-left:auto">${Math.max(0,v).toFixed(2)} ml</b></div>`;
 const sum=Math.max(0,r.nic)+Math.max(0,r.ar)+Math.max(0,r.vg)+Math.max(0,r.pg);
 el.innerHTML=(hint?`<p class="note" style="color:var(--am)">${hint}</p>`:'')+row('Nicotineshot',r.nic,`${r.bm} mg/ml, ${r.bv}% VG (${RBB?'uit je voorraad: '+esc(RBB.name):'uit je calculator'})`)+row('Extra aroma',r.ar,'aangenomen: aroma op PG-basis')+row('VG',r.vg)+row('PG',r.pg)+
  `<div class="sub" style="margin-top:8px">Toevoegen: ${sum.toFixed(2)} ml bij je ${p.V} ml, samen ${(p.V+sum).toFixed(1)} ml.</div>`}
function rbFill(){const c=calc();$('rbTMl').value=c.ml;$('rbTNic').value=c.nic;$('rbTVg').value=c.vg;$('rbTAr').value=+c.flPct.toFixed(2);rbRun()}

/* 6. recept als bouwsteen */
function sbRender(){const s=$('sbSel');if(!s)return;const v=s.value;s.innerHTML=saved.map((r,i)=>(r.flavors||[]).some(f=>f.name&&+f.pct>0)?`<option value="${i}">${esc(r.name||'Recept')}</option>`:'').join('')||'<option value="">Geen opgeslagen recepten</option>';if(v&&[...s.options].some(o=>o.value===v))s.value=v;sbInfo()}
function sbInfo(){const s=$('sbSel'),el=$('sbInfo');if(!s||!el)return;const r=saved[+s.value];if(!r)return el.textContent='';const S=(r.flavors||[]).reduce((a,f)=>a+Math.max(0,+f.pct||0),0);el.textContent=`${(r.flavors||[]).filter(f=>f.name&&+f.pct>0).length} aroma's, samen ${S.toFixed(2)}%. Standaard voeg je het recept toe zoals het is.`;if(!$('sbPct').dataset.t)$('sbPct').value=+S.toFixed(2)}
function sbAdd(){const s=$('sbSel'),r=s&&saved[+s.value];if(!r)return toast('Kies eerst een opgeslagen recept');
 const fl=(r.flavors||[]).filter(f=>f.name&&+f.pct>0),S=fl.reduce((a,f)=>a+(+f.pct),0),sh=num('sbPct');if(!(sh>0)||!(S>0))return toast('Geef een percentage groter dan 0');
 const k=sh/S;fl.forEach(f=>{const q=+(f.pct*k).toFixed(3),e=flavors.find(x=>x.name===f.name);if(e)e.pct=+((+e.pct||0)+q).toFixed(3);else flavors.push({name:f.name,pct:q})});
 renderFlavors();calculate();toast(`🧱 ${r.name}: ${fl.length} aroma's toegevoegd (${sh}% van je recept)`)}

/* 17. recept via link */
function lkText(html){let doc;try{doc=new DOMParser().parseFromString(html,'text/html')}catch{return''}
 const title=((doc.querySelector('h1')||doc.querySelector('title')||{}).textContent||'').trim().replace(/\s+/g,' ');
 for(const sc of doc.querySelectorAll('script[type="application/ld+json"]')){try{const j=JSON.parse(sc.textContent),q=[j];let rec=null;while(q.length&&!rec){const o=q.shift();if(Array.isArray(o))q.push(...o);else if(o&&typeof o==='object'){const t=[].concat(o['@type']||[]);if(t.includes('Recipe')&&Array.isArray(o.recipeIngredient))rec=o;else if(o['@graph'])q.push(...[].concat(o['@graph']))}}
  if(rec&&rec.recipeIngredient.length>1)return(rec.name||title)+'\n'+rec.recipeIngredient.map(x=>String(x).trim()).join('\n')}catch{}}
 doc.querySelectorAll('script,style,noscript,svg,nav,header,footer,form,select,button').forEach(x=>x.remove());
 doc.querySelectorAll('tr').forEach(tr=>{const c=[...tr.children].map(x=>x.textContent.trim().replace(/\s+/g,' ')).filter(Boolean).join(' | ');tr.replaceWith(doc.createTextNode('\n'+c+'\n'))});
 doc.querySelectorAll('br,p,div,li,h1,h2,h3,h4,h5,h6,section,article,ul,ol').forEach(x=>x.append('\n'));
 let t=(doc.body?doc.body.textContent:'').replace(/ /g,' ').replace(/[ \t]+/g,' ').replace(/\n\s*\n+/g,'\n').trim();return(title?title+'\n':'')+t.slice(0,20000)}
async function lkGo(){const u=(($('lkUrl')||{}).value||'').trim();if(!/^https?:\/\//i.test(u))return toast('⚠️ Geef een link die met https:// begint');
 let html;try{toast('🌐 Pagina ophalen…');html=NAT.ok?await natGet(u):await(await fetch(u)).text()}catch(e){return toast(NAT.ok?'❌ Ophalen mislukt: '+natMsg(e).slice(0,60):'❌ De browser mag deze site niet ophalen. Gebruik de apk, of plak de tekst hieronder.')}
 const t=lkText(html);if(!t)return toast('❌ Geen tekst gevonden op die pagina');$('impIn').value=t;impGo();
 if(imp&&imp.rows.length)toast('✅ '+imp.rows.length+' aroma\'s herkend. Controleer het resultaat hieronder.');else toast('ℹ️ Geen recept herkend. Veel sites laden het recept pas in de browser: plak dan de tekst zelf.')}

/* 18. importeren uit andere formaten */
function fiCsv(t){const first=t.split('\n')[0]||'',d=[';','\t',','].map(c=>[c,first.split(c).length]).sort((a,b)=>b[1]-a[1])[0][0],rows=[];let row=[],cur='',q=false;
 for(let i=0;i<t.length;i++){const ch=t[i];if(q){if(ch==='"'){if(t[i+1]==='"'){cur+='"';i++}else q=false}else cur+=ch}else if(ch==='"')q=true;else if(ch===d){row.push(cur);cur=''}else if(ch==='\n'||ch==='\r'){if(ch==='\r'&&t[i+1]==='\n')i++;row.push(cur);cur='';if(row.some(x=>x.trim()))rows.push(row);row=[]}else cur+=ch}
 row.push(cur);if(row.some(x=>x.trim()))rows.push(row);return rows}
const fiN=v=>{const x=parseFloat(String(v||'').replace(',','.').replace(/[^\d.\-]/g,''));return isFinite(x)?x:null};
function fiJson(o){const out=[],PK=/^(pct|percent|percentage|perc|procent|dosage|dosering|share|%)$/i,NK=/^(name|naam|title|flavou?r|aroma|ingredient|product)$/i;
 const asRec=x=>{if(!x||typeof x!=='object'||Array.isArray(x))return null;
  for(const k of Object.keys(x)){if(!/^(flavou?rs?|ingredients?|aromas?|aromen|concentrates?|items|recipe)$/i.test(k)||!Array.isArray(x[k]))continue;
   const rows=x[k].map(i=>{if(!i||typeof i!=='object')return null;const nk=Object.keys(i).find(z=>NK.test(z)),pk=Object.keys(i).find(z=>PK.test(z));if(!nk||pk==null)return null;const v=i.vendor||i.brand||i.merk||i.manufacturer||'';const nm=String(i[nk]||'').trim();return nm?{name:(v&&!nm.toLowerCase().includes(String(v).toLowerCase())?v+' ':'')+nm,pct:fiN(i[pk])||0}:null}).filter(Boolean);
   if(rows.length){const g=(...ks)=>{for(const z of ks){const kk=Object.keys(x).find(y=>y.toLowerCase()===z);if(kk!=null&&fiN(x[kk])!=null)return fiN(x[kk])}return null};return{name:String(x.name||x.title||x.recipeName||x.naam||'Geïmporteerd recept'),mg:g('nicotine','nic','mg','targetnic','nicotinemg'),vg:g('vg','targetvg','vgpct'),rows}}}return null};
 const walk=(x,dep)=>{if(dep>5||x==null)return;if(Array.isArray(x)){x.forEach(i=>{const r=asRec(i);if(r)out.push(r);else walk(i,dep+1)})}else if(typeof x==='object'){const r=asRec(x);if(r)out.push(r);else Object.values(x).forEach(v=>walk(v,dep+1))}};walk(o,0);return out}
function fiTable(t,fname){const rows=fiCsv(t);if(rows.length<2)return{rec:[],stock:[]};const H=rows[0].map(h=>h.trim().toLowerCase()),ix=re=>H.findIndex(h=>re.test(h)),
 cR=ix(/^(recipe|recept|liquid|mix|juice)(\s*name|naam)?$/),cN=ix(/^(flavou?rs?|aroma'?s?|ingredi[eë]nt|name|naam|product|item)$/),cV=ix(/^(vendor|brand|merk|manufacturer|supplier|leverancier)$/),cP=ix(/^(%|pct|percent(age)?|perc|procent|dosage|dosering|use(\s*rate)?|gebruik)/),
 cS=ix(/^(sg|density|gravity|specific gravity|dichtheid)/),cC=ix(/^(price|prijs|cost|kost)/),cM=ix(/^(stock|voorraad|ml|amount|qty|quantity|inhoud|hoeveelheid)$/),cNic=ix(/^(nic|nicotine|mg)/),cVg=ix(/^vg/);
 if(cN<0)return{rec:[],stock:[]};const body=rows.slice(1),stockMode=cR<0&&(cV>=0||cS>=0||cC>=0||cM>=0)&&cP<0||cR<0&&cP<0;
 if(stockMode)return{rec:[],stock:body.map(r=>({name:(r[cN]||'').trim(),vendor:cV>=0?(r[cV]||'').trim():'',sg:cS>=0?fiN(r[cS]):null,price:cC>=0?fiN(r[cC]):null,ml:cM>=0?fiN(r[cM]):null})).filter(x=>x.name)};
 const g={};body.forEach(r=>{const nm=(r[cN]||'').trim();if(!nm)return;const rn=cR>=0?(r[cR]||'').trim()||'Geïmporteerd recept':(fname||'Geïmporteerd recept');const x=g[rn]||(g[rn]={name:rn,mg:null,vg:null,rows:[]});x.rows.push({name:(cV>=0&&r[cV]&&!nm.toLowerCase().includes(r[cV].trim().toLowerCase())?r[cV].trim()+' ':'')+nm,pct:cP>=0?fiN(r[cP])||0:0});if(cNic>=0&&x.mg==null)x.mg=fiN(r[cNic]);if(cVg>=0&&x.vg==null)x.vg=fiN(r[cVg])});
 return{rec:Object.values(g),stock:[]}}
let fiList=[];
function fiOne(i){const r=fiList[i];if(!r)return;$('impIn').value=r.rows.map(x=>x.name+' | '+x.pct).join('\n');imp=impParse($('impIn').value);imp.name=r.name;if(r.mg!=null)imp.mg=r.mg;if(r.vg!=null)imp.vg=r.vg;imp.meta=null;imp.keep=false;impShow();toast('📥 '+r.name+' staat klaar. Kies hieronder wat je ermee wilt doen.')}
function fiAll(){if(!fiList.length)return;undoPush('Recepten geïmporteerd');let n=0;fiList.forEach(r=>{imp=impParse(r.rows.map(x=>x.name+' | '+x.pct).join('\n'));imp.name=r.name;if(r.mg!=null)imp.mg=r.mg;if(r.vg!=null)imp.vg=r.vg;imp.meta=null;imp.keep=false;if(imp.rows.length){impApply('save');n++}});fiList=[];fiShow();toast('💾 '+n+' recepten opgeslagen')}
function fiShow(){const el=$('fiOut');if(!el)return;if(!fiList.length){el.innerHTML='';return}
 el.innerHTML=`<div class="sub" style="margin:8px 0">${fiList.length} recept${fiList.length>1?'ten':''} gevonden</div>`+fiList.slice(0,40).map((r,i)=>`<div class="it"><div style="min-width:0"><b style="font-size:.86rem">${esc(r.name)}</b><div class="sub">${r.rows.length} aroma's${r.mg!=null?' · '+r.mg+' mg':''}${r.vg!=null?' · '+r.vg+'% VG':''}</div></div><button class="b2 sm" style="margin-left:auto" onclick="fiOne(${i})">Bekijk</button></div>`).join('')+(fiList.length>1?`<button class="b1" style="margin-top:8px;width:100%" onclick="fiAll()">💾 Alles opslaan als recepten</button>`:'')}
function fiStock(L){undoPush('Aroma\'s ingelezen');let add=0,skip=0;L.forEach(x=>{const nm=x.vendor?x.vendor+' - '+x.name:x.name,k=akey(nm);if(inventory.some(i=>akey(i.name)===k)){skip++;return}const it={id:Date.now()+add+Math.floor(Math.random()*1000),name:nm,ml:x.ml>0?x.ml:0,size:0,price:x.price>0?x.price:0};if(x.sg>.8&&x.sg<1.6)it.d=x.sg;if(!(x.ml>0))it.wish=true;inventory.push(it);add++});
 store('vape_inv_master',inventory);renderInventory();renderFlavors();toast(`➕ ${add} aroma's toegevoegd${skip?', '+skip+' stonden al in je lijst':''}`)}
async function fiPick(e){const f=e.target.files[0];e.target.value='';if(!f)return;let t;try{t=await f.text()}catch{return toast('❌ Bestand lezen mislukt')}
 t=t.replace(/^﻿/,'');let rec=[],stock=[];const base=f.name.replace(/\.[^.]+$/,'');
 try{if(/^\s*[\[{]/.test(t))rec=fiJson(JSON.parse(t));else{const r=fiTable(t,base);rec=r.rec;stock=r.stock}}catch(er){return toast('❌ Dit bestand is geen geldige JSON of CSV')}
 if(stock.length){fiList=[];fiShow();return fiStock(stock)}
 rec=rec.filter(r=>r.rows.length);if(!rec.length)return toast('ℹ️ Geen recepten of aroma\'s herkend. Ik begrijp JSON met een lijst aroma\'s per recept, en CSV met kolommen voor naam en percentage (of naam, merk, prijs en dichtheid voor je voorraad).');
 fiList=rec;fiShow();if(rec.length===1)fiOne(0)}

/* 20. synchroniseren tussen toestellen: samenvoegen op id */
const SY_PFX='eliquid-sync-';
function syDev(){let d='';try{d=localStorage.getItem('vape_devid')||''}catch{}if(!d){d=Math.random().toString(36).slice(2,8);try{localStorage.setItem('vape_devid',d)}catch{}}return d}
function syColl(){return[['inventory',()=>inventory,v=>{inventory=v},'vape_inv_master'],['steepBatches',()=>steep,v=>{steep=v},'vape_steep_master'],['savedRecipes',()=>saved,v=>{saved=v},'vape_saved_recipes'],['mixLog',()=>log,v=>{log=v},'vape_log'],['liquids',()=>liquids,v=>{liquids=v},'vape_liquids'],['bases',()=>bases,v=>{bases=v},'vape_bases'],['bottles',()=>bottles,v=>{bottles=v},'vape_bottles'],['devices',()=>devs,v=>{devs=v},'vape_devs'],['podinv',()=>podinv,v=>{podinv=v},'vape_podinv'],['gear',()=>gear,v=>{gear=v},'vape_gear'],['setups',()=>setups,v=>{setups=v},'vape_setups'],['disp',()=>disp,v=>{disp=v},'vape_disp'],['dispu',()=>dispu,v=>{dispu=v},'vape_dispu']]}
function syMerge(d){let added=0,conf=0;if(!d||typeof d!=='object')return{added,conf};const key=x=>x&&x.id!=null?'i'+x.id:'j'+JSON.stringify(x);
 syColl().forEach(([k,get,set,sk])=>{const inc=d[k];if(!Array.isArray(inc))return;const cur=get(),m=new Map(cur.map(x=>[key(x),x]));let ch=false;
  inc.forEach(x=>{if(!x||typeof x!=='object')return;const kk=key(x),o=m.get(kk);if(!o){cur.push(x);m.set(kk,x);added++;ch=true}else if(JSON.stringify(o)!==JSON.stringify(x))conf++});
  if(ch){set(cur);store(sk,cur)}});
 if(added){try{blend=blend.filter(x=>liq(x.id))}catch{}[renderFlavors,renderInventory,renderSteep,renderSaved,renderLiquids,renderBlend,renderBottle,renderBases,renderLog,renderDev,calculate].forEach(f=>{try{f()}catch{}})}
 return{added,conf}}
function syFile(e){const f=e.target.files[0];e.target.value='';if(!f)return;const r=new FileReader();r.onload=()=>{let d;try{d=JSON.parse(r.result)}catch{return toast('❌ Dit is geen geldig back-upbestand')}
 if(!syColl().some(c=>Array.isArray(d[c[0]])))return toast('❌ Dit lijkt geen back-up van E-Liquid Lab');undoPush('Samengevoegd met back-up');const m=syMerge(d);toast(`🔀 ${m.added} nieuwe items toegevoegd${m.conf?', '+m.conf+' verschilden en bleven zoals ze waren':''}`)};r.readAsText(f)}
let syBusy=false;
async function syRun(quiet){if(syBusy)return;if(!NAT.ok)return quiet||toast('ℹ️ Automatisch synchroniseren werkt alleen in de apk. Gebruik hier "Samenvoegen met een back-upbestand".');
 const s=load('vape_natbk',{});if(!s.on)return quiet||toast('⚠️ Kies eerst een map bij "Automatische back-up".');syBusy=true;
 try{const me=SY_PFX+syDev()+'.json',P=natP('FolderBackup');let r={files:[]};try{r=await P.readAll({prefix:SY_PFX})}catch(e){if(!quiet)toast('ℹ️ Andere toestellen lezen lukt nog niet: '+natMsg(e).slice(0,50))}
  let a=0,c=0,n=0;const files=(r&&r.files)||[];if(files.length)undoPush('Gesynchroniseerd');
  for(const f of files){if(f.name===me)continue;try{const m=syMerge(JSON.parse(f.data));a+=m.added;c+=m.conf;n++}catch{}}
  await P.write({name:me,data:await natBackupText(),keep:14});store('vape_synct',Date.now());
  if(!quiet)toast(`🔄 Klaar: ${n} ander${n===1?' toestel':'e toestellen'} gelezen, ${a} nieuwe items${c?', '+c+' verschillen (lokaal blijft staan)':''}`)}
 catch(e){if(!quiet)toast('❌ Synchroniseren mislukt: '+natMsg(e).slice(0,70))}syBusy=false;syRender()}
function syRender(){const el=$('syBox');if(!el)return;const t=load('vape_synct',0),on=!!load('vape_sync',0),bk=load('vape_natbk',{});
 el.innerHTML=`<p class="note" style="margin:0 0 8px">Handig als je de app op twee toestellen gebruikt, bijvoorbeeld telefoon en tablet. Elk toestel zet zijn gegevens in dezelfde map (bijvoorbeeld in Google Drive) en neemt wat het andere toestel erbij heeft over. Nieuwe aroma's, recepten en logs komen er zo bij. <b>Verwijderen en wijzigen worden niet doorgegeven</b>: als dezelfde regel op beide toestellen anders is, blijft die van dit toestel staan.</p>`+
 `<div class="sub" style="margin-bottom:8px">${NAT.ok?(bk.on?'📁 Map: '+esc(bk.name||'gekozen'):'⚠️ Kies eerst een map bij "Automatische back-up".'):'📱 Automatische synchronisatie werkt alleen in de apk.'}${t?' · laatst: '+new Date(t).toLocaleString('nl-BE'):''}</div>`+
 `<button class="b1" style="width:100%" onclick="syRun()">🔄 Nu synchroniseren</button>`+
 `<label style="display:flex;gap:8px;align-items:center;margin:10px 0"><input type="checkbox" ${on?'checked':''} onchange="store('vape_sync',this.checked?1:0)" style="width:22px;height:22px"> Automatisch bij het openen (max. 1× per uur)</label>`+
 `<div class="fg"><label>Samenvoegen met een back-upbestand</label><input type="file" accept=".json" onchange="syFile(event)"></div>`}
{const o=R.bkp;R.bkp=function(){o.apply(this,arguments);try{syRender()}catch{}}}
{const o=renderSaved;renderSaved=function(){o.apply(this,arguments);try{sbRender()}catch{}}}
setTimeout(()=>{try{sbRender();syRender();rbRun()}catch{}},800);
setTimeout(()=>{try{if(NAT.ok&&load('vape_sync',0)&&Date.now()-load('vape_synct',0)>36e5)syRun(true)}catch{}},7000);

/* ===== v5.4: tabbladen, short-/longfills, import-metadata ===== */
var TAB_ALIAS={steep:['liq','steep'],fles:['calc','fles'],label:['saved','label'],correct:['calc','correct'],backup:['bkp',''],settings:['bkp',''],gear:['inv','gear'],suggest:['insights','ideas'],dash:['insights','stats']},liqSecCur='liq',recMeta=null,metaOpen=-1,sfKind='short',GRP={},BACK='calc';
/* secties per tab: elke tab bestaat uit groepen (data-g); één groep is zichtbaar, de rest wordt pas bij openen opgebouwd */
function grpList(p){const e=$('tab-'+p);try{return JSON.parse(e.dataset.grps||'[]')}catch{return[]}}
function grpSet(p,g,noRender){const pane=$('tab-'+p);if(!pane)return;const gs=grpList(p);if(!gs.length)return;if(!gs.some(x=>x[0]===g))g=gs[0][0];GRP[p]=g;
 pane.querySelectorAll(':scope>.grp').forEach(e=>e.classList.toggle('off',e.dataset.g!==g));
 let bar=pane.querySelector(':scope>.secbar');
 if(gs.length>1){if(!bar){bar=document.createElement('div');bar.className='secbar chips';pane.prepend(bar)}bar.innerHTML=gs.map(([k,l])=>`<span class="chip${k===g?' on':''}" onclick="grpSet('${p}','${k}')">${l}</span>`).join('')}
 if(p==='liq')liqSecCur=g;if(!noRender)grpRender(p,g)}
function grpRender(p,g){const f=(GH[p]||{})[g]||RO[p];if(f)f()}
function liqSec(sec,noRender){if(sec==='fles')return switchTab('fles');grpSet('liq',sec==='steep'?'steep':'liq',noRender)}
function switchTab(id,keep){
 const al=TAB_ALIAS[id];let g=null;if(al){id=al[0];g=al[1]||null}
 const cur=(document.querySelector('.pane.on')||{}).id;if(id==='bkp'&&cur&&cur!=='tab-bkp')BACK=cur.slice(4);
 document.querySelectorAll('.pane').forEach(p=>p.classList.toggle('on',p.id==='tab-'+id));
 document.querySelectorAll('#nav button').forEach(b=>b.classList.toggle('on',b.dataset.tab===id));
 const sb=$('stBtn');if(sb)sb.classList.toggle('on',id==='bkp');
 if(id==='bkp')RO.bkp();else{const gs=grpList(id);grpSet(id,g||(keep&&GRP[id])||(gs[0]&&gs[0][0]))}
 scrollTo({top:0,behavior:'smooth'})}
function stToggle(){const on=$('tab-bkp').classList.contains('on');switchTab(on?(BACK||'calc'):'bkp',1)}
/* ===== v6.0.0: zes tabs, secties, instellingen, inklapbare kaarten ===== */
const RO=Object.assign({},R);
const GH={calc:{calc:()=>RO.calc(),correct:()=>{RO.correct();try{sfCalc()}catch{}},fles:()=>RO.fles(),import:()=>{try{fiShow()}catch{}}},
 saved:{saved:()=>RO.saved(),label:()=>{RO.saved();RO.label()},share:()=>RO.saved()},
 inv:{aroma:()=>RO.inv(),buy:()=>RO.inv(),manage:()=>RO.inv(),gear:()=>RO.gear()},
 liq:{liq:()=>RO.liq(),steep:()=>RO.steep()},
 today:{today:()=>RO.today()},
 insights:{ideas:()=>RO.suggest(),assist:()=>RO.suggest(),stats:()=>{RO.dash();try{mtRender();hmRender()}catch{}},taste:()=>RO.dash()}};
['calc','saved','inv','liq','today'].forEach(p=>{R[p]=()=>grpRender(p,GRP[p])});
R.insights=()=>grpRender('insights',GRP.insights);
['calc','saved','inv','liq','today','insights'].forEach(p=>{const gs=grpList(p);grpSet(p,gs[0][0],1)});
/* inklapbare kaarten: tik op de titel; de keuze wordt onthouden */
const CL=new Set(load('vape_cardcl',[]));
const clKey=c=>c.id||('t:'+((c.querySelector('.ct')||{}).textContent||'').trim());
document.querySelectorAll('.card').forEach(c=>{if(CL.has(clKey(c)))c.classList.add('cl')});
document.addEventListener('click',e=>{const t=e.target.closest&&e.target.closest('.ch>.ct');if(!t)return;const c=t.closest('.card');if(!c||c.firstElementChild!==t.parentElement)return;
 const k=clKey(c);c.classList.toggle('cl');if(c.classList.contains('cl'))CL.add(k);else CL.delete(k);try{store('vape_cardcl',[...CL])}catch{}});
/* lange uitleg achter een ℹ️ */
document.querySelectorAll('.card>.ch+p.note').forEach(p=>{const tx=p.textContent||'';if(tx.length<90||/⚠/.test(tx))return;const ch=p.previousElementSibling;p.classList.add('nth');
 const b=document.createElement('button');b.className='inf';b.type='button';b.textContent='ℹ️';b.setAttribute('aria-label','Uitleg tonen of verbergen');b.onclick=ev=>{ev.stopPropagation();p.classList.toggle('on')};ch.append(b)});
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
function exportBackup(){markBackup();outFile(`vape_lab_backup_${bkStamp()}.json`,new Blob([JSON.stringify({...rpObj(),exportDate:new Date().toISOString()},null,2)],{type:'application/json'}))}
function importBackup(e){const f=e.target.files[0];if(!f)return;const r=new FileReader();r.onload=()=>{try{const d=JSON.parse(r.result);['inventory','steepBatches','savedRecipes','mixLog','bases','liquids','bottles','devices','podinv','gear','setups','disp','dispu','meas'].forEach(k=>{if(Array.isArray(d[k]))d[k]=d[k].filter(x=>x&&typeof x==='object')});if(Array.isArray(d.liquids))d.liquids=d.liquids.map(l=>({name:'Liquid',ml:0,nic:0,vg:50,nt:'freebase',...l,flavors:Array.isArray(l.flavors)?l.flavors:[]}));undoPush('Backup geïmporteerd');if(Array.isArray(d.inventory))inventory=d.inventory;if(Array.isArray(d.steepBatches))steep=d.steepBatches;if(Array.isArray(d.savedRecipes))saved=d.savedRecipes;if(d.badges&&typeof d.badges==='object'){Object.assign(badgeSt,d.badges);store('vape_badges',badgeSt)}if(d.counters&&typeof d.counters==='object'){Object.assign(cnt,d.counters);store('vape_cnt',cnt)}if(Array.isArray(d.meas)){meas.length=0;meas.push(...d.meas);store('vape_meas',meas)}if(Array.isArray(d.devices)){devs=d.devices;store('vape_devs',devs);renderDev()}if(Array.isArray(d.podinv)){podinv=d.podinv;store('vape_podinv',podinv)}if(Array.isArray(d.gear)){gear=d.gear;gzMig();store('vape_gear',gear)}if(Array.isArray(d.setups)){setups=d.setups;store('vape_setups',setups)}if(Array.isArray(d.disp)){disp=d.disp;store('vape_disp',disp)}if(Array.isArray(d.dispu)){dispu=d.dispu;store('vape_dispu',dispu)}if(Array.isArray(d.bottles)){bottles=d.bottles;store('vape_bottles',bottles);renderBottle()}if(Array.isArray(d.liquids)){liquids=d.liquids;store('vape_liquids',liquids);renderLiquids();renderBlend()}if(Array.isArray(d.bases)){bases=d.bases;store('vape_bases',bases);renderBases()}if(d.prices){Object.assign(price,d.prices);store('vape_prices',price);initCfg()}if(Array.isArray(d.mixLog)){log=d.mixLog;store('vape_log',log);renderLog()}let rs=false;if(d.settings&&typeof d.settings==='object')rs=restoreSettings(d.settings);if(d.ls&&lsRestore(d.ls)>0)rs=true;store('vape_saved_recipes',saved);renderInventory();renderSteep();renderSaved();renderFlavors();toast('✅ Backup geïmporteerd'+(rs?' · instellingen worden herladen':''));if(rs)setTimeout(()=>location.reload(),1200)}catch{toast('❌ Ongeldig JSON-bestand')}};r.readAsText(f)}

renderFlavors();renderInventory();renderSteep();renderSaved();renderSuggestions();try{navigator.storage?.persist?.()}catch{}renderLiquids();renderBlend();renderBottle();renderBases();calcCorrection();initCfg();renderLog();checkBadges(true);drawRadar();renderMtl();renderCalcBottle();renderUse();
/* ===== v6.2.0: recept-check, flestype bij verbruik volgen, herstelpunten */
var CHK_DEF={fruit:10,romig:6,bakkerij:6,zoet:3,fris:3,tabak:12,drank:8},CHK_ADD={zoetstof:1.5,koeling:1,versterker:.7};
function chkLim(name){const L=findInv(name);
 if(L&&+L.max>0)return{v:+L.max,s:'max',L};
 if(L&&+L.rec>0)return{v:+L.rec*1.5,s:'rec',L};
 let v=10;if(L&&L.kind==='add'&&CHK_ADD[L.addType])v=CHK_ADD[L.addType];else{const w=catOf(name);if(w){let b=null;for(const c in w)if(b===null||w[c]>w[b])b=c;if(CHK_DEF[b])v=CHK_DEF[b]}}
 return{v,s:'std',L}}
function recCheck(r,live){const o=[],E=(l,t)=>o.push({l,t}),F=v=>(+v).toFixed(1).replace(/\.0$/,'');
 const ml=+r.targetMl,nic=+r.targetNic,vg=+r.targetVg,fl=(r.flavors||[]).filter(f=>f&&(f.name||+f.pct));
 if(!live&&!(ml>0))E('w','Volume ontbreekt of is 0 ml.');
 if(!live&&(isNaN(nic)||nic<0))E('e','Nicotinesterkte ontbreekt of is negatief.');
 if(!live&&nic>20)E('e','Nicotine '+F(nic)+' mg/ml ligt boven de EU-limiet van 20 mg/ml.');
 else if(nic>12&&nic<=20&&r.nicType!=='salts')E('w','Freebase met '+F(nic)+' mg/ml: kan scherp zijn in de keel.');
 if(!live&&(vg<0||vg>100))E('e','VG '+F(vg)+'% ligt buiten 0 tot 100.');
 else if(vg>=90)E('w','Zeer hoge VG ('+F(vg)+'%): erg dik, kan gorgelen en je coil sneller vervuilen.');
 else if(vg>=0&&vg<=20)E('w','Zeer lage VG ('+F(vg)+'%): erg dun, kan lekken en geeft weinig damp.');
 const tot=fl.reduce((a,f)=>a+(+f.pct>0?+f.pct:0),0);
 if(!live){if(tot>30)E('e','Totaal aroma '+F(tot)+'%: extreem hoog.');else if(tot>20)E('w','Totaal aroma '+F(tot)+'%: erg hoog.')}
 const seen=new Set();
 fl.forEach(f=>{const name=String(f.name||'').trim(),pct=+f.pct,key=name.toLowerCase();
  if(!name){if(pct>0)E('w','Aroma zonder naam ('+F(pct)+'%).');return}
  if(isNaN(pct)||pct<0){E('e',esc(name)+': ongeldig percentage.');return}
  if(!live&&!(pct>0))E('w',esc(name)+': geen percentage ingevuld.');
  if(seen.has(key))E('w',esc(name)+' staat twee keer in het recept.');seen.add(key);
  if(!(pct>0))return;const q=chkLim(name);
  if(q.s==='max'){if(!live&&pct>q.v)E('e',esc(name)+': '+F(pct)+'% ligt boven je maximum van '+F(q.v)+'%.')}
  else if(q.s==='rec'){if(!live&&pct>q.v)E('w',esc(name)+': '+F(pct)+'% is ruim boven het aanbevolen '+F(q.L.rec)+'%.')}
  else if(pct>q.v*1.5)E('e',esc(name)+': '+F(pct)+'% is zeer hoog voor dit type (standaardgrens '+F(q.v)+'%, geen maximum in je bibliotheek).');
  else if(pct>q.v)E('w',esc(name)+': '+F(pct)+'% is hoog voor dit type (standaardgrens '+F(q.v)+'%, geen maximum in je bibliotheek).')});
 if(!live&&fl.length){try{comboWarn(fl.map(f=>({name:f.name,pct:f.pct}))).forEach(s=>{if(!/Totaal aroma/.test(s))E('w',String(s).replace(/^[^\wÀ-ÿ(]+/,''))})}catch{}}
 return o}
function rcRun(){const rows=[];let n=0;const add=(src,name,list,open)=>{n++;if(list.length)rows.push({src,name,list,open})};
 saved.forEach((r,i)=>add('Recept',r.name,recCheck(r),'loadSaved('+i+')'));
 const sig=r=>String(r.name)+'|'+(r.flavors||[]).map(f=>f.name+':'+f.pct).join(','),seen=new Set(saved.map(sig));
 log.forEach(e=>{const r=e&&e.r;if(!r||!r.flavors)return;const s=sig(r);if(seen.has(s))return;seen.add(s);add('Mixlog',r.name,recCheck(r),'')});
 liquids.forEach(l=>add('Liquid',l.name,recCheck({targetMl:1,targetNic:l.nic,targetVg:l.vg,nicType:l.nt,flavors:[]}),''));
 const bad=rows.reduce((a,x)=>a+x.list.length,0);
 $('rcOut').innerHTML='<div class="sub"><b>'+n+' gecontroleerd · '+rows.length+' met opmerkingen ('+bad+' meldingen)</b></div>'+(rows.length?rows.slice(0,80).map(x=>'<div class="it" style="display:block;margin-top:8px"><b style="font-size:.86rem">'+esc(x.name)+'</b> <span class="sub">'+x.src+'</span>'+x.list.map(y=>'<div class="sub" style="margin-top:3px">'+(y.l==='e'?'⛔':'⚠️')+' '+y.t+'</div>').join('')+(x.open?'<button class="b2 sm" style="margin-top:6px" onclick="'+x.open+'">Openen</button>':'')+'</div>').join('')+(rows.length>80?'<div class="sub" style="margin-top:8px">… en nog '+(rows.length-80)+' meer.</div>':''):'<div class="sub" style="margin-top:6px">✅ Geen afwijkingen gevonden.</div>')}
/* verbruik volgen: flestype */
function lvBtList(){return CGP.map(p=>({k:p[0],n:p[1],C:Math.PI*p[2],W:p[4],B:4,Mx:p[3]})).concat(bottles.map(b=>({k:'b'+b.id,n:b.name,C:+b.C||0,W:+b.W||0,B:+b.B||0,Mx:+b.Mx||0})))}
function lvBtFill(){const s=$('lvBt');if(!s)return;const cur=s.value,L=lvBtList();s.innerHTML='<option value="">Eigen maat (handmatig)</option>'+L.map(b=>'<option value="'+b.k+'">'+esc(b.n)+'</option>').join('');s.value=cur&&L.some(b=>b.k===cur)?cur:''}
function lvBt(){const s=$('lvBt');if(!s||!s.value)return;const b=lvBtList().find(x=>x.k===s.value);if(!b)return;const ri=b.C/(2*Math.PI)-b.W;
 if(!(ri>0)){toast('⚠️ Van dit flesje ontbreekt de diameter. Vul die in bij Mixen › Fles meten.');return}
 let cap=parseFloat($('lvCap').value);if(!(cap>0)){cap=b.Mx;$('lvCap').value=cap||''}
 if(!(cap>0)){toast('⚠️ Vul de inhoud van de fles in (ml).');return}
 if(b.Mx>0&&cap>b.Mx*1.001)toast('⚠️ '+cap+' ml is meer dan het maximum van dit flesje ('+b.Mx+' ml).');
 $('lvHf').value=(cap/(Math.PI*ri*ri/1000)+b.B).toFixed(1)}
/* herstelpunten: laatste 5 toestanden, bewaard in IndexedDB */
var RP={db:null,N:5,last:0,gap:5e3,arm:0};
var LS_SKIP=/^vape_(devid|lastbackup|natbk|natids|ntsent|ntfinit|sync|synct|btp|bksnooze|vers|natcal)$/,LS_DONE=/^vape_(inv_master|steep_master|saved_recipes|log|prices|bases|liquids|bottles|devs|podinv|gear|setups|disp|dispu|meas|badges|cnt)$/;
function bkStamp(){const d=new Date(),z=n=>String(n).padStart(2,'0');return d.getFullYear()+'-'+z(d.getMonth()+1)+'-'+z(d.getDate())+'_'+z(d.getHours())+'-'+z(d.getMinutes())+'-'+z(d.getSeconds())}
function lsAll(){const o={};try{for(let i=0;i<localStorage.length;i++){const k=localStorage.key(i);if(k&&k.indexOf('vape_')===0&&!LS_SKIP.test(k)){let v=localStorage.getItem(k);if(k==='vape_cfg'){try{const c=JSON.parse(v);c.key='';c.ok=false;v=JSON.stringify(c)}catch{}}o[k]=v}}}catch{}return o}
function lsRestore(s){let n=0;if(!s||typeof s!=='object')return 0;Object.keys(s).forEach(k=>{if(k.indexOf('vape_')!==0||LS_SKIP.test(k)||LS_DONE.test(k)||typeof s[k]!=='string')return;if(k==='vape_cfg'){try{const c=JSON.parse(s[k]),cur=load('vape_cfg',{});c.key=cur.key||'';c.ok=!!cur.ok;s[k]=JSON.stringify(c)}catch{}}try{localStorage.setItem(k,s[k]);n++}catch{}});return n}
function rpObj(){return{inventory,steepBatches:steep,savedRecipes:saved,mixLog:log,prices:price,bases,liquids,bottles,devices:devs,podinv,gear,setups,disp,dispu,settings:backupSettings(),badges:badgeSt,counters:cnt,meas,ls:lsAll(),version:'6.4'}}
function rpDb(){return new Promise((res,rej)=>{if(RP.db)return res(RP.db);try{const q=indexedDB.open('eliquid_rp',1);q.onupgradeneeded=()=>q.result.createObjectStore('p',{keyPath:'id'});q.onsuccess=()=>{RP.db=q.result;res(RP.db)};q.onerror=()=>rej(q.error)}catch(e){rej(e)}})}
function rpAll(){return rpDb().then(db=>new Promise((res,rej)=>{const r=db.transaction('p').objectStore('p').getAll();r.onsuccess=()=>res(r.result.sort((a,b)=>b.t-a.t));r.onerror=()=>rej(r.error)}))}
async function rpSnap(label,force,gap){try{const now=Date.now();if(!force&&now-RP.last<(gap||RP.gap))return;const o=rpObj(),json=JSON.stringify(o),all=await rpAll();if(all[0]&&all[0].json===json){if(force&&label==='Handmatig')toast('ℹ️ Geen wijzigingen sinds het laatste herstelpunt');return}RP.last=now;
 const db=await rpDb();await new Promise((res,rej)=>{const tx=db.transaction('p','readwrite'),s=tx.objectStore('p');let id=now;while(all.some(x=>x.id===id))id++;s.put({id,t:now,label:String(label||'Herstelpunt'),json,n:{r:(o.savedRecipes||[]).length,a:(o.inventory||[]).length,l:(o.liquids||[]).length}});all.slice(RP.N-1).forEach(x=>s.delete(x.id));tx.oncomplete=res;tx.onerror=()=>rej(tx.error)});rpRender()}catch{}}
async function rpRender(){const el=$('rpList');if(!el)return;try{const all=await rpAll();el.innerHTML=all.length?all.map(p=>'<div class="it" style="display:flex;gap:8px;align-items:center"><div style="flex:1;min-width:0"><b style="font-size:.84rem">'+new Date(p.t).toLocaleString('nl-BE',{day:'numeric',month:'short',hour:'2-digit',minute:'2-digit'})+'</b><div class="sub">'+esc(p.label)+' · '+p.n.r+' recepten · '+p.n.a+' aroma\'s · '+p.n.l+' liquids</div></div><button class="b2 sm" onclick="rpRestore('+p.id+')">'+(RP.arm===p.id?'Zeker? Tik nogmaals':'↩️ Terugzetten')+'</button></div>').join(''):'<div class="sub">Nog geen herstelpunten. Ze worden vanzelf gemaakt voordat je iets wijzigt.</div>'}catch{el.innerHTML='<div class="sub">Herstelpunten zijn niet beschikbaar in deze browser.</div>'}}
async function rpRestore(id){if(RP.arm!==id){RP.arm=id;rpRender();setTimeout(()=>{if(RP.arm===id){RP.arm=0;rpRender()}},5000);return}RP.arm=0;
 try{const p=(await rpAll()).find(x=>x.id===id);if(!p)return;importBackup({target:{files:[new File([p.json],'herstelpunt.json',{type:'application/json'})]}});setTimeout(rpRender,900)}catch(e){toast('❌ '+String(e&&e.message||e).slice(0,70))}}
setTimeout(()=>rpSnap('Bij het openen',false,6e4),5000);
document.addEventListener('visibilitychange',()=>{if(document.hidden)rpSnap('Bij het sluiten',false,3e4)});
(function(){const b=RO&&RO.bkp;if(b)RO.bkp=function(){const r=b.apply(this,arguments);rpRender();return r}})();

/* ===== v6.2.1: database in de app bewerken */
var DBE={labels:{inventory:'Aroma\'s (voorraad)',steepBatches:'Steep-batches',savedRecipes:'Recepten',mixLog:'Mixlog',prices:'Prijzen',bases:'Basisvoorraad',liquids:'Liquids',bottles:'Flestypes',devices:'Apparaten',podinv:'Pods',gear:'Materiaal',setups:'Setups',disp:'Wegwerpapparaten',dispu:'Gebruik wegwerp',settings:'Instellingen',badges:'Prestaties',counters:'Tellers',meas:'Metingen'}};
function dbEdOpen(){let o=$('dbEd');if(!o){o=document.createElement('div');o.id='dbEd';o.style.cssText='position:fixed;inset:0;z-index:95;background:rgba(0,0,0,.65);display:none;align-items:center;justify-content:center;padding:10px';
 o.innerHTML='<div class="card" style="width:min(760px,100%);max-height:100%;display:flex;flex-direction:column;gap:8px;overflow:hidden;margin:0"><div class="ch"><span class="ct">🗄️ Database bewerken</span><button class="x" aria-label="Sluiten" onclick="dbEdClose()" style="background:none;border:0;color:var(--tx);font-size:20px;cursor:pointer">✕</button></div><div class="g2"><div class="fg"><label>Onderdeel</label><select id="dbEdSec" onchange="dbEdLoad()"></select></div><div class="fg"><label>&nbsp;</label><span class="sub" id="dbEdSt"></span></div></div><textarea id="dbEdTx" spellcheck="false" autocapitalize="off" autocomplete="off" oninput="dbEdCheck()" style="flex:1;min-height:42vh;font-family:ui-monospace,Menlo,Consolas,monospace;font-size:12px;line-height:1.4;white-space:pre;overflow:auto;resize:none"></textarea><div class="g2"><button class="b1" id="dbEdOk" onclick="dbEdApply()">💾 Opslaan en toepassen</button><button class="b2" onclick="dbEdClose()">Annuleren</button></div><div class="sub">Dit is de ruwe data van de app (JSON). Bij opslaan wordt eerst een herstelpunt gemaakt: Instellingen › Herstelpunten. Fout bewerkt? Zet het herstelpunt terug.</div></div>';document.body.appendChild(o)}
 const d=rpObj();DBE.keep=$('dbEdSec').value||'savedRecipes';
 $('dbEdSec').innerHTML=Object.keys(d).filter(k=>k!=='version').map(k=>'<option value="'+k+'">'+esc(DBE.labels[k]||k)+' ('+(Array.isArray(d[k])?d[k].length+' items':'object')+')</option>').join('')+'<option value="__all">Alles tegelijk (groot)</option>';
 $('dbEdSec').value=d[DBE.keep]!==undefined?DBE.keep:'savedRecipes';o.style.display='flex';dbEdLoad()}
function dbEdClose(){const o=$('dbEd');if(o)o.style.display='none'}
function dbEdLoad(){const d=rpObj(),s=$('dbEdSec').value;DBE.orig=s==='__all'?d:d[s];$('dbEdTx').value=JSON.stringify(DBE.orig,null,1);$('dbEdTx').scrollTop=0;dbEdCheck()}
function dbEdParse(){const s=$('dbEdSec').value;let v;try{v=JSON.parse($('dbEdTx').value)}catch(e){return{err:String(e.message||e)}}
 if(Array.isArray(DBE.orig)&&!Array.isArray(v))return{err:'Dit onderdeel moet een lijst blijven (tussen [ en ]).'};
 if(!Array.isArray(DBE.orig)&&(v===null||typeof v!=='object'||Array.isArray(v)))return{err:'Dit onderdeel moet een object blijven (tussen { en }).'};
 return{v,s}}
function dbEdCheck(){const p=dbEdParse(),st=$('dbEdSt'),ok=$('dbEdOk');if(p.err){st.textContent='❌ '+p.err.slice(0,90);ok.disabled=true;return}
 st.textContent='✅ Geldig'+(Array.isArray(p.v)?' · '+p.v.length+' items':'');ok.disabled=false}
function dbEdApply(){const p=dbEdParse();if(p.err)return toast('❌ '+p.err.slice(0,70));
 const obj=p.s==='__all'?p.v:{[p.s]:p.v};DBE.keep=p.s;
 importBackup({target:{files:[new File([JSON.stringify(obj)],'bewerkt.json',{type:'application/json'})]}});dbEdClose();setTimeout(()=>{try{rpRender()}catch{}},900)}

/* ===== v6.3.0: wat kan ik maken, gebruik per aroma, steepkalender, remix */
function ghAdd(p,g,fn){const o=GH[p]=GH[p]||{},f=o[g];o[g]=function(){if(f)f.apply(this,arguments);try{fn()}catch(e){}}}
const rcSig=r=>String(r.name)+'|'+(r.flavors||[]).map(f=>f.name+':'+f.pct).join(',');
const catMain=name=>{const L=findInv(name);if(L&&L.kind==='add'&&L.addType)return 'add:'+L.addType;const w=catOf(name);if(!w)return '';let b='';for(const c in w)if(!b||w[c]>w[b])b=c;return b};
/* 2. wat kan ik nu maken */
function mkRun(){const el=$('mkOut');if(!el)return;const ml0=parseFloat($('mkMl').value)||0,near=$('mkNear').checked;
 const rows=[];saved.forEach((r,i)=>{const fl=(r.flavors||[]).filter(f=>f&&f.name&&+f.pct>0);if(!fl.length)return;const ml=ml0>0?ml0:(+r.targetMl||0),miss=[],low=[];
  fl.forEach(f=>{const need=ml*f.pct/100,it=findInv(f.name);if(!it)miss.push({n:f.name,need});else if((+it.ml||0)+1e-9<need)low.push({n:f.name,need,have:+it.ml||0})});
  rows.push({i,r,ml,fl,miss,low,bad:miss.length+low.length})});
 const ok=rows.filter(x=>!x.bad),nr=rows.filter(x=>x.bad>0&&x.bad<=2).sort((a,b)=>a.bad-b.bad);
 const subs=(x,names)=>{const inR=new Set(x.fl.map(f=>f.name.toLowerCase()));return names.map(m=>{const c=catMain(m.n);if(!c)return '';const alt=inventory.filter(it=>it&&it.name&&!inR.has(it.name.toLowerCase())&&(+it.ml||0)>=m.need&&catMain(it.name)===c).sort((a,b)=>(+b.ml||0)-(+a.ml||0)).slice(0,3).map(it=>esc(it.name));return alt.length?'<div class="sub">↔ Voor '+esc(m.n)+' heb je: '+alt.join(', ')+'</div>':''}).join('')};
 const card=(x,t)=>'<div class="it" style="display:block;margin-top:8px"><div style="display:flex;gap:8px;align-items:center"><b style="font-size:.86rem;flex:1;min-width:0">'+esc(x.r.name)+'</b><span class="sub">'+x.ml+' ml</span></div>'+x.miss.map(m=>'<div class="sub">❌ Mist: '+esc(m.n)+' (nodig '+m.need.toFixed(1)+' ml)</div>').join('')+x.low.map(m=>'<div class="sub">⚠️ Te weinig '+esc(m.n)+': '+m.have+' ml, nodig '+m.need.toFixed(1)+' ml</div>').join('')+(t?subs(x,x.miss.concat(x.low)):'')+'<div style="display:flex;gap:6px;margin-top:6px"><button class="b2 sm" onclick="loadSaved('+x.i+')">Openen</button>'+(t?'<button class="b2 sm" onclick="mkWish('+x.i+')">🛒 Zet ontbrekende op mijn lijst</button>':'')+'</div></div>';
 el.innerHTML=!rows.length?'<div class="sub">Je hebt nog geen opgeslagen recepten met aroma\'s.</div>':'<div class="sub"><b>✅ Nu te maken: '+ok.length+' van '+rows.length+'</b></div>'+ok.map(x=>card(x,0)).join('')+(near?'<div class="sub" style="margin-top:12px"><b>🟡 Bijna (1 of 2 aroma\'s te kort): '+nr.length+'</b></div>'+nr.map(x=>card(x,1)).join(''):'')}
function mkWish(i){const r=saved[i];if(!r)return;const ml0=parseFloat($('mkMl').value)||0,ml=ml0>0?ml0:(+r.targetMl||0);let n=0;undoPush('Verlanglijst aangevuld');
 (r.flavors||[]).forEach(f=>{if(!f||!f.name||!(+f.pct>0))return;const need=ml*f.pct/100;let it=findInv(f.name);if(!it){inventory.push({id:Date.now()+n,name:f.name,ml:0,size:0,price:0,wish:true});n++}else if((+it.ml||0)<need&&!it.wish){it.wish=true;n++}});
 store('vape_inv_master',inventory);renderInventory();mkRun();toast(n?'🛒 '+n+' aroma(\'s) op je verlanglijst':'Alles stond al op je lijst')}
/* 3. gebruik per aroma uit eigen recepten */
function auRun(){const el=$('auOut');if(!el)return;const m={},seen=new Set(),add=r=>{(r.flavors||[]).forEach(f=>{const p=+f.pct;if(!f||!f.name||!(p>0))return;const k=String(f.name).trim().toLowerCase();(m[k]=m[k]||{n:String(f.name).trim(),a:[]}).a.push(p)})};
 saved.forEach(r=>{seen.add(rcSig(r));add(r)});log.forEach(e=>{const r=e&&e.r;if(!r||!r.flavors)return;const s=rcSig(r);if(seen.has(s))return;seen.add(s);add(r)});
 const q=($('auQ').value||'').toLowerCase().trim(),F=v=>(+v).toFixed(2).replace(/0+$/,'').replace(/\.$/,'');
 const rows=Object.values(m).filter(x=>!q||x.n.toLowerCase().includes(q)).map(x=>{const a=x.a.slice().sort((p,r)=>p-r),n=a.length,med=n%2?a[(n-1)/2]:(a[n/2-1]+a[n/2])/2;return{n:x.n,c:n,min:a[0],max:a[n-1],avg:a.reduce((p,r)=>p+r,0)/n,med}}).sort((a,b)=>b.c-a.c||a.n.localeCompare(b.n));
 el.innerHTML=!rows.length?'<div class="sub" style="margin-top:8px">Nog geen gegevens: sla recepten op of mix een batch.</div>':rows.slice(0,40).map(x=>{const it=findInv(x.n),idx=it?inventory.indexOf(it):-1,rec=it&&+it.rec>0?+it.rec:0,mx=it&&+it.max>0?+it.max:0;
  const flag=mx&&x.max>mx?'<div class="sub">⚠️ Je gebruikte tot '+F(x.max)+'%, boven je maximum van '+F(mx)+'%.</div>':'';
  const btn=idx>=0&&(!rec||Math.abs(rec-x.med)/rec>.25)?'<button class="b2 sm" style="margin-top:6px" onclick="refUse('+idx+','+(+x.med.toFixed(2))+');auRun()">Gebruik '+F(x.med)+'% als aanbevolen</button>':'';
  return'<div class="it" style="display:block;margin-top:8px"><div style="display:flex;gap:8px"><b style="font-size:.86rem;flex:1;min-width:0">'+esc(x.n)+'</b><span class="sub">'+x.c+'× gebruikt</span></div><div class="sub">Laagst '+F(x.min)+'% · gemiddeld '+F(x.avg)+'% · mediaan '+F(x.med)+'% · hoogst '+F(x.max)+'%</div><div class="sub">'+(rec?'Aanbevolen in je bibliotheek: '+F(rec)+'%':'Geen aanbevolen % ingesteld')+(mx?' · maximum '+F(mx)+'%':'')+'</div>'+flag+btn+'</div>'}).join('')+(rows.length>40?'<div class="sub" style="margin-top:8px">… nog '+(rows.length-40)+' meer, gebruik de zoekbalk.</div>':'')}
/* 9. steepkalender */
var SC={y:0,m:0,sel:''};
function scNav(d){if(!SC.y){const n=new Date();SC.y=n.getFullYear();SC.m=n.getMonth()}SC.m+=d;if(SC.m<0){SC.m=11;SC.y--}if(SC.m>11){SC.m=0;SC.y++}SC.sel='';scRender()}
function scSel(k){SC.sel=SC.sel===k?'':k;scRender()}
function scRender(){const el=$('scBody');if(!el)return;const now=new Date();if(!SC.y){SC.y=now.getFullYear();SC.m=now.getMonth()}
 const ev={};steep.forEach(b=>{if(!b)return;const s=b.start||b.id,r=s+(+b.days||0)*864e5;(ev[dqD(s)]=ev[dqD(s)]||[]).push({t:'s',b});(ev[dqD(r)]=ev[dqD(r)]||[]).push({t:'r',b})});
 const first=new Date(SC.y,SC.m,1),off=(first.getDay()+6)%7,nd=new Date(SC.y,SC.m+1,0).getDate(),today=dqD(Date.now());let cells='';
 for(let i=0;i<off;i++)cells+='<div></div>';
 for(let d=1;d<=nd;d++){const k=SC.y+'-'+String(SC.m+1).padStart(2,'0')+'-'+String(d).padStart(2,'0'),e=ev[k]||[],r=e.filter(x=>x.t==='r').length,s=e.filter(x=>x.t==='s').length;
  cells+='<div onclick="scSel(\''+k+'\')" style="cursor:pointer;text-align:center;padding:4px 0;border-radius:10px;min-height:42px;border:1px solid '+(k===today?'var(--ac)':'transparent')+';background:'+(k===SC.sel?'var(--in)':'none')+'"><div style="font-size:.78rem">'+d+'</div><div style="font-size:.6rem;line-height:1.1;min-height:10px">'+(r?'🟢'+(r>1?r:''):'')+(s?'🔵'+(s>1?s:''):'')+'</div></div>'}
 const title=first.toLocaleDateString('nl-BE',{month:'long',year:'numeric'});
 let list='';const row=x=>{const s=x.b.start||x.b.id,r=s+(+x.b.days||0)*864e5;return'<div class="sub" style="margin-top:4px">'+(x.t==='r'?'🟢 Klaar: ':'🔵 Gestart: ')+'<b>'+esc(x.b.name)+'</b> · '+(x.b.days||0)+' dagen (start '+dqD(s).split('-').reverse().join('/')+', klaar '+dqD(r).split('-').reverse().join('/')+')</div>'};
 if(SC.sel){const e=ev[SC.sel]||[];list='<div class="sub" style="margin-top:10px"><b>'+SC.sel.split('-').reverse().join('/')+'</b></div>'+(e.length?e.map(row).join(''):'<div class="sub">Niets op deze dag.</div>')}
 else{const up=steep.filter(b=>b&&(b.start||b.id)+(+b.days||0)*864e5>Date.now()).sort((a,b)=>((a.start||a.id)+a.days*864e5)-((b.start||b.id)+b.days*864e5)).slice(0,5);list=up.length?'<div class="sub" style="margin-top:10px"><b>Binnenkort klaar</b></div>'+up.map(b=>row({t:'r',b})).join(''):'<div class="sub" style="margin-top:10px">Geen batches die nog steepen.</div>'}
 el.innerHTML='<div style="display:flex;align-items:center;gap:8px;margin-bottom:6px"><button class="b2 sm" onclick="scNav(-1)" aria-label="Vorige maand">◀</button><b style="flex:1;text-align:center;text-transform:capitalize">'+esc(title)+'</b><button class="b2 sm" onclick="scNav(1)" aria-label="Volgende maand">▶</button></div><div style="display:grid;grid-template-columns:repeat(7,1fr);gap:2px;text-align:center" class="sub">'+['Ma','Di','Wo','Do','Vr','Za','Zo'].map(x=>'<div>'+x+'</div>').join('')+'</div><div style="display:grid;grid-template-columns:repeat(7,1fr);gap:2px">'+cells+'</div><div class="sub" style="margin-top:6px">🔵 start · 🟢 klaar om te vapen. Tik op een dag voor details.</div>'+list}
{const _rs=renderSteep;renderSteep=function(){const r=_rs.apply(this,arguments);try{scRender()}catch(e){}return r}}
/* 8. remix: bron uit mijn liquids, doel uit recept, nicotinebasis uit voorraad */
var RBB=null;
function rbSel(){const s=$('rbSrc');if(!s)return;const a=s.value,b=$('rbRec').value,c=$('rbBase').value;
 s.innerHTML='<option value="">Zelf invullen</option>'+liquids.map(l=>'<option value="'+l.id+'">'+esc(l.name)+' · '+(+l.ml||0)+' ml · '+(+l.nic||0)+' mg · '+(+l.vg||0)+'% VG</option>').join('');
 $('rbRec').innerHTML='<option value="">Zelf invullen</option>'+saved.map((r,i)=>'<option value="'+i+'">'+esc(r.name)+'</option>').join('');
 $('rbBase').innerHTML='<option value="">Uit mijn calculator</option>'+bases.filter(x=>x.kind==='nic'&&(+x.ml||0)>0).map(x=>'<option value="'+x.id+'">'+esc(x.name)+' · '+(+x.mg||0)+' mg/ml · '+(+x.vg||0)+'% VG · '+x.ml+' ml</option>').join('');
 if([...s.options].some(o=>o.value===a))s.value=a;if([...$('rbRec').options].some(o=>o.value===b))$('rbRec').value=b;if([...$('rbBase').options].some(o=>o.value===c))$('rbBase').value=c;else RBB=null}
const flSum=l=>(l||[]).reduce((a,f)=>a+(+f.pct>0?+f.pct:0),0);
function rbPickSrc(){const l=liq($('rbSrc').value);if(!l)return;$('rbMl').value=+l.ml||0;$('rbNic').value=+l.nic||0;$('rbVg').value=+l.vg||0;$('rbAr').value=+flSum(l.flavors).toFixed(2);rbRun()}
function rbPickRec(){const r=saved[+$('rbRec').value];if(!r||$('rbRec').value==='')return;$('rbTMl').value=+r.targetMl||0;$('rbTNic').value=+r.targetNic||0;$('rbTVg').value=+r.targetVg||0;$('rbTAr').value=+flSum(r.flavors).toFixed(2);rbRun()}
function rbPickBase(){const b=bases.find(x=>String(x.id)===$('rbBase').value);RBB=b?{mg:+b.mg||20,vg:+b.vg||0,name:b.name,ml:+b.ml||0}:null;rbRun()}
{const _rb=rbRun;rbRun=function(){_rb.apply(this,arguments);try{rbExtra()}catch(e){}}}
function rbExtra(){const el=$('rbOut');if(!el)return;const p={V:num('rbMl'),n0:num('rbNic'),v0:num('rbVg'),a0:num('rbAr'),nT:num('rbTNic'),vT:num('rbTVg'),aT:num('rbTAr')};let T=num('rbTMl');if(!(p.V>0))return;if(!(T>0))T=p.V;
 const r=rbSolve(p,T);if(!rbOk(r)||T<p.V-.001)return;const w=[];
 if(RBB&&r.nic>RBB.ml+1e-6)w.push('Van '+esc(RBB.name)+' heb je '+RBB.ml+' ml, nodig '+r.nic.toFixed(1)+' ml.');
 [['vg',r.vg,'VG'],['pg',r.pg,'PG']].forEach(([k,v,l])=>{const t=bases.filter(b=>b.kind===k).reduce((a,b)=>a+(+b.ml||0),0);if(bases.some(b=>b.kind===k)&&v>t+1e-6)w.push(l+'-voorraad onvoldoende: nodig '+v.toFixed(1)+' ml, beschikbaar '+t.toFixed(0)+' ml.')});
 const ar=T>0?(p.V*p.a0/100+Math.max(0,r.ar))/T*100:0;
 el.insertAdjacentHTML('beforeend',(w.length?'<p class="note" style="color:var(--am)">⚠️ '+w.join('<br>⚠️ ')+'</p>':'')+'<div class="sub" style="margin-top:6px">Resultaat: '+T.toFixed(1)+' ml · '+p.nT+' mg/ml · '+p.vT+'% VG · aroma '+ar.toFixed(1)+'%.</div>')}
ghAdd('saved','saved',mkRun);ghAdd('inv','aroma',auRun);ghAdd('liq','steep',scRender);ghAdd('calc','correct',rbSel);
setTimeout(()=>{try{scRender();rbSel()}catch(e){}},300);

/* ===== v6.4.0: liquid uit mijn fysieke voorraad handmatig toevoegen, met volledig recept */
var LM={rows:[{name:'',pct:''}],nt:'freebase'};
function lmRowsRender(){const el=$('lmRows');if(!el)return;el.innerHTML=LM.rows.map((r,i)=>'<div style="display:flex;gap:6px;margin-bottom:6px"><input list="aromaDL" placeholder="Aroma" autocomplete="off" value="'+esc(r.name)+'" oninput="lmSet('+i+',\'name\',this.value)" style="flex:1;min-width:0"><input type="number" step="0.1" min="0" inputmode="decimal" placeholder="%" value="'+esc(r.pct)+'" oninput="lmSet('+i+',\'pct\',this.value)" style="width:76px"><button class="b2 sm" aria-label="Verwijderen" onclick="lmDel('+i+')">✕</button></div>').join('')}
function lmSet(i,k,v){if(LM.rows[i])LM.rows[i][k]=v;lmCalc()}
function lmAddRow(){LM.rows.push({name:'',pct:''});lmRowsRender()}
function lmDel(i){LM.rows.splice(i,1);if(!LM.rows.length)LM.rows.push({name:'',pct:''});lmRowsRender();lmCalc()}
function lmNt(t){LM.nt=t;if($('lmNf')){$('lmNf').className=t==='freebase'?'fb':'';$('lmNs').className=t==='salts'?'salt':''}lmCalc()}
function lmFlavors(){return LM.rows.map(r=>({name:String(r.name||'').trim(),pct:parseFloat(String(r.pct).replace(',','.'))||0})).filter(f=>f.name||f.pct)}
function lmRecipe(){const ml=num('lmMl'),V=num('lmV')||ml,nic=num('lmNic'),vg=Math.min(100,Math.max(0,num('lmVg',70))),bm=Math.max(.1,num('lmBm',20)),bv=Math.min(100,Math.max(0,num('lmBv',50))),fl=lmFlavors();
 const nicMl=nic>0?V*nic/bm:0,aro=fl.filter(f=>f.pct>0).map(f=>({name:f.name,ml:V*f.pct/100})),aSum=aro.reduce((a,x)=>a+x.ml,0),vgMl=V*vg/100-nicMl*bv/100,pgMl=V-nicMl-aSum-vgMl;
 return{ml,V,nic,vg,bm,bv,fl,nicMl,aro,aSum,vgMl,pgMl}}
function lmCalc(){const el=$('lmOut');if(!el)return;const r=lmRecipe();if(!(r.V>0)){el.innerHTML='<div class="sub">Vul het volume in om de hoeveelheden te zien.</div>';return}
 const dv=D.VG,dp=D.PG,g=(ml,d)=>(ml*d).toFixed(2),nbd=(r.bv/100)*dv+(1-r.bv/100)*dp,row=(n,ml,d)=>'<div class="rr"><span>'+n+'</span><span class="rv">'+Math.max(0,ml).toFixed(2)+' ml · '+g(Math.max(0,ml),d)+' g</span></div>';
 const bad=r.vgMl<-.005||r.pgMl<-.005,tot=r.fl.reduce((a,f)=>a+f.pct,0);
 let w='';try{w=recCheck({targetMl:r.V,targetNic:r.nic,targetVg:r.vg,nicType:LM.nt,flavors:r.fl}).map(x=>'<div class="sub" style="margin-top:3px">'+(x.l==='e'?'⛔':'⚠️')+' '+x.t+'</div>').join('')}catch(e){}
 el.innerHTML='<div class="sub"><b>Recept voor '+r.V+' ml</b> (aroma '+tot.toFixed(1)+'%)</div>'+(r.nic>0?row('Nicotineshot ('+r.bm+' mg/ml)',r.nicMl,nbd):'')+r.aro.map(a=>row(esc(a.name||'Aroma'),a.ml,dp)).join('')+row('VG',r.vgMl,dv)+row('PG',r.pgMl,dp)+(bad?'<div class="sub" style="color:var(--am);margin-top:4px">⚠️ Deze verhoudingen kloppen niet met de nicotineshot en het VG% die je opgaf: VG of PG komt negatief uit. Controleer VG%, nicotineshot en aroma\'s.</div>':'')+w}
function lmFromRecipe(){const c=calc();$('lmName').value=$('recipeName').value;$('lmMl').value=c.ml;$('lmV').value=c.ml;$('lmNic').value=c.nic;$('lmVg').value=c.vg;lmNt(nicType);if($('nicBaseMg')&&$('nicBaseMg').value)$('lmBm').value=$('nicBaseMg').value;if($('nicBaseVg')&&$('nicBaseVg').value)$('lmBv').value=$('nicBaseVg').value;
 LM.rows=curList().filter(f=>f.name).map(f=>({name:f.name,pct:String(f.pct)}));if(!LM.rows.length)LM.rows=[{name:'',pct:''}];lmRowsRender();lmCalc()}
function lmAdd(){const name=$('lmName').value.trim();if(!name)return toast('⚠️ Geef de liquid een naam');const r=lmRecipe();if(!(r.ml>0)&&!(r.V>0))return toast('⚠️ Vul het volume in');
 const fl=r.fl.filter(f=>f.name);undoPush('Liquid toegevoegd');
 const T=dqPick('lmDate'),note=$('lmNote').value.trim(),price=num('lmPrice'),bottle=num('lmB'),room=$('lmRoom').value.trim(),cs=$('lmCase').value.trim(),days=Math.max(0,parseInt($('lmSteep').value)||0),ml=r.ml>0?r.ml:r.V;
 const l={id:Date.now(),t:T,date:dqLoc(T),name,ml,nic:r.nic,vg:r.vg,nt:LM.nt,flavors:fl.map(f=>({name:f.name,pct:+f.pct.toFixed(3)})),note,cpm:price>0&&(r.V>0)?+(price/r.V).toFixed(4):0,
  rcp:{v:r.V,nb:{mg:r.bm,vg:r.bv},nicMl:+r.nicMl.toFixed(3),vgMl:+r.vgMl.toFixed(3),pgMl:+r.pgMl.toFixed(3),aroma:r.aro.map(a=>({name:a.name,ml:+a.ml.toFixed(3)}))}};
 if(price>0)l.price=price;if(bottle>0){l.bottle=bottle;l.meas={cap:bottle}}if(room)l.room=room;if(cs)l.case=cs;if(days)l.steepDays=days;
 liquids.unshift(l);svLiq();
 if($('lmSave').checked){saved.push({id:Date.now()+1,name,targetMl:r.V||ml,targetNic:r.nic,targetVg:r.vg,nicType:LM.nt,flavors:fl.map(f=>({name:f.name,pct:+f.pct.toFixed(3)}))});store('vape_saved_recipes',saved);try{renderSaved()}catch(e){}}
 if($('lmStk').checked){let n=0;r.aro.forEach(a=>{const it=findInv(a.name);if(it){it.ml=Math.max(0,+((+it.ml||0)-a.ml).toFixed(2));n++}});if(n){store('vape_inv_master',inventory);renderInventory()}}
 if(days&&$('lmSt').checked){steep.push({id:Date.now()+2,name,date:dqLoc(T),start:T,...(T+days*864e5<=Date.now()?{notified:true}:{}),days,rating:0,notes:''});try{renderSteep()}catch(e){}}
 LM.rows=[{name:'',pct:''}];['lmName','lmMl','lmV','lmB','lmNote','lmPrice','lmDate','lmRoom','lmCase','lmSteep'].forEach(i=>$(i).value='');$('lmNic').value=0;$('lmVg').value=70;lmRowsRender();lmCalc();
 renderLiquids();renderBlend();calculate();toast('✅ "'+name+'" toegevoegd aan je liquids')}
ghAdd('liq','liq',()=>{lmRowsRender();lmCalc();lmNt(LM.nt)});

/* ===== v6.5.0: hardware-overzicht (mods, atomisers, coils, pods, wegwerpvapes, batterijen, accessoires) */
var HW={cat:'all',q:'',add:false};
var HWC=[['mod','🔧','Mods en toestellen'],['tank','🛢️','Atomisers'],['coil','🔩','Coils'],['pod','📦','Pods'],['disp','💨','Wegwerpvapes'],['bat','🔋','Batterijen'],['acc','🧰','Accessoires']];
function hwItems(){const o=[],P=(a)=>a.filter(Boolean).join(' · ');
 devs.filter(d=>d&&d.status!=='sold').forEach(d=>o.push({cat:'mod',id:d.id,name:d.name||'Toestel',sub:P([d.brand,d.model,d.type,+d.maxW>0?d.maxW+' W':'']),qty:null,price:+d.price||0,sup:d.sup||'',tag:d.status==='def'?'defect':d.status==='res'?'reserve':''}));
 gear.forEach(x=>{if(!x||typeof x!=='object')return;
  if(x.k==='tank')o.push({cat:'tank',id:x.id,name:x.name||'Atomiser',sub:P([x.brand,x.at,+x.dia>0?x.dia+' mm':'']),qty:+x.qty||0,min:+x.min||0,price:+x.price||0,sup:x.sup||''});
  else if(x.k==='coil')o.push({cat:'coil',id:x.id,name:x.name||'Coil',sub:P([x.brand,+x.ohm>0?x.ohm+' Ω':'',x.fam?gzFamName(x.fam):'']),qty:+x.qty||0,min:+x.min||0,price:+x.price||0,sup:x.sup||''});
  else if(x.k==='acc')o.push({cat:'acc',id:x.id,name:x.name||'Accessoire',sub:P([x.brand]),qty:+x.qty||0,min:+x.min||0,price:+x.price||0,sup:x.sup||''});
  else if(x.k==='bat')o.push({cat:'bat',id:x.id,name:x.name||'Batterij',sub:P([x.uid,x.bt,+x.cdr>0?x.cdr+' A':'']),qty:null,price:+x.price||0,sup:'',tag:x.st==='def'?'defect':''})});
 podinv.forEach(x=>o.push({cat:'pod',id:x.id,name:x.name||'Pod',sub:'',qty:+x.qty||0,min:+x.min||0,price:+x.price||0,sup:x.sup||''}));
 disp.forEach(x=>o.push({cat:'disp',id:x.id,name:dpLabel(x),sub:P([+x.puffs>0?x.puffs+' puffs':'',+x.nic>0?x.nic+' mg':'']),qty:+x.qty||0,min:+x.min||0,price:+x.price||0,sup:x.sup||''}));
 o.forEach(i=>{i.low=i.qty!==null&&(i.min>0?i.qty<=i.min:i.qty===0&&i.cat!=='acc'?false:false);if(i.qty!==null&&i.min>0&&i.qty<=i.min)i.low=true;i.out=i.qty!==null&&i.qty===0&&i.min>0});return o}
function hwObj(cat,id){return cat==='mod'?devs.find(x=>String(x.id)===String(id)):cat==='pod'?podinv.find(x=>String(x.id)===String(id)):cat==='disp'?disp.find(x=>String(x.id)===String(id)):gear.find(x=>String(x.id)===String(id))}
function hwSaveAll(){try{gzSave()}catch{store('vape_gear',gear);store('vape_podinv',podinv);store('vape_disp',disp);store('vape_devs',devs)}}
function hwRefresh(){try{podRender()}catch{}try{dpRender()}catch{}try{gzRender()}catch{}hwRender()}
function hwQty(cat,id,n){const x=hwObj(cat,id);if(!x)return;undoPush('Hardware-voorraad gewijzigd');x.qty=Math.max(0,(+x.qty||0)+n);hwSaveAll();hwRefresh()}
function hwCat(c){HW.cat=c;hwRender()}
function hwQ(v){HW.q=v;hwList()}
function hwToggleAdd(){HW.add=!HW.add;hwRender()}
function hwGo(cat,id){grpSet('inv','gear');const t=cat==='mod'?$('gzDevs'):cat==='disp'?$('dpCard'):$('gzParts');if(t)t.scrollIntoView({behavior:'smooth',block:'start'})}
function hwTotals(L){const stuks=L.reduce((a,i)=>a+(i.qty===null?1:i.qty),0),val=L.reduce((a,i)=>a+(i.qty===null?1:i.qty)*i.price,0);return{stuks,val,low:L.filter(i=>i.low).length}}
function hwRowHTML(i){const C=HWC.find(c=>c[0]===i.cat),col=i.low?'var(--am)':'var(--mu)';
 return'<div class="it" style="display:flex;gap:8px;align-items:center;flex-wrap:nowrap"><span style="font-size:1.1rem">'+C[1]+'</span><div style="flex:1;min-width:0"><b style="font-size:.84rem">'+esc(i.name)+'</b>'+(i.tag?' <span class="sub" style="color:var(--am)">'+i.tag+'</span>':'')+'<div class="sub">'+esc(i.sub||C[2])+(i.coil?' · 🔩 '+esc(i.coil):'')+(i.price>0?' · '+eur(i.price):'')+(i.low?' · <span style="color:'+col+'">⚠️ bijna op (≤ '+i.min+')</span>':'')+'</div></div>'+
 (i.qty===null?'<span class="sub" style="white-space:nowrap">1 stuk</span>':'<div style="display:flex;align-items:center;gap:4px"><button class="b2 sm" aria-label="Minder" onclick="hwQty(\''+i.cat+'\',\''+i.id+'\',-1)">−</button><b style="min-width:24px;text-align:center;color:'+(i.qty===0?'var(--no)':i.low?'var(--am)':'inherit')+'">'+i.qty+'</b><button class="b2 sm" aria-label="Meer" onclick="hwQty(\''+i.cat+'\',\''+i.id+'\',1)">+</button></div>')+
 '<button class="b2 sm" aria-label="Openen" title="Details" onclick="hwGo(\''+i.cat+'\',\''+i.id+'\')">↗</button></div>'}
function hwList(){const el=$('hwList');if(!el)return;const q=HW.q.trim().toLowerCase();let L=hwItems().filter(i=>(HW.cat==='all'||i.cat===HW.cat)&&(!q||(i.name+' '+i.sub+' '+i.sup).toLowerCase().includes(q)));
 L.sort((a,b)=>(b.low?1:0)-(a.low?1:0)||String(a.name).localeCompare(String(b.name),'nl'));
 el.innerHTML=L.length?L.map(hwRowHTML).join(''):'<div class="sub">Niets gevonden. Voeg hieronder je eerste item toe.</div>'}
function hwOrderText(){return hwItems().filter(i=>i.low).map(i=>'• '+i.name+' (nu '+i.qty+(i.sup?', '+i.sup:'')+')').join('\n')}
function hwCopyOrder(){const t=hwOrderText();if(!t)return toast('Niets om te bestellen');try{navigator.clipboard.writeText(t).then(()=>toast('📋 Bestellijst gekopieerd'),()=>toast('Kopiëren mislukt'))}catch{toast('Kopiëren mislukt')}}
function hwAdd(){const c=$('hwNc').value,name=$('hwNn').value.trim();if(!name)return toast('⚠️ Geef een naam');const brand=$('hwNb').value.trim(),qty=Math.max(0,parseInt($('hwNq').value)||0),min=Math.max(0,parseInt($('hwNm').value)||0),price=Math.max(0,gzNum($('hwNp').value)),sup=$('hwNs').value.trim(),id=Date.now();undoPush('Hardware toegevoegd');
 const ex={...(brand?{brand}:{}),...(price?{price}:{}),...(sup?{sup}:{})};
 if(c==='mod')devs.push({id,name,type:'Mod',w:0,ohm:0,status:'act',...ex});
 else if(c==='pod')podinv.push({id,name,qty,min,price,...(sup?{sup}:{})});
 else if(c==='disp')disp.push({id,name,qty,min,...ex});
 else if(c==='bat')gear.push({id,k:'bat',name,bt:'18650',uid:gzUid('B'),...ex});
 else gear.push({id,k:c,name,qty,min,...(c==='tank'?{at:'Tank'}:{}),...ex});
 hwSaveAll();['hwNn','hwNb','hwNq','hwNm','hwNp','hwNs'].forEach(i=>{if($(i))$(i).value=''});hwRefresh();toast('✅ '+name+' toegevoegd')}
function hwRender(){const el=$('hwCard');if(!el)return;const all=hwItems(),T=hwTotals(all),low=all.filter(i=>i.low);
 const chips=[['all','Alles',all.length]].concat(HWC.map(c=>[c[0],c[1]+' '+c[2],all.filter(i=>i.cat===c[0]).length])).map(([k,n,c])=>'<button class="'+(HW.cat===k?'fb':'b2')+' sm" style="white-space:nowrap" onclick="hwCat(\''+k+'\')">'+esc(n)+' <b>'+c+'</b></button>').join('');
 const stat=(v,l)=>'<div class="st"><b>'+v+'</b><span>'+l+'</span></div>';
 const q0=$('hwQi')&&document.activeElement===$('hwQi');
 el.innerHTML='<div class="ch"><span class="ct">🗂️ Hardware-overzicht</span><button class="b2 sm" onclick="hwToggleAdd()">'+(HW.add?'✕ Sluiten':'➕ Nieuw')+'</button></div>'+
 '<div class="stats">'+stat(all.length,'items')+stat(T.stuks,'stuks')+stat(eur(T.val),'waarde')+stat(T.low,'bijna op')+'</div>'+
 (HW.add?'<div style="border:1px solid var(--bd,#334);border-radius:12px;padding:10px;margin:8px 0"><div class="g2"><div class="fg"><label>Soort</label><select id="hwNc">'+HWC.map(c=>'<option value="'+c[0]+'"'+(c[0]===(HW.cat==='all'?'coil':HW.cat)?' selected':'')+'>'+c[1]+' '+c[2]+'</option>').join('')+'</select></div><div class="fg"><label>Naam</label><input id="hwNn" autocomplete="off"></div><div class="fg"><label>Merk</label><input id="hwNb" autocomplete="off"></div><div class="fg"><label>Aantal</label><input id="hwNq" type="number" min="0" inputmode="numeric"></div><div class="fg"><label>Melden bij ≤</label><input id="hwNm" type="number" min="0" inputmode="numeric"></div><div class="fg"><label>Prijs per stuk (€)</label><input id="hwNp" type="number" min="0" step="0.01" inputmode="decimal"></div></div><div class="fg"><label>Leverancier</label><input id="hwNs" autocomplete="off"></div><button class="b1" style="width:100%" onclick="hwAdd()">➕ Toevoegen</button><div class="sub" style="margin-top:6px">Meer details (diameter, weerstand, wattage…) vul je aan via ↗ bij het item.</div></div>':'')+
 '<div style="display:flex;gap:6px;overflow-x:auto;padding:6px 0">'+chips+'</div>'+
 '<input id="hwQi" placeholder="🔍 Zoek in je hardware" autocomplete="off" value="'+esc(HW.q)+'" oninput="hwQ(this.value)" style="margin-bottom:6px">'+
 '<div id="hwList"></div>'+
 (low.length?'<div style="border:1px solid var(--am);border-radius:12px;padding:10px;margin-top:10px"><b>🛒 Te bestellen</b>'+low.map(i=>'<div class="sub">• '+esc(i.name)+' · nu '+i.qty+(i.sup?' · '+esc(i.sup):'')+'</div>').join('')+'<button class="b2 sm" style="margin-top:8px" onclick="hwCopyOrder()">📋 Kopieer bestellijst</button> <button class="b2 sm" style="margin-top:8px" onclick="ordShare(\'share\')">📤 Delen</button></div>':'');
 hwList();if(q0){const e=$('hwQi');e.focus();e.setSelectionRange(e.value.length,e.value.length)}}
['gzRender','podRender','dpRender'].forEach(n=>{try{const f=window[n];if(typeof f==='function'&&!f.__hw){const w=function(){const r=f.apply(this,arguments);try{if(!hwBusy){hwBusy=1;hwRender()}}catch(e){}hwBusy=0;return r};w.__hw=1;window[n]=w}}catch(e){}});
var hwBusy=0;
ghAdd('inv','gear',hwRender);

/* ===== v6.6.0: tab Rapport (afdrukken of bewaren als pdf, A4, filters) */
var REP=load('vape_rep',null)||{};
REP.sec=REP.sec||{sum:1,aroma:1,hw:1};REP.f=REP.f||{};REP.title=REP.title||'';REP.o=REP.o||'p';REP.sz=REP.sz||'n';REP.pb=!!REP.pb;REP.col=REP.col!==0;
var REPS=[['sum','📊','Samenvatting',[]],
 ['aroma','🧴',"Aromavoorraad",[['brand','Merk','sel','brand'],['room','Kamer','txt'],['case','Koffer of lade','txt'],['stock','Toon','sel',[['','Alles'],['has','Enkel met voorraad'],['low','Enkel bijna op of leeg']]],['lowml','Bijna op = of minder dan (ml)','num','5']]],
 ['hw','🗂️','Hardware',[['cat','Soort','sel','hwcat'],['low','Toon','sel',[['','Alles'],['low','Enkel bijna op']]]]],
 ['rec','📖','Recepten',[['q','Zoek in naam of aroma','txt']]],
 ['liq','🍶','Liquids',[['q','Zoek in naam of aroma','txt'],['from','Gemaakt vanaf','date'],['to','Tot en met','date'],['has','Toon','sel',[['','Alles'],['has','Enkel met inhoud']]]]],
 ['steep','⏳','Steepkalender',[['st','Toon','sel',[['','Alles'],['act','Enkel nog bezig'],['done','Enkel klaar']]]]],
 ['log','📈','Mixlog en kosten',[['from','Vanaf','date'],['to','Tot en met','date']]],
 ['order','🛒','Bestellijst',[['lowml','Aroma bijna op = of minder dan (ml)','num','5']]]];
var REPP=[['📦 Voorraad',{sum:1,aroma:1,hw:1}],['🛒 Bestellijst',{order:1}],['🗂️ Hardware',{hw:1}],['📖 Recepten',{rec:1}],['🍶 Liquids',{liq:1,steep:1}],['📚 Alles',{sum:1,aroma:1,hw:1,rec:1,liq:1,steep:1,log:1,order:1}]];
function repSave(){store('vape_rep',REP)}
function repFv(s,k,d){const v=(REP.f[s]||{})[k];return v===undefined||v===null||v===''?(d===undefined?'':d):v}
function repSetF(s,k,v){(REP.f[s]=REP.f[s]||{})[k]=v;repSave();repPrev()}
function repTog(s,on){if(on)REP.sec[s]=1;else delete REP.sec[s];repSave();repRender()}
function repPreset(i){REP.sec=Object.assign({},REPP[i][1]);repSave();repRender()}
function repOpt(k,v){REP[k]=v;repSave();repPrev()}
function repTs(v){if(!v)return 0;const t=new Date(v+'T00:00:00').getTime();return isNaN(t)?0:t}
function repN(x,d){return (Math.round((+x||0)*Math.pow(10,d||0))/Math.pow(10,d||0)).toString().replace('.',',')}
function repLoc(x){return[x.room,x.case].filter(Boolean).join(' / ')}
function repFl(a){return(a||[]).filter(f=>f&&f.name).map(f=>f.name+' '+repN(f.pct,2)+'%').join(', ')}
function repData(s){
 if(s==='sum'){const inv=inventory.filter(i=>!i.wish),ml=inv.reduce((a,i)=>a+(+i.ml||0),0),val=inv.reduce((a,i)=>a+(+i.size>0?(+i.price||0)*(+i.ml||0)/+i.size:0),0),H=hwItems(),T=hwTotals(H),lm=liquids.reduce((a,l)=>a+(+l.ml||0),0);
  return{t:'Samenvatting',h:['Onderdeel','Waarde'],al:['','n'],rows:[['Aroma\'s in voorraad',inv.length],['Totale aromavoorraad',repN(ml,0)+' ml'],['Geschatte waarde aroma\'s',eur(val)],['Hardware-items',H.length+' ('+T.stuks+' stuks)'],['Waarde hardware',eur(T.val)],['Bijna op (hardware)',T.low],['Opgeslagen recepten',saved.length],['Liquids',liquids.length+' ('+repN(lm,0)+' ml)'],['Steep bezig',steep.filter(b=>Math.ceil(b.days-(Date.now()-(b.start||b.id))/864e5)>0).length]]}}
 if(s==='aroma'){const b=repFv(s,'brand'),r=repFv(s,'room').toLowerCase(),c=repFv(s,'case').toLowerCase(),st=repFv(s,'stock'),lm=+repFv(s,'lowml',5);
  const L=inventory.filter(i=>!i.wish&&(!b||brandOf(i)===b)&&(!r||String(i.room||'').toLowerCase().includes(r))&&(!c||String(i.case||'').toLowerCase().includes(c))&&(st!=='has'||(+i.ml||0)>0)&&(st!=='low'||(+i.ml||0)<=lm)).sort((x,y)=>String(x.name).localeCompare(String(y.name),'nl'));
  const ml=L.reduce((a,i)=>a+(+i.ml||0),0),val=L.reduce((a,i)=>a+(+i.size>0?(+i.price||0)*(+i.ml||0)/+i.size:0),0);
  return{t:'Aromavoorraad',h:['Aroma','Merk','Voorraad (ml)','Fles (ml)','Aanbevolen %','Locatie','Prijs'],al:['','','n','n','n','','n'],rows:L.map(i=>[i.name,brandOf(i),repN(i.ml,1),i.size||'',i.rec?repN(i.rec,1):'',repLoc(i),+i.price>0?eur(i.price):'']),foot:L.length+' aroma\'s · '+repN(ml,0)+' ml · geschatte waarde '+eur(val)}}
 if(s==='hw'){const c=repFv(s,'cat'),lw=repFv(s,'low');const L=hwItems().filter(i=>(!c||i.cat===c)&&(lw!=='low'||i.low)).sort((a,b)=>HWC.findIndex(x=>x[0]===a.cat)-HWC.findIndex(x=>x[0]===b.cat)||String(a.name).localeCompare(String(b.name),'nl')),T=hwTotals(L);
  return{t:'Hardware',h:['Soort','Naam','Details','Aantal','Melden bij','Prijs','Waarde'],al:['','','','n','n','n','n'],rows:L.map(i=>{const C=HWC.find(x=>x[0]===i.cat),q=i.qty===null?1:i.qty;return[C[2],i.name+(i.tag?' ('+i.tag+')':''),i.sub,q,i.min>0?i.min:'',i.price>0?eur(i.price):'',i.price>0?eur(q*i.price):'']}),low:L.map(i=>!!i.low),foot:L.length+' items · '+T.stuks+' stuks · waarde '+eur(T.val)+(T.low?' · '+T.low+' bijna op':'')}}
 if(s==='rec'){const q=repFv(s,'q').toLowerCase();const L=saved.filter(r=>!q||(String(r.name)+' '+repFl(r.flavors)).toLowerCase().includes(q));
  return{t:'Recepten',h:['Recept','Hoeveelheid','Nicotine','VG/PG',"Aroma's"],al:['','n','n','n',''],rows:L.map(r=>[r.name,(r.targetMl||'')+' ml',repN(r.targetNic,1)+' mg/ml',(r.targetVg!=null?r.targetVg+'/'+(100-r.targetVg):''),repFl(r.flavors)]),foot:L.length+' recepten'}}
 if(s==='liq'){const q=repFv(s,'q').toLowerCase(),f=repTs(repFv(s,'from')),t=repTs(repFv(s,'to'))?repTs(repFv(s,'to'))+864e5-1:0,h=repFv(s,'has');
  const L=liquids.filter(l=>(!q||(String(l.name)+' '+repFl(l.flavors)).toLowerCase().includes(q))&&(!f||(+l.t||0)>=f)&&(!t||(+l.t||0)<=t)&&(h!=='has'||(+l.ml||0)>0));
  return{t:'Liquids',h:['Liquid','Inhoud (ml)','Nicotine','VG/PG','Gemaakt',"Aroma's",'Locatie'],al:['','n','n','n','','',''],rows:L.map(l=>[l.name,repN(l.ml,1),repN(l.nic,1)+' mg/ml',l.vg+'/'+(100-l.vg),l.date||'',repFl(l.flavors),repLoc(l)]),foot:L.length+' liquids · '+repN(L.reduce((a,l)=>a+(+l.ml||0),0),0)+' ml'}}
 if(s==='steep'){const st=repFv(s,'st');const L=steep.filter(b=>{const left=Math.ceil(b.days-(Date.now()-(b.start||b.id))/864e5);return!st||(st==='act'?left>0:left<=0)});
  return{t:'Steepkalender',h:['Liquid','Start','Dagen','Klaar op','Status','Score','Notitie'],al:['','','n','','','',''],rows:L.map(b=>{const t0=b.start||b.id,left=Math.ceil(b.days-(Date.now()-t0)/864e5);return[b.name,dqLoc(t0),b.days,dqLoc(t0+b.days*864e5),left>0?left+' dagen te gaan':'klaar',b.rating?'★'.repeat(b.rating):'',b.notes||'']}),foot:L.length+' batches'}}
 if(s==='log'){const f=repTs(repFv(s,'from')),t=repTs(repFv(s,'to'))?repTs(repFv(s,'to'))+864e5-1:0;const L=log.filter(e=>(!f||e.t>=f)&&(!t||e.t<=t));const ml=L.reduce((a,e)=>a+(+e.ml||0),0),c=L.reduce((a,e)=>a+(+e.cost||0),0);
  return{t:'Mixlog en kosten',h:['Datum','Recept','Hoeveelheid (ml)','Kosten'],al:['','','n','n'],rows:L.map(e=>[dqLoc(e.t),(e.r&&e.r.name)||'',repN(e.ml,1),eur(e.cost)]),foot:L.length+' mixen · '+repN(ml,0)+' ml · '+eur(c)+(ml>0?' · '+eur(c/ml*10)+' per 10 ml':'')}}
 if(s==='order'){const lm=+repFv(s,'lowml',5),R=[];let tot=0;
  inventory.forEach(i=>{if(i.wish)R.push(['Wensenlijst',i.name,'',i.shop||'',+i.price>0?eur(i.price):'']),tot+=+i.price||0;else if((+i.ml||0)<=lm)R.push(['Aroma bijna op',i.name,repN(i.ml,1)+' ml',i.shop||'',+i.price>0?eur(i.price):'']),tot+=+i.price||0});
  hwItems().filter(i=>i.low).forEach(i=>{R.push(['Hardware: '+HWC.find(x=>x[0]===i.cat)[2],i.name,String(i.qty),i.sup,i.price>0?eur(i.price):'']);tot+=i.price||0});
  return{t:'Bestellijst',h:['Reden','Item','Nu','Winkel of leverancier','Prijs (1 stuk)'],al:['','','n','','n'],rows:R,foot:R.length+' items · ongeveer '+eur(tot)}}
 return null}
function repCss(){const fs={s:'8pt',n:'9.5pt',l:'11pt'}[REP.sz]||'9.5pt',ac=REP.col?'#0e7490':'#000';
 return'.rp{font:'+fs+'/1.35 Arial,Helvetica,sans-serif;color:#000;background:#fff;box-sizing:border-box}.rp *{box-sizing:border-box}.rp h1{font-size:18pt;margin:0 0 1mm;color:'+ac+'}.rp .meta{color:#555;font-size:8.5pt;margin-bottom:5mm}.rp h2{font-size:12.5pt;margin:6mm 0 2mm;border-bottom:1.5px solid '+ac+';color:'+ac+';padding-bottom:1mm;break-after:avoid}.rp table{width:100%;border-collapse:collapse;font-size:'+fs+'}.rp th{background:'+(REP.col?'#e0f2f7':'#eee')+';text-align:left;font-weight:700}.rp th,.rp td{border-bottom:1px solid #ccc;padding:1.3mm 1.8mm;vertical-align:top;word-break:break-word}.rp thead{display:table-header-group}.rp tr{break-inside:avoid;page-break-inside:avoid}.rp .n{text-align:right;white-space:nowrap}.rp .low td{font-weight:700}.rp .foot{margin-top:1.5mm;font-size:8.5pt;color:#333}.rp .pb{break-before:page;page-break-before:always}.rp .sec{margin-bottom:2mm}.rp .none{color:#777;font-style:italic;padding:2mm 0}'}
function repHTML(){const keys=REPS.filter(x=>REP.sec[x[0]]).map(x=>x[0]);const d=new Date(),ttl=REP.title.trim()||'E-Liquid Lab rapport';let first=true;
 const body=keys.map(k=>{const D=repData(k);if(!D)return'';const pb=REP.pb&&!first?' pb':'';first=false;
  const th=D.h.map((h,i)=>'<th class="'+(D.al[i]||'')+'">'+esc(h)+'</th>').join(''),tr=D.rows.map((r,ri)=>'<tr'+(D.low&&D.low[ri]?' class="low"':'')+'>'+r.map((c,i)=>'<td class="'+(D.al[i]||'')+'">'+esc(c==null?'':String(c))+'</td>').join('')+'</tr>').join('');
  return'<div class="sec'+pb+'"><h2>'+esc(D.t)+'</h2>'+(D.rows.length?'<table><thead><tr>'+th+'</tr></thead><tbody>'+tr+'</tbody></table>':'<div class="none">Geen items voor deze filters.</div>')+(D.foot?'<div class="foot">'+esc(D.foot)+'</div>':'')+'</div>'}).join('');
 return'<h1>'+esc(ttl)+'</h1><div class="meta">Afgedrukt op '+d.toLocaleDateString('nl-BE')+' om '+d.toLocaleTimeString('nl-BE',{hour:'2-digit',minute:'2-digit'})+'</div>'+(body||'<div class="none">Kies links minstens één onderdeel.</div>')}
function repText(){const keys=REPS.filter(x=>REP.sec[x[0]]).map(x=>x[0]);return(REP.title.trim()||'E-Liquid Lab rapport')+'\n'+new Date().toLocaleDateString('nl-BE')+'\n\n'+keys.map(k=>{const D=repData(k);return D?'== '+D.t+' ==\n'+D.rows.map(r=>'• '+r.filter(x=>x!==''&&x!=null).join(' · ')).join('\n')+(D.foot?'\n'+D.foot:''):''}).join('\n\n')}
function repPrev(){const el=$('repSheet'),wr=$('repWrap');if(!el||!wr)return;const land=REP.o==='l',W=land?1032:703,PH=land?703:1032;
 let st=$('repCss');if(!st){st=document.createElement('style');st.id='repCss';document.head.appendChild(st)}st.textContent=repCss()+'#tab-rep .fg{min-width:0}#tab-rep input:not(.cbx),#tab-rep select{min-width:0;max-width:100%}';
 el.className='rp';el.style.cssText='width:'+W+'px;padding:0;transform-origin:top left;background:#fff';el.innerHTML=repHTML();
 const s=Math.min(1,(wr.clientWidth||340)/W);el.style.transform='scale('+s+')';wr.style.height=Math.ceil(el.scrollHeight*s)+'px';
 let n=Math.max(1,Math.ceil(el.scrollHeight/PH));if(REP.pb){const S=[...el.querySelectorAll('.sec')];if(S.length)n=Math.max(1,S.reduce((a,x,i)=>a+Math.ceil(((i?0:x.offsetTop)+x.offsetHeight)/PH),0))}if($('repInfo'))$('repInfo').textContent='≈ '+n+' pagina'+(n>1?"'s":'')+' op A4 ('+(land?'liggend':'staand')+')'}
function repPrint(){const land=REP.o==='l';let st=$('pgStyle');if(!st){st=document.createElement('style');st.id='pgStyle';document.head.appendChild(st)}
 st.textContent='@page{size:A4 '+(land?'landscape':'portrait')+';margin:12mm;@bottom-right{content:"Pagina " counter(page) " van " counter(pages);font-size:8pt;color:#555}}'+repCss();
 let pa=$('pa');if(!pa){pa=document.createElement('div');pa.id='pa';document.body.appendChild(pa)}pa.innerHTML='<div class="rp">'+repHTML()+'</div>';
 try{window.print()}catch{try{navigator.clipboard.writeText(repText());toast('Printen niet beschikbaar: tekst gekopieerd')}catch{toast('⚠️ Printen is hier niet beschikbaar')}}}
function repCopy(){try{navigator.clipboard.writeText(repText()).then(()=>toast('📋 Rapport gekopieerd als tekst'),()=>toast('Kopiëren mislukt'))}catch{toast('Kopiëren mislukt')}}
function repFilterUI(s,F){return F.map(([k,l,ty,src,df])=>{const v=repFv(s,k,ty==='num'?src:df),oc='onchange="repSetF(\''+s+'\',\''+k+'\',this.value)"';let inp;
  if(ty==='sel'){let o=src;if(src==='brand')o=[['','Alle merken']].concat([...new Set(inventory.filter(i=>!i.wish).map(brandOf).filter(Boolean))].sort((a,b)=>a.localeCompare(b,'nl')).map(x=>[x,x]));else if(src==='hwcat')o=[['','Alle soorten']].concat(HWC.map(c=>[c[0],c[2]]));inp='<select '+oc+'>'+o.map(([a,b])=>'<option value="'+esc(a)+'"'+(String(a)===String(v)?' selected':'')+'>'+esc(b)+'</option>').join('')+'</select>'}
  else inp='<input type="'+(ty==='date'?'date':ty==='num'?'number':'text')+'"'+(ty==='num'?' min="0" inputmode="decimal"':'')+' value="'+esc(v)+'" '+(ty==='txt'?'oninput="repSetF(\''+s+'\',\''+k+'\',this.value)"':oc)+(ty==='txt'?' autocomplete="off"':'')+'>';
  return'<div class="fg"><label>'+esc(l)+'</label>'+inp+'</div>'}).join('')}
function repRender(){const el=$('repCard');if(!el)return;const act=document.activeElement&&document.activeElement.id;
 el.innerHTML='<div class="ch"><span class="ct">🖨️ Wat wil je afdrukken?</span></div><div style="display:flex;gap:6px;flex-wrap:wrap;margin-bottom:8px">'+REPP.map((p,i)=>'<button class="b2 sm" onclick="repPreset('+i+')">'+p[0]+'</button>').join('')+'</div>'+
 REPS.map(([k,ic,n,F])=>{const on=!!REP.sec[k];return'<div style="border:1px solid '+(on?'var(--ac)':'var(--bd)')+';border-radius:12px;padding:8px 10px;margin-bottom:6px"><label style="display:flex;gap:8px;align-items:center;font-weight:700;font-size:.86rem"><input type="checkbox" class="cbx" '+(on?'checked ':'')+'onchange="repTog(\''+k+'\',this.checked)" style="width:auto"> '+ic+' '+n+'</label>'+(on&&F.length?'<div class="g2" style="margin-top:8px">'+repFilterUI(k,F)+'</div>':'')+'</div>'}).join('');
 const o=$('repOpt');if(o)o.innerHTML='<div class="g2"><div class="fg" style="grid-column:1/-1"><label>Titel</label><input value="'+esc(REP.title)+'" placeholder="E-Liquid Lab rapport" oninput="repOpt(\'title\',this.value)" autocomplete="off"></div><div class="fg"><label>Richting</label><select onchange="repOpt(\'o\',this.value)"><option value="p"'+(REP.o==='p'?' selected':'')+'>Staand</option><option value="l"'+(REP.o==='l'?' selected':'')+'>Liggend</option></select></div><div class="fg"><label>Tekstgrootte</label><select onchange="repOpt(\'sz\',this.value)"><option value="s"'+(REP.sz==='s'?' selected':'')+'>Klein</option><option value="n"'+(REP.sz==='n'?' selected':'')+'>Normaal</option><option value="l"'+(REP.sz==='l'?' selected':'')+'>Groot</option></select></div></div><label style="display:flex;gap:8px;align-items:center;font-size:.82rem;margin:6px 0"><input type="checkbox" class="cbx" '+(REP.pb?'checked ':'')+'onchange="repOpt(\'pb\',this.checked)" style="width:auto"> Elk onderdeel op een nieuwe pagina</label><label style="display:flex;gap:8px;align-items:center;font-size:.82rem;margin:6px 0"><input type="checkbox" class="cbx" '+(REP.col?'checked ':'')+'onchange="repOpt(\'col\',this.checked)" style="width:auto"> Kleur (uit = zwart-wit)</label>';
 repPrev();if(act&&$(act)&&act!=='repCard')try{$(act).focus()}catch{}}
ghAdd('rep','rep',repRender);
try{grpSet('rep','rep',1)}catch{}
window.addEventListener('resize',()=>{try{if($('tab-rep').classList.contains('on'))repPrev()}catch{}});

/* ===== v6.7.0: druppels, 2 decimalen, aroma-vlaggen, bestanden (pdf/csv), bestelling delen, forumtekst, auto-back-up, coil-opvolging */
/* --- A: druppels en 2 decimalen in het recept --- */
function dpmOf(name){const it=findInv(name);return it&&+it.dpm>0?+it.dpm:DPM()}
function flDrRaw(f){const d=Math.max(0,num('targetMl',0))*(+f.pct||0)/100*dpmOf(f.name);return d>=10?String(Math.round(d)):String(Math.round(d*10)/10)}
function flDr(f){return flDrRaw(f).replace('.',',')}
function fdSync(i){const f=flavors[i],e=$('fd-'+i);if(f&&e&&document.activeElement!==e)e.value=flDrRaw(f)}
function fdSet(i,v){const f=flavors[i];if(!f)return;const d=parseFloat(String(v).replace(',','.')),ml=num('targetMl',0);if(!(d>=0)||!(ml>0))return;f.pct=Math.round(d/dpmOf(f.name)/ml*100*1000)/1000;const e=$('fp-'+i);if(e)e.value=f.pct;calculate()}
renderFlavors=function(){$('flavors').innerHTML=flavors.map((f,i)=>`<div class="fr"><input type="text" value="${esc(f.name)}" autocomplete="off" list="aromaDL" placeholder="Aroma" oninput="updFlavor(${i},'name',this.value);fdSync(${i})"><input type="number" id="fp-${i}" value="${f.pct}" step="0.01" min="0" inputmode="decimal" oninput="updFlavor(${i},'pct',parseFloat(this.value)||0);fdSync(${i})"><span class="sub">%</span><input type="number" id="fd-${i}" value="${flDrRaw(f)}" step="1" min="0" inputmode="decimal" placeholder="dr" title="Druppels" oninput="fdSet(${i},this.value)" style="flex:0 0 62px"><span class="sub">dr</span><button class="x" onclick="rmFlavor(${i})">✕</button></div>`).join('')};
(function(){const o=calcNow;calcNow=function(){const r=o.apply(this,arguments);try{flavors.forEach((f,i)=>fdSync(i))}catch(e){}return r}})();
/* --- B: waarschuwingsvlaggen per aroma --- */
var FLG=[['irr','Irriterend bij hoog %'],['cry','Kan kristalliseren of neerslag geven'],['col','Verkleurt de liquid'],['bit','Bitter of chemisch bij hoog %'],['stp','Heeft een lange steeptijd nodig'],['coil','Vervuilt coils sneller'],['dia','Bevat diacetyl of aanverwant (zuivel, room)']];
function akXHTML(i){const it=inventory[+i];if(!it)return'';const a=Array.isArray(it.fl)?it.fl:[];return'<div class="it" style="display:block;margin-top:8px"><b>⚠️ Mijn waarschuwingen</b><div class="sub" style="margin-bottom:6px">Vink aan wat voor jou geldt. De app waarschuwt in een recept dat dit aroma gebruikt.</div><div class="g2"><div class="fg"><label>Druppels per ml (dit aroma)</label><input type="number" min="5" max="60" step="1" inputmode="decimal" placeholder="'+DPM()+'" value="'+(+it.dpm>0?it.dpm:'')+'" onchange="akSet('+i+',\'dpm\',this.value)"></div></div>'+FLG.map(([k,l])=>'<label style="display:flex;gap:8px;align-items:center;font-size:.82rem;margin:4px 0"><input type="checkbox" class="cbx" style="width:auto" '+(a.includes(k)?'checked ':'')+'onchange="akFl('+i+',\''+k+'\',this.checked)"> '+esc(l)+'</label>').join('')+'</div>'}
function akFl(i,k,on){const it=inventory[+i];if(!it)return;undoPush('Aroma-vlag gewijzigd');let a=(Array.isArray(it.fl)?it.fl:[]).filter(x=>x!==k);if(on)a.push(k);if(a.length)it.fl=a;else delete it.fl;store('vape_inv_master',inventory);try{calculate()}catch(e){}}
(function(){const o=akRender;akRender=function(){o.apply(this,arguments);const el=$('akOut'),s=$('akSel');if(el&&s&&s.value!==''&&inventory[+s.value])el.insertAdjacentHTML('beforeend',akXHTML(s.value))}})();
(function(){const o=recCheck;recCheck=function(r,live){const out=o.apply(this,arguments)||[];try{(r.flavors||[]).forEach(f=>{const it=f&&f.name?findInv(f.name):null;if(it&&Array.isArray(it.fl)&&it.fl.length&&+f.pct>0)out.push({l:'w',t:esc(f.name)+': '+it.fl.map(k=>((FLG.find(x=>x[0]===k)||[])[1]||k).toLowerCase()).join(', ')+'.'})})}catch(e){}return out}})();
/* aromadichtheid in het resultaat */
/* --- C: hardware: huidige coil per toestel --- */
(function(){const o=hwItems;hwItems=function(){const L=o.apply(this,arguments);L.forEach(i=>{if(i.cat!=='mod')return;try{const d=devs.find(x=>String(x.id)===String(i.id)),c=d&&gzCur(d);if(!c)return;const it=c.c?gzGet(c.c):null,u=gzUse(d,c),Lf=it?gzCoilLife(it):0,M=it?gzCoilMl(it):0,fr=Math.max(Lf>0?u.days/Lf:0,M>0?u.ml/M:0);i.coil=(it?it.name:'coil')+' · '+Math.round(u.days)+' d'+(u.ml>0?' · '+Math.round(u.ml)+' ml':'');if(fr>=.85)i.tag=(i.tag?i.tag+', ':'')+'coil bijna aan vervanging toe'}catch(e){}});return L}})();
/* --- D: rapport als bestand (pdf, csv) --- */
function repCsv(){const q=v=>'"'+String(v==null?'':v).replace(/"/g,'""')+'"';return'﻿'+REPS.filter(x=>REP.sec[x[0]]).map(x=>{const D=repData(x[0]);return D?q(D.t)+'\n'+D.h.map(q).join(';')+'\n'+D.rows.map(r=>r.map(q).join(';')).join('\n'):''}).join('\n\n')}
async function repCsvOut(){if(!REPS.some(x=>REP.sec[x[0]]))return toast('Kies eerst een onderdeel');try{await outFile('rapport_'+bkStamp()+'.csv',new Blob([repCsv()],{type:'text/csv'}))}catch(e){toast('❌ '+String(e&&e.message||e).slice(0,60))}}
async function repPdfBlob(){const land=REP.o==='l',PW=land?1754:1240,PH=land?1240:1754,M=84,CW=PW-2*M,fs={s:17,n:20,l:24}[REP.sz]||20,lh=Math.round(fs*1.35),pad=Math.round(fs*.45),ac=REP.col?'#0e7490':'#000',FF='Arial, Helvetica, sans-serif';
 const keys=REPS.filter(x=>REP.sec[x[0]]).map(x=>x[0]),pages=[];let cv,cx,y;
 const nw=()=>{cv=document.createElement('canvas');cv.width=PW;cv.height=PH;cx=cv.getContext('2d');cx.fillStyle='#fff';cx.fillRect(0,0,PW,PH);cx.textBaseline='top';pages.push(cv);y=M};
 const ft=(b,s)=>{cx.font=(b?'bold ':'')+(s||fs)+'px '+FF};
 const wrap=(t,w)=>{t=String(t==null?'':t);const out=[];t.split('\n').forEach(p=>{let line='';p.split(/\s+/).filter(Boolean).forEach(wd=>{while(cx.measureText(wd).width>w){let k=wd.length;while(k>1&&cx.measureText(wd.slice(0,k)).width>w)k--;if(line){out.push(line);line=''}out.push(wd.slice(0,k));wd=wd.slice(k)}const t2=line?line+' '+wd:wd;if(cx.measureText(t2).width>w&&line){out.push(line);line=wd}else line=t2});out.push(line)});return out.length?out:['']};
 nw();ft(true,Math.round(fs*1.9));cx.fillStyle=ac;cx.fillText(REP.title.trim()||'E-Liquid Lab rapport',M,y);y+=Math.round(fs*2.4);ft(false,Math.round(fs*.85));cx.fillStyle='#555';cx.fillText('Afgedrukt op '+new Date().toLocaleDateString('nl-BE'),M,y);y+=Math.round(fs*2.2);let first=true;
 for(const k of keys){const D=repData(k);if(!D)continue;if(REP.pb&&!first)nw();first=false;
  if(y+fs*5>PH-M)nw();ft(true,Math.round(fs*1.3));cx.fillStyle=ac;cx.fillText(D.t,M,y);y+=Math.round(fs*1.75);cx.fillRect(M,y,CW,2);y+=Math.round(fs*.5);
  if(!D.rows.length){ft(false);cx.fillStyle='#777';cx.fillText('Geen items voor deze filters.',M,y);y+=lh+pad;continue}
  const n=D.h.length;ft(true);const nat=D.h.map((h,c)=>{let m=cx.measureText(String(h)).width;ft(false);D.rows.forEach(r=>{m=Math.max(m,cx.measureText(String(r[c]==null?'':r[c])).width)});ft(true);return Math.min(m+2*pad,CW*.5)});
  let tot=nat.reduce((a,b)=>a+b,0),W;if(tot<=CW)W=nat.map(w=>w*CW/tot);else{const avg=CW/n;let fixed=0,flex=0;nat.forEach(w=>{if(w<=avg)fixed+=w;else flex+=w});W=nat.map(w=>w<=avg?w:w*(CW-fixed)/flex)}
  const X=[];let ax=M;W.forEach(w=>{X.push(ax);ax+=w});
  const head=()=>{ft(true);const H=Math.max(...D.h.map((h,c)=>wrap(h,W[c]-2*pad).length))*lh+pad;cx.fillStyle=REP.col?'#e0f2f7':'#eee';cx.fillRect(M,y,CW,H);cx.fillStyle='#000';D.h.forEach((h,c)=>{const L=wrap(h,W[c]-2*pad);L.forEach((s,j)=>{const tw=cx.measureText(s).width;cx.fillText(s,D.al[c]==='n'?X[c]+W[c]-pad-tw:X[c]+pad,y+pad/2+j*lh)})});y+=H};
  head();
  D.rows.forEach((r,ri)=>{ft(!!(D.low&&D.low[ri]));const cells=r.map((v,c)=>wrap(v,W[c]-2*pad)),H=Math.max(...cells.map(l=>l.length))*lh+pad;if(y+H>PH-M-30){nw();head();ft(!!(D.low&&D.low[ri]))}
   cx.fillStyle='#000';cells.forEach((L,c)=>L.forEach((s,j)=>{const tw=cx.measureText(s).width;cx.fillText(s,D.al[c]==='n'?X[c]+W[c]-pad-tw:X[c]+pad,y+pad/2+j*lh)}));y+=H;cx.fillStyle='#ccc';cx.fillRect(M,y-1,CW,1)});
  if(D.foot){y+=Math.round(fs*.3);ft(false,Math.round(fs*.9));cx.fillStyle='#333';cx.fillText(D.foot,M,y);y+=Math.round(fs*1.6)}y+=Math.round(fs*.8)}
 const N=pages.length;pages.forEach((p,i)=>{const c=p.getContext('2d');c.font=Math.round(fs*.85)+'px '+FF;c.textBaseline='top';c.fillStyle='#555';const t='Pagina '+(i+1)+' van '+N;c.fillText(t,PW-M-c.measureText(t).width,PH-M+20)});
 const jp=await Promise.all(pages.map(p=>new Promise(r=>p.toBlob(b=>b.arrayBuffer().then(x=>r(new Uint8Array(x))),'image/jpeg',.86))));
 const enc=new TextEncoder(),ch=[],off=[];let len=0;const put=u=>{ch.push(u);len+=u.length},st=s=>put(enc.encode(s)),ob=(id,f)=>{off[id]=len;st(id+' 0 obj\n');f();st('endobj\n')};
 const wp=land?841.89:595.28,hp=land?595.28:841.89;st('%PDF-1.4\n');
 ob(1,()=>st('<< /Type /Catalog /Pages 2 0 R >>\n'));ob(2,()=>st('<< /Type /Pages /Kids ['+jp.map((_,i)=>(3+3*i)+' 0 R').join(' ')+'] /Count '+N+' >>\n'));
 jp.forEach((b,i)=>{const pg=3+3*i,ct=4+3*i,im=5+3*i,cs='q '+wp+' 0 0 '+hp+' 0 0 cm /Im0 Do Q';
  ob(pg,()=>st('<< /Type /Page /Parent 2 0 R /MediaBox [0 0 '+wp+' '+hp+'] /Resources << /XObject << /Im0 '+im+' 0 R >> >> /Contents '+ct+' 0 R >>\n'));
  ob(ct,()=>st('<< /Length '+cs.length+' >>\nstream\n'+cs+'\nendstream\n'));
  ob(im,()=>{st('<< /Type /XObject /Subtype /Image /Width '+PW+' /Height '+PH+' /ColorSpace /DeviceRGB /BitsPerComponent 8 /Filter /DCTDecode /Length '+b.length+' >>\nstream\n');put(b);st('\nendstream\n')})});
 const xr=len,tot2=3+3*N;st('xref\n0 '+tot2+'\n0000000000 65535 f \n');for(let i=1;i<tot2;i++)st(String(off[i]).padStart(10,'0')+' 00000 n \n');st('trailer\n<< /Size '+tot2+' /Root 1 0 R >>\nstartxref\n'+xr+'\n%%EOF');
 return new Blob(ch,{type:'application/pdf'})}
async function repPdfOut(){if(!REPS.some(x=>REP.sec[x[0]]))return toast('Kies eerst een onderdeel');toast('📄 PDF wordt gemaakt…');try{const b=await repPdfBlob();await outFile('rapport_'+bkStamp()+'.pdf',b)}catch(e){toast('❌ PDF maken mislukt: '+String(e&&e.message||e).slice(0,60))}}
/* --- E: bestellijst delen --- */
function ordText(){const D=repData('order'),g={};D.rows.forEach(r=>{const s=r[3]||'Overig';(g[s]=g[s]||[]).push(r)});const ks=Object.keys(g);if(!ks.length)return'';return'🛒 Bestellijst ('+new Date().toLocaleDateString('nl-BE')+')\n\n'+ks.map(s=>s+':\n'+g[s].map(r=>'• '+r[1]+(r[2]?' (nu '+r[2]+')':'')).join('\n')).join('\n\n')}
async function ordShare(kind){const t=ordText();if(!t)return toast('Er is niets te bestellen');
 try{if(kind==='mail'){location.href='mailto:?subject='+encodeURIComponent('Bestellijst')+'&body='+encodeURIComponent(t);return}
  if(typeof NAT!=='undefined'&&NAT.ok){await natP('Share').share({title:'Bestellijst',text:t,dialogTitle:'Bestellijst delen'});return}
  if(navigator.share){await navigator.share({title:'Bestellijst',text:t});return}
  window.open('https://wa.me/?text='+encodeURIComponent(t),'_blank')}catch(e){if(e&&/abort|cancel/i.test(String(e.name||e.message||e)))return;try{await navigator.clipboard.writeText(t);toast('📋 Delen niet beschikbaar: lijst gekopieerd')}catch(e2){toast('Delen mislukt')}}}
function ordCopy(){const t=ordText();if(!t)return toast('Er is niets te bestellen');try{navigator.clipboard.writeText(t).then(()=>toast('📋 Bestellijst gekopieerd'),()=>toast('Kopiëren mislukt'))}catch{toast('Kopiëren mislukt')}}
function ordRender(){const el=$('ordTx');if(el)el.value=ordText()||'Niets om te bestellen. Alles staat boven de ingestelde grens.'}
/* --- F: forumtekst --- */
var FT={fmt:'bb'};
function ftSrc(){const s=$('ftSel');if(!s)return null;return s.value==='cur'?curRecipe():saved[+s.value]}
function ftBuild(){const r=ftSrc();if(!r)return'';const ml=+r.targetMl||0,nic=+r.targetNic||0,vg=+r.targetVg||0,fm=FT.fmt,B=t=>fm==='bb'?'[b]'+t+'[/b]':fm==='md'?'**'+t+'**':t,fl=(r.flavors||[]).filter(f=>f&&f.name&&+f.pct>0),steep=Math.max(0,...fl.map(f=>+((findInv(f.name)||{}).steep)||0)),it=f=>f.name+' '+repN(f.pct,2)+'% ('+repN(ml*f.pct/100,2)+' ml)';
 const head=[B(r.name||'Recept'),'',ml+' ml · '+repN(nic,1)+' mg/ml '+(r.nicType==='salts'?'nic salt':'freebase')+' · '+vg+'VG/'+(100-vg)+'PG','',B("Aroma's")+' ('+repN(fl.reduce((a,f)=>a+(+f.pct),0),2)+'% totaal):'];
 const body=fm==='bb'?['[list]'].concat(fl.map(f=>'[*] '+it(f)),['[/list]']):fl.map(f=>'- '+it(f));
 return head.concat(body,steep>0?['','Steep: '+steep+' dagen']:[]).join('\n')}
function ftRender(){const s=$('ftSel');if(!s)return;const cur=s.value;s.innerHTML='<option value="cur">Huidig recept (Mixen)</option>'+saved.map((r,i)=>'<option value="'+i+'">'+esc(r.name||'Recept')+'</option>').join('');if(cur&&[...s.options].some(o=>o.value===cur))s.value=cur;ftOut()}
function ftOut(){const t=$('ftTx');if(t)t.value=ftBuild()}
function ftFmt(v){FT.fmt=v;ftOut()}
function ftCopy(){const t=ftBuild();if(!t)return;try{navigator.clipboard.writeText(t).then(()=>toast('📋 Forumtekst gekopieerd'),()=>toast('Kopiëren mislukt'))}catch{toast('Kopiëren mislukt')}}
/* --- G: automatische back-up naar je map bij wijzigingen --- */
var BKA={h:'',t:0};
function bkaState(){try{return JSON.stringify(rpObj())}catch{return''}}
function bkaRun(){try{if(typeof NAT==='undefined'||!NAT.ok)return;const s=load('vape_natbk',{});if(!s.on)return;const h=bkaState();if(!BKA.h){BKA.h=h;return}if(h===BKA.h)return;if(Date.now()-BKA.t<3e5)return;BKA.h=h;BKA.t=Date.now();s.t=0;store('vape_natbk',s);natBkRun(false)}catch(e){}}
setTimeout(()=>{BKA.h=bkaState()},6000);setInterval(()=>{if(!document.hidden)bkaRun()},120000);
document.addEventListener('visibilitychange',()=>{if(document.hidden){BKA.t=0;bkaRun()}});
/* rapport-tab uitbreiden */
(function(){const o=repRender;repRender=function(){o.apply(this,arguments);ordRender()}})();
ghAdd('saved','saved',ftRender);ghAdd('rep','rep',ordRender);

/* gedeelde minuut-timer voor steep- en meldingscontrole */
setInterval(()=>{(window.TK||[]).forEach(f=>{try{f()}catch(e){}})},60000);
/* ===== v6.7.1: pods rechtstreeks aan toestellen koppelen */
function piLinkHTML(x){const D=devs.filter(d=>d&&d.status!=='sold');if(!D.length)return'<div class="sub" style="margin-top:6px">Voeg eerst een toestel toe om dit podtype te koppelen.</div>';
 return'<div style="margin-top:8px"><div class="sub"><b>🔗 Gebruikt in toestel</b> <span style="opacity:.8">(de voorraad daalt automatisch als je daar een pod vervangt)</span></div><div style="display:flex;flex-wrap:wrap;gap:4px 14px;margin-top:4px">'+D.map(d=>{const mine=String(d.podType)===String(x.id),other=d.podType&&!mine?piGet(d.podType):null;return'<label class="sub" style="display:inline-flex;gap:6px;align-items:center"><input type="checkbox" class="cbx" style="width:auto" '+(mine?'checked ':'')+'onchange="piLink(\''+x.id+'\',\''+d.id+'\',this.checked)"> '+esc(d.name||'Toestel')+(other?' <span style="opacity:.7">(nu: '+esc(other.name)+')</span>':'')+'</label>'}).join('')+'</div></div>'}
function piLink(pid,did,on){const x=piGet(pid),d=devOf(did);if(!x||!d)return;undoPush('Podtype gekoppeld');
 if(on){d.podType=x.id;if(Array.isArray(x.dv)&&x.dv.length&&!x.dv.map(String).includes(String(d.id)))x.dv.push(d.id)}else if(String(d.podType)===String(pid))d.podType='';
 store('vape_devs',devs);store('vape_podinv',podinv);podRender();try{toast(on?'🔗 '+x.name+' gekoppeld aan '+d.name:'Koppeling verwijderd')}catch(e){}}
(function(){const o=hwItems;hwItems=function(){const L=o.apply(this,arguments);L.forEach(i=>{if(i.cat==='pod'&&!i.sub){const u=devs.filter(d=>String(d.podType)===String(i.id)).map(d=>d.name);i.sub=u.length?'Gebruikt in: '+u.join(', '):'Nog aan geen toestel gekoppeld'}});return L}})();
/* ===== v6.8.0: lege flessen, proefmoment, import, terugrekenen, wegen, smaakquiz ===== */
const v6n=(x,d)=>{const v=parseFloat(String(x==null?'':x).replace(',','.').replace(/[^0-9.\-]/g,''));return isFinite(v)?v:(d==null?0:d)};
function v6card(host,id,title,body){const h=$(host);if(!h||$(id))return;h.insertAdjacentHTML('beforeend','<div class="card" id="'+id+'"><div class="ch"><span class="ct">'+title+'</span></div>'+body+'</div>')}

/* --- 1. Lege flessen --- */
function ebLoad(){const o=load('vape_emptybt',null);return o&&o.l?o:{l:[{s:10,n:0,min:2},{s:30,n:0,min:2},{s:60,n:0,min:2},{s:120,n:0,min:1}]}}
function ebSave(o){store('vape_emptybt',o)}
function ebRender(){const el=$('ebBox');if(!el)return;const o=ebLoad();
 el.innerHTML=o.l.map((x,i)=>'<div class="it" style="gap:8px;align-items:center;flex-wrap:wrap"><b style="min-width:62px">'+x.s+' ml</b>'
  +'<button class="b2 sm" onclick="ebAdj('+i+',-1)">−</button><b id="ebN'+i+'" style="min-width:28px;text-align:center'+(x.n<=x.min?';color:var(--am)':'')+'">'+x.n+'</b><button class="b2 sm" onclick="ebAdj('+i+',1)">♻️ +1</button>'
  +'<span class="sub">min</span><input type="number" inputmode="numeric" value="'+x.min+'" style="width:56px" onchange="ebMin('+i+',this.value)">'
  +'<button class="b2 sm" onclick="ebDel('+i+')" title="Verwijderen">🗑️</button></div>').join('')||'<p class="note">Nog geen groottes.</p>';
 const low=o.l.filter(x=>x.n<=x.min);$('ebWarn').innerHTML=low.length?'⚠️ Bijna geen lege flessen: '+low.map(x=>x.s+' ml ('+x.n+')').join(', ')+'. Staat automatisch op je bestellijst.':''}
function ebAdj(i,d){const o=ebLoad();if(!o.l[i])return;o.l[i].n=Math.max(0,o.l[i].n+d);ebSave(o);ebRender()}
function ebMin(i,v){const o=ebLoad();if(!o.l[i])return;o.l[i].min=Math.max(0,Math.round(v6n(v)));ebSave(o);ebRender()}
function ebDel(i){const o=ebLoad();o.l.splice(i,1);ebSave(o);ebRender()}
function ebNew(){const s=Math.round(v6n($('ebS').value));if(!(s>0))return toast('⚠️ Geef een grootte in ml');const o=ebLoad();if(o.l.some(x=>x.s===s))return toast('Die grootte staat er al');o.l.push({s,n:0,min:2});o.l.sort((a,b)=>a.s-b.s);ebSave(o);$('ebS').value='';ebRender()}
function ebUsed(l){try{const s=Math.round(+l.bottle||+l.ml||0),o=ebLoad(),x=o.l.find(y=>y.s===s);if(!x||x.n<=0)return;x.n--;ebSave(o);if(x.n<=x.min)toast('🍼 Nog '+x.n+' lege fles'+(x.n===1?'':'sen')+' van '+x.s+' ml');if($('ebBox'))ebRender()}catch{}}
(function(){const a=lmAdd;lmAdd=function(){const n=liquids.length,r=a.apply(this,arguments);if(liquids.length>n)ebUsed(liquids[0]);return r};
 const b=addLiquidFromBatch;addLiquidFromBatch=function(){const n=liquids.length,r=b.apply(this,arguments);if(liquids.length>n)ebUsed(liquids[0]);return r};
 const c=repData;repData=function(s){const D=c.apply(this,arguments);if(s==='order'&&D){ebLoad().l.filter(x=>x.n<=x.min).forEach(x=>D.rows.push(['Lege flessen','Lege fles '+x.s+' ml',String(x.n),'','']))}return D};
 const d=ntItems;ntItems=function(){const a=d.apply(this,arguments);try{ebLoad().l.filter(x=>x.n<=x.min).forEach(x=>a.push({key:'eb:'+x.s+':'+x.n,t:'Lege flessen bijna op',b:x.s+' ml: nog '+x.n+' stuks.'}))}catch{}return a};})();

/* --- 2. Proefalarm --- */
function tasteCfg(){const o=load('vape_taste_at',null);return o&&o.time?o:{on:0,time:'19:00'}}
function tasteAt(b){const end=steepEnd(b),c=tasteCfg();if(!c.on)return end;const p=String(c.time).split(':').map(Number),d=new Date(end);d.setHours(p[0]||0,p[1]||0,0,0);if(d.getTime()<end)d.setDate(d.getDate()+1);return d.getTime()}
function tasteFmt(t){const d=new Date(t);return d.toLocaleDateString('nl-BE',{weekday:'short',day:'numeric',month:'short'})+' '+String(d.getHours()).padStart(2,'0')+':'+String(d.getMinutes()).padStart(2,'0')}
function tasteRender(){const el=$('tsBox');if(!el)return;const c=tasteCfg(),T=tasteCfg;
 const L=steep.filter(b=>!b.notified).map(b=>({b,at:tasteAt(b)})).sort((x,y)=>x.at-y.at);
 el.innerHTML='<div style="display:flex;gap:10px;align-items:center;flex-wrap:wrap"><label style="display:flex;gap:6px;align-items:center"><input type="checkbox" id="tsOn" '+(c.on?'checked':'')+' onchange="tasteSet()"> Melden op mijn proefmoment</label><input type="time" id="tsTime" value="'+esc(c.time)+'" onchange="tasteSet()"></div>'
  +'<p class="note">'+(c.on?'Je krijgt de melding op het eerstvolgende proefmoment nadat een steep klaar is, niet midden in de nacht.':'Staat uit: je krijgt de melding zodra de steeptijd voorbij is. Zet aan om te melden op een vast tijdstip.')+'</p>'
  +(L.length?L.map(x=>'<div class="rr"><span>'+esc(x.b.name)+'</span><span class="rv">'+(c.on?'proeven: ':'klaar: ')+tasteFmt(x.at)+'</span></div>').join(''):'<p class="note">Geen lopende steeps.</p>')}
function tasteSet(){store('vape_taste_at',{on:$('tsOn').checked?1:0,time:$('tsTime').value||'19:00'});tasteRender();try{if(typeof natSync==='function')natSync()}catch{}}
(function(){const o=natEvents;natEvents=function(items){const ev=o.apply(this,arguments);try{steep.filter(b=>!b.notified).forEach(b=>{const at=tasteAt(b);if(at>Date.now()+5e3)ev.push({key:'steep:'+b.id+':'+at,at,t:'⏳ Klaar om te proeven',b:b.name,act:'pods'})})}catch{}return ev}})();

/* --- 3. Importeren --- */
const IMP={rows:[],head:[],kind:'aroma',map:{}};
const IMPF={aroma:[['name','Naam',/naam|name|aroma|smaak|product|flavou?r/i],['brand','Merk',/merk|brand|fabrikant|maker/i],['ml','Voorraad (ml)',/voorraad|stock|inhoud|ml|rest|quantity|qty/i],['size','Fles (ml)',/fles|size|volume|bottle|grootte/i],['price','Prijs',/prijs|price|kost|cost/i],['rec','Aanbevolen %',/aanbevolen|rec|dosering|%|percent/i],['room','Kamer',/kamer|room|locatie|location/i],['case','Koffer/lade',/koffer|case|lade|drawer|box/i]],
 recipe:[['name','Naam',/naam|name|recept|recipe/i],['ml','Volume (ml)',/volume|ml|inhoud|size/i],['nic','Nicotine (mg/ml)',/nic|mg/i],['vg','VG %',/vg/i],['arom','Aroma\'s (A 5; B 3)',/aroma|flavou?r|ingredi|smaken|flavors/i]]};
function impKind(k){IMP.kind=k;impGuess();impRender()}
function impGuess(){IMP.map={};const used={};IMPF[IMP.kind].forEach(([k,n,re])=>{const i=IMP.head.findIndex((h,j)=>!used[j]&&re.test(h));if(i>=0){IMP.map[k]=i;used[i]=1}})}
function xiParse(t){const R=csvParse(t).filter(r=>r.some(c=>String(c).trim()));if(R.length<2)return toast('⚠️ Ik vind geen rijen. De eerste regel moet kolomnamen bevatten.');IMP.head=R[0].map(x=>String(x).trim());IMP.rows=R.slice(1);impGuess();impRender()}
function impFile(inp){const f=inp.files&&inp.files[0];if(!f)return;if(/\.xlsx?$/i.test(f.name)){inp.value='';return toast('Excel: kies in Excel "Opslaan als" → CSV en laad dat bestand')}const r=new FileReader();r.onload=()=>{$('impTxt').value=String(r.result);xiParse(String(r.result))};r.readAsText(f);inp.value=''}
function impRender(){const el=$('impMap');if(!el)return;if(!IMP.rows.length){el.innerHTML='';return}
 const opt=(sel)=>'<option value="">(niet gebruiken)</option>'+IMP.head.map((h,i)=>'<option value="'+i+'"'+(sel===i?' selected':'')+'>'+esc(h||'kolom '+(i+1))+'</option>').join('');
 el.innerHTML='<div class="fg"><label>Wat importeer je?</label><select onchange="impKind(this.value)"><option value="aroma"'+(IMP.kind==='aroma'?' selected':'')+'>Aroma\'s</option><option value="recipe"'+(IMP.kind==='recipe'?' selected':'')+'>Recepten</option></select></div>'
  +IMPF[IMP.kind].map(([k,n])=>'<div class="fg"><label>'+n+'</label><select onchange="IMP.map[\''+k+'\']=this.value===\'\'?undefined:+this.value;impPrev()">'+opt(IMP.map[k])+'</select></div>').join('')
  +'<div id="impPrev"></div><button class="b1" onclick="xiGo()">⬇️ Importeren</button>';impPrev()}
function impCell(r,k){const i=IMP.map[k];return i==null?'':String(r[i]==null?'':r[i]).trim()}
function impItems(){const K=IMP.kind;return IMP.rows.map(r=>{
 if(K==='aroma'){let n=impCell(r,'name'),b=impCell(r,'brand');if(!n)return null;if(b&&!n.toLowerCase().startsWith(b.toLowerCase()))n=b+' - '+n;const o={name:n,ml:v6n(impCell(r,'ml')),size:v6n(impCell(r,'size')),price:v6n(impCell(r,'price'))},rc=v6n(impCell(r,'rec')),ro=impCell(r,'room'),cs=impCell(r,'case');if(rc>0)o.rec=rc;if(ro)o.room=ro;if(cs)o.case=cs;if(!o.size&&o.ml)o.size=o.ml;return o}
 const n=impCell(r,'name');if(!n)return null;const fl=impCell(r,'arom').split(/[;|\n]+/).map(s=>s.trim()).filter(Boolean).map(s=>{const m=s.match(/^(.*?)[\s:=(]*([0-9]+(?:[.,][0-9]+)?)\s*%?\)?$/);return m?{name:m[1].trim(),pct:v6n(m[2])}:{name:s,pct:0}}).filter(f=>f.name);
 return{name:n,targetMl:v6n(impCell(r,'ml'),60)||60,targetNic:v6n(impCell(r,'nic')),targetVg:v6n(impCell(r,'vg'),70)||70,flavors:fl}}).filter(Boolean)}
function impPrev(){const el=$('impPrev');if(!el)return;const L=impItems();el.innerHTML='<p class="note"><b>'+L.length+'</b> '+(IMP.kind==='aroma'?'aroma\'s':'recepten')+' gevonden. Voorbeeld:</p>'+L.slice(0,4).map(x=>'<div class="rr"><span>'+esc(x.name)+'</span><span class="rv">'+(IMP.kind==='aroma'?(x.ml||0)+' ml':x.flavors.length+' aroma\'s')+'</span></div>').join('')}
function xiGo(){const L=impItems();if(!L.length)return toast('⚠️ Niets om te importeren: koppel minstens de kolom Naam');undoPush('Import');let add=0,skip=0;
 if(IMP.kind==='aroma'){const have=new Set(inventory.map(i=>String(i.name).toLowerCase()));L.forEach((x,k)=>{if(have.has(x.name.toLowerCase())){skip++;return}have.add(x.name.toLowerCase());inventory.push(Object.assign({id:Date.now()+k},x));add++});store('vape_inv_master',inventory);try{renderInventory()}catch{}}
 else{const have=new Set(saved.map(i=>String(i.name).toLowerCase()));L.forEach((x,k)=>{if(have.has(x.name.toLowerCase())){skip++;return}have.add(x.name.toLowerCase());saved.push(Object.assign({id:Date.now()+k,nicType:nicType},x));add++});store('vape_saved_recipes',saved);try{renderSaved()}catch{}}
 toast('⬇️ '+add+' geïmporteerd'+(skip?', '+skip+' overgeslagen (stonden er al)':''));IMP.rows=[];$('impTxt').value='';impRender()}

/* --- 4. Terugrekenen --- */
function trA(){const V=v6n($('trV').value),nic=v6n($('trNic').value),vg=v6n($('trVg').value,70),ap=v6n($('trAp').value),bm=v6n($('trBm').value,20)||20,bv=v6n($('trBv').value,50);
 const el=$('trOutA');if(!(V>0)){el.innerHTML='<p class="note">Vul het volume in.</p>';return null}
 const nicMl=nic>0?V*nic/bm:0,aMl=V*ap/100,vgMl=V*vg/100-nicMl*bv/100,pgMl=V-nicMl-aMl-vgMl,r=(n,v)=>'<div class="rr"><span>'+n+'</span><span class="rv">'+Math.max(0,v).toFixed(2)+' ml</span></div>';
 el.innerHTML=r('Nicotineshot ('+bm+' mg/ml, '+bv+'% VG)',nicMl)+r('Aroma ('+ap+'%)',aMl)+r('VG',vgMl)+r('PG',pgMl)+((vgMl<-.005||pgMl<-.005)?'<div class="sub" style="color:var(--am)">⚠️ Dit klopt niet met je nicotineshot en VG%: VG of PG komt negatief uit.</div>':'<div class="sub">Schatting uit je invoer. Wijkt je echte recept af, pas dan de basis aan.</div>');return{V,nic,vg,ap,bm,bv}}
function trToRecipe(){const a=trA();if(!a)return;$('lmMl').value=a.V;$('lmV').value=a.V;$('lmNic').value=a.nic;$('lmVg').value=a.vg;$('lmBm').value=a.bm;$('lmBv').value=a.bv;LM.rows=[{name:'Aroma',pct:String(a.ap)}];lmRowsRender();lmCalc();toast('✅ Overgenomen in "Liquid toevoegen"');try{$('lmCard').scrollIntoView({behavior:'smooth'})}catch{}}
const TRB=[{n:'Shortfill',ml:50,vg:70,nic:0,ar:1},{n:'Nicshot',ml:10,vg:50,nic:18,ar:0}];
function trBRender(){$('trRows').innerHTML=TRB.map((x,i)=>'<div class="it" style="gap:6px;flex-wrap:wrap;align-items:center"><input value="'+esc(x.n)+'" style="width:96px" onchange="TRB['+i+'].n=this.value"><input type="number" step="any" value="'+x.ml+'" style="width:64px" onchange="TRB['+i+'].ml=v6n(this.value);trB()"><span class="sub">ml</span><input type="number" step="any" value="'+x.vg+'" style="width:56px" onchange="TRB['+i+'].vg=v6n(this.value);trB()"><span class="sub">%VG</span><input type="number" step="any" value="'+x.nic+'" style="width:56px" onchange="TRB['+i+'].nic=v6n(this.value);trB()"><span class="sub">mg</span><label class="sub"><input type="checkbox" '+(x.ar?'checked':'')+' onchange="TRB['+i+'].ar=this.checked?1:0;trB()"> aroma</label><button class="b2 sm" onclick="TRB.splice('+i+',1);trBRender();trB()">🗑️</button></div>').join('');trB()}
function trB(){const T=TRB.reduce((a,x)=>a+x.ml,0),el=$('trOutB');if(!(T>0)){el.innerHTML='';return}const vg=TRB.reduce((a,x)=>a+x.ml*x.vg/100,0),nic=TRB.reduce((a,x)=>a+x.ml*x.nic,0),ar=TRB.reduce((a,x)=>a+(x.ar?x.ml:0),0);
 el.innerHTML='<div class="rr"><span>Totaal</span><span class="rv">'+T.toFixed(1)+' ml</span></div><div class="rr"><span>Nicotine</span><span class="rv">'+(nic/T).toFixed(2)+' mg/ml</span></div><div class="rr"><span>VG / PG</span><span class="rv">'+(vg/T*100).toFixed(1)+' / '+(100-vg/T*100).toFixed(1)+'</span></div><div class="sub">Rij met "aroma" aan telt als smaakproduct (shortfill bevat aroma al; de aromaconcentratie zelf ken je dan niet).</div>'}

/* --- 5. Wegen --- */
function wgFill(){const s=$('wgSel');if(!s)return;const cur=s.value;s.innerHTML='<option value="">Kies een aroma</option>'+inventory.map((it,i)=>it.wish?'':'<option value="'+i+'">'+esc(it.name)+'</option>').join('');s.value=cur;wgCalc()}
function wgIt(){const i=$('wgSel').value;return i===''?null:inventory[+i]}
function wgDens(it){return +it.dens>0?+it.dens:D.FL}
function wgCalc(){const it=wgIt(),el=$('wgOut');if(!el)return;if(!it){el.innerHTML='';return}const tare=$('wgTare').value===''?(+it.tare||0):v6n($('wgTare').value),g=v6n($('wgG').value);
 if(document.activeElement!==$('wgTare')&&$('wgTare').dataset.it!==String(it.id)){$('wgTare').value=it.tare||'';$('wgTare').dataset.it=String(it.id)}
 if(!(g>0)){el.innerHTML='<p class="note">Dichtheid: '+wgDens(it)+' g/ml'+(it.dens?'':' (standaard)')+'. Weeg de volle fles incl. dop en vul het gewicht in.</p>';return}
 const ml=Math.max(0,(g-tare)/wgDens(it));el.innerHTML='<div class="rr"><span>Inhoud</span><span class="rv">'+ml.toFixed(1)+' ml</span></div><div class="rr"><span>Nu in de app</span><span class="rv">'+(+it.ml||0)+' ml ('+(ml-(+it.ml||0)>=0?'+':'')+(ml-(+it.ml||0)).toFixed(1)+')</span></div>'+(tare>0?'':'<div class="sub" style="color:var(--am)">⚠️ Geen tarra: weeg ook een lege fles en sla die op.</div>')}
function wgSaveTare(){const it=wgIt();if(!it)return toast('Kies eerst een aroma');const t=v6n($('wgTare').value);if(!(t>0))return toast('⚠️ Vul het gewicht van de lege fles in');undoPush('Tarra');it.tare=t;store('vape_inv_master',inventory);toast('✅ Tarra opgeslagen: '+t+' g');wgCalc()}
function wgApply(){const it=wgIt();if(!it)return toast('Kies eerst een aroma');const tare=v6n($('wgTare').value)||(+it.tare||0),g=v6n($('wgG').value);if(!(g>0))return toast('⚠️ Vul het gewicht in');const ml=+Math.max(0,(g-tare)/wgDens(it)).toFixed(1);undoPush('Voorraad gewogen');it.ml=ml;if(tare>0)it.tare=tare;store('vape_inv_master',inventory);try{renderInventory()}catch{}toast('⚖️ Voorraad gezet op '+ml+' ml');$('wgG').value='';wgCalc()}

/* --- 6. Smaakquiz --- */
const QZ=[['Wat drink je het liefst?',[['Limonade of vruchtensap',{fruit:2,fris:1}],['Koffie of thee',{drank:2,tabak:1}],['Milkshake of chocomelk',{romig:2,zoet:1}],['Cola of energydrank',{drank:2,zoet:1}]]],
 ['Welk dessert kies je?',[['Fruitsalade of sorbet',{fruit:2,fris:1}],['Custard of vanillepudding',{romig:2}],['Taart of koekjes',{bakkerij:2,zoet:1}],['Chocolade of karamel',{zoet:2,romig:1}]]],
 ['Wat ruik je graag?',[['Een fruitmand',{fruit:2}],['Verse bakkerij',{bakkerij:2}],['Een sigarenwinkel of houtrook',{tabak:2}],['Frisse munt of bergwind',{fris:2}]]],
 ['Hoe zoet mag het zijn?',[['Liefst zoet',{zoet:2,fruit:1}],['Een beetje zoet',{romig:1,bakkerij:1}],['Niet zoet',{tabak:1,drank:1}],['Fris in plaats van zoet',{fris:2}]]],
 ['Hoe wil je de damp voelen?',[['Koel en prikkelend',{fris:2}],['Zacht en romig',{romig:2}],['Vol en rijk',{tabak:1,drank:1,zoet:1}],['Sappig en licht',{fruit:2}]]],
 ['Welk ontbijt past bij je?',[['Yoghurt met fruit',{fruit:1,romig:1}],['Pannenkoek of wafel',{bakkerij:2,zoet:1}],['Koffie en een sigaret-gevoel, gewoon rustig',{tabak:1,drank:2}],['Ik sla het over',{fris:1}]]],
 ['Welk snoep pak je?',[['Zure of fruitige gummies',{fruit:2,zoet:1}],['Drop of menthol',{fris:2}],['Toffee of fudge',{zoet:2,romig:1}],['Geen snoep',{tabak:1,drank:1}]]],
 ['Welk seizoen voelt als jij?',[['Zomer',{fruit:2,fris:1}],['Herfst',{bakkerij:1,tabak:1,drank:1}],['Winter',{romig:1,zoet:1,bakkerij:1}],['Lente',{fris:1,fruit:1}]]],
 ['Welke avond-drank?',[['Cocktail of mocktail',{drank:2,fruit:1}],['Warme chocomelk',{romig:1,zoet:2}],['Whisky of rum-gevoel',{tabak:1,drank:2}],['IJsthee of water met munt',{fris:2,drank:1}]]],
 ['Wat zoek je in een vape?',[['Verrassing en variatie',{fruit:1,drank:1,bakkerij:1}],['Een vertrouwde klassieker',{tabak:2}],['Een toetje',{romig:1,bakkerij:1,zoet:1}],['Een verfrissende kick',{fris:2,fruit:1}]]]];
const QS={i:0,sc:{}};
function qzRender(){const el=$('qzBox');if(!el)return;if(QS.i>=QZ.length){const top=Object.entries(QS.sc).sort((a,b)=>b[1]-a[1]).filter(x=>x[1]>0).slice(0,3).map(x=>x[0]);QS.top=top;
  catData();const rec=[];top.forEach(c=>{let n=0;CATL.forEach((e,idx)=>{if(n>=4||e.a)return;const w=catOf(e.n);if(!w||(w[c]||0)<.5)return;if(invFind2(e.v==='X'?'':e.v,e.k)>=0||rec.some(r=>r.idx===idx))return;rec.push({idx,e,c});n++})});
  el.innerHTML='<div class="sub"><b>Jouw smaakprofiel:</b> '+top.map(c=>(CATS.find(x=>x[0]===c)||[0,c,''])[2]+' '+CN[c]).join(' · ')+'</div>'+(rec.length?'<p class="note">Aroma\'s uit de catalogus die je nog niet hebt:</p>'+rec.map(r=>'<div class="it" style="gap:8px;align-items:center"><span style="flex:1">'+esc(r.e.d)+' <span class="sub">'+CN[r.c]+'</span></span><button class="b2 sm" onclick="catAdd('+r.idx+');qzRender()">➕ Wensenlijst</button></div>').join(''):'<p class="note">Je hebt al veel uit deze profielen. Probeer een ander profiel.</p>')
   +'<div style="display:flex;gap:6px;flex-wrap:wrap;margin-top:8px"><button class="b1 sm" onclick="qzGen()">🧪 Maak startrecept</button><button class="b2 sm" onclick="QS.i=0;QS.sc={};qzRender()">↺ Opnieuw</button></div>';return}
 const q=QZ[QS.i];el.innerHTML='<div class="sub">Vraag '+(QS.i+1)+' van '+QZ.length+'</div><p><b>'+q[0]+'</b></p>'+q[1].map((o,k)=>'<button class="b2" style="display:block;width:100%;text-align:left;margin:4px 0" onclick="qzPick('+k+')">'+o[0]+'</button>').join('')}
function qzPick(k){const o=QZ[QS.i][1][k][1];Object.keys(o).forEach(c=>QS.sc[c]=(QS.sc[c]||0)+o[c]);QS.i++;qzRender()}
function qzGen(){try{tasteSel.clear();(QS.top||[]).slice(0,3).forEach(c=>tasteSel.add(c));store('vape_taste',[...tasteSel]);switchTab('calc');genGo(0)}catch(e){toast('Kon het startrecept niet maken')}}

/* --- kaarten plaatsen --- */
function v680Init(){
 v6card('sec-g-inv-manage','ebCard','🍼 Lege flessen','<p class="note">Hou je lege flessen bij voor hergebruik. Bij elke nieuwe liquid gaat er automatisch een af (zelfde grootte). Onder het minimum krijg je een melding en komt het op je bestellijst.</p><div id="ebWarn" class="sub" style="color:var(--am)"></div><div id="ebBox"></div><div style="display:flex;gap:6px;margin-top:8px"><input id="ebS" type="number" inputmode="numeric" placeholder="Nieuwe grootte (ml)" style="flex:1"><button class="b2 sm" onclick="ebNew()">➕</button></div>');
 v6card('sec-steep','tsCard','🕖 Proefmoment','<div id="tsBox"></div>');
 v6card('sec-g-inv-manage','impCard','⬇️ Importeren uit andere app of Excel','<p class="note">Plak je lijst of kies een CSV-bestand. De eerste regel moet kolomnamen hebben. Uit Excel: Opslaan als CSV. Dubbels (zelfde naam) sla ik over. Je kunt het ongedaan maken.</p><textarea id="impTxt" rows="4" placeholder="Naam;Merk;ml;Prijs&#10;Strawberry;Capella;30;4,5" style="width:100%"></textarea><div style="display:flex;gap:6px;margin:6px 0;flex-wrap:wrap"><button class="b2 sm" onclick="xiParse($(\'impTxt\').value)">🔍 Lezen</button><label class="b2 sm" style="cursor:pointer">📂 Bestand<input type="file" accept=".csv,.txt,.tsv,.xlsx,.xls" style="display:none" onchange="impFile(this)"></label></div><div id="impMap"></div>');
 v6card('sec-g-inv-manage','wgCard','⚖️ Aroma wegen','<p class="note">Weeg de fles op een keukenweegschaal, de app rekent het om naar ml met de dichtheid van het aroma. Sla eerst één keer het gewicht van de lege fles op (tarra).</p><div class="fg"><label>Aroma</label><select id="wgSel" onchange="wgCalc()"></select></div><div class="fg"><label>Gewicht lege fles (g)</label><input id="wgTare" type="number" step="any" inputmode="decimal" oninput="wgCalc()"></div><div class="fg"><label>Gewicht volle fles (g)</label><input id="wgG" type="number" step="any" inputmode="decimal" oninput="wgCalc()"></div><div id="wgOut"></div><div style="display:flex;gap:6px;flex-wrap:wrap"><button class="b2 sm" onclick="wgSaveTare()">💾 Tarra opslaan</button><button class="b1 sm" onclick="wgApply()">✅ Voorraad bijwerken</button></div>');
 v6card('sec-g-insights-taste','qzCard','🎯 Smaakquiz','<p class="note">10 vragen. Daarna stel ik aroma\'s voor die je nog niet hebt.</p><div id="qzBox"></div>');
 const lm=$('lmCard');if(lm&&!$('terugCard'))lm.parentNode.insertAdjacentHTML('beforeend','<div class="card" id="terugCard"><div class="ch"><span class="ct">🔁 Recept terugrekenen</span></div><p class="note"><b>A.</b> Je kent het eindresultaat van een flesje maar niet het recept:</p><div class="g2"><div class="fg"><label>Volume (ml)</label><input id="trV" type="number" step="any" value="60" oninput="trA()"></div><div class="fg"><label>Nicotine (mg/ml)</label><input id="trNic" type="number" step="any" value="3" oninput="trA()"></div><div class="fg"><label>VG %</label><input id="trVg" type="number" step="any" value="70" oninput="trA()"></div><div class="fg"><label>Aroma %</label><input id="trAp" type="number" step="any" value="8" oninput="trA()"></div><div class="fg"><label>Nicotineshot (mg/ml)</label><input id="trBm" type="number" step="any" value="20" oninput="trA()"></div><div class="fg"><label>Nicotineshot VG %</label><input id="trBv" type="number" step="any" value="50" oninput="trA()"></div></div><div id="trOutA"></div><button class="b2 sm" onclick="trToRecipe()">➡️ Gebruik in "Liquid toevoegen"</button><p class="note" style="margin-top:12px"><b>B.</b> Je kent de hoeveelheden (bv. shortfill + nicshot) en wil de etiketwaarden:</p><div id="trRows"></div><button class="b2 sm" onclick="TRB.push({n:\'Extra\',ml:10,vg:50,nic:0,ar:0});trBRender()">➕ Rij</button><div id="trOutB"></div></div>');
 trA();trBRender();wgFill();ebRender();tasteRender();qzRender();
 ghAdd('inv','manage',()=>{ebRender();wgFill()});ghAdd('liq','steep',tasteRender);ghAdd('insights','taste',qzRender)}
v680Init();

/* ===== v6.9.0: invoer van grote voorraad, filters, controle ===== */
(function(){const st=document.createElement('style');st.textContent='#liqs.v69c .it>div:first-child>div:nth-of-type(n+2){display:none}.v69x>.v69b{display:none}.v69chev{float:right;opacity:.6}.v69fx{outline:2px solid var(--ac);transition:outline .3s}';document.head.appendChild(st)})();
const V69={soort:'',nt:'',brand:'',sort:'',lowOn:0,lowml:10,inc:0,compact:0,bc:''};
(function(){try{Object.assign(V69,load('vape_lqf',{}))}catch{}V69.bc=''})();
function v69Save(){store('vape_lqf',Object.assign({},V69,{bc:''}))}

/* ---- invoer ---- */
function v69Sizes(){const s=new Set([10,30,60,100,120]);try{ebLoad().l.forEach(x=>s.add(+x.s))}catch{}return[...s].filter(x=>x>0).sort((a,b)=>a-b)}
function v69SzRender(){const el=$('lmSz');if(el)el.innerHTML=v69Sizes().map(s=>'<button class="b2 sm" onclick="lmSz('+s+')">'+s+' ml</button>').join('')}
function lmSz(s){$('lmB').value=s;toast('Flesgrootte '+s+' ml')}
function lmEstSet(f){const size=v6n($('lmB').value)||v6n($('lmV').value);if(!(size>0))return toast('⚠️ Kies eerst de flesgrootte');$('lmMl').value=+(size*f).toFixed(1);if(!$('lmV').value)$('lmV').value=size;LM.est=true;lmCalc();toast('Geschat: '+$('lmMl').value+' ml (gemarkeerd als schatting)')}
function v69Kind(){if($('lmKind').value==='ready'){$('lmStk').checked=false}}
function v69Brands(){const s=new Set();liquids.forEach(l=>{const b=l.brand||brandOf({name:l.name});if(b)s.add(b)});inventory.forEach(i=>{const b=brandOf(i);if(b)s.add(b)});return[...s].sort((a,b)=>a.localeCompare(b,'nl'))}
function v69Prog(){const el=$('lmProg');if(!el)return;const d0=new Date();d0.setHours(0,0,0,0);const today=liquids.filter(l=>(l.t||l.id)>=d0.getTime()).length,inc=liquids.filter(v69Inc).length;
 el.innerHTML='📦 Vandaag ingevoerd: <b>'+today+'</b> · Totaal: <b>'+liquids.length+'</b>'+(inc?' · <a href="#" onclick="V69.inc=1;v69Save();renderLiquids();return false">⚠️ '+inc+' nog niet compleet</a>':'');const dl=$('dlBrandL');if(dl)dl.innerHTML=v69Brands().map(b=>'<option value="'+esc(b)+'">').join('')}
const v69Inc=l=>!(l.room||l.case)||(!l.ready&&!(l.flavors&&l.flavors.length)&&!l.kind)||l.est;
function v69TplLoad(){return load('vape_lmtpl',{})}
function v69TplRender(){const s=$('lmTplSel');if(!s)return;const t=v69TplLoad();s.innerHTML='<option value="">Sjabloon kiezen</option>'+Object.keys(t).sort().map(k=>'<option>'+esc(k)+'</option>').join('')}
function v69TplSave(){const n=$('lmTplN').value.trim();if(!n)return toast('⚠️ Geef het sjabloon een naam');const t=v69TplLoad();t[n]={br:$('lmBrand').value,kind:$('lmKind').value,b:$('lmB').value,nic:$('lmNic').value,vg:$('lmVg').value,steep:$('lmSteep').value,room:$('lmRoom').value,cs:$('lmCase').value,bm:$('lmBm').value,bv:$('lmBv').value,nt:LM.nt};store('vape_lmtpl',t);$('lmTplN').value='';v69TplRender();$('lmTplSel').value=n;toast('💾 Sjabloon "'+n+'" opgeslagen')}
function v69TplUse(){const t=v69TplLoad()[$('lmTplSel').value];if(!t)return toast('Kies eerst een sjabloon');$('lmBrand').value=t.br||'';$('lmKind').value=t.kind||'';$('lmB').value=t.b||'';$('lmNic').value=t.nic||0;$('lmVg').value=t.vg||70;$('lmSteep').value=t.steep||'';$('lmRoom').value=t.room||'';$('lmCase').value=t.cs||'';if(t.bm)$('lmBm').value=t.bm;if(t.bv)$('lmBv').value=t.bv;lmNt(t.nt||'freebase');v69Kind();lmCalc();toast('Sjabloon geladen')}
function v69TplDel(){const k=$('lmTplSel').value;if(!k)return;const t=v69TplLoad();delete t[k];store('vape_lmtpl',t);v69TplRender()}
function lmPasteGo(){const t=$('lmPaste').value;if(!t.trim())return toast('Plak eerst de tekst van het etiket of de webshop');
 const L=t.split(/\r?\n/).map(s=>s.trim()).filter(Boolean);let name='',br='',m;
 L.forEach(l=>{if(m=l.match(/^(?:merk|brand)\s*[:\-]\s*(.+)$/i))br=m[1].trim();else if(m=l.match(/^(?:naam|name|product)\s*[:\-]\s*(.+)$/i))name=m[1].trim()});
 if(!name)name=L.find(l=>!/^(merk|brand)\b/i.test(l)&&!/\d+\s*(ml|mg)/i.test(l)&&l.length<70)||'';
 const vol=t.match(/(\d+(?:[.,]\d+)?)\s*ml\b/i),nic=t.match(/(\d+(?:[.,]\d+)?)\s*mg(?:\s*\/\s*ml)?/i);let vg=null;
 if(m=t.match(/VG\s*[\/:]\s*PG\D{0,3}(\d{1,3})\s*[\/:]\s*(\d{1,3})/i))vg=+m[1];else if(m=t.match(/PG\s*[\/:]\s*VG\D{0,3}(\d{1,3})\s*[\/:]\s*(\d{1,3})/i))vg=+m[2];else if(m=t.match(/(\d{1,3})\s*%?\s*VG/i))vg=+m[1];
 const rows=[];L.forEach(l=>{if(/VG|PG|nic|mg|ml/i.test(l))return;const a=l.match(/^(.{2,}?)[\s:–\-]+(\d+(?:[.,]\d+)?)\s*%$/);if(a)rows.push({name:a[1].trim(),pct:String(v6n(a[2]))})});
 const got=[];if(name){$('lmName').value=name;got.push('naam')}if(br){$('lmBrand').value=br;got.push('merk')}
 if(vol){$('lmB').value=v6n(vol[1]);$('lmV').value=v6n(vol[1]);if(!$('lmMl').value)$('lmMl').value=v6n(vol[1]);got.push('inhoud')}
 if(nic){$('lmNic').value=v6n(nic[1]);got.push('nicotine')}if(vg!=null&&vg>=0&&vg<=100){$('lmVg').value=vg;got.push('VG')}
 if(/nic[\s\-]?salt|nikotinezout|nicotine\s*salt|\bsalts?\b/i.test(t)){lmNt('salts');got.push('nic salt')}
 if(/shortfill/i.test(t)){$('lmKind').value='short';got.push('shortfill')}else if(/long\s?fill/i.test(t)){$('lmKind').value='long';got.push('longfill')}
 if(rows.length){LM.rows=rows;lmRowsRender();got.push(rows.length+' aroma\'s')}lmCalc();toast(got.length?'🪄 Ingevuld: '+got.join(', ')+'. Controleer de velden.':'Ik herken hier niets in. Vul de velden zelf in.')}
function v69Rp(){undoPush('Herstelpunt (backup) voor grote invoer');toast('💾 Herstelpunt gemaakt. Terug te zetten via Instellingen › Herstelpunten')}
function lmAddNext(){const s={b:$('lmB').value,nic:$('lmNic').value,vg:$('lmVg').value,steep:$('lmSteep').value,room:$('lmRoom').value,cs:$('lmCase').value,date:$('lmDate').value,br:$('lmBrand').value,kind:$('lmKind').value,bm:$('lmBm').value,bv:$('lmBv').value},n=liquids.length;lmAdd();
 if(liquids.length>n){$('lmB').value=s.b;$('lmNic').value=s.nic;$('lmVg').value=s.vg;$('lmSteep').value=s.steep;$('lmRoom').value=s.room;$('lmCase').value=s.cs;$('lmDate').value=s.date;$('lmBrand').value=s.br;$('lmKind').value=s.kind;$('lmBm').value=s.bm;$('lmBv').value=s.bv;lmCalc();v69Prog();try{$('lmName').focus()}catch{}}}
(function(){const o=lmAdd;lmAdd=function(){
 const name=$('lmName').value.trim(),br=$('lmBrand')?$('lmBrand').value.trim():'',kind=$('lmKind')?$('lmKind').value:'',bc=$('lmBc')?$('lmBc').value.trim():'',qty=Math.max(1,Math.min(50,Math.round(v6n($('lmQty')?$('lmQty').value:1,1))||1)),est=!!LM.est,bt=v6n($('lmB').value);
 if(name){const key=akey(name+'|'+br+'|'+kind+'|'+bt),dup=liquids.find(l=>akey((l.name||'')+'|'+(l.brand||'')+'|'+(l.ready?'ready':l.kind||'')+'|'+(l.bottle||0))===key);
  if(dup&&LM.dupAck!==key){LM.dupAck=key;return toast('⚠️ Zelfde naam, merk, soort en flesgrootte staat al in je lijst. Tik nogmaals om toch toe te voegen (bv. een tweede flesje).')}}
 const n=liquids.length,r=o.apply(this,arguments);
 if(liquids.length>n){const l=liquids[0];if(br)l.brand=br;if(kind==='ready')l.ready=true;else if(kind)l.kind=kind;if(bc)l.bc=bc;if(est)l.est=true;
  for(let k=1;k<qty;k++){const c=structuredClone(l);c.id=Date.now()+k*7+Math.floor(Math.random()*5);liquids.unshift(c);ebUsed(c)}
  svLiq();LM.est=false;LM.dupAck=null;try{$('lmQty').value=1;$('lmBc').value='';$('lmBrand').value='';$('lmKind').value=''}catch{}
  if(qty>1)toast('✅ '+qty+' flesjes toegevoegd');renderLiquids();v69Prog()}
 return r}})();

/* ---- liquidlijst: filters, sorteren, status ---- */
function v69Status(l){if(!(+l.ml>0))return'🫗 Op';const b=steep.find(x=>x.name===l.name),p=[];
 if(b){const left=Math.ceil(b.days-(Date.now()-(b.start||b.id))/864e5);p.push(left>0?'⏳ steepen, nog '+left+' d':'👅 klaar om te proeven'+(b.rating?' '+'★'.repeat(b.rating):''))}else p.push('✅ in gebruik');
 if(l.bottle>0){const f=Math.round(l.ml/l.bottle*100);p.push(f+'% vol')}return p.join(' · ')}
function v69Empty(i){const l=liquids[i];if(!l)return;undoPush('Liquid op');l.ml=0;l.est=false;let back='';try{const o=ebLoad(),s=Math.round(+l.bottle||0),x=o.l.find(y=>y.s===s);if(x){x.n++;ebSave(o);back=' · lege fles '+s+' ml terug in je voorraad';if($('ebBox'))ebRender()}}catch{}svLiq();renderLiquids();renderBlend();toast('🫗 "'+l.name+'" is op'+back)}
function v69Upd(i,v){if(liquids[i])liquids[i].est=false;updLiq(i,v)}
function v69Pass(l){if(V69.bc&&l.bc!==V69.bc)return false;const k=l.ready?'ready':(l.kind||'mix');if(V69.soort&&k!==V69.soort)return false;if(V69.nt&&(l.nt==='salts'?'salts':'freebase')!==V69.nt)return false;
 if(V69.brand&&(l.brand||brandOf({name:l.name}))!==V69.brand)return false;if(V69.lowOn&&!((+l.ml||0)<=V69.lowml))return false;if(V69.inc&&!v69Inc(l))return false;return true}
function v69FBar(){const el=$('lqF');if(!el)return;const o=(a,v)=>a.map(x=>'<option value="'+x[0]+'"'+(String(v)===String(x[0])?' selected':'')+'>'+x[1]+'</option>').join('');
 el.innerHTML='<div class="g2"><select onchange="V69.soort=this.value;v69Save();renderLiquids()">'+o([['','Alle soorten'],['mix','Eigen mix'],['ready','Kant-en-klaar'],['long','Longfill'],['short','Shortfill']],V69.soort)+'</select><select onchange="V69.nt=this.value;v69Save();renderLiquids()">'+o([['','Freebase en salt'],['freebase','Freebase'],['salts','Nic salt']],V69.nt)+'</select></div>'
  +'<div class="g2" style="margin-top:6px"><select onchange="V69.brand=this.value;v69Save();renderLiquids()"><option value="">Alle merken</option>'+v69Brands().map(b=>'<option'+(V69.brand===b?' selected':'')+'>'+esc(b)+'</option>').join('')+'</select><select onchange="V69.sort=this.value;v69Save();renderLiquids()">'+o([['','Sorteren: standaard'],['naam','Naam A-Z'],['low','Bijna op eerst'],['most','Meeste inhoud'],['new','Nieuwste'],['old','Oudste']],V69.sort)+'</select></div>'
  +'<div style="display:flex;gap:10px;align-items:center;flex-wrap:wrap;margin:8px 0"><label class="sub"><input type="checkbox" '+(V69.lowOn?'checked':'')+' onchange="V69.lowOn=this.checked?1:0;v69Save();renderLiquids()"> bijna op ≤</label><input type="number" value="'+V69.lowml+'" style="width:58px" onchange="V69.lowml=v6n(this.value,10);v69Save();renderLiquids()"><span class="sub">ml</span><label class="sub"><input type="checkbox" '+(V69.inc?'checked':'')+' onchange="V69.inc=this.checked?1:0;v69Save();renderLiquids()"> onvolledig</label><label class="sub"><input type="checkbox" '+(V69.compact?'checked':'')+' onchange="V69.compact=this.checked?1:0;v69Save();renderLiquids()"> compact</label><button class="b2 sm" onclick="scanOpen(\'liqfind\')">📷 Barcode</button></div>'
  +(V69.bc?'<div class="sub">Barcode '+esc(V69.bc)+' <a href="#" onclick="V69.bc=\'\';renderLiquids();return false">✕ wissen</a></div>':'')+'<div id="lqTot"></div>'}
function v69Tot(){const G={};liquids.forEach(l=>{const k=(l.room||'Zonder kamer')+(l.case?' › '+l.case:'');const g=G[k]=G[k]||{n:0,ml:0};g.n++;g.ml+=+l.ml||0});const ks=Object.keys(G).sort();
 return ks.length?'<details style="margin-bottom:8px"><summary class="sub" style="cursor:pointer">📍 Totalen per kamer en koffer</summary>'+ks.map(k=>'<div class="rr"><span>'+esc(k)+'</span><span class="rv">'+G[k].n+' · '+G[k].ml.toFixed(0)+' ml</span></div>').join('')+'</details>':''}
function v69Post(){const box=$('liqs');if(!box)return;if(!$('lqF')){box.insertAdjacentHTML('beforebegin','<div id="lqF"></div>')}v69FBar();const t=$('lqTot');if(t)t.innerHTML=v69Tot();
 box.classList.toggle('v69c',!!V69.compact);const items=[...box.children].filter(x=>x.classList.contains('it')),L=[];let shown=0;
 items.forEach(it=>{const m=(it.innerHTML.match(/updLiq\((\d+),/)||[])[1];if(m==null)return;const i=+m,l=liquids[i];if(!l)return;
  if(!v69Pass(l)){it.style.display='none';return}shown++;L.push({it,l,i});
  const inp=it.querySelector('input[type=number]');if(inp)inp.setAttribute('onchange','v69Upd('+i+',this.value)');
  const sp=it.querySelector('div>div.sub');if(sp){const pre=(l.brand?esc(l.brand)+' · ':'')+(l.ready?'🛍️ Kant-en-klaar · ':'');if(pre)sp.insertAdjacentHTML('afterbegin',pre);if(l.est)sp.insertAdjacentHTML('beforeend',' · ≈ geschat')}
  const main=it.querySelector('div');if(main)main.insertAdjacentHTML('beforeend','<div class="sub">🧭 '+v69Status(l)+'</div>');
  const rows=it.querySelectorAll(':scope>div'),br=rows[rows.length-1];if(br&&br.querySelector('button'))br.insertAdjacentHTML('beforeend','<button class="b2 sm" onclick="v69Empty('+i+')" title="Liquid is op">🫗 Op</button>')});
 const cmp={naam:(a,b)=>String(a.l.name).localeCompare(String(b.l.name),'nl'),low:(a,b)=>(+a.l.ml||0)-(+b.l.ml||0),most:(a,b)=>(+b.l.ml||0)-(+a.l.ml||0),new:(a,b)=>(b.l.t||b.l.id)-(a.l.t||a.l.id),old:(a,b)=>(a.l.t||a.l.id)-(b.l.t||b.l.id)}[V69.sort];
 if(cmp)L.sort(cmp).forEach(x=>box.appendChild(x.it));const c=$('liqCount');if(c&&shown!==liquids.length)c.textContent+=' · '+shown+' getoond'}
(function(){const o=renderLiquids;renderLiquids=function(){const r=o.apply(this,arguments);try{v69Post()}catch(e){}return r}})();

/* ---- barcode voor liquids ---- */
(function(){const o=scanDone;scanDone=function(code){if(scanSt&&(scanSt.mode==='liqlink'||scanSt.mode==='liqfind')){const m=scanSt.mode;scanStop();code=String(code).trim();if(!code)return;scanClose();
 if(m==='liqlink'){$('lmBc').value=code;toast('✅ Barcode ingevuld')}else{V69.bc=code;if(!liquids.some(l=>l.bc===code)){V69.bc='';toast('Onbekende code '+code+'. Vul hem in bij "Meer opties" van een nieuwe liquid.');$('lmBc').value=code;try{$('lmMore').open=true}catch{}}switchTab('liq');renderLiquids()}return}
 return o.apply(this,arguments)}})();

/* ---- liquid wegen ---- */
function v69WlFill(){const s=$('lwSel');if(!s)return;const c=s.value;s.innerHTML='<option value="">Kies een liquid</option>'+liquids.map((l,i)=>'<option value="'+i+'">'+esc(l.name)+(l.bottle?' ('+l.bottle+' ml)':'')+'</option>').join('');s.value=c;v69WlCalc()}
function v69WlDens(l){const v=Math.min(100,Math.max(0,+l.vg||0));return(v*D.VG+(100-v)*D.PG)/100}
function v69WlTare(l){const t=load('vape_bttare',{});return t[Math.round(l.bottle||0)]||0}
function v69WlCalc(){const el=$('lwOut');if(!el)return;const i=$('lwSel').value,l=i===''?null:liquids[+i];if(!l){el.innerHTML='';return}
 if(document.activeElement!==$('lwTare')&&$('lwTare').dataset.k!==String(l.id)){$('lwTare').value=v69WlTare(l)||'';$('lwTare').dataset.k=String(l.id)}
 const tare=v6n($('lwTare').value),g=v6n($('lwG').value),d=v69WlDens(l);if(!(g>0)){el.innerHTML='<p class="note">Geschatte dichtheid '+d.toFixed(3)+' g/ml (uit VG/PG). Weeg de volle fles incl. dop.</p>';return}
 const ml=Math.max(0,(g-tare)/d);el.innerHTML='<div class="rr"><span>Inhoud (geschat)</span><span class="rv">'+ml.toFixed(1)+' ml</span></div><div class="rr"><span>Nu in de app</span><span class="rv">'+(+l.ml||0)+' ml</span></div>'+(tare>0?'':'<div class="sub" style="color:var(--am)">⚠️ Geen tarra: weeg een lege fles van dezelfde soort.</div>')}
function v69WlTareSave(){const l=liquids[+$('lwSel').value];if(!l)return toast('Kies eerst een liquid');const t=v6n($('lwTare').value),s=Math.round(l.bottle||0);if(!(t>0))return toast('⚠️ Vul het gewicht van de lege fles in');if(!s)return toast('⚠️ Deze liquid heeft geen flesgrootte');const o=load('vape_bttare',{});o[s]=t;store('vape_bttare',o);toast('✅ Tarra voor '+s+' ml flesjes: '+t+' g')}
function v69WlApply(){const l=liquids[+$('lwSel').value];if(!l)return toast('Kies eerst een liquid');const t=v6n($('lwTare').value),g=v6n($('lwG').value);if(!(g>0))return toast('⚠️ Vul het gewicht in');undoPush('Liquid gewogen');l.ml=+Math.max(0,(g-t)/v69WlDens(l)).toFixed(1);l.est=false;svLiq();renderLiquids();renderBlend();toast('⚖️ Inhoud gezet op '+l.ml+' ml');$('lwG').value='';v69WlCalc()}

/* ---- zelfcontrole (punt 8) ---- */
function scRun(){const I=[],add=(t,a)=>{if(a.length)I.push({t,n:a.length,ex:a.slice(0,6)})},have=n=>{try{return !!findInv(n)}catch{return false}};
 const miss={};saved.forEach(r=>(r.flavors||[]).forEach(f=>{if(f.name&&!have(f.name))miss[f.name]=1}));liquids.forEach(l=>{if(l.ready)return;(l.flavors||[]).forEach(f=>{if(f.name&&!have(f.name))miss[f.name]=1})});
 add('Aroma\'s in recepten of liquids die niet in je voorraad staan',Object.keys(miss));
 add('Voorraad: aroma zonder naam, negatieve inhoud of meer dan de flesgrootte',inventory.filter(i=>!String(i.name||'').trim()||(+i.ml||0)<0||(+i.size>0&&+i.ml>+i.size*1.05&&!(i.fl&&i.fl.length>1))).map(i=>i.name||'(zonder naam)'));
 const G={};inventory.forEach(i=>{const k=akey(i.name);if(k)(G[k]=G[k]||[]).push(i.name)});add('Voorraad: aroma\'s met (bijna) dezelfde naam',Object.values(G).filter(a=>a.length>1).map(a=>a.join(' = ')));
 const H={};liquids.forEach(l=>{const k=akey((l.name||'')+'|'+(l.brand||'')+'|'+(l.bottle||0));(H[k]=H[k]||[]).push(l.name)});add('Liquids met dezelfde naam, merk en flesgrootte (kan kloppen bij meerdere flesjes)',Object.values(H).filter(a=>a.length>1).map(a=>a[0]+' ×'+a.length));
 add('Liquids met ongeldige waarden (negatieve inhoud, VG buiten 0-100, nicotine boven 100)',liquids.filter(l=>!String(l.name||'').trim()||(+l.ml||0)<0||l.vg<0||l.vg>100||l.nic>100).map(l=>l.name||'(zonder naam)'));
 add('Liquids zonder locatie',liquids.filter(l=>!(l.room||l.case)).map(l=>l.name));
 add('Liquids zonder aroma\'s (niet kant-en-klaar, geen long- of shortfill)',liquids.filter(l=>!l.ready&&!l.kind&&!(l.flavors&&l.flavors.length)).map(l=>l.name));
 add('Steepbatches zonder liquid met dezelfde naam',steep.filter(b=>!liquids.some(l=>l.name===b.name)).map(b=>b.name));
 add('Pods gekoppeld aan een toestel dat niet meer bestaat',podinv.flatMap(x=>(x.dv||[]).filter(d=>!devs.some(v=>String(v.id)===String(d))).map(()=>x.name)));
 add('Toestellen met een podtype dat niet meer bestaat',devs.filter(d=>d.podType&&!podinv.some(x=>String(x.id)===String(d.podType))).map(d=>d.name));
 return I}
function scShow(){const I=scRun(),el=$('zcBox');if(!el)return I;store('vape_sclast',Date.now());el.innerHTML=I.length?I.map(x=>'<div class="it" style="flex-direction:column;align-items:stretch"><b style="font-size:.85rem">'+x.n+'× '+esc(x.t)+'</b><div class="sub">'+x.ex.map(esc).join(', ')+(x.n>x.ex.length?' …':'')+'</div></div>').join('')+'<p class="note">Er wordt niets automatisch aangepast. Los het zelf op waar het klopt niet.</p>':'<p class="note">✅ Alles in orde: geen kapotte verwijzingen of ongeldige waarden gevonden.</p>';return I}

/* ---- functiezoeker in de zoekfunctie ---- */
function fxIndex(){const out=[];document.querySelectorAll('.grp .card').forEach(c=>{const ct=c.querySelector('.ct');if(!ct)return;const g=c.closest('.grp');if(!g)return;if(!c.dataset.fx)c.dataset.fx='fx'+out.length+'_'+(c.id||'');out.push({t:ct.textContent.trim(),p:g.dataset.p,g:g.dataset.g||'',k:c.dataset.fx})});return out}
function fxGo(k){try{srClose()}catch{}const c=document.querySelector('[data-fx="'+k+'"]');if(!c)return;const g=c.closest('.grp');switchTab(g.dataset.p);if(g.dataset.g)grpSet(g.dataset.p,g.dataset.g);c.classList.remove('v69x');setTimeout(()=>{c.scrollIntoView({block:'start',behavior:'smooth'});c.classList.add('v69fx');setTimeout(()=>c.classList.remove('v69fx'),1800)},120)}
(function(){const o=srRun;srRun=function(q){const r=o.apply(this,arguments);try{if(typeof srType!=='undefined'&&srType)return r;const T=srN(q).split(/\s+/).filter(Boolean);if(!T.length)return r;const h=fxIndex().filter(x=>T.every(t=>srN(x.t).includes(t))).slice(0,6);if(h.length){const el=$('srRes');if(/Niets gevonden/.test(el.textContent))el.innerHTML='';el.insertAdjacentHTML('beforeend','<div class="sub" style="margin:12px 0 6px"><b>🧭 Functies</b></div>'+h.map(x=>'<div class="it" style="cursor:pointer" onclick="fxGo(\''+x.k+'\')"><div style="min-width:0"><b style="font-size:.86rem">'+esc(x.t)+'</b></div><span class="sub">›</span></div>').join(''))}}catch(e){}return r}})();

/* ---- inklapbare kaarten in Voorraad › Beheer ---- */
function v69Collapse(){const g=$('sec-g-inv-manage');if(!g||g.dataset.v69)return;g.dataset.v69='1';const S=load('vape_cardcol',{});
 [...g.children].filter(c=>c.classList&&c.classList.contains('card')&&c.querySelector(':scope>.ch')).forEach((c,i)=>{if(!c.id)c.id='v69cd'+i;const ch=c.querySelector(':scope>.ch'),w=document.createElement('div');w.className='v69b';[...c.childNodes].forEach(n=>{if(n!==ch)w.appendChild(n)});c.appendChild(w);ch.style.cursor='pointer';ch.insertAdjacentHTML('beforeend','<span class="v69chev">⌄</span>');if(S[c.id])c.classList.add('v69x');
  ch.addEventListener('click',ev=>{if(ev.target.closest('button,input,select,a'))return;c.classList.toggle('v69x');const s=load('vape_cardcol',{});s[c.id]=c.classList.contains('v69x')?1:0;store('vape_cardcol',s)})});
 g.insertAdjacentHTML('afterbegin','<div style="display:flex;gap:6px;margin-bottom:8px"><button class="b2 sm" onclick="v69All(1)">⇕ Alles inklappen</button><button class="b2 sm" onclick="v69All(0)">⇳ Alles uitklappen</button></div>')}
function v69All(f){const s={};document.querySelectorAll('#sec-g-inv-manage>.card').forEach(c=>{if(!c.querySelector(':scope>.v69b'))return;c.classList.toggle('v69x',!!f);s[c.id]=f?1:0});store('vape_cardcol',s)}

/* ---- opbouw ---- */
function v690Init(){const c=$('lmCard');if(!c||$('lmBrand'))return;
 $('lmName').closest('.fg').insertAdjacentHTML('afterend','<div class="g2"><div class="fg"><label>Merk</label><input id="lmBrand" list="dlBrandL" autocomplete="off" placeholder="bijv. Vampire Vape"></div><div class="fg"><label>Soort</label><select id="lmKind" onchange="v69Kind()"><option value="">Eigen mix</option><option value="ready">Kant-en-klaar</option><option value="long">Longfill</option><option value="short">Shortfill</option></select></div></div><datalist id="dlBrandL"></datalist>');
 $('lmMl').closest('.g3').insertAdjacentHTML('afterend','<div class="sub">Flesgrootte snel kiezen</div><div id="lmSz" style="display:flex;gap:6px;flex-wrap:wrap;margin:4px 0 8px"></div><div class="sub">Inhoud schatten (van de flesgrootte)</div><div style="display:flex;gap:6px;flex-wrap:wrap;margin:4px 0 8px">'+[['Leeg',0],['¼',.25],['½',.5],['¾',.75],['Vol',1]].map(x=>'<button class="b2 sm" onclick="lmEstSet('+x[1]+')">'+x[0]+'</button>').join('')+'</div>');
 c.querySelector('.note').insertAdjacentHTML('afterend','<div id="lmProg" class="sub" style="margin-bottom:8px"></div><div style="display:flex;gap:6px;flex-wrap:wrap;align-items:center;margin-bottom:8px"><select id="lmTplSel" style="flex:1;min-width:120px"></select><button class="b2 sm" onclick="v69TplUse()">Laden</button><button class="b2 sm" onclick="v69TplDel()">🗑️</button></div><div style="display:flex;gap:6px;margin-bottom:8px"><input id="lmTplN" placeholder="Naam voor nieuw sjabloon (bv. merk)" style="flex:1"><button class="b2 sm" onclick="v69TplSave()">💾 Sjabloon opslaan</button></div><details style="margin-bottom:8px"><summary class="sub" style="cursor:pointer">🪄 Invullen uit geplakte tekst</summary><textarea id="lmPaste" rows="4" style="width:100%" placeholder="Plak de tekst van het etiket of de webshop"></textarea><button class="b2 sm" onclick="lmPasteGo()">Invullen</button></details>');
 const nodes=[$('lmDate').closest('.g2'),$('lmRoom').closest('.g2'),$('lmNote').closest('.fg'),$('lmSave').parentNode,$('lmSt').parentNode,$('lmStk').parentNode],d=document.createElement('details');d.id='lmMore';d.innerHTML='<summary class="sub" style="cursor:pointer;margin:8px 0">➕ Meer opties (datum, prijs, locatie, notitie, aantal, barcode)</summary>';
 nodes[0].parentNode.insertBefore(d,nodes[0]);nodes.forEach(n=>d.appendChild(n));
 d.insertAdjacentHTML('beforeend','<div class="g2"><div class="fg"><label>Aantal identieke flesjes</label><input type="number" id="lmQty" min="1" max="50" value="1" inputmode="numeric"></div><div class="fg"><label>Barcode</label><div style="display:flex;gap:6px"><input id="lmBc" inputmode="numeric" style="flex:1"><button class="b2 sm" onclick="scanOpen(\'liqlink\')">📷</button></div></div></div>');
 const ab=c.querySelector('button[onclick="lmAdd()"]');if(ab)ab.insertAdjacentHTML('afterend','<div style="display:flex;gap:6px;flex-wrap:wrap;margin-top:8px"><button class="b1 sm" style="flex:1" onclick="lmAddNext()">➕ Toevoegen &amp; volgende</button><button class="b2 sm" onclick="v69Rp()">💾 Herstelpunt</button><button class="b2 sm" onclick="undoDo()">↩️ Laatste ongedaan</button></div>');
 $('lmMl').addEventListener('input',()=>{LM.est=false});
 c.addEventListener('keydown',e=>{if(e.key!=='Enter'||!/^(INPUT|SELECT)$/.test(e.target.tagName)||e.target.type==='checkbox')return;const f=[...c.querySelectorAll('input,select')].filter(x=>x.type!=='checkbox'&&x.offsetParent!==null),i=f.indexOf(e.target);if(i>=0&&i<f.length-1){e.preventDefault();f[i+1].focus()}});
 v69SzRender();v69TplRender();v69Prog();
 v6card('sec-liq','lwCard','⚖️ Liquid wegen','<p class="note">Weeg de volle fles met een keukenweegschaal. De app schat de inhoud met de dichtheid uit VG/PG. Sla één keer het gewicht van een lege fles per grootte op.</p><div class="fg"><label>Liquid</label><select id="lwSel" onchange="v69WlCalc()"></select></div><div class="g2"><div class="fg"><label>Lege fles (g)</label><input id="lwTare" type="number" step="any" inputmode="decimal" oninput="v69WlCalc()"></div><div class="fg"><label>Volle fles (g)</label><input id="lwG" type="number" step="any" inputmode="decimal" oninput="v69WlCalc()"></div></div><div id="lwOut"></div><div style="display:flex;gap:6px;flex-wrap:wrap"><button class="b2 sm" onclick="v69WlTareSave()">💾 Tarra opslaan</button><button class="b1 sm" onclick="v69WlApply()">✅ Inhoud bijwerken</button></div>');
 v6card('sec-backup','zcCard','🩺 Zelfcontrole van je gegevens','<p class="note">Zoekt kapotte verwijzingen, dubbels en ongeldige waarden. Er wordt niets automatisch aangepast.</p><button class="b2" onclick="scShow()">🔍 Controleren</button><div id="zcBox" style="margin-top:8px"></div>');
 v69Collapse();v69WlFill();v69Post();
 ghAdd('liq','liq',()=>{v69SzRender();v69Prog();v69WlFill();v69TplRender()})}
v690Init();

/* ===== v7.0.0: nicotinemix per liquid, aroma hernoemen, namen koppelen ===== */
/* --- aroma hernoemen (werkt door in recepten, liquids en logboek) --- */
function v70Persist(){store('vape_saved_recipes',saved);store('vape_log',log);store('vape_liquids',liquids);store('vape_inv_master',inventory)}
function v70Rename(i){const it=inventory[i],el=$('v70rn');if(!it||!el)return;const n=el.value.trim();if(!n)return toast('⚠️ Geef een naam');if(n===it.name)return toast('Dat is al de naam');
 const dup=inventory.find((x,k)=>k!==i&&akey(x.name)===akey(n));if(dup)return toast('⚠️ Er staat al een aroma "'+dup.name+'". Voeg ze samen via Dubbelen opsporen.');
 undoPush('Aroma hernoemd (backup)');const o=it.name;renameAroma(o,n);it.name=n;v70Persist();try{renderFlavors();calculate()}catch{}renderInventory();toast('✏️ "'+o+'" is nu "'+n+'". Recepten en liquids zijn mee aangepast.')}
function v70Post(){try{if(typeof editIdx!=='number'||editIdx<0||!inventory[editIdx]||$('v70rn'))return;const b=[...$('inv').querySelectorAll('input[onchange]')].find(x=>(x.getAttribute('onchange')||'').indexOf('setInvF('+editIdx+",'brand'")===0);if(!b)return;
 b.closest('.fg').insertAdjacentHTML('beforebegin','<div class="fg" style="margin-top:8px"><label>Naam wijzigen</label><div style="display:flex;gap:6px"><input id="v70rn" type="text" value="'+esc(inventory[editIdx].name)+'" style="flex:1" autocomplete="off"><button class="b2 sm" onclick="v70Rename('+editIdx+')">✏️ Hernoemen</button></div><div class="sub">Werkt door in je recepten, liquids en logboek.</div></div>')}catch(e){}}
(function(){const o=renderInventory;renderInventory=function(){const r=o.apply(this,arguments);v70Post();return r}})();

/* --- onbekende aroma-namen koppelen (in Zelfcontrole) --- */
const V70={U:[]};
function v70Unknown(){const miss={};const add=f=>{if(f&&f.name&&!findInv(f.name))miss[f.name]=1};saved.forEach(r=>(r.flavors||[]).forEach(add));liquids.forEach(l=>{if(!l.ready)(l.flavors||[]).forEach(add)});
 return Object.keys(miss).map(n=>{const k=akey(n),c=inventory.filter(i=>{const a=akey(i.name);return a&&k&&(a===k||(k.length>=4&&a.length>=4&&(a.includes(k)||k.includes(a))))}).slice(0,3);return{n,c:c.map(x=>x.name)}})}
function v70Map(u,c){const x=V70.U[u];if(!x||!x.c[c])return;undoPush('Aroma-naam gekoppeld (backup)');renameAroma(x.n,x.c[c]);v70Persist();try{renderFlavors();calculate();renderSaved();renderLiquids()}catch{}toast('🔗 "'+x.n+'" gekoppeld aan "'+x.c[c]+'"');scShow()}
(function(){const o=scShow;scShow=function(){const r=o.apply(this,arguments);try{const el=$('zcBox');if(!el)return r;V70.U=v70Unknown();const L=V70.U.filter(x=>x.c.length);if(L.length)el.insertAdjacentHTML('beforeend','<div class="sub" style="margin-top:10px"><b>🔗 Namen koppelen</b></div><p class="note">Deze namen staan in recepten of liquids maar niet in je voorraad. Als ze eigenlijk hetzelfde aroma zijn, koppel je ze hier. Dat past de naam in alle recepten en liquids aan.</p>'+L.map(x=>{const u=V70.U.indexOf(x);return'<div class="it" style="flex-direction:column;align-items:stretch;gap:6px"><b style="font-size:.85rem">'+esc(x.n)+'</b>'+x.c.map((c,j)=>'<button class="b2 sm" onclick="v70Map('+u+','+j+')">→ '+esc(c)+'</button>').join('')+'</div>'}).join(''));return r}catch(e){return r}}})();

/* --- nicotinemix: tweede nicotineshot --- */
(function(){const o=lmRecipe;lmRecipe=function(){const r=o.apply(this,arguments),mx=$('lmMx');if(!mx||!mx.checked||!(r.nic>0))return r;
 const bm2=Math.max(.1,v6n($('lmBm2').value,20)),bv2=Math.min(100,Math.max(0,v6n($('lmBv2').value,50))),sh=Math.min(100,Math.max(0,v6n($('lmSh').value,50)))/100,n1=r.V*r.nic*(1-sh)/r.bm,n2=r.V*r.nic*sh/bm2;
 r.nicMl1=n1;r.nicMl2=n2;r.nicMl=n1+n2;r.vgMl=r.V*r.vg/100-(n1*r.bv/100+n2*bv2/100);r.pgMl=r.V-r.nicMl-r.aSum-r.vgMl;r.mix={t2:$('lmNt2').value,bm2,bv2,sh};return r}})();
(function(){const o=lmCalc;lmCalc=function(){const r=o.apply(this,arguments);try{const mx=$('lmMx');if(!mx||!mx.checked)return r;const q=lmRecipe();if(!q.mix||!(q.V>0))return r;const el=$('lmOut'),rows=[...el.querySelectorAll('.rr')],nr=rows.find(x=>/^Nicotineshot/.test(x.textContent));if(!nr)return r;
  const dens=v=>(v/100)*D.VG+(1-v/100)*D.PG,row=(n,ml,d)=>'<div class="rr"><span>'+n+'</span><span class="rv">'+Math.max(0,ml).toFixed(2)+' ml · '+(Math.max(0,ml)*d).toFixed(2)+' g</span></div>',tn=t=>t==='salts'?'nic salt':'freebase';
  nr.outerHTML=row('Nicotineshot 1: '+tn(LM.nt)+' ('+q.bm+' mg/ml)',q.nicMl1,dens(q.bv))+row('Nicotineshot 2: '+tn(q.mix.t2)+' ('+q.mix.bm2+' mg/ml)',q.nicMl2,dens(q.mix.bv2))}catch(e){}return r}})();
(function(){const o=lmAdd;lmAdd=function(){const mx=$('lmMx'),on=!!(mx&&mx.checked),q=on?lmRecipe():null,n=liquids.length,r=o.apply(this,arguments);
 if(on&&q&&q.mix&&liquids.length>n){const l=liquids[0];l.nt2=q.mix.t2;l.nb2={mg:q.mix.bm2,vg:q.mix.bv2,share:Math.round(q.mix.sh*100)};if(l.rcp){l.rcp.nicMl1=+q.nicMl1.toFixed(3);l.rcp.nicMl2=+q.nicMl2.toFixed(3)}svLiq();mx.checked=false;try{renderLiquids()}catch{}}return r}})();
(function(){const o=v69Pass;v69Pass=function(l){if(V69.nt&&l.nt2){const s=V69.nt;V69.nt='';let ok;try{ok=o(l)}finally{V69.nt=s}return ok&&((l.nt==='salts'?'salts':'freebase')===s||l.nt2===s)}return o(l)}})();
(function(){const o=renderLiquids;renderLiquids=function(){const r=o.apply(this,arguments);try{[...$('liqs').children].forEach(it=>{if(!it.classList.contains('it'))return;const m=(it.innerHTML.match(/v69Upd\((\d+),/)||[])[1],l=m==null?null:liquids[+m];if(l&&l.nt2){const sp=it.querySelector('div>div.sub');if(sp)sp.insertAdjacentHTML('beforeend',' · 🧂 mix: '+(l.nt==='salts'?'salt':'freebase')+' + '+(l.nt2==='salts'?'salt':'freebase')+' ('+l.nb2.share+'% uit nicotineshot 2)')}})}catch(e){}return r}})();
function v700Init(){const c=$('lmCard');if(!c||$('lmMx'))return;const g=$('lmBm').closest('.g2');
 g.insertAdjacentHTML('afterend','<details style="margin:6px 0"><summary class="sub" style="cursor:pointer">🧪 Mix van twee nicotineshots (freebase + nic salt)</summary><label style="display:flex;gap:8px;align-items:center;font-size:.82rem;margin:6px 0"><input type="checkbox" id="lmMx" style="width:auto" onchange="lmCalc()"> Gebruik een tweede nicotineshot</label><div class="g2"><div class="fg"><label>Type nicotineshot 2</label><select id="lmNt2" onchange="lmCalc()"><option value="salts">Nic salt</option><option value="freebase">Freebase</option></select></div><div class="fg"><label>Sterkte nicotineshot 2 (mg/ml)</label><input type="number" id="lmBm2" value="20" step="0.5" inputmode="decimal" oninput="lmCalc()"></div><div class="fg"><label>VG % van nicotineshot 2</label><input type="number" id="lmBv2" value="50" inputmode="decimal" oninput="lmCalc()"></div><div class="fg"><label>Aandeel nicotine uit nicotineshot 2 (%)</label><input type="number" id="lmSh" value="50" inputmode="decimal" oninput="lmCalc()"></div></div><p class="note">Het type van nicotineshot 1 kies je met de knoppen Freebase / Nic Salt hierboven.</p></details>')}
v700Init();

/* ===== v7.1.0: nicotinemix in de gewone calculator ===== */
const NB2=Object.assign({on:0,mg1:20,vg1:50,t2:'salts',mg2:20,vg2:50,share:50},load('vape_nb2',{}));
function nb2Save(){store('vape_nb2',NB2)}
function nb2Eff(){const s=Math.min(100,Math.max(0,+NB2.share||0))/100,w1=(1-s)/Math.max(.1,+NB2.mg1||20),w2=s/Math.max(.1,+NB2.mg2||20),t=(w1+w2)||1;return{mg:1/t,vg:(w1*(+NB2.vg1||0)+w2*(+NB2.vg2||0))/t}}
function nb2Fill(){const set=(i,v)=>{const e=$(i);if(e)e.value=v};set('nb2m1',NB2.mg1);set('nb2v1',NB2.vg1);set('nb2t',NB2.t2);set('nb2m2',NB2.mg2);set('nb2v2',NB2.vg2);set('nb2s',NB2.share);if($('nb2On'))$('nb2On').checked=!!NB2.on}
function nb2Stock(){const s=$('nicSel2');if(!s)return;const cur=s.value,L=bases.filter(b=>b.kind==='nic'),sig=L.map(b=>b.id+':'+b.name).join('|');if(s.dataset.sig===sig)return;s.dataset.sig=sig;s.innerHTML='<option value="">Geen (niet aftrekken)</option>'+L.map(b=>'<option value="'+esc(b.id)+'">'+esc(b.name)+' ('+b.ml+' ml)</option>').join('');s.value=cur}
function nb2Apply(){const g=$('nicBaseMg').closest('.g2');if(NB2.on){const e=nb2Eff();$('nicBaseMg').value=+e.mg.toFixed(7);$('nicBaseVg').value=+e.vg.toFixed(7);g.style.display='none'}else g.style.display='';
 $('nb2F').style.display=NB2.on?'':'none';nb2Stock();calculate()}
function nb2In(){NB2.mg1=v6n($('nb2m1').value,20);NB2.vg1=Math.min(100,Math.max(0,v6n($('nb2v1').value,50)));NB2.t2=$('nb2t').value;NB2.mg2=v6n($('nb2m2').value,20);NB2.vg2=Math.min(100,Math.max(0,v6n($('nb2v2').value,50)));NB2.share=Math.min(100,Math.max(0,v6n($('nb2s').value,50)));nb2Save();nb2Apply()}
function nb2Toggle(){const on=$('nb2On').checked;if(on){NB2.mg1=num('nicBaseMg',20)||20;NB2.vg1=num('nicBaseVg',50);NB2.t2=nicType==='salts'?'freebase':'salts';NB2.on=1}else{NB2.on=0;$('nicBaseMg').value=NB2.mg1;$('nicBaseVg').value=NB2.vg1}nb2Save();nb2Fill();nb2Apply()}
(function(){const o=calc;calc=function(){const c=o.apply(this,arguments);if(NB2.on&&c.nicMl>0){const s=Math.min(100,Math.max(0,+NB2.share||0))/100,w1=(1-s)/Math.max(.1,+NB2.mg1||20),w2=s/Math.max(.1,+NB2.mg2||20),t=(w1+w2)||1;c.nm=[{t:nicType,mg:NB2.mg1,vg:NB2.vg1,ml:c.nicMl*w1/t},{t:NB2.t2,mg:NB2.mg2,vg:NB2.vg2,ml:c.nicMl*w2/t}]}return c}})();
function nb2Out(){const el=$('nb2Out');if(!el)return;if(!NB2.on){el.textContent='';return}const c=calc();el.innerHTML=c.nm?c.nm.map(p=>'• '+(p.t==='salts'?'Nic salt':'Freebase')+' '+p.mg+' mg/ml: <b>'+p.ml.toFixed(2)+' ml</b>').join('<br>'):'Geen nicotine nodig.';nb2Stock()}
(function(){const o=calcNow;calcNow=function(){const r=o.apply(this,arguments);try{nb2Out()}catch{}return r}})();
(function(){const o=pickNic;pickNic=function(){const r=o.apply(this,arguments);if(NB2.on){NB2.mg1=num('nicBaseMg',20)||20;NB2.vg1=num('nicBaseVg',50);nb2Save();nb2Fill();nb2Apply()}return r}})();
(function(){const o=applyR;applyR=function(r){const x=o.apply(this,arguments);try{if(r&&r.nb2){Object.assign(NB2,r.nb2,{on:1})}else if(NB2.on){NB2.on=0;$('nicBaseMg').value=NB2.mg1;$('nicBaseVg').value=NB2.vg1}nb2Save();nb2Fill();nb2Apply()}catch(e){}return x}})();
(function(){const o=lmFromRecipe;lmFromRecipe=function(){const r=o.apply(this,arguments);try{if(NB2.on){$('lmBm').value=NB2.mg1;$('lmBv').value=NB2.vg1;$('lmMx').checked=true;$('lmNt2').value=NB2.t2;$('lmBm2').value=NB2.mg2;$('lmBv2').value=NB2.vg2;$('lmSh').value=NB2.share}else if($('lmMx'))$('lmMx').checked=false;lmCalc()}catch(e){}return r}})();
function v710Init(){if($('nb2On'))return;const g=$('nicBaseMg').closest('.g2');
 g.insertAdjacentHTML('afterend','<div id="nb2Box" style="margin:8px 0"><label style="display:flex;gap:8px;align-items:center;font-size:.85rem"><input type="checkbox" id="nb2On" style="width:auto" onchange="nb2Toggle()"> 🧪 Mix van twee nicotineshots (freebase + nic salt)</label><div id="nb2F" style="display:none;margin-top:8px"><div class="sub"><b>Nicotineshot 1</b> (het type kies je met de knop Freebase / Nic Salt hierboven)</div><div class="g2"><div class="fg"><label>Sterkte (mg/ml)</label><input type="number" id="nb2m1" step="any" inputmode="decimal" oninput="nb2In()"></div><div class="fg"><label>VG %</label><input type="number" id="nb2v1" step="any" inputmode="decimal" oninput="nb2In()"></div></div><div class="sub"><b>Nicotineshot 2</b></div><div class="g2"><div class="fg"><label>Type</label><select id="nb2t" onchange="nb2In()"><option value="salts">Nic salt</option><option value="freebase">Freebase</option></select></div><div class="fg"><label>Sterkte (mg/ml)</label><input type="number" id="nb2m2" step="any" inputmode="decimal" oninput="nb2In()"></div><div class="fg"><label>VG %</label><input type="number" id="nb2v2" step="any" inputmode="decimal" oninput="nb2In()"></div><div class="fg"><label>Aandeel nicotine uit nicotineshot 2 (%)</label><input type="number" id="nb2s" step="any" inputmode="decimal" oninput="nb2In()"></div></div><div class="fg"><label>Voorraad nicotineshot 2 (aftrekken bij mengen)</label><select id="nicSel2" onchange="calculate()"></select></div><div class="sub">Hoeveel je van elke base nodig hebt:</div><div id="nb2Out" class="sub"></div></div></div>');
 nb2Fill();nb2Apply()}
v710Init();


/* ===== v7.2.0: podtype kiezen bij plaatsen van een nieuwe pod */
function podTypeSel(d){if(!podinv.length)return'';const cur=String(d.podType||'');
 const L=podinv.filter(x=>gzFits(x,d)||String(x.id)===cur);if(!L.length)return'';
 return`<div style="flex:1 1 100%"><label class="sub" for="pt-${d.id}">Welke pod plaats je?</label><select id="pt-${d.id}" style="width:100%">${L.map(x=>`<option value="${x.id}"${String(x.id)===cur?' selected':''}>${esc(x.name)} · voorraad ${+x.qty||0}</option>`).join('')}<option value=""${cur?'':' selected'}>Geen podtype bijhouden</option></select></div>`}
(function(){const o=podSwap;podSwap=function(id){const s=$('pt-'+id),d=devOf(id);if(s&&d){if(s.value)d.podType=s.value;else delete d.podType;store('vape_devs',devs)}return o.apply(this,arguments)}})();

/* ===== v7.2.1: Gemini-antwoord tolerant inlezen */
function gJson(s){let t=String(s).replace(/[\u201C\u201D\u201E\u201F]/g,'"').replace(/[\u2018\u2019]/g,"'").replace(/[\u00a0\u200b\ufeff]/g,' ').trim();
 const noTr=x=>x.replace(/,(\s*[}\]])/g,'$1'),noCm=x=>x.replace(/(^|[\s,{\[])\/\/[^\n"]*$/gm,'$1').replace(/\/\*[\s\S]*?\*\//g,''),lit=x=>x.replace(/:\s*(NaN|undefined|None|null\.)(?=[\s,}\]])/g,': null').replace(/:\s*True\b/g,': true').replace(/:\s*False\b/g,': false').replace(/([{,]\s*)'([^'"\n]+)'\s*:/g,'$1"$2":'),
 bal=x=>{const st=[];let ins=false,esc=false;for(const ch of x){if(ins){if(esc)esc=false;else if(ch==='\\')esc=true;else if(ch==='"')ins=false;continue}if(ch==='"')ins=true;else if(ch==='{'||ch==='[')st.push(ch==='{'?'}':']');else if((ch==='}'||ch===']')&&st.length)st.pop()}
  if(!st.length&&!ins)return x;let r=x;if(ins)r+='"';r=r.replace(/,\s*"[^"]*"\s*:?\s*$/,'').replace(/[,:\s]+$/,'');r=r.replace(/"[^"]*"\s*:\s*$/,'').replace(/[,\s]+$/,'');return r+st.reverse().join('')};
 let a=t.search(/[{\[]/);if(a>0)t=t.slice(a);
 const c=[t,noTr(t),noTr(noCm(lit(t)))];c.push(noTr(bal(c[2])));
 let err;for(let i=0;i<c.length;i++){try{const j=JSON.parse(c[i]);if(i===3)window._gFix=1;return j}catch(e){if(!err)err=e}}
 for(let e=Math.max(t.lastIndexOf('}'),t.lastIndexOf(']'));e>0;e=Math.max(t.lastIndexOf('}',e-1),t.lastIndexOf(']',e-1))){try{return JSON.parse(noTr(noCm(lit(t.slice(0,e+1)))))}catch{}if(e<20)break}
 throw err}

/* ===== v7.3.0: Gemini in kleine groepen (instelbaar) + liquids aanvullen */
const GN=()=>Math.max(1,Math.min(25,Math.round(lsNum('vape_gn',5))||5));
function gnSet(v){store('vape_gn',Math.max(1,Math.min(25,Math.round(+v)||5)));gBulkInfo()}
function gTrim(j,items,keyf,requeue){window._gMiss=0;if(!j||typeof j!=='object')return;if(window._gFix){const ks=Object.keys(j);if(ks.length)delete j[ks[ks.length-1]];items.forEach(it=>{if(!(keyf(it) in j)){window._gMiss++;requeue(it)}})}window._gFix=0}
const gMissTxt=()=>window._gMiss?' · '+window._gMiss+' ontbraken door een afgekapt antwoord, ze komen bij de volgende ronde terug':'';
var gTriedL=new Set();
const gLqKey=l=>String(l.id);
function gLqMissing(l){const m=[];if(!l.brand)m.push('brand');if(!l.ready&&!l.kind&&!(l.flavors&&l.flavors.length))m.push('soort');if(!(+l.bottle>0))m.push('bottle');if(!(+l.steepDays>0))m.push('steep');if(!l.note&&!l.desc)m.push('desc');if(l.vg==null||l.vg==='')m.push('vg');if(l.nic==null||l.nic==='')m.push('nic');if(!l.nt)m.push('nt');return m}
const gLqTodo=()=>liquids.filter(l=>gLqMissing(l).length&&!gTriedL.has(gLqKey(l))).sort((a,b)=>(+b.ml>0)-(+a.ml>0));
async function gFillLq(L){const items=L.slice(0,GN());if(!items.length)return;
 try{toast('⏳ Gemini zoekt gegevens…');const inp=items.map((l,i)=>({id:String(i+1),naam:l.name,merk:l.brand||undefined,soort:l.ready?'ready':l.kind||undefined,flesgrootte_ml:+l.bottle>0?+l.bottle:undefined}));
  const j=await gText(`Geef bekende gegevens over deze e-liquids (kant-en-klaar, shortfills, longfills of eigen mixen): ${JSON.stringify(inp)}.\nGeef JSON: een object met per "id" een object met (laat een veld weg of null als je het niet zeker weet): "brand" (merk), "soort" ("ready" = kant-en-klaar met nicotine, "short" = shortfill, "long" = longfill, "mix" = eigen mix of onbekend), "bottle" (inhoud van de standaardfles in ml), "vg" (VG %), "nic" (nicotine mg/ml), "nt" ("freebase"|"salts"), "steep" (aanbevolen steepdagen), "desc" (smaakbeschrijving, max 15 woorden). Verzin niets: onbekend = weglaten. Geen uitleg.`,{json:true,t:.1});
  gTrim(j,inp,x=>x.id,x=>gTriedL.delete(gLqKey(items[+x.id-1])));let n=0,f=0;
  items.forEach((l,i)=>{const d=j&&j[String(i+1)];if(!d||typeof d!=='object')return;let ch=0;const M=gLqMissing(l);
   if(M.includes('brand')){const v=String(d.brand==null?'':d.brand).trim();if(v){l.brand=v.slice(0,60);ch++}}
   if(M.includes('soort')){const v=String(d.soort||'').trim();if(v==='ready'){l.ready=true;ch++}else if(v==='long'||v==='short'){l.kind=v;ch++}}
   if(M.includes('bottle')){const v=gClamp(d.bottle,1,1000);if(v>0){l.bottle=v;if(!l.meas)l.meas={cap:v};ch++}}
   if(M.includes('steep')){const v=gClamp(d.steep,0,120);if(v>0){l.steepDays=Math.round(v);ch++}}
   if(M.includes('desc')){const v=String(d.desc==null?'':d.desc).trim();if(v){l.note='🤖 '+v.slice(0,160);ch++}}
   if(M.includes('vg')){const v=gClamp(d.vg,0,100);if(v!=null){l.vg=v;ch++}}
   if(M.includes('nic')){const v=gClamp(d.nic,0,50);if(v!=null){l.nic=v;ch++}}
   if(M.includes('nt')){const v=String(d.nt||'').trim();if(v==='freebase'||v==='salts'){l.nt=v;ch++}}
   if(ch){l.ai=true;n++;f+=ch}});
  svLiq();renderLiquids();toast((n?'✅ '+f+' lege velden ingevuld bij '+n+' liquids (AI-schatting, controleer)':'Gemini had geen extra gegevens')+gMissTxt())}catch(e){toast('⚠️ '+e.message)}}
async function gBulkNextL(){const L=gLqTodo().slice(0,GN());if(!L.length)return;L.forEach(l=>gTriedL.add(gLqKey(l)));await gFillLq(L);gBulkInfo()}
gBulkInfo=function(){const e=$('gBulk');if(!e)return;const n=GN(),all=inventory.filter(gEmpty).length,td=gTodo().length;
 e.innerHTML=`<div class="fg" style="margin-bottom:8px"><label>Aantal per keer aan Gemini (1 tot 25)</label><input type="number" id="gnIn" min="1" max="25" value="${n}" inputmode="numeric" onchange="gnSet(this.value)"><div class="sub">Kleiner = korter antwoord, minder kans dat Gemini afkapt. Standaard 5.</div></div><p class="note"><b>${all}</b> aroma${all===1?'':"'s"} hebben nog lege velden${td<all?` (${all-td} al gevraagd in deze sessie)`:''}. Alleen lege velden worden ingevuld, beginnend met wat je op voorraad hebt.</p><button class="b2" style="width:100%" ${td?'':'disabled'} onclick="gBulkNext()">🤖 Volgende ${Math.min(n,td)} aroma's aanvullen</button>`;
 let l=$('gBulkL');if(!l){e.insertAdjacentHTML('afterend','<div id="gBulkL" style="margin-top:12px"></div>');l=$('gBulkL')}
 const la=liquids.filter(x=>gLqMissing(x).length).length,lt=gLqTodo().length;
 l.innerHTML=`<p class="note"><b>${la}</b> liquid${la===1?'':'s'} (kant-en-klaar, shortfill, longfill of mix) missen nog gegevens zoals merk, soort, flesgrootte, VG %, nicotine, steeptijd of smaak${lt<la?` (${la-lt} al gevraagd in deze sessie)`:''}. Ingevulde velden blijven ongemoeid.</p><button class="b2" style="width:100%" ${lt?'':'disabled'} onclick="gBulkNextL()">🤖 Volgende ${Math.min(n,lt)} liquids aanvullen</button>`};
gBulkNext=async function(){const L=gTodo().slice(0,GN());if(!L.length)return;L.forEach(x=>gTried.add(x.it.id||x.it.name));await gFill(L.map(x=>x.i));gBulkInfo()};
try{const c=$('gBulkCard');if(c){c.querySelector('.ct').textContent='🤖 Lege velden aanvullen (aroma\'s en liquids)'}gBulkInfo()}catch(e){}

/* ===== v7.4.0: liquids bewerken zonder weg te scrollen, meerdere tegelijk, kopiëren, suggestielijsten, onthouden, filterknoppen */
var LE={open:null,sel:false,pick:new Set()};
/* --- suggestielijsten die meegroeien --- */
function acVals(k){const s=new Set(),add=v=>{v=String(v==null?'':v).trim();if(v)s.add(v)};
 try{if(k==='brand'){inventory.forEach(i=>add(i.brand||brandOf(i)));liquids.forEach(l=>add(l.brand));(gear||[]).forEach(g=>add(g.brand));devs.forEach(d=>add(d.brand))}
 else if(k==='sup'){(gear||[]).forEach(g=>add(g.sup));inventory.forEach(i=>add(i.sup))}
 else if(k==='liq'){liquids.forEach(l=>add(l.name))}
 else if(k==='pod'){podinv.forEach(p=>add(p.name))}
 else if(k==='dev'){devs.forEach(d=>add(d.name))}
 else if(k==='bc'){liquids.forEach(l=>add(l.bc))}}catch{}
 return[...s].sort((a,b)=>a.localeCompare(b,'nl'))}
function acFill(k){let d=$('dlAc_'+k);if(!d){d=document.createElement('datalist');d.id='dlAc_'+k;document.body.appendChild(d)}d.innerHTML=acVals(k).slice(0,400).map(v=>'<option value="'+esc(v)+'">').join('')}
document.addEventListener('focusin',e=>{const t=e.target;if(!t||t.tagName!=='INPUT'||t.getAttribute('list'))return;const id=t.id||'',oc=t.getAttribute('onchange')||'';let k=null;
 if(/^(sbBrand|hwNb|leBr)$/.test(id)||/'brand'/.test(oc))k='brand';else if(id==='hwNs'||/'sup'/.test(oc))k='sup';else if(/^(steepName|lmName|lName2)$/.test(id))k='liq';else if(id==='piN')k='pod';else if(/^(paName|dvName)$/.test(id))k='dev';else if(id==='lmBc'||id==='leBc'||/'bc'/.test(oc))k='bc';
 if(!k)return;acFill(k);t.setAttribute('list','dlAc_'+k)});
/* --- laatst gebruikte waarden onthouden --- */
const lmRemOn=()=>lsNum('vape_lmrem',1)!==0;
function lmPrefill(){if(!lmRemOn())return;let o={};try{o=JSON.parse(localStorage.getItem('vape_lmlast'))||{}}catch{}
 const set=(id,v,d)=>{const e=$(id);if(!e||v==null||v==='')return;if(e.value===''||(d!=null&&e.value===String(d)))e.value=v};
 set('lmBrand',o.br);set('lmKind',o.kind);set('lmB',o.b);set('lmNic',o.nic,0);set('lmVg',o.vg,70);set('lmRoom',o.room);set('lmCase',o.cs);set('lmSteep',o.steep);try{lmCalc()}catch{}}
function lmRemSet(on){store('vape_lmrem',on?1:0);if(on)lmPrefill()}
(function(){const o=lmAdd;lmAdd=function(){const g=id=>{const e=$(id);return e?e.value:''},v={br:g('lmBrand'),kind:g('lmKind'),b:g('lmB'),nic:g('lmNic'),vg:g('lmVg'),room:g('lmRoom'),cs:g('lmCase'),steep:g('lmSteep')},n=liquids.length,r=o.apply(this,arguments);
 if(liquids.length>n&&lmRemOn()){store('vape_lmlast',v);lmPrefill()}return r}})();
try{const lab=$('lmSave')&&$('lmSave').closest('label');if(lab&&!$('lmRem'))lab.insertAdjacentHTML('beforebegin','<label style="display:flex;gap:8px;align-items:center;font-size:.82rem;margin:6px 0"><input type="checkbox" id="lmRem" '+(lmRemOn()?'checked':'')+' style="width:auto" onchange="lmRemSet(this.checked)"> Onthoud merk, soort, flesgrootte, nicotine, VG, locatie en steep voor de volgende liquid</label>');lmPrefill()}catch(e){}
/* --- kopie --- */
function leCopy(i){const l=liquids[i];if(!l)return;undoPush('Liquid gekopieerd');const c=structuredClone(l);c.id=Date.now()+Math.floor(Math.random()*5);c.t=Date.now();c.date=dqLoc(c.t);delete c.lv;delete c.vp;delete c.est;const full=+l.bottle||(l.rcp&&+l.rcp.v)||+l.ml;c.ml=full;liquids.unshift(c);try{ebUsed(c)}catch{}svLiq();renderLiquids();renderBlend();toast('📄 Kopie van "'+l.name+'" gemaakt ('+full+' ml). Pas hem aan met ⚙️.')}
/* --- bewerken onder de liquid --- */
function leTog(i){const l=liquids[i];if(!l)return;LE.open=LE.open===l.id?null:l.id;renderLiquids();if(LE.open===l.id){const p=$('lePn');if(p)p.scrollIntoView({behavior:'smooth',block:'nearest'})}}
function lePanel(l,i){const kind=l.ready?'ready':(l.kind||''),v=x=>esc(x==null?'':x),F=(id,lab,val,ex)=>'<div class="fg"><label>'+lab+'</label><input id="'+id+'" value="'+v(val)+'" '+(ex||'')+'></div>',N=(id,lab,val,st)=>F(id,lab,val,'type="number" min="0" step="'+(st||1)+'" inputmode="decimal"');
 return'<div id="lePn" style="flex-basis:100%;margin-top:8px;padding:10px;border:1px solid var(--ac);border-radius:12px;background:var(--in)">'
 +'<div class="g2">'+F('leBr','Merk',l.brand,'autocomplete="off"')+'<div class="fg"><label>Soort</label><select id="leKd">'+[['','Eigen mix'],['ready','Kant-en-klaar'],['long','Longfill'],['short','Shortfill']].map(([a,b])=>'<option value="'+a+'"'+(a===kind?' selected':'')+'>'+b+'</option>').join('')+'</select></div></div>'
 +'<div class="g3">'+N('leMl','Inhoud nu (ml)',l.ml,0.5)+N('leBt','Flesgrootte (ml)',l.bottle)+N('leSt','Steep (dagen)',l.steepDays)+'</div>'
 +'<div class="g3">'+N('leNi','Nicotine (mg/ml)',l.nic,0.5)+N('leVg','VG %',l.vg)+'<div class="fg"><label>Type</label><select id="leNt"><option value="freebase"'+(l.nt==='salts'?'':' selected')+'>Freebase</option><option value="salts"'+(l.nt==='salts'?' selected':'')+'>Nic salt</option></select></div></div>'
 +'<div class="g2">'+N('lePr','Prijs (€)',l.price,0.01)+F('leBc','Barcode of batch',l.bc,'autocomplete="off"')+'</div>'
 +'<div class="g2">'+F('leRm','Kamer',l.room,'list="dlRoom" autocomplete="off"')+F('leCs','Koffer',l.case,'list="dlCase" autocomplete="off"')+'</div>'
 +F('leNo','Notitie',l.note)
 +'<label class="sub" style="display:flex;gap:8px;align-items:center;margin-top:6px"><input type="checkbox" id="leEs" style="width:auto"'+(l.est?' checked':'')+'> inhoud is geschat</label>'
 +'<div style="display:flex;gap:8px;margin-top:8px"><button class="b1" style="flex:1" onclick="leSave('+i+')">💾 Opslaan</button><button class="b2" onclick="LE.open=null;renderLiquids()">Sluiten</button></div>'
 +'<div class="sub" style="margin-top:6px"><a href="#" onclick="liqEdit('+i+');return false" style="color:var(--ac)">Naam, aroma\'s en datum bewerken</a></div></div>'}
function leSave(i){const l=liquids[i];if(!l)return;undoPush('Liquid bewerkt');const g=id=>$(id).value.trim(),n=id=>{const x=parseFloat(g(id).replace(',','.'));return isNaN(x)?null:x},S=(k,v)=>{if(v)l[k]=v;else delete l[k]};
 S('brand',g('leBr'));const k=g('leKd');delete l.ready;delete l.kind;if(k==='ready')l.ready=true;else if(k)l.kind=k;
 let x=n('leMl');if(x!=null)l.ml=Math.max(0,x);x=n('leBt');if(x>0){l.bottle=x;l.meas=Object.assign(l.meas||{},{cap:x})}else delete l.bottle;
 x=n('leSt');if(x>0)l.steepDays=Math.round(x);else delete l.steepDays;x=n('leNi');if(x!=null)l.nic=Math.max(0,x);x=n('leVg');if(x!=null)l.vg=Math.max(0,Math.min(100,x));l.nt=g('leNt')==='salts'?'salts':'freebase';
 x=n('lePr');if(x>0){l.price=x;const V=(l.rcp&&+l.rcp.v)||+l.bottle||+l.ml;if(V)l.cpm=+(x/V).toFixed(4)}else delete l.price;
 S('bc',g('leBc'));S('room',g('leRm'));S('case',g('leCs'));S('note',g('leNo'));if($('leEs').checked)l.est=true;else delete l.est;
 svLiq();LE.open=null;renderLiquids();renderBlend();calculate();toast('💾 "'+l.name+'" bijgewerkt')}
/* --- meerdere tegelijk --- */
function leSel(on){LE.sel=!!on;if(!on)LE.pick.clear();const b=$('leBar');if(b)b.dataset.m='';renderLiquids()}
function lePick(id,on){if(on)LE.pick.add(String(id));else LE.pick.delete(String(id));const c=$('leCnt');if(c)c.textContent=LE.pick.size}
function leAll(on){LE.pick.clear();document.querySelectorAll('#liqs input.lePk').forEach(c=>{const it=c.closest('.it');if(it&&it.style.display==='none')return;c.checked=!!on;if(on)LE.pick.add(String(c.dataset.id))});lePick('',false)}
function leApply(){const L=liquids.filter(l=>LE.pick.has(String(l.id)));if(!L.length)return toast('⚠️ Kies eerst liquids');const g=id=>($(id)?$(id).value.trim():''),br=g('lbBr'),kd=g('lbKd'),bt=parseFloat(g('lbBt').replace(',','.')),st=parseFloat(g('lbSt').replace(',','.')),rm=g('lbRm'),cs=g('lbCs');
 if(!br&&kd==='-'&&!(bt>0)&&!(st>=0&&g('lbSt'))&&!rm&&!cs)return toast('⚠️ Vul minstens één veld in');
 undoPush('Bulk aanpassing liquids');L.forEach(l=>{if(br)l.brand=br;if(kd!=='-'){delete l.ready;delete l.kind;if(kd==='ready')l.ready=true;else if(kd)l.kind=kd}if(bt>0){l.bottle=bt;l.meas=Object.assign(l.meas||{},{cap:bt})}if(g('lbSt')&&st>=0){if(st>0)l.steepDays=Math.round(st);else delete l.steepDays}if(rm)l.room=rm;if(cs)l.case=cs});
 svLiq();LE.pick.clear();const b=$('leBar');if(b)b.dataset.m='';renderLiquids();toast('✅ '+L.length+' liquids aangepast')}
function leBarHTML(){const o=(a)=>a.map(([v,t])=>'<option value="'+v+'">'+t+'</option>').join(''),F=(id,ph,ex)=>'<input id="'+id+'" placeholder="'+ph+'" '+(ex||'')+'>';
 return'<div class="it" style="display:block;border-color:var(--ac);margin-bottom:8px"><div style="display:flex;justify-content:space-between;align-items:center"><b><span id="leCnt">'+LE.pick.size+'</span> gekozen</b><span><button class="b2 sm" onclick="leAll(1)">Alles (getoond)</button> <button class="b2 sm" onclick="leAll(0)">Niets</button> <button class="b2 sm" onclick="leSel(0)">Stop</button></span></div>'
 +'<div class="sub" style="margin:6px 0">Vul alleen in wat je wilt wijzigen. Lege velden blijven zoals ze zijn.</div>'
 +'<div class="g2">'+F('lbBr','Merk','list="dlAc_brand" autocomplete="off"')+'<select id="lbKd">'+o([['-','Soort: niet wijzigen'],['','Eigen mix'],['ready','Kant-en-klaar'],['long','Longfill'],['short','Shortfill']])+'</select></div>'
 +'<div class="g2" style="margin-top:6px">'+F('lbBt','Flesgrootte (ml)','type="number" min="0" inputmode="decimal"')+F('lbSt','Steep (dagen)','type="number" min="0" inputmode="numeric"')+'</div>'
 +'<div class="g2" style="margin-top:6px">'+F('lbRm','Kamer','list="dlRoom" autocomplete="off"')+F('lbCs','Koffer','list="dlCase" autocomplete="off"')+'</div>'
 +'<button class="b1" style="width:100%;margin-top:8px" onclick="leApply()">✅ Toepassen op de gekozen liquids</button></div>'}
(function(){const o=renderLiquids;renderLiquids=function(){const r=o.apply(this,arguments);try{const box=$('liqs');if(!box)return r;
 let bar=$('leBar');if(!bar){box.insertAdjacentHTML('beforebegin','<div id="leBar" style="margin-bottom:8px"></div>');bar=$('leBar')}
 const m=LE.sel?'s':'n';if(bar.dataset.m!==m){bar.dataset.m=m;bar.innerHTML=LE.sel?leBarHTML():'<button class="b2 sm" onclick="leSel(1)">☑️ Meerdere aanpassen</button>';if(LE.sel){acFill('brand')}}
 [...box.children].forEach(it=>{if(!it.classList||!it.classList.contains('it'))return;const mm=(it.innerHTML.match(/(?:updLiq|v69Upd)\((\d+),/)||[])[1];if(mm==null)return;const i=+mm,l=liquids[i];if(!l)return;
  const g=it.querySelector('button[onclick^="liqEdit("]');if(g){g.setAttribute('onclick','leTog('+i+')');g.title='Alle velden bewerken';g.insertAdjacentHTML('afterend','<button class="b2 sm" onclick="leCopy('+i+')" title="Nog zo\'n flesje (kopie)">📄</button>')}
  if(LE.sel)it.insertAdjacentHTML('afterbegin','<label style="flex-basis:100%;margin-bottom:4px"><input type="checkbox" class="lePk" data-id="'+l.id+'" style="width:auto" '+(LE.pick.has(String(l.id))?'checked ':'')+'onchange="lePick(this.dataset.id,this.checked)"> <span class="sub">kies</span></label>');
  if(LE.open===l.id)it.insertAdjacentHTML('beforeend',lePanel(l,i))})}catch(e){}return r}})();
/* --- filterknoppen --- */
function leF(k,v){if(k==='soort')V69.soort=V69.soort===v?'':v;else V69[k]=V69[k]?0:1;v69Save();renderLiquids()}
function leF0(){V69.soort='';V69.nobrand=0;V69.stock=0;V69.empty=0;V69.miss=0;V69.nt='';V69.brand='';V69.lowOn=0;V69.inc=0;v69Save();renderLiquids()}
(function(){const o=v69Pass;v69Pass=function(l){if(!o(l))return false;if(V69.nobrand&&(l.brand||brandOf({name:l.name})))return false;if(V69.stock&&!(+l.ml>0))return false;if(V69.empty&&+l.ml>0)return false;if(V69.miss&&!gLqMissing(l).length)return false;return true}})();
(function(){const o=v69FBar;v69FBar=function(){o.apply(this,arguments);const el=$('lqF');if(!el)return;const c=(on,t,js)=>'<span class="chip'+(on?' on':'')+'" onclick="'+js+'">'+t+'</span>',any=V69.soort||V69.nobrand||V69.stock||V69.empty||V69.miss;
 el.insertAdjacentHTML('afterbegin','<div class="chips" style="margin-bottom:8px">'+c(!any,'Alle','leF0()')+c(V69.soort==='short','Shortfill',"leF('soort','short')")+c(V69.soort==='long','Longfill',"leF('soort','long')")+c(V69.soort==='ready','Kant-en-klaar',"leF('soort','ready')")+c(V69.soort==='mix','Eigen mix',"leF('soort','mix')")+c(V69.stock,'Op voorraad',"leF('stock')")+c(V69.empty,'Op',"leF('empty')")+c(V69.nobrand,'Zonder merk',"leF('nobrand')")+c(V69.miss,'Mist gegevens',"leF('miss')")+'</div>')}})();
try{renderLiquids()}catch(e){}

/* ===== v7.5.0: voortgang invoer + Vandaag aangevuld met liquids en bestellijst */
function lqCoreMissing(l){const own=!l.ready&&!l.kind&&(l.flavors&&l.flavors.length),m=gLqMissing(l).filter(k=>k!=='desc'&&k!=='steep');return own?m.filter(k=>k!=='brand'&&k!=='bottle'):m}
function prgStats(){const A=inventory.filter(i=>i&&!i.wish),a=A.filter(i=>!gEmpty(i)).length,L=liquids.filter(l=>l&&!l.arch),l=L.filter(x=>!lqCoreMissing(x).length).length;return{a,at:A.length,l,lt:L.length}}
function prgBar(lab,d,t){const p=t?Math.round(d/t*100):100;return'<div style="margin:6px 0"><div class="sub" style="display:flex;justify-content:space-between"><span>'+lab+'</span><b>'+d+' van '+t+' compleet</b></div><div style="height:6px;border-radius:4px;background:var(--in);overflow:hidden;margin-top:3px"><div style="height:100%;width:'+p+'%;background:'+(p>=100?'#34d399':'var(--ac)')+'"></div></div></div>'}
function prgHTML(){const s=prgStats();return prgBar('🧪 Aroma\'s',s.a,s.at)+prgBar('🍶 Liquids',s.l,s.lt)}
(function(){const o=gBulkInfo;gBulkInfo=function(){const r=o.apply(this,arguments);try{const e=$('gBulk');if(e){let p=$('prgBox');if(!p){e.insertAdjacentHTML('beforebegin','<div id="prgBox" style="margin-bottom:8px"></div>');p=$('prgBox')}p.innerHTML=prgHTML()}}catch{}return r}})();
(function(){const o=renderToday;renderToday=function(){const r=o.apply(this,arguments);try{const el=$('today');if(!el)return r;let h='';
 const lim=(typeof V69!=='undefined'&&+V69.lowml>0)?+V69.lowml:10,lowL=liquids.filter(l=>!l.arch&&+l.ml>0&&+l.ml<=lim).slice(0,5),emp=liquids.filter(l=>!l.arch&&!(+l.ml>0)).length,row=(e,t)=>'<div class="sub" style="margin-top:6px">'+e+' '+t+'</div>';
 if(lowL.length)h+=row('🍶','Liquids bijna op: '+lowL.map(l=>esc(l.name)+' ('+(+l.ml).toFixed(0)+' ml)').join(', '));
 if(emp)h+=row('🫗',emp+' liquid'+(emp===1?'':'s')+' op (nog in je lijst)');
 let n=0;try{n=repData('order').rows.length}catch{}
 if(n)h+='<button class="b2 sm" style="margin-top:8px;width:100%" onclick="switchTab(\'inv\');grpSet(\'inv\',\'buy\')">🛒 Bestellijst bekijken ('+n+' item'+(n===1?'':'s')+')</button>';
 const s=prgStats();if(s.at+s.lt&&(s.a<s.at||s.l<s.lt))h+='<div style="margin-top:10px">'+prgHTML()+'</div>';
 if(h){const u=el.querySelector('button[onclick^="undoDo"]');if(u)u.insertAdjacentHTML('beforebegin',h);else el.insertAdjacentHTML('beforeend',h)}}catch(e){}return r}})();
try{gBulkInfo();renderToday()}catch(e){}

/* ===== v7.6.0: dubbele liquids, archief, opnieuw bestellen, gegevenscontrole */
var LT={open:null,gOff:0,ign:null};
const lqDK=l=>akey((l.name||'')+'|'+(l.brand||'')+'|'+(l.ready?'ready':l.kind||'')+'|'+(l.bottle||0));
(function(){const o=gLqMissing;gLqMissing=function(l){return l&&l.arch?[]:o(l)}})();
(function(){const o=acVals;acVals=function(k){if(k==='shop'){const s=new Set();try{liquids.forEach(l=>{if(l.shop)s.add(l.shop)});inventory.forEach(i=>{if(i.shop)s.add(i.shop)})}catch{}return[...s].sort((a,b)=>a.localeCompare(b,'nl'))}return o(k)}})();
document.addEventListener('focusin',e=>{const t=e.target;if(t&&t.id==='leSh'){acFill('shop');t.setAttribute('list','dlAc_shop')}});
(function(){const o=lePanel;lePanel=function(l,i){const h=o(l,i);return h.replace('<div class="fg"><label>Notitie</label>','<div class="fg"><label>Winkel (voor de bestellijst)</label><input id="leSh" value="'+esc(l.shop||'')+'" list="dlAc_shop" autocomplete="off"></div><div class="fg"><label>Notitie</label>')}})();
(function(){const o=leSave;leSave=function(i){const l=liquids[i],sh=$('leSh')?$('leSh').value.trim():null,r=o.apply(this,arguments);if(l&&sh!==null){if(sh)l.shop=sh;else delete l.shop;svLiq()}return r}})();
(function(){const o=leCopy;leCopy=function(i){const l=liquids[i],r=o.apply(this,arguments);if(l){delete l.reorder}if(liquids[0]&&liquids[0]!==l){delete liquids[0].reorder;delete liquids[0].arch}svLiq();return r}})();
/* archief */
function leArch(i,on){const l=liquids[i];if(!l)return;if(on&&+l.ml>0)return toast('⚠️ Zet de inhoud eerst op 0 (🫗 Op), dan kun je archiveren');undoPush('Liquid gearchiveerd');if(on){l.arch=true;delete l.reorder}else delete l.arch;svLiq();renderLiquids();toast(on?'📦 "'+l.name+'" staat in het archief':'↩️ "'+l.name+'" teruggezet')}
function leArchSel(){const L=liquids.filter(l=>LE.pick.has(String(l.id))&&!l.arch),ok=L.filter(l=>!(+l.ml>0));if(!L.length)return toast('⚠️ Kies eerst liquids');if(!ok.length)return toast('⚠️ Alleen lege liquids (0 ml) kunnen in het archief');undoPush('Bulk archiveren liquids');ok.forEach(l=>{l.arch=true;delete l.reorder});svLiq();LE.pick.clear();const b=$('leBar');if(b)b.dataset.m='';renderLiquids();toast('📦 '+ok.length+' in het archief'+(L.length>ok.length?' ('+(L.length-ok.length)+' overgeslagen: nog inhoud)':''))}
(function(){const o=leBarHTML;leBarHTML=function(){const h=o();return h.replace(/<\/div>$/,'<button class="b2" style="width:100%;margin-top:6px" onclick="leArchSel()">📦 Archiveer gekozen (alleen lege)</button></div>')}})();
(function(){const o=v69Pass;v69Pass=function(l){if(V69.arch)return!!l.arch&&o(l);if(l.arch)return false;return o(l)}})();
(function(){const o=leF0;leF0=function(){V69.arch=0;return o.apply(this,arguments)}})();
(function(){const o=v69FBar;v69FBar=function(){o.apply(this,arguments);const el=$('lqF');if(!el)return;const c=el.querySelector('.chips');if(c){const n=liquids.filter(l=>l.arch).length;c.insertAdjacentHTML('beforeend','<span class="chip'+(V69.arch?' on':'')+'" onclick="leF(\'arch\')">📦 Archief ('+n+')</span>')}}})();
/* opnieuw bestellen */
function leReorder(i){const l=liquids[i];if(!l)return;if(l.reorder)delete l.reorder;else l.reorder=true;svLiq();renderLiquids();toast(l.reorder?'🛒 "'+l.name+'" staat op je bestellijst':'Van de bestellijst gehaald')}
(function(){const o=repData;repData=function(s){const d=o.apply(this,arguments);if(s==='order'&&d&&d.rows){let add=0;liquids.forEach(l=>{if(l.reorder&&!l.arch){d.rows.push(['Liquid opnieuw',l.name+(l.brand?' ('+l.brand+')':'')+(+l.bottle>0?' '+l.bottle+' ml':''),repN(l.ml,0)+' ml',l.shop||'',+l.price>0?eur(l.price):'']);add++}});
 if(add){const tot=d.rows.reduce((a,r)=>a+(parseFloat(String(r[4]||'').replace(/[^\d,.-]/g,'').replace(',','.'))||0),0);d.foot=d.rows.length+' items'+(tot>0?' · ongeveer '+eur(tot):'')}}return d}})();
/* dubbelen */
function dupGroups(){let ok=[];try{ok=JSON.parse(localStorage.getItem('vape_dupok'))||[]}catch{}const g={};liquids.forEach(l=>{if(l.arch)return;const k=lqDK(l);(g[k]=g[k]||[]).push(l)});return Object.entries(g).filter(([k,a])=>a.length>1&&!ok.includes(k)).map(([k,a])=>({k,a}))}
function dupKeep(k){let ok=[];try{ok=JSON.parse(localStorage.getItem('vape_dupok'))||[]}catch{}ok.push(k);store('vape_dupok',ok);renderLiquids()}
function lqDupMerge(k){const G=dupGroups().find(x=>x.k===k);if(!G)return;undoPush('Samenvoegen liquids');const keep=G.a[0],rest=G.a.slice(1);rest.forEach(r=>{keep.ml=+((+keep.ml||0)+(+r.ml||0)).toFixed(2);Object.keys(r).forEach(f=>{if(keep[f]==null||keep[f]===''||keep[f]===0)if(!['id','t','date','ml'].includes(f))keep[f]=r[f]});blend.forEach(b=>{if(String(b.id)===String(r.id))b.id=keep.id})});
 const ids=new Set(rest.map(r=>String(r.id)));for(let i=liquids.length-1;i>=0;i--)if(ids.has(String(liquids[i].id)))liquids.splice(i,1);
 svLiq();try{renderBlend();calculate()}catch{}renderLiquids();toast('🧹 '+G.a.length+' flesjes samengevoegd tot '+keep.ml+' ml')}
function dupHTML(){const G=dupGroups();if(!G.length)return'<p class="note">Geen dubbele liquids gevonden. 🎉</p>';return'<p class="note">Zelfde naam, merk, soort en flesgrootte. Heb je echt meerdere flesjes, kies dan "Houd beide".</p>'+G.slice(0,30).map(x=>'<div class="it" style="display:block;margin-top:6px"><b style="font-size:.86rem">'+esc(x.a[0].name)+'</b><div class="sub">'+(x.a[0].brand?esc(x.a[0].brand)+' · ':'')+x.a.length+' keer · '+x.a.map(l=>(+l.ml||0)+' ml').join(' + ')+'</div><div style="display:flex;gap:6px;margin-top:6px"><button class="b2 sm" style="flex:1" onclick="lqDupMerge(\''+x.k.replace(/'/g,"\\'")+'\')">Samenvoegen (ml optellen)</button><button class="b2 sm" style="flex:1" onclick="dupKeep(\''+x.k.replace(/'/g,"\\'")+'\')">Houd beide</button></div></div>').join('')}
/* gegevenscontrole */
function lqIssues(l){const o=[],k=l.ready?'ready':l.kind||'',bt=+l.bottle,ml=+l.ml,nic=+l.nic,vg=+l.vg,fl=l.flavors||[],P=(c,t)=>o.push({c,t});
 if(ml<0)P('neg','Negatieve inhoud');if(!(vg>=0&&vg<=100)||l.vg==null)P('vg','VG % ontbreekt of is niet logisch ('+(l.vg==null?'leeg':l.vg)+')');
 if(nic>50)P('nic50','Nicotine '+nic+' mg/ml is erg hoog');else if(l.nt==='salts'&&nic>20)P('salt20','Nic salt boven 20 mg/ml ('+nic+')');else if(nic>20)P('nic20','Nicotine '+nic+' mg/ml: is dit een nicotineshot?');
 if(k==='short'&&nic>0)P('sfnic','Shortfill met '+nic+' mg/ml: klopt dat? Meestal 0 mg');
 if(bt>0&&ml>bt+0.001)P('over','Inhoud ('+ml+' ml) is groter dan de flesgrootte ('+bt+' ml)');
 if((k==='short'||k==='long'||k==='ready')&&!(bt>0))P('nobt','Flesgrootte ontbreekt');
 const sum=fl.reduce((a,f)=>a+(+f.pct||0),0);if(sum>40)P('fl40','Aroma\'s samen '+sum.toFixed(1)+'% (erg hoog)');else if(fl.some(f=>+f.pct>30))P('fl30','Eén aroma boven 30%');
 if(+l.steepDays>120)P('st120','Steeptijd van '+l.steepDays+' dagen is lang');
 try{const ig=LT.ign||(LT.ign=JSON.parse(localStorage.getItem('vape_lqign')||'[]'));return o.filter(x=>!ig.includes(l.id+':'+x.c))}catch{return o}}
const lqAllIssues=()=>{const R=[];liquids.forEach((l,i)=>{if(l.arch)return;lqIssues(l).forEach(x=>R.push({l,i,x}))});return R};
function chkIgn(id,c){LT.ign=LT.ign||[];LT.ign.push(id+':'+c);store('vape_lqign',LT.ign);renderLiquids()}
function chkOpen(i){LT.open=null;LE.open=liquids[i].id;renderLiquids();const p=$('lePn');if(p)p.scrollIntoView({behavior:'smooth',block:'center'})}
function chkHTML(){const R=lqAllIssues();let h=R.length?R.slice(0,40).map(r=>'<div class="it" style="display:block;margin-top:6px"><b style="font-size:.84rem">'+esc(r.l.name)+'</b><div class="sub">⚠️ '+esc(r.x.t)+'</div><div style="display:flex;gap:6px;margin-top:6px"><button class="b2 sm" style="flex:1" onclick="chkOpen('+r.i+')">⚙️ Aanpassen</button><button class="b2 sm" style="flex:1" onclick="chkIgn('+r.l.id+',\''+r.x.c+'\')">Klopt zo</button></div></div>').join('')+(R.length>40?'<div class="sub">… en '+(R.length-40)+' meer</div>':''):'<p class="note">Geen opvallende dingen gevonden. 🎉</p>';
 const n=liquids.filter(l=>!l.arch).length;h+='<button class="b2" style="width:100%;margin-top:10px" onclick="lqGemini()">🤖 Laat Gemini ook kijken (volgende '+Math.min(GN(),Math.max(0,n-LT.gOff))+')</button><div id="chkG"></div>';return h}
async function lqGemini(){const L=liquids.filter(l=>!l.arch),sl=L.slice(LT.gOff,LT.gOff+GN());if(!sl.length){LT.gOff=0;return toast('Alles gecontroleerd, je begint weer van voren')}
 const inp=sl.map((l,i)=>({id:String(i+1),naam:l.name,merk:l.brand||undefined,soort:l.ready?'kant-en-klaar':l.kind==='short'?'shortfill':l.kind==='long'?'longfill':'eigen mix',flesgrootte_ml:+l.bottle||undefined,inhoud_ml:+l.ml,nicotine_mg_ml:+l.nic,vg_procent:+l.vg,nic_type:l.nt,aromas:(l.flavors||[]).map(f=>f.name+' '+f.pct+'%')}));
 try{const j=await gText(`Controleer deze e-liquid gegevens van een hobbyist op fouten of onwaarschijnlijke combinaties (bijvoorbeeld flesgrootte die niet bij het merk past, nicotine die niet bij het soort past, onlogische VG/PG of aroma-percentages): ${JSON.stringify(inp)}.\nGeef JSON: een object met per "id" een lijst met korte opmerkingen in het Nederlands (lege lijst als alles klopt). Verzin niets en geef geen uitleg buiten de lijst.`,{json:true,t:.1});
  gTrim(j,inp,x=>x.id,()=>{});LT.gOff+=sl.length;const e=$('chkG');if(e)e.innerHTML=sl.map((l,i)=>{const a=j&&j[String(i+1)],t=Array.isArray(a)?a.filter(Boolean):[];return'<div class="sub" style="margin-top:6px">🤖 <b>'+esc(l.name)+'</b>: '+(t.length?esc(t.join('; ')):'geen opmerkingen')+'</div>'}).join('')+'<div class="sub" style="opacity:.7;margin-top:6px">AI-opmerkingen: controleer zelf.</div>'+(window._gMiss?'<div class="sub">'+window._gMiss+' ontbraken door een afgekapt antwoord.</div>':'')}catch(e){toast('⚠️ '+e.message)}}
/* hulpmiddelen onder de lijst */
function ltTog(k){LT.open=LT.open===k?null:k;renderLiquids()}
(function(){const o=renderLiquids;renderLiquids=function(){const r=o.apply(this,arguments);try{const box=$('liqs');if(!box)return r;
 const act=liquids.filter(l=>!l.arch),arch=liquids.length-act.length,c=$('liqCount');if(c)c.textContent=c.textContent.replace(/^\d+ liquids · \d+ ml/,act.length+' liquids · '+act.reduce((a,l)=>a+(+l.ml||0),0).toFixed(0)+' ml')+(arch?' · '+arch+' in archief':'');
 let t=$('leTools');if(!t){const bar=$('leBar');if(bar)bar.insertAdjacentHTML('afterend','<div id="leTools" style="margin-bottom:8px"></div>');t=$('leTools')}
 if(t){const nd=dupGroups().length,ni=lqAllIssues().length;t.innerHTML='<div class="chips"><span class="chip'+(LT.open==='dup'?' on':'')+'" onclick="ltTog(\'dup\')">🧹 Dubbelen ('+nd+')</span><span class="chip'+(LT.open==='chk'?' on':'')+'" onclick="ltTog(\'chk\')">🩺 Controle ('+ni+')</span><span class="chip'+(LT.open==='inv'?' on':'')+'" onclick="ltTog(\'inv\')">📋 Inventaris</span><span class="chip" onclick="switchTab(\'inv\');grpSet(\'inv\',\'manage\')">🏷️ Lade-etiket</span><span class="chip" onclick="lqLabel()">📷 Etiket lezen</span></div>'+(LT.open==='dup'?dupHTML():LT.open==='chk'?chkHTML():LT.open==='inv'?invHTML():'')}
 [...box.children].forEach(it=>{if(!it.classList||!it.classList.contains('it'))return;const mm=(it.innerHTML.match(/(?:updLiq|v69Upd)\((\d+),/)||[])[1];if(mm==null)return;const i=+mm,l=liquids[i];if(!l)return;
  const row='<div style="flex-basis:100%;display:flex;gap:6px;margin-top:6px"><button class="b2 sm" style="flex:1" onclick="leReorder('+i+')">'+(l.reorder?'✅ Op bestellijst':'🛒 Opnieuw bestellen')+'</button>'+(l.arch?'<button class="b2 sm" onclick="leArch('+i+',false)">↩️ Terugzetten</button>':(+l.ml>0?'':'<button class="b2 sm" onclick="leArch('+i+',true)">📦 Archiveer</button>'))+'</div>';
  const p=it.querySelector('#lePn');if(p)p.insertAdjacentHTML('beforebegin',row);else it.insertAdjacentHTML('beforeend',row)})}catch(e){}return r}})();
try{renderLiquids()}catch(e){}

/* ===== v7.7.0: inventarisatie, locatie-QR scannen, snel beoordelen */
var INV={on:false,ids:[],i:0,key:'',res:{ok:0,miss:0,op:0,skip:0}};
const invGroups=()=>{const g=new Map();liquids.forEach(l=>{if(l.arch)return;const k=(l.room||'')+'\u0001'+(l.case||'');if(!g.has(k))g.set(k,{room:l.room||'',case:l.case||'',a:[]});g.get(k).a.push(l)});return[...g.entries()].sort((a,b)=>(a[1].room+a[1].case).localeCompare(b[1].room+b[1].case,'nl'))};
function invStart(){const s=$('invSel');if(!s)return;const g=invGroups().find(x=>x[0]===s.value);if(!g)return toast('⚠️ Kies eerst een locatie');INV={on:true,ids:g[1].a.map(l=>l.id),i:0,key:s.value,res:{ok:0,miss:0,op:0,skip:0}};renderLiquids()}
function invStop(){INV.on=false;renderLiquids()}
function invAct(a){const l=liquids.find(x=>x.id===INV.ids[INV.i]);if(!l)return;
 if(a==='ok'||a==='op'||a==='miss'){undoPush('Inventaris');if(a==='ok'){const v=parseFloat(String(($('invMl')||{}).value).replace(',','.'));if(!isNaN(v)&&v>=0){if(v!==+l.ml)l.est=false;l.ml=v}delete l.miss;INV.res.ok++}else if(a==='op'){l.ml=0;l.est=false;delete l.miss;INV.res.op++}else{l.miss=true;INV.res.miss++}l.chk=Date.now();svLiq()}
 else INV.res.skip++;
 INV.i++;renderLiquids();renderBlend()}
function invBack(){if(INV.i>0){INV.i--;renderLiquids()}}
function invHTML(){const g=invGroups();if(!INV.on){return!g.length?'<p class="note">Geen liquids met een locatie gevonden.</p>':'<p class="note">Loop een koffer, lade of kamer af en bevestig per liquid dat hij er nog is. Zo klopt je lijst met wat je echt hebt.</p><select id="invSel" style="margin-bottom:8px">'+g.map(([k,x])=>{const dn=x.a.filter(l=>l.chk&&Date.now()-l.chk<30*864e5).length;return'<option value="'+esc(k)+'">'+esc(x.room||'Zonder kamer')+(x.case?' › '+esc(x.case):'')+' ('+x.a.length+', '+dn+' recent gecontroleerd)</option>'}).join('')+'</select><button class="b1" style="width:100%" onclick="invStart()">▶️ Start inventarisatie</button>'}
 const n=INV.ids.length;if(INV.i>=n){const miss=liquids.filter(l=>INV.ids.includes(l.id)&&l.miss);return'<div class="it" style="display:block;border-color:var(--ac)"><b>✅ Klaar</b><div class="sub">'+INV.res.ok+' aanwezig · '+INV.res.op+' op · '+INV.res.miss+' mist · '+INV.res.skip+' overgeslagen</div>'+(miss.length?'<div class="sub" style="margin-top:6px">❓ Mist: '+miss.map(l=>esc(l.name)).join(', ')+'</div>':'')+'<button class="b2" style="width:100%;margin-top:8px" onclick="invStop()">Sluiten</button></div>'}
 const l=liquids.find(x=>x.id===INV.ids[INV.i]);if(!l){INV.i++;return invHTML()}
 return'<div class="it" style="display:block;border-color:var(--ac)"><div class="sub">'+(INV.i+1)+' van '+n+'</div><div style="height:5px;border-radius:4px;background:var(--in);overflow:hidden;margin:4px 0 8px"><div style="height:100%;width:'+Math.round(INV.i/n*100)+'%;background:var(--ac)"></div></div><b style="font-size:.95rem">'+esc(l.name)+'</b><div class="sub">'+(l.brand?esc(l.brand)+' · ':'')+(l.ready?'kant-en-klaar':l.kind==='short'?'shortfill':l.kind==='long'?'longfill':'eigen mix')+(+l.bottle>0?' · fles '+l.bottle+' ml':'')+(l.chk?' · gecontroleerd '+dqLoc(l.chk):'')+'</div>'
 +'<div class="fg" style="margin-top:8px"><label>Inhoud nu (ml)</label><input id="invMl" type="number" min="0" step="0.5" inputmode="decimal" value="'+(+l.ml||0)+'"></div>'
 +'<div style="display:flex;gap:6px;flex-wrap:wrap"><button class="b1" style="flex:1 1 45%" onclick="invAct(\'ok\')">✅ Aanwezig</button><button class="b2" style="flex:1 1 45%" onclick="invAct(\'miss\')">❓ Mist</button><button class="b2" style="flex:1 1 45%" onclick="invAct(\'op\')">🫗 Op</button><button class="b2" style="flex:1 1 45%" onclick="invAct(\'skip\')">⏭️ Overslaan</button></div>'
 +'<div style="display:flex;gap:6px;margin-top:6px"><button class="b2 sm" onclick="invBack()" '+(INV.i?'':'disabled')+'>↩️ Vorige</button><button class="b2 sm" style="flex:1" onclick="invStop()">Stoppen</button></div></div>'}
/* locatie-QR scannen */
(function(){const o=scanDone;scanDone=function(code){const c=String(code||'');if(/Inhoud \(E-Liquid Lab/.test(c)){const t=c.split('\n')[0].trim(),p=t.split(' › ');try{scanStop();scanClose()}catch{}roomLF=p[0]||'';caseLF=p[1]||'';switchTab('liq');renderLiquids();toast('📍 '+t);return}return o.apply(this,arguments)}})();
/* filters: mist en niet gecontroleerd */
(function(){const o=v69Pass;v69Pass=function(l){if(!o(l))return false;if(V69.lost&&!l.miss)return false;if(V69.unck&&l.chk&&Date.now()-l.chk<30*864e5)return false;if(V69.fav&&!(+l.rate>=4))return false;return true}})();
(function(){const o=leF0;leF0=function(){V69.lost=0;V69.unck=0;V69.fav=0;return o.apply(this,arguments)}})();
(function(){const o=v69FBar;v69FBar=function(){o.apply(this,arguments);const el=$('lqF');if(!el)return;const c=el.querySelector('.chips');if(!c)return;const n=liquids.filter(l=>l.miss&&!l.arch).length,u=liquids.filter(l=>!l.arch&&!(l.chk&&Date.now()-l.chk<30*864e5)).length,f=liquids.filter(l=>+l.rate>=4).length;
 c.insertAdjacentHTML('beforeend','<span class="chip'+(V69.fav?' on':'')+'" onclick="leF(\'fav\')">⭐ 4+ ('+f+')</span><span class="chip'+(V69.unck?' on':'')+'" onclick="leF(\'unck\')">🔍 Niet gecontroleerd ('+u+')</span>'+(n?'<span class="chip'+(V69.lost?' on':'')+'" onclick="leF(\'lost\')">❓ Mist ('+n+')</span>':''))}})();
/* snel beoordelen */
const RTAGS=['lekker','zoet','te zoet','te sterk','droge keel','flauw','chemisch','romig'];
function leRate(i,n){const l=liquids[i];if(!l)return;l.rate=(+l.rate===n)?0:n;if(!l.rate)delete l.rate;svLiq();renderLiquids()}
function leTagTog(i,t){const l=liquids[i];if(!l)return;const a=l.tags||(l.tags=[]),k=a.indexOf(t);if(k>=0)a.splice(k,1);else a.push(t);if(!a.length)delete l.tags;svLiq();renderLiquids()}
function leTagOpen(id){LT.tg=LT.tg===id?null:id;renderLiquids()}
(function(){const o=renderLiquids;renderLiquids=function(){const r=o.apply(this,arguments);try{const box=$('liqs');if(!box)return r;
 const t=$('leTools');if(t&&LT.open==='inv')t.insertAdjacentHTML('beforeend','');
 [...box.children].forEach(it=>{if(!it.classList||!it.classList.contains('it'))return;const mm=(it.innerHTML.match(/(?:updLiq|v69Upd)\((\d+),/)||[])[1];if(mm==null)return;const i=+mm,l=liquids[i];if(!l)return;
  const R=+l.rate||0,st=[1,2,3,4,5].map(n=>'<span onclick="leRate('+i+','+n+')" style="font-size:1.25rem;cursor:pointer;padding:0 2px;color:'+(n<=R?'#fbbf24':'var(--mu,#64748b)')+'">'+(n<=R?'★':'☆')+'</span>').join(''),open=LT.tg===l.id,tg=(l.tags||[]);
  let h='<div style="flex-basis:100%;margin-top:6px;display:flex;align-items:center;gap:6px;flex-wrap:wrap"><span>'+st+'</span><button class="b2 sm" onclick="leTagOpen('+l.id+')">'+(tg.length?'🏷️ '+esc(tg.join(', ')):'🏷️ Tags')+'</button></div>';
  if(open)h+='<div class="chips" style="flex-basis:100%;margin-top:6px">'+RTAGS.map(x=>'<span class="chip'+(tg.includes(x)?' on':'')+'" onclick="leTagTog('+i+',\''+x+'\')">'+x+'</span>').join('')+'</div>';
  const p=it.querySelector('#lePn');if(p)p.insertAdjacentHTML('beforebegin',h);else it.insertAdjacentHTML('beforeend',h)})}catch(e){}return r}})();
try{renderLiquids()}catch(e){}

/* ===== v7.8.0: etiket van liquid lezen, nicshots- en kloon-knop per liquid, snelkoppeling pod vervangen */
function lqApplyD(l,d){let ch=0;const M=gLqMissing(l),s=x=>String(x==null?'':x).trim();
 if(M.includes('brand')&&s(d.brand)){l.brand=s(d.brand).slice(0,60);ch++}
 if(M.includes('soort')){const v=s(d.soort);if(v==='ready'){l.ready=true;ch++}else if(v==='long'||v==='short'){l.kind=v;ch++}}
 if(M.includes('bottle')){const v=gClamp(d.bottle,1,1000);if(v>0){l.bottle=v;if(!l.meas)l.meas={cap:v};ch++}}
 if(M.includes('steep')){const v=gClamp(d.steep,0,120);if(v>0){l.steepDays=Math.round(v);ch++}}
 if(M.includes('desc')&&s(d.desc)){l.note='🤖 '+s(d.desc).slice(0,160);ch++}
 if(M.includes('vg')){const v=gClamp(d.vg,0,100);if(v!=null){l.vg=v;ch++}}
 if(M.includes('nic')){const v=gClamp(d.nic,0,50);if(v!=null){l.nic=v;ch++}}
 if(M.includes('nt')){const v=s(d.nt);if(v==='freebase'||v==='salts'){l.nt=v;ch++}}
 if(ch)l.ai=true;return ch}
async function lqLabel(){try{const j=await gText('Lees het etiket van deze e-liquid (kant-en-klaar, shortfill of longfill) op de foto. Geef JSON: {"merk":"...","naam":"productnaam","soort":"ready"|"short"|"long"|"mix"|null,"inhoud_ml":getal of null,"flesgrootte_ml":getal of null,"nicotine_mg_ml":getal of null,"vg_procent":getal of null,"nt":"freebase"|"salts"|null,"steep_dagen":getal of null,"notities":"korte smaakomschrijving of null"}. Laat velden weg of null die niet op de foto staan; verzin niets.',{json:true,photo:true,t:0});
 const nm=String(j.naam||'').trim();if(!nm)throw new Error('Geen productnaam gevonden op de foto.');
 const d={brand:j.merk,soort:j.soort,bottle:j.flesgrootte_ml||j.inhoud_ml,steep:j.steep_dagen,desc:j.notities,vg:j.vg_procent,nic:j.nicotine_mg_ml,nt:j.nt},br=String(j.merk||'').trim();
 let l=liquids.find(x=>akey(x.name)===akey(nm)&&(!x.brand||!br||akey(x.brand)===akey(br))),nw=false;
 if(!l){nw=true;const T=Date.now(),inh=gClamp(j.inhoud_ml,0,1000)||0;l={id:T,t:T,date:dqLoc(T),name:nm,ml:inh,nic:gClamp(j.nicotine_mg_ml,0,50)||0,vg:gClamp(j.vg_procent,0,100)||70,nt:j.nt==='salts'?'salts':'freebase',flavors:[],note:'',cpm:0,est:!inh?false:true};undoPush('Liquid toegevoegd');liquids.unshift(l)}
 else undoPush('Liquid aangevuld');
 const n=lqApplyD(l,d);if(nw&&(j.soort==='ready'&&!l.ready)){l.ready=true}
 l.ai=true;svLiq();LE.open=l.id;renderLiquids();renderBlend();toast(nw?'✅ "'+nm+'" toegevoegd. Controleer de gegevens hieronder.':'✅ '+n+' lege velden ingevuld bij "'+l.name+'". Controleer ze hieronder.')}catch(e){toast('⚠️ '+e.message)}}
function leShort(i){const l=liquids[i];if(!l)return;switchTab('correct');setTimeout(()=>{try{sfType(l.kind==='long'?'long':'short');$('sfName').value=l.name;$('sfC').value=+l.ml||+l.bottle||50;$('sfB').value=+l.bottle||Math.max(+l.ml||0,60);$('sfVg').value=+l.vg||70;if(+l.price>0)$('sfP').value=l.price;sfCalc();const o=$('sfOut');if(o)o.scrollIntoView({behavior:'smooth',block:'center'})}catch(e){toast('⚠️ '+e.message)}},250)}
function leClone(i){const l=liquids[i];if(!l)return;const w=[l.brand,l.name].filter(Boolean).join(' - ')+(l.note?': '+String(l.note).replace(/^🤖\s*/,''):'')+(+l.nic>=0?' ('+l.nic+' mg/ml, '+l.vg+'VG)':'');switchTab('suggest');setTimeout(()=>{gMode='clone';gModes();const t=$('gTxt');if(t)t.value=w;const c=$('gCard');if(c)c.scrollIntoView({behavior:'smooth',block:'start'});gGo()},250)}
(function(){const o=renderLiquids;renderLiquids=function(){const r=o.apply(this,arguments);try{const box=$('liqs');if(!box)return r;
 [...box.children].forEach(it=>{if(!it.classList||!it.classList.contains('it'))return;const mm=(it.innerHTML.match(/(?:updLiq|v69Upd)\((\d+),/)||[])[1];if(mm==null)return;const i=+mm,l=liquids[i];if(!l)return;
  const sf=l.kind==='short'||l.kind==='long',rd=l.ready||sf;if(!rd)return;
  const row='<div style="flex-basis:100%;display:flex;gap:6px;margin-top:6px">'+(sf?'<button class="b2 sm" style="flex:1" onclick="leShort('+i+')">🧮 Nicshots berekenen</button>':'')+'<button class="b2 sm" style="flex:1" onclick="leClone('+i+')">🧬 Namaken</button></div>';
  const p=it.querySelector('#lePn');if(p)p.insertAdjacentHTML('beforebegin',row);else it.insertAdjacentHTML('beforeend',row)})}catch(e){}return r}})();
/* snelkoppeling: pod vervangen */
function podSwapQuick(){try{const D=devs.filter(d=>d&&d.status!=='sold');switchTab('today');
 if(D.length===1){const d=D[0];setTimeout(()=>{if(confirm('Pod vervangen bij '+d.name+'?'))podSwap(d.id)},350)}
 else{toast('🔄 Tik op "Pod vervangen" bij je toestel');setTimeout(()=>{const c=$('podCard');if(c)c.scrollIntoView()},400)}}catch(e){toast('⚠️ '+e.message)}}
(function(){const o=natAct;natAct=function(a){if(a==='podswap'){switchTab('today');setTimeout(podSwapQuick,400);return}return o.apply(this,arguments)}})();
/* ===== v7.9.0: snelvul met ander liquid, hoeveelheid en favorieten ===== */
const QF={dev:null,liq:'',ml:''};
function qfFavs(){const c={};devs.forEach(d=>(d.fills||[]).forEach(f=>{if(f.lq)c[f.lq]=(c[f.lq]||0)+1}));
 return Object.keys(c).sort((a,b)=>c[b]-c[a]).map(id=>liq(id)).filter(l=>l&&!l.arch).slice(0,3)}
function qfFill(){const d=devOf(QF.dev);if(!d)return;const ml=parseFloat(String(QF.ml).replace(',','.'));
 if(QF.ml!==''&&!(ml>0&&ml<=50))return toast('⚠️ Geef een hoeveelheid tussen 0 en 50 ml');
 const oL=d.liq,oM=d.fillMl,had=Object.prototype.hasOwnProperty.call(d,'fillMl');
 try{if(QF.liq)d.liq=QF.liq;if(ml>0)d.fillMl=ml;pfAdd(d.id)}finally{d.liq=oL;if(had)d.fillMl=oM;else delete d.fillMl;store('vape_devs',devs)}
 qfClose()}
function qfPick(k,v){QF[k]=v;if(k==='dev'){QF.ml=''}qfDraw()}
function qfFavGo(id){QF.liq=String(id);qfFill()}
qfOpen=function(force){
 if(!devs.length){switchTab('today');return toast('Voeg eerst een toestel toe bij Pods en toestellen')}
 if(devs.length===1&&force!==true&&!lsNum('vape_qfask',0)){pfAdd(devs[0].id);return}
 qfClose();QF.dev=QF.dev&&devOf(QF.dev)?QF.dev:devs[0].id;QF.liq='';QF.ml='';
 const el=document.createElement('div');el.id='qfDlg';el.style.cssText='position:fixed;inset:0;background:rgba(0,0,0,.55);z-index:9999;display:flex;align-items:flex-end;justify-content:center';el.onclick=e=>{if(e.target===el)qfClose()};
 el.innerHTML='<div class="card" style="width:min(420px,100%);margin:0;border-radius:16px 16px 0 0;max-height:85vh;overflow:auto"><div class="ch"><span class="ct">💧 Opvullen</span></div><div id="qfBody"></div><button class="b2" style="width:100%;margin-top:8px" onclick="qfClose()">Sluiten</button></div>';document.body.appendChild(el);qfDraw()};
qfDraw=function(){const b=$('qfBody');if(!b)return;const d=devOf(QF.dev)||devs[0];if(!d)return;
 const def=d.liq?liq(d.liq):null,fav=qfFavs();
 const devSel=devs.length>1?`<div class="fg"><label>Toestel</label><select onchange="qfPick('dev',this.value)">${devs.map(x=>`<option value="${esc(x.id)}"${String(x.id)===String(d.id)?' selected':''}>${esc(x.name)}</option>`).join('')}</select></div>`:'';
 const opts=`<option value="">Flesje van toestel${def?': '+esc(def.name):' (geen gekozen)'}</option>`+liquids.filter(l=>!l.arch).map(l=>`<option value="${l.id}"${String(l.id)===String(QF.liq)?' selected':''}>${esc(l.name)}${+l.ml>0?' · '+fmtMl(+l.ml)+' ml':''}</option>`).join('');
 const n=pfSince(d,pfDay0()).length;
 b.innerHTML=devSel+(fav.length?`<div class="sub" style="margin:4px 0">⭐ Favorieten (1 tik = vullen)</div><div style="display:flex;flex-wrap:wrap;gap:6px;margin-bottom:8px">${fav.map(l=>`<button class="b2 sm" onclick="qfFavGo('${l.id}')">${esc(l.name)}</button>`).join('')}</div>`:'')+
 `<div class="fg"><label>Liquid</label><select onchange="qfPick('liq',this.value)">${opts}</select></div>
 <div class="fg"><label>Hoeveelheid (ml)</label><input type="number" min="0" max="50" step="0.1" inputmode="decimal" placeholder="${fmtMl(fillMl(d))}" value="${esc(QF.ml)}" oninput="QF.ml=this.value"></div>
 <button class="b1" style="width:100%" onclick="qfFill()">💧 ${esc(d.name)} vullen · vandaag ${n}×</button>
 <label style="display:flex;gap:8px;align-items:center;margin-top:8px;font-size:.8rem"><input type="checkbox" class="cbx" ${lsNum('vape_qfask',0)?'checked':''} onchange="store('vape_qfask',this.checked?1:0)"> Bij één toestel altijd eerst dit scherm tonen (anders vult 1 tik direct; lang drukken op 💧 opent dit scherm)</label>`};
(function(){const h=$('qf');if(!h)return;let t=null,long=false;
 const st=()=>{long=false;t=setTimeout(()=>{long=true;qfOpen(true)},550)},en=()=>{clearTimeout(t)};
 h.addEventListener('touchstart',st,{passive:true});h.addEventListener('touchend',en);h.addEventListener('touchmove',en);h.addEventListener('touchcancel',en);
 h.addEventListener('contextmenu',e=>{e.preventDefault();qfOpen(true)});
 h.addEventListener('click',e=>{if(long){e.stopImmediatePropagation();e.preventDefault();long=false}},true)})();
/* zoeken in grote lijsten: korte vertraging, kleine lijsten blijven direct */
let _lqT=null;function lqDeb(){clearTimeout(_lqT);if(liquids.length<150)return renderLiquids();_lqT=setTimeout(renderLiquids,180)}
/* ===== v8.0.0: meer tabs (Meer-menu met vaste favorieten) en resterende ml op de pod-tegel ===== */
const NAVALL=[['today','📅','Vandaag'],['calc','🧪','Mixen'],['saved','📖','Recepten'],['label','🏷️','Etiketten'],['inv','📦','Voorraad'],['gear','🧰','Materiaal'],['liq','🍶','Liquids'],['steep','⏳','Steep'],['insights','💡','Inzichten'],['dash','📊','Stats'],['rep','🖨️','Rapport']];
const NAVDEF=['today','calc','inv','liq'];
function navPins(){let p=load('vape_navpin',NAVDEF);if(!Array.isArray(p))p=NAVDEF;p=p.filter(x=>NAVALL.some(t=>t[0]===x));return p.length?p.slice(0,4):NAVDEF}
function navActive(){const pane=((document.querySelector('.pane.on')||{}).id||'').slice(4),g=GRP[pane];if(!pane||pane==='bkp')return null;
 let hit=NAVALL.find(t=>{const a=TAB_ALIAS[t[0]];return a&&a[0]===pane&&a[1]===g});
 if(!hit)hit=NAVALL.find(t=>!TAB_ALIAS[t[0]]&&t[0]===pane);
 if(!hit)hit=NAVALL.find(t=>{const a=TAB_ALIAS[t[0]];return a&&a[0]===pane});
 return hit?hit[0]:null}
function navDraw(){const p=navPins(),act=navActive(),el=$('nav');if(!el)return;
 el.innerHTML=p.map(id=>{const t=NAVALL.find(x=>x[0]===id);return`<button data-tab="${t[0]}" class="${t[0]===act?'on':''}"><i>${t[1]}</i>${t[2]}</button>`}).join('')+
 `<button data-tab="more" class="${act&&!p.includes(act)?'on':''}" aria-label="Meer tabs"><i>☰</i>Meer</button>`}
function navSync(){navDraw()}
function navClose(){const e=$('nvDlg');if(e)e.remove()}
function navMore(){navClose();const el=document.createElement('div');el.id='nvDlg';el.style.cssText='position:fixed;inset:0;background:rgba(0,0,0,.55);z-index:9999;display:flex;align-items:flex-end;justify-content:center';el.onclick=e=>{if(e.target===el)navClose()};
 el.innerHTML='<div class="card" style="width:min(460px,100%);margin:0;border-radius:16px 16px 0 0;max-height:85vh;overflow:auto"><div class="ch"><span class="ct">☰ Alle tabs</span></div><div class="sub" style="margin-bottom:8px">Tik op een tab om te openen. Met ⭐ kies je tot 4 vaste tabs onderaan.</div><div id="nvBody" style="display:grid;grid-template-columns:1fr 1fr;gap:8px"></div><button class="b2" style="width:100%;margin-top:10px" onclick="navClose()">Sluiten</button></div>';document.body.appendChild(el);navList()}
function navList(){const b=$('nvBody');if(!b)return;const p=navPins(),act=navActive();
 b.innerHTML=NAVALL.map(([id,i,l])=>`<div style="display:flex;gap:4px"><button class="${id===act?'b1':'b2'}" style="flex:1;text-align:left" onclick="navGo('${id}')">${i} ${l}</button><button class="b2 sm" aria-label="${p.includes(id)?'Los maken':'Vastzetten'}" onclick="navPin('${id}')">${p.includes(id)?'⭐':'☆'}</button></div>`).join('')}
function navGo(id){navClose();switchTab(id,1)}
function navPin(id){let p=navPins();if(p.includes(id)){if(p.length<=1)return toast('Minstens 1 vaste tab');p=p.filter(x=>x!==id)}else{p.push(id);if(p.length>4)p=p.slice(-4)}store('vape_navpin',p);navDraw();navList()}
$('nav').onclick=e=>{const b=e.target.closest('button');if(!b)return;if(b.dataset.tab==='more')navMore();else switchTab(b.dataset.tab,1)};
(function(){const a=switchTab;switchTab=function(){const r=a.apply(this,arguments);try{navSync()}catch{}return r};
 const g=grpSet;grpSet=function(){const r=g.apply(this,arguments);try{navSync()}catch{}return r}})();
navDraw();
/* pod-tegel: resterende ml van de gekozen liquid */
function bnPodLeft(){const el=$('bnBody');if(!el)return;el.querySelectorAll('.bnt').forEach(t=>{const k=t.querySelector('.k');if(!k)return;const d=devs.find(x=>k.textContent==='🔧 '+x.name);if(!d)return;const l=d.liq?liq(d.liq):null;if(!l)return;
 const s=document.createElement('div');s.className='s';s.textContent='🍶 '+l.name+': nog '+fmtMl(+l.ml||0)+' ml';t.appendChild(s)})}
(function(){const o=bnRender;bnRender=function(){const r=o.apply(this,arguments);try{bnPodLeft()}catch{}return r}})();
/* ===== v8.1.0: receptversies, restantenmodus, prijsgeschiedenis, houdbaarheid, aroma-combinaties, afronding ===== */
const dNL=t=>new Date(t).toLocaleDateString('nl-BE',{day:'numeric',month:'short',year:'numeric'});
/* --- 36: receptversies --- */
let VR=-1;const VF=['targetMl','targetNic','targetVg','nicType','flavors','blend','nb2','dev','watt'];
function verSnap(r){const s={t:Date.now(),note:r.vnote||''};VF.forEach(k=>{if(r[k]!==undefined)s[k]=structuredClone(r[k])});return s}
const verKey=a=>JSON.stringify([+a.targetMl||0,+a.targetNic||0,+a.targetVg||0,a.nicType||'',(a.flavors||[]).filter(f=>f.name&&+f.pct>0).map(f=>[String(f.name).toLowerCase(),+f.pct]).sort()]);
function verDiff(o,c){const m=new Map(),L=[];(o.flavors||[]).forEach(f=>m.set(String(f.name).toLowerCase(),[f.name,+f.pct,0]));
 (c.flavors||[]).forEach(f=>{const k=String(f.name).toLowerCase(),e=m.get(k);if(e)e[2]=+f.pct;else m.set(k,[f.name,0,+f.pct])});
 m.forEach(([n,a,b])=>{if(a===b)return;L.push(a===0?'+'+n+' '+b+'%':b===0?'−'+n:n+' '+a+'→'+b+'%')});
 if(+o.targetNic!==+c.targetNic)L.push(o.targetNic+'→'+c.targetNic+' mg');if(+o.targetVg!==+c.targetVg)L.push('VG '+o.targetVg+'→'+c.targetVg);
 return L.length?L.slice(0,6).join(' · ')+(L.length>6?' …':''):'zelfde samenstelling'}
function saveRecipeV(){const r={...curRecipe(),...(recMeta||{})};const j=saved.findIndex(x=>String(x.name).trim().toLowerCase()===String(r.name).trim().toLowerCase());
 if(j<0)return saveRecipe();const ex=saved[j];
 if(verKey(ex)===verKey(r))return toast('ℹ️ Dit recept staat al zo opgeslagen');
 if(!confirm('"'+ex.name+'" bestaat al.\n\nOK = bewaar als nieuwe versie (de vorige blijft terug te vinden onder 🕘).\nAnnuleren = apart recept opslaan.'))return saveRecipe();
 (ex.ver=ex.ver||[]).push(verSnap(ex));ex.ver=ex.ver.slice(-20);VF.forEach(k=>{if(r[k]!==undefined)ex[k]=structuredClone(r[k]);else delete ex[k]});ex.vnote='';
 store('vape_saved_recipes',saved);VR=j;renderSaved();toast('🕘 Nieuwe versie van "'+ex.name+'" (v'+(ex.ver.length+1)+')')}
function verNote(i,k,v){const r=saved[i];if(!r)return;if(k<0)r.vnote=v;else if(r.ver&&r.ver[k])r.ver[k].note=v;store('vape_saved_recipes',saved)}
function verLoad(i,k){const r=saved[i],s=r&&r.ver&&r.ver[k];if(!s)return;applyR(Object.assign({},r,s,{name:r.name}))}
function verRestore(i,k){const r=saved[i],s=r&&r.ver&&r.ver[k];if(!s)return;undoPush('Recept: versie hersteld');const cur=verSnap(r);VF.forEach(f=>{if(s[f]!==undefined)r[f]=structuredClone(s[f]);else delete r[f]});r.vnote=s.note||'';r.ver.splice(k,1);r.ver.push(cur);store('vape_saved_recipes',saved);renderSaved();toast('↩️ Versie teruggezet; de vorige is bewaard')}
function verPanel(r,i){const n=r.ver.length;return`<div class="it" style="display:block"><div class="sub" style="margin-bottom:6px">🕘 Versies van <b>${esc(r.name)}</b> · huidige = v${n+1}</div><div class="fg"><label>Notitie bij huidige versie</label><input value="${esc(r.vnote||'')}" placeholder="bv. te zoet, meer room" onchange="verNote(${i},-1,this.value)"></div>`+
 r.ver.map((s,k)=>[s,k]).reverse().map(([s,k])=>`<div class="rr" style="flex-wrap:wrap;gap:6px"><span style="flex:1;min-width:150px"><b>v${k+1}</b> · ${dNL(s.t)}<div class="sub">${esc(verDiff(s,r))}</div><input style="margin-top:4px" value="${esc(s.note||'')}" placeholder="notitie" onchange="verNote(${i},${k},this.value)"></span><span style="display:flex;gap:5px"><button class="b2 sm" onclick="verLoad(${i},${k})">Laden</button><button class="b2 sm" onclick="verRestore(${i},${k})" title="Terugzetten">↩️</button></span></div>`).join('')+`</div>`}
function verDecorate(){const c=$('saved');if(!c)return;[...c.children].forEach(el=>{if(!el.classList||!el.classList.contains('it')||el.dataset.vd)return;const m=(el.innerHTML.match(/loadSaved\((\d+)\)/)||[])[1];if(m==null)return;const i=+m,r=saved[i];if(!r||!(r.ver||[]).length)return;el.dataset.vd=1;
 const row=el.querySelector('div[style*="display:flex;gap:5px"]');if(row)row.insertAdjacentHTML('afterbegin',`<button class="b2 sm" onclick="VR=VR===${i}?-1:${i};renderSaved()" title="Versies">🕘 ${r.ver.length+1}</button>`);
 if(VR===i)el.insertAdjacentHTML('afterend',verPanel(r,i))})}
/* --- 39: restantenmodus --- */
function remList(){const out=[];const add=(r,k,i)=>{const fl=(r.flavors||[]).filter(f=>f.name&&+f.pct>0);if(!fl.length)return;const miss=fl.filter(f=>{const L=findInv(f.name);return !L||!(+L.ml>0)}).map(f=>f.name);out.push({r,k,i,miss,mx:miss.length?0:(maxBatch(fl)||0)})};
 saved.forEach((r,i)=>add(r,'s',i));presets.forEach((r,i)=>add(r,'p',i));return out}
function remRender(){const b=$('remBody');if(!b)return;const L=remList(),can=L.filter(x=>!x.miss.length&&x.mx>=5).sort((a,c)=>(!!c.r.fav-!!a.r.fav)||c.mx-a.mx).slice(0,8),
 near=L.filter(x=>x.miss.length===1).sort((a,c)=>(!!c.r.fav-!!a.r.fav)).slice(0,6);
 const go=x=>x.k==='s'?`loadSaved(${x.i})`:`loadPreset(${x.i})`;
 if(!inventory.length){b.innerHTML='<p class="note">Vul eerst je aroma\'s in bij Voorraad.</p>';return}
 b.innerHTML=(can.length?can.map(x=>`<div class="rr"><span>${x.r.fav?'⭐ ':''}${esc(x.r.name)}<div class="sub">${x.r.targetVg}VG · ${x.r.targetNic}mg · ${x.r.flavors.length} aroma's</div></div><span><b>tot ${x.mx} ml</b> <button class="b2 sm" onclick="${go(x)}">Laden</button></span></div>`).join(''):'<p class="note">Geen enkel recept is volledig te mixen met je voorraad (minstens 5 ml).</p>')+
 (near.length?`<div class="sub" style="margin:10px 0 4px">🛒 Bijna: 1 aroma ontbreekt of is op</div>`+near.map(x=>`<div class="rr"><span>${esc(x.r.name)}<div class="sub">mist: ${esc(x.miss[0])}</div></span><button class="b2 sm" onclick="${go(x)}">Laden</button></div>`).join(''):'')}
function remInit(){if($('remCard'))return;const q=$('q');const host=q&&q.closest('.card');if(!host)return;const c=document.createElement('div');c.className='card';c.id='remCard';c.innerHTML='<div class="ch"><span class="ct">♻️ Wat kan ik nu mixen?</span></div><div id="remBody"></div>';host.parentNode.insertBefore(c,host)}
/* --- 40 + 41: prijsgeschiedenis en houdbaarheid (Voorraad > Aroma's) --- */
function phList(it){const o=[];(it.fl||[]).forEach(b=>{if(+b.price>0&&+b.size>0)o.push({t:+b.buy||+b.id||0,ppm:b.price/b.size,size:b.size,price:b.price})});
 if(!o.length&&+it.price>0&&+it.size>0)o.push({t:+it.buy||0,ppm:it.price/it.size,size:it.size,price:it.price});return o.sort((a,b)=>a.t-b.t)}
let PHI='';
function prRender(){const b=$('prBody');if(!b)return;const its=inventory.filter(i=>phList(i).length);
 if(!its.length){b.innerHTML='<p class="note">Nog geen prijzen. Vul bij een aroma de prijs en inhoud van een fles in; per gekochte fles komt er een regel bij.</p>';return}
 if(!its.some(i=>String(i.id)===String(PHI)))PHI=String(its[0].id);const it=its.find(i=>String(i.id)===String(PHI)),h=phList(it),min=Math.min(...h.map(x=>x.ppm));
 b.innerHTML=`<div class="fg"><label>Aroma</label><select onchange="PHI=this.value;prRender()">${its.map(i=>`<option value="${i.id}"${String(i.id)===PHI?' selected':''}>${esc(i.name)} (${phList(i).length})</option>`).join('')}</select></div>`+
 h.map((x,k)=>{const d=k?(x.ppm-h[k-1].ppm)/h[k-1].ppm*100:null;return`<div class="rr"><span>${x.t>1e11?dNL(x.t):'–'} <span class="sub">${x.size} ml · €${(+x.price).toFixed(2).replace('.',',')}</span></span><span>€${x.ppm.toFixed(3).replace('.',',')}/ml ${d==null?'':`<span class="bg ${d>2?'bw':'bk'}">${d>0?'▲ +':d<0?'▼ ':'= '}${Math.abs(d).toFixed(0)}%</span>`}${x.ppm===min&&h.length>1?' 🏆':''}</span></div>`}).join('')}
function exDays(it){if(!it.exp)return null;const t=new Date(it.exp+'T12:00:00').getTime();return isNaN(t)?null:Math.ceil((t-Date.now())/864e5)}
let EXI='';
function exRender(){const b=$('exBody');if(!b)return;const list=inventory.filter(i=>exDays(i)!=null).sort((a,c)=>exDays(a)-exDays(c));
 if(!inventory.length){b.innerHTML='<p class="note">Geen aroma\'s.</p>';return}
 if(!inventory.some(i=>String(i.id)===String(EXI)))EXI=String(inventory[0].id);const cur=inventory.find(i=>String(i.id)===String(EXI));
 b.innerHTML=`<div class="g2"><div class="fg"><label>Aroma</label><select onchange="EXI=this.value;exRender()">${inventory.map(i=>`<option value="${i.id}"${String(i.id)===EXI?' selected':''}>${esc(i.name)}</option>`).join('')}</select></div><div class="fg"><label>Houdbaar tot</label><input type="date" id="exD" value="${esc(cur.exp||'')}"></div></div><div class="g2"><button class="b2" onclick="exSave()">💾 Bewaren</button><button class="b2" onclick="exSave(1)">Wissen</button></div>`+
 (list.length?`<div class="sub" style="margin:10px 0 4px">⏳ Eerst gebruiken</div>`+list.slice(0,12).map(i=>{const d=exDays(i);return`<div class="rr"><span>${esc(i.name)}<div class="sub">${new Date(i.exp+'T12:00:00').toLocaleDateString('nl-BE')} · ${+i.ml>0?fmtMl(+i.ml)+' ml over':'leeg'}</div></span><span class="bg ${d<=0?'bw':d<=60?'bw':'bk'}">${d<0?'verlopen ('+(-d)+' d)':d===0?'vandaag':d+' dagen'}</span></div>`}).join(''):'<p class="note">Nog geen houdbaarheidsdata. Kies een aroma en een datum.</p>')}
function exSave(clear){const it=inventory.find(i=>String(i.id)===String(EXI));if(!it)return;const v=($('exD')||{}).value;if(clear||!v)delete it.exp;else it.exp=v;store('vape_inv_master',inventory);exRender();toast(clear||!v?'Datum gewist':'✅ Houdbaarheid bewaard')}
function invCardsInit(){const h=$('sec-g-inv-aroma');if(!h)return;if(!$('prCard')){const a=document.createElement('div');a.className='card';a.id='prCard';a.innerHTML='<div class="ch"><span class="ct">💶 Prijsgeschiedenis per aroma</span></div><div id="prBody"></div>';h.appendChild(a)}
 if(!$('exCard')){const a=document.createElement('div');a.className='card';a.id='exCard';a.innerHTML='<div class="ch"><span class="ct">⏳ Houdbaarheid</span></div><div id="exBody"></div>';h.appendChild(a)}}
/* --- 49: aroma-combinaties --- */
function cmbPairs(cur){const names=new Set(cur.map(n=>n.toLowerCase())),cnt=new Map(),pct=new Map();
 const feed=fl=>{const ns=(fl||[]).filter(f=>f.name&&+f.pct>0);if(!ns.some(f=>names.has(String(f.name).toLowerCase())))return;ns.forEach(f=>{const k=String(f.name).toLowerCase();if(names.has(k))return;cnt.set(k,(cnt.get(k)||0)+1);(pct.get(k)||pct.set(k,[]).get(k)).push(+f.pct);if(!cnt.has('n:'+k))cnt.set('n:'+k,f.name)})};
 saved.forEach(r=>feed(r.flavors));liquids.forEach(l=>feed(l.flavors));
 return[...cnt.keys()].filter(k=>!k.startsWith('n:')).map(k=>({name:cnt.get('n:'+k),n:cnt.get(k),pct:Math.round(pct.get(k).reduce((a,b)=>a+b,0)/pct.get(k).length*2)/2||1})).sort((a,b)=>b.n-a.n).slice(0,5)}
function cmbRender(){const el=$('cmbBox');if(!el)return;const cur=flavors.filter(f=>f.name&&f.name.trim()).map(f=>f.name.trim());if(!cur.length){el.innerHTML='';return}
 const p=cmbPairs(cur);el.innerHTML=p.length?`<div class="sub" style="margin:6px 0 4px">🔗 Combineer je vaak met (tik om toe te voegen)</div><div class="chips">${p.map((x,i)=>`<span class="chip" onclick="cmbAdd(${i})">${esc(x.name)} · ${x.n}×</span>`).join('')}</div>`:''}
function cmbAdd(i){const cur=flavors.filter(f=>f.name&&f.name.trim()).map(f=>f.name.trim()),p=cmbPairs(cur)[i];if(!p)return;flavors.push({name:p.name,pct:p.pct});renderFlavors();calculate()}
function cmbInit(){if($('cmbBox'))return;const f=$('flavors');if(!f)return;const d=document.createElement('div');d.id='cmbBox';f.insertAdjacentElement('afterend',d)}
/* --- 50: afronden bij schalen --- */
function scStep(v){store('vape_scstep',v);renderSaved()}
function scRoundHTML(r){const ml=scMl||0;if(ml<=0)return'';const st=lsNum('vape_scstep',0.1)||0.1,fl=(r.flavors||[]).filter(f=>f.name&&+f.pct>0);if(!fl.length)return'';
 let tot=0,warn=0;const rows=fl.map(f=>{const raw=ml*f.pct/100,rd=Math.round(raw/st)*st,pc=rd/ml*100,dev=raw>0?Math.abs(rd-raw)/raw*100:0;tot+=rd;if(rd===0||dev>10)warn++;
  return`<div class="rr"><span>${esc(f.name)} <span class="sub">${f.pct}%</span></span><span class="rv">${rd.toFixed(2)} ml <span class="sub">(${pc.toFixed(2)}%)</span>${rd===0?' ⚠️':dev>10?' ⚠️':''}</span></div>`}).join('');
 return`<div class="sub" style="margin:10px 0 4px">📏 Afgerond op wat je kunt afmeten</div><div class="chips" style="margin-bottom:6px">${[[0.05,'0,05 ml (druppel)'],[0.1,'0,1 ml'],[0.5,'0,5 ml'],[1,'1 ml']].map(([v,l])=>`<span class="chip${st===v?' on':''}" onclick="scStep(${v})">${l}</span>`).join('')}</div>${rows}<div class="sub">Totaal aroma: ${tot.toFixed(2)} ml${warn?' · ⚠️ '+warn+' aroma(\'s) wijken sterk af of vallen op 0, kies een kleinere stap':''}</div>`}
/* koppelen */
(function(){const a=scaleBody;scaleBody=function(r){let h=a.apply(this,arguments);try{h+=scRoundHTML(r)}catch{}return h};
 const b=renderSaved;renderSaved=function(){const x=b.apply(this,arguments);try{verDecorate();remInit();remRender()}catch{}return x};
 const c=renderInventory;renderInventory=function(){const x=c.apply(this,arguments);try{invCardsInit();prRender();exRender()}catch{}return x};
 const d=renderFlavors;renderFlavors=function(){const x=d.apply(this,arguments);try{cmbInit();cmbRender()}catch{}return x}})();
try{remInit();remRender();invCardsInit();prRender();exRender();cmbInit();cmbRender()}catch{}
/* ===== v8.2.0: scrollbare tabbalk met aanpasbare volgorde ===== */
const NAVDEFO=NAVALL.map(t=>t[0]);
(function(){const s=document.createElement('style');s.textContent='nav{overflow-x:auto;overflow-y:hidden;scrollbar-width:none;justify-content:flex-start;-webkit-overflow-scrolling:touch}nav::-webkit-scrollbar{display:none}nav button{flex:0 0 auto;min-width:64px;padding:7px 9px}'+
 'nav.fl{-webkit-mask-image:linear-gradient(90deg,transparent 0,#000 20px);mask-image:linear-gradient(90deg,transparent 0,#000 20px)}nav.fr{-webkit-mask-image:linear-gradient(90deg,#000 calc(100% - 20px),transparent 100%);mask-image:linear-gradient(90deg,#000 calc(100% - 20px),transparent 100%)}nav.fl.fr{-webkit-mask-image:linear-gradient(90deg,transparent 0,#000 20px,#000 calc(100% - 20px),transparent 100%);mask-image:linear-gradient(90deg,transparent 0,#000 20px,#000 calc(100% - 20px),transparent 100%)}';document.head.appendChild(s)})();
function navOrder(){let o=load('vape_navord',null);if(!Array.isArray(o)){const p=navPins();o=[...p,...NAVDEFO.filter(x=>!p.includes(x))]}
 o=o.filter((x,i)=>NAVDEFO.includes(x)&&o.indexOf(x)===i);NAVDEFO.forEach(x=>{if(!o.includes(x))o.push(x)});return o}
function navEdge(){const el=$('nav');if(!el)return;el.classList.toggle('fl',el.scrollLeft>4);el.classList.toggle('fr',el.scrollLeft+el.clientWidth<el.scrollWidth-4)}
navDraw=function(){const el=$('nav');if(!el)return;const o=navOrder(),act=navActive();
 el.innerHTML=o.map(id=>{const t=NAVALL.find(x=>x[0]===id);return`<button data-tab="${id}" class="${id===act?'on':''}"><i>${t[1]}</i>${t[2]}</button>`}).join('')+`<button data-tab="more" aria-label="Volgorde beheren"><i>☰</i>Volgorde</button>`;
 const b=el.querySelector('button.on');if(b)el.scrollLeft=Math.max(0,b.offsetLeft-(el.clientWidth-b.offsetWidth)/2);navEdge()};
$('nav').addEventListener('scroll',navEdge,{passive:true});
function navSave(o){store('vape_navord',o);navDraw();navList()}
function navMove(id,d){const o=navOrder(),i=o.indexOf(id),j=i+d;if(i<0||j<0||j>=o.length)return;[o[i],o[j]]=[o[j],o[i]];navSave(o)}
function navFront(id){const o=navOrder().filter(x=>x!==id);o.unshift(id);navSave(o)}
function navReset(){try{localStorage.removeItem('vape_navord');localStorage.removeItem('vape_navpin')}catch{}navDraw();navList();toast('↺ Standaardvolgorde')}
navList=function(){const b=$('nvBody');if(!b)return;const o=navOrder(),act=navActive();b.style.display='block';
 b.innerHTML=o.map((id,k)=>{const t=NAVALL.find(x=>x[0]===id);return`<div style="display:flex;gap:4px;margin-bottom:6px"><button class="${id===act?'b1':'b2'}" style="flex:1;text-align:left" onclick="navGo('${id}')">${t[1]} ${t[2]}</button><button class="b2 sm" ${k?'':'disabled'} onclick="navMove('${id}',-1)" aria-label="Omhoog">⬆️</button><button class="b2 sm" ${k<o.length-1?'':'disabled'} onclick="navMove('${id}',1)" aria-label="Omlaag">⬇️</button></div>`}).join('')+`<button class="b2" style="width:100%;margin-top:4px" onclick="navReset()">↺ Standaardvolgorde</button>`};
navMore=function(){navClose();const el=document.createElement('div');el.id='nvDlg';el.style.cssText='position:fixed;inset:0;background:rgba(0,0,0,.55);z-index:9999;display:flex;align-items:flex-end;justify-content:center';el.onclick=e=>{if(e.target===el)navClose()};
 el.innerHTML='<div class="card" style="width:min(460px,100%);margin:0;border-radius:16px 16px 0 0;max-height:85vh;overflow:auto"><div class="ch"><span class="ct">☰ Volgorde van de tabs</span></div><div class="sub" style="margin-bottom:8px">Tik op een tab om te openen. Met ⬆️ en ⬇️ verplaats je hem. Lang drukken op een tab in de balk kan ook.</div><div id="nvBody"></div><button class="b2" style="width:100%;margin-top:10px" onclick="navClose()">Sluiten</button></div>';document.body.appendChild(el);navList()};
function navMenu(id){const t=NAVALL.find(x=>x[0]===id);if(!t)return;navClose();const el=document.createElement('div');el.id='nvDlg';el.style.cssText='position:fixed;inset:0;background:rgba(0,0,0,.55);z-index:9999;display:flex;align-items:flex-end;justify-content:center';el.onclick=e=>{if(e.target===el)navClose()};
 el.innerHTML=`<div class="card" style="width:min(420px,100%);margin:0;border-radius:16px 16px 0 0"><div class="ch"><span class="ct">${t[1]} ${esc(t[2])}</span></div><button class="b2" style="width:100%;margin-bottom:6px" onclick="navFront('${id}');navClose()">⏮ Naar voren</button><button class="b2" style="width:100%;margin-bottom:6px" onclick="navMove('${id}',-1);navClose()">◀ Eén plek naar links</button><button class="b2" style="width:100%;margin-bottom:6px" onclick="navMove('${id}',1);navClose()">▶ Eén plek naar rechts</button><button class="b2" style="width:100%;margin-bottom:6px" onclick="navReset();navClose()">↺ Standaardvolgorde</button><button class="b2" style="width:100%" onclick="navClose()">Sluiten</button></div>`;document.body.appendChild(el)}
(function(){const el=$('nav');let t=null,fired=false;
 el.addEventListener('touchstart',e=>{const b=e.target.closest('button');if(!b||b.dataset.tab==='more')return;fired=false;const id=b.dataset.tab;t=setTimeout(()=>{fired=true;navMenu(id)},550)},{passive:true});
 ['touchend','touchmove','touchcancel'].forEach(n=>el.addEventListener(n,()=>clearTimeout(t),{passive:true}));
 el.addEventListener('contextmenu',e=>{const b=e.target.closest('button');if(!b||b.dataset.tab==='more')return;e.preventDefault();navMenu(b.dataset.tab)});
 el.addEventListener('click',e=>{if(fired){e.stopImmediatePropagation();e.preventDefault();fired=false}},true)})();
navDraw();
/* ===== v8.3.0: duidelijke foutmeldingen, compacte weergave, alles in-/uitklappen, voorkeuren per lijst ===== */
/* 86: foutmeldingen in gewone taal (toast roept humErr aan) */
function humErr(m){try{
 if(typeof m!=='string'||!/^(❌|⚠️)/.test(m))return m;
 const T=[[/Failed to fetch|NetworkError|Load failed|network|ERR_/i,'geen internetverbinding'],[/QuotaExceeded|quota/i,'de opslag is vol'],[/NotAllowed|Permission|denied/i,'toestemming geweigerd'],[/Abort|cancel/i,'geannuleerd'],[/SyntaxError|JSON|Unexpected token/i,'het bestand is geen geldige back-up of tekst'],[/timeout|timed out/i,'het duurde te lang']];
 let o=m;const i=o.indexOf(': ');if(i>0&&/mislukt|Gemini|Agenda|Overhang/.test(o.slice(0,i+1))){const d=o.slice(i+2);const h=T.find(([re])=>re.test(d));if(h)o=o.slice(0,i+2)+h[1]}
 const H=[[/Afdrukken mislukt|Printen is hier niet beschikbaar/,'Download de afbeelding (PNG) en print die op 100%.'],[/Synchroniseren mislukt|Ophalen mislukt|Meldingen aanzetten mislukt/,'Controleer je internetverbinding en probeer het opnieuw.'],[/Agenda/,'Controleer of je de toestemming voor je agenda hebt gegeven.'],[/Scannen mislukt|Foto lezen mislukt|Foto kon niet gelezen/,'Maak de foto scherper en met meer licht, of voer het handmatig in.'],[/PDF maken mislukt|Afbeelding maken mislukt/,'Probeer het opnieuw. Lukt het niet, herstart dan de app.'],[/Back-up mislukt|Delen mislukt|Map kiezen mislukt/,'Geef de app toestemming voor opslag of delen, of kies een andere plek.'],[/Kopiëren mislukt/,'Selecteer de tekst en kopieer hem zelf.'],[/Opslaan lukt hier niet/,'Maak een back-up en ruim oude gegevens op.'],[/Terugzetten mislukt/,'Kies een andere back-up.'],[/geen geldige JSON|Ongeldig JSON|geen geldig back-up|geen back-up van E-Liquid Lab|Ongeldige deelcode|Bestand lezen mislukt/,'Kies een bestand dat je eerder uit deze app hebt geëxporteerd.'],[/^❌ Gemini/,'Controleer je internet en je API-sleutel, of gebruik "Via Gemini" met kopiëren en plakken.']];
 const h=H.find(([re])=>re.test(o));if(h&&!o.includes(h[1])&&o.length<110)o=o.replace(/[.\s]+$/,'')+'. '+h[1];return o}catch{return m}}
/* 87: compacte weergave */
(function(){const s=document.createElement('style');s.textContent='body.cmp .it{padding:6px 8px}body.cmp #liqs .it .sub,body.cmp #saved .it .sub,body.cmp #inv .it .sub{display:none}.dnc{display:flex;gap:6px;align-items:center;margin:0 0 8px}.dnc .chip{padding:3px 10px}';document.head.appendChild(s)})();
function dnGet(){return lsNum('vape_dens',0)?1:0}
function dnApply(){document.body.classList.toggle('cmp',!!dnGet());document.querySelectorAll('.dnc .chip').forEach(c=>c.classList.toggle('on',(+c.dataset.v)===dnGet()))}
function dnSet(v){store('vape_dens',v?1:0);dnApply()}
function dnChips(){return'<div class="dnc"><span class="sub">Weergave:</span><span class="chip" data-v="0" onclick="dnSet(0)">Ruim</span><span class="chip" data-v="1" onclick="dnSet(1)">Compact</span></div>'}
function dnInit(){[['lq','beforebegin'],['q','beforebegin']].forEach(([id,pos])=>{const e=$(id);if(e&&!e.parentNode.querySelector('.dnc'))e.insertAdjacentHTML(pos,dnChips())});
 if(!$('v83Dens')){const a=$('syCard');if(a)a.insertAdjacentHTML('beforebegin','<div class="card" id="v83Dens"><div class="ch"><span class="ct">🖼️ Weergave van lijsten</span></div>'+dnChips()+'<p class="note" style="margin:0">Compact toont kleinere rijen en verbergt de tweede regel in Liquids, Recepten en Aroma\'s.</p></div>')}
 dnApply()}
/* 88: alles in- of uitklappen per tab */
function clAll(p){const pane=$('tab-'+p);if(!pane)return;const cards=[...pane.querySelectorAll('.grp:not(.off) .card')];if(!cards.length)return;const close=cards.some(c=>!c.classList.contains('cl'));
 cards.forEach(c=>{c.classList.toggle('cl',close);const k=clKey(c);if(close)CL.add(k);else CL.delete(k)});try{store('vape_cardcl',[...CL])}catch{}toast(close?'▸ Alles ingeklapt':'▾ Alles uitgeklapt')}
function clInit(){['calc','saved','inv','liq','today','insights'].forEach(p=>{const pane=$('tab-'+p);if(pane&&!pane.querySelector(':scope>.clrow'))pane.insertAdjacentHTML('afterbegin',`<div class="clrow" style="display:flex;justify-content:flex-end;margin:0 0 6px;grid-column:1/-1"><button class="b2 sm" onclick="clAll('${p}')">⇕ Alles in-/uitklappen</button></div>`)})}
/* 89: sortering en filters per lijst onthouden */
const LP=(function(){try{const o=JSON.parse(localStorage.getItem('vape_listpref'));return o&&typeof o==='object'?o:{}}catch{return{}}})();
function lpSave(k,v){LP[k]=v;try{store('vape_listpref',LP)}catch{}}
(function(){const a=savedSortInit;savedSortInit=function(){a.apply(this,arguments);const s=$('savedSort');if(s&&!s.dataset.lp){s.dataset.lp=1;if(LP.savedSort&&[...s.options].some(o=>o.value===LP.savedSort))s.value=LP.savedSort;s.addEventListener('change',()=>lpSave('savedSort',s.value))}};
 const b=setInvFilter;setInvFilter=function(v){const r=b.apply(this,arguments);lpSave('invFilter',v);return r};
 const c=setKind;setKind=function(k){const r=c.apply(this,arguments);lpSave('invKind',k);return r}})();
try{const okF=['all','out','min','low5','low15','ok'],okK=(kindChips().match(/setKind\('([^']*)'\)/g)||[]).map(x=>x.slice(9,-2));
 if(okF.includes(LP.invFilter))invFilter=LP.invFilter;if(typeof LP.invKind==='string'&&okK.includes(LP.invKind))invKind=LP.invKind}catch{}
try{dnInit();clInit();renderInventory()}catch{}
/* ===== v8.4.0: voorraad uit een bestelmail (via Gemini) ===== */
const BM={rows:[],shop:'',date:'',skipped:0,busy:false};
function bmToday(){const d=new Date();return d.getFullYear()+'-'+String(d.getMonth()+1).padStart(2,'0')+'-'+String(d.getDate()).padStart(2,'0')}
function bmMatch(n){const k=akey(n);return k?inventory.findIndex(i=>akey(i.name)===k):-1}
function bmDup(r){const ix=bmMatch(r.name);if(ix<0)return false;const ex=inventory[ix],t=dqTs(BM.date||bmToday());return(ex.fl||[]).some(b=>+b.buy===t&&+b.size===+r.size&&+b.price===+r.price)}
async function bmRead(){if(BM.busy)return;const ta=$('v84Txt'),mail=((ta&&ta.value)||'').trim().slice(0,8000),photo=!mail;
 const known=inventory.filter(i=>i.kind!=='add'||true).map(i=>i.name).slice(0,200);
 const prompt='Lees deze bestelling bij een webshop voor DIY e-liquid. Geef JSON: {"shop":"naam van de winkel of null","datum":"YYYY-MM-DD of null","items":[{"naam":"Merk - Productnaam","inhoud_ml":getal,"aantal":getal,"prijs_per_stuk":getal of null,"soort":"aroma"|"nicotine"|"base"|"overig"}]}. "naam" heeft de vorm "Merk - Aroma" zonder inhoud of verpakking. prijs_per_stuk is de prijs van één flesje in euro (reken een regeltotaal om). Neem alle producten op, met de juiste soort, maar laat verzendkosten weg. Verzin niets; gebruik null als iets niet vermeld staat.\n\nAroma\'s die ik al heb (gebruik exact dezelfde naam als het hetzelfde product is): '+JSON.stringify(known)+(photo?'':'\n\nBestelling:\n'+mail);
 BM.busy=true;try{const j=await gText(prompt,{json:true,photo,t:0});bmParse(j)}catch(e){if(!/Geannuleerd|Vervangen/.test(e.message))toast('⚠️ '+e.message)}finally{BM.busy=false}bmDraw()}
function bmParse(j){const items=Array.isArray(j&&j.items)?j.items:(Array.isArray(j)?j:null);if(!items||!items.length)throw new Error('Ik vond geen producten in dit antwoord.');
 const dt=String((j&&j.datum)||'').trim(),ok=/^\d{4}-\d{2}-\d{2}$/.test(dt)&&dt<=bmToday();BM.date=ok?dt:bmToday();BM.shop=String((j&&j.shop)||'').trim().slice(0,60);BM.skipped=0;BM.rows=[];
 items.forEach(x=>{const soort=String((x&&x.soort)||'aroma').toLowerCase();if(soort!=='aroma'){BM.skipped++;return}const name=String((x&&(x.naam||x.name))||'').trim().slice(0,80);if(!name)return;
  const dc=v=>typeof v==='string'?v.replace(',','.'):v;const size=gClamp(dc(x.inhoud_ml!=null?x.inhoud_ml:x.size),1,1000)||10,qty=Math.round(gClamp(dc(x.aantal!=null?x.aantal:x.qty),1,50)||1),price=gClamp(dc(x.prijs_per_stuk!=null?x.prijs_per_stuk:x.price),0,500)||0;
  const r={name,size,qty,price,on:true};if(bmDup(r))r.on=false,r.dup=true;BM.rows.push(r)});
 if(!BM.rows.length)throw new Error('Er zijn geen aroma\'s in deze bestelling gevonden.')}
function bmSet(i,k,v){const r=BM.rows[i];if(!r)return;if(k==='on')r.on=!!v;else if(k==='name')r.name=String(v).trim().slice(0,80);else{const n=parseFloat(String(v).replace(',','.'));r[k]=k==='qty'?Math.max(1,Math.min(50,Math.round(n)||1)):Math.max(k==='size'?1:0,n||0)}r.dup=bmDup(r);bmDraw()}
function bmDate(v){BM.date=v||bmToday();BM.rows.forEach(r=>{r.dup=bmDup(r)});bmDraw()}
function bmDrop(){BM.rows=[];bmDraw()}
function bmApply(){const on=BM.rows.filter(r=>r.on&&r.name&&r.size>0&&r.qty>=1);if(!on.length)return toast('⚠️ Vink minstens één aroma aan');
 undoPush('Bestelling importeren');const t=dqTs(BM.date||bmToday());let nw=0,ext=0,btl=0;
 on.forEach((r,k)=>{const ix=bmMatch(r.name);let it=ix>=0?inventory[ix]:null;const mk=n=>({id:Date.now()+k*100+n,size:r.size,ml:r.size,price:r.price,buy:t});
  if(it){invToFl(it);for(let n=0;n<r.qty;n++)it.fl.push(mk(n));invSync(it);ext++}
  else{const g=addGuess(r.name);it={id:Date.now()+k*100+90,name:r.name,ml:r.size,size:r.size,price:r.price,buy:t,...(g?{kind:'add',addType:g}:{})};inventory.push(it);if(r.qty>1){invToFl(it);for(let n=1;n<r.qty;n++)it.fl.push(mk(n));invSync(it)}nw++}
  if(BM.shop&&!it.shop)it.shop=BM.shop;btl+=r.qty});
 store('vape_inv_master',inventory);BM.rows=[];BM.skipped=0;try{renderInventory();renderFlavors();checkBadges()}catch{}bmDraw();
 toast('✅ '+btl+' flesje'+(btl===1?'':'s')+' ingeboekt ('+nw+' nieuw, '+ext+' bijgevuld)')}
function bmDraw(){const o=$('v84Out');if(!o)return;
 if(!BM.rows.length){o.innerHTML='';return}
 o.innerHTML=`<div class="sub" style="margin:8px 0 4px">Controleer wat Gemini las${BM.shop?' (shop: <b>'+esc(BM.shop)+'</b>)':''}. Pas aan wat niet klopt.</div><div class="fg"><label>Koopdatum</label><input type="date" value="${esc(BM.date)}" max="${bmToday()}" onchange="bmDate(this.value)"></div>`+
 BM.rows.map((r,i)=>{const ex=bmMatch(r.name)>=0;return`<div class="it" style="display:block;margin-bottom:6px"><div style="display:flex;gap:8px;align-items:center"><input type="checkbox" class="cbx" ${r.on?'checked':''} onchange="bmSet(${i},'on',this.checked)" aria-label="Meenemen"><input style="flex:1;min-width:0" value="${esc(r.name)}" onchange="bmSet(${i},'name',this.value)"></div>
 <div class="g2" style="margin-top:6px"><div class="fg"><label>Inhoud (ml)</label><input type="number" inputmode="decimal" value="${r.size}" onchange="bmSet(${i},'size',this.value)"></div><div class="fg"><label>Aantal</label><input type="number" inputmode="numeric" value="${r.qty}" onchange="bmSet(${i},'qty',this.value)"></div></div>
 <div class="fg"><label>Prijs per flesje (€)</label><input type="number" inputmode="decimal" step="0.01" value="${r.price}" onchange="bmSet(${i},'price',this.value)"></div>
 <div class="sub">${ex?'➕ Bestaand aroma: extra flesje(s) erbij':'🆕 Nieuw aroma in je voorraad'}${r.dup?' · <b>⚠️ lijkt al ingeboekt (zelfde datum, inhoud en prijs)</b>':''}</div></div>`}).join('')+
 (BM.skipped?`<div class="sub">${BM.skipped} product(en) die geen aroma zijn, zijn overgeslagen.</div>`:'')+
 `<div class="g2" style="margin-top:8px"><button class="b1" onclick="bmApply()">✅ In voorraad boeken</button><button class="b2" onclick="bmDrop()">Verwerpen</button></div>`}
function bmInit(){const h=$('sec-g-inv-aroma');if(!h||$('v84Mail'))return;const c=document.createElement('div');c.className='card';c.id='v84Mail';
 c.innerHTML='<div class="ch"><span class="ct">📧 Voorraad uit een bestelmail</span></div><p class="note" style="margin-top:0">Plak de tekst van een bestelbevestiging, of laat het veld leeg en voeg in Gemini een screenshot toe. Gemini haalt de aroma\'s eruit, jij controleert en boekt ze in met koopdatum en prijs.</p><textarea id="v84Txt" rows="4" placeholder="Plak hier je bestelmail of orderpagina…" style="margin-bottom:8px"></textarea><button class="b1" style="width:100%" onclick="bmRead()">🤖 Lees bestelling via Gemini</button><div id="v84Out"></div>';h.appendChild(c)}
(function(){const o=renderInventory;renderInventory=function(){const r=o.apply(this,arguments);try{bmInit()}catch{}return r}})();
try{bmInit()}catch{}
/* ===== v8.5.0 — tijdlijn (idee 95): alles wat je deed, afgeleid uit bestaande gegevens ===== */
const TL={f:'all',n:40};
const tlTs=v=>{v=+v;return v>1.2e12&&v<4e12?v:0};
function tlEvents(){const E=[],add=(t,k,ic,tx)=>{t=tlTs(t);if(t&&t<=Date.now()+864e5*400)E.push({t,k,ic,tx})};
 try{(log||[]).forEach(l=>{const r=l.r||{};add(l.t,'mix','🧪','Gemengd: '+(r.name||r.recipeName||'liquid')+' · '+(+l.ml||0).toFixed(0)+' ml'+(+l.cost>0?' · €'+(+l.cost).toFixed(2):''))})}catch{}
 try{(steep||[]).forEach(b=>{add(b.start||b.id,'steep','🧴','Steep gestart: '+(b.name||'batch'));try{const e=steepEnd(b);if(e<=Date.now())add(e,'steep','✅','Steep klaar: '+(b.name||'batch'))}catch{}})}catch{}
 try{(inventory||[]).forEach(i=>{(i.fl||[]).forEach(f=>{add(f.buy,'inv','🛒','Gekocht: '+i.name+' · '+(+f.size||0)+' ml'+(+f.price>0?' · €'+(+f.price).toFixed(2):''));if(f.open&&f.open!==true)add(f.open,'inv','🔓','Geopend: '+i.name)})})}catch{}
 try{(devs||[]).forEach(d=>(d.pods||[]).forEach(p=>{add(p.t,'pod','🔄','Pod gevuld: '+(d.name||'device'))}))}catch{}
 try{(dispu||[]).forEach(x=>add(x.t0,'pod','💨','Wegwerp gestart: '+(x.n||'wegwerp')))}catch{}
 try{(saved||[]).forEach(r=>{add(r.id,'rec','📖','Recept opgeslagen: '+(r.name||'recept'));(r.ver||[]).forEach(v=>add(v.t,'rec','🧬','Nieuwe versie: '+(r.name||'recept')+(v.note?' ('+v.note+')':'')))})}catch{}
 E.sort((a,b)=>b.t-a.t);return E}
const TLF=[['all','Alles'],['mix','🧪 Mixen'],['steep','🧴 Steep'],['inv','🛒 Voorraad'],['pod','🔄 Pods'],['rec','📖 Recepten']];
function tlDay(t){const d=new Date(t),n=new Date(),y=new Date(Date.now()-864e5),same=(a,b)=>a.toDateString()===b.toDateString();return same(d,n)?'Vandaag':same(d,y)?'Gisteren':d.toLocaleDateString('nl-BE',{weekday:'long',day:'numeric',month:'long',year:d.getFullYear()===n.getFullYear()?undefined:'numeric'})}
function tlDraw(){const o=$('v85Out');if(!o)return;const all=tlEvents(),E=TL.f==='all'?all:all.filter(e=>e.k===TL.f);
 const chips=TLF.map(([k,l])=>'<button class="chip'+(TL.f===k?' on':'')+'" data-tf="'+k+'" style="margin:0 4px 4px 0">'+l+'</button>').join('');
 let h='<div style="margin-bottom:6px">'+chips+'</div>';
 if(!E.length)h+='<p class="note">Nog niets om te tonen.</p>';
 else{let last='';E.slice(0,TL.n).forEach(e=>{const d=tlDay(e.t);if(d!==last){h+='<div style="font-weight:700;margin:10px 0 2px;text-transform:capitalize">'+esc(d)+'</div>';last=d}
  h+='<div style="display:flex;gap:8px;padding:3px 0;font-size:.9em"><span>'+e.ic+'</span><span style="flex:1">'+esc(e.tx)+'</span><span style="opacity:.6">'+new Date(e.t).toLocaleTimeString('nl-BE',{hour:'2-digit',minute:'2-digit'})+'</span></div>'});
  if(E.length>TL.n)h+='<button class="btn" id="v85More" style="margin-top:8px">Meer tonen ('+(E.length-TL.n)+')</button>'}
 o.innerHTML=h;o.querySelectorAll('[data-tf]').forEach(b=>b.onclick=()=>{TL.f=b.dataset.tf;TL.n=40;tlDraw()});const m=$('v85More');if(m)m.onclick=()=>{TL.n+=60;tlDraw()}}
function tlInit(){if($('v85Tl')){tlDraw();return}const a=$('sec-g-rep-rep');if(!a)return;a.insertAdjacentHTML('afterbegin','<div class="card" id="v85Tl"><div class="ch"><span class="ct">🕒 Tijdlijn</span></div><p class="note" style="margin:0 0 4px">Alles wat je deed, uit je bestaande gegevens: mixen, steep, aankopen, pods en recepten.</p><div id="v85Out"></div></div>');tlDraw()}
(function(){const o=switchTab;switchTab=function(id){const r=o.apply(this,arguments);if(id==='rep')try{tlInit()}catch{}return r}})();
setTimeout(()=>{try{tlInit()}catch{}},400);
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

