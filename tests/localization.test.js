import test from 'node:test';
import assert from 'node:assert/strict';
import {readFileSync} from 'node:fs';
import {auditPack,auditSourceFields,buildCatalog,compileContent,contentCatalog,coverageFor,fingerprint,sourceData,targetLocales} from '../scripts/localization_catalog.mjs';
import {locales,resolveLocale} from '../src/locales.js';
const packFor=locale=>JSON.parse(readFileSync(new URL('../localization/drafts/'+locale+'.json',import.meta.url),'utf8'));
const get=(obj,path)=>path.reduce((x,k)=>x[k],obj);

test('Catalog includes all six levels, 256 lessons, six exams and every exposed content field',()=>{
  assert.equal(sourceData.levels.length,6);
  assert.equal(sourceData.levels.reduce((n,l)=>n+l.units.length,0),64);
  assert.equal(sourceData.lessons.length,256);
  assert.equal(sourceData.exams.length,6);
  assert.equal(contentCatalog.length,9501);
  assert.equal(new Set(contentCatalog.map(r=>r.key)).size,contentCatalog.length);
  assert.equal(new Set(contentCatalog.map(r=>JSON.stringify(r.path))).size,contentCatalog.length);
  assert.deepEqual(auditSourceFields().unclassified,[]);
  assert.ok(auditSourceFields().protectedFields.length>4000);
  assert.equal(fingerprint(contentCatalog),fingerprint(buildCatalog()));
  for(const lesson of sourceData.lessons)assert.ok(contentCatalog.some(r=>r.key==='lesson.'+lesson.id+'.title'));
});
test('An unexpected new field must be classified explicitly',()=>{
  const changed=structuredClone(sourceData);
  changed.lessons[0].newExplanation='Uncatalogued teaching text';
  assert.deepEqual(auditSourceFields(changed).unclassified,[['lessons',0,'newExplanation']]);
});
test('All nine requested locales exist; incomplete translations cannot be selected',()=>{
  assert.equal(locales.length,10);
  assert.deepEqual(new Set(locales.filter(l=>l.id!=='en').map(l=>l.id)),new Set(targetLocales));
  assert.equal(locales.find(l=>l.id==='ar').dir,'rtl');
  assert.deepEqual(locales.filter(l=>l.available).map(l=>l.id),['en']);
  for(const locale of targetLocales)assert.equal(resolveLocale(locale),'en');
});
test('Every locale covers the complete A1, A2 and B1 curricula and roadmap, with actual missing counts',()=>{
  const required=contentCatalog.filter(r=>r.key.startsWith('level.')||r.key.startsWith('lesson.a1-')||r.key.startsWith('lesson.a2-')||r.key.startsWith('lesson.b1-'));
  assert.equal(required.length,4179);
  for(const locale of targetLocales){
    const pack=packFor(locale),audit=auditPack(pack),coverage=coverageFor(pack);
    assert.equal(pack.locale,locale);
    assert.ok(audit.valid.length>=required.length);
    assert.equal(audit.missing.length,audit.required-audit.valid.length);
    assert.deepEqual(audit.invalid,[]);assert.deepEqual(audit.stale,[]);assert.deepEqual(audit.unknown,[]);
    const present=new Set(audit.valid);
    assert.ok(required.every(r=>present.has(r.key)),locale);
    assert.equal(coverage.levels[0].lessonsComplete,40);
    assert.equal(coverage.levels[0].unitsComplete,10);
    assert.equal(coverage.levels[1].lessonsComplete,40);
    assert.equal(coverage.levels[1].unitsComplete,10);
    assert.equal(coverage.levels[2].lessonsComplete,48);
    assert.equal(coverage.levels[2].unitsComplete,12);
    // Original first-lesson Indonesian answer options must remain verbatim.
    for(const [key,e] of Object.entries(pack.entries)){
      if(/^lesson\.a1-01-01\.quiz\.[01]\.option\./.test(key)){
        assert.equal(e.action,'keep');
        assert.equal(e.text,e.source);
      }
    }
    if(!audit.complete)assert.throws(()=>compileContent(pack),/Incomplete/);
  }
});
test('Audit rejects stale source text, empty translations, accidental English copies and unknown keys',()=>{
  const pack=packFor('ja'),key='lesson.a1-01-01.title';
  pack.entries[key].source='stale';
  assert.ok(auditPack(pack).stale.includes(key));
  pack.entries[key].source='Hello!';pack.entries[key].text='   ';
  assert.ok(auditPack(pack).invalid.includes(key));
  pack.entries[key].text='Hello!';
  assert.ok(auditPack(pack).invalid.includes(key));
  pack.entries.unknown={source:'X',text:'Y',action:'translate'};
  assert.ok(auditPack(pack).unknown.includes('unknown'));
});
test('Compiler preserves protected Indonesian text, all answer indices, identifiers, and source data',()=>{
  const before=structuredClone(sourceData);
  // Test fixture, never a deployable translation. All original source text
  // is explicitly marked unchanged to exercise the structure-only compiler.
  const entries=Object.fromEntries(contentCatalog.map(r=>[r.key,{source:r.source,text:r.source,action:'unchanged',reason:'Structure-only test fixture'}]));
  const first=contentCatalog.find(r=>r.key==='lesson.a1-01-01.title');
  entries[first.key]={source:first.source,text:'こんにちは！',action:'translate'};
  const compiled=compileContent({version:1,locale:'ja',entries});
  assert.equal(compiled.lessons[0].title,'こんにちは！');
  for(const path of auditSourceFields().protectedFields)assert.equal(get(compiled,path),get(before,path));
  for(let i=0;i<before.lessons.length;i++)assert.deepEqual(compiled.lessons[i].quiz.map(q=>q.answer),before.lessons[i].quiz.map(q=>q.answer));
  for(let i=0;i<before.exams.length;i++)assert.deepEqual(compiled.exams[i].questions.map(q=>q.answer),before.exams[i].questions.map(q=>q.answer));
  assert.deepEqual(compiled.culturalQuiz.map(q=>q.answer),before.culturalQuiz.map(q=>q.answer));
  assert.deepEqual(sourceData,before);
});
