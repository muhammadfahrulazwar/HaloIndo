import test from 'node:test';
import assert from 'node:assert/strict';
import {readFileSync} from 'node:fs';
import {auditPack,auditSourceFields,buildCatalog,compileContent,compileRuntimePack,contentCatalog,coverageFor,fingerprint,sourceData,targetLocales} from '../scripts/localization_catalog.mjs';
import {locales,resolveLocale} from '../src/locales.js';
import * as content from '../src/content.js';
import {clipFor} from '../src/audio.js';
const packFor=locale=>JSON.parse(readFileSync(new URL('../localization/drafts/'+locale+'.json',import.meta.url),'utf8'));
const get=(obj,path)=>path.reduce((x,k)=>x[k],obj);

test('Catalog includes all seven BIPA levels, 296 lessons, seven exams and every exposed content field',()=>{
  assert.equal(sourceData.levels.length,7);
  assert.equal(sourceData.levels.reduce((n,l)=>n+l.units.length,0),74);
  assert.equal(sourceData.lessons.length,296);
  assert.equal(sourceData.exams.length,7);
  assert.ok(contentCatalog.length>10500);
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
  const active=locales.filter(l=>l.available);
  assert.ok(active.length===1||active.length===10);
  for(const locale of locales){
    assert.equal(resolveLocale(locale.id),locale.available?locale.id:'en');
    if(locale.id!=='en'&&locale.available)assert.ok(auditPack(packFor(locale.id)).complete);
  }
  assert.equal(resolveLocale('invalid'),'en');
});
test('Every locale preserves migrated BIPA 1-3 lessons with zero stale or invalid entries',()=>{
  const required=contentCatalog.filter(r=>r.key.startsWith('lesson.bipa1-')||r.key.startsWith('lesson.bipa2-')||r.key.startsWith('lesson.bipa3-'));
  assert.ok(required.length>4000);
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
      if(/^lesson\.bipa1-01-01\.quiz\.[01]\.option\./.test(key)){
        assert.equal(e.action,'keep');
        assert.equal(e.text,e.source);
      }
    }
    if(!audit.complete)assert.throws(()=>compileContent(pack),/Incomplete/);
  }
});
test('Audit rejects stale source text, empty translations, accidental English copies and unknown keys',()=>{
  const pack=packFor('ja'),key='lesson.bipa1-01-01.title';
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
  const first=contentCatalog.find(r=>r.key==='lesson.bipa1-01-01.title');
  entries[first.key]={source:first.source,text:'こんにちは！',action:'translate'};
  const compiled=compileContent({version:1,locale:'ja',entries});
  assert.equal(compiled.lessons[0].title,'こんにちは！');
  for(const path of auditSourceFields().protectedFields)assert.equal(get(compiled,path),get(before,path));
  for(let i=0;i<before.lessons.length;i++)assert.deepEqual(compiled.lessons[i].quiz.map(q=>q.answer),before.lessons[i].quiz.map(q=>q.answer));
  for(let i=0;i<before.exams.length;i++)assert.deepEqual(compiled.exams[i].questions.map(q=>q.answer),before.exams[i].questions.map(q=>q.answer));
  assert.deepEqual(compiled.culturalQuiz.map(q=>q.answer),before.culturalQuiz.map(q=>q.answer));
  assert.deepEqual(sourceData,before);
});


test('Runtime compilation and selection preserve scores, Indonesian audio and saved vocabulary',async()=>{
  const fallback=await content.loadLocaleContent('en');
  const originalChoice=content.lessonById('bipa1-01-01').quiz[0].options[1];
  const protectedFields=auditSourceFields().protectedFields;
  const sourceAnswers=data=>[
    data.lessons.map(l=>l.quiz.map(q=>q.answer)),
    data.exams.map(e=>e.questions.map(q=>q.answer)),
    data.culturalQuiz.map(q=>q.answer),
  ];
  const expectedAnswers=sourceAnswers(sourceData);
  const japanese=packFor('ja');
  assert.deepEqual(auditPack(japanese).stale,[]);

  for(const locale of targetLocales){
    const pack=packFor(locale),audit=auditPack(pack);
    if(!audit.complete)continue;
    const runtime=compileRuntimePack(pack);
    assert.deepEqual(sourceAnswers(runtime.data),expectedAnswers,locale);
    for(const path of protectedFields)assert.equal(get(runtime.data,path),get(sourceData,path),locale);
    if(locales.find(l=>l.id===locale).available){
      const published=JSON.parse(readFileSync(content.localeContentURL(locale),'utf8'));
      assert.deepEqual(published,runtime,locale+' compiled file matches the draft');
      await assert.rejects(content.loadLocaleContent(locale,async()=>({ok:false})),/Could not load/);
      const loaded=await content.loadLocaleContent(locale,async url=>{
        assert.equal(url.pathname,content.localeContentURL(locale).pathname);
        return {ok:true,json:async()=>published};
      });
      assert.equal(loaded.locale,locale);
    }
    content.useLocaleContent(runtime);
    const first=content.lessonById('bipa1-01-01');
    assert.equal(first.title,pack.entries['lesson.bipa1-01-01.title'].text);
    assert.equal(first.quiz[0].options[1],originalChoice);
    assert.equal(content.choiceAttributes('lesson.bipa1-01-01.quiz.0.option.1'),' lang="id" dir="ltr"');
    assert.deepEqual(clipFor(first.dialogue[0][1],'nina'),clipFor(sourceData.lessons[0].dialogue[0][1],'nina'));
    assert.ok(content.vocabularyCards({Halo:true})[0].en.includes(first.words[0][1]),locale);
    const article=content.articleById('batik');
    assert.ok(content.searchArticles(article.title).some(result=>result.id==='batik'),locale);
    assert.equal(content.examFor('BIPA6').questions.length,24);
    content.useLocaleContent(fallback);
  }
  assert.equal(content.lessonById('bipa1-01-01').title,'Hello!');
});
