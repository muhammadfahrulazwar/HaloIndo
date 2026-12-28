import {bipaSupplementLessons,bipaSupplementUnits} from './bipa-supplements.js?v=1.2.0';
import {bipa7Lessons} from './bipa7.js?v=1.2.0';
import {c2Lessons} from './c2.js?v=1.2.0';
import {c1Lessons} from './c1.js?v=1.2.0';
import {b2Lessons} from './b2.js?v=1.2.0';
import {b1Lessons} from './b1.js?v=1.2.0';
import {a2Lessons} from './a2.js?v=1.2.0';
import {a1More} from './a1-more.js?v=1.2.0';

// HaloIndo BIPA 1–7 curriculum aligned with SKL BIPA (Permendikbud No. 27/2017).
export const levels = [
  { id: 'BIPA1', name: 'Basic 1 · Pemula', goal: 'Introduce yourself, use polite greetings, and navigate concrete everyday encounters.', units: ['Greetings and introductions', 'Numbers and prices', 'Family and people', 'Time and daily activities', 'Food and drinks', 'Places and directions', 'Shopping', 'Home and objects', 'Simple travel', 'BIPA 1 review', bipaSupplementUnits.BIPA1] },
  { id: 'BIPA2', name: 'Basic 2 · Dasar', goal: 'Handle familiar routines, immediate needs, and simple narratives about personal experiences.', units: ['Daily life', 'Health and wellbeing', 'Transport', 'At the market', 'Making plans', 'Friends and invitations', 'Past experiences', 'School and work', 'Everyday services', 'BIPA 2 review', bipaSupplementUnits.BIPA2] },
  { id: 'BIPA3', name: 'Intermediate 1 · Pra-Madya', goal: 'Communicate independently about experiences, opinions, travel, and Indonesian cultural traditions.', units: ['Stories and memories', 'Hobbies and interests', 'Travel problems', 'Workplace conversations', 'Study and learning', 'News and information', 'Culture and traditions', 'Giving advice', 'Digital life', 'Community', 'Agreeing and disagreeing', 'BIPA 3 review', bipaSupplementUnits.BIPA3] },
  { id: 'BIPA4', name: 'Intermediate 2 · Madya', goal: 'Discuss complex social and workplace subjects and adapt Indonesian register to context.', units: ['Professional communication', 'Education and careers', 'Public services', 'Media literacy', 'Social issues', 'Environment', 'Business communication', 'Persuasion and negotiation', 'Formal writing', 'Presentations', 'Language and identity', 'BIPA 4 review', bipaSupplementUnits.BIPA4] },
  { id: 'BIPA5', name: 'Advanced 1 · Pra-Mahir', goal: 'Express nuanced ideas fluently across academic, institutional, and formal Indonesian settings.', units: ['Academic reading', 'Argumentation', 'Professional reports', 'Research and evidence', 'Rhetoric and nuance', 'Formal correspondence', 'Literary analysis', 'Public discourse', 'Regional variation and register', 'BIPA 5 review', bipaSupplementUnits.BIPA5] },
  { id: 'BIPA6', name: 'Advanced 2 · Mahir', goal: 'Interpret literary, specialist, and cultural texts with precision and stylistic control.', units: ['Advanced idiom', 'Literature and interpretation', 'Specialist texts', 'Critical discourse', 'Translation and register', 'Cultural nuance', 'Extended academic writing', 'Extended presentations', 'Synthesis and debate', 'BIPA 6 review', bipaSupplementUnits.BIPA6] },
  { id: 'BIPA7', name: 'Mastery · Paripurna', goal: 'Communicate with near-native precision in diplomacy, scholarship, journalism, and literary criticism.', units: ['High-level negotiation', 'Executive & academic presentations', 'Career & executive applications', 'Strategic proposals', 'Analytical & institutional reports', 'Current affairs & policy analysis', 'Indonesian novels & literary criticism', 'Indonesian music, lyrics & poetics', 'Editorials & opinion journalism', 'Scholarly writing & BIPA 7 synthesis'] },
];

