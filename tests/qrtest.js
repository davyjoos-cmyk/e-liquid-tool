const fs=require('fs');const src=fs.readFileSync('/home/claude/w/v5170_qr.js','utf8');
const f=new Function(src+';return{qrMatrix,qrSvg}')();
const cases=[['hello','L'],['EL1|B|B-001|Samsung 30Q','M'],['x'.repeat(100)+'ä€ü','L'],['y'.repeat(140),'M'],['https://example.com/#el1='+'z'.repeat(190),'L'],['w'.repeat(270),'L'],['v'.repeat(120),'L'],['EL1|L|Blueberry Cream|3|70|60|f|2026-11-29|Blueberry (Wild)~6;Vanilla Swirl~2;Sweetener (Sucralose)~0.5','L']];
const out=cases.map(([t,e])=>{const m=f.qrMatrix(t,e);return m?{t,e,m:m.map(r=>r.join(''))}:{t,e,m:null}});
fs.writeFileSync('/tmp/qrcases.json',JSON.stringify(out));console.log(out.map(o=>o.m?o.m.length:'null').join(','));
