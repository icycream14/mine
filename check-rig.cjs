const fs=require('fs'),vm=require('vm'),assert=require('assert');
const images=[],window={};
vm.runInNewContext(fs.readFileSync('dist/rig-manifest.js','utf8'),{window});
class Image{constructor(){images.push(this)}set src(v){this.path=v}}
vm.runInNewContext(fs.readFileSync('dist/character-rig.js','utf8'),{window,Image,Math,Number});
const rig=window.DeepmineCharacterRig;assert.equal(rig.ready,false);
for(const img of images){const b=fs.readFileSync('dist/'+img.path);assert.equal(b.toString('hex',0,8),'89504e470d0a1a0a');img.complete=true;img.naturalWidth=1024;img.onload()}
assert(rig.ready);assert.equal(images.length,4);assert.equal(rig.pose({angle:-Math.PI/2}).torso,'back');assert.equal(rig.pose({angle:Math.PI/2}).torso,'torso');
for(const d of [0,5,13,26,39,52,65]){const a=rig.pose({distance:d,blend:1});assert(Math.abs(a.leftLeg+a.rightLeg)<1e-10);assert(a.leftLift>=0&&a.rightLift>=0);assert(!(a.leftLift>0&&a.rightLift>0),'only the travelling foot lifts');assert.equal(rig.pose({distance:d,blend:0}).leftLeg,0)}
const calls=[];const ctx=new Proxy({globalAlpha:1,drawImage(...args){calls.push(args)}},{get:(o,k)=>k in o?o[k]:()=>{}});
for(const angle of [0,Math.PI/2,-Math.PI/2,Math.PI])for(const phase of [0,.1,.4,.7,.99])rig.draw(ctx,{x:0,y:0,angle,face:Math.cos(angle)<0?-1:1,working:true,attackPhase:phase,tool:{icon:'pick'}});
for(const [img,x,y,w,h] of calls){const m=Object.values(window.DeepmineRigManifest).find(m=>m.src===img.path);assert(Math.abs(w/h-m.width/m.height)<1e-10,'full original image retains its aspect ratio');assert([x,y,w,h].every(Number.isFinite))}
const arm=rig.pose({working:true,aim:.57,attackPhase:0});assert(Math.abs(arm.nearArm+Math.PI/2-arm.toolAngle)<1e-10,'contact grip and tool share direction');
console.log('PASS independent rig loading, directional torso, opposing gait, idle feet, full image aspect and contact grip');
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
box.window.__rigEval('p.angle=-Math.PI/2;locomotion.visualAngle=0;syncRigMotion(.025,true)');
const visualAngle=box.window.__rigEval('locomotion.visualAngle');assert(visualAngle<0&&visualAngle>-Math.PI/2,'direction changes ease instead of flipping the torso in one frame');
box.window.__rigEval('p={x:100,y:100,face:1,angle:0};locomotion.moving=false;attackClock=interval();miningPose={x:200,y:100};enemies=[{x:110,y:70,hp:10,max:10,cool:1}]');
box.window.__rigEval('conceptPlayerDraw()');assert(renders.at(-1).aim< -1,'nearby enemy overrides a stale mined-tile aim');
box.window.__rigEval('attackClock=0;syncRigMotion(.1,false)');assert.equal(box.window.__rigEval('miningPose'),null,'finished attacks clear their target pose');
console.log('PASS gameplay rig movement, menu freeze, smooth stop, blocked footsteps and immediate mining contact');
`;
vm.runInNewContext(harness,{require,console,Blob,URL,setTimeout});