const firstLessons = [
  {id:'bipa1-01-01',title:'Hello!',subtitle:'Greet someone and respond politely.',dialogue:[['A','Selamat pagi!','Good morning!'],['B','Selamat pagi! Apa kabar?','Good morning! How are you?'],['A','Baik, terima kasih.','Fine, thank you.'],['B','Sama-sama.','You’re welcome.']],notes:[['Greetings change with the time of day.','Selamat pagi is used in the morning, selamat siang around midday, selamat sore in the late afternoon, and selamat malam in the evening.'],['A polite response','Apa kabar? asks how someone is. Baik, terima kasih is a useful answer.']],words:[['Halo','Hello'],['Selamat pagi','Good morning'],['Selamat siang','Good day (around midday)'],['Selamat sore','Good afternoon (late)'],['Selamat malam','Good evening'],['Apa kabar?','How are you?'],['Baik','Fine / good'],['Terima kasih','Thank you'],['Sama-sama','You’re welcome']],quiz:[{q:'How do you say “Good morning”?',options:['Selamat malam','Selamat pagi','Apa kabar?'],answer:1},{q:'Someone says “Terima kasih.” A polite reply is…',options:['Sama-sama','Selamat sore','Halo'],answer:0},{q:'What does “Apa kabar?” mean?',options:['Where are you?','What is your name?','How are you?'],answer:2}]},
  {id:'bipa1-01-02',title:'My name is…',subtitle:'Introduce yourself and ask someone’s name.',dialogue:[['A','Halo, nama saya Maya.','Hello, my name is Maya.'],['B','Nama saya Alex. Senang bertemu denganmu.','My name is Alex. Nice to meet you.'],['A','Kamu dari mana?','Where are you from?'],['B','Saya dari Kanada.','I am from Canada.']],notes:[['Saya and kamu','Saya is a neutral, polite way to say “I”. Kamu is informal “you”; Anda is more formal and can be useful in professional or unfamiliar settings.'],['No “to be” in this pattern','Nama saya Maya directly means “my name is Maya”; Indonesian does not need a separate word for “is” here.']],words:[['Saya','I / me'],['Nama','Name'],['Kamu','You (informal)'],['Anda','You (formal)'],['Dari','From'],['Mana','Where'],['Senang','Happy / pleased'],['Bertemu','To meet']],quiz:[{q:'Choose the introduction “My name is Rina.”',options:['Saya dari Rina.','Nama saya Rina.','Kamu Rina.'],answer:1},{q:'Which question means “Where are you from?”',options:['Kamu dari mana?','Apa kabar?','Nama saya siapa?'],answer:0},{q:'Which pronoun is a neutral, polite “I”?',options:['Kamu','Anda','Saya'],answer:2}]},
  {id:'bipa1-01-03',title:'Where are you from?',subtitle:'Talk about countries, residence and languages.',dialogue:[['A','Kamu tinggal di mana?','Where do you live?'],['B','Saya tinggal di Jakarta.','I live in Jakarta.'],['A','Apakah kamu bisa bahasa Indonesia?','Can you speak Indonesian?'],['B','Sedikit. Saya sedang belajar.','A little. I’m learning.']],notes:[['Di and dari','Di indicates a location; dari indicates origin. Saya tinggal di Jakarta means I live in Jakarta. Saya dari Jepang means I am from Japan.'],['Simple yes/no questions','Apakah can introduce a yes/no question, especially in careful or formal speech. In conversation, intonation may also mark a question.']],words:[['Tinggal','To live / stay'],['Di','In / at'],['Indonesia','Indonesia'],['Bahasa','Language'],['Bisa','Can / be able to'],['Sedikit','A little'],['Belajar','To learn'],['Sedang','Currently / in progress']],quiz:[{q:'Fill the gap: Saya tinggal ___ Bandung.',options:['dari','di','nama'],answer:1},{q:'Translate “Saya dari Jepang.”',options:['I live in Japan.','I study Japanese.','I am from Japan.'],answer:2},{q:'What is “a little” in Indonesian?',options:['Sedikit','Sedang','Bisa'],answer:0}]},
  {id:'bipa1-01-04',title:'Polite everyday phrases',subtitle:'Ask for help, apologize and say goodbye.',dialogue:[['A','Permisi, boleh saya bertanya?','Excuse me, may I ask a question?'],['B','Tentu.','Of course.'],['A','Maaf, saya belum mengerti.','Sorry, I don’t understand yet.'],['B','Tidak apa-apa.','It’s okay.'],['A','Terima kasih. Sampai jumpa!','Thank you. See you!']],notes:[['Making a polite request','Permisi gets someone’s attention politely. Tolong is useful for a request, and boleh saya…? asks permission.'],['Showing understanding','Belum means not yet. Saya belum mengerti tells someone you do not understand yet, leaving room for learning.']],words:[['Permisi','Excuse me'],['Tolong','Please / help'],['Maaf','Sorry'],['Boleh','May / allowed'],['Bertanya','To ask a question'],['Tentu','Of course'],['Belum','Not yet'],['Mengerti','To understand'],['Tidak apa-apa','It’s okay'],['Sampai jumpa','See you']],quiz:[{q:'Which expression is useful to get someone’s attention politely?',options:['Permisi','Sampai jumpa','Belum'],answer:0},{q:'Translate “Maaf, saya belum mengerti.”',options:['Sorry, I know your name.','Sorry, I don’t understand yet.','Excuse me, I can go.'],answer:1},{q:'What does “Sampai jumpa” mean?',options:['Thank you','Good morning','See you'],answer:2}]}
];

