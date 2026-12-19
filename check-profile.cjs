const fs=require('fs'),vm=require('vm');
let harness=fs.readFileSync('check-game.cjs','utf8').split('g.closeSheet();assert.equal')[0];
harness=harness.replace("fs.readFileSync('dist/game.js','utf8')","fs.readFileSync('dist/game.js','utf8').replace('window.__deepmine=', 'window.inspectProfile=code=>eval(code);window.__deepmine=')");
vm.runInNewContext(harness+';('+test.toString()+')()', {require,console,Blob,URL,setTimeout});
function test(){
 const read=box.window.inspectProfile,primary='deepmine_site_v4',saved=()=>JSON.parse(store.get(primary));
 const tap=act=>el('sheetBody').events.click({target:{closest:()=>({dataset:{act},disabled:false})}});
 let reloads=0;
 box.window.location={reload(){reloads++}};
 assert(el('sheetBody').innerHTML.includes('id="playerName"'));
 el('playerName').value='  감나무  ';el('firstTrip').onclick();
 assert.equal(saved().nickname,'감나무');
 assert.equal(el('playerTitle').textContent,'감나무');
 assert.equal(read("validate({...fresh(),nickname:undefined}).nickname"),'');
 assert.equal(read("validate({...fresh(),nickname:'<script>'}).nickname"),'');
 assert.equal(read("cleanName('가'.repeat(12))").length,12);
 g.start(1);read('save.coins=815;save.xp=120;save.total=16');g.save();
 tap('settings');assert(el('sheetBody').innerHTML.includes('data-act="resetGame"'));
 tap('editName');
 for(const bad of ['  ','<script>','가'.repeat(13),'---']){
  el('playerName').value=bad;el('saveName').onclick();assert.equal(saved().nickname,'감나무');
 }
 el('playerName').value='광부  7';el('saveName').onclick();
 assert.equal(saved().nickname,'광부 7');
 assert.equal(saved().coins,815);assert(saved().activeRun);
 assert.equal(read('validate(JSON.parse(localStorage.getItem(KEY))).nickname'),'광부 7');
 tap('resetGame');el('resetWord').value='초기';el('resetWord').oninput();el('eraseGame').onclick();
 assert.equal(reloads,0);assert.equal(saved().coins,815);
 tap('settings');assert.equal(read('openPanel'),'settings');
 store.set('other','keep');store.set(primary+'_run','stale');store.set('deepmine_demo_v1','stale');
 tap('resetGame');el('resetWord').value='초기화';el('resetWord').oninput();
 const write=box.localStorage.setItem;
 box.localStorage.setItem=()=>{throw Error('blocked')};el('eraseGame').onclick();
 assert.equal(saved().coins,815);assert.equal(reloads,0);
 box.localStorage.setItem=write;el('eraseGame').onclick();
 assert.equal(reloads,1);g.save();
 assert.equal(saved().coins,0);assert.equal(saved().xp,0);assert.equal(saved().total,0);
 assert.equal(saved().nickname,'');assert.equal(saved().intro,false);assert.strictEqual(saved().activeRun,null);
 assert.deepEqual(saved().checkpoints,{});
 for(const key of [primary+'_run',primary+'_backup','deepmine_demo_v1'])assert(!store.has(key));
 assert.equal(store.get('other'),'keep');
 assert.equal(read('validate(JSON.parse(localStorage.getItem(KEY))).coins'),0);
 console.log('PASS nickname, legacy saves, rename during mining, reset confirmation, storage errors and cleanup');
}
