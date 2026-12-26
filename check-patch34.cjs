const fs=require('fs'),vm=require('vm');
const harness=fs.readFileSync('check-game.cjs','utf8').split('g.closeSheet();assert.equal')[0]
 .replace("fs.readFileSync('dist/game.js','utf8')","fs.readFileSync('dist/game.js','utf8').replace('window.__deepmine=', 'window.inspectEntry=code=>eval(code);window.__deepmine=')");
vm.runInNewContext(harness+';('+verify.toString()+')()', {require,console,Blob,URL,setTimeout});
function verify(){
 const before={"ironpick":180,"hammer":960,"drill":1300,"diamondpick":7200,"stardrill":22800,"excavator":108000,"laser":264000,"workgloves":8800,"cargo":39000,"boots":140,"wingboots":2850,"pouch":160,"cartpack":2700,"lamp":200,"sunlamp":3300,"cell":220,"clover":2400,"merchant":3600,"bunny":400,"mole":1400,"robot":3000,"star":6000,"prospectpick":320,"tunnelhammer":50400,"coraldrill":37200,"riggloves":2940,"gripgloves":21600,"dashboots":420,"trailboots":1040,"surveybag":9600,"cavelight":6800,"chip":7800,"lens":11600,"granite":7600,"spelunker":7000,"quartermaster":8400,"pulsegloves":3750,"springboots":28800,"fieldpack":32400,"firepick":336000,"juice":45,"bomb":65,"snack":50,"wingpick":2700,"windstep":3600};
 const read=box.window.inspectEntry;
 g.closeSheet();
 for(const id of read("items.filter(i=>i.slot==='skin').map(i=>i.id)"))delete before[id];
 const stock=read("items.filter(i=>i.cost>0&&!i.craft)");
 assert.equal(stock.length,Object.keys(before).length+12);
 const restricted=['excavator','firepick','laser','stardrill'];
 assert.deepEqual(Array.from(stock.filter(i=>i.minLevel),i=>i.id).sort(),restricted);
 for(const item of stock){
  if(item.id in before)assert.equal(item.cost,before[item.id]*10,item.id);
  read("save=fresh();save.coins="+(item.cost-1));
  assert(!g.buyItem(item.id));
  read("save.coins++");
  if(restricted.includes(item.id)){
   assert(!g.buyItem(item.id));
   read("save.xp=xpAt("+item.minLevel+");save.total="+item.minTotal);
  }
  assert(g.buyItem(item.id),item.id);
  assert.equal(read('save.coins'),0);
  if(item.slot!=='supply')assert.equal(read('validate(JSON.parse(localStorage.getItem(KEY))).equipped.'+item.slot),item.id);
 }
 console.log('PASS',Object.keys(before).length,'prior gold prices x10, 12 new, 4 gated, purchases and reloads');
 read("save=fresh();save.settings.auto=false;Math.random=()=>.99");
 assert(g.start(1));g.closeSheet();run(.15);
 read(`grid=grid.map(row=>row.map(()=>({k:'air'})));discovered=grid.map(row=>row.map(()=>true));
 p={...center(10,10),face:1,angle:0};cam={x:p.x,y:p.y};route=[];goal=null;enemies=[];bag=ores.map(()=>0);
 for(const x of [11,13])grid[10][x]={k:'ore',ore:0,hp:99,max:99};
 grid[9][13]={k:'ore',ore:1,hp:99,max:99};rebuildVeins();draw()`);
 const [cx,cy]=read("[(13.5*T-renderedCamera.x)*renderedCamera.zoom+renderedCamera.screenX,(10.5*T-renderedCamera.y)*renderedCamera.zoom+renderedCamera.screenY]");
 const event={pointerId:1,clientX:cx,clientY:cy,pointerType:'touch',target:el('world'),button:0,preventDefault(){}};
 events.pointerdown(event);event.clientX+=14;events.pointermove(event);events.pointerup(event);
 el("interact").events.pointerdown({currentTarget:el("interact")});el("interact").onclick();
 assert(read("goal.tx===13&&goal.ty===10&&route.every(n=>n.tx!==11||n.ty!==10)"));
 run(1.2);
 assert(read("grid[10][13].hp<99&&grid[9][13].hp===99&&grid[10][11].hp===99"));
 read("tapMine(center(13,9));attackClock=0");run(.6);
 assert(read("grid[9][13].hp<99&&goal.ty===9"));
 read("selectOre(0,0)");
 assert(read("!goal&&!route.length"));
 console.log('PASS touch drift, avoid unrelated ore, reselect, clear unreachable target');
 for(const id of ['crescent','faultmaul','shaftdrill']){
  read("save.equipped.tool='"+id+"';p={...center(10,10),angle:0,face:1};attackClock=0;grid=grid.map(row=>row.map(()=>({k:'rock',hp:999,max:999})));grid[10][10]={k:'air'};dig(11,10)");
  assert(read('grid[10][11].hp<999'));
  if(id==='shaftdrill')assert(read('grid[10][13].hp<999&&grid[9][11].hp===999'));
  else assert(read('grid[9][11].hp<999&&grid[11][11].hp<999&&(grid[10][12].hp<999)==='+(id==='faultmaul')));
 }
 console.log('PASS crosscut, impact, forward drill');
}