const remapPrefix=(items,from,to)=>items.map(l=>({...l,id:l.id.replace(new RegExp(`^${from}-`),`${to}-`)}));

const supFor=prefix=>bipaSupplementLessons.filter(l=>l.id.startsWith(prefix+'-'));

export const lessons=[
  ...firstLessons,
  ...remapPrefix(a1More,'a1','bipa1'),
  ...supFor('bipa1'),
  ...remapPrefix(a2Lessons,'a2','bipa2'),
  ...supFor('bipa2'),
  ...remapPrefix(b1Lessons,'b1','bipa3'),
  ...supFor('bipa3'),
  ...remapPrefix(b2Lessons,'b2','bipa4'),
  ...supFor('bipa4'),
  ...remapPrefix(c1Lessons,'c1','bipa5'),
  ...supFor('bipa5'),
  ...remapPrefix(c2Lessons,'c2','bipa6'),
  ...supFor('bipa6'),
  ...bipa7Lessons,
];
export const lessonsForUnit=(level,index,items=lessons)=>items.filter(l=>l.id.startsWith(`${level.toLowerCase()}-${String(index+1).padStart(2,'0')}-`));
export const totalUnits=levels.reduce((n,l)=>n+l.units.length,0);
export const targetLessons=totalUnits*4;
export const lessonById=id=>lessons.find(l=>l.id===id);
export const wordsFromLessons=items=>items.flatMap(l=>l.words.map(([id,en])=>({id,en,lessonId:l.id})));
export const allWords=wordsFromLessons(lessons);
// Preserve existing saved-word keys while keeping all distinct learned meanings.
export function vocabularyCards(saved,words=allWords){
  const cards=new Map();
  for(const word of words){
    if(!saved[word.id])continue;
    if(!cards.has(word.id))cards.set(word.id,{id:word.id,meanings:new Set(),lessonId:word.lessonId});
    cards.get(word.id).meanings.add(word.en);
  }
  return [...cards.values()].map(({id,meanings,lessonId})=>({id,en:[...meanings].join(' · '),lessonId}));
}
