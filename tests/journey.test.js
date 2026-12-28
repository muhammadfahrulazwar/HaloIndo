import test from 'node:test';
import assert from 'node:assert/strict';
import {studyResult,dailyStats,emptyProgress,parseProgress} from '../src/progress.js';

test('passing unique lessons counts once per local date and survives reload',()=>{
  const day=new Date(2026,2,8,23,59);
  let p={...emptyProgress(),goal:3};
  p=studyResult(p,'bipa1-01-01',60,day);
  assert.equal(dailyStats(p,day).streak,0);
  for(const n of [1,1,2])p=studyResult(p,'bipa1-01-0'+n,80,day);
  p=parseProgress(JSON.stringify(p));
  assert.equal(p.ids.length,2);
  assert.equal(p.goal,3);
  assert.equal(p.streak,1);
  const tomorrow=new Date(2026,2,9);
  assert.equal(dailyStats(p,tomorrow).ids.length,0);
  assert.equal(dailyStats(p,tomorrow).streak,1);
  p=studyResult(p,'bipa1-01-01',70,tomorrow);
  assert.equal(p.streak,2);
  assert.equal(p.completed['bipa1-01-01'],80);
  assert.equal(p.ids.length,1);
  const later=new Date(2026,2,11);
  assert.equal(dailyStats(p,later).streak,0);
  assert.equal(studyResult(p,'bipa1-01-02',100,later).streak,1);
});
