const fs=require('fs'),vm=require('vm');
let harness=fs.readFileSync('check-game.cjs','utf8').split('g.closeSheet();assert.equal')[0];
harness=harness.replace("fs.readFileSync('dist/game.js','utf8')","fs.readFileSync('dist/game.js','utf8').replace('window.__deepmine=', 'window.__motionEval=code=>eval(code);window.__deepmine=')");
harness+=`
for(const [angle,expected] of [[0,0],[Math.PI,0],[-Math.PI/2,-Math.PI/2],[Math.PI/2,Math.PI/2]]){box.window.__motionEval('p.angle='+angle);assert(Math.abs(box.window.__motionEval('conceptToolAim()')-expected)<1e-9)}
const poses=[];box.window.DeepmineConceptArt={ready:true,draw:(ctx,key)=>{poses.push(key);return true}};
g.closeSheet();run(.2);assert.equal(poses.at(-1),'idle');
g.moveTo(875,395);run(1);assert(poses.includes('stepA'));assert(poses.includes('stepB'));
box.window.__motionEval("route=[];input=null;keys.clear();mode='mine';gw=12;gh=12;grid=Array.from({length:12},()=>Array.from({length:12},()=>({k:'rock',hp:999,max:999})));discovered=grid.map(r=>r.map(()=>true));p={x:5.5*T,y:5.5*T,face:1,angle:0};locomotion.lastMove=-10;attackClock=0");
g.dig(6,5);run(.02);assert.equal(poses.at(-1),'work');
const before=box.window.__motionEval('locomotion.distance');
box.window.__motionEval('moveVec(1,0,.1)');
assert.equal(box.window.__motionEval('locomotion.distance'),before,'blocked movement must not advance footsteps');
box.window.__motionEval("mode='town';route=[];attackClock=0;locomotion.lastMove=-10");run(.2);assert.equal(poses.at(-1),'idle');
box.window.__motionEval("save.owned.push('robot');save.equipped.skin='robot'");const length=poses.length;run(.1);assert.equal(poses.length,length,'owned skins retain their original renderer');
box.window.__motionEval("mode='mine';gw=12;gh=12;energy=100;grid=Array.from({length:12},()=>Array.from({length:12},()=>({k:'air'})));discovered=grid.map(r=>r.map(()=>true));p={x:5.5*T,y:5.5*T,face:1,angle:0};grid[4][5]={k:'ore',ore:0,hp:999,max:999};attackClock=0;save.settings.auto=true;keys.add('d')");
const xBefore=g.state().p.x;run(.1);
assert(g.state().p.x>xBefore);
assert(box.window.__motionEval('grid[4][5].hp')<999,'walking must allow adjacent ore mining');
box.window.__motionEval('attackClock=0;save.settings.auto=false;grid[4][5].hp=999');
run(.1);assert.equal(box.window.__motionEval('grid[4][5].hp'),999,'walking respects the auto toggle');
box.window.__motionEval("attackClock=0;actionHeld=true;save.owned.push('mole');save.equipped.skin='mole'");
const rigFrames=[];box.window.DeepmineCharacterRig={ready:true,supportsWorkwear:true,draw:(ctx,state)=>rigFrames.push(state)};
run(.1);assert(rigFrames.some(frame=>frame.working&&frame.moving&&frame.skin==='mole'));
box.window.__motionEval("keys.clear();actionHeld=false;save.settings.auto=false;attackClock=0;p={x:6*T-10.1,y:5.5*T,face:1,angle:0};grid[5][6]={k:'rock',hp:999,max:999};keys.add('d')");
const wallX=g.state().p.x;run(.1);
assert.equal(g.state().p.x,wallX);
assert(box.window.__motionEval('grid[5][6].hp')<999,'walking straight into rock mines the physical contact with auto off');
box.window.__motionEval("attackClock=0;keys.add('s');p.y=5.5*T;grid[5][6].hp=999");
const wallY=g.state().p.y;run(.1);
assert(g.state().p.y>wallY);
assert(box.window.__motionEval('grid[5][6].hp')<999,'sliding along a blocked axis still mines the wall');
box.window.__motionEval("keys.clear();area='meadow';floor=1;generate(1)");
assert(box.window.__motionEval('grid[6][17].max>=7'));
console.log('PASS straight and diagonal wall contact, and stronger generated first-floor ores');
console.log('PASS adjacent mining while walking, auto toggle, and shared workwear mining pose');
console.log('PASS distance-driven walking, idle and mining poses, blocked movement and preserved skins');
`;
vm.runInNewContext(harness,{require,console,Blob,URL,setTimeout});
// Validate independently generated files and a complete/error-aware load path.
const images=[];const box={window:{dispatchEvent(){}},Event:class{},console,Image:class{constructor(){images.push(this)}set src(v){this.path=v}}};vm.createContext(box);vm.runInContext(fs.readFileSync('dist/concept-art.js','utf8'),box);
for(const image of images){const bytes=fs.readFileSync('dist/'+image.path);if(bytes.toString('hex',0,8)!=='89504e470d0a1a0a')throw Error('invalid PNG');image.complete=true;image.naturalWidth=1024;image.onload()}
if(!box.window.DeepmineConceptArt.ready)throw Error('art did not become ready');
console.log('PASS all five separate concept PNG files load before switching renderer');
