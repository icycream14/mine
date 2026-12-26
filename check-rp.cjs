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
 for(const view of ['showStats','showShop','showRebirth']){
  read(view+'()');assert(html().includes('data-act="rpStore"'));
  hit({act:'rpStore'});assert.equal(panel(),'rpStore');assert(html().includes('보유 0 RP'));
  buy('power');assert.equal(read('rpBalance()'),0);
 }
 read("const legacyRP=fresh();legacyRP.rebirths=1;delete legacyRP.rpRanks;save=validate(legacyRP);showRP()");
 assert.equal(read("rpBalance()"),3);
 hit({rpSelect:'power'});assert(html().includes('구매 확정'));hit({act:'rpStore'});hit({rpBuy:'power'});
 assert.equal(read("rpBalance()"),3);
 const initial=read('power()');
 buy('power');hit({rpBuy:'power'});
 assert.equal(read("rpBalance()"),2);assert(read('power()')>initial);
 buy('power');buy('bag');assert.equal(read("rpBalance()"),0);
 assert.equal(read("save.rpRanks.power"),2);
 read("save=validate(JSON.parse(localStorage.getItem(KEY)))");
 assert.equal(read('rpBalance()'),0);
 assert.throws(()=>read("validate({...save,rpRanks:{power:3}})"));
 assert.throws(()=>read("validate({...save,rpRanks:{haste:-1}})"));
 console.log('PASS legacy credit, 3 entry points, cost tiers, cancel, replay and reload');
 read("save=fresh();save.rebirths=10;showRP()");
 const set=box.localStorage.setItem;
 box.localStorage.setItem=()=>{throw Error('blocked')};buy('time');
 assert.equal(read('rpBalance()'),30);box.localStorage.setItem=set;
 read("mode='mine';showRP()");buy('time');assert.equal(read('rpBalance()'),30);
 read("mode='town';showRP()");
 const old=read("[power(),interval(),bagMax(),skillGain(),duration()]");
 for(const id of ['power','haste','bag','charge','time']){
  for(let i=0;i<3;i++)buy(id);
  assert.equal(read("save.rpRanks."+id),3);
 }
 assert.equal(read('rpBalance()'),0);
 assert(read('power()')>old[0]);assert(read('interval()')<old[1]);
 assert.equal(read('bagMax()'),old[2]+24);assert.equal(read('skillGain()'),old[3]+6);
 assert.equal(read('duration()'),old[4]+135);
 assert.equal(read("rpBalance(validate(JSON.parse(JSON.stringify(compactSave(save,true)))))"),0);
 console.log('PASS all passive effects, three ranks, storage rollback, mine guard, compact restore');
 read("save=fresh();save.rebirths=1;showRP()");buy('bag');
 read("save.xp=xpAt(10);save.permits=mineDisplayOrder.slice(0,6).map(m=>m.id);save.unlocked=5;showRebirth()");
 assert(html().includes('2 RP → 5 RP'));
 el('ascend').onclick();el('ascend').onclick();assert.equal(reloads,1);
 read("save=validate(JSON.parse(localStorage.getItem(KEY)))");
 assert.equal(read("rpBalance()"),5);assert.equal(read('bagMax()'),28);
 assert.equal(read('rpBalance(fresh())'),0);
 console.log('PASS second rebirth retains purchase and balance and grants exactly 3 RP');
}
