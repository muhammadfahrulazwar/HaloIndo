import {pathToFileURL} from 'node:url';
import {bipaSupplementLessons} from '../src/bipa-supplements.js';
import {audioManifest as a1} from '../src/audio-manifest.js';
import {a2AudioManifest as a2} from '../src/audio-manifest-a2.js';
import {b1AudioManifest as b1} from '../src/audio-manifest-b1.js';
import {b2AudioManifest as b2} from '../src/audio-manifest-b2.js';
import {c1AudioManifest as c1} from '../src/audio-manifest-c1.js';
import {c2AudioManifest as c2} from '../src/audio-manifest-c2.js';
import {bipa7AudioManifest as bipa7} from '../src/audio-manifest-bipa7.js';
import {audioKey, normalize, voices} from './audio_catalog.mjs';

const previous = [a1, a2, b1, b2, c1, c2, bipa7];
const references = bipaSupplementLessons.flatMap(lesson => [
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
  throw new Error('Collision in bipasup audio keys');
}
const byText = new Map(texts.map(row => [row.text, row]));
const pilot = [];
for (const {kind, text} of references) {
  if (pilot.length >= 10) break;
  if (kind === 'dialogue' && Object.keys(byText.get(text).reused).length === 0 && !pilot.includes(text)) {
    pilot.push(text);
  }
}

export const bipasupCatalog = {
  voices,
  references,
  texts,
  pilot,
  units: new Set(bipaSupplementLessons.map(lesson => lesson.id.split('-').slice(0, 2).join('-'))).size,
  lessons: bipaSupplementLessons.length,
  quiz_questions: bipaSupplementLessons.reduce((total, lesson) => total + lesson.quiz.length, 0),
  practice_tasks: bipaSupplementLessons.filter(lesson => lesson.task).length,
};

if (process.argv[1] && import.meta.url === pathToFileURL(process.argv[1]).href) {
  console.log(JSON.stringify(bipasupCatalog));
}
