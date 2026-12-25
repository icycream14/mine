const fs=require('fs'),vm=require('vm');
const harness=fs.readFileSync('check-game.cjs','utf8').split('g.closeSheet();assert.equal')[0]
 .replace("fs.readFileSync('dist/game.js','utf8')","fs.readFileSync('dist/game.js','utf8').replace('window.__deepmine=', 'window.inspectEntry=code=>eval(code);window.__deepmine=')");
vm.runInNewContext(harness+';('+verify.toString()+')()', {require,console,Blob,URL,setTimeout});
function verify(){
 const read=box.window.inspectEntry;
 const hit=dataset=>el('sheetBody').events.click({target:{closest:()=>({dataset,disabled:false})}});
 const panel=()=>read('openPanel');
 g.closeSheet();
 for(const level of [1,2,3,5,10,18,30,100]){
  const old=n=>(n-1)**2*(60+4*(n-1));
  const span=old(level+1)-old(level);
  for(const earned of [0,1,Math.floor(.57*span),span-1]){
   const xp=old(level)+earned;
   const [lv,progress,diff]=read('(()=>{const v=validate({...fresh(),xpCurve:2,xp:'+xp+'}),l=levelAt(v.xp);return [l,(v.xp-xpAt(l))/(xpAt(l+1)-xpAt(l)),v.xp-validate(v).xp]})()');
   assert.equal(lv,level);
   assert(Math.abs(progress-earned/span)<.006);
   assert.equal(diff,0);
  }
 }
 assert(read(`(()=>{
  const old={...fresh(),xpCurve:2,total:60,xp:64,unlocked:3,owned:['pick','basic','ironpick']};
  const restored=validate(old),again=validate(restored);
  return again.permits.includes('grove')&&!again.permits.includes('clay')&&again.owned.includes('ironpick')&&!validate({...old,total:59}).permits.includes('grove');
 })()`));
 assert(read(`(()=>{
  for(const m of mineDisplayOrder.slice(1)){
   save=fresh();save.xp=xpAt(m.level);save.total=m.total;
   save.mineDepth[m.previous]=m.requiredDepth;
   save.veinSkills[m.previous]=m.requiredVeins-1;
   if(mineUnlocked(m)||!mineUnlockGap(m).includes('광맥 1곳'))return false;
   save.veinSkills[m.previous]++;
   if(mineUnlocked(m)||!sealEligible(m))return false;save.seals.push(m.id);if(!mineUnlocked(m)||mineUnlockGap(m))return false;
   save.total--;if(mineUnlocked(m))return false;
   save.total++;save.mineDepth[m.previous]--;if(mineUnlocked(m))return false;
   save.mineDepth[m.previous]++;save.xp--;if(mineUnlocked(m))return false;
  }
  return mines.every(m=>regionStyle[m.id]);
 })()`));
 read("save=fresh();save.total=239;save.xp=xpAt(2);save.unlocked=6;save.veinSkills.meadow=6;Math.random=()=>.7");
 assert(g.start(1));g.closeSheet();
 read("creditOre(1,1,1);runReport.treasure=40;quickReturn()");
 assert(el('objectiveText').textContent.includes('버섯 숲 봉인석 도전 가능'));
 el('objectiveButton').onclick();
 assert(el('sheetBody').innerHTML.includes(read('tripIncome(returnSummary.gain,returnSummary.report)')+'G</b><small>이번 탐험 수입'));
 assert(el('sheetBody').innerHTML.includes('data-newmine="grove"'));
 hit({newmine:'grove'});
 assert.equal(read('selectedMine'),'grove');g.closeSheet();
 read("mode='mine';area='meadow';floor=2;let seed=45;Math.random=()=>((seed=(Math.imul(seed,1664525)+1013904223)>>>0)/4294967296);generate(2);Math.random=()=>.7;save.settings.effects=true;save.equipped.tool='pick';bag=ores.map(()=>0);runReport=freshRunReport()");
 read("const q=treasurePoint();p=center(q.x,q.y-1);cam={...p};reveal();checkDiscovery();drawFind()");
 assert(read("treasureSeen&&findEffect.title==='보물 광맥 발견'"));
 read("for(const key of [...veins.get(treasureId).parts]){const [x,y]=key.split(',').map(Number);p=center(x,y-1);attackClock=0;tile(x,y).hp=1;dig(x,y)}");
 assert(read('chartedRoom&&lampActive()&&treasureId===null'));
 assert(read('restoreRun(JSON.parse(JSON.stringify(currentRun())))&&chartedRoom&&lampActive()'));
 g.showMap();assert(el('sheetBody').innerHTML.includes('결정실 위치'));g.closeSheet();
 read("area='grove';energy=60;veinBenefit(5,5)");
 assert.equal(read('energy'),65);
 read("area='crystal';grid[7][7]={k:'ore',vein:'test',hp:100,max:100,veinTotal:3,ore:1};grid[7][8]={...grid[7][7]};rebuildVeins();breakVeinPart(7,7,tile(7,7))");
 assert.equal(read('tile(8,7).hp'),82);
 read("area='clay';skillCharge=0;attackClock=0;p=center(8,6);digOne(8,7);elapsed+=.46;strongStrike()");
 assert.equal(read('skillCharge'),15);
 read("area='meadow';floor=1;save.equipped.tool='diamondpick';generate(1);p=center(17,5);attackClock=0;dig(17,6)");
 assert(read('tile(17,6).k==="air"&&Math.abs(attackClock-interval(undefined,false)*.55)<.0001'));
 assert(read("!swiftBreak(equipItem('tool'),'opal')"));
 console.log('PASS 18 mine gates, old save eligibility, progress, payout, destination, treasure discovery, 4 regional effects and swift breaks');
}
