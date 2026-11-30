const fs=require('fs'),vm=require('vm'),assert=require('assert');
let fallback=0,events=0;const loaded=[];
const window={DeepminePixelArt:{draw(){fallback++;return true}},dispatchEvent(){events++}};
class Image{constructor(){loaded.push(this);this.complete=false;this.naturalWidth=0}}
vm.runInNewContext(fs.readFileSync('dist/reference2483-art.js','utf8'),{window,Image,Event:class{},console});
const ctx={globalAlpha:1,save(){},restore(){},drawImage(...args){this.last=args}};
window.DeepminePixelArt.draw(ctx,'miner0',1,2,40,53);assert.equal(fallback,1);
for(const img of loaded){assert(fs.existsSync('dist/'+img.src));img.complete=true;img.naturalWidth=1024;img.onload()}
for(const key of ['miner0','amethyst','pickaxe','cavefloor','cavefloor2','cavefloor3']){
 window.DeepminePixelArt.draw(ctx,key,1,2,40,53);assert.deepEqual(ctx.last.slice(1),[1,2,40,53]);
}
assert.equal(fallback,1);window.DeepminePixelArt.draw(ctx,'robot0',0,0,40,53);assert.equal(fallback,2);assert.equal(events,4);
assert.equal(loaded.length,4);
console.log('PASS four independent assets, fallback during loading, retained robot atlas, full-image drawing and cache invalidation');
