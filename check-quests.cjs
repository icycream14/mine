const fs=require('fs'),vm=require('vm');
let harness=fs.readFileSync('check-game.cjs','utf8').split('g.closeSheet();assert.equal')[0];
harness=harness.replace("fs.readFileSync('dist/game.js','utf8')","fs.readFileSync('dist/game.js','utf8').replace('window.__deepmine=', 'window.__questEval=code=>eval(code);window.__deepmine=')");
harness+=`
const questEval=box.window.__questEval;
const before=g.state().coins;questEval("claim('copper30')");assert.equal(g.state().coins,before);
questEval("save.collection['구리']=30;claim('copper30')");assert.equal(g.state().coins,before+260);
questEval("claim('copper30')");assert.equal(g.state().coins,before+260);
questEval("save.mineDepth.meadow=99;claim('crystal3')");assert.equal(g.state().coins,before+260);
questEval("save.mineDepth.crystal=3;claim('crystal3')");assert.equal(g.state().coins,before+710);
assert(questEval("save.claims.includes('copper30')&&save.claims.includes('crystal3')"));
assert(questEval("JSON.parse(localStorage.getItem(KEY)).claims.includes('crystal3')"));
assert.equal(questEval("quests.filter(q=>q.id==='allores')[0].value()"),1);
console.log('PASS mineral threshold, mine-specific depth, reward deduplication and persisted quest claims');
`;
vm.runInNewContext(harness,{require,console,Blob,URL,setTimeout});
