import test from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs';
import {lessons} from '../src/curriculum.js';
import {locales} from '../src/locales.js';
import {setUiLocale} from '../src/ui.js';
import {at} from '../src/active-i18n.js';
import {
  SRS_KEY, emptySrs, parseSrs, loadSrs, saveSrs,
  nextSchedule, reviewCard, isDue, previewIntervals,
  cumulativeDeck, dueCards, srsStats
} from '../src/srs.js';
import {
  normalizeIndonesian, tokenizeSentence,
  buildSentenceExercises, buildDictationExercises,
  buildAffixClozeExercises, evaluateTypedAnswer,
  renderActivePracticePanel
} from '../src/active-practice.js';
import {ShadowingRecorder, renderShadowingWidget} from '../src/shadowing.js';
import {parseReader} from '../src/study-state.js';

test('SM-2 SRS schedules Again, Hard, Good, and Easy with bounded ease and valid intervals', () => {
  const t0 = 1_700_000_000_000;
  let state = emptySrs();

  // First Good review -> 1 day
  state = reviewCard(state, 'terima kasih', 3, t0);
  const c1 = state.cards['terima kasih'];
  assert.equal(c1.reps, 1);
  assert.equal(c1.intervalDays, 1);
  assert.equal(isDue(state, 'terima kasih', t0 + 1000), false);
  assert.equal(isDue(state, 'terima kasih', t0 + 24 * 60 * 60 * 1000), true);

  // Second Good review -> 3 days
  state = reviewCard(state, 'terima kasih', 3, t0);
  assert.equal(state.cards['terima kasih'].reps, 2);
  assert.equal(state.cards['terima kasih'].intervalDays, 3);

  // Easy review -> grows interval and increases ease up to cap
  state = reviewCard(state, 'terima kasih', 4, t0);
  assert.ok(state.cards['terima kasih'].intervalDays >= 9);
  assert.ok(state.cards['terima kasih'].ease > 2.5);

  // Again review -> resets reps, increments lapses, schedules in 10 minutes
  state = reviewCard(state, 'terima kasih', 1, t0);
  assert.equal(state.cards['terima kasih'].reps, 0);
  assert.equal(state.cards['terima kasih'].lapses, 1);
  assert.equal(state.cards['terima kasih'].dueAt, t0 + 10 * 60 * 1000);

  // Ease floor stays >= 1.3 even after repeated lapses
  for (let i = 0; i < 15; i++) {
    state = reviewCard(state, 'terima kasih', 1, t0);
  }
  assert.ok(state.cards['terima kasih'].ease >= 1.3);

  // Preview intervals returns all 4 grades
  const previews = previewIntervals(state, 'terima kasih', t0);
  assert.deepEqual(previews.map(p => p.grade), [1, 2, 3, 4]);
  assert.equal(previews[0].unit, 'min');
  assert.equal(previews[2].unit, 'days');
});

test('SRS persistence sanitizes malformed storage and computes cumulative cross-unit decks', () => {
  const mem = new Map();
  const storage = {getItem: k => mem.get(k) ?? null, setItem: (k, v) => mem.set(k, v)};
  assert.deepEqual(parseSrs('not-json'), emptySrs());
  assert.deepEqual(parseSrs(JSON.stringify({version: 99, cards: {}})), emptySrs());

  let state = reviewCard(emptySrs(), 'selamat pagi', 3, 1_000_000);
  assert.equal(saveSrs(storage, state), true);
  assert.ok(mem.has(SRS_KEY));
  const reloaded = loadSrs(storage);
  assert.equal(reloaded.cards['selamat pagi'].reps, 1);

  const progress = {
    completed: {'bipa1-01-01': 100, 'bipa1-01-02': 80, 'bipa1-01-03': 50},
    cards: {'kopi': true}
  };
  const deck = cumulativeDeck(lessons, progress);
  assert.ok(deck.length >= 10, 'Expected cumulative deck from completed lessons');
  assert.equal(new Set(deck.map(c => c.id)).size, deck.length, 'Cumulative deck must be deduplicated');

  const due = dueCards(deck, emptySrs(), 1_000_000);
  assert.equal(due.length, deck.length);
  const stats = srsStats(deck, emptySrs(), 1_000_000);
  assert.equal(stats.total, deck.length);
  assert.equal(stats.due, deck.length);
  assert.equal(stats.mastered, 0);
});

