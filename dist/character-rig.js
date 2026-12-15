(()=>{'use strict';
// Every component is a separate complete source image; no sprite sheet slicing.
const images={},api={ready:false,failed:[],pose,draw};window.DeepmineCharacterRig=api;
const manifest=window.DeepmineRigManifest||{};let pending=2;
for(const [key,entry] of Object.entries(manifest)){if(key!=='torso'&&key!=='back')continue;const img=images[key]=new Image();const done=()=>{if(--pending===0)api.ready=!api.failed.length};img.onload=done;img.onerror=()=>{api.failed.push(key);done()};img.src=entry.src}
function pose(state){
 const torso=Math.sin(state.angle||0)<-.62?'back':'torso';
 const phase=(state.distance||0)*Math.PI/27;
 return {torso,bob:-4*Math.sin(phase)**2*(state.blend||0)};
}
function component(ctx,key,x,y,height,anchor=.5,alpha=1){
 const img=images[key],m=manifest[key];if(!img?.complete||!img.naturalWidth||!m)return;
 const [l,t,r,b]=m.bounds,scale=height/(b-t),width=(r-l)*scale;
 ctx.save();ctx.globalAlpha*=alpha;
 // Draw the full original, preserving aspect ratio; transparent margins don't move the pivot.
 ctx.drawImage(img,x-width*anchor-l*scale,y-t*scale,m.width*scale,m.height*scale);ctx.restore();
}
function draw(ctx,state){
 const {torso,bob}=pose(state);
 ctx.save();
 ctx.translate(state.x,state.y+bob);
 ctx.scale(state.face<0?-1:1,1);
 ctx.fillStyle='#b98237';
 ctx.beginPath();
 ctx.ellipse(0,-1,10,6,0,0,Math.PI*2);
 ctx.fill();
 if(api.ready)component(ctx,torso,0,-38,38);
 else{
  ctx.fillStyle='#278886';
  ctx.beginPath();
  ctx.ellipse(0,-13,13,15,0,0,Math.PI*2);
  ctx.fill();
 }
 ctx.restore();
 return true;
}
})();
