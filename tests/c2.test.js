import test from 'node:test';
import assert from 'node:assert/strict';
import {createHash} from 'node:crypto';
import {existsSync, readdirSync, readFileSync} from 'node:fs';
import {c2Lessons} from '../src/c2.js';
import {levels, lessons, lessonsForUnit, lessonById} from '../src/curriculum.js';
import {c2AudioManifest} from '../src/audio-manifest-c2.js';
import {clipFor, isUnitAudioReady} from '../src/audio.js';
import {calculateScore} from '../src/progress.js';
import {c2Catalog} from '../scripts/audio_catalog_c2.mjs';

test('C2 adds 40 complete original lessons across ten established units', () => {
  const c2 = levels.find(level => level.id === 'C2');
  assert.equal(c2.units.length, 10);
  assert.equal(c2Lessons.length, 40);
  const earlier = lessons.filter(lesson => /^(a1|a2|b1|b2|c1)-/.test(lesson.id));
  assert.equal(earlier.length, 216);
  const legacyDialogue = new Set(earlier.flatMap(lesson => lesson.dialogue.map(line => line[1])));
  for (const field of ['id', 'title', 'task']) {
    assert.equal(new Set(c2Lessons.map(lesson => lesson[field])).size, 40);
  }
  for (let unit = 1; unit <= 10; unit++) {
    const group = lessonsForUnit('C2', unit - 1);
    assert.equal(group.length, 4);
    for (const [slot, lesson] of group.entries()) {
      const id = 'c2-' + String(unit).padStart(2, '0') + '-0' + (slot + 1);
      assert.equal(lesson.id, id);
      assert.equal(lessonById(id), lesson);
      assert.ok(lesson.title && lesson.subtitle && lesson.task.length >= 80, id);
      assert.equal(lesson.notes.length, 2, id);
      assert.ok(lesson.notes.every(pair => pair.every(Boolean)), id);
      assert.equal(lesson.words.length, 5, id);
      assert.equal(new Set(lesson.words.map(([word]) => word)).size, 5, id);
      assert.ok(lesson.words.every(pair => pair.every(Boolean)), id);
      assert.equal(lesson.dialogue.length, 4, id);
      for (const [index, [speaker, text, translation]] of lesson.dialogue.entries()) {
        assert.equal(speaker, index % 2 ? 'B' : 'A', id);
        assert.ok(text.length >= 60 && translation && !legacyDialogue.has(text), id);
      }
      assert.equal(lesson.quiz.length, 4, id);
      assert.equal(new Set(lesson.quiz.map(question => question.q)).size, 4, id);
      for (const {q, options, answer} of lesson.quiz) {
        assert.ok(q && Number.isInteger(answer) && answer >= 0 && answer < 3, id);
        assert.equal(new Set(options).size, 3, id);
      }
      assert.equal(calculateScore(lesson.quiz, lesson.quiz.map(question => question.answer)), 100, id);
    }
  }
});

