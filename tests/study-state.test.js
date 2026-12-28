import test from 'node:test';
import assert from 'node:assert/strict';
import {defaultReader,parseReader,loadReader,saveReader,enterLesson,finishLesson,validAnswer,READER_KEY} from '../src/study-state.js';
test('Reader is guided by default and malformed data cannot break study',()=>{
 assert.deepEqual(parseReader('{bad'),defaultReader());
 assert.deepEqual(parseReader(JSON.stringify({version:2,lesson:'a1-01-01'})),defaultReader());
 assert.deepEqual(parseReader(JSON.stringify({version:1,mode:'full',lesson:'bad',step:'check',answers:{0:1}})),{...defaultReader(),mode:'full'});
});
test('Reader independently persists the latest lesson, step, mode and valid answer draft',()=>{
 let raw='';const storage={getItem:k=>{assert.equal(k,READER_KEY);return raw},setItem:(k,v)=>{assert.equal(k,READER_KEY);raw=v}};
 const draft={...enterLesson(defaultReader(),'a1-01-01'),step:'check',answers:{0:1,1:2,2:-1,bad:2},mode:'guided'};
 assert.ok(saveReader(storage,draft));
 const saved=loadReader(storage);
 assert.equal(saved.lesson,'bipa1-01-01');
 assert.deepEqual(saved.answers,{0:1,1:2});
 assert.equal(saved.step,'check');
 assert.equal(enterLesson(saved,'bipa1-01-01'),saved);
 assert.deepEqual(enterLesson(saved,'bipa1-01-02'),{...defaultReader(),lesson:'bipa1-01-02'});
 assert.deepEqual(finishLesson(saved),defaultReader());
 assert.equal(validAnswer(saved,[{options:['a','b']},{options:['a']}],0),1);
 assert.equal(validAnswer(saved,[{options:['a','b']},{options:['a']}],1),null);
});
test('Reader gracefully handles blocked local storage',()=>{
 const storage={getItem(){throw Error()},setItem(){throw Error()}};
 assert.deepEqual(loadReader(storage),defaultReader());
 assert.equal(saveReader(storage,defaultReader()),false);
});
