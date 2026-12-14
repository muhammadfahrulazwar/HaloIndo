// Build-time only. Extract by semantic field, never by replacing arbitrary strings.
import {createHash} from 'node:crypto';
import {levels, lessons} from '../src/curriculum.js';
import {examFor, examLevels, skillLabels, writingRubric, speakingRubric} from '../src/exam-bank.js';
import {articles, categories, culturalQuiz, newsStories, slang, sources} from '../src/indonesia.js';
import {photos} from '../src/culture-photos.js';

export const targetLocales = ['ja','ko','zh-Hans','de','fr','es','nl','ar','ru'];
export const sourceData = {
  levels, lessons,
  exams: examLevels.map(examFor), skillLabels, writingRubric, speakingRubric,
  articles, categories, culturalQuiz, newsStories, slang, sources, photos,
};

export function buildCatalog(data = sourceData) {
  const rows = [], seen = new Set();
  function add(key, path, mode = 'translate') {
    let value = data;
    for (const part of path) value = value[part];
    if (typeof value !== 'string' || !value.trim()) throw Error('Invalid source field: '+key);
    if (seen.has(key)) throw Error('Duplicate translation key: '+key);
    seen.add(key);
    rows.push({key, path, mode, source: value});
  }
  function props(prefix, path, fields) {
    fields.forEach(field => add(prefix+'.'+field,[...path,field]));
  }
  data.levels.forEach((level,i)=>{
    const prefix='level.'+level.id, path=['levels',i];
    props(prefix,path,['name','goal']);
    level.units.forEach((_,j)=>add(prefix+'.unit.'+(j+1),[...path,'units',j]));
  });
  data.lessons.forEach((lesson,i)=>{
    const prefix='lesson.'+lesson.id, path=['lessons',i];
    props(prefix,path,['title','subtitle']);
    lesson.dialogue.forEach((_,j)=>add(prefix+'.dialogue.'+j,[...path,'dialogue',j,2]));
    lesson.notes.forEach((_,j)=>{
      add(prefix+'.notes.'+j+'.title',[...path,'notes',j,0],'mixed');
      add(prefix+'.notes.'+j+'.body',[...path,'notes',j,1],'mixed');
    });
    lesson.words.forEach((_,j)=>add(prefix+'.words.'+j,[...path,'words',j,1]));
    lesson.quiz.forEach((q,j)=>{
      add(prefix+'.quiz.'+j+'.question',[...path,'quiz',j,'q'],'mixed');
      q.options.forEach((_,k)=>add(prefix+'.quiz.'+j+'.option.'+k,[...path,'quiz',j,'options',k],'choice'));
    });
    if (lesson.task) add(prefix+'.task',[...path,'task'],'mixed');
  });
  data.exams.forEach((exam,i)=>{
    const prefix='exam.'+exam.level, path=['exams',i];
    for (const field of ['writing','speaking','sample']) add(prefix+'.'+field,[...path,field],'mixed');
    exam.questions.forEach((q,j)=>{
      const p=prefix+'.'+q.id, a=[...path,'questions',j];
      for (const field of ['question','explanation']) add(p+'.'+field,[...a,field],'mixed');
      q.options.forEach((_,k)=>add(p+'.option.'+k,[...a,'options',k],'choice'));
      if(q.audio?.translation) add(p+'.audio.translation',[...a,'audio','translation']);
    });
  });
  for (const key of Object.keys(data.skillLabels)) add('skill.'+key,['skillLabels',key]);
  for (const group of ['writingRubric','speakingRubric']) data[group].forEach((_,i)=>add(group+'.'+i,[group,i]));
  data.categories.forEach((x,i)=>props('category.'+x.id,['categories',i],['title','description']));
  data.articles.forEach((x,i)=>{
    const prefix='article.'+x.id, path=['articles',i];
    props(prefix,path,['title','summary','fact']);
    x.paragraphs.forEach((_,j)=>add(prefix+'.paragraph.'+j,[...path,'paragraphs',j],'mixed'));
    x.words.forEach((_,j)=>add(prefix+'.word.'+j,[...path,'words',j,1]));
  });
  data.culturalQuiz.forEach((q,i)=>{
    const p='cultureQuiz.'+i, a=['culturalQuiz',i];
    props(p,a,['question','explanation']);
    q.options.forEach((_,j)=>add(p+'.option.'+j,[...a,'options',j],'choice'));
  });
  data.newsStories.forEach((n,i)=>{
    add('news.'+n.id+'.headline',['newsStories',i,'headline']);
    add('news.'+n.id+'.date',['newsStories',i,'date']);
  });
  data.slang.forEach((_,i)=>{
    [2,4,5].forEach(j=>add('slang.'+i+'.'+j,['slang',i,j],j===5?'mixed':'translate'));
  });
  for (const key of Object.keys(data.sources)) add('source.'+key+'.label',['sources',key,0],'mixed');
  for (const key of Object.keys(data.photos)) add('photo.'+key+'.caption',['photos',key,'caption']);
  return rows;
}
// Every string leaf must either be catalogued or explicitly protected. This
// prevents new curriculum fields from silently bypassing translation.
const protectedPatterns=[
  /^levels\.\d+\.id$/,
  /^lessons\.\d+\.id$/,
  /^lessons\.\d+\.dialogue\.\d+\.[01]$/, // speaker and Indonesian dialogue/audio key
  /^lessons\.\d+\.words\.\d+\.0$/, // Indonesian vocabulary/progress key
  /^exams\.\d+\.level$/,
  /^exams\.\d+\.skills\.\d+$/,
  /^exams\.\d+\.questions\.\d+\.(id|skill|text|audio\.(lessonId|speaker|text))$/,
  /^articles\.\d+\.(id|category|words\.\d+\.0|refs\.\d+)$/,
  /^categories\.\d+\.(id|glyph)$/,
  /^culturalQuiz\.\d+\.article$/,
  /^newsStories\.\d+\.(id|publisher)$/,
  /^slang\.\d+\.[013]$/, // Indonesian forms and example
  /^sources\.[^.]+\.1$/, // original source URL
  /^photos\.[^.]+\.(id|path|title|author|license|licenseUrl|source)$/, // attribution
];
export function auditSourceFields(data=sourceData, rows=buildCatalog(data)) {
  const catalogued=new Set(rows.map(r=>JSON.stringify(r.path)));
  const protectedFields=[], unclassified=[];
  function visit(value,path){
    if(typeof value==='string'){
      if(catalogued.has(JSON.stringify(path))) return;
      (protectedPatterns.some(p=>p.test(path.join('.')))?protectedFields:unclassified).push(path);
    }else if(value && typeof value==='object'){
      for(const [key,child] of Object.entries(value))visit(child,[...path,Array.isArray(value)?Number(key):key]);
    }
  }
  visit(data,[]);
  return {protectedFields,unclassified};
}
export const contentCatalog = buildCatalog();
const classification=auditSourceFields(sourceData,contentCatalog);
if(classification.unclassified.length)throw Error('Unclassified source fields: '+JSON.stringify(classification.unclassified));
export const fingerprint = rows => createHash('sha256').update(JSON.stringify(rows)).digest('hex');

