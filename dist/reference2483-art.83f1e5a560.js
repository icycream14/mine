(()=>{'use strict';
// Independent full images, never cropped from a collage or sprite sheet.
// Decorate the existing atlas API without replacing player pose work or skins.
const atlas=window.DeepminePixelArt;if(!atlas)return;
const originals=atlas.draw.bind(atlas),images={};
const replacements={miner0:'miner',amethyst:'amethyst',pickaxe:'pickaxe',cavefloor:'cavefloor',cavefloor2:'cavefloor',cavefloor3:'cavefloor'};
for(const key of new Set(Object.values(replacements))){const img=images[key]=new Image();img.onload=()=>window.dispatchEvent(new Event('deepmine-pixel-ready'));img.onerror=()=>console.error('Reference asset unavailable:',key);img.src='assets/reference2483/'+key+'.png'}
window.DeepmineReferenceArt={drawFloor(ctx,x,y,w,h){const img=images.cavefloor;if(!img?.complete||!img.naturalWidth)return false;
 ctx.save();ctx.imageSmoothingEnabled=true;ctx.fillStyle='#263346';ctx.fillRect(x,y,w,h);
 // A large world-anchored texture avoids 42-pixel diagonal wallpaper and camera swimming.
 const size=336;ctx.globalAlpha*=.45;
 for(let yy=Math.floor(y/size)*size;yy<y+h;yy+=size)for(let xx=Math.floor(x/size)*size;xx<x+w;xx+=size)ctx.drawImage(img,xx,yy,size,size);
 ctx.restore();return true}};
atlas.draw=function(ctx,key,x,y,w,h,alpha=1){const img=images[replacements[key]];
 if(!img?.complete||!img.naturalWidth)return originals(ctx,key,x,y,w,h,alpha);
 ctx.save();ctx.imageSmoothingEnabled=true;ctx.globalAlpha*=alpha;ctx.drawImage(img,x,y,w,h);ctx.restore();return true;
};
})();
