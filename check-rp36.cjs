const fs=require('fs'),vm=require('vm');
const harness=fs.readFileSync('check-game.cjs','utf8').split('g.closeSheet();assert.equal')[0]
 .replace("fs.readFileSync('dist/game.js','utf8')","fs.readFileSync('dist/game.js','utf8').replace('window.__deepmine=', 'window.inspectEntry=code=>eval(code);window.__deepmine=')");
vm.runInNewContext(harness+';('+verify.toString()+')()', {require,console,Blob,URL,setTimeout});
function verify(){
 const read=box.window.inspectEntry;
 const hit=dataset=>el('sheetBody').events.click({target:{closest:()=>({dataset,disabled:false})}});
 const panel=()=>read('openPanel');
 g.closeSheet();
 box.window.location={reload(){reloads++}};
 let reloads=0;
 const buy=id=>{hit({rpSelect:id});hit({rpBuy:id})};
 const html=()=>el('sheetBody').innerHTML;
 assert(read("(()=>{save.up.speed=15;save.stats.dexterity=30;save.rpRanks.haste=100;const old=interval();save.rpRanks.haste++;return interval()<old})()"));
 for(const lv of [10,11,15,20,50])assert.equal(read('rpReward('+lv+')'),lv-7);
 read("save=fresh();save.rebirths=10;save.owned.push('granite');save.rpRanks.power=3;save.coins=9999999;showShop()");
 assert.equal(read("rpBalance()"),24);
 for(const id of read("rpSkins.map(g=>g.id)")){
  assert(!html().includes('data-buy="'+id+'"'));
  assert(!g.buyItem(id));
 }
 hit({act:'rpStore'});hit({rpTab:'skins'});assert(html().includes('정찰 작업복'));
 buy('granite');assert.equal(read('rpBalance()'),24);
 const original=box.localStorage.setItem;
 box.localStorage.setItem=()=>{throw Error('full')};buy('bunny');box.localStorage.setItem=original;
 assert(read("!save.owned.includes('bunny')&&save.equipped.skin==='basic'&&rpBalance()===24"));
 buy('bunny');buy('bunny');
 assert(read("save.owned.includes('bunny')&&save.equipped.skin==='bunny'&&rpBalance()===21&&save.coins===9999999"));
 hit({rpTab:'perks'});buy('power');
 assert(read("save.rpRanks.power===4&&rpBalance()===17"));
 read("save.xp=xpAt(20);save.permits=mineDisplayOrder.slice(0,6).map(m=>m.id);save.unlocked=5;showRebirth()");
 assert(read("rebirthStatus().ready"));assert(html().includes('17 RP → 30 RP'));
 el('ascend').onclick();el('ascend').onclick();assert.equal(reloads,1);
 read("save=validate(JSON.parse(localStorage.getItem(KEY)));restarting=false;save.resetId=sessionReset;localStorage.setItem(KEY,JSON.stringify(save))");
 assert(read("save.rebirths===11&&rpBalance()===30&&save.rpRanks.power===4&&save.equipped.skin==='bunny'&&save.owned.includes('granite')"));
 console.log('PASS level 20 gives 13 RP on rebirth 11, rank 4, no gold skins, legacy ownership, rollback and reload');
 read("showRP()");hit({rpTab:'artifacts'});
 for(const id of ['sparkCore','pulseRune','breath']){buy(id);buy(id)}
 assert.equal(read("rpBalance()"),11);
 read("save=validate(JSON.parse(localStorage.getItem(KEY)));save.equipped.skin='basic';Math.random=()=>.99");
 assert(g.start(1));g.closeSheet();assert.equal(g.state().skillCharge,100);
 read("p={...center(10,10),face:1,angle:0};grid=grid.map(row=>row.map(()=>({k:'air'})));grid[10][11]={k:'ore',ore:0,hp:9999,max:9999};discovered=grid.map(row=>row.map(()=>true));skillCharge=106");
 assert(g.useSkill());
 assert.equal(read('9999-grid[10][11].hp'),read('3*power()'));assert.equal(g.state().skillCharge,6);
 read('energy=50;weakSpot={target:grid[10][11],tx:11,ty:10,start:elapsed-.5,end:elapsed+.5};strongStrike()');
 assert.equal(read('energy'),53);
 console.log('PASS three passive effects in mine and no duplicate deductions');
 assert(read(`mineDisplayOrder.slice(1).every((m,i)=>{
  const prior=mineDisplayOrder[i],half=Math.floor(m.oldHP/2);
  const s=validate({...fresh(),sealVersion:1,sealHP:{[m.id]:half}});
  return m.sealHP>m.oldHP&&m.sealHP>prior.sealHP&&m.defense>prior.defense&&
   Math.abs(s.sealHP[m.id]/m.sealHP-half/m.oldHP)<=.5/m.sealHP+1e-8&&validate(s).sealHP[m.id]===s.sealHP[m.id];
 })`));
 console.log('PASS one-time seal health migration and ascending difficulty for every gate');
}
