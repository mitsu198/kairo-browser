const {test}=require('node:test');
const assert=require('node:assert/strict');
const fs=require('node:fs');const os=require('node:os');const path=require('node:path');
const create=require('../storage');
test('history and bookmarks survive restart; local URLs excluded',t=>{
 const dir=fs.mkdtempSync(path.join(os.tmpdir(),'kairo-'));t.after(()=>fs.rmSync(dir,{recursive:true,force:true}));
 const app={getPath:()=>dir};const a=create(app);
 a.history('file:///home.html','home');a.history('https://example.com','Example');
 a.bookmark('https://example.com','Example');a.session(['https://example.com']);
 const b=create(app);assert.equal(b.get('history').length,1);assert.equal(b.get('bookmarks').length,1);assert.deepEqual(b.get('session'),['https://example.com']);
 b.bookmark('https://example.com','Example');assert.equal(b.get('bookmarks').length,0);
});
test('history bounded at 1000',t=>{const dir=fs.mkdtempSync(path.join(os.tmpdir(),'kairo-'));t.after(()=>fs.rmSync(dir,{recursive:true,force:true}));const a=create({getPath:()=>dir});for(let i=0;i<1002;i++)a.history('https://example.com/'+i,'');assert.equal(a.get('history').length,1000)});
