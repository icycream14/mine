const fs=require('fs'),vm=require('vm');
let harness=fs.readFileSync('check-game.cjs','utf8').split('g.closeSheet();assert.equal')[0];
harness=harness.replace("fs.readFileSync('dist/game.js','utf8')","fs.readFileSync('dist/game.js','utf8').replace('window.__deepmine=', 'window.__importEval=code=>eval(code);window.__deepmine=')");
harness+=`
(async()=>{
g.closeSheet();g.start(1);g.save();const saved=JSON.parse(store.get('deepmine_site_v4'));
const data={format:'deepmine-backup',save:saved,run:saved.activeRun};
el('temp').click=()=>{};
async function load(value){el('temp').files=[{size:100,text:async()=>JSON.stringify(value)}];box.window.__importEval('importSave()');await el('temp').onchange()}
const before=store.get('deepmine_site_v4');
for(const run of [false,0,'',{floor:1}]){await load({...data,run});assert.equal(store.get('deepmine_site_v4'),before);assert(el('toast').textContent.includes('올바른'))}
await load(data);assert.equal(store.get('deepmine_site_v4'),before,'confirmation must precede mutation');
box.window.__importEval('combo=25;comboLeft=3;feverLeft=8');
el('confirmImport').onclick();assert.equal(g.state().mode,'mine');assert.equal(g.state().combo,0);assert.equal(g.state().feverLeft,0);assert.equal(g.state().paused,false);
await load({...data,run:null});box.localStorage.setItem=()=>{throw Object.assign(new Error('blocked'),{name:'SecurityError'})};el('confirmImport').onclick();assert.equal(g.state().mode,'town');assert.equal(g.state().saveFailed,true);assert(el('toast').textContent.includes('저장하지 못했습니다'));
console.log('PASS import confirmation, corrupt run rejection, transient reset, denied persistence notice');
})()
`;
(async()=>{await vm.runInNewContext(harness,{require,console,Blob,URL,setTimeout})})().catch(e=>{console.error(e);process.exitCode=1});
