import test from 'node:test';
import assert from 'node:assert/strict';
import {createHash} from 'node:crypto';
import {existsSync, readFileSync, readdirSync} from 'node:fs';
import {b1Lessons} from '../src/b1.js';
import {levels, lessons, lessonsForUnit, lessonById, vocabularyCards} from '../src/curriculum.js';
import {b1AudioManifest} from '../src/audio-manifest-b1.js';
import {clipFor, isUnitAudioReady, unitClips} from '../src/audio.js';
import {parseProgress, recordResult, calculateScore, toggleCard} from '../src/progress.js';
import {b1Catalog} from '../scripts/audio_catalog_b1.mjs';

test('B1 covers all twelve planned units in order with original, complete lessons', () => {
  const b1 = levels.find(({id}) => id === 'BIPA3');
  assert.equal(b1.units.length, 12);
  assert.equal(b1Lessons.length, 48);
  assert.equal(new Set(b1Lessons.map(lesson => lesson.title)).size, 48);
  assert.equal(new Set(b1Lessons.map(lesson => lesson.task)).size, 48);
  const legacyDialogue = new Set(lessons.slice(0, 80).flatMap(lesson => lesson.dialogue.map(([, id]) => id)));
  for (let unit = 0; unit < b1.units.length; unit++) {
    const group = lessonsForUnit('BIPA3', unit);
    assert.equal(group.length, 4);
    for (const [slot, lesson] of group.entries()) {
      const id = 'bipa3-' + String(unit + 1).padStart(2, '0') + '-0' + (slot + 1);
      assert.equal(lesson.id, id);
      assert.equal(lessonById(id), lesson);
      assert.ok(lesson.title && lesson.subtitle && lesson.task.length >= 70, id);
      assert.ok(lesson.notes.length >= 2 && lesson.notes.every(pair => pair.every(Boolean)), id);
      assert.equal(new Set(lesson.words.map(([word]) => word)).size, 5, id);
      assert.ok(lesson.words.every(pair => pair.every(Boolean)), id);
      assert.ok(lesson.dialogue.length >= 5, id);
      for (const [index, [speaker, text, translation]] of lesson.dialogue.entries()) {
        assert.equal(speaker, index % 2 ? 'B' : 'A', id);
        assert.ok(text && translation && !legacyDialogue.has(text), id);
      }
      assert.equal(lesson.quiz.length, 4);
      for (const {q, answer, options} of lesson.quiz) {
        assert.ok(q && Number.isInteger(answer) && answer >= 0 && answer < options.length, id);
        assert.equal(new Set(options).size, 3, id);
        assert.ok(options.every(Boolean), id);
      }
      const answers = lesson.quiz.map(question => question.answer);
      assert.equal(calculateScore(lesson.quiz, answers), 100, id);
      answers[0] = (answers[0] + 1) % 3;
      assert.equal(calculateScore(lesson.quiz, answers), 75, id);
    }
  }
});

test('A1 and A2 curriculum, progress and saved vocabulary remain available with B1', () => {
  const original = {version: 1, completed: {'bipa1-01-01': 100, 'bipa2-01-01': 75}, cards: {Halo: true, Biasanya: true}};
  const updated = toggleCard(recordResult(parseProgress(JSON.stringify(original)), 'bipa3-01-01', 100), 'Awalnya');
  assert.deepEqual(parseProgress(JSON.stringify(updated)), {
    ...original,
    completed: {...original.completed, 'bipa3-01-01': 100},
    cards: {...original.cards, Awalnya: true},
  });
  assert.deepEqual(vocabularyCards(updated.cards).map(card => card.id), ['Halo', 'Biasanya', 'Awalnya']);
  for (const prior of ['bipa1', 'bipa2']) {
    assert.equal(lessons.filter(({id}) => id.startsWith(prior + '-')).length, 40);
  }
});

