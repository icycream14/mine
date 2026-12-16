const fs=require('fs'),vm=require('vm'),assert=require('assert');
const images=[],window={};
vm.runInNewContext(fs.readFileSync('dist/rig-manifest.js','utf8'),{window});
class Image{constructor(){images.push(this)}set src(v){this.path=v}}
vm.runInNewContext(fs.readFileSync('dist/character-rig.js','utf8'),{window,Image,Math,Number});
const rig=window.DeepmineCharacterRig;assert.equal(rig.ready,false);
for(const img of images){const b=fs.readFileSync('dist/'+img.path);assert.equal(b.toString('hex',0,8),'89504e470d0a1a0a');img.complete=true;img.naturalWidth=1024;img.onload()}
assert(rig.ready);assert.equal(images.length,2);assert.equal(rig.pose({angle:-Math.PI/2}).torso,'back');assert.equal(rig.pose({angle:Math.PI/2}).torso,'torso');
const calls=[];const ctx=new Proxy({globalAlpha:1,drawImage(...args){calls.push(args)}},{get:(o,k)=>k in o?o[k]:()=>{}});
for(const angle of [0,Math.PI/2,-Math.PI/2,Math.PI])for(const phase of [0,.1,.4,.7,.99])rig.draw(ctx,{x:0,y:0,angle,face:Math.cos(angle)<0?-1:1,working:true,attackPhase:phase,tool:{icon:'pick'}});
for(const [img,x,y,w,h] of calls){const m=Object.values(window.DeepmineRigManifest).find(m=>m.src===img.path);assert(Math.abs(w/h-m.width/m.height)<1e-10,'full original image retains its aspect ratio');assert([x,y,w,h].every(Number.isFinite))}
const fittedImages=[];
const fittedWindow={
 DeepmineCharacterRig:{draw:()=>false}, DeepminePixelArt:{draw:()=>false},
 DeepmineConceptArt:{draw:()=>false}, DeepmineReferenceArt:{drawFloor:()=>false}
};
const fittedSandbox={
 window:fittedWindow,Image:class{constructor(){fittedImages.push(this);this.naturalWidth=144;this.naturalHeight=200}},
 document:{createElement(){
  const source={drawImage(){},getImageData(x,y,w,h){return {data:new Uint8ClampedArray(w*h*4).fill(255)}},putImageData(){}};
  return {getContext:()=>source};
 }}
};
for(const file of ['equipment-art.js','reference-art.js'])vm.runInNewContext(fs.readFileSync('dist/'+file,'utf8'),fittedSandbox);
for(const img of fittedImages){assert(fs.existsSync('dist/'+img.src));if(img.onload)img.onload()}
assert(!fittedImages.some(img=>/\/(walk|mine)\.png$/.test(img.src)),'walk and impact keep the body asset stable');
const motion=fittedWindow.DeepmineEquipmentArt;
const still=motion.gait({blend:0,distance:0,angle:0});
const step=motion.gait({blend:1,distance:7,angle:0});
assert(!('feet' in step)&&!('elbow' in step));
assert(step.bob<still.bob);
assert(Math.abs(motion.gait({distance:27,blend:1}).bob)<1e-8);
assert(images.every(img=>/torso|back/.test(img.path)));
assert(motion.gait({dashing:true}).lean>step.lean);
for(const icon of ['pick','hammer','drill']){
 const tool={id:icon,icon};
 for(const contact of [{x:37,y:-11},{x:1,y:-51},{x:3,y:18},{x:38,y:17}]){
  const state={contact,tool,working:true,attackPhase:0};
  const m=motion.gait(state);
  const aim=m.angleToTool+m.correction;
  const x=m.shoulder.x+Math.cos(aim)*(m.tipDistance+m.gap);
  const y=m.shoulder.y+10+Math.sin(aim)*(m.tipDistance+m.gap);
  const worldX=x*Math.cos(m.lean)-y*Math.sin(m.lean);
  const worldY=x*Math.sin(m.lean)+y*Math.cos(m.lean)-10+m.brace+m.bob;
  assert(Math.hypot(worldX-contact.x,worldY-contact.y)<1e-6,'the striking edge and its spark meet the same wall point');
  const recovered=motion.gait({...state,returning:true,attackPhase:.95});
  const still=motion.gait({tool});
  assert.equal(recovered.fall,0,'no second downswing into a broken tile');
  assert(Math.abs(recovered.angleToTool-still.angleToTool)<1e-8);
  assert(Math.abs(recovered.grip.x-still.grip.x)<1e-8);
 }
}
console.log('PASS tool contact, returning wrist and cancelled follow-up after a break');
const frontFrames=[];
const swing={working:true,contact:{x:38,y:-12},tool:{id:'pick',icon:'pick'}};
const hit=motion.gait(swing),raised=motion.gait({...swing,attackPhase:.66});
assert(hit.angleToTool+hit.lean-raised.angleToTool-raised.lean>2.3);
assert(hit.brace-raised.brace>9);
let strokes=0;
const paths=new Proxy({arc(x,y,r,a,b){
 assert([x,y,r,a,b].every(Number.isFinite)&&r>0);
 strokes++;
}},{get:(o,k)=>k in o?o[k]:()=>{}});
for(const effects of [false,true])for(const eco of [false,true]){
 strokes=0;
 const state={...swing,effects,eco,gear:{},strong:true};
 motion.layer(paths,false,hit,state,()=>{});
 assert.equal(strokes,effects?(eco?2:4):0);
}
console.log('PASS overhead arc, body recoil and scalable first-contact trail');
const fittedCtx=new Proxy({drawImage(...args){frontFrames.push(args)}},{get:(o,k)=>k in o?o[k]:()=>{}});
const drawFitted=fittedWindow.DeepmineCharacterRig.drawFitted;
const model={x:0,y:0,angle:0,face:1,skin:'basic',gear:{feet:'dashboots'},tool:{id:'pick'}};
for(const state of [{},{moving:true,blend:1,distance:12},{working:true,attackPhase:0},{dashing:true}]){
 assert(drawFitted(fittedCtx,{...model,...state}));
}
assert(frontFrames.every(args=>args[0]===frontFrames[0][0]),'idle, walk, hit and dash retain the same cached torso');
assert(frontFrames.every(args=>args[7]===frontFrames[0][7]&&args[8]===frontFrames[0][8]),'body width and height do not jump between motion states');
assert(drawFitted(fittedCtx,{...model,rear:true}));
assert.notEqual(frontFrames.at(-1)[0],frontFrames[0][0]);
console.log('PASS fitted miner keeps torso scale across movements, stable walking gait and rear view');
let harness=fs.readFileSync('check-game.cjs','utf8').split('g.closeSheet();assert.equal')[0];
harness=harness.replace("fs.readFileSync('dist/game.js','utf8')","fs.readFileSync('dist/game.js','utf8').replace('window.__deepmine=', 'window.__rigEval=code=>eval(code);window.__deepmine=')");
harness+=`
const renders=[];box.window.DeepmineCharacterRig={ready:true,draw:(ctx,s)=>renders.push({...s})};
g.closeSheet();g.moveTo(875,395);run(.6);assert(renders.some(s=>s.blend>.8));
g.showGear();const frozen=renders.at(-1);run(1);assert.equal(renders.at(-1).distance,frozen.distance);assert.equal(renders.at(-1).blend,frozen.blend);assert.equal(renders.at(-1).working,frozen.working);
g.closeSheet();box.window.__rigEval('route=[];keys.clear();input=null');run(.5);assert(renders.at(-1).blend<.001);
box.window.__rigEval("mode='mine';gw=12;gh=12;grid=Array.from({length:12},()=>Array.from({length:12},()=>({k:'rock',hp:999,max:999})));discovered=grid.map(r=>r.map(()=>true));energy=100;p={x:5.5*T,y:5.5*T,face:1,angle:0}");
const before=box.window.__rigEval('locomotion.distance');box.window.__rigEval('moveVec(1,0,.1)');assert.equal(box.window.__rigEval('locomotion.distance'),before);
box.window.__rigEval('locomotion.blend=1;locomotion.moving=false;attackClock=0');g.dig(6,5);run(.01);assert(renders.at(-1).working,'blocked mining renders immediate contact even before walk blend settles');assert.equal(renders.at(-1).blend,0);
box.window.__rigEval('p.angle=-Math.PI/2;locomotion.visualPitch=0;syncRigMotion(.025,true)');
const visualPitch=box.window.__rigEval('locomotion.visualPitch');
assert(visualPitch<0&&visualPitch>-Math.PI/2,'direction changes ease instead of flipping the torso in one frame');
box.window.__rigEval('attackClock=0;p.angle=-Math.PI+.12;p.face=-1;locomotion.visualPitch=0;for(let i=0;i<7;i++){syncRigMotion(.025,true);conceptPlayerDraw()}');
assert(renders.slice(-7).every(s=>s.face===-1&&!s.rear&&Math.abs(s.angle)<.13),'horizontal reversal mirrors the rig without turning through a rear pose');
box.window.__rigEval('p.angle=-Math.PI/2;syncRigMotion(.025,true);for(let i=0;i<20;i++)syncRigMotion(.025,false);conceptPlayerDraw()');
assert(renders.at(-1).rear&&renders.at(-1).blend<.001,'a brief northward input settles facing north after stopping');
box.window.__rigEval('p={x:100,y:100,face:1,angle:0};locomotion.moving=false;attackClock=interval();miningPose={x:142,y:100,cycle:attackClock};enemies=[{x:110,y:70,hp:10,max:10,cool:1}]');
box.window.__rigEval('conceptPlayerDraw()');assert(renders.at(-1).aim>0,'a nearby enemy cannot change an in-progress swing toward a wall');
box.window.__rigEval('attackClock=miningPose.cycle/2;feverLeft=7;conceptPlayerDraw()');assert.equal(renders.at(-1).attackPhase,.5,'changing speed never snaps an in-progress animation');
box.window.__rigEval('attackClock=0;save.settings.auto=false;elapsed=0;enemies[0].cool=2;update(.001);conceptPlayerDraw()');
assert(renders.at(-1).aim< -1,'the next swing aims at the target actually hit');
box.window.__rigEval('attackClock=0;syncRigMotion(.1,false)');assert.equal(box.window.__rigEval('miningPose'),null,'finished attacks clear their target pose');
box.window.__rigEval("p={...center(5,5),face:1,angle:0};grid[5][6]={k:'rock',hp:1,max:1};attackClock=0;save.settings.effects=true;save.settings.auto=true;dig(6,5);conceptPlayerDraw()");
assert(renders.at(-1).returning,'a broken tile recovers even if automatic mining is enabled');
assert(box.window.__rigEval("impactRings.some(r=>r.x===miningPose.contact.x&&r.y===miningPose.contact.y)"));
box.window.__rigEval('syncRigMotion(.02,false);attackClock=0;syncRigMotion(.025,false);conceptPlayerDraw()');
assert.equal(renders.at(-1).release,0,'the next unoccupied frame stays at rest');
const sim=box.window.__rigEval;
for(const eco of [true,false])for(const enabled of [true,false]){
 sim('particles=[];impactRings=[];save.settings.eco='+eco+';save.settings.effects='+enabled);
 for(const [critical,broken] of [[false,false],[true,false],[true,true]]){
  sim("miningImpact(6,5,{k:'ore',ore:0},"+critical+","+broken+");drawMiningEffects();particles.forEach(drawFragment)");
  assert.equal(sim('particles.some(a=>a.spark)'),enabled);
  if(enabled)assert.equal(sim('impactRings.at(-1).shatter'),broken);
 }
 assert.equal(sim('impactRings.length'),enabled?3:0);
 assert(sim('particles.length')<=(eco?14:46));
}
console.log('PASS regular, critical, break, eco and disabled FX');
console.log('PASS gameplay rig movement, menu freeze, smooth stop, blocked footsteps and immediate mining contact');
`;
vm.runInNewContext(harness,{require,console,Blob,URL,setTimeout});
