const fs=require('fs'),vm=require('vm');
const harness=fs.readFileSync('check-game.cjs','utf8').split('g.closeSheet();assert.equal')[0]
 .replace("fs.readFileSync('dist/game.js','utf8')","fs.readFileSync('dist/game.js','utf8').replace('window.__deepmine=', 'window.inspectEntry=code=>eval(code);window.__deepmine=')");
vm.runInNewContext(harness+';('+verify.toString()+')()', {require,console,Blob,URL,setTimeout});
function verify(){
 const read=box.window.inspectEntry;
 const hit=dataset=>el('sheetBody').events.click({target:{closest:()=>({dataset,disabled:false})}});
 const panel=()=>read('openPanel');
 g.closeSheet();
 assert(read("new Set(gates.flatMap(g=>g.mines)).size===19&&mines.every(m=>entranceFor(m.id).mines.includes(m.id))"));
 read('save.permits=mines.map(m=>m.id);save.settings.auto=false');
 for(const gateId of ['waterGate','starGate','fireGate','mine']){
  hit({travel:gateId});run(10);
  assert.equal(g.state().near,gateId);
  el('interact').onclick();assert.equal(panel(),'mine');
  assert.equal(read('localGate().mines.length'),1);assert(el('sheetBody').innerHTML.includes('id="startMine"'));
  hit({act:'start'});assert.equal(g.state().mode,'mine');
  assert.equal(read('entranceFor(area).id'),gateId);
  read("p=center(17,3);grid[3][17]={k:'air'};bag[0]=bagMax();updateUI()");
  assert.equal(el('interact').textContent,'판매 후 귀환');
  const expected=read('save.coins+worth()');
  el('interact').onclick();
  assert.equal(g.state().coins,expected);assert(!panel());
  assert.equal(read('localGate().id'),gateId);
  assert.equal(el('interact').textContent,'바로 이어가기');
  el('interact').onclick();assert.equal(g.state().mode,'mine');
  assert.equal(g.state().coins,expected);
  read("bag[0]=bagMax();showCargo()");
  assert(el('sheetBody').innerHTML.includes('data-act="quickReturn"'));
  hit({act:'quickReturn'});assert(!panel());assert.equal(g.state().mode,'town');
 }
 el('interact').onclick();assert.equal(g.state().mode,'mine');
 hit({setting:'autoReturn'});g.closeSheet();
 read("bag[1]=bagMax();update(.01)");assert.equal(g.state().mode,'town');assert(!panel());
 assert.equal(read('save.settings.autoReturn'),true);
 assert.equal(read("speedText()"),'0.68초마다 1회 (10초에 약 15회)');
 assert.equal(read("oreHardness({ore:0},'meadow',1)"),24);
 assert(read("mineDisplayOrder.every((m,i,a)=>!i||oreHardness({ore:0},m.id,1)>oreHardness({ore:0},a[i-1].id,1))"));
 el('interact').onclick();
 read("save.settings.autoReturn=false;Math.random=()=>.99;save.equipped.tool='pick';p=center(12,12)");
 read("const old=currentRun();delete old.hardnessVersion;old.grid[6][17]={k:'ore',ore:0,hp:6,max:12};restoreRun(old)");
 assert.equal(read('grid[6][17].max'),24);assert.equal(read('grid[6][17].hp'),12);
 read("grid[6][17].hp=7;restoreRun(JSON.parse(JSON.stringify(currentRun())))");
 assert.equal(read('grid[6][17].hp'),7);
 for(const [id,n] of Object.entries({basic:8,bunny:4,mole:1,robot:8,star:5,granite:8,spelunker:8,quartermaster:8})){
  read("for(let y=7;y<=17;y++)for(let x=7;x<=17;x++){grid[y][x]={k:'ore',hp:500,max:500,ore:0};discovered[y][x]=true}grid[12][12]={k:'air'};goal={tx:13,ty:12};skillCharge=100;energy=60;save.equipped.skin='"+id+"'");
  if(id==='granite')read("grid[12][13].k='rock'");
  assert(g.useSkill(),id);assert.equal(g.state().skillCharge,0);
  assert.equal(read("grid.slice(7,18).flatMap(row=>row.slice(7,18)).filter(t=>t.hp<500).length"),n,id);
  if(id==='granite')assert.equal(read('grid[12][13].hp'),447);
  if(id==='spelunker')assert(read('lanternUntil>=elapsed+30'));
  if(id==='quartermaster')assert.equal(g.state().energy,72);
 }
 console.log('PASS four entrances, checkpoint and sale paths, speed, ore progression and eight skills');
}
