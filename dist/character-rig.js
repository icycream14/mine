(()=>{'use strict';
// Every component is a separate complete source image; no sprite sheet slicing.
const images={},api={ready:false,failed:[],pose,draw};window.DeepmineCharacterRig=api;
const manifest=window.DeepmineRigManifest||{};let pending=Object.keys(manifest).length;
for(const [key,entry] of Object.entries(manifest)){const img=images[key]=new Image();const done=()=>{if(--pending===0)api.ready=!api.failed.length};img.onload=done;img.onerror=()=>{api.failed.push(key);done()};img.src=entry.src}
function pose(s){
 const weight=Math.max(0,Math.min(1,s.blend||0)),phase=(s.distance||0)/52*Math.PI*2;
 const stride=Math.sin(phase)*weight,back=Math.sin(s.angle||0)<-.62;
 const working=!!s.working,progress=Math.max(0,Math.min(1,s.attackPhase||0));
 const lift=working?Math.pow(Math.sin(progress*Math.PI),.72):0;
 // Damage is immediate. Phase zero is contact, followed by recoil and recovery.
 const aim=Number.isFinite(s.aim)?s.aim:Math.atan2(Math.sin(s.angle||0),Math.abs(Math.cos(s.angle||0)));
 return {back,torso:back?'back':'torso',stride,bob:-Math.abs(Math.sin(phase*2))*.35*weight,
   leftLeg:stride*.24,rightLeg:-stride*.24,leftLift:Math.max(0,stride)*1.7,rightLift:Math.max(0,-stride)*1.7,farArm:-stride*.18,
   nearArm:working?aim-Math.PI/2-lift*.62:stride*.18-.13,
   toolAngle:working?aim-lift*.62:.9+stride*.09,recoil:working?Math.max(0,1-progress*6):0};
}
function component(ctx,key,x,y,height,anchor=.5,alpha=1){
 const img=images[key],m=manifest[key];if(!img?.complete||!img.naturalWidth||!m)return;
 const [l,t,r,b]=m.bounds,scale=height/(b-t),width=(r-l)*scale;
 ctx.save();ctx.globalAlpha*=alpha;
 // Draw the full original, preserving aspect ratio; transparent margins don't move the pivot.
 ctx.drawImage(img,x-width*anchor-l*scale,y-t*scale,m.width*scale,m.height*scale);ctx.restore();
}
function limb(ctx,key,x,y,angle,height,alpha=1){ctx.save();ctx.translate(x,y);ctx.rotate(angle);component(ctx,key,0,0,height,.5,alpha);ctx.restore()}
function tool(ctx,kind){
 ctx.strokeStyle='#131b2c';ctx.lineWidth=1.4;ctx.lineJoin='round';
 function path(points,fill){ctx.beginPath();points.forEach(([x,y],i)=>i?ctx.lineTo(x,y):ctx.moveTo(x,y));ctx.closePath();ctx.fillStyle=fill;ctx.fill();ctx.stroke()}
 if(kind.icon==='drill'){
  path([[-7,-5],[9,-5],[12,-2],[12,4],[-7,4]],kind.id==='laser'?'#49b8c4':'#e8ab2d');
  path([[11,-4],[22,0],[11,4]],'#a7bec9');
  ctx.strokeStyle='#54677d';ctx.lineWidth=1;for(let x=13;x<19;x+=3){ctx.beginPath();ctx.moveTo(x,-2);ctx.lineTo(x+2,2);ctx.stroke()}
 }else{
  path([[-8,-2],[16,-2],[16,2],[-8,2]],'#a77a45');
  if(kind.icon==='hammer')path([[11,-9],[21,-9],[21,9],[11,9]],'#9baabb');
  else path([[12,-11],[17,-9],[21,-2],[20,10],[16,5],[14,-2],[9,-7]],'#b9cbd1');
 }
}
function draw(ctx,s){if(!api.ready)return false;const v=pose(s);
 ctx.save();ctx.translate(s.x,s.y);ctx.scale(s.face<0?-1:1,1);ctx.imageSmoothingEnabled=true;
 const bounce=v.bob,hip=-8;
 limb(ctx,'arm',-9,-22+bounce,v.farArm,19,.78);
 limb(ctx,'leg',-5-v.stride*.7,hip-v.leftLift,v.leftLeg,19,.85);limb(ctx,'leg',6+v.stride*.7,hip-v.rightLift,v.rightLeg,19);
 component(ctx,v.torso,-1,-49+bounce,43,.5);
 // Shoulder, wrist, glove and tool share the same arm transform.
 const shoulderX=10,shoulderY=-21+bounce;
 const armAngle=v.nearArm;
 ctx.save();ctx.translate(shoulderX,shoulderY);ctx.rotate(armAngle);
 if(!v.back||s.working){
  ctx.save();ctx.translate(0,16.5);ctx.rotate(v.toolAngle-armAngle);tool(ctx,s.tool||{});ctx.restore();
 }
 component(ctx,'arm',0,0,19,.5);ctx.restore();
 ctx.restore();return true;
}
})();
