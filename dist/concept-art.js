(()=>{'use strict';
// Each source is an independently generated image, never a sliced sheet.
const files={idle:'miner-idle.png',stepA:'miner-step-a.png',stepB:'miner-step-b.png',work:'miner-work.png',amethyst:'amethyst.png'};
const images={};
const api={ready:false,failed:[],files,draw(ctx,key,x,y,w,h){const image=images[key];if(!image?.complete||!image.naturalWidth)return false;ctx.save();ctx.imageSmoothingEnabled=true;ctx.drawImage(image,x,y,w,h);ctx.restore();return true}};
window.DeepmineConceptArt=api;
let pending=Object.keys(files).length;
for(const [key,file] of Object.entries(files)){const image=images[key]=new Image();const done=()=>{if(--pending===0){api.ready=!api.failed.length;window.dispatchEvent(new Event('deepmine-concept-ready'))}};image.onload=done;image.onerror=()=>{api.failed.push(key);console.error('Concept asset unavailable:',file);done()};image.src='assets/concept/'+file}
})();
