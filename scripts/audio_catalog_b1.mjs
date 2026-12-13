import {pathToFileURL} from 'node:url';
import {b1Lessons} from '../src/b1.js';
import {audioManifest as a1} from '../src/audio-manifest.js';
import {a2AudioManifest as a2} from '../src/audio-manifest-a2.js';
import {audioKey, normalize, voices} from './audio_catalog.mjs';

export function buildLevelCatalog(lessons, previous, level) {
  const references = lessons.flatMap(lesson => [
    ...lesson.words.map(([text]) => ({lesson: lesson.id, kind: 'vocabulary', text: normalize(text)})),
    ...lesson.dialogue.map(([, text]) => ({lesson: lesson.id, kind: 'dialogue', text: normalize(text)})),
  ]);
  const texts = [...new Set(references.map(({text}) => text))].map(text => ({
    text,
    key: audioKey(text),
    reused: Object.fromEntries(Object.keys(voices).flatMap(voice => {
      const clip = previous.map(manifest => manifest.clips[text]?.[voice]).find(Boolean);
      return clip ? [[voice, clip]] : [];
    })),
  }));
  if (new Set(texts.map(({key}) => key)).size !== texts.length) {
    throw new Error('Collision in ' + level + ' audio keys');
  }
  const byText = new Map(texts.map(row => [row.text, row]));
  const pilot = [];
  for (let unit = 1; unit <= 12 && pilot.length < 10; unit++) {
    const prefix = level + '-' + String(unit).padStart(2, '0') + '-';
    const sample = references.find(({lesson, kind, text}) =>
      lesson.startsWith(prefix) && kind === 'dialogue' &&
      Object.keys(byText.get(text).reused).length === 0 && !pilot.includes(text));
    if (sample) pilot.push(sample.text);
  }
  if (pilot.length !== 10) throw new Error('Expected ten new pilot texts');

  return {
    voices, references, texts, pilot,
    units: new Set(lessons.map(lesson => lesson.id.slice(0, 5))).size,
    lessons: lessons.length,
    quiz_questions: lessons.reduce((total, lesson) => total + lesson.quiz.length, 0),
    practice_tasks: lessons.filter(lesson => lesson.task).length,
  };
}

export const b1Catalog = buildLevelCatalog(b1Lessons, [a1, a2], 'b1');
if (process.argv[1] && import.meta.url === pathToFileURL(process.argv[1]).href) {
  console.log(JSON.stringify(b1Catalog));
}
