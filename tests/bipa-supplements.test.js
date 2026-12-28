import test from 'node:test';
import assert from 'node:assert/strict';
import {createHash} from 'node:crypto';
import {existsSync, readFileSync} from 'node:fs';
import {levels, lessons, lessonsForUnit, lessonById} from '../src/curriculum.js';
import {bipaSupplementLessons, bipaSupplementUnits} from '../src/bipa-supplements.js';
import {audioManifest, clipFor, isUnitAudioReady, unitClips} from '../src/audio.js';
import {bipasupAudioManifest} from '../src/audio-manifest-bipasup.js';
import {bipasupCatalog} from '../scripts/audio_catalog_bipasup.mjs';

test('BIPA 1-6 supplements add 24 original lessons across 6 new units (one per level)', () => {
  assert.equal(bipaSupplementLessons.length, 24);
  const expectedUnits = [
    ['BIPA1', 10, 'bipa1-11'],
    ['BIPA2', 10, 'bipa2-11'],
    ['BIPA3', 12, 'bipa3-13'],
    ['BIPA4', 12, 'bipa4-13'],
    ['BIPA5', 10, 'bipa5-11'],
    ['BIPA6', 10, 'bipa6-11'],
  ];
  for (const [levelId, unitIdx, prefix] of expectedUnits) {
    const level = levels.find(l => l.id === levelId);
    assert.equal(level.units[unitIdx], bipaSupplementUnits[levelId]);
    const group = lessonsForUnit(levelId, unitIdx);
    assert.equal(group.length, 4, `${levelId} supplement unit must have 4 lessons`);
    for (let slot = 1; slot <= 4; slot++) {
      const id = `${prefix}-0${slot}`;
      const lesson = lessonById(id);
      assert.ok(lesson, `Missing lesson ${id}`);
      assert.ok(lesson.title && lesson.subtitle && lesson.task && lesson.task.length >= 60, id);
      assert.equal(lesson.notes.length, 2, id);
      assert.equal(lesson.words.length, 6, id);
      assert.equal(new Set(lesson.words.map(([w]) => w)).size, 6, id);
      assert.equal(lesson.dialogue.length, 4, id);
      assert.equal(lesson.quiz.length, 4, id);
      for (const q of lesson.quiz) {
        assert.equal(q.options.length, 3, id);
        assert.equal(new Set(q.options).size, 3, id);
        assert.ok(Number.isInteger(q.answer) && q.answer >= 0 && q.answer < 3, id);
      }
    }
  }
});

test('BIPA 1-6 supplements have 100% SHA-256 verified Nina & Omar audio coverage', () => {
  const reportPath = 'docs/BIPASUP_AUDIO_BUILD.json';
  assert.ok(existsSync(reportPath), 'docs/BIPASUP_AUDIO_BUILD.json must exist');
  const report = JSON.parse(readFileSync(reportPath, 'utf8'));
  const voices = Object.keys(bipasupCatalog.voices);
  for (const row of bipasupCatalog.texts) {
    for (const voice of voices) {
      const clip = clipFor(row.text, voice, audioManifest);
      assert.ok(clip, `Missing ${voice} clip for ${row.text}`);
      const buffer = readFileSync(clip.path);
      assert.equal(buffer.length, clip.bytes, clip.path);
      assert.equal(createHash('sha256').update(buffer).digest('hex'), clip.sha256, clip.path);
    }
  }
  assert.equal(Object.keys(bipasupAudioManifest.clips).length, bipasupCatalog.texts.filter(r => Object.keys(r.reused).length === 0).length);
  assert.equal(report.total_bipasup_clips, bipasupCatalog.texts.length * voices.length);
  for (const [levelId, unitIdx] of [['BIPA1',10],['BIPA2',10],['BIPA3',12],['BIPA4',12],['BIPA5',10],['BIPA6',10]]) {
    const group = lessonsForUnit(levelId, unitIdx);
    assert.ok(isUnitAudioReady(group), `${levelId} supplement unit audio must be ready`);
    assert.ok(unitClips(group).length > 0);
  }
});
