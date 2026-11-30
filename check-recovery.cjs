const fs=require('fs'),vm=require('vm');
const harness=fs.readFileSync('check-game.cjs','utf8').split('g.closeSheet();assert.equal')[0];
let raw;
vm.runInNewContext(harness+`g.closeSheet();g.start(1);g.save();capture(store.get('deepmine_site_v4'));`,{require,console,Blob,URL,setTimeout,capture:value=>raw=value});
for(const primary of [null,'{broken']){
 const seed=new Map([['deepmine_site_v4_backup',raw]]);if(primary)seed.set('deepmine_site_v4',primary);
 const test=harness.replace('store=new Map()','store=new Map(seed)')+`assert.equal(g.state().mode,'mine');assert.equal(g.state().floor,1);assert.deepEqual(g.state().bag,JSON.parse(seed.get('deepmine_site_v4_backup')).activeRun.bag);g.closeSheet();g.save();assert.equal(g.state().saveFailed,false);assert(JSON.parse(store.get('deepmine_site_v4')).activeRun);`;
 vm.runInNewContext(test,{require,console,Blob,URL,setTimeout,seed});
}
console.log('PASS missing/corrupt primary restores backup exploration and recommits');
