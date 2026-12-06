const fs=require('fs'),vm=require('vm');
let harness=fs.readFileSync('check-game.cjs','utf8').split('g.closeSheet();assert.equal')[0];
harness=harness.replace("fs.readFileSync('dist/game.js','utf8')","fs.readFileSync('dist/game.js','utf8').replace('window.__deepmine=', 'window.__testEval=code=>eval(code);window.__deepmine=')");
harness+=`
for(const [tool,max] of [['pick',1],['ironpick',2],['hammer',3],['drill',3],['excavator',5],['laser',3]]){
 box.window.__testEval(\`mode='mine';paused=false;gw=12;gh=12;grid=Array.from({length:12},()=>Array.from({length:12},()=>({k:'rock',hp:100000,max:100000})));discovered=grid.map(r=>r.map(()=>true));p={x:5.5*T,y:5.5*T,face:1,angle:0};save.equipped.tool='\`+tool+\`';attackClock=0;\`);
 assert.equal(g.dig(6,5),true);
 const changed=box.window.__testEval('grid.flatMap((r,y)=>r.map((t,x)=>({x,y,hp:t.hp}))).filter(t=>t.hp<100000)');
 assert.equal(changed.length,max,tool);
 assert(changed.every(t=>tool==='drill'||tool==='laser'?t.x>=6&&t.x<=8&&t.y===5:Math.abs(t.x-6)<=1&&Math.abs(t.y-5)<=1));
 assert(changed.every(t=>t.hp>0));
 assert.equal(g.dig(10,10),false);
 console.log('PASS '+tool+' target cap, local bounds, individual HP and remote rejection');
}
`;
harness+=`
box.window.__testEval("grid=Array.from({length:12},()=>Array.from({length:12},()=>({k:'rock',hp:100,max:100})));p={x:200,y:200};");
assert.equal(box.window.__testEval('wallMask(5,5)'),15);
box.window.__testEval("grid[4][5].k='air'");assert.equal(box.window.__testEval('wallMask(5,5)'),14);
box.window.__testEval("grid[5][6].k='air'");assert.equal(box.window.__testEval('wallMask(5,5)'),12);
box.window.__testEval('connectedWallDraw(5,5,grid[5][5])');
const shapes=box.window.__testEval('oreArt.map(art=>art.facets[0])');
assert.equal(shapes.length,20,'all current minerals have a sprite');
assert.equal(new Set(shapes).size,shapes.length,'each mineral has a distinct outline');
assert.equal(box.window.__testEval('new Set(ores.map((_,i)=>oreIcon(i))).size'),shapes.length,'the catalog displays all 20 mineral icons');
box.window.__testEval("mode='mine';bag=ores.map((_,i)=>i===0?3:0);bagTab='cargo';showBag()");
assert.equal((el('sheetBody').innerHTML.match(/class="ore-icon"/g)||[]).length,1,'the bag lists only carried minerals');
box.window.__testEval("bagTab='collection';showBag()");
assert.equal((el('sheetBody').innerHTML.match(/class="ore-icon"/g)||[]).length,20,'the catalog lists all minerals');
assert.equal(box.window.__testEval("new Set(items.filter(item=>item.slot==='tool').map(itemIcon)).size"),11,'every mining tool has a distinguishable shop icon');
const oreBefore=box.window.__testEval('JSON.stringify(grid[5][5])');for(let i=0;i<shapes.length;i++)box.window.__testEval('oreFormationDraw(5,5,{ore:'+i+',rich:'+(i%2===0)+',core:'+(i%5===0)+'})');assert.equal(box.window.__testEval('JSON.stringify(grid[5][5])'),oreBefore,'visual formation drawing cannot mutate collision tiles');
box.window.__testEval("grid[5][5]={k:'ore',ore:4,hp:100,max:100,vein:'a'};grid[4][5]={k:'ore',ore:4,hp:100,max:100,vein:'a'};grid[5][6]={k:'ore',ore:4,hp:100,max:100,vein:'a'};grid[6][5]={k:'ore',ore:5,hp:100,max:100,vein:'a'}");assert.equal(box.window.__testEval('oreVeinMask(5,5,grid[5][5])'),3,'only matching mineral members connect visually');
assert.deepEqual(box.window.__testEval('[100,75,50,25].map(hp=>oreFracture({hp,max:100}))'),[0,1,2,3]);box.window.__testEval('oreVeinDraw(5,5,grid[5][5]);grid[5][5].hp=25;oreFractureDraw(5,5,grid[5][5])');assert.equal(box.window.__testEval('grid[5][5].hp'),25,'vein and fracture overlays are visual only');
console.log('PASS connected wall masks update after local tile destruction and render without mutation');
`;
harness+=`
g.returnTown();g.closeSheet();g.start();g.closeSheet();
assert(box.window.__testEval('veins.size')>0);assert(box.window.__testEval('veins.size')<=18);
assert(box.window.__testEval("(()=>{const stairs=grid.flat().filter(t=>t.k==='stairs');return stairs.length===1&&grid[0].every(t=>t.k==='bedrock')})()"));
const part=box.window.__testEval("(()=>{for(let y=1;y<gh-1;y++)for(let x=1;x<gw-1;x++){const t=tile(x,y),v=t.vein&&veins.get(t.vein);if(v?.parts.size>1)return {x,y,id:t.vein};}})()");
box.window.__testEval(\`p={x:(\`+part.x+\`+.5)*T,y:(\`+part.y+\`-.5)*T,face:1,angle:0};save.equipped.tool='pick';attackClock=0;grid[\`+part.y+\`][\`+part.x+\`].hp=1;\`);
const before=g.state().total;g.dig(part.x,part.y);const earned=g.state().total-before;assert(earned>0);assert.equal(g.dig(part.x,part.y),false);assert.equal(g.state().total,before+earned);
assert(!box.window.__testEval('veins.get('+JSON.stringify(part.id)+').parts.has('+JSON.stringify(part.x+','+part.y)+')'));
g.save();const saved=JSON.parse(store.get('deepmine_site_v4'));const exposed=saved.activeRun.grid.flat().filter(t=>t.exposed).length;assert(exposed>0);
assert(box.window.__testEval('restoreRun('+JSON.stringify(saved.activeRun)+')'));assert.equal(g.state().total,before+earned);assert.equal(g.dig(part.x,part.y),false);
console.log('PASS connected vein generation, partial removal, neighbor exposure, duplicate guard and run restoration');
`;
harness+=`
box.window.__testEval("save.xp=5000;bag=ores.map((o,i)=>o.min<=3?2:3)");
const protectedBefore=box.window.__testEval('bag.filter((n,i)=>i>=4).reduce((a,b)=>a+b,0)');
assert(box.window.__testEval('remoteSell()')>0);assert.equal(box.window.__testEval('remoteSell()'),false);
assert.equal(box.window.__testEval('bag.filter((n,i)=>i>=4).reduce((a,b)=>a+b,0)'),protectedBefore);
box.window.__testEval('save.total=100;save.repeatClaims=0');assert.equal(box.window.__testEval('claimRepeat()'),150);assert.equal(box.window.__testEval('claimRepeat()'),false);
g.returnTown();g.closeSheet();box.window.__testEval('save.coins=10000');assert(box.window.__testEval('upgradeFacility()'));assert.equal(box.window.__testEval('save.facility'),1);g.beginIdle('meadow');const rate=g.state().idle.rate;assert(box.window.__testEval('upgradeFacility()'));assert(g.state().idle.rate>rate);
g.save();assert.equal(JSON.parse(store.get('deepmine_site_v4')).facility,2);
console.log('PASS remote sale protects deeper minerals and rejects duplicate sale; repeat quest deduplication; facility growth updates active production and persists');
`;
harness+=`
assert(box.window.__testEval(\`(()=>{for(const m of mines)for(let sample=0;sample<15;sample++){area=m.id;floor=1+sample;generate(floor);const seen=new Set(['17,3']),queue=[[17,3]];for(let n=0;n<queue.length;n++){const [x,y]=queue[n];for(const [dx,dy] of [[1,0],[-1,0],[0,1],[0,-1]]){const a=x+dx,b=y+dy,k=a+','+b,t=tile(a,b);if(!t||t.k==='bedrock'||seen.has(k))continue;seen.add(k);queue.push([a,b])}}for(let y=0;y<gh;y++)for(let x=0;x<gw;x++)if(tile(x,y).k==='stairs'&&!seen.has(x+','+y))return false;}return true})()\`));
const veinSizes=box.window.__testEval("(()=>{const out=[];for(const m of mines){area=m.id;floor=15;generate(floor);for(const v of veins.values()){out.push(v.total);for(const key of v.parts){const [x,y]=key.split(',').map(Number);if(tile(x,y).veinTotal!==v.total)return [-1]}}}return out})()");assert(Math.max(...veinSizes)<=8);assert(Math.max(...veinSizes)>=5,'deep floors generate a bounded large vein');assert(!veinSizes.includes(-1));
assert.deepEqual(box.window.__testEval('[0,1,2,3,5,9,16].map(veinTopology)'),['seam','seam','seam','irregular','cluster','cluster','cluster']);
assert.deepEqual(box.window.__testEval("shapedVeinChoices(0,2,5,5,6,5,1,0,[[7,5],[6,6],[6,4]])"),[[7,5]],'metal seam continues along the wall');assert.deepEqual(box.window.__testEval("shapedVeinChoices(9,3,5,5,7,5,1,0,[[8,5],[6,6],[6,4]])"),[[6,6],[6,4]],'crystal cluster grows back toward its seed');
assert.equal(box.window.__testEval("oreAllowedAt('meadow',3,10,11,3)"),false);assert.equal(box.window.__testEval("oreAllowedAt('meadow',3,10,12,3)"),true);assert.equal(box.window.__testEval("oreAllowedAt('tide',15,10,25,12)"),true);assert.equal(box.window.__testEval("oreAllowedAt('crystal',15,10,25,12)"),false);assert.equal(box.window.__testEval("oreAllowedAt('astral',15,10,23,16)"),false);assert.equal(box.window.__testEval("oreAllowedAt('astral',15,10,24,16)"),true);
assert.equal(box.window.__testEval("oreAllowedAt('grove',15,8,14,8)"),true);assert.equal(box.window.__testEval("oreAllowedAt('grove',15,32,14,8)"),false);assert.equal(box.window.__testEval("oreAllowedAt('crystal',15,17,14,10)"),true);assert.equal(box.window.__testEval("oreAllowedAt('crystal',15,17,21,10)"),false);assert.equal(box.window.__testEval("oreAllowedAt('tide',15,30,25,12)"),false);assert.equal(box.window.__testEval("oreAllowedAt('frost',15,17,26,14)"),true);assert.equal(box.window.__testEval("oreAllowedAt('frost',15,17,22,14)"),false);assert.equal(box.window.__testEval("oreAllowedAt('astral',15,17,27,16)"),true);assert.equal(box.window.__testEval("oreAllowedAt('astral',15,4,27,16)"),false);
assert(box.window.__testEval("(()=>{for(const m of mines)for(const f of [1,3,5,10,15]){area=m.id;floor=f;generate(f);for(let y=0;y<gh;y++)for(let x=0;x<gw;x++){const t=tile(x,y);if(t.k!=='ore')continue;if(t.starter){if(y>8||!m.pool.includes(t.ore))return false;continue}if((t.veinIndex||0)>0)continue;if(!oreAllowedAt(m.id,f,x,y,t.ore))return false}}return true})()"),'generated rare deposits obey mine, floor and depth rules');
const hiddenStats=box.window.__testEval("(()=>{area='crystal';floor=15;generate(floor);const parts=grid.flat().filter(t=>t.k==='ore'&&t.vein);return {hidden:parts.filter(t=>t.hidden).length,visible:parts.filter(t=>!t.hidden).length,valid:parts.filter(t=>t.hidden).every(t=>t.veinTotal>=3),shaped:parts.every(t=>t.veinShape===veinTopology(t.ore)),basicVisible:parts.filter(t=>t.ore<=1&&t.veinIndex<3).every(t=>!t.hidden),rareVisible:parts.filter(t=>t.ore>1&&t.veinIndex<2).every(t=>!t.hidden)}})()");assert(hiddenStats.hidden>0);assert(hiddenStats.visible>0);assert(hiddenStats.valid);assert(hiddenStats.shaped);assert(hiddenStats.basicVisible);assert(hiddenStats.rareVisible);
box.window.__testEval("mode='mine';p={x:17.5*T,y:3.5*T,face:1,angle:0};energy=100;bag=ores.map(()=>0);runMined=0;elapsed=0;enemies=[]");g.save();const hiddenRun=JSON.parse(store.get('deepmine_site_v4')).activeRun;assert(hiddenRun.grid.flat().some(t=>t.hidden));assert(box.window.__testEval('restoreRun('+JSON.stringify(hiddenRun)+')'));assert(box.window.__testEval('grid.flat().some(t=>t.hidden)'),'hidden vein state survives save and restore');
box.window.__testEval("grid=Array.from({length:12},()=>Array.from({length:12},()=>({k:'rock',hp:100,max:100})));const id='reveal';grid[5][3]={k:'ore',ore:3,hp:10,max:10,vein:id,veinTotal:4};grid[5][4]={k:'ore',ore:3,hp:10,max:10,vein:id,veinTotal:4,hidden:true};grid[5][5]={k:'ore',ore:3,hp:10,max:10,vein:id,veinTotal:4,hidden:true};veins=new Map([[id,{id,ore:3,total:4,parts:new Set(['3,5','4,5','5,5'])}]]);p={x:3.5*T,y:4.5*T,face:1,angle:0};save.equipped.tool='hammer';bag=ores.map(()=>0);attackClock=0");
const hiddenHp=box.window.__testEval('grid[5][4].hp');assert.equal(box.window.__testEval('digOne(4,5,true)'),false,'area mining cannot pass through hidden ore');assert.equal(box.window.__testEval('grid[5][4].hp'),hiddenHp);box.window.__testEval('breakVeinPart(3,5,grid[5][3])');assert.equal(box.window.__testEval('grid[5][4].hidden'),false);assert.equal(box.window.__testEval('grid[5][4].exposed'),true);
box.window.__testEval("grid[5][4].hidden=true;grid[5][4].exposed=false;p={x:4.5*T,y:4.5*T,face:1,angle:0};attackClock=0;bag=ores.map(()=>0);bag[0]=bagMax()");assert.equal(g.dig(4,5),false);assert.equal(box.window.__testEval('grid[5][4].hidden'),true,'a full bag cannot reveal hidden ore');box.window.__testEval('bag=ores.map(()=>0)');assert(box.window.__testEval('(()=>{const a=autoTarget();return !a||a.x!==4||a.y!==5})()'),'automatic targeting ignores hidden ore');assert.equal(box.window.__testEval('digOne(4,5)'),true);assert.equal(box.window.__testEval('grid[5][4].hidden'),false,'direct local mining reveals the selected ore');
box.window.__testEval("grid=Array.from({length:12},()=>Array.from({length:12},()=>({k:'rock',hp:100,max:100})));const id='collapse';const parts=new Set();for(let x=3;x<8;x++){grid[5][x]={k:'ore',ore:3,hp:1,max:10,vein:id,veinTotal:5};parts.add(x+',5')}veins=new Map([[id,{id,ore:3,total:5,parts}]]);impactRings=[]");const collapseBefore=box.window.__testEval("effects.filter(e=>e.text==='광맥 완전 붕괴!').length"),ringBefore=box.window.__testEval('impactRings.length');for(let x=3;x<8;x++)box.window.__testEval('breakVeinPart('+x+',5,grid[5]['+x+'])');assert.equal(box.window.__testEval("effects.filter(e=>e.text==='광맥 완전 붕괴!').length"),collapseBefore+1,'large vein collapse fires exactly once');assert.equal(box.window.__testEval('impactRings.length'),ringBefore+3);assert(box.window.__testEval('impactRings.slice(-3).every((r,i,a)=>!i||r.at>a[i-1].at)'),'collapse rings animate in sequence');
console.log('PASS 135 generated maps, mineral-specific vein shapes, hidden reveal and staged final collapse');
`;
harness+=`
g.returnTown();g.closeSheet();box.window.__testEval("save.total=300;save.coins=10000;save.equipped.tool='pick'");const power0=g.state().effective.power;
assert.equal(box.window.__testEval("buyItem('earthseal')"),false);assert(box.window.__testEval("claimRelic('earthseal')"));assert.equal(g.state().effective.power,power0+4);assert.equal(box.window.__testEval("claimRelic('earthseal')"),false);
assert(box.window.__testEval('enhanceTool()'));assert.equal(g.state().effective.power,power0+6);g.save();assert.equal(JSON.parse(store.get('deepmine_site_v4')).toolLevels.pick,1);
g.closeSheet();g.start();g.closeSheet();box.window.__testEval("save.equipped.tool='hammer';bag=ores.map(()=>0);grid=grid.map(r=>r.map(t=>t.k==='bedrock'?t:{k:'rock',hp:10000,max:10000}));p={x:17.5*T,y:3.5*T,face:1,angle:0};attackClock=0;");
g.useSupply('bomb');assert(box.window.__testEval("grid.every((r,y)=>r.every((t,x)=>t.hp===10000||t.k==='bedrock'||(Math.abs(x-17)<=1&&Math.abs(y-3)<=1)))"));
box.window.__testEval("bag[0]=4;bag[4]=2;grid[3][17]={k:'air'}");g.returnTown();const soldCoins=g.state().coins;g.closeSheet();assert(box.window.__testEval('resumeCheckpoint()'));assert.equal(g.state().coins,soldCoins);assert.equal(g.state().bag.reduce((a,b)=>a+b,0),0);assert.equal(box.window.__testEval('grid[3][17].k'),'air');assert.equal(box.window.__testEval('resumeCheckpoint()'),false);
console.log('PASS relic eligibility and deduplication, persistent tool enhancement, bomb cap with hammer, checkpoint preserves grid without resale');
`;
harness+=`
g.returnTown();g.closeSheet();box.window.__testEval('save.coins=100000;save.warehouse=0;save.idle={mine:"meadow",at:Date.now()-12*3600000,rate:2}');const banked=g.idleReward();assert.equal(banked,960);assert(box.window.__testEval('upgradeWarehouse()'));assert.equal(box.window.__testEval('idleMinutes()'),600);assert.equal(g.idleReward(),0);
box.window.__testEval('save.warehouse=6');assert.equal(box.window.__testEval('upgradeWarehouse()'),false);
const normalized=box.window.__testEval('validate(JSON.parse(JSON.stringify(save)))');assert.equal(normalized.warehouse,6);assert.equal(normalized.toolLevels.pick,1);assert(normalized.owned.includes('earthseal'));
g.closeSheet();g.start();g.closeSheet();box.window.__testEval('save.xp=5000;save.protectedOres=[0];bag=ores.map(()=>0);bag[0]=5');assert.equal(box.window.__testEval('remoteSell()'),false);assert.equal(g.state().bag[0],5);
console.log('PASS warehouse old-cap settlement, new cap and maximum, save normalization and explicit mineral protection');
`;
harness+=`box.window.__testEval("blast=false;save.equipped.tool='pick'");assert.equal(box.window.__testEval("miningSound({k:'dirt'},false)"),'dirt');assert.equal(box.window.__testEval("miningSound({k:'ore',ore:4},false)"),'gem');box.window.__testEval("save.equipped.tool='hammer'");assert.equal(box.window.__testEval("miningSound({k:'rock'},false)"),'hammer');box.window.__testEval("blast=true");assert.equal(box.window.__testEval("miningSound({k:'rock'},true)"),'blast');console.log('PASS material and tool sound selection with bounded heavy impact');`;
harness+=`g.returnTown();g.closeSheet();const cp=box.window.__testEval('JSON.parse(JSON.stringify(save))');cp.checkpoints.bogus={area:'bogus'};cp.checkpoints.crystal={area:'crystal',grid:[]};box.window.__cpInput=cp;const checked=box.window.__testEval('validate(window.__cpInput)');assert(!checked.checkpoints.bogus);assert(!checked.checkpoints.crystal);assert(Object.values(checked.checkpoints).length>0);console.log('PASS corrupted checkpoint isolation preserves valid saved exploration');`;
harness+=`
box.window.__testEval("blast=false;area='meadow';floor=1;generate(1);mode='mine';p={x:17.5*T,y:3.5*T,face:1,angle:0};save.equipped.tool='pick';save.equipped.skin='granite';attackClock=0;grid[3][18]={k:'rock',hp:999,max:999};Math.random=()=>.99");
const baseDamage=box.window.__testEval('power()');g.dig(18,3);
assert.equal(box.window.__testEval('999-grid[3][18].hp'),Math.round(baseDamage*1.25));
box.window.__testEval("attackClock=0;grid[3][18]={k:'dirt',hp:999,max:999}");
g.dig(18,3);assert.equal(box.window.__testEval('999-grid[3][18].hp'),baseDamage);
console.log('PASS granite workwear bonus affects hard rock without amplifying dirt damage');
`;
harness+=`
box.window.__testEval("blast=false;save.equipped.tool='pick';save.toolMastery.pick=0;combo=0;comboLeft=0;feverLeft=0;floorOreMined=0;bag=ores.map(()=>0);grid[3][17]={k:'air'};p={...center(17,3),angle:0,face:1};Math.random=()=>.99");
const trainingPower=g.state().effective.power;
for(let i=0;i<15;i++){
 box.window.__testEval("attackClock=0;grid[3][18]={k:'ore',ore:0,hp:1,max:1};");
 assert(g.dig(18,3));
 if(i===8)assert.equal(g.state().feverLeft,0);
 if(i===9)assert.equal(g.state().feverLeft,8);
}
assert.equal(g.state().mastery,1);
assert.equal(g.state().combo,15);
assert.equal(g.state().floorOreMined,15);
assert.equal(g.state().effective.power,trainingPower+1);
assert.equal(g.state().bag[0],15);
assert.equal(g.dig(18,3),false,'a depleted tile cannot award more mastery');
g.save();
const trainedSave=JSON.parse(store.get('deepmine_site_v4'));
assert.equal(trainedSave.toolMastery.pick,15);
assert.equal(trainedSave.activeRun.floorOreMined,15);
console.log('PASS first fever at 10, mastery after 15 deposits, and persisted floor progress');
`;
vm.runInNewContext(harness,{require,console,Blob,URL,setTimeout});
