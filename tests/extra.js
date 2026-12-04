var out=[];
try{
 var cv=drawLabel(591,591,'bw');out.push('drawLabel bw ok');
 drawLabel(591,354,'gray');out.push('gray 50x30 ok');
 drawLabel(472,236,'color');out.push('color 40x20 ok');
 renderLabel();out.push('renderLabel ok');
 var p=gemPrompt();out.push('prompt lines '+p.split('\n').length);
 out.push(p.split('\n').slice(0,14).join('\n'));
}catch(e){out.push('FAIL '+e.stack.split('\n').slice(0,4).join('|'))}
console.log(out.join('\n'));
