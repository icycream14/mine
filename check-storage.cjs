const fs=require('fs'),vm=require('vm'),assert=require('assert');
let source=fs.readFileSync('check-game.cjs','utf8');
source=source.slice(0,source.indexOf('g.closeSheet();assert.equal'));
source+=`g.save();const backup=store.get('deepmine_site_v4');store.set('deepmine_site_v4_backup',backup);for(const broken of ['{broken','null','[]','{}',JSON.stringify({...JSON.parse(backup),coins:-1}),JSON.stringify({...JSON.parse(backup),version:999}),JSON.stringify({...JSON.parse(backup),activeRun:{floor:1}}),JSON.stringify({...JSON.parse(backup),activeRun:false}),...['broken',[],null,{copper:-1},{copper:'10'},{copper:1.5}].map(collection=>JSON.stringify({...JSON.parse(backup),collection}))]){store.set('deepmine_site_v4',broken);g.save();assert.equal(store.get('deepmine_site_v4_backup'),backup);assert.doesNotThrow(()=>JSON.parse(store.get('deepmine_site_v4')))}console.log('PASS malformed primary cannot overwrite valid backup');`;
vm.runInNewContext(source,{require,console,Blob,URL,setTimeout});
