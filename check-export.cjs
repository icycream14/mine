const fs=require('fs'),vm=require('vm');
let harness=fs.readFileSync('check-game.cjs','utf8').split('g.closeSheet();assert.equal')[0];
harness=harness.replace("fs.readFileSync('dist/game.js','utf8')","fs.readFileSync('dist/game.js','utf8').replace('window.__deepmine=', 'window.__exportEval=code=>eval(code);window.__deepmine=')");
harness+=`
let payload;
box.Blob=class{constructor(parts){payload=JSON.parse(parts.join(''))}};
box.URL={createObjectURL:()=> 'blob:test',revokeObjectURL(){}};
el('temp').click=()=>{};
g.closeSheet();g.start(1);g.save();
// In-memory save may still contain a loaded older run: export only current run.
box.window.__exportEval('save.activeRun={stale:true}');
box.window.__exportEval('exportSave()');
assert.equal(payload.format,'deepmine-backup');assert(!Object.hasOwn(payload.save,'activeRun'));assert(payload.run);assert.equal(payload.run.floor,1);
box.payload=payload;box.window.__exportEval('validate(payload.save);if(!validRun(payload.run))throw Error("invalid export")');
// Export remains a recovery route when browser persistence is denied.
box.localStorage.setItem=()=>{throw Object.assign(new Error('blocked'),{name:'SecurityError'})};
box.window.__exportEval('exportSave()');assert.equal(g.state().saveFailed,true);assert(payload.run);assert.equal(g.state().storageIssue.kind,'denied');
g.returnTown();box.window.__exportEval('exportSave()');assert.equal(payload.run,null);assert(!Object.hasOwn(payload.save,'activeRun'));
console.log('PASS current exploration/town export, no duplicate run, denied-storage recovery export');
`;
vm.runInNewContext(harness,{require,console,Blob,URL,setTimeout});
