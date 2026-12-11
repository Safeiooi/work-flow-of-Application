// English data parity. Run: node tests/i18n.test.mjs
// The page language is read when modules load, so this file loads every data module twice,
// in a Thai child process and in an English one, and compares the two. The English output
// must have the same shape as the Thai (same items, same order, same statuses) and contain
// no Thai text. The fixed-text dictionaries in assets/i18n/ must also be free of Thai.
import assert from 'node:assert/strict';
import { execFileSync } from 'node:child_process';
import { readdirSync, readFileSync } from 'node:fs';
import { fileURLToPath } from 'node:url';
import vm from 'node:vm';

const THAI = /[฀-๿]/;
const root = fileURLToPath(new URL('..', import.meta.url));
const lang = process.env.WF_TEST_LANG;

async function collect() {
  globalThis.document = { documentElement: { lang } };
  globalThis.window = globalThis;
  const rules = await import('../licensing-rules.js');
  const flow = await import('../licensing-workflow.js');
  const { stages } = await import('../build-stages.js');
  const reading = await import('../reading-guide.js');
  await import('../motion-topics.js');
  const { getBeatContent } = await import('../lesson-levels.js');
  const { screens, frameHTML } = await import('../assets/mockup-screens.js');

  // Inputs that reach every branch of the rule engine, including invalid ones.
  const inputs = [{}, { roomCount: '0' }, { roomCount: '' }, { foodAreaSqm: 'abc' }, { foodAreaSqm: '' },
    { foodAreaSqm: '250' }, { hasFood: 'no' }, { hasFood: 'unknown' }, { spaType: 'none' }, { spaType: 'unknown' },
    { spaType: 'other' }, { buildingUseStatus: 'approved' }, { buildingUseStatus: 'needs_change' },
    { roomCount: '80' }, { totalFloorAreaSqm: '5000' }, { totalFloorAreaSqm: '1000', location: 'special_area' },
    { totalFloorAreaSqm: '1000', location: 'normal' }, { totalFloorAreaSqm: '1000' },
    { hasMeetingRoom: 'yes', hasLegalEntertainment: 'yes' }, { hasMeetingRoom: 'yes' }, { hasLegalEntertainment: 'yes' },
    { hasMeetingRoom: 'unknown' }, { hasFood: 'no', hasMeetingRoom: 'yes' }, { hasFood: 'no', hasMeetingRoom: 'unknown' },
    { hasFood: 'no', roomCount: '40' }, { sellsAlcohol: 'yes' }, { sellsAlcohol: 'unknown' }]
    .map(patch => rules.assess({ ...rules.DEMO_INPUT, ...patch }));

  // A walk through the dashboard, including refused actions and their messages.
  let state = flow.initialCase();
  const steps = [['applicant', 'APP-S01', 'resubmit'], ['officer', 'APP-H01', 'approve'], ['officer', 'APP-H01', 'issue'],
    ['applicant', null, 'prerequisiteMet'], ['officer', null, 'prerequisiteMet'], ['officer', null, 'prerequisiteMet'],
    ['officer', 'APP-H01', 'schedule'], ['officer', 'APP-H01', 'recordPass'], ['officer', 'APP-H01', 'approve'],
    ['officer', 'APP-H01', 'issue'], ['officer', 'APP-H01', 'requestFee'], ['applicant', 'APP-H01', 'payPending'],
    ['officer', 'APP-H01', 'reconcile'], ['officer', 'APP-H01', 'issue'], ['officer', 'APP-S01', 'requestCorrection'],
    ['officer', 'APP-S01', 'requestCorrection', { reason: 'x' }], ['officer', 'APP-S01', 'reject'],
    ['applicant', 'APP-S01', 'approve'], ['applicant', 'APP-S01', 'withdraw'], ['applicant', 'APP-S01', 'payOk'],
    ['officer', 'NONE', 'approve']];
  const walk = steps.map(([role, app, action, payload]) => {
    const out = flow.perform(state, role, app, action, payload);
    state = out.state;
    return { ok: out.ok, error: out.error, message: out.message, actions: app ? flow.availableActions(state, role, app) : [] };
  });

  const topics = window.MOTION_TOPICS;
  const beats = topics.flatMap(t => t.beats).flatMap(beat =>
    ['beginner', 'intermediate', 'advanced'].map(level => getBeatContent(beat, level)));
  return {
    rules: { STATUS: rules.STATUS, RULE_VERSION: rules.RULE_VERSION, inputs },
    flow: { STATUS_TH: flow.STATUS_TH, ROLE_TH: flow.ROLE_TH, ACTIONS: flow.ACTIONS, initial: flow.initialCase(), walk, state },
    stages,
    reading: { levelNotes: reading.levelNotes, topicIntros: reading.topicIntros, glossary: reading.glossary },
    topics, beats,
    screens: { screens, frames: screens.map(frameHTML) },
  };
}

if (lang) {
  process.stdout.write(JSON.stringify(await collect()));
} else {
  const load = value => JSON.parse(execFileSync(process.execPath, [fileURLToPath(import.meta.url)],
    { env: { ...process.env, WF_TEST_LANG: value }, maxBuffer: 64 << 20 }).toString());
  const th = load('th');
  const en = load('en');

  // Same structure: walk both side by side. Where the Thai string has Thai text the English
  // may differ; everything else (codes, numbers, statuses, keys, lengths) must match exactly.
  const shape = (v, t) => Array.isArray(v) ? v.map((x, i) => shape(x, t?.[i]))
    : v && typeof v === 'object' ? Object.fromEntries(Object.entries(v).map(([k, x]) => [k, shape(x, t?.[k])]))
    : typeof v === 'string' && typeof t === 'string' && THAI.test(t) ? 'text' : v;
  const thaiIn = (v, path = '') => typeof v === 'string' ? (THAI.test(v) ? [path + ': ' + v.slice(0, 60)] : [])
    : v && typeof v === 'object' ? Object.entries(v).flatMap(([k, x]) => thaiIn(x, path + '.' + k)) : [];

  const tests = {};
  for (const name of Object.keys(th)) {
    tests[`${name}: Thai data really is Thai`] = () => assert.ok(thaiIn(th[name]).length > 0);
    tests[`${name}: English has the same shape as Thai`] = () => assert.deepEqual(shape(en[name], th[name]), shape(th[name], th[name]));
    tests[`${name}: English has no Thai text`] = () => assert.deepEqual(thaiIn(en[name]), []);
  }
  for (const file of readdirSync(root + 'assets/i18n').filter(f => f.endsWith('.js'))) {
    tests[`assets/i18n/${file}: keys are Thai, values are English`] = () => {
      const sandbox = { window: {} };
      vm.runInNewContext(readFileSync(root + 'assets/i18n/' + file, 'utf8'), sandbox);
      const entries = Object.entries(sandbox.window.WF_I18N_PAGE);
      assert.ok(entries.length > 0);
      assert.deepEqual(entries.filter(([k]) => !THAI.test(k)).map(([k]) => k), []);
      assert.deepEqual(entries.filter(([, v]) => THAI.test(v)).map(([k]) => k.slice(0, 60)), []);
    };
  }

  let failed = 0;
  for (const [name, fn] of Object.entries(tests)) {
    try { fn(); console.log('PASS', name); }
    catch (e) { failed++; console.log('FAIL', name, '\n ', e.message.split('\n').slice(0, 12).join('\n  ')); }
  }
  console.log(failed ? `${failed} of ${Object.keys(tests).length} failed` : `all ${Object.keys(tests).length} passed`);
  process.exit(failed ? 1 : 0);
}
