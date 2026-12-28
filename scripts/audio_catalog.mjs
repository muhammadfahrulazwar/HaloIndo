import {createHash} from 'node:crypto';
import {lessons} from '../src/curriculum.js';
export const voices = {nina:{name:'Nina',gender:'female',release:'v2.6.0'},omar:{name:'Omar',gender:'male',release:'v2.7.0'}};
export const normalize=text=>text.normalize('NFC').trim().replace(/\s+/gu,' ');
export const audioKey=text=>createHash('sha256').update(normalize(text)).digest('hex').slice(0,24);
export const references=lessons.filter(l=>/^bipa1-(0[1-9]|10)-/.test(l.id)).flatMap(l=>[
  ...l.words.map(([text])=>({lesson:l.id,text:normalize(text),kind:'word'})),
  ...l.dialogue.map(([speaker,text])=>({lesson:l.id,text:normalize(text),kind:'dialogue',speaker}))
]);
export const texts=[...new Set(references.map(r=>r.text))];
export const pilot=[...new Set(Array.from({length:10},(_,i)=>references.find(r=>r.lesson.startsWith('bipa1-'+String(i+1).padStart(2,'0'))&&r.kind==='dialogue').text))];
if(new Set(texts.map(audioKey)).size!==texts.length)throw Error('Audio key collision');
if(process.argv[1]&&import.meta.url===new URL(process.argv[1],'file:').href)
  console.log(JSON.stringify({voices,references,texts:texts.map(text=>({text,key:audioKey(text)})),pilot},null,2));
