// Acceptance tests T12–T17 for the demo dashboard state machine. Run: node tests/licensing-workflow.test.mjs
import assert from 'node:assert/strict';
import { initialCase, perform, summary } from '../licensing-workflow.js';

const app = (state, id) => state.apps.find(a => a.id === id);
const tests = {
  'Initial cards match the brief scenario': () => {
    const s = initialCase();
    assert.deepEqual(s.apps.map(a => a.status), ['UNDER_REVIEW', 'ISSUED', 'ACTION_REQUIRED']);
    assert.equal(s.prerequisite.status, 'NEEDS_INFO');
    const sum = summary(s);
    assert.equal(sum.created, 3); assert.equal(sum.ready, false);
  },
  'T13 correction keeps history and reason': () => {
    let s = initialCase();
    s = perform(s, 'officer', 'APP-H01', 'requestCorrection', { reason: 'แนบแผนผังห้องพักฉบับล่าสุด' }).state;
    assert.equal(app(s, 'APP-H01').status, 'ACTION_REQUIRED');
    assert.equal(app(s, 'APP-H01').next, 'แนบแผนผังห้องพักฉบับล่าสุด');
    assert.equal(s.audit[0].reason, 'แนบแผนผังห้องพักฉบับล่าสุด');
    assert.ok(s.audit.length > initialCase().audit.length);
    assert.equal(perform(s, 'officer', 'APP-S01', 'requestCorrection', { reason: '' }).ok, false);
  },
  'Reject requires a reason': () => {
    const r = perform(initialCase(), 'officer', 'APP-H01', 'reject', { reason: ' ' });
    assert.equal(r.ok, false); assert.match(r.error, /เหตุผล/);
  },
  'T14 missing building prerequisite → BLOCKED, no issuance': () => {
    const r = perform(initialCase(), 'officer', 'APP-H01', 'approve');
    assert.equal(app(r.state, 'APP-H01').status, 'BLOCKED');
    const unblocked = perform(r.state, 'officer', null, 'prerequisiteMet').state;
    assert.equal(app(unblocked, 'APP-H01').status, 'UNDER_REVIEW');
  },
  'T15 payment pending is not PAID or ISSUED until reconciled': () => {
    let s = perform(initialCase(), 'officer', null, 'prerequisiteMet').state;
    s = perform(s, 'officer', 'APP-H01', 'approve').state;
    s = perform(s, 'officer', 'APP-H01', 'requestFee').state;
    s = perform(s, 'applicant', 'APP-H01', 'payPending').state;
    assert.equal(app(s, 'APP-H01').status, 'PAYMENT_REVIEW');
    assert.equal(perform(s, 'officer', 'APP-H01', 'issue').ok, false);
    s = perform(s, 'officer', 'APP-H01', 'reconcile').state;
    s = perform(s, 'officer', 'APP-H01', 'issue').state;
    assert.equal(app(s, 'APP-H01').status, 'ISSUED');
  },
  'T16 APPROVED is distinct from ISSUED': () => {
    let s = perform(initialCase(), 'officer', null, 'prerequisiteMet').state;
    s = perform(s, 'officer', 'APP-H01', 'approve').state;
    assert.equal(app(s, 'APP-H01').status, 'APPROVED');
    assert.equal(perform(s, 'officer', 'APP-H01', 'issue').ok, false, 'fee-bearing licence needs payment first');
  },
  'T17 applicant cannot run officer actions': () => {
    const r = perform(initialCase(), 'applicant', 'APP-H01', 'approve');
    assert.equal(r.ok, false); assert.match(r.error, /เซิร์ฟเวอร์/);
    assert.equal(perform(initialCase(), 'applicant', null, 'prerequisiteMet').ok, false);
  },
  'Input state is never mutated': () => {
    const s = initialCase(); const before = JSON.stringify(s);
    perform(s, 'officer', 'APP-H01', 'approve');
    assert.equal(JSON.stringify(s), before);
  },
};
let failed = 0;
for (const [name, fn] of Object.entries(tests)) {
  try { fn(); console.log('PASS', name); } catch (error) { failed++; console.log('FAIL', name, '-', error.message); }
}
console.log(failed ? `${failed} failed` : `all ${Object.keys(tests).length} passed`);
process.exit(failed ? 1 : 0);
