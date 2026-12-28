import assert from 'node:assert/strict';
import {readFileSync} from 'node:fs';
import {test} from 'node:test';
import {locales} from '../src/locales.js';
import {messages} from '../src/ui-messages.js';
import {getUiLocale,h,setUiLocale,t} from '../src/ui.js';

const placeholders = text => [...text.matchAll(/\{(\w+)\}/g)].map(match => match[1]).sort();

test('all nine localized interfaces cover the same nonempty messages and preserve interpolation parameters', () => {
  assert.deepEqual(Object.keys(messages).sort(), locales.map(locale=>locale.id).filter(id=>id!=='en').sort());
  const keys = Object.keys(messages.de).sort();
  assert.equal(keys.length,358);
  for(const name of ['app','audio','exams','more','ui']){
    const source = readFileSync(new URL(`../src/${name}.js`,import.meta.url),'utf8');
    for(const [,,sourceKey] of source.matchAll(/\b[th]\((["'])(.*?)\1(?=[,)])/g)){
      assert.ok(Object.hasOwn(messages.de,sourceKey),`${name}: missing UI source key ${sourceKey}`);
    }
  }
  for(const [id,dictionary] of Object.entries(messages)){
    assert.deepEqual(Object.keys(dictionary).sort(),keys,id);
    for(const [key,translation] of Object.entries(dictionary)){
      assert.ok(translation.trim(),`${id}: ${key}`);
      assert.deepEqual(placeholders(translation),placeholders(key),`${id}: ${key}`);
      assert.deepEqual(translation.match(/<\/?em>/g),key.match(/<\/?em>/g),`${id}: ${key}`);
    }
  }
});

test('UI translation interpolates localized messages, escapes HTML and preserves English fallback', () => {
  try{
    setUiLocale('de');
    assert.equal(getUiLocale(),'de');
    assert.equal(t('All seven levels'),'Alle sechs Stufen');
    assert.equal(t('Answer review'),'Antworten überprüfen');
    assert.equal(t('App content'),'App-Inhalte');
    assert.equal(t('Appearance'),'Anzeige');
    assert.equal(t('Best score: {score}%',{score:80}),'Bestwert: 80 %');
    setUiLocale('ja');
    assert.equal(t('Step {number} of {total}',{number:2,total:4}),'ステップ2 / 4');
    assert.equal(h('Listen to {word}',{word:'<b>"&</b>'}),'聞く：&lt;b&gt;&quot;&amp;&lt;/b&gt;');
    setUiLocale('en');
    assert.equal(t('Listen to {word}',{word:'selamat datang'}),'Listen to selamat datang');
  }finally{
    setUiLocale('en');
  }
});
