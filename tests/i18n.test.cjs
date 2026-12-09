const assert = require('node:assert/strict');
const fs = require('node:fs');
const vm = require('node:vm');
const {t, matches, normalizeLanguage, readLanguage, writeLanguage} = require('../i18n.js');
const source = fs.readFileSync('index.html','utf8').split('<script>')[1].split('let H=[]')[0];
const calculators = vm.runInNewContext(source + '\nC');
for (const [name, category, fields, formula] of calculators) {
  for (const key of [name, category, ...fields, formula]) {
    assert.equal(t(key,'en'), key);
    assert.match(t(key,'te'), /[\u0C00-\u0C7F]/u, `Missing Telugu translation: ${key}`);
  }
  assert.ok(matches(name, name.toUpperCase()));
  assert.ok(matches(name, t(name,'te')));
}
for (const key of ['All','Search calculators','Category','Language','Calculate','Enter valid positive measurements.','Occupied volume cannot exceed excavation','Result exceeds numeric range','No calculators found.','Calculation history','Stored in this browser only.','Export CSV','Clear history','Toggle dark mode','Source code and issue reports','Preliminary estimates only. Verify measurements, assumptions and results before use. Not a structural design tool.']) assert.match(t(key,'te'), /[\u0C00-\u0C7F]/u, key);
assert.equal(t('3 m³','te'), '3 m³');
assert.equal(t('unknown text','te'), 'unknown text');
assert.equal(t('toString','te'), 'toString');
assert.ok(matches('Concrete volume','  CONCRETE  '));
assert.ok(matches('Concrete volume','కాంక్రీట్'));
assert.ok(matches('Concrete volume',''));
assert.ok(!matches('Concrete volume','steel'));
assert.equal(normalizeLanguage('fr'),'en');
const values = new Map();
const storage = {getItem: k => values.get(k), setItem: (k,v) => values.set(k,v)};
assert.equal(readLanguage(storage),'en');
writeLanguage(storage,'te'); assert.equal(readLanguage(storage),'te');
writeLanguage(storage,'invalid'); assert.equal(readLanguage(storage),'en');
const blocked = {getItem(){throw Error('blocked')},setItem(){throw Error('blocked')}};
assert.equal(readLanguage(blocked),'en'); assert.doesNotThrow(()=>writeLanguage(blocked,'te'));
console.log(`Localization tests passed: coverage for all ${calculators.length} calculators, UI strings, search, fallback and storage.`);
