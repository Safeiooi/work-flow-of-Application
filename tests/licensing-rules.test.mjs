// Acceptance tests from the brief (T01–T11) for the rule engine. Run: node tests/licensing-rules.test.mjs
import assert from 'node:assert/strict';
import { assess, DEMO_INPUT } from '../licensing-rules.js';

const run = patch => assess({ ...DEMO_INPUT, ...patch });
const get = (out, id) => out.results.find(r => r.id === id);
const tests = {
  'T01 base case': () => {
    const out = run({});
    assert.match(out.type.label, /ประเภท 2/);
    assert.equal(get(out, 'FOOD_NOTICE').status, 'required');
    assert.equal(get(out, 'SPA').status, 'required');
    assert.equal(get(out, 'SPA_OPERATOR').status, 'required');
    assert.equal(get(out, 'EIA').status, 'needs_info');
  },
  'T02 food 200 → notice only': () => {
    const out = run({ foodAreaSqm: '200' });
    assert.ok(get(out, 'FOOD_NOTICE')); assert.equal(get(out, 'FOOD_PERMIT'), undefined);
  },
  'T03 food 200.01 / 201 → permit only': () => {
    for (const area of ['200.01', '201']) {
      const out = run({ foodAreaSqm: area });
      assert.ok(get(out, 'FOOD_PERMIT')); assert.equal(get(out, 'FOOD_NOTICE'), undefined);
    }
  },
  'T04 food blank → needs info, not 0': () => assert.equal(get(run({ foodAreaSqm: '' }), 'FOOD').status, 'needs_info'),
  'T05 79 rooms / 3999 → not met, special area still checked': () => {
    const eia = get(run({ roomCount: '79', totalFloorAreaSqm: '3999' }), 'EIA');
    assert.equal(eia.status, 'conditional');
  },
  'T06 80/3999 or 60/4000 → met': () => {
    assert.equal(get(run({ roomCount: '80', totalFloorAreaSqm: '3999' }), 'EIA').status, 'required');
    assert.equal(get(run({ roomCount: '60', totalFloorAreaSqm: '4000' }), 'EIA').status, 'required');
  },
  'T07 60 rooms / area unknown → needs info': () => assert.equal(get(run({ totalFloorAreaSqm: '' }), 'EIA').status, 'needs_info'),
  'T08 spa unknown → ask, not entertainment': () => {
    const out = run({ spaType: 'unknown' });
    assert.equal(get(out, 'SPA').status, 'needs_info');
    assert.equal(get(out, 'ENTERTAINMENT').status, 'not_applicable');
  },
  'T09 entertainment → type 3, both → type 4': () => {
    assert.match(run({ hasLegalEntertainment: 'yes' }).type.label, /ประเภท 3/);
    assert.match(run({ hasLegalEntertainment: 'yes', hasMeetingRoom: 'yes' }).type.label, /ประเภท 4/);
  },
  'T10 toggling food / alcohol updates results, hidden area ignored': () => {
    const off = run({ hasFood: 'no', foodAreaSqm: '150' });
    assert.equal(get(off, 'FOOD').status, 'not_applicable');
    assert.equal(get(off, 'FOOD_NOTICE'), undefined);
    assert.equal(get(run({ sellsAlcohol: 'yes' }), 'LIQUOR').status, 'required');
  },
  'T11 invalid rooms / area → Thai errors, no result': () => {
    for (const roomCount of ['0', '-1', '12.5', '']) {
      const out = run({ roomCount });
      assert.ok(out.errors.roomCount); assert.equal(out.results.length, 0);
    }
    assert.ok(run({ foodAreaSqm: '0' }).errors.foodAreaSqm);
    assert.ok(run({ totalFloorAreaSqm: 'abc' }).errors.totalFloorAreaSqm);
  },
};
let failed = 0;
for (const [name, fn] of Object.entries(tests)) {
  try { fn(); console.log('PASS', name); } catch (error) { failed++; console.log('FAIL', name, '-', error.message); }
}
console.log(failed ? `${failed} failed` : `all ${Object.keys(tests).length} passed`);
process.exit(failed ? 1 : 0);
