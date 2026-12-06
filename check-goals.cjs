const fs=require('fs'),vm=require('vm');
let harness=fs.readFileSync('check-game.cjs','utf8').split('g.closeSheet();assert.equal')[0];
harness+=`
g.closeSheet();const click=el('sheetBody').events.click;
for(const focus of ['tool','explore','quest','rank']){
 click({target:{closest:()=>({dataset:{focus},disabled:false})}});
 assert.equal(JSON.parse(store.get('deepmine_site_v4')).goalFocus,focus);
 assert(el('sheetBody').innerHTML.includes('aria-pressed="true"'));
}
assert(el('sheetBody').innerHTML.includes('첫 번째 광부 수첩'));
click({target:{closest:()=>({dataset:{focus:'explore'},disabled:false})}});
assert(el('sheetBody').innerHTML.includes('버섯 숲 해금'));
click({target:{closest:()=>({dataset:{focus:'tool'},disabled:false})}});
assert(el('sheetBody').innerHTML.includes('강철 곡괭이'));
click({target:{closest:()=>({dataset:{focus:'rank'},disabled:false})}});
assert(el('sheetBody').innerHTML.includes('숙련 광부 승급'));
const persisted=store.get('deepmine_site_v4');
click({target:{closest:()=>({dataset:{focus:'invalid'},disabled:false})}});
assert.equal(store.get('deepmine_site_v4'),persisted);
vm.runInContext(fs.readFileSync('dist/game.js','utf8'),box);
assert.equal(JSON.parse(store.get('deepmine_site_v4')).goalFocus,'rank');
console.log('PASS selectable growth goals, live requirement hints, persistence, reload and invalid selection guard');
const start=box.window.__deepmine;
const playClick=el('sheetBody').events.click;
assert(start.start(1));
const initial=JSON.parse(store.get('deepmine_site_v4')).activeRun;
assert.equal(initial.grid[6][18].ore,1,'a first-floor deposit reached through the tutorial route is iron');
for(const [x,y] of [[14,4],[16,6],[17,6],[18,6],[20,4]]){
 start.moveTo(x,y);run(2);
}
assert(start.state().total>=5);
start.returnTown();
assert.match(el('sheetBody').innerHTML,/data-claim="first"/);
playClick({target:{closest:()=>({dataset:{claim:'first'},disabled:false})}});
assert(start.state().coins>=180,'the intended early route can fund the first pickaxe after the first quest');
assert.match(el('sheetBody').innerHTML,/data-act="toolOffer"/);
assert.match(el('sheetBody').innerHTML,/data-act="resumeCheckpoint"/);
playClick({target:{closest:()=>({dataset:{act:'toolOffer'},disabled:false})}});
assert.match(el('sheetBody').innerHTML,/data-buy="ironpick"/);
assert(start.buyItem('ironpick'));
assert.equal(start.state().equipped.tool,'ironpick');
console.log('PASS first return reveals claim, purchase and resume actions');

`;
vm.runInNewContext(harness,{require,console,Blob,URL,setTimeout});
