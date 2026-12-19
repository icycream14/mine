const fs=require('fs'),vm=require('vm'),assert=require('assert');const source=fs.readFileSync('dist/game.js','utf8'),KEY='deepmine_site_v4';
function seed(extra={}){return{version:4,coins:4321,best:3,unlocked:3,total:500,trips:2,earned:4321,xp:5000,up:{power:2,speed:1,bag:1,battery:1,light:1,refine:1},collection:{},claims:[],records:[],settings:{auto:false,sound:false,vibrate:false,sensitivity:1},intro:true,...extra}}
function boot(initial){const store=new Map(initial?[[KEY,JSON.stringify(initial)]]:[]),els=new Map(),events={};let next,ms=1000;const ctx=new Proxy({createLinearGradient:()=>({addColorStop(){}}),createRadialGradient:()=>({addColorStop(){}})},{get:(o,k)=>k in o?o[k]:()=>{}});function el(id){if(!els.has(id))els.set(id,{style:{},dataset:{},classList:{add(){},remove(){},toggle(){}},addEventListener(n,f){(this.events??={})[n]=f},setAttribute(){},focus(){},getContext:()=>ctx,getBoundingClientRect:()=>({left:0,top:0,width:390,height:844}),closest:()=>null,querySelectorAll:()=>[],firstElementChild:{style:{}}});return els.get(id)}const panels=['town','gear','stats','bag','quest','settings'].map(id=>{const e=el(id);e.dataset.panel=id;return e});const sandbox={document:{getElementById:el,querySelectorAll:()=>panels,querySelector:el,addEventListener:(n,f)=>events[n]=f,createElement:()=>el('temp')},window:{devicePixelRatio:2,addEventListener(){}},ResizeObserver:class{observe(){}},navigator:{},localStorage:{getItem:k=>store.get(k)||null,setItem:(k,v)=>store.set(k,v),removeItem:k=>store.delete(k)},requestAnimationFrame:f=>next=f,console,setTimeout,Blob,URL,Date};vm.createContext(sandbox);vm.runInContext(source,sandbox);return{g:sandbox.window.__deepmine,el,store,step(seconds){for(let i=0;i<seconds*60;i++){ms+=1000/60;next(ms)}},saved(){return JSON.parse(store.get(KEY))}}}
// Stat allocation has a finite budget, changes actual mechanics, persists and refunds.
let b=boot();const base=b.g.state();assert.equal(base.freePoints,3);b.g.allocateStat('strength',10);assert.equal(b.g.state().stats.strength,3);assert.equal(b.g.state().effective.power,base.effective.power+3);b.g.allocateStat('luck');assert.equal(b.g.state().stats.luck,0);b.g.resetStats();assert.equal(b.g.state().freePoints,3);b.g.allocateStat('dexterity');assert.equal(b.g.state().effective.speed,base.effective.speed);assert.equal(b.g.state().effective.interval,base.effective.interval/1.02);b.g.allocateStat('endurance');assert.equal(b.g.state().effective.duration,base.effective.duration+18);assert.equal(b.g.state().effective.bag,base.effective.bag+1);b.g.allocateStat('luck');assert(b.g.state().effective.crit>base.effective.crit);const reloaded=boot(b.saved());assert.equal(reloaded.g.state().stats.endurance,1);assert.equal(reloaded.g.state().freePoints,0);console.log('PASS stat effects, point budget, free reset and persistence');
// Entry really enforces requirements; locked mines cannot be entered through a call.
b=boot();assert.equal(b.g.start(1,'astral'),false);assert.equal(b.g.state().mode,'town');console.log('PASS locked mine entry guard');
// All mine resource families are generated, starting floors and checkpoint IDs are distinct.
const families={meadow:[0,1,2,3,4,5,6],grove:[0,7,8,2],crystal:[1,9,10,3,5],tide:[0,11,12,2,3],frost:[1,13,14,5],astral:[3,10,15,16,6],rail:[1,17,2,3],ember:[0,18,3,4,6],fossil:[1,19,2,3,5],fault:[1,20,2,3,6],canal:[1,21,2,3],lantern:[1,22,2,3,5],crown:[1,23,3,5,6],clay:[0,24,1,2],vault:[1,25,2,3,4],jade:[1,26,3,5,6],salt:[0,27,1,2],storm:[1,28,2,3,5],opal:[1,29,3,4,5]};const depths=Object.fromEntries(Object.keys(families).map(id=>[id,3]));for(const [id,pool]of Object.entries(families)){b=boot(seed({mineDepth:depths,total:1300,xp:9000}));assert(b.g.start(2,id));b.g.save();const save=b.saved(),run=save.activeRun,nodes=run.grid.flat().filter(t=>t.k==='ore');assert.equal(run.area,id);assert(nodes.length>50);assert(nodes.every(t=>pool.includes(t.ore)));assert(nodes.some(t=>t.core));const ui=boot(save);ui.g.closeSheet();assert.equal(ui.g.state().area,id);assert.equal(ui.g.state().floor,2);const before=ui.g.state().energy,duration=ui.g.state().effective.duration;ui.step(10);const use=before-ui.g.state().energy;assert(Math.abs(use-(id==='frost'?8:id==='ember'?11.5:id==='crown'?10.5:id==='jade'?10.8:10)*100/duration)<.1);}
console.log('PASS nineteen mine resource families and region-specific battery drain');
// First clear rewards occur once per area and do not unlock unrelated mine floors.
b=boot(seed({mineDepth:depths}));b.g.start(3,'grove');b.g.save();let save=b.saved(),run=save.activeRun;let stairs;run.grid.forEach((row,y)=>row.forEach((t,x)=>{if(t.k==='stairs')stairs={x:(x+.5)*42,y:(y+.5)*42}}));run.p={...stairs,face:1,angle:0};let q=boot(save);q.g.closeSheet();
q.el('interact').onclick();
assert.equal(q.g.state().floor,3,'finding the ladder alone does not clear the floor');
assert.equal(q.g.state().coins,4321);
assert.match(q.el('sheetBody').innerHTML,/광석 0\/11곳 채굴/);
assert.match(q.el('sheetBody').innerHTML,/지하 4층 진입 조건/);
run.floorOreMined=11;
q=boot(save);q.g.closeSheet();q.el('interact').onclick();
assert.equal(q.g.state().floor,3,'ore alone cannot power the stairs');
assert.match(q.el('sheetBody').innerHTML,/승강기 전원 미연결/);
const relayY=run.grid.findIndex(row=>row.some(t=>t.relay==='off'));
const relayX=run.grid[relayY].findIndex(t=>t.relay==='off');
assert(relayY>=18&&relayY<=28);
run.discovered=run.grid.map(row=>row.map(()=>1));
q=boot(save);q.g.closeSheet();q.g.showMap();
assert.match(q.el('sheetBody').innerHTML,/승강기 제어기까지 이동/);
run.p={x:(relayX+.5)*42,y:(relayY+.5)*42,face:1,angle:0};
q=boot(save);q.g.closeSheet();q.el('interact').onclick();q.g.save();
assert.equal(q.g.state().relayPending,false);
assert.equal(q.saved().activeRun.grid[relayY][relayX].relay,'on');
q.g.returnTown();
const checkpoint=q.saved().checkpoints.grove;
assert.equal(checkpoint.grid[relayY][relayX].relay,'on');
assert.equal(checkpoint.floorOreMined,11);
run.grid[relayY][relayX].relay='on';
run.p={...stairs,face:1,angle:0};
q=boot(save);q.g.closeSheet();q.el('interact').onclick();
assert.equal(q.g.state().floor,4);
assert.equal(q.g.state().floorOreMined,0,'the next floor starts a fresh objective');
assert.equal(q.g.state().coins,4721);
assert.equal(q.saved().mineDepth.grove,4);assert.equal(q.saved().mineDepth.crystal,3);
assert(q.saved().mineClears.grove);
const save2=q.saved();
Object.assign(save2.activeRun,{floor:3,p:{...stairs,face:1,angle:0},grid:run.grid,floorOreMined:11});
const repeat=boot(save2);repeat.g.closeSheet();repeat.el('interact').onclick();
assert.equal(repeat.g.state().floor,4);
assert.equal(repeat.g.state().coins,4721,'no repeat first-clear payout');
// A pre-update floor remains completable without respawning its previous map.
delete run.grid[relayY][relayX].relay;delete run.legacyGoal;run.floorOreMined=5;
const previous=boot({...save2,activeRun:run});previous.g.closeSheet();previous.el('interact').onclick();
assert.equal(previous.g.state().floor,4);
const deep=structuredClone(run);deep.floor=16;deep.floorOreMined=10;
const deepState=seed({mineDepth:{grove:16},activeRun:deep});
const deepRun=boot(deepState);deepRun.g.closeSheet();deepRun.el('interact').onclick();
assert.equal(deepRun.g.state().floor,17);
assert.equal(deepRun.g.state().coins,deepState.coins+1040);
const deepRepeat=boot({...deepRun.saved(),activeRun:deep});deepRepeat.g.closeSheet();deepRepeat.el('interact').onclick();
assert.equal(deepRepeat.g.state().coins,deepRun.g.state().coins);
console.log('PASS relay gating, map shortcut, checkpoint, legacy floor compatibility and deeper first-clear rewards');
// Existing 0.4 saves: no stats fields, seven ore slots, accumulated levels and gear survive.
const old=seed({xp:100,collection:{구리:15},total:15});delete old.stats;delete old.mineDepth;delete old.mineClears;old.activeRun={floor:2,gw:34,gh:42,p:{x:735,y:147,face:1,angle:0},grid:Array.from({length:42},()=>Array.from({length:34},()=>({k:'air',v:0}))),energy:80,bag:[1,2,0,0,0,0,0],runMined:3,elapsed:10,enemies:[],discovered:Array.from({length:42},()=>Array(34).fill(1))};b=boot(old);assert.equal(b.g.state().mode,'mine');assert.equal(b.g.state().area,'meadow');assert.equal(b.g.state().bag.length,30);assert.equal(b.g.state().bag[1],2);assert.equal(b.g.state().coins,4321);assert.equal(b.g.state().up.power,2);assert.equal(b.g.state().freePoints,10);console.log('PASS legacy save migration, seven-slot bag and retroactive stat points');
const modernBag=structuredClone(old);modernBag.activeRun.bag=Array(20).fill(0);modernBag.activeRun.bag[19]=2;b=boot(modernBag);assert.equal(b.g.state().bag[19],2);assert.equal(b.g.state().bag[20],0);
const preExpansion=structuredClone(old);preExpansion.activeRun.bag=Array(21).fill(0);preExpansion.activeRun.bag[20]=2;b=boot(preExpansion);assert.equal(b.g.state().bag[20],2);assert.equal(b.g.state().bag[23],0);
const lastRelease=structuredClone(old);
lastRelease.activeRun.bag=Array(27).fill(0);
lastRelease.activeRun.bag[26]=7;
b=boot(lastRelease);
assert.deepEqual(Array.from(b.g.state().bag.slice(26)),[7,0,0,0],'jade inventory survives the 30 mineral upgrade');
const priorBag=structuredClone(old);priorBag.activeRun.bag=Array(24).fill(0);priorBag.activeRun.bag[23]=2;b=boot(priorBag);assert.equal(b.g.state().bag.length,30);assert.equal(b.g.state().bag[23],2);assert.deepEqual(Array.from(b.g.state().bag.slice(24)),[0,0,0,0,0,0]);
const oldBag=structuredClone(old);
oldBag.activeRun.bag=Array(17).fill(0);
oldBag.activeRun.bag[16]=2;
oldBag.activeRun.grid[3][18]={k:'air',ore:0,hp:0};
b=boot(oldBag);assert.equal(b.g.state().bag[16],2);
assert.equal(b.g.state().floorOreMined,1,'older runs retain cleared ore cells when possible');
b.g.closeSheet();b.g.returnTown();b.g.closeSheet();b.g.showMine();
assert.equal(b.saved().checkpoints.meadow.floorOreMined,1);
console.log('PASS 17-slot save migration and retained floor progress in checkpoints');
// Skill consumes charge and damages adjacent nodes, with normal loot/capacity logic.
b=boot(seed({mineDepth:depths}));b.g.start(1,'meadow');b.g.save();save=b.saved();save.activeRun.skillCharge=100;save.activeRun.grid[6][17].hp=1;save.activeRun.p={x:735,y:231,face:1,angle:Math.PI/2};q=boot(save);q.g.closeSheet();const total=q.g.state().total;q.g.useSkill();assert.equal(q.g.state().skillCharge,0);assert(q.g.state().total>total);console.log('PASS charged area mining skill and actual loot');
