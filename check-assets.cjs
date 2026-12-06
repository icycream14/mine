const fs=require('fs'),path=require('path'),crypto=require('crypto'),assert=require('assert');
const root=path.join(__dirname,'dist'),html=fs.readFileSync(path.join(root,'index.html'),'utf8');
for(const filename of ['game.js','style.css','character-rig.js','rig-manifest.js','reference2483-art.js', 'reference-art.js', 'reference-art.css', 'pixel-art.js', 'equipment-art.js']){
 const bytes=fs.readFileSync(path.join(root,filename)),hash=crypto.createHash('sha256').update(bytes).digest('hex').slice(0,10),ext=path.extname(filename),stem=path.basename(filename,ext),expected=`${stem}.${hash}${ext}`;
 const refs=[...html.matchAll(/(?:src|href)="([^"]+)"/g)].map(m=>m[1]).filter(p=>p===filename||p.startsWith(stem+'.')&&p.endsWith(ext));
 assert.deepEqual(refs,[expected],`${filename}: stale or duplicate runtime reference`);
 assert(fs.readFileSync(path.join(root,expected)).equals(bytes),`${expected}: bundle differs from source`);
 const fingerprints=fs.readdirSync(root).filter(name=>new RegExp(`^${stem}\\.[0-9a-f]{8,64}\\${ext}$`).test(name));
 assert.deepEqual(fingerprints,[expected],`${filename}: obsolete fingerprinted bundles remain in dist`);
}
for(const m of html.matchAll(/(?:src|href)="([^"?#]+)(?:[?#][^"]*)?"/g)){
 const ref=m[1];if(/^(?:https?:|data:|#)/.test(ref))continue;
 assert(fs.existsSync(path.join(root,ref)),`missing referenced asset ${ref}`);
}
for(const name of ['chest','charger']){
 const sprite=fs.readFileSync(path.join(root,'assets','cave-props',name+'.webp'));
 assert.equal(sprite.toString('ascii',0,4),'RIFF',name+' has a valid WebP container');
 assert.equal(sprite.toString('ascii',8,12),'WEBP');
 assert(sprite.length<18000,name+' is optimized for mobile');
}
console.log('PASS runtime references match source SHA256 and every local HTML asset exists');
