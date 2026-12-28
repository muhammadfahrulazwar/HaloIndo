import test from 'node:test';
import assert from 'node:assert/strict';
import {readFileSync,existsSync,readdirSync} from 'node:fs';
import {createHash} from 'node:crypto';
import {lessons} from '../src/curriculum.js';
import {audioManifest} from '../src/audio-manifest.js';
import {clipFor,voiceFor,unitClips,normalizeAudioText} from '../src/audio.js';
import {references,texts,pilot,audioKey,voices} from '../scripts/audio_catalog.mjs';

test('A1 catalog covers the original vocabulary and dialogue without collisions',()=>{
  assert.equal(references.length,420);
  assert.equal(texts.length,416);
  assert.equal(pilot.length,10);
  assert.equal(new Set(texts.map(audioKey)).size,texts.length);
  assert.equal(Object.keys(voices).length,2);
  assert.equal(normalizeAudioText('  Selamat   pagi  '),'Selamat pagi');
});
test('Automatic voice follows conversation and explicit choice overrides',()=>{
  assert.equal(voiceFor('auto','A'),'nina');
  assert.equal(voiceFor('auto','B'),'omar');
  assert.equal(voiceFor('auto',''),'nina');
  assert.equal(voiceFor('nina','B'),'nina');
  assert.equal(voiceFor('omar','A'),'omar');
});
test('Clip lookup and unit download deduplicate same recording',()=>{
  const clip={path:'assets/audio/a1/nina/test.mp3',bytes:100};
  const manifest={voices:{nina:{}},clips:{Halo:{nina:clip}}};
  assert.equal(clipFor(' Halo ','nina',manifest),clip);
  assert.equal(clipFor('Halo','omar',manifest),null);
  assert.deepEqual(unitClips([{words:[['Halo','Hello'],['Halo','Hello']],dialogue:[['A','Halo','Hi']]}],manifest),[clip]);
});
test('Manifest is either source-only or completely populated with verified file hashes',()=>{
  const entries=Object.entries(audioManifest.clips);
  const required=process.env.REQUIRE_AUDIO==='1';
  if(entries.length===0){
    assert.equal(required,false,'The complete audio release is required');
    return;
  }
  assert.equal(entries.length,texts.length);
  const found=new Set();
  for(const text of texts){
    for(const voice of Object.keys(voices)){
      const clip=clipFor(text,voice);
      assert.ok(clip,text+' '+voice);
      assert.equal(clip.path,`assets/audio/a1/${voice}/${audioKey(text)}.mp3`);
      const bytes=readFileSync(clip.path);
      assert.equal(bytes.length,clip.bytes);
      assert.equal(createHash('sha256').update(bytes).digest('hex'),clip.sha256);
      assert.ok(clip.duration>0);
      found.add(clip.path);
    }
  }
  assert.equal(found.size,832);
  assert.equal(readdirSync('assets/audio/a1',{recursive:true}).filter(p=>p.endsWith('.mp3')).length,832);
  for(let i=1;i<=10;i++){
    const group=lessons.filter(l=>l.id.startsWith('bipa1-'+String(i).padStart(2,'0')));
    assert.ok(unitClips(group).length>0);
  }
  const report=JSON.parse(readFileSync('docs/A1_AUDIO_BUILD.json','utf8'));
  assert.equal(report.clips,832);
  assert.equal(report.pilot.length,20);
  assert.equal(report.unique_texts,416);
});