// A translated value must differ from English unless the translator explicitly
// marks it unchanged. Indonesian answer choices and proper nouns are reviewed,
// not guessed by a language detector. A choice must keep its original position.
export function auditPack(pack, rows=contentCatalog) {
  const required=new Map(rows.map(r=>[r.key,r]));
  const valid=[], missing=[], invalid=[], stale=[], unknown=[];
  if (!pack || pack.version!==1 || !targetLocales.includes(pack.locale) ||
      !pack.entries || Array.isArray(pack.entries) || typeof pack.entries!=='object')
    throw Error('Invalid localization pack');
  const entries=pack.entries;
  for (const row of rows) {
    if (!Object.hasOwn(entries,row.key)) { missing.push(row.key); continue; }
    const e=entries[row.key];
    if (!e || typeof e!=='object' || e.source!==row.source) { stale.push(row.key); continue; }
    const same=typeof e.text==='string' && e.text.normalize('NFC').trim()===row.source.normalize('NFC').trim();
    const translated=e.action==='translate' && typeof e.text==='string' && Boolean(e.text.trim()) && !same;
    const preserved=e.action==='keep' && same && typeof e.reason==='string' && Boolean(e.reason.trim()) && row.mode==='choice';
    const unchanged=e.action==='unchanged' && same && typeof e.reason==='string' && Boolean(e.reason.trim());
    if (!translated && !preserved && !unchanged) { invalid.push(row.key); continue; }
    valid.push(row.key);
  }
  for (const key of Object.keys(entries)) if(!required.has(key)) unknown.push(key);
  return {required:rows.length, valid, missing, invalid, stale, unknown,
    complete:valid.length===rows.length && !missing.length && !invalid.length && !stale.length && !unknown.length};
}

// Compile only a COMPLETE content pack. This does not certify linguistic
// accuracy or authorize UI activation. Original source data is never mutated.
export function compileContent(pack,data=sourceData) {
  const rows=buildCatalog(data), audit=auditPack(pack,rows);
  if(auditSourceFields(data,rows).unclassified.length) throw Error('Unclassified source fields');
  if (!audit.complete) throw Error('Incomplete or invalid content pack: '+pack.locale);
  const result=structuredClone(data);
  for(const row of rows){
    let parent=result;
    for(const part of row.path.slice(0,-1)) parent=parent[part];
    parent[row.path.at(-1)]=pack.entries[row.key].text;
  }
  return result;
}

export function compileRuntimePack(pack){
  const data=compileContent(pack);
  const keptChoices=contentCatalog.filter(row=>pack.entries[row.key].action==='keep').map(row=>row.key);
  return {version:1,locale:pack.locale,data,keptChoices};
}

// Complete means all fields of an individual lesson are structurally valid,
// not merely that one translated title or vocabulary item exists.
export function coverageFor(pack,data=sourceData,rows=buildCatalog(data)) {
  const audit=auditPack(pack,rows);
  const valid=new Set(audit.valid);
  const byLesson=new Map();
  for(const row of rows){
    if(!row.key.startsWith('lesson.'))continue;
    const id=row.key.split('.')[1];
    if(!byLesson.has(id))byLesson.set(id,[]);
    byLesson.get(id).push(row.key);
  }
  const levels=data.levels.map(level=>{
    const matching=data.lessons.filter(l=>l.id.startsWith(level.id.toLowerCase()+'-'));
    const complete=matching.filter(l=>byLesson.has(l.id)&&byLesson.get(l.id).every(k=>valid.has(k)));
    const done=new Set(complete.map(l=>l.id));
    const completeUnits=level.units.filter((_,i)=>{
      const prefix=level.id.toLowerCase()+'-'+String(i+1).padStart(2,'0')+'-';
      const group=matching.filter(l=>l.id.startsWith(prefix));
      return group.length>0&&group.every(l=>done.has(l.id));
    }).length;
    return {level:level.id,lessonsComplete:complete.length,lessonsTotal:matching.length,unitsComplete:completeUnits,unitsTotal:level.units.length};
  });
  return {locale:pack.locale,valid:audit.valid.length,required:audit.required,missing:audit.missing.length,
    invalid:audit.invalid.length,stale:audit.stale.length,unknown:audit.unknown.length,complete:audit.complete,levels};
}
