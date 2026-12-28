// Offline SM-2 Spaced Repetition System (SRS) + Cumulative Cross-Unit Review.
// Stored independently under haloindo.srs.v1 without mutating haloindo.progress.v1.
export const SRS_KEY = 'haloindo.srs.v1';
const MINUTE_MS = 60 * 1000;
const DAY_MS = 24 * 60 * 60 * 1000;

export const emptySrs = () => ({version: 1, cards: {}});

export function parseSrs(raw) {
  try {
    const v = JSON.parse(raw);
    if (v?.version !== 1 || !v.cards || typeof v.cards !== 'object' || Array.isArray(v.cards)) return emptySrs();
    const cards = {};
    for (const [word, entry] of Object.entries(v.cards)) {
      if (!word || !entry || typeof entry !== 'object') continue;
      const reps = Number.isInteger(entry.reps) && entry.reps >= 0 ? entry.reps : 0;
      const intervalDays = typeof entry.intervalDays === 'number' && Number.isFinite(entry.intervalDays) && entry.intervalDays >= 0 ? entry.intervalDays : 0;
      const ease = typeof entry.ease === 'number' && Number.isFinite(entry.ease) ? Math.max(1.3, Math.min(3.5, entry.ease)) : 2.5;
      const dueAt = typeof entry.dueAt === 'number' && Number.isFinite(entry.dueAt) ? entry.dueAt : 0;
      const lapses = Number.isInteger(entry.lapses) && entry.lapses >= 0 ? entry.lapses : 0;
      const lastGrade = Number.isInteger(entry.lastGrade) && entry.lastGrade >= 1 && entry.lastGrade <= 4 ? entry.lastGrade : 0;
      cards[word] = {reps, intervalDays, ease, dueAt, lapses, lastGrade};
    }
    return {version: 1, cards};
  } catch {
    return emptySrs();
  }
}

export function loadSrs(storage) {
  try { return parseSrs(storage.getItem(SRS_KEY)); }
  catch { return emptySrs(); }
}

export function saveSrs(storage, state) {
  try { storage.setItem(SRS_KEY, JSON.stringify(state)); return true; }
  catch { return false; }
}

// Grade: 1 = Again, 2 = Hard, 3 = Good, 4 = Easy
export function nextSchedule(prev, grade, now = Date.now()) {
  const base = prev || {reps: 0, intervalDays: 0, ease: 2.5, dueAt: now, lapses: 0, lastGrade: 0};
  const g = Math.max(1, Math.min(4, Number(grade) || 3));
  let {reps, intervalDays, ease, lapses} = base;

  if (g === 1) {
    reps = 0;
    lapses += 1;
    intervalDays = 0;
    ease = Math.max(1.3, Number((ease - 0.2).toFixed(2)));
    return {reps, intervalDays, ease, lapses, lastGrade: g, dueAt: now + 10 * MINUTE_MS};
  }

  if (g === 2) {
    reps = Math.max(1, reps + 1);
    intervalDays = intervalDays < 1 ? 0.5 : Number(Math.max(1, intervalDays * 1.2).toFixed(2));
    ease = Math.max(1.3, Number((ease - 0.15).toFixed(2)));
  } else if (g === 3) {
    reps += 1;
    if (reps === 1) intervalDays = 1;
    else if (reps === 2) intervalDays = 3;
    else intervalDays = Math.round(intervalDays * ease);
  } else {
    reps += 1;
    if (reps === 1) intervalDays = 4;
    else if (reps === 2) intervalDays = 7;
    else intervalDays = Math.round(intervalDays * ease * 1.3);
    ease = Math.min(3.5, Number((ease + 0.15).toFixed(2)));
  }

  return {reps, intervalDays, ease, lapses, lastGrade: g, dueAt: now + Math.round(intervalDays * DAY_MS)};
}

export function reviewCard(state, word, grade, now = Date.now()) {
  const next = nextSchedule(state.cards[word], grade, now);
  return {...state, cards: {...state.cards, [word]: next}};
}

export function isDue(state, word, now = Date.now()) {
  const entry = state.cards[word];
  return !entry || entry.dueAt <= now;
}

export function previewIntervals(state, word, now = Date.now()) {
  return [1, 2, 3, 4].map(grade => {
    const next = nextSchedule(state.cards[word], grade, now);
    const deltaMs = Math.max(MINUTE_MS, next.dueAt - now);
    if (deltaMs < DAY_MS) return {grade, unit: 'min', n: Math.max(1, Math.round(deltaMs / MINUTE_MS))};
    return {grade, unit: 'days', n: Math.max(1, Math.round(deltaMs / DAY_MS))};
  });
}

// Build a deduplicated cumulative vocabulary deck across all completed lessons + saved words.
export function cumulativeDeck(lessons, progress) {
  const map = new Map();
  const completedIds = new Set(Object.entries(progress?.completed || {}).filter(([, score]) => score >= 70).map(([id]) => id));
  for (const lesson of lessons) {
    const lessonCompleted = completedIds.has(lesson.id);
    for (const [id, en] of lesson.words) {
      if (!lessonCompleted && !progress?.cards?.[id]) continue;
      if (!map.has(id)) map.set(id, {id, meanings: new Set(), lessonId: lesson.id});
      map.get(id).meanings.add(en);
    }
  }
  return [...map.values()].map(({id, meanings, lessonId}) => ({id, en: [...meanings].join(' · '), lessonId}));
}

export function dueCards(deck, state, now = Date.now()) {
  return deck
    .filter(card => isDue(state, card.id, now))
    .sort((a, b) => (state.cards[a.id]?.dueAt || 0) - (state.cards[b.id]?.dueAt || 0));
}

export function srsStats(deck, state, now = Date.now()) {
  let due = 0, mastered = 0;
  for (const card of deck) {
    const entry = state.cards[card.id];
    if (!entry || entry.dueAt <= now) due++;
    if (entry && entry.reps >= 2 && entry.intervalDays >= 3) mastered++;
  }
  return {total: deck.length, due, mastered};
}
