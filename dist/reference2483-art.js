(()=>{'use strict';
// Independent full images, never cropped from a collage or sprite sheet.
// Decorate the existing atlas API without replacing player pose work or skins.
const atlas=window.DeepminePixelArt;if(!atlas)return;
const originals=atlas.draw.bind(atlas),images={};
const replacements={miner0:'miner',amethyst:'amethyst',pickaxe:'pickaxe',cavefloor:'cavefloor',cavefloor2:'cavefloor',cavefloor3:'cavefloor'};
for(const key of new Set(Object.values(replacements))){const img=images[key]=new Image();img.onload=()=>window.dispatchEvent(new Event('deepmine-pixel-ready'));img.onerror=()=>console.error('Reference asset unavailable:',key);img.src='assets/reference2483/'+key+'.png'}
atlas.draw=function(ctx,key,x,y,w,h,alpha=1){const img=images[replacements[key]];
 if(!img?.complete||!img.naturalWidth)return originals(ctx,key,x,y,w,h,alpha);
 ctx.save();ctx.imageSmoothingEnabled=true;ctx.globalAlpha*=alpha;ctx.drawImage(img,x,y,w,h);ctx.restore();return true;
};
})();
