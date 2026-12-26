const fs=require('fs'),vm=require('vm'),assert=require('assert');const source=fs.readFileSync('dist/game.js','utf8'),KEY='deepmine_site_v4';
function seed(extra={}){return{version:4,coins:43210,best:3,unlocked:3,total:500,trips:2,earned:4321,xp:5000,up:{power:2,speed:1,bag:1,battery:1,light:1,refine:1},collection:{},claims:[],records:[],settings:{auto:false,sound:false,vibrate:false,sensitivity:1},intro:true,...extra}}
function boot(initial){const store=new Map(initial?[[KEY,JSON.stringify(initial)]]:[]),els=new Map(),events={};let next,ms=1000;const ctx=new Proxy({createLinearGradient:()=>({addColorStop(){}}),createRadialGradient:()=>({addColorStop(){}})},{get:(o,k)=>k in o?o[k]:()=>{}});function el(id){if(!els.has(id))els.set(id,{style:{},dataset:{},classList:{add(){},remove(){},toggle(){}},addEventListener(n,f){(this.events??={})[n]=f},setAttribute(){},focus(){},getContext:()=>ctx,getBoundingClientRect:()=>({left:0,top:0,width:390,height:844}),closest:()=>null,querySelectorAll:()=>[],firstElementChild:{style:{}}});return els.get(id)}const panels=['town','gear','stats','bag','quest','settings'].map(id=>{const e=el(id);e.dataset.panel=id;return e});const sandbox={document:{getElementById:el,querySelectorAll:()=>panels,querySelector:el,addEventListener:(n,f)=>events[n]=f,createElement:()=>el('temp')},window:{devicePixelRatio:2,addEventListener(){}},ResizeObserver:class{observe(){}},navigator:{},localStorage:{getItem:k=>store.get(k)||null,setItem:(k,v)=>store.set(k,v),removeItem:k=>store.delete(k)},requestAnimationFrame:f=>next=f,console,setTimeout,Blob,URL,Date};vm.createContext(sandbox);vm.runInContext(source,sandbox);return{g:sandbox.window.__deepmine,el,store,step(seconds){for(let i=0;i<seconds*60;i++){ms+=1000/60;next(ms)}},saved(){return JSON.parse(store.get(KEY))}}}

let b=boot(seed({owned:['bunny']})),g=b.g;let coins=g.state().coins;const base=g.state().effective;assert(g.buyItem('drill'));assert.equal(g.state().coins,coins-13000);assert.equal(g.buyItem('drill'),false);assert.equal(g.equip('stardrill'),false);assert(g.equip('drill'));assert(g.state().effective.interval<base.interval);assert.equal(g.state().effective.speed,base.speed);assert(g.buyItem('boots'));assert(g.equip('boots'));assert(g.state().effective.speed>base.speed);const fast=g.state().effective.interval;g.allocateStat('dexterity');assert.equal(g.state().effective.interval,fast/1.02);assert(!g.buyItem('bunny'));assert(g.equip('bunny'));assert(g.state().effective.speed>base.speed*1.2);g.save();let reload=boot(b.saved());assert.equal(reload.g.state().equipped.skin,'bunny');assert.equal(reload.g.state().equipped.tool,'drill');console.log('PASS purchase deduction, duplicate guard, ownership, separate speeds and skins persistence');
b=boot(seed({coins:0}));assert.equal(b.g.buyItem('drill'),false);assert.equal(b.g.state().coins,0);b.g.start();assert.equal(b.g.buyItem('pick'),false);assert.equal(b.g.useSupply('juice'),false);assert.equal(b.g.state().supplies.juice,2);b.g.closeSheet();b.step(20);assert(b.g.useSupply('juice'));assert.equal(b.g.state().supplies.juice,1);assert.equal(b.g.state().energy,100);const normal=b.g.state().effective.interval;assert(b.g.useSupply('snack'));assert(b.g.state().effective.interval<normal);assert.equal(b.g.useSupply('snack'),false);b.g.save();reload=boot(b.saved());assert(reload.g.state().effective.interval<normal);reload.g.closeSheet();reload.step(61);assert.equal(reload.g.state().effective.interval,normal);console.log('PASS supply consumption, full-energy guard, cookie expiration and reload');
b=boot(seed());g=b.g;assert(g.beginIdle('meadow'));assert.equal(g.beginIdle('meadow'),false);const job=g.state().idle,at=job.at;const one=g.idleReward(at+60000),cap=g.idleReward(at+86400000);assert.equal(cap,Math.floor(480*job.rate));assert.equal(g.idleReward(at-60000),0);const before=g.state().coins;const gain=g.claimIdle(false,at+3600000);assert.equal(g.state().coins,before+gain);assert.equal(g.idleReward(at+3600000),0);assert.equal(g.claimIdle(false,at+3600000),false);g.save();reload=boot(b.saved());assert.equal(reload.g.state().idle.rate,job.rate);assert.equal(reload.g.idleReward(at+3600000),0);assert.equal(reload.g.claimIdle(true,at+3600000),0);assert.equal(reload.g.state().idle,null);console.log('PASS offline accumulation, 8-hour cap, clock rollback, claim deduplication, persistence and stop');

