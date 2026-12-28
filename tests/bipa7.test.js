import test from 'node:test';
import assert from 'node:assert/strict';
import {createHash} from 'node:crypto';
import {existsSync, readdirSync, readFileSync} from 'node:fs';
import {bipa7Lessons} from '../src/bipa7.js';
import {levels, lessons, lessonsForUnit, lessonById} from '../src/curriculum.js';
import {bipa7AudioManifest} from '../src/audio-manifest-bipa7.js';
import {clipFor, isUnitAudioReady} from '../src/audio.js';
import {calculateScore, parseProgress} from '../src/progress.js';
import {parseExams} from '../src/exam-state.js';
import {bipa7Catalog} from '../scripts/audio_catalog_bipa7.mjs';

test('BIPA 7 adds 40 complete original lessons across ten SKL BIPA 7 units', () => {
  const bipa7 = levels.find(level => level.id === 'BIPA7');
  assert.equal(bipa7.units.length, 10);
  assert.equal(bipa7Lessons.length, 40);
  const earlier = lessons.filter(lesson => /^bipa[1-6]-/.test(lesson.id));
  assert.equal(earlier.length, 280);
  const legacyDialogue = new Set(earlier.flatMap(lesson => lesson.dialogue.map(line => line[1])));
  for (const field of ['id', 'title', 'task']) {
    assert.equal(new Set(bipa7Lessons.map(lesson => lesson[field])).size, 40);
  }
  for (let unit = 1; unit <= 10; unit++) {
    const group = lessonsForUnit('BIPA7', unit - 1);
    assert.equal(group.length, 4);
    for (const [slot, lesson] of group.entries()) {
      const id = 'bipa7-' + String(unit).padStart(2, '0') + '-0' + (slot + 1);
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

test('BIPA 7 audio gate verifies exact coverage, all SHA-256 hashes and release counts', () => {
  const reportPath = 'docs/BIPA7_AUDIO_BUILD.json';
  const newTexts = Object.keys(bipa7AudioManifest.clips);
  assert.ok(newTexts.length > 0 && existsSync(reportPath), 'Complete prerecorded BIPA 7 manifest and report are required');
  const report = JSON.parse(readFileSync(reportPath, 'utf8'));
  const baseline = JSON.parse(readFileSync('docs/C2_AUDIO_BUILD.json', 'utf8'));
  const voices = Object.keys(bipa7Catalog.voices);
  const physical = new Map();
  const expected = {};
  let reused = 0;
  let bytes = 0;
  for (const row of bipa7Catalog.texts) {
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
        assert.equal(clip.path, `assets/audio/bipa7/${voice}/${row.key}.mp3`);
        assert.ok(!physical.has(clip.path), clip.path);
        physical.set(clip.path, clip);
        (expected[row.text] ??= {})[voice] = clip;
      }
    }
  }
  assert.deepEqual(bipa7AudioManifest.clips, expected);
  const found = voices.flatMap(voice => readdirSync('assets/audio/bipa7/' + voice)
    .map(file => 'assets/audio/bipa7/' + voice + '/' + file));
  assert.deepEqual(new Set(found), new Set(physical.keys()));
  const built = [...physical.values()];
  assert.equal(new Set(built.map(clip => clip.sha256)).size, built.length);
  assert.deepEqual(report.sources, baseline.sources);
  assert.equal(report.coverage_percent, 100);
  assert.equal(report.total_bipa7_clips, bipa7Catalog.texts.length * voices.length);
  assert.equal(report.new_clips, physical.size);
  assert.equal(report.reused_clips, reused);
  assert.equal(report.bipa7_bytes_including_reuse, bytes);
  assert.equal(report.new_bytes, built.reduce((total, clip) => total + clip.bytes, 0));
  assert.equal(report.total_physical_clips, baseline.total_physical_clips + built.length);
  assert.equal(report.total_physical_bytes, baseline.total_physical_bytes + report.new_bytes);
  for (let unit = 0; unit < 10; unit++) assert.ok(isUnitAudioReady(lessonsForUnit('BIPA7', unit)));
});

test('Legacy CEFR progress and exam history migrate cleanly to BIPA 1-6', () => {
  const migrated = parseProgress(JSON.stringify({
    version: 1,
    completed: {'a1-01-01': 100, 'a2-02-01': 80, 'b1-03-02': 90, 'b2-04-03': 75, 'c1-05-04': 85, 'c2-10-04': 95, 'bipa7-01-01': 100},
    cards: {Halo: true}
  }));
  assert.deepEqual(migrated.completed, {
    'bipa1-01-01': 100, 'bipa2-02-01': 80, 'bipa3-03-02': 90, 'bipa4-04-03': 75, 'bipa5-05-04': 85, 'bipa6-10-04': 95, 'bipa7-01-01': 100
  });
  const migratedExam = parseExams(JSON.stringify({
    version: 1,
    active: {},
    history: {
      A1: [{id: '1700000000000-legacy', started: 1700000000000, finished: 1700000060000, expired: false, answers: Array(24).fill(0), writing: 'Halo', writingChecks: [true,false,false,false], speakingChecks: [false,false,false,false]}]
    }
  }));
  assert.equal(migratedExam.history.BIPA1.length, 1);
  assert.equal(migratedExam.history.BIPA1[0].id, '1700000000000-legacy');
});
