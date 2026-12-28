import test from 'node:test';
import assert from 'node:assert/strict';
import {readFileSync,readdirSync} from 'node:fs';
import {createHash} from 'node:crypto';
import {lessons,lessonsForUnit,vocabularyCards} from '../src/curriculum.js';
import {audioManifest as a1Manifest} from '../src/audio-manifest.js';
import {a2AudioManifest} from '../src/audio-manifest-a2.js';
import {audioManifest,clipFor,unitClips,isUnitAudioReady} from '../src/audio.js';
import {a2References,a2Texts,newTexts,reusedTexts,a2Pilot} from '../scripts/audio_catalog_a2.mjs';
import {audioKey,voices} from '../scripts/audio_catalog.mjs';
import {calculateScore,parseProgress,recordResult,isComplete} from '../src/progress.js';

test('A2: 40 complete and original lessons, 10 units, meaningful practice and valid keys',()=>{
  const a2=lessons.filter(l=>/^bipa2-(0[1-9]|10)-/.test(l.id));
  assert.equal(a2.length,40);
  assert.equal(a2.reduce((n,l)=>n+l.words.length,0),298);
  assert.equal(a2.reduce((n,l)=>n+l.dialogue.length,0),160);
  assert.equal(a2.reduce((n,l)=>n+l.quiz.length,0),160);
  for(let i=0;i<10;i++){
    const group=lessonsForUnit('BIPA2',i);
    assert.equal(group.length,4);
    for(const [j,l] of group.entries()){
      assert.equal(l.id,`bipa2-${String(i+1).padStart(2,'0')}-${String(j+1).padStart(2,'0')}`);
      assert.equal(l.dialogue.length,4);
      assert.deepEqual(l.dialogue.map(d=>d[0]),['A','B','A','B']);
      assert.equal(l.notes.length,2);
      assert.ok(l.words.length>=7);
      assert.equal(l.quiz.length,4);
      assert.ok(l.task.length>=20);
      assert.equal(calculateScore(l.quiz,l.quiz.map(q=>q.answer)),100);
      assert.equal(new Set(l.quiz.map(q=>q.q)).size,4);
      assert.equal(new Set(l.words.map(w=>w[0])).size,l.words.length);
      assert.ok(l.quiz.every(q=>q.options.length===3&&new Set(q.options).size===3));
    }
  }
});
test('Legacy A1 progress is retained and new A2 results are saved independently',()=>{
  const before=parseProgress(JSON.stringify({version:1,completed:{'bipa1-01-01':100},cards:{Halo:true}}));
  let after=recordResult(before,'bipa2-01-01',75);
  assert.equal(after.completed['bipa1-01-01'],100);
  assert.equal(after.cards.Halo,true);
  assert.ok(isComplete(after,'bipa2-01-01'));
  after=recordResult(after,'bipa2-01-01',50);
  assert.equal(after.completed['bipa2-01-01'],75);
});
test('A2 catalog includes all vocabulary/dialogue, shares exact A1 texts and has 20 pilot clips',()=>{
  assert.equal(a2References.length,458);
  assert.equal(a2Texts.length,452);
  assert.equal(reusedTexts.length,23);
  assert.equal(newTexts.length,429);
  assert.equal(new Set(a2Pilot).size,10);
  assert.ok(reusedTexts.every(t=>a1Manifest.clips[t]?.nina&&a1Manifest.clips[t]?.omar));
  assert.ok(newTexts.every(t=>!a1Manifest.clips[t]));
  for(const text of reusedTexts)for(const voice of Object.keys(voices))assert.deepEqual(clipFor(text,voice),a1Manifest.clips[text][voice]);
});
test('A1 assets and manifest are preserved byte for byte from v0.3.0',()=>{
  const bytes=readFileSync('src/audio-manifest.js');
  assert.equal(createHash('sha256').update(bytes).digest('hex'),'71d919ab7c2c9f0dfb32cb901fb05fde683ecf05866e67d5b92ce1e519cfe8a9');
  assert.equal(Object.keys(a1Manifest.clips).length,416);
});
test('A2 complete manifest has verified paths, hashes and exact coverage; source-only mode is explicit',()=>{
  if(!Object.keys(a2AudioManifest.clips).length){
    assert.notEqual(process.env.REQUIRE_A2_AUDIO,'1');
    assert.ok(!isUnitAudioReady(lessonsForUnit('BIPA2',0)));
    assert.ok(isUnitAudioReady(lessonsForUnit('BIPA1',0)));
    return;
  }
  assert.equal(Object.keys(a2AudioManifest.clips).length,429);
  const legacyClips={...a1Manifest.clips,...a2AudioManifest.clips};
  assert.equal(Object.keys(legacyClips).length,845);
  for(const [text,recordings] of Object.entries(legacyClips)){
    assert.deepEqual(audioManifest.clips[text],recordings,text);
  }
  const files=new Set();
  for(const t of newTexts)for(const voice of Object.keys(voices)){
    const clip=clipFor(t,voice);
    assert.equal(clip.path,`assets/audio/a2/${voice}/${audioKey(t)}.mp3`);
    const bytes=readFileSync(clip.path);
    assert.equal(bytes.length,clip.bytes);
    assert.equal(createHash('sha256').update(bytes).digest('hex'),clip.sha256);
    assert.ok(clip.duration>0);
    files.add(clip.path);
  }
  assert.equal(files.size,858);
  assert.equal(readdirSync('assets/audio/a2',{recursive:true}).filter(p=>p.endsWith('.mp3')).length,858);
  for(let i=0;i<10;i++){
    const group=lessonsForUnit('BIPA2',i);
    assert.ok(isUnitAudioReady(group));
    assert.ok(unitClips(group).length>0);
    assert.ok(unitClips(group).every(c=>c.path.startsWith('assets/audio/a1/')||c.path.startsWith('assets/audio/a2/')));
  }
  const r=JSON.parse(readFileSync('docs/A2_AUDIO_BUILD.json','utf8'));
  assert.equal(r.total_a2_clips,904);
  assert.equal(r.new_clips,858);
  assert.equal(r.reused_clips,46);
  assert.equal(r.pilot.length,20);
});

test('Saved vocabulary preserves multiple meanings across levels without duplicate cards',()=>{
  const [card]=vocabularyCards({Pesan:true});
  assert.equal(card.id,'Pesan');
  assert.ok(card.en.includes('Order')&&card.en.includes('Message'));
  assert.equal(vocabularyCards({Pesan:true}).length,1);
});
