const fs=require('fs'),vm=require('vm');
const harness=fs.readFileSync('check-game.cjs','utf8').split('g.closeSheet();assert.equal')[0];
vm.runInNewContext(harness+`
g.closeSheet();assert(g.beginIdle('meadow'));const before=g.state();
for(const now of [NaN,Infinity,-Infinity]){assert.equal(g.idleReward(now),0);assert.equal(g.claimIdle(false,now),false);assert.equal(g.claimIdle(true,now),false);assert.deepEqual(g.state().idle,before.idle);assert.equal(g.state().coins,before.coins)}
console.log('PASS invalid idle clocks cannot poison balance, claim time or stop active job');
`,{require,console,Blob,URL,setTimeout});
