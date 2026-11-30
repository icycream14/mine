const fs=require('fs'),vm=require('vm'),assert=require('assert');
let harness=fs.readFileSync('check-game.cjs','utf8').split('g.closeSheet();assert.equal')[0];
harness=harness.replace(
 "fs.readFileSync('dist/game.js','utf8')",
 "fs.readFileSync('dist/game.js','utf8').replace('window.__deepmine=', 'window.__rankEval=code=>eval(code);window.__deepmine=')"
);
harness+=`
g.closeSheet();
const setProgress=(level,total)=>box.window.__rankEval(\`save.xp=24*\${level-1}**2;save.total=\${total};save.idle=null;bag=ores.map(()=>0)\`);
setProgress(3,79);assert.equal(g.state().rank,'trainee');
setProgress(4,79);assert.equal(g.state().rank,'trainee','both level and mined count are required');
setProgress(4,80);assert.equal(g.state().rank,'miner');assert.equal(g.state().effective.duration,315);
setProgress(8,350);assert.equal(g.state().rank,'foreman');
assert.equal(box.window.__rankEval('bag[0]=10;worth()'),147,'foreman sale bonus applies once');
setProgress(12,900);assert.equal(g.state().rank,'engineer');assert.equal(g.state().effective.bag,28);
setProgress(18,2500);assert.equal(g.state().rank,'master');assert.equal(g.state().effective.crit,.08);
const baseIdle=box.window.__rankEval("save.xp=24*16**2;save.total=2499;idleRateFor(mines[0])");
const masterIdle=box.window.__rankEval("save.xp=24*17**2;save.total=2500;idleRateFor(mines[0])");
assert(masterIdle>baseIdle,'master idle bonus raises production');
g.showStats();assert(el('sheetBody').innerHTML.includes('깊은산 명인'));
g.save();const stored=JSON.parse(store.get('deepmine_site_v4'));assert(!Object.prototype.hasOwnProperty.call(stored,'rank'),'rank stays derived for save compatibility');
console.log('PASS five miner ranks, dual requirements, cumulative bonuses, UI and save compatibility');
`;
vm.runInNewContext(harness,{require,console,Blob,URL,setTimeout});