test('Active Practice Studio generates deterministic exercises across all 320 BIPA 1-7 lessons', () => {
  assert.equal(lessons.length, 320);
  for (const lesson of lessons) {
    const builders = buildSentenceExercises(lesson);
    const dictations = buildDictationExercises(lesson);
    const clozes = buildAffixClozeExercises(lesson);

    assert.equal(builders.length, lesson.dialogue.length);
    assert.equal(dictations.length, lesson.dialogue.length);
    assert.equal(clozes.length, lesson.dialogue.length);

    for (const ex of builders) {
      assert.equal(ex.bank.length, ex.tokens.length);
      const rebuilt = [...ex.bank].sort((a, b) => a.index - b.index).map(x => x.word).join(' ');
      assert.equal(rebuilt, ex.tokens.join(' '));
    }
    for (const ex of clozes) {
      assert.ok(ex.masked.includes('_____'), `Missing cloze blank in ${lesson.id}`);
      assert.ok(ex.answer.length > 0, `Empty cloze answer in ${lesson.id}`);
    }
  }
});

test('Typed answer evaluator scores exact, partial, and empty Indonesian answers cleanly', () => {
  assert.equal(normalizeIndonesian('Selamat pagi, Bu!'), 'selamat pagi bu');
  assert.deepEqual(tokenizeSentence('Saya mau kopi.'), ['Saya', 'mau', 'kopi.']);

  const exact = evaluateTypedAnswer('selamat pagi bu', 'Selamat pagi, Bu!');
  assert.equal(exact.exact, true);
  assert.equal(exact.score, 100);

  const partial = evaluateTypedAnswer('selamat sore bu', 'Selamat pagi, Bu!');
  assert.equal(partial.exact, false);
  assert.ok(partial.score > 50 && partial.score < 100);
  assert.equal(partial.tokens.some(t => t.status === 'missing'), true);

  const empty = evaluateTypedAnswer('', 'Terima kasih');
  assert.equal(empty.exact, false);
  assert.equal(empty.score, 0);

  setUiLocale('en');
  const html = renderActivePracticePanel(lessons[0], {lessonId: lessons[0].id, tab: 'builder', index: 0, picked: [], typed: '', checked: false, revealed: false});
  assert.ok(html.includes('id="active-practice-studio"'));
  assert.ok(html.includes('data-ap-tab="dictation"'));
  assert.ok(html.includes('data-ap-tab="cloze"'));
});

test('Active-learning i18n covers all 10 HaloIndo locales with intact placeholders', () => {
  const keys = [
    'srsDeck', 'cumulativeDeck', 'dueCount', 'allCaughtUp', 'ratePrompt',
    'again', 'hard', 'good', 'easy', 'inMin', 'inDays', 'dueHomeTitle',
    'dueHomeSub', 'activeTitle', 'activeSub', 'tabBuilder', 'tabDictation',
    'tabCloze', 'builderPrompt', 'dictationPrompt', 'clozePrompt',
    'listenNormal', 'listenSlow', 'typePlaceholder', 'check', 'reset',
    'nextItem', 'showAnswer', 'correctMsg', 'almostMsg', 'tryAgainMsg',
    'answerLabel', 'hintLabel', 'shadowTitle', 'shadowSub', 'recordBtn',
    'stopBtn', 'playMineBtn', 'recordingMsg', 'recordedMsg', 'micDeniedMsg',
    'emptyCumulative'
  ];
  for (const loc of locales) {
    setUiLocale(loc.id);
    for (const k of keys) {
      const val = at(k, {due: 5, mastered: 2, n: 3, count: 4});
      assert.ok(val && val !== k, `Missing translation for ${loc.id}.${k}`);
      assert.ok(!/\{[a-z]+\}/.test(val), `Unreplaced placeholder in ${loc.id}.${k}: ${val}`);
    }
  }
  setUiLocale('en');
});

test('ShadowingRecorder degrades gracefully outside browsers and study-state accepts BIPA 1-7 IDs', () => {
  const rec = new ShadowingRecorder();
  assert.equal(rec.isSupported(), false);
  const widgetHtml = renderShadowingWidget(rec);
  assert.ok(widgetHtml.includes('data-shadow-toggle'));
  assert.ok(widgetHtml.includes('data-shadow-play'));

  const bipaState = parseReader(JSON.stringify({version: 1, mode: 'guided', lesson: 'bipa7-10-04', step: 'check', answers: {'0': 1}}));
  assert.equal(bipaState.lesson, 'bipa7-10-04');
  assert.equal(bipaState.step, 'check');

  const legacyState = parseReader(JSON.stringify({version: 1, mode: 'full', lesson: 'a1-01-01', step: 'notes', answers: {}}));
  assert.equal(legacyState.lesson, 'bipa1-01-01');
});

test('Service worker precaches all active-learning modules', () => {
  const sw = fs.readFileSync(new URL('../sw.js', import.meta.url), 'utf8');
  for (const mod of ['active-i18n.js', 'srs.js', 'active-practice.js', 'shadowing.js']) {
    assert.ok(sw.includes(`./src/${mod}?v=1.2.1`), `sw.js missing precache entry for ${mod}`);
  }
});
