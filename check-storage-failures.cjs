const fs=require('fs'),vm=require('vm');
let harness=fs.readFileSync('check-game.cjs','utf8').split('g.closeSheet();assert.equal')[0];
harness+=`
g.closeSheet();g.start(1);g.save();
const primary='deepmine_site_v4',set=box.localStorage.setItem,remove=box.localStorage.removeItem;
box.localStorage.setItem=(key,value)=>{if(key===primary+'_run')throw Object.assign(new Error('mirror full'),{name:'QuotaExceededError'});return set(key,value)};
g.save();assert.equal(g.state().saveFailed,false,'optional mirror failure cannot invalidate a committed save');
const saved=JSON.parse(store.get(primary));assert(saved.activeRun);assert.equal(saved.activeRun.floor,1);
box.localStorage.removeItem=()=>{throw new Error('cleanup denied')};g.returnTown();assert.equal(g.state().saveFailed,false);assert.equal(JSON.parse(store.get(primary)).activeRun,null,'stale mirror cannot resurrect an ended trip');
box.localStorage.setItem=(key,value)=>{if(key===primary+'_backup')throw new Error('backup denied');return set(key,value)};g.save();assert.equal(g.state().saveFailed,false);
assert.equal(g.state().backupFailed,true);
const committed=store.get(primary);
box.localStorage.setItem=(key,value)=>{if(key===primary)throw Object.assign(new Error('primary full'),{name:'QuotaExceededError'});return set(key,value)};
g.save();assert.equal(g.state().saveFailed,true);assert.equal(store.get(primary),committed,'failed primary must preserve last committed save');assert(el('toast').textContent.includes('부족'));assert.equal(g.state().storageIssue.kind,'quota');assert.equal(g.state().storageIssue.stage,'primary');
box.localStorage.setItem=set;box.localStorage.removeItem=remove;g.save();assert.equal(g.state().saveFailed,false);assert.equal(g.state().storageIssue,null);
box.localStorage.setItem=()=>{throw new Error('access blocked')};g.save();assert.equal(g.state().saveFailed,true);assert(el('toast').textContent.includes('완료하지 못했습니다'),'recovery must rearm warnings for a later failure');
box.localStorage.setItem=set;box.localStorage.removeItem=remove;
g.save();
const previous=store.get(primary);store.set(primary+'_run','duplicate');
let attempts=0;
box.localStorage.setItem=(key,value)=>{if(key===primary&&++attempts===1)throw Object.assign(new Error('quota'),{name:'QuotaExceededError'});return set(key,value)};
g.save();assert.equal(attempts,2);assert.equal(g.state().saveFailed,false);assert(!store.has(primary+'_run'));assert.equal(store.get(primary+'_backup'),previous);
// A legacy-only sidecar must survive a failed primary write.
const legacy=JSON.parse(previous);delete legacy.activeRun;store.set(primary,JSON.stringify(legacy));store.set(primary+'_run','legacy-only');
attempts=0;box.localStorage.setItem=(key,value)=>{if(key===primary){attempts++;throw Object.assign(new Error('quota'),{name:'QuotaExceededError'})}return set(key,value)};
g.save();assert.equal(attempts,1);assert.equal(store.get(primary+'_run'),'legacy-only');assert.equal(g.state().saveFailed,true);
// Invalid primary must never rotate over a valid backup or authorize cleanup.
const backup=store.get(primary+'_backup');store.set(primary,'{broken');attempts=0;g.save();assert.equal(attempts,1);assert.equal(store.get(primary+'_backup'),backup);assert.equal(store.get(primary+'_run'),'legacy-only');
console.log('PASS quota retry, primary-first backup, legacy-only preservation and corrupt primary isolation');
console.log('PASS optional mirror/cleanup/backup failure, atomic primary failure, quota warning and recovery');
`;
vm.runInNewContext(harness,{require,console,Blob,URL,setTimeout});
