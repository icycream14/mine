const fs=require('fs'),vm=require('vm');
const harness=fs.readFileSync('check-game.cjs','utf8').split('g.closeSheet();assert.equal')[0]
 .replace("fs.readFileSync('dist/game.js','utf8')","fs.readFileSync('dist/game.js','utf8').replace('window.__deepmine=', 'window.inspectEntry=code=>eval(code);window.__deepmine=')");
vm.runInNewContext(harness+';('+verify.toString()+')()', {require,console,Blob,URL,setTimeout});
function verify(){
 const read=box.window.inspectEntry;
 const hit=dataset=>el('sheetBody').events.click({target:{closest:()=>({dataset,disabled:false})}});
 const panel=()=>read('openPanel');
 g.closeSheet();
 const step=code=>read('for(let n=0;n<1100&&('+code+');n++){clock+=.025;update(.025)}updateUI()');
 assert.equal(read('new Set(gates.map(g=>g.door.x+","+g.door.y)).size'),19);
 for(const id of read('gates.map(g=>g.id)')){
  hit({travel:id});step('route.length');
  assert.equal(read('localGate()?.id'),id,'route '+id);
  el('interact').onclick();assert.equal(panel(),'mine');
  assert.equal(read('selectedMine'),read('localGate().mine.id'));
  if(id!=='mine')assert(!el('sheetBody').innerHTML.includes('id="startMine"'));
  g.closeSheet();
 }
 console.log('PASS 19 independent gates with walkable approach and correct arrival');
 assert(read("const s={...fresh(),total:160,xp:196,unlocked:5,veinSkills:{meadow:4}};delete s.sealVersion;validate(s).permits.includes('grove')"));
 read("save=fresh();save.total=240;save.xp=xpAt(2);save.unlocked=6;save.veinSkills.meadow=6;save.owned.push('hammer');save.equipped.tool='hammer'");
 assert(!read("beginSeal('grove')"));
 hit({travel:'gate_grove'});step('route.length');
 assert.equal(read('power()'),16);
 assert(!g.start(1,'grove'));assert(!g.beginIdle('grove'));
 assert(read("!mineUnlocked(mines[1])&&sealEligible(mines[1])&&sealDamage(mines[1])===1"));
 read("save.equipped.tool='pick';save.stats.strength=3;save.toolLevels={pick:4}");
 assert.equal(read('power()'),15);
 assert(!read("beginSeal('grove')"));
 read("save.stats.strength=4;showMine()");
 assert(el('sheetBody').innerHTML.includes('일반 타격 120회'));
 hit({seal:'grove'});assert(read('!!sealFight'));
 step("route.length");read("if(!sealFight.span)update(.01);update(.4)");
 assert.equal(read('stoneLife(mines[1])'),119);
 assert(read('sealWindow()'));
 el('interact').onclick();el('interact').onclick();
 assert.equal(read('stoneLife(mines[1])'),116);
 read('showStats()');g.closeSheet();
 assert(read("!sealFight&&save.sealHP.grove===116"));
 read('save=validate(JSON.parse(localStorage.getItem(KEY)))');
 assert.equal(read('stoneLife(mines[1])'),116);
 read("save.equipped.tool='hammer'");
 assert.equal(read('hitEstimate(mines[1])'),'24회');
 assert(read("beginSeal('grove')"));step('sealFight');
 assert(read('mineUnlocked(mines[1])&&save.seals.length===1&&power()===21'));
 assert(!read("beginSeal('grove')"));
 read("save=validate(JSON.parse(localStorage.getItem(KEY)))");
 assert(read('mineUnlocked(mines[1])&&power()===21'));
 el('interact').onclick();hit({act:'start'});
 assert.equal(g.state().area,'grove');assert.equal(g.state().mode,'mine');
 g.returnTown();assert.equal(read('localGate().mine.id'),'grove');
 console.log('PASS old permits, blocked remote strikes, defense, partial HP, precise timing, upgrades, single reward, entry and return');
 g.closeSheet();
 const result=read(`(()=>{
  save=fresh();save.permits=mines.map(m=>m.id);mode='mine';
  let seed=459;Math.random=()=>((seed=(Math.imul(seed,1664525)+1013904223)>>>0)/4294967296);
  floor=12;runReport=freshRunReport();
  for(const m of mines){
   area=m.id;generate(floor);
   save.checkpoints[m.id]=JSON.parse(JSON.stringify(currentRun()));
  }
  const data={...save,activeRun:currentRun()};
  const raw=JSON.stringify(data),packed=JSON.stringify(compactSave(data));
  const restored=validate(JSON.parse(packed));
  const checks=mines.every(m=>JSON.stringify(restored.checkpoints[m.id].grid)===JSON.stringify(save.checkpoints[m.id].grid));
  const test=restored.activeRun.grid.flat();test[0].k='test';
  return [raw.length,packed.length,checks,test.filter(t=>t.k==='test').length];
 })()`);
 assert(result[1]<result[0]*.6);
 assert(result[2]);assert.equal(result[3],1);
 console.log('PASS 19 stored checkpoints, tile independence and exact terrain recovery, JSON chars',result[0],result[1]);
 read("mode='town';save=fresh();save.stats.strength=150;save.xp=xpAt(52);save.total=40000;save.settings.effects=false;for(const m of mines){save.veinSkills[m.id]=30;save.mineDepth[m.id]=15}");
 for(const id of read("mineDisplayOrder.slice(1).map(m=>m.id)")){
  read("walkGate(entranceFor('"+id+"').id)");step('route.length');
  assert(read("beginSeal('"+id+"')"),id);
  step('sealFight');
  assert(read("mineUnlocked(localGate().mine)"),id);
 }
 assert.equal(read("validate(JSON.parse(JSON.stringify(save))).seals.length"),18);
 console.log('PASS all 18 seal encounters and permanent rewards');
}
