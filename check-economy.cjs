const fs=require('fs'),vm=require('vm');
let harness=fs.readFileSync('check-game.cjs','utf8').split('g.closeSheet();assert.equal')[0];
harness=harness.replace("fs.readFileSync('dist/game.js','utf8')","fs.readFileSync('dist/game.js','utf8').replace('window.__deepmine=', 'window.__economyEval=code=>eval(code);window.__deepmine=')");
harness+=`
g.closeSheet();assert(g.beginIdle('meadow'));const job=g.state().idle,initial=g.state().coins;let paid=0;
for(let hour=1;hour<=720;hour++){const now=job.at+hour*3600000;paid+=g.claimIdle(false,now);assert.equal(g.claimIdle(false,now),false,'same instant cannot pay twice');assert(Number.isFinite(g.state().coins))}
const expected=Math.floor(720*60*job.rate);assert(Math.abs(paid-expected)<=1);assert.equal(g.state().coins,initial+paid);
console.log('PASS 30 simulated days hourly idle claims, fractional carry and duplicate rejection');
box.window.__economyEval('save.idle=null;save.coins=0;save.earned=0;save.total=1000000;save.repeatClaims=0');
let reward=0;for(let n=0;n<10000;n++){const expected=150+Math.min(n,20)*25;const actual=box.window.__economyEval('claimRepeat()');assert.equal(actual,expected);reward+=actual}
assert.equal(box.window.__economyEval('claimRepeat()'),false);assert.equal(g.state().coins,reward);assert(Number.isSafeInteger(reward));
console.log('PASS 10000 repeat rewards, reward ceiling and exhausted target rejection');
`;
vm.runInNewContext(harness,{require,console,Blob,URL,setTimeout});
