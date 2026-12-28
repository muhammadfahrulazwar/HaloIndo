import test from 'node:test';
import assert from 'node:assert/strict';
import {createHash} from 'node:crypto';
import {existsSync, readdirSync, readFileSync} from 'node:fs';
import {b2Lessons} from '../src/b2.js';
import {levels, lessons, lessonsForUnit, lessonById} from '../src/curriculum.js';
import {b2AudioManifest} from '../src/audio-manifest-b2.js';
import {clipFor, isUnitAudioReady} from '../src/audio.js';
import {calculateScore} from '../src/progress.js';
import {b2Catalog} from '../scripts/audio_catalog_b2.mjs';

test('B2 adds 48 complete original lessons across twelve established units', () => {
  const b2 = levels.find(level => level.id === 'BIPA4');
  assert.equal(b2.units.length, 13);
  assert.equal(b2Lessons.length, 48);
  const earlier = lessons.filter(lesson => /^bipa[1-3]-/.test(lesson.id));
  assert.equal(earlier.length, 140);
  const legacyDialogue = new Set(earlier.flatMap(lesson => lesson.dialogue.map(line => line[1])));
  for (const field of ['id', 'title', 'task']) {
    assert.equal(new Set(b2Lessons.map(lesson => lesson[field])).size, 48);
  }
  for (let unit = 1; unit <= 12; unit++) {
    const group = lessonsForUnit('BIPA4', unit - 1);
    assert.equal(group.length, 4);
    for (const [slot, lesson] of group.entries()) {
      const id = 'bipa4-' + String(unit).padStart(2, '0') + '-0' + (slot + 1);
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

test('B2 pilot selects ten new texts and the catalog reuses exact prior voices', () => {
  const byText = new Map(b2Catalog.texts.map(row => [row.text, row]));
  assert.equal(b2Catalog.references.length, 432);
  assert.equal(new Set(b2Catalog.pilot).size, 10);
  for (const text of b2Catalog.pilot) assert.deepEqual(byText.get(text).reused, {});
  for (const {text, reused} of b2Catalog.texts) {
    for (const [voice, clip] of Object.entries(reused)) {
      assert.match(clip.path, /^assets\/audio\/(a1|a2|b1)\//);
      assert.deepEqual(clipFor(text, voice), clip);
    }
  }
});

test('B2 audio gate verifies exact coverage, all SHA-256 hashes and release counts', () => {
  const required = process.env.REQUIRE_B2_AUDIO === '1';
  const reportPath = 'docs/B2_AUDIO_BUILD.json';
  const newTexts = Object.keys(b2AudioManifest.clips);
  if (!required && newTexts.length === 0 && !existsSync(reportPath)) {
    assert.equal(isUnitAudioReady(lessonsForUnit('BIPA4', 0)), false);
    return;
  }
  assert.ok(newTexts.length > 0, 'Complete prerecorded B2 manifest is required');
  const report = JSON.parse(readFileSync(reportPath, 'utf8'));
  const baseline = JSON.parse(readFileSync('docs/B1_AUDIO_BUILD.json', 'utf8'));
  const voices = Object.keys(b2Catalog.voices);
  const physical = new Map();
  const expected = {};
  let reused = 0;
  let bytes = 0;
  for (const row of b2Catalog.texts) {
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
        assert.equal(clip.path, `assets/audio/b2/${voice}/${row.key}.mp3`);
        assert.ok(!physical.has(clip.path), clip.path);
        physical.set(clip.path, clip);
        (expected[row.text] ??= {})[voice] = clip;
      }
    }
  }
  assert.deepEqual(b2AudioManifest.clips, expected);
  const found = voices.flatMap(voice => readdirSync('assets/audio/b2/' + voice)
    .map(file => 'assets/audio/b2/' + voice + '/' + file));
  assert.deepEqual(new Set(found), new Set(physical.keys()));
  const built = [...physical.values()];
  assert.equal(new Set(built.map(clip => clip.sha256)).size, built.length);
  assert.deepEqual(report.sources, baseline.sources);
  assert.equal(report.coverage_percent, 100);
  assert.equal(report.total_b2_clips, b2Catalog.texts.length * voices.length);
  assert.equal(report.new_clips, physical.size);
  assert.equal(report.reused_clips, reused);
  assert.equal(report.b2_bytes_including_reuse, bytes);
  assert.equal(report.new_bytes, built.reduce((total, clip) => total + clip.bytes, 0));
  assert.equal(report.total_physical_clips, baseline.total_physical_clips + built.length);
  assert.equal(report.total_physical_bytes, baseline.total_physical_bytes + report.new_bytes);
  assert.equal(report.pilot.length, 20);
  for (const {text, voice, ...clip} of report.pilot) assert.deepEqual(clip, expected[text][voice]);
  for (let unit = 0; unit < 12; unit++) assert.ok(isUnitAudioReady(lessonsForUnit('BIPA4', unit)));
});
