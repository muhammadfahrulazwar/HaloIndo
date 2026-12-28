import test from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs';
import { levels } from '../src/curriculum.js';
import { bipaLevelProfiles, bipaUnitGuides, bipaLevelProfile, bipaUnitGuide } from '../src/bipa-skl.js';

test('SKL BIPA level profiles cover all 7 levels with 4 skills, tiered grammar, and cultural domain', () => {
  assert.equal(levels.length, 7);
  for (const level of levels) {
    const profile = bipaLevelProfile(level.id);
    assert.ok(profile, `Missing SKL profile for ${level.id}`);
    assert.match(profile.sklRef, /Permendikbud No\. 27\/2017/);
    assert.ok(profile.competency.length >= 40, `Short competency for ${level.id}`);
    for (const skill of ['listening', 'speaking', 'reading', 'writing']) {
      assert.ok(profile.skills[skill]?.length >= 25, `Missing ${skill} descriptor for ${level.id}`);
    }
    assert.ok(Array.isArray(profile.grammarCore) && profile.grammarCore.length >= 5, `Insufficient grammarCore for ${level.id}`);
    assert.ok(profile.culturalDomain.length >= 30, `Missing culturalDomain for ${level.id}`);
  }
  assert.equal(Object.keys(bipaLevelProfiles).length, 7);
});

test('SKL BIPA grammar and Wawasan Keindonesiaan guides cover all 80 units uniquely', () => {
  let totalUnits = 0;
  const grammarTitles = new Set();
  const wawasanTitles = new Set();

  for (const level of levels) {
    level.units.forEach((unitTitle, idx) => {
      totalUnits += 1;
      const guide = bipaUnitGuide(level.id, idx);
      assert.ok(guide, `Missing SKL unit guide for ${level.id} unit ${idx + 1} (${unitTitle})`);
      assert.ok(guide.sklGrammar.title.length >= 10, `Short sklGrammar title for ${level.id}-${idx + 1}`);
      assert.ok(guide.sklGrammar.explanation.length >= 40, `Short sklGrammar explanation for ${level.id}-${idx + 1}`);
      assert.ok(guide.wawasan.title.length >= 10, `Short wawasan title for ${level.id}-${idx + 1}`);
      assert.ok(guide.wawasan.explanation.length >= 40, `Short wawasan explanation for ${level.id}-${idx + 1}`);

      assert.ok(!grammarTitles.has(guide.sklGrammar.title), `Duplicate sklGrammar title: ${guide.sklGrammar.title}`);
      assert.ok(!wawasanTitles.has(guide.wawasan.title), `Duplicate wawasan title: ${guide.wawasan.title}`);
      grammarTitles.add(guide.sklGrammar.title);
      wawasanTitles.add(guide.wawasan.title);
    });
  }

  assert.equal(totalUnits, 80);
  assert.equal(Object.keys(bipaUnitGuides).length, 80);
});

test('service worker precaches src/bipa-skl.js for offline use', () => {
  const sw = fs.readFileSync(new URL('../sw.js', import.meta.url), 'utf8');
  assert.ok(sw.includes('./src/bipa-skl.js?v=1.2.0'), 'sw.js must precache ./src/bipa-skl.js?v=1.2.0');
});
