const fs=require('fs'),vm=require('vm');
const harness=fs.readFileSync('check-game.cjs','utf8').split('g.closeSheet();assert.equal')[0]
 .replace("fs.readFileSync('dist/game.js','utf8')","fs.readFileSync('dist/game.js','utf8').replace('window.__deepmine=', 'window.inspectEntry=code=>eval(code);window.__deepmine=')");
vm.runInNewContext(harness+';('+verify.toString()+')()', {require,console,Blob,URL,setTimeout});
function verify(){
 const read=box.window.inspectEntry;
 const hit=dataset=>el('sheetBody').events.click({target:{closest:()=>({dataset,disabled:false})}});
 const panel=()=>read('openPanel');
 assert(el('boot').hidden);
 el('firstTrip').onclick();
 assert.equal(g.state().mode,'mine');
 g.returnTown();
 hit({act:'mine'});
 hit({mine:'fault'});
 assert(!el('sheetBody').innerHTML.includes('id="startMine"'));
 hit({mineFilter:'open'});
 assert(el('sheetBody').innerHTML.includes('id="startMine"'));
 hit({act:'start'});
 assert.equal(panel(),'confirmExpedition');
 hit({act:'resumeCheckpoint'});
 assert.equal(g.state().mode,'mine');
 g.returnTown();
 read('save.checkpoints.meadow.grid=[]');
 hit({act:'resumeCheckpoint'});
 assert.equal(panel(),'entryRecovery');
 hit({act:'start'});
 assert.equal(panel(),'confirmExpedition');
 assert(read('!!save.checkpoints.meadow'));
 hit({act:'replaceExpedition'});
 assert.equal(g.state().mode,'mine');
 assert(!read('save.checkpoints.meadow'));
 g.returnTown();g.closeSheet();read('showTown()');
 hit({act:'mine'});assert.equal(panel(),'mine');
 hit({act:'settings'});assert.equal(panel(),'settings');
 console.log('PASS onboarding, locked filters, resume, explicit recovery, town and settings routing');
}
