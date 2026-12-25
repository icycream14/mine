const fs=require('fs'),vm=require('vm');
const harness=fs.readFileSync('check-game.cjs','utf8').split('g.closeSheet();assert.equal')[0]
 .replace("fs.readFileSync('dist/game.js','utf8')","fs.readFileSync('dist/game.js','utf8').replace('window.__deepmine=', 'window.inspectEntry=code=>eval(code);window.__deepmine=')");
vm.runInNewContext(harness+';('+verify.toString()+')()', {require,console,Blob,URL,setTimeout});
function verify(){
 const read=box.window.inspectEntry;
 const hit=dataset=>el('sheetBody').events.click({target:{closest:()=>({dataset,disabled:false})}});
 const panel=()=>read('openPanel');
 g.closeSheet();
 // Preserve every legacy level and the fraction earned toward the next level.
 for(const lv of [1,2,5,10,18,50,100,250,1000]){
  const old=24*(lv-1)**2,span=24*(lv*lv-(lv-1)**2);
  for(const part of [0,.25,.5,.9]){
   const xp=old+Math.floor(span*part);
   const [current,progress,repeat]=read("(()=>{const s=fresh();delete s.xpCurve;s.xp="+xp+";const v=validate(s),l=levelAt(v.xp);return [l,(v.xp-xpAt(l))/(xpAt(l+1)-xpAt(l)),validate(v).xp===v.xp]})()");
   assert.equal(current,lv);assert(Math.abs(progress-(xp-old)/span)<.016);assert(repeat);
  }
 }
 assert(read("xpAt(2)===196&&xpAt(5)===3904&&xpAt(10)===26244&&xpAt(18)===130628"));
 read("let legacy=fresh();delete legacy.xpCurve;legacy.xp=24*11*11;legacy.stats.dexterity=34;save=validate(legacy)");
 assert.equal(g.state().stats.dexterity,30);assert.equal(g.state().freePoints,6);
 g.allocateStat('dexterity',10);assert.equal(g.state().freePoints,6);
 read("area='opal';save.stats.dexterity=0");
 assert(read("oreXP(ores[29],1,false)<30"));
 read("save=fresh();save.settings.auto=false;Math.random=()=>.71");
 assert(g.start(1,'meadow'));g.closeSheet();
 read("p=center(17,3);grid[3][18]={k:'ore',ore:0,hp:1000,max:1000};attackClock=0;dig(18,3);elapsed+=1;attackClock=0;dig(18,3);elapsed+=.46;syncStrikeMeter()");
 assert(read('perfectReady()'));assert.equal(el('interact').textContent,'정밀 ×5');
 const before=read('tile(18,3).hp');
 el('interact').events.pointerdown({currentTarget:el('interact'),pointerId:1});el('interact').onclick({detail:1});
 assert.equal(before-read('tile(18,3).hp'),20);assert.equal(read('runReport.perfect'),1);
 assert(read("restoreRun(JSON.parse(JSON.stringify(currentRun())))"));
 assert.equal(read('runReport.perfect'),1);
 for(let i=0;i<2;i++)assert(read("attackClock=0;dig(18,3);elapsed+=.46;strongStrike()"));
 assert.equal(g.state().skillCharge,100);assert(g.state().feverLeft>0);
 assert(read("restoreRun(JSON.parse(JSON.stringify(currentRun())))&&feverLeft>0"));
 assert.equal(read('runReport.perfect'),3);assert(!read('strongStrike()'));
 read("let seed=776;Math.random=()=>((seed=(Math.imul(seed,1664525)+1013904223)>>>0)/4294967296);generate(1)");
 assert(read("treasurePoint()!==null"));
 g.showMap();assert(el('sheetBody').innerHTML.includes('보물 광맥'));g.closeSheet();
 const id=read('treasureId');
 assert(read("restoreRun(JSON.parse(JSON.stringify(currentRun())))"));
 assert.equal(read('treasureId'),id);
 read("const part=treasurePoint();p=center(part.x,part.y-1);reveal();showFieldStatus()");
 hit({act:'seekTreasure'});assert(!panel());assert(g.state().goal);
 const gold=g.state().coins;
 read("for(const key of [...veins.get(treasureId).parts]){const [x,y]=key.split(',').map(Number);p=center(x,y-1);attackClock=0;tile(x,y).hp=1;dig(x,y)}");
 assert.equal(g.state().coins,gold+40);assert.equal(read('runReport.treasure'),40);
 read("generate(1);collectTreasure(17,6)");
 assert.equal(read('treasureId'),null);assert.equal(g.state().coins,gold+40);
 assert(read(`(()=>{
  save=fresh();let seed=352;Math.random=()=>((seed=(Math.imul(seed,1664525)+1013904223)>>>0)/4294967296);
  for(const mine of mineDisplayOrder){
   area=mine.id;
   for(floor=1;floor<=6;floor++){
    generate(floor);
    if(!treasurePoint()||veins.get(treasureId).parts.size<3)return false;
   }
  }
  return true;
 })()`),'treasure on 114 seeded mine floors');
 console.log('PASS XP pacing and migration, stat refunds, precision hit and fever, one-time treasure vein');
}