b=boot(seed({stats:{strength:1,dexterity:4,endurance:0,luck:0}}));assert.equal(b.g.state().stats.dexterity,0);assert.equal(b.g.state().stats.strength,1);b.g.allocateStat('dexterity');b.g.save();reload=boot(b.saved());assert.equal(reload.g.state().stats.dexterity,1);console.log('PASS legacy agility refund and new focus persistence');

// Purchases now equip immediately; failed purchases must preserve loadout and money.
b=boot(seed());g=b.g;assert(g.buyItem('hammer'));assert.equal(g.state().equipped.tool,'hammer');const held=g.state().coins;assert.equal(g.buyItem('hammer'),false);assert.equal(g.state().coins,held);assert.equal(g.state().equipped.tool,'hammer');g.save();reload=boot(b.saved());assert.equal(reload.g.state().equipped.tool,'hammer');console.log('PASS immediate equip, failed purchase preservation, equipped item reload');
b=boot(seed());g=b.g;g.start();g.closeSheet();g.moveTo(17,6);b.step(5);assert(g.state().combo>0);const left=g.state().comboLeft;g.showGear();b.step(5);assert.equal(g.state().comboLeft,left);g.closeSheet();b.step(30);assert(g.state().particles<=150);console.log('PASS real mining combo, menu freeze and bounded particles');

b=boot(seed({coins:900000,total:2000,owned:['granite','quartermaster']}));g=b.g;
const wardrobeBase=g.state().effective;
assert(g.equip('granite'));
assert.equal(g.state().effective.power,wardrobeBase.power+3);
assert(g.state().effective.speed<wardrobeBase.speed);
assert(g.equip('quartermaster'));
assert(g.buyItem('surveybag'));
assert(g.buyItem('trailboots'));
assert(g.buyItem('coraldrill'));
g.showGear();
const gearHTML=b.el('sheetBody').innerHTML;
assert.equal((gearHTML.match(/data-gear-slot=/g)||[]).length,8);
for(const name of ['장거리 운반복','표본 채집 배낭','갱도 안전화','산호 정밀 드릴'])assert(gearHTML.includes(name));
assert(gearHTML.includes('wardrobePreview'));
g.save();reload=boot(b.saved());
assert.equal(reload.g.state().equipped.skin,'quartermaster');
assert.equal(reload.g.state().equipped.pack,'surveybag');
assert.equal(reload.g.state().equipped.tool,'coraldrill');
console.log('PASS role-specific skin effects, expansion purchases, equipped overview and save reload');

b=boot(seed({xp:96,total:100,permits:[],unlocked:1,best:1,coins:10000,
 up:{power:1,speed:1,bag:1,battery:1,light:1,refine:1},
 toolLevels:{pick:3},toolMastery:{pick:45},revision:6}));
g=b.g;
assert.equal(g.state().effective.power,12);
g.showShop();
const shop=b.el('sheetBody').innerHTML;
assert(shop.includes('채굴 피해 12 → 8'),'the iron pick comparison includes current mastery and enhancement');
assert(shop.includes('채굴 피해 12 → 16 / 10초간 타격 약 15회 → 12회'),'the hammer shows its true speed and damage tradeoff');
assert(g.start(1));
g.returnTown();
const result=b.el('sheetBody').innerHTML;
assert(result.includes('일반 광석 추천 도구 바위 망치'));
assert(!result.includes('강철 곡괭이 상점에서 보기'),'a weaker replacement is still sold but never recommended over the current tool');
assert(result.includes('버섯 숲 입장까지 채굴 피해 11 증가 후 봉인석 파괴 필요'));
assert(g.buyItem('hammer'));
assert.equal(g.state().effective.power,16);
assert.equal((1/g.state().effective.interval).toFixed(2),'1.18');
console.log('PASS mining tool preview matches the equipped result and recommendations respect trained equipment');

b=boot(seed({coins:5000000,total:9600,xp:6500}));
g=b.g;
const startingGear=g.state().effective;
for(const [slot,id] of Object.entries({hands:'pulsegloves',feet:'springboots',pack:'fieldpack',tool:'firepick'})){
 assert(g.buyItem(id));
 assert.equal(g.state().equipped[slot],id);
 assert.equal(g.buyItem(id),false);
}
assert.equal(g.state().coins,5000000-37500-288000-324000-3360000);
const expedition=g.state().effective;
assert.equal(expedition.bag,startingGear.bag+60);
assert.equal(expedition.duration,startingGear.duration+90);
assert.equal(expedition.power,startingGear.power+26);
assert(Math.abs(expedition.interval*1.25-startingGear.interval)<1e-6);
assert(expedition.speed>startingGear.speed);
g.save();reload=boot(b.saved());
assert.deepEqual(reload.g.state().equipped,g.state().equipped);
assert(reload.g.start(1,'meadow'));
reload.g.closeSheet();
assert(reload.g.beginDash());
assert.equal(reload.g.state().dashCooldown,4);
console.log('PASS new expedition equipment costs, capacity, damage, speed, reloading and four-second dash');
