const fs=require('fs'),vm=require('vm');
const html=fs.readFileSync(process.argv[2],'utf8');const js=html.split('<script>')[1].split('</script>')[0];
const vals={};
const el=(id)=>new Proxy(function(){},{get:(t,k)=>{
 if(k==='value')return vals[id]??'';if(k==='checked')return true;if(k==='length')return 0;
 if(k==='classList')return{toggle(){},add(){},remove(){},contains(){return true}};
 if(k===Symbol.toPrimitive)return()=>0;if(k==='then')return undefined;
 if(k==='decode')return()=>Promise.resolve();if(k==='selectedOptions')return[{text:'x'}];
 if(k==='options')return[];if(k==='measureText')return()=>({width:5});
 if(k==='getImageData')return(a,b,w,h)=>({data:new Uint8ClampedArray(w*h*4)});
 return el(id)},set:(t,k,v)=>{if(k==='value')vals[id]=v;return true},apply:()=>el(id)});
const store={};
const sb={document:{getElementById:id=>el(id),createElement:()=>el('_c'),querySelectorAll:()=>[],addEventListener(){},documentElement:el('_d'),body:el('_b'),head:el('_h')},localStorage:{getItem:k=>store[k]??null,setItem:(k,v)=>{store[k]=v}},navigator:{},requestAnimationFrame:f=>{f();return 1},cancelAnimationFrame(){},matchMedia:()=>({matches:false}),scrollTo(){},setTimeout:()=>0,clearTimeout(){},addEventListener(){},Image:class{},FileReader:class{},Blob:class{},URL:{},structuredClone,console,Math,JSON,Date,Promise,Uint8Array,Uint8ClampedArray,DataView};
sb.window=sb;vm.createContext(sb);
try{vm.runInContext(js+'\n;'+(process.argv[3]||''),sb);console.log('OK')}catch(e){console.log('ERR',e.stack.split('\n').slice(0,5).join('\n'))}