test('C2 pilot selects ten new texts and the catalog reuses exact prior voices', () => {
  const byText = new Map(c2Catalog.texts.map(row => [row.text, row]));
  assert.equal(c2Catalog.references.length, 360);
  assert.equal(new Set(c2Catalog.pilot).size, 10);
  for (const text of c2Catalog.pilot) assert.deepEqual(byText.get(text).reused, {});
  for (const {text, reused} of c2Catalog.texts) {
    for (const [voice, clip] of Object.entries(reused)) {
      assert.match(clip.path, /^assets\/audio\/(a1|a2|b1|b2|c1)\//);
      assert.deepEqual(clipFor(text, voice), clip);
    }
  }
});

test('C2 audio gate verifies exact coverage, all SHA-256 hashes and release counts', () => {
  const required = process.env.REQUIRE_C2_AUDIO === '1';
  const reportPath = 'docs/C2_AUDIO_BUILD.json';
  const newTexts = Object.keys(c2AudioManifest.clips);
  if (!required && newTexts.length === 0 && !existsSync(reportPath)) {
    assert.equal(isUnitAudioReady(lessonsForUnit('C2', 0)), false);
    return;
  }
  assert.ok(newTexts.length > 0, 'Complete prerecorded C2 manifest is required');
  const report = JSON.parse(readFileSync(reportPath, 'utf8'));
  const baseline = JSON.parse(readFileSync('docs/C1_AUDIO_BUILD.json', 'utf8'));
  const voices = Object.keys(c2Catalog.voices);
  const physical = new Map();
  const expected = {};
  let reused = 0;
  let bytes = 0;
  for (const row of c2Catalog.texts) {
    for (const voice of voices) {
      const clip = clipFor(row.text, voice);
      assert.ok(clip, `Missing ${voice} recording for ${row.text}`);
      const buffer = readFileSync(clip.path);
      assert.equal(buffer.length, clip.bytes, clip.path);
      assert.equal(createHash('sha256').update(buffer).digest('hex'), clip.sha256, clip.path);
      bytes += clip.bytes;
      if (row.reused[voice]) {
        assert.deepEqual(clip, row.reused[voice], row.text);
        reused++;
      } else {
        assert.equal(clip.path, `assets/audio/c2/${voice}/${row.key}.mp3`);
        assert.ok(!physical.has(clip.path), clip.path);
        physical.set(clip.path, clip);
        (expected[row.text] ??= {})[voice] = clip;
      }
    }
  }
  assert.deepEqual(c2AudioManifest.clips, expected);
  const found = voices.flatMap(voice => readdirSync('assets/audio/c2/' + voice)
    .map(file => 'assets/audio/c2/' + voice + '/' + file));
  assert.deepEqual(new Set(found), new Set(physical.keys()));
  const built = [...physical.values()];
  assert.equal(new Set(built.map(clip => clip.sha256)).size, built.length);
  assert.deepEqual(report.sources, baseline.sources);
  assert.equal(report.coverage_percent, 100);
  assert.equal(report.total_c2_clips, c2Catalog.texts.length * voices.length);
  assert.equal(report.new_clips, physical.size);
  assert.equal(report.reused_clips, reused);
  assert.equal(report.c2_bytes_including_reuse, bytes);
  assert.equal(report.new_bytes, built.reduce((total, clip) => total + clip.bytes, 0));
  assert.equal(report.total_physical_clips, baseline.total_physical_clips + built.length);
  assert.equal(report.total_physical_bytes, baseline.total_physical_bytes + report.new_bytes);
  assert.equal(report.pilot.length, 20);
  for (const {text, voice, ...clip} of report.pilot) assert.deepEqual(clip, expected[text][voice]);
  for (let unit = 0; unit < 10; unit++) assert.ok(isUnitAudioReady(lessonsForUnit('C2', unit)));
});

test('Production v0.7.0 A1–C1 lesson modules, progress storage and manifests remain byte-identical',()=>{
  assert.equal(createHash('sha256').update(readFileSync('src/a1-more.js')).digest('hex'),'d77f1094ed44cc7ed3d5955ef9a4aebfe5edfd8ddf0b7cf77bd43d23c6e4a367');
  assert.equal(createHash('sha256').update(readFileSync('src/a2.js')).digest('hex'),'c71967da541aba05133a434856ed72bff1f7fae10a2223662797f0fd7dda6d00');
  assert.equal(createHash('sha256').update(readFileSync('src/b1.js')).digest('hex'),'d07bab3c633beb4a19856cc0c90bf2a68754b3f631e882f0834c5255eb51e8e4');
  assert.equal(createHash('sha256').update(readFileSync('src/b2.js')).digest('hex'),'835e3434aa6f17111daa6a046ff6d8ab681f522e37ae6fc205377c09ed6fc761');
  assert.equal(createHash('sha256').update(readFileSync('src/c1.js')).digest('hex'),'fbc50bbe43aefcdf32e867414bf1c888f3a6e97db490c7adf2a6a01773a31ed2');
  assert.equal(createHash('sha256').update(readFileSync('src/progress.js')).digest('hex'),'08982069298c28f6ee20f88b05c9e90c009d3ec4719b4fc6b24e8db98b113bd3');
  assert.equal(createHash('sha256').update(readFileSync('src/audio-manifest-a2.js')).digest('hex'),'1a5c890fa8b77175d4b15ddeea08dd53ca0ec7bf5b86ea2b3c46a394388a9453');
  assert.equal(createHash('sha256').update(readFileSync('src/audio-manifest-b1.js')).digest('hex'),'7cadf77793ff6986e847fb15e2c7c448f63f6ef408f606c4ccb25e52c7b0db40');
  assert.equal(createHash('sha256').update(readFileSync('src/audio-manifest-b2.js')).digest('hex'),'f79f42f2316eecbe316361f7ad7689331d0545eb2fde8b8121edbb1f651cb252');
  assert.equal(createHash('sha256').update(readFileSync('src/audio-manifest-c1.js')).digest('hex'),'43553f69d9a5d4c4c04d892987b3896d5a3e56aefbbd1811c9dbca7dbf3275eb');
  assert.equal(createHash('sha256').update(readFileSync('src/audio-manifest.js')).digest('hex'),'71d919ab7c2c9f0dfb32cb901fb05fde683ecf05866e67d5b92ce1e519cfe8a9');
});
