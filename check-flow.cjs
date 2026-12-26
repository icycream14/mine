const fs=require('fs'),vm=require('vm');
let harness=fs.readFileSync('check-game.cjs','utf8').split('g.closeSheet();assert.equal')[0];
harness=harness.replace("fs.readFileSync('dist/game.js','utf8')","fs.readFileSync('dist/game.js','utf8').replace('window.__deepmine=', 'window.__testEval=code=>eval(code);window.__deepmine=')");
harness+=';('+flow.toString()+')({box,events,g,el,run,store,assert});';
vm.runInNewContext(harness,{require,console,Blob,URL,setTimeout});
function flow({box,events,g,el,run,store,assert}){
 const ev=box.window.__testEval;
 g.closeSheet();
 const click=dataset=>el('sheetBody').events.click({target:{closest:()=>({dataset,disabled:false})}});
 const tap=(x,y)=>{
  const [cx,cy]=ev("[(("+x+"+.5)*T-renderedCamera.x)*renderedCamera.zoom+renderedCamera.screenX,(("+y+"+.5)*T-renderedCamera.y)*renderedCamera.zoom+renderedCamera.screenY]");
  const event={pointerId:4,clientX:cx,clientY:cy,target:el('world'),button:0,preventDefault(){}};
  events.pointerdown(event);events.pointerup(event);
 };
 const sample=ev(`(()=>{
   let samples=[];
   const old=Math.random;
   mode='mine';
   for(const f of [1,2,3,5,10]){
    let complete=0,firstSeam=0,dug=0;
    for(let i=1;i<=30;i++){
     let seed=i;
     Math.random=()=>((seed=(Math.imul(seed,1664525)+1013904223)>>>0)/4294967296);
     save=fresh();save.settings.effects=false;save.settings.shake=false;
     floor=f;floorOreMined=0;elapsed=0;combo=0;comboLeft=0;feverLeft=0;runMined=0;
     skillCharge=0;runReport=freshRunReport();energy=100;bag=ores.map(()=>0);
     area='meadow';generate(f);pathTo(17,6);
     for(let t=0;t<480;t++){
      clock+=1/60;hitStop=Math.max(0,hitStop-1/60);
      if(!hitStop)update(1/60);
     }
     complete+=Number(floorRemaining()===0);firstSeam+=runReport.veinsCleared;dug+=floorOreMined;
    }
    samples.push([f,complete,firstSeam,dug]);
   }
   Math.random=old;mode='town';save=fresh();return samples;
 })()`);
 assert.deepEqual(sample,[[1,0,0,32],[2,0,0,30],[3,0,0,13],[5,0,0,0],[10,0,0,0]]);
 console.log('PASS 150 seeded single-tap runs, introductory payoff without trivial floor completion');
 ev('Math.random=()=>.77');
 assert(g.start(1));g.closeSheet();run(.55);tap(17,6);run(14.4);
 assert.equal(ev('runReport.veinsCleared'),1);
 assert.equal(ev('floorOreMined'),3);
 assert(ev('glintActive()'),'the copper seam offers another ore');
 assert(ev('fieldHint().includes("금빛")'));
 const [x,y,bonus]=ev('[glint.tx,glint.ty,glintReward(glint.target)]');
 const prev=g.state().coins;
 tap(x,y);
 assert(ev('tile('+x+','+y+').tagged'));
 assert.equal(g.state().coins,prev,'no gold on tap alone');
 run(9);
 assert.equal(g.state().coins,prev+bonus);
 assert.equal(ev('runReport.glintGold'),bonus);
 ev('persist();restoreRun(JSON.parse(localStorage.getItem(KEY)).activeRun)');
 assert.equal(ev('runReport.glintGold'),bonus);
 assert.equal(ev('grid.flat().filter(t=>t.tagged).length'),0);
 console.log('PASS camera-aware touch, gold only on break, exact saved earnings');
 ev("p=center(16,5);grid[5][19]={k:'ore',hp:1,max:1,v:0,ore:1};glint={tx:19,ty:5,target:grid[5][19],span:2,until:elapsed+2};showMap()");
 run(9);
 assert(ev('glintActive()'),'pause freezes offer');
 g.closeSheet();run(2.3);
 assert(!ev('glintActive()'));
 tap(19,5);run(3);
 assert.equal(g.state().coins,prev+bonus,'a late tap earns normal ore only');
 ev("bag[0]=bagMax();lightNextOre()");
 assert(!ev('glintActive()'));
 console.log('PASS pause, expiration, no automatic bonus or empty-space payout');
 ev('bag[0]=0;save=fresh();mode="town";area="meadow";resetRigMotion()');
 assert(g.start(1));g.closeSheet();run(.5);
 for(const [x,y] of [[17,6],[18,6],[20,4]]){tap(x,y);run(15)}
 assert(ev('save.total>=5'));
 assert(ev('fieldHint().includes("강철 곡괭이까지")'));assert(!g.buyItem('ironpick'));ev('save.coins+=1700');
 g.returnTown();
 click({claim:'first'});
 const before=g.state().coins;
 assert(before>=1800);
 assert(el('sheetBody').innerHTML.includes('data-starter="ironpick"'));
 click({starter:'ironpick'});
 click({starter:'ironpick'});
 assert.equal(g.state().coins,before-1800);
 assert.equal(g.state().equipped.tool,'ironpick');
 assert.equal(ev('openPanel'),'result');
 click({act:'resumeCheckpoint'});
 assert.equal(g.state().mode,'mine');
 assert.equal(g.state().equipped.tool,'ironpick');
 console.log('PASS first quest, one step equipment purchase, duplicate protection and resume');
 ev("floor=2;generate(2);p={...center(17,3),face:1,angle:0};grid[3][18]={k:'ore',ore:0,hp:999,max:999};attackClock=0;energy=100;floorOreMined=2;save.settings.auto=false;dig(18,3)");
 ev("elapsed+=.2;updateUI()");
 assert.equal(el("interact").textContent,"강타 ×3");
 const hp=ev("tile(18,3).hp");
 el("interact").onclick();
 assert.equal(hp-ev("tile(18,3).hp"),ev("power()*3"));
 assert(!ev("strikeReady()"));
 ev("attackClock=0;tile(18,3).hp=1;dig(18,3);persist()");
 assert(ev("fallingRock&&restoreRun(JSON.parse(localStorage.getItem(KEY)).activeRun)&&fallingRock"));
 ev("elapsed=fallingRock.until;updateRockfall()");
 assert.equal(ev("energy"),89);
 assert.equal(ev("combo"),0);
 ev("fallingRock={x:p.x,y:p.y,until:elapsed};p.x-=T;updateRockfall()");
 assert.equal(ev("energy"),89);
 console.log('PASS timed strike, saved rockfall, hit and dodge');
}
