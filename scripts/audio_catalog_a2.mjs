import {lessons} from '../src/curriculum.js';
import {audioKey,normalize,voices,texts as a1Texts} from './audio_catalog.mjs';
export const a2References=lessons.filter(l=>/^bipa2-(0[1-9]|10)-/.test(l.id)).flatMap(l=>[
  ...l.words.map(([text])=>({lesson:l.id,text:normalize(text),kind:'word'})),
  ...l.dialogue.map(([speaker,text])=>({lesson:l.id,text:normalize(text),kind:'dialogue',speaker}))
]);
export const a2Texts=[...new Set(a2References.map(r=>r.text))];
const existing=new Set(a1Texts);
export const reusedTexts=a2Texts.filter(t=>existing.has(t));
export const newTexts=a2Texts.filter(t=>!existing.has(t));
export const a2Pilot=Array.from({length:10},(_,i)=>a2References.find(r=>r.lesson.startsWith('bipa2-'+String(i+1).padStart(2,'0'))&&r.kind==='dialogue'&&!existing.has(r.text)).text);
if(new Set([...a1Texts,...newTexts].map(audioKey)).size!==a1Texts.length+newTexts.length)throw Error('Audio key collision');
if(process.argv[1]&&import.meta.url===new URL(process.argv[1],'file:').href)
  console.log(JSON.stringify({voices,references:a2References,texts:newTexts.map(text=>({text,key:audioKey(text)})),allTexts:a2Texts,reused:reusedTexts,pilot:a2Pilot},null,2));
