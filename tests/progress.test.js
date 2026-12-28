import test from 'node:test';
import assert from 'node:assert/strict';
import {STORAGE_KEY,loadProgress,recordResult,setCard,updateProgress} from '../src/progress.js';

const mockStorage=()=>{
  const db=new Map();
  return {getItem:key=>db.get(key)??null,setItem:(key,value)=>db.set(key,value)};
};
const lesson='bipa1-01-01';

test('concurrent updates serialize on the established progress key',async()=>{
  const storage=mockStorage();
  let queue=Promise.resolve();
  const locks={request(key,fn){
    assert.equal(key,STORAGE_KEY);
    const request=queue.then(fn);
    queue=request.catch(()=>{});
    return request;
  }};
  await Promise.all([
    updateProgress(storage,current=>recordResult(current,lesson,100),{locks}),
    updateProgress(storage,current=>setCard(current,'Halo',true),{locks}),
    updateProgress(storage,current=>recordResult(current,lesson,67),{locks}),
  ]);
  assert.deepEqual(loadProgress(storage),{version:1,completed:{[lesson]:100},cards:{Halo:true}});
});

test('without Web Locks a stale view applies only its own change',async()=>{
  const storage=mockStorage(),fallback=loadProgress(storage);
  await updateProgress(storage,current=>recordResult(current,lesson,100));
  await updateProgress(storage,current=>setCard(current,'Halo',true),{fallback});
  await updateProgress(storage,current=>setCard(current,'Pagi',true),{fallback});
  await updateProgress(storage,current=>setCard(current,'Halo',false),{fallback});
  assert.deepEqual(loadProgress(storage),{version:1,completed:{[lesson]:100},cards:{Pagi:true}});
});

test('failed read does not overwrite an existing record',async()=>{
  const storage={getItem(){throw Error('storage blocked');},setItem(){assert.fail('must not write');}};
  const result=await updateProgress(storage,current=>setCard(current,'Halo',true));
  assert.equal(result.saved,false);
  assert.equal(result.progress.cards.Halo,true);
});

test('reads and updates the pre-existing v1 progress record without migration',async()=>{
  const storage=mockStorage();
  storage.setItem('katanusa.progress.v1','{"version":1,"completed":{"a2-01-01":88},"cards":{"Lama":true}}');
  assert.equal(STORAGE_KEY,'katanusa.progress.v1');
  await updateProgress(storage,current=>recordResult(current,lesson,100));
  assert.deepEqual(loadProgress(storage),{version:1,completed:{'bipa2-01-01':88,[lesson]:100},cards:{Lama:true}});
});