test('B1 catalog selects ten new pilot texts and exact prior recordings by voice', () => {
  const byText = new Map(b1Catalog.texts.map(row => [row.text, row]));
  assert.equal(new Set(b1Catalog.pilot).size, 10);
  assert.equal(new Set(b1Catalog.references.map(ref => ref.text)).size, byText.size);
  for (const text of b1Catalog.pilot) assert.deepEqual(byText.get(text).reused, {});
  for (const {text, reused} of b1Catalog.texts) {
    for (const [voice, clip] of Object.entries(reused)) {
      assert.match(clip.path, new RegExp('^assets/audio/a[12]/' + voice + '/'));
      assert.deepEqual(clipFor(text, voice), clip);
    }
  }
});

test('B1 audio gate verifies exact coverage, two voices, every hash and all physical files', () => {
  const required = process.env.REQUIRE_B1_AUDIO === '1';
  const reportPath = 'docs/B1_AUDIO_BUILD.json';
  const hasAudio = Object.keys(b1AudioManifest.clips).length > 0;
  if (!required && !hasAudio && !existsSync(reportPath)) {
    assert.equal(isUnitAudioReady(lessonsForUnit('BIPA3', 0)), false);
    return;
  }
  assert.ok(hasAudio, 'Complete prerecorded B1 manifest is required');
  const report = JSON.parse(readFileSync(reportPath, 'utf8'));
  assert.equal(report.coverage_percent, 100);
  assert.equal(report.units, 12);
  assert.equal(report.lessons, 48);
  assert.equal(report.references, b1Catalog.references.length);
  assert.equal(report.unique_texts, b1Catalog.texts.length);
  assert.equal(report.pilot.length, 20);
  assert.deepEqual(report.sources, JSON.parse(readFileSync('docs/A1_AUDIO_BUILD.json', 'utf8')).sources);
  const expectedNew = {};
  const files = new Set();
  const hashes = new Set();
  let reused = 0;
  let newBytes = 0;
  let totalBytes = 0;
  const voices = Object.keys(b1Catalog.voices);
  for (const row of b1Catalog.texts) {
    for (const voice of voices) {
      const clip = clipFor(row.text, voice);
      assert.ok(clip, `Missing ${voice} recording: ${row.text}`);
      const bytes = readFileSync(clip.path);
      assert.equal(bytes.length, clip.bytes, clip.path);
      assert.equal(createHash('sha256').update(bytes).digest('hex'), clip.sha256, clip.path);
      assert.ok(clip.duration >= 0.18 && clip.duration <= Math.max(8, row.text.length * 0.35), clip.path);
      totalBytes += clip.bytes;
      if (row.reused[voice]) {
        assert.deepEqual(clip, row.reused[voice], row.text);
        reused++;
      } else {
        assert.equal(clip.path, `assets/audio/b1/${voice}/${row.key}.mp3`);
        assert.ok(!files.has(clip.path) && !hashes.has(clip.sha256), clip.path);
        files.add(clip.path);
        hashes.add(clip.sha256);
        newBytes += clip.bytes;
        (expectedNew[row.text] ??= {})[voice] = clip;
      }
    }
  }
  assert.deepEqual(b1AudioManifest.clips, expectedNew);
  assert.deepEqual(new Set(voices.flatMap(voice =>
    readdirSync('assets/audio/b1/' + voice).map(name => 'assets/audio/b1/' + voice + '/' + name))), files);
  assert.equal(report.new_bytes, newBytes);
  assert.equal(report.b1_bytes_including_reuse, totalBytes);
  assert.equal(report.total_physical_clips, 1690 + files.size);
  assert.equal(report.total_physical_bytes, 15345302 + newBytes);
  assert.equal(report.new_clips, files.size);
  assert.equal(report.reused_clips, reused);
  assert.equal(report.total_b1_clips, voices.length * b1Catalog.texts.length);
  assert.deepEqual(new Set(report.pilot.map(clip => clip.text)), new Set(b1Catalog.pilot));
  for (const {text, voice, ...clip} of report.pilot) assert.deepEqual(clip, expectedNew[text][voice]);
  for (let i = 0; i < 12; i++) {
    const group = lessonsForUnit('BIPA3', i);
    assert.ok(isUnitAudioReady(group), 'B1 unit ' + (i + 1));
    const clips = unitClips(group);
    assert.equal(new Set(clips.map(clip => clip.path)).size, clips.length);
  }
});
