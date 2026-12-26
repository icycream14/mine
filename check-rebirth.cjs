const fs=require('fs'),vm=require('vm');
const harness=fs.readFileSync('check-game.cjs','utf8').split('g.closeSheet();assert.equal')[0]
 .replace("fs.readFileSync('dist/game.js','utf8')","fs.readFileSync('dist/game.js','utf8').replace('window.__deepmine=', 'window.inspectEntry=code=>eval(code);window.__deepmine=')");
vm.runInNewContext(harness+';('+verify.toString()+')()', {require,console,Blob,URL,setTimeout});
function verify(){
 const read=box.window.inspectEntry;
 const hit=dataset=>el('sheetBody').events.click({target:{closest:()=>({dataset,disabled:false})}});
 const panel=()=>read('openPanel');
 g.closeSheet();
 box.window.location={reload(){reloads++}};
 let reloads=0;
 read("save.coins=500000;save.total=12;save.xp=24");
 assert(read("!mineUnlocked(mines[1])"));
 assert(read("const legacy={...save};delete legacy.permits;delete legacy.xpCurve;validate(legacy).permits.includes('grove')"));
 assert(g.buyItem('drill'));assert(!g.buyItem('laser'));
 read("save.total=60;save.xp=xpAt(5)");
 assert(!read("mineUnlocked(mines[1])"));
 read("save.total=240;save.unlocked=6;save.mineDepth.meadow=6;save.veinSkills.meadow=6;save.seals.push('grove')");
 assert(read("mineUnlocked(mines[1])"));
 assert(!g.buyItem('stardrill'));
 read("save.total=250");
 assert(g.buyItem('wingpick'));
 assert(g.buyItem('windstep'));
 assert(!g.buyItem('laser'));
 g.closeSheet();
 read("updateUI();showStats()");
 assert(el('xpText').textContent.includes('남은 스탯 '+g.state().freePoints+'P'));
 hit({act:'rebirth'});el('ascend').onclick();assert.equal(reloads,0);
 g.closeSheet();g.moveTo(404,555);run(4);
 assert.equal(g.state().near,'altar');el('interact').onclick();assert.equal(panel(),'rebirth');
 g.closeSheet();g.moveTo(875,315);run(6);
 assert(g.start(1));g.closeSheet();
 read("save.settings.auto=false;p=center(10,9);for(let y=8;y<=12;y++)for(let x=8;x<=12;x++){discovered[y][x]=true;grid[y][x]={k:'air'}}");
 for(const vertical of [true,false]){
  read("p=center("+ (vertical?'10,9':'9,10')+");attackClock=0;for(let i=-1;i<=1;i++)grid[10+"+(vertical?'0':'i')+"][10+"+(vertical?'i':'0')+"]={k:'ore',ore:0,hp:1,max:1}");
  const before=g.state().total;
  assert(g.dig(10,10));assert(g.state().total>=before+3);
 }
 read("p=center(10,9);grid[10][10]={k:'rock',hp:1,max:1};grid[11][10]={k:'ore',hp:1,max:1,ore:1};tapMine({x:10.5*T,y:11*T-3})");
 assert(read("goal.tx===10&&goal.ty===11"));
 run(4);assert(read("tile(10,11).k==='air'"));
 const money=g.state().coins;
 el('home').onclick();assert.equal(g.state().mode,'town');assert(!panel());
 assert(g.state().coins>money);assert(read("!!save.checkpoints.meadow"));
 el('home').onclick();hit({act:'lastReport'});assert.equal(panel(),'result');g.closeSheet();
 read("save.goldRecords.meadow=5;save.nickname='돌돌';save.total=2200;save.permits=mineDisplayOrder.slice(0,6).map(m=>m.id);save.xp=xpAt(10);for(const m of mineDisplayOrder.slice(0,5)){save.mineDepth[m.id]=7;save.veinSkills[m.id]=8};save.owned.push('granite');save.equipped.skin='granite';showRebirth()");
 assert(read('rebirthStatus().ready'));
 el('ascend').onclick();assert.equal(reloads,0);
 el('ascend').onclick();assert.equal(reloads,1);
 const next=JSON.parse(store.get('deepmine_site_v4'));
 assert.equal(next.goldRecords.meadow,5);assert.equal(next.rebirths,1);assert.equal(next.nickname,'돌돌');assert.equal(next.coins,0);
 assert.equal(next.equipped.skin,'granite');assert(!next.owned.includes('wingpick'));
 assert.equal(next.total,0);assert.equal(next.settings.auto,false);
 assert(read("save=validate(JSON.parse(localStorage.getItem(KEY)));save.seals.includes('grove')&&mineDisplayOrder.slice(0,6).every(mineUnlocked)&&power()===9&&saleMultiplier()===1.15"));
 console.log('PASS legacy access, unlock gates, equipment, stat count, altar, crosscut, targeting, quick sale and rebirth');
}
