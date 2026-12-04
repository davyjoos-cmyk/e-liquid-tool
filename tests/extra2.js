$('lblSize').value='50x30';$('gMode').value='full';$('gArt').value='linoleumsnede (linocut)';$('bgTheme').value='tech';$('lblMode').value='gray';$('lblOwner').value='Jan';$('lblBatch').value='B12';
var sp=labelSpec();console.log(JSON.stringify(sp));
console.log(gemPrompt());
$('lblSize').value='custom';$('lblW').value='45';$('lblH').value='25';console.log(JSON.stringify(labelSpec()));
$('gMode').value='bg';console.log(gemPrompt().split('\n').slice(0,6).join('\n'));
