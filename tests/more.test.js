import test from 'node:test';
import assert from 'node:assert/strict';
import {articles,categories,articleById,articlesFor,searchArticles,dailyArticle,culturalQuiz,slang,sources,newsStories} from '../src/indonesia.js';
import {defaultMore,parseMore,loadMore,saveMore,toggleArticle,scoreCulture,MORE_KEY} from '../src/more-state.js';
import {STORAGE_KEY} from '../src/progress.js';
const ids=articles.map(a=>a.id);
test('Culture guide has real, unique, sourced English articles in all ten categories',()=>{
  assert.equal(categories.length,10);assert.equal(new Set(ids).size,articles.length);
  assert.ok(articles.length>=20);
  for(const cat of categories)assert.ok(articlesFor(cat.id).length>=2,cat.id);
  for(const a of articles){
    assert.match(a.id,/^[a-z-]+$/);
    assert.ok(categories.some(c=>c.id===a.category));
    assert.ok(a.paragraphs.length>=3&&a.paragraphs.every(p=>p.length>65),a.id);
    assert.ok(a.words.length>=4&&a.words.every(w=>w.length===2&&w.every(Boolean)),a.id);
    assert.ok(a.fact.length>25&&a.refs.length);
    for(const id of a.refs)assert.match(sources[id][1],/^https:\/\//);
  }
});
test('Article search handles case, multiple words, Indonesian vocabulary and empty results',()=>{
  assert.ok(searchArticles('BATIK').some(x=>x.id==='batik'));
  assert.ok(searchArticles('wax batik').some(x=>x.id==='batik'));
  assert.ok(searchArticles('kacang tidak ada 123456789').length===0);
  assert.deepEqual(searchArticles('  '),articles);
  assert.ok(searchArticles('santan').some(x=>x.id==='rendang-and-padang'));
});
test('Daily discovery rotates once per local calendar day and works offline',()=>{
  const d=new Date(2026,11,13,10);
  assert.equal(dailyArticle(d).id,dailyArticle(new Date(2026,11,13,22)).id);
  assert.notEqual(dailyArticle(d).id,dailyArticle(new Date(2026,11,14)).id);
  assert.ok(articleById(dailyArticle(new Date(1969,11,31)).id));
});
test('All quiz items link to a real article and contain valid answers and explanations',()=>{
  assert.equal(culturalQuiz.length,16);
  for(const q of culturalQuiz){
    assert.ok(articleById(q.article));assert.equal(q.options.length,3);
    assert.ok(Number.isInteger(q.answer)&&q.answer>=0&&q.answer<q.options.length);
    assert.ok(q.explanation.length>10);
  }
  const right=culturalQuiz.map(q=>q.answer);
  assert.deepEqual(scoreCulture(culturalQuiz,right),{correct:16,total:16,percent:100});
  assert.equal(scoreCulture(culturalQuiz,right.map(n=>(n+1)%3)).percent,0);
  assert.equal(scoreCulture(culturalQuiz,[]),null);
  assert.equal(scoreCulture(culturalQuiz,right.map((n,i)=>i===0?null:n)),null);
});
test('Slang includes real bilingual entries with contextual guidance',()=>{
  assert.ok(slang.length>=12);for(const row of slang)assert.ok(row.length===6&&row.every(Boolean));
});
test('Preferences default to the unchanged classic design and sanitize malformed data',()=>{
  assert.deepEqual(parseMore('bad',ids),defaultMore());
  assert.deepEqual(parseMore(JSON.stringify({version:2,theme:'night'}),ids),defaultMore());
  assert.deepEqual(parseMore(JSON.stringify({version:1,theme:'invalid',readingSize:'large',saved:['batik','batik','invalid'],bestQuiz:101}),ids),{version:1,theme:'classic',readingSize:'large',language:'en',saved:['batik'],bestQuiz:null});
});
test('Bookmark, theme and quiz state are isolated from lesson and audio storage',()=>{
  const map=new Map([[STORAGE_KEY,'existing'],['haloindo.audio.voice','omar']]);
  const storage={getItem:k=>map.get(k),setItem:(k,v)=>map.set(k,v)};
  const state=toggleArticle({...defaultMore(),theme:'night',readingSize:'large',bestQuiz:75},'batik',ids);
  assert.ok(saveMore(storage,state));assert.deepEqual(loadMore(storage,ids),state);
  assert.equal(map.get(STORAGE_KEY),'existing');assert.equal(map.get('haloindo.audio.voice'),'omar');
  assert.deepEqual(toggleArticle(state,'batik',ids).saved,[]);
  assert.deepEqual(toggleArticle(state,'bogus',ids),state);
  assert.ok(map.has(MORE_KEY));
  const denied={getItem:()=>{throw Error('denied')},setItem:()=>{throw Error('denied')}};
  assert.deepEqual(loadMore(denied,ids),defaultMore());assert.equal(saveMore(denied,state),false);
});

import {photos} from '../src/culture-photos.js';
import {locales,resolveLocale} from '../src/locales.js';
import {renderMore} from '../src/more.js';
import {statSync} from 'node:fs';
test('New More home is compact and Explore contains original sourced stories and practice',()=>{
 const home=renderMore([],defaultMore(),{}),explore=renderMore(['explore'],defaultMore(),{});
 assert.match(home,/href="#more\/explore"/);assert.doesNotMatch(home,/culture-query|Cultural Quiz|Indonesian Slang|Survival Indonesian/);
 assert.match(explore,/Cultural Quiz/);assert.match(explore,/Indonesian Slang/);assert.doesNotMatch(explore,/Survival Indonesian/);
 assert.ok(newsStories.length>=5);
 for(const n of newsStories){assert.ok(articleById(n.id));assert.ok(n.date&&n.publisher&&n.headline);}
 assert.ok(searchArticles('UNESCO').some(x=>x.id==='indonesian-at-unesco'));
});
test('All photographs are local, licensed and fit a 400 KiB budget',()=>{
 let bytes=0;for(const p of Object.values(photos)){assert.match(p.source,/^https:\/\/commons.wikimedia.org/);assert.ok(p.author&&p.caption&&p.license);assert.equal(statSync(new URL('../'+p.path,import.meta.url)).size,p.bytes);bytes+=p.bytes;}
 assert.ok(Object.keys(photos).length>=10);assert.ok(bytes<400*1024,bytes);
});
test('Only English is enabled; prior preferences and planned locales fall back safely',()=>{
 assert.equal(locales.filter(l=>l.available).length,1);assert.equal(resolveLocale('zh-Hans'),'en');assert.equal(resolveLocale('es'),'en');
 assert.equal(parseMore(JSON.stringify({version:1,language:'xx',theme:'night'}),ids).language,'en');
 assert.match(renderMore(['language'],defaultMore(),{}),/简体中文/);
});
