import { L } from './assets/i18n.js';
// Tab 5 sandbox: public licence assessment + demo applicant/officer dashboards.
// State lives in memory only. Nothing is stored in localStorage or sent anywhere.
import { assess, DEMO_INPUT, STATUS, RULE_VERSION } from './licensing-rules.js';
import { initialCase, perform, availableActions, summary, STATUS_TH, TONE, ROLE_TH } from './licensing-workflow.js';

const $ = (sel, root = document) => root.querySelector(sel);
const esc = value => String(value ?? '').replace(/[&<>"']/g, ch => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[ch]));
const SOURCE_URL = id => './#source-' + id;
const RESULT_ICON = { required: '●', conditional: '◐', needs_info: '?', not_applicable: '–', manual_review: '⚑' };

/* ---------- 1. Rule-based assessment ---------- */
const form = $('#assess-form');
const out = $('#assess-results');
const fields = ['roomCount', 'hasFood', 'foodAreaSqm', 'spaType', 'hasMeetingRoom', 'hasLegalEntertainment', 'sellsAlcohol', 'totalFloorAreaSqm', 'location', 'buildingUseStatus'];

function readForm() {
  const data = {};
  for (const name of fields) {
    const el = form.elements[name];
    data[name] = el instanceof RadioNodeList ? el.value : el.value;
  }
  return data;
}
function fillForm(data) {
  for (const name of fields) {
    const el = form.elements[name];
    if (el instanceof RadioNodeList) { for (const r of el) r.checked = r.value === data[name]; }
    else el.value = data[name] ?? '';
  }
}
function syncConditional() {
  const food = form.elements.hasFood.value === 'yes';
  $('#food-area-row').hidden = !food;
}
function renderAssessment() {
  syncConditional();
  const result = assess(readForm());
  for (const name of fields) {
    const err = $('#err-' + name);
    if (!err) continue;
    const message = result.errors[name] || '';
    err.textContent = message;
    const input = form.elements[name];
    if (input && !(input instanceof RadioNodeList)) input.setAttribute('aria-invalid', String(Boolean(message)));
  }
  if (Object.keys(result.errors).length) {
    out.innerHTML = L('<p class="assess-empty">แก้ข้อมูลที่ไฮไลต์ไว้ก่อน ระบบจะไม่แสดงผลประเมินจากข้อมูลที่ไม่ถูกต้อง</p>', '<p class="assess-empty">Fix the highlighted fields first. The system shows no assessment from invalid data.</p>');
    return;
  }
  const counts = Object.fromEntries(Object.keys(STATUS).map(k => [k, result.results.filter(r => r.status === k).length]));
  const order = ['required', 'needs_info', 'manual_review', 'conditional', 'not_applicable'];
  const rows = [...result.results].sort((a, b) => order.indexOf(a.status) - order.indexOf(b.status));
  out.innerHTML = `
    <div class="assess-summary">
      <p><b>${L('ประเภทโรงแรม:', 'Hotel type:')}</b> ${esc(result.type.label)}</p>
      <p class="assess-counts">${order.filter(k => counts[k]).map(k => `<span class="result-chip ${k}">${RESULT_ICON[k]} ${STATUS[k]} ${counts[k]}</span>`).join('')}</p>
      <p class="assess-note">${L('ผลเบื้องต้นสำหรับ 3 กลุ่มกิจการ (โรงแรม ห้องอาหาร สปา) พร้อมเงื่อนไขอาคาร ไม่ใช่จำนวนใบอนุญาตที่ได้รับ · กฎ ', 'Initial results for 3 business groups (hotel, restaurant, spa) plus the building condition; this is not the number of licenses granted · rules ')}${esc(RULE_VERSION)}</p>
    </div>
    <ul class="assess-list">${rows.map(r => `
      <li class="assess-item ${r.status}">
        <span class="result-chip ${r.status}">${RESULT_ICON[r.status]} ${STATUS[r.status]}</span>
        <div><b>${esc(r.name)}</b> <code>${esc(r.id)}</code>
          <p>${esc(r.reason)}</p>
          <small>${esc(r.agency)} · ${r.sources.map(s => `<a href="${SOURCE_URL(s)}">[${s}]</a>`).join(' ')}</small></div>
      </li>`).join('')}
    </ul>`;
}
form.addEventListener('input', renderAssessment);
form.addEventListener('change', renderAssessment);
form.addEventListener('submit', e => { e.preventDefault(); renderAssessment(); out.focus(); });
$('#assess-demo').addEventListener('click', () => { fillForm(DEMO_INPUT); renderAssessment(); resetArmed(false); });
const clearBtn = $('#assess-clear');
let armed = false;
function resetArmed(on) {
  armed = on;
  clearBtn.textContent = on ? L('ยืนยันล้างข้อมูล', 'Confirm clearing') : L('ล้างข้อมูล', 'Clear answers');
  $('#assess-clear-note').hidden = !on;
}
clearBtn.addEventListener('click', () => {
  if (!armed) { resetArmed(true); return; }
  fillForm({ roomCount: '', hasFood: 'unknown', foodAreaSqm: '', spaType: 'unknown', hasMeetingRoom: 'unknown', hasLegalEntertainment: 'unknown', sellsAlcohol: 'unknown', totalFloorAreaSqm: '', location: 'unknown', buildingUseStatus: 'unknown' });
  resetArmed(false); renderAssessment(); form.elements.roomCount.focus();
});
fillForm(DEMO_INPUT);
renderAssessment();

/* ---------- 2. Dashboards ---------- */
const dash = $('#dash');
const live = $('#dash-live');
let state = initialCase();
let role = 'applicant';
let selected = 'APP-S01';
let filter = 'all';

const chip = status => `<span class="status-chip ${TONE[status]}">${esc(STATUS_TH[status])}</span>`;

function act(appId, action, payload) {
  const result = perform(state, role, appId, action, payload);
  if (!result.ok) { live.textContent = result.error; live.className = 'dash-live bad'; return; }
  state = result.state;
  live.textContent = result.message || `${L('บันทึกแล้ว: ', 'Saved: ')}${state.audit[0].label} · ${STATUS_TH[state.audit[0].from]} → ${STATUS_TH[state.audit[0].to]}`;
  live.className = 'dash-live';
  renderDash();
}

function auditList() {
  return `<section class="audit" aria-labelledby="audit-title"><h3 id="audit-title">${L('บันทึก audit (จำลอง)', 'Audit log (simulated)')}</h3>
    <ol>${state.audit.slice(0, 8).map(e => `<li><b>#${e.n}</b> ${esc(ROLE_TH[e.actor])} · ${esc(e.app)} · ${esc(e.label)} · ${esc(STATUS_TH[e.from] || e.from)} → ${esc(STATUS_TH[e.to] || e.to)}${e.reason ? ` · ${L('เหตุผล: ', 'reason: ')}${esc(e.reason)}` : ''}</li>`).join('')}</ol>
    <p class="assess-note">${L('ลำดับเหตุการณ์เป็นเวลาจำลอง ระบบจริงเก็บผู้กระทำ เวลา และค่าก่อนหลังแบบแก้ไขย้อนหลังไม่ได้', 'Event order uses simulated time. A real system records the actor, the time and the before/after values, and they cannot be edited afterwards.')}</p></section>`;
}

function applicantView() {
  const s = summary(state);
  const pre = state.prerequisite;
  const cards = state.apps.map(a => {
    const actions = availableActions(state, 'applicant', a.id).filter(x => x.name !== 'withdraw');
    return `<article class="dash-card ${TONE[a.status]}">
      <header><small>${esc(a.id)} · ${esc(a.agency)}</small><h4>${esc(a.name)}</h4>${chip(a.status)}</header>
      <p><b>${L('ขั้นต่อไป:', 'Next step:')}</b> ${esc(a.next)}</p>
      <p class="dash-docs"><b>${L('เอกสาร:', 'Documents:')}</b> ${a.docs.map(esc).join(' · ')}</p>
      <div class="dash-actions">${actions.map(x => `<button type="button" data-app="${a.id}" data-act="${x.name}">${esc(x.label)}</button>`).join('')}
      ${a.status === 'ISSUED' ? `<button type="button" data-sample="${a.id}">${L('ดูเอกสารตัวอย่าง', 'View sample document')}</button>` : ''}</div>
    </article>`;
  }).join('');
  return `
    <div class="dash-head"><div><h3>${esc(state.id)} · ${esc(state.title)}</h3><p><span class="demo-flag">${L('ข้อมูลจำลอง', 'Simulated data')}</span> ${L('อัปเดตล่าสุด: เหตุการณ์ #', 'Last update: event #')}${state.audit[0].n} ${L('(เวลาจำลอง)', '(simulated time)')}</p></div>
      <dl class="dash-stats"><div><dt>${L('คำขอที่สร้างจริง', 'Applications created')}</dt><dd>${s.created}</dd></div><div><dt>${L('ออกเอกสารแล้ว', 'Documents issued')}</dt><dd>${s.issued}</dd></div>
      <div><dt>${L('ต้องดำเนินการ', 'Action needed')}</dt><dd>${s.actionNeeded}</dd></div><div><dt>${L('รอข้อมูลก่อนประเมิน', 'Waiting for information')}</dt><dd>${s.waitingInfo}</dd></div></dl></div>
    <p class="dash-progress">${L('สถานะที่เสร็จจริง ', 'Actually completed: ')}${s.done}${L(' จาก ', ' of ')}${s.total}${L(' รายการ', ' items')} · ${s.ready ? L('พร้อมเปิดกิจการตามข้อมูลจำลอง', 'ready to open, per the simulated data') : L('ยังไม่พร้อมเปิดกิจการ', 'not ready to open yet')} <small>${L('(นับจากสถานะที่เสร็จ ไม่ได้แปลว่าเวลาผ่านไปหรืออนุมัติครบ)', '(counted from completed statuses; this does not mean time has passed or everything is approved)')}</small></p>
    <div class="dash-cards">${cards}
      <article class="dash-card ${TONE[pre.status]}"><header><small>${esc(pre.id)} · ${esc(pre.agency)}</small><h4>${L('เงื่อนไข', 'Condition: ')}${esc(pre.name)}</h4>${chip(pre.status)}</header>
        <p><b>${L('ขั้นต่อไป:', 'Next step:')}</b> ${esc(pre.next)}</p><p class="dash-docs"><b>${L('เอกสาร:', 'Documents:')}</b> ${pre.docs.map(esc).join(' · ')}</p>
        <p class="assess-note">${L('เป็นเงื่อนไขก่อนหน้า ไม่นับเป็นคำขอที่สร้างแล้ว', 'A prior condition, not counted as an application created')}</p></article>
    </div>${auditList()}`;
}

function officerView() {
  const agencies = [...new Set(state.apps.map(a => a.agency))];
  const rows = state.apps.filter(a => filter === 'all' || a.agency === filter);
  if (!rows.some(a => a.id === selected)) selected = rows[0]?.id;
  const app = state.apps.find(a => a.id === selected);
  const actions = app ? availableActions(state, 'officer', app.id) : [];
  const needsReason = actions.some(x => x.name === 'requestCorrection' || x.name === 'reject');
  return `
    <div class="officer-grid">
      <section aria-labelledby="queue-title"><h3 id="queue-title">${L('คิวงาน (ข้อมูลสมมติ)', 'Work queue (fictional data)')}</h3>
        <label class="dash-filter">${L('หน่วยงาน', 'Agency')} <span class="select-wrap"><select id="queue-filter"><option value="all">${L('ทั้งหมด', 'All')}</option>${agencies.map(a => `<option ${filter === a ? 'selected' : ''}>${esc(a)}</option>`).join('')}</select></span></label>
        <ul class="queue">${rows.map(a => `<li><button type="button" data-select="${a.id}" aria-pressed="${a.id === selected}"><b>${esc(a.id)}</b> ${esc(a.name)}<br>${chip(a.status)}</button></li>`).join('')}</ul>
        <div class="queue-pre"><b>${esc(state.prerequisite.id)}</b> ${L('เงื่อนไข', 'Condition: ')}${esc(state.prerequisite.name)} ${chip(state.prerequisite.status)}
          ${state.prerequisite.status !== 'MET' ? L('<button type="button" data-pre="1">บันทึกว่าเงื่อนไขอาคารผ่าน (จำลอง)</button>', '<button type="button" data-pre="1">Record the building condition as met (simulated)</button>') : ''}</div>
      </section>
      <section aria-labelledby="review-title">${app ? `<h3 id="review-title">${esc(app.id)} · ${esc(app.name)}</h3>
        <p>${chip(app.status)} · ${esc(app.agency)}</p>
        <p><b>${L('เอกสารในคำขอ:', 'Documents in the application:')}</b> ${app.docs.map(esc).join(' · ')}</p>
        <p><b>${L('ขั้นต่อไป:', 'Next step:')}</b> ${esc(app.next)}</p>
        ${needsReason ? `<label class="reason-field">${L('รายการที่ต้องแก้ / เหตุผล', 'Items to fix / reason')} <span class="req">${L('(จำเป็นเมื่อขอแก้หรือไม่อนุญาต)', '(required to request fixes or refuse)')}</span><textarea id="officer-reason" rows="2" placeholder="${L('เช่น แนบหลักฐานผู้ดำเนินการสปา', 'e.g. attach the spa manager evidence')}"></textarea></label>` : ''}
        <div class="dash-actions">${actions.length ? actions.map(x => `<button type="button" data-app="${app.id}" data-act="${x.name}" class="${x.name === 'reject' ? 'danger' : ''}">${esc(x.label)}</button>`).join('') : L('<p class="assess-note">ไม่มีงานที่เจ้าหน้าที่ต้องทำในสถานะนี้</p>', '<p class="assess-note">Nothing for an officer to do in this status</p>')}</div>
        <p class="assess-note">${L('ต้นแบบนี้ใช้การสลับบทบาทในหน้าเว็บเพื่อสาธิตเท่านั้น ระบบจริงตรวจสิทธิ์ตามบทบาทที่เซิร์ฟเวอร์ทุกครั้ง', 'This prototype switches roles in the page for demonstration only. A real system checks role permissions on the server every time.')}</p>` : L('<p>ไม่มีคำขอในตัวกรองนี้</p>', '<p>No applications match this filter</p>')}
      </section>
    </div>${auditList()}`;
}

function renderDash() {
  dash.innerHTML = role === 'applicant' ? applicantView() : officerView();
}

dash.addEventListener('click', e => {
  const t = e.target.closest('button');
  if (!t) return;
  if (t.dataset.select) { selected = t.dataset.select; renderDash(); $(`[data-select="${selected}"]`, dash)?.focus(); return; }
  if (t.dataset.pre) { act(null, 'prerequisiteMet'); return; }
  if (t.dataset.sample) { openSample(state.apps.find(a => a.id === t.dataset.sample)); return; }
  if (t.dataset.act) act(t.dataset.app, t.dataset.act, { reason: $('#officer-reason', dash)?.value });
});
dash.addEventListener('change', e => { if (e.target.id === 'queue-filter') { filter = e.target.value; renderDash(); } });
for (const radio of document.querySelectorAll('input[name="demo-role"]')) {
  radio.addEventListener('change', () => { role = radio.value; live.textContent = L('ตอนนี้ดูในบทบาท ', 'Now viewing as ') + ROLE_TH[role]; live.className = 'dash-live'; renderDash(); });
}
$('#dash-reset').addEventListener('click', () => { state = initialCase(); selected = 'APP-S01'; live.textContent = L('เริ่มข้อมูลจำลองใหม่แล้ว', 'Simulated data reset'); live.className = 'dash-live'; renderDash(); });
renderDash();

/* ---------- Sample document: watermark, no seal, no QR ---------- */
const dialog = $('#sample-dialog');
function openSample(app) {
  $('#sample-body').innerHTML = `
    <div class="sample-doc" role="img" aria-label="${L('เอกสารตัวอย่าง', 'Sample document')} ${esc(app.name)} ${L('มีลายน้ำ ไม่มีผลทางกฎหมาย', 'watermarked, no legal effect')}">
      <p class="sample-kicker">${L('เอกสารตัวอย่างจากต้นแบบ', 'Sample document from the prototype')}</p>
      <h4>${esc(app.name)}</h4>
      <dl><dt>${L('เลขอ้างอิงตัวอย่าง', 'Sample reference')}</dt><dd>LIC-SAMPLE-${esc(app.id.slice(-3))}</dd><dt>${L('กิจการ', 'Business')}</dt><dd>${esc(state.id)} · ${L('ข้อมูลสมมติ', 'fictional data')}</dd>
      <dt>${L('หน่วยงาน', 'Agency')}</dt><dd>${esc(app.agency)} ${L('(ชื่อเพื่ออธิบายเท่านั้น)', '(name for explanation only)')}</dd><dt>${L('วันหมดอายุ', 'Expiry date')}</dt><dd>${L('ตามที่หน่วยงานผู้ออกกำหนด', 'As set by the issuing agency')}</dd></dl>
      <p class="sample-foot">${L('ไม่มีตราหน่วยงาน ลายเซ็น หรือ QR code · ใบอนุญาตจริงออกโดยหน่วยงานผู้มีอำนาจเท่านั้น', 'No agency seal, signature or QR code · real licenses are issued only by the authorized agency')}</p>
      <span class="sample-mark" aria-hidden="true">${L('ตัวอย่าง — ไม่มีผลทางกฎหมาย', 'Sample — no legal effect')}</span>
    </div>`;
  dialog.showModal();
}
$('#sample-close').addEventListener('click', () => dialog.close());
