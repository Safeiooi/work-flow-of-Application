import { L } from './assets/i18n.js';
// Demo state machine for the applicant / officer dashboards (brief §6, §7.2, §7.3).
// Everything runs in memory with fictional data. The role check here only explains the
// rule for the demo: a production system enforces roles on the server, never in the page.

export const STATUS_TH = {
  DRAFT: L('แบบร่าง', 'Draft'), SUBMITTED: L('ส่งคำขอแล้ว', 'Submitted'), BLOCKED: L('รอเงื่อนไขก่อนหน้า', 'Waiting on a prior condition'), UNDER_REVIEW: L('กำลังพิจารณา', 'Under review'),
  ACTION_REQUIRED: L('ต้องแก้ไขข้อมูล', 'Correction required'), INSPECTION_SCHEDULED: L('นัดหมายตรวจสถานที่', 'Site inspection booked'), APPROVED: L('อนุมัติแล้ว', 'Approved'),
  PAYMENT_REQUIRED: L('รอชำระค่าธรรมเนียม', 'Fee due'), PAYMENT_REVIEW: L('รอตรวจสอบการชำระ', 'Checking payment'), PAID: L('ยืนยันชำระแล้ว', 'Payment confirmed'),
  REJECTED: L('ไม่ได้รับอนุญาต', 'Not permitted'), ISSUED: L('ออกใบอนุญาตแล้ว', 'License issued'), EXPIRED: L('หมดอายุ', 'Expired'), WITHDRAWN: L('ถอนคำขอแล้ว', 'Withdrawn'),
  NEEDS_INFO: L('รอตรวจสอบข้อมูล', 'Information to confirm'), MET: L('ผ่านเงื่อนไขแล้ว', 'Condition met'),
};

export const TONE = {
  DRAFT: 'neutral', SUBMITTED: 'info', BLOCKED: 'warn', UNDER_REVIEW: 'info', ACTION_REQUIRED: 'warn',
  INSPECTION_SCHEDULED: 'info', APPROVED: 'good', PAYMENT_REQUIRED: 'warn', PAYMENT_REVIEW: 'warn', PAID: 'good',
  REJECTED: 'bad', ISSUED: 'good', EXPIRED: 'bad', WITHDRAWN: 'neutral', NEEDS_INFO: 'warn', MET: 'good',
};

export const ROLE_TH = { applicant: L('ผู้ประกอบการ (จำลอง)', 'Operator (simulated)'), officer: L('เจ้าหน้าที่ (จำลอง)', 'Officer (simulated)'), system: L('ระบบ', 'System') };

export function initialCase() {
  return {
    id: 'HTL-DEMO-0001', title: L('โครงการโรงแรม 60 ห้อง', '60-room hotel project'), seq: 3,
    prerequisite: { id: 'PRE-B01', name: L('อาคารและ EIA', 'building and EIA'), agency: L('เจ้าพนักงานท้องถิ่น · สผ.', 'Local official · ONEP'), status: 'NEEDS_INFO',
      next: L('ยืนยันสถานะการใช้อาคารและพื้นที่ใช้สอยรวม', 'Confirm the building use status and the total usable area'), docs: [L('หลักฐานการใช้อาคาร (ยังไม่แนบ)', 'Building use evidence (not attached yet)')] },
    apps: [
      { id: 'APP-H01', name: L('ใบอนุญาตประกอบธุรกิจโรงแรม', 'Hotel business license'), agency: L('นายทะเบียนโรงแรม', 'Hotel registrar'), status: 'UNDER_REVIEW', needsBuilding: true, hasFee: true,
        next: L('รอเจ้าหน้าที่ตรวจเอกสาร', 'Waiting for an officer to review the documents'), docs: [L('แฟ้มกิจการ', 'Business file'), L('แผนผังห้องพัก', 'Room plan')], reason: '' },
      { id: 'APP-F01', name: L('หนังสือรับรองการแจ้งจัดตั้งสถานที่จำหน่ายอาหาร (150 ตร.ม.)', 'Food premises notification certificate (150 sq m)'), agency: L('เจ้าพนักงานท้องถิ่น', 'Local official'), status: 'ISSUED', needsBuilding: false, hasFee: false,
        next: L('ดูเอกสารตัวอย่าง (มีลายน้ำ)', 'View the sample document (watermarked)'), docs: [L('หนังสือรับรองตัวอย่าง', 'Sample certificate')], reason: '' },
      { id: 'APP-S01', name: L('ใบอนุญาตสถานประกอบการเพื่อสุขภาพ (สปา)', 'Health establishment license (spa)'), agency: L('สบส.', 'HSS'), status: 'ACTION_REQUIRED', needsBuilding: false, hasFee: true,
        next: L('แนบหลักฐานผู้ดำเนินการสปา', 'Attach the spa manager evidence'), docs: [L('แผนผังสถานที่', 'Site plan'), L('หลักฐานผู้ดำเนินการ (ขาด)', 'Manager evidence (missing)')], reason: L('แนบหลักฐานผู้ดำเนินการ', 'Attach the manager evidence') },
    ],
    audit: [
      { n: 1, actor: 'officer', app: 'APP-F01', label: L('ออกหนังสือรับรองการแจ้ง (จำลอง)', 'Issue the notification certificate (simulated)'), from: 'UNDER_REVIEW', to: 'ISSUED', reason: '' },
      { n: 2, actor: 'officer', app: 'APP-S01', label: L('ขอข้อมูลเพิ่ม', 'Request more information'), from: 'UNDER_REVIEW', to: 'ACTION_REQUIRED', reason: L('แนบหลักฐานผู้ดำเนินการ', 'Attach the manager evidence') },
      { n: 3, actor: 'system', app: 'APP-H01', label: L('ส่งถึงนายทะเบียนโรงแรม (จำลอง)', 'Sent to the hotel registrar (simulated)'), from: 'SUBMITTED', to: 'UNDER_REVIEW', reason: '' },
    ],
  };
}

// action → [role, allowed from statuses, label]
export const ACTIONS = {
  resubmit: ['applicant', ['ACTION_REQUIRED'], L('ส่งเอกสารแก้ไข (จำลอง)', 'Send the corrected document (simulated)')],
  payOk: ['applicant', ['PAYMENT_REQUIRED'], L('จำลองชำระสำเร็จ', 'Simulate a successful payment')],
  payPending: ['applicant', ['PAYMENT_REQUIRED'], L('จำลองผลชำระยังไม่มา', 'Simulate a payment result not yet received')],
  withdraw: ['applicant', ['DRAFT', 'SUBMITTED', 'UNDER_REVIEW', 'ACTION_REQUIRED', 'BLOCKED'], L('ถอนคำขอ', 'Withdraw application')],
  requestCorrection: ['officer', ['UNDER_REVIEW', 'INSPECTION_SCHEDULED'], L('ขอข้อมูลเพิ่ม', 'Request more information')],
  schedule: ['officer', ['UNDER_REVIEW'], L('นัดตรวจสถานที่', 'Book a site inspection')],
  recordPass: ['officer', ['INSPECTION_SCHEDULED'], L('บันทึกผลตรวจ: ผ่าน', 'Record inspection: passed')],
  approve: ['officer', ['UNDER_REVIEW'], L('อนุมัติ', 'Approve')],
  reject: ['officer', ['UNDER_REVIEW', 'INSPECTION_SCHEDULED'], L('ไม่อนุญาต', 'Refuse')],
  requestFee: ['officer', ['APPROVED'], L('แจ้งค่าธรรมเนียม (จำลอง)', 'Request the fee (simulated)')],
  reconcile: ['officer', ['PAYMENT_REVIEW'], L('กระทบยอดแล้ว', 'Payment reconciled')],
  issue: ['officer', ['APPROVED', 'PAID'], L('ออกเอกสารตัวอย่าง', 'Issue a sample document')],
};

const clone = value => JSON.parse(JSON.stringify(value));

function log(state, actor, app, label, from, to, reason = '') {
  state.seq += 1;
  state.audit.unshift({ n: state.seq, actor, app, label, from, to, reason });
}

export function availableActions(state, role, appId) {
  const app = state.apps.find(a => a.id === appId);
  if (!app) return [];
  return Object.entries(ACTIONS)
    .filter(([name, [who, from]]) => who === role && from.includes(app.status)
      && !(name === 'requestFee' && !app.hasFee) && !(name === 'issue' && app.status === 'APPROVED' && app.hasFee))
    .map(([name, [, , label]]) => ({ name, label }));
}

// Returns { ok, state, error?, message? }. The input state is never mutated.
export function perform(input, role, appId, action, payload = {}) {
  const state = clone(input);
  if (action === 'prerequisiteMet') {
    if (role !== 'officer') return { ok: false, state: input, error: L('บทบาทนี้ทำรายการนี้ไม่ได้ ระบบจริงตรวจสิทธิ์ที่เซิร์ฟเวอร์', 'This role cannot do this; a real system checks permissions on the server') };
    const pre = state.prerequisite;
    if (pre.status === 'MET') return { ok: false, state: input, error: L('เงื่อนไขนี้ผ่านแล้ว', 'This condition is already met') };
    log(state, role, pre.id, L('บันทึกว่าเงื่อนไขอาคารผ่าน (จำลอง)', 'Record the building condition as met (simulated)'), pre.status, 'MET');
    pre.status = 'MET'; pre.next = L('ไม่มีงานค้าง', 'Nothing outstanding'); pre.docs = [L('หลักฐานการใช้อาคาร (ตัวอย่าง)', 'Building use evidence (sample)')];
    for (const app of state.apps.filter(a => a.status === 'BLOCKED')) {
      log(state, 'system', app.id, L('เงื่อนไขก่อนหน้าครบ', 'Prior condition met'), 'BLOCKED', 'UNDER_REVIEW');
      app.status = 'UNDER_REVIEW'; app.next = L('รอเจ้าหน้าที่พิจารณา', 'Waiting for an officer’s decision'); app.reason = '';
    }
    return { ok: true, state };
  }
  const spec = ACTIONS[action];
  const app = state.apps.find(a => a.id === appId);
  if (!spec || !app) return { ok: false, state: input, error: L('ไม่พบรายการนี้', 'Item not found') };
  const [who, from, label] = spec;
  if (who !== role) return { ok: false, state: input, error: L('บทบาทนี้ทำรายการนี้ไม่ได้ ระบบจริงตรวจสิทธิ์ที่เซิร์ฟเวอร์', 'This role cannot do this; a real system checks permissions on the server') };
  if (!from.includes(app.status)) return { ok: false, state: input, error: L(`ทำรายการนี้ไม่ได้ขณะสถานะเป็น “${STATUS_TH[app.status]}”`, `This action is not available while the status is “${STATUS_TH[app.status]}”`) };
  const reason = String(payload.reason || '').trim();
  const prev = app.status;
  const buildingMet = state.prerequisite.status === 'MET';
  let to = prev, next = app.next;

  switch (action) {
    case 'requestCorrection':
      if (!reason) return { ok: false, state: input, error: L('ระบุรายการที่ต้องแก้และเหตุผลก่อนบันทึก', 'Give the items to fix and the reason before saving') };
      to = 'ACTION_REQUIRED'; next = reason; break;
    case 'reject':
      if (!reason) return { ok: false, state: input, error: L('ต้องกรอกเหตุผลก่อนบันทึกผลไม่อนุญาต', 'Enter a reason before recording a refusal') };
      to = 'REJECTED'; next = L('อ่านเหตุผล และช่องทางดำเนินการต่อหรืออุทธรณ์เมื่อใช้ได้', 'Read the reasons, and the way to proceed or appeal where available'); break;
    case 'resubmit': to = 'UNDER_REVIEW'; next = L('รอเจ้าหน้าที่ตรวจซ้ำ', 'Waiting for the officer to re-check');
      app.docs = app.docs.map(d => d.replace(L('(ขาด)', '(missing)'), L('(แนบแล้ว · จำลอง)', '(attached · simulated)'))); break;
    case 'schedule': to = 'INSPECTION_SCHEDULED'; next = L('เตรียมสถานที่ตามวันเวลาที่หน่วยงานแจ้ง (จำลอง)', 'Prepare the site for the date and time the agency gives (simulated)'); break;
    case 'recordPass': to = 'UNDER_REVIEW'; next = L('รอการพิจารณา', 'Waiting for a decision'); break;
    case 'approve':
      if (app.needsBuilding && !buildingMet) {
        log(state, 'system', app.id, L('อนุมัติไม่ได้: เงื่อนไขอาคารยังไม่ผ่าน', 'Cannot approve: the building condition is not met'), prev, 'BLOCKED');
        app.status = 'BLOCKED'; app.next = L('รอเงื่อนไขอาคารและ EIA', 'Waiting on the building condition and EIA'); app.reason = L('เงื่อนไขอาคารยังไม่ผ่าน', 'Building condition not met');
        return { ok: true, state, message: L('คำขอนี้ขึ้นกับเงื่อนไขอาคาร จึงเปลี่ยนเป็น “รอเงื่อนไขก่อนหน้า” และยังไม่ออกเอกสาร', 'This application depends on the building condition, so it moved to “Waiting on a prior condition” and no document is issued yet') };
      }
      to = 'APPROVED'; next = app.hasFee ? L('รอแจ้งค่าธรรมเนียม · ยังไม่ใช่การออกใบอนุญาต', 'Waiting for the fee request · not yet a license issued') : L('รอออกเอกสาร', 'Waiting for the document to be issued'); break;
    case 'requestFee': to = 'PAYMENT_REQUIRED'; next = L('ชำระตามช่องทางของหน่วยงาน (ต้นแบบไม่มีการชำระจริง)', 'Pay through the agency’s channel (the prototype takes no real payment)'); break;
    case 'payOk': to = 'PAID'; next = L('รอออกเอกสาร', 'Waiting for the document to be issued'); break;
    case 'payPending': to = 'PAYMENT_REVIEW'; next = L('รอตรวจสอบการชำระ โปรดอย่าชำระซ้ำ', 'Checking payment; please do not pay again'); break;
    case 'reconcile': to = 'PAID'; next = L('รอออกเอกสาร', 'Waiting for the document to be issued'); break;
    case 'issue':
      if (app.needsBuilding && !buildingMet) return { ok: false, state: input, error: L('ออกเอกสารไม่ได้: เงื่อนไขอาคารยังไม่ผ่าน', 'Cannot issue: the building condition is not met') };
      if (prev === 'APPROVED' && app.hasFee) return { ok: false, state: input, error: L('ออกเอกสารไม่ได้: ต้องยืนยันการชำระค่าธรรมเนียมก่อน', 'Cannot issue: the fee payment must be confirmed first') };
      to = 'ISSUED'; next = L('ดูเอกสารตัวอย่าง (มีลายน้ำ) · ติดตามวันต่ออายุ', 'View the sample document (watermarked) · track the renewal date'); break;
    case 'withdraw': to = 'WITHDRAWN'; next = L('สร้างคำขอใหม่ได้หากต้องการ', 'You can create a new application if needed'); break;
  }
  log(state, role, app.id, label, prev, to, reason);
  app.status = to; app.next = next; app.reason = action === 'requestCorrection' || action === 'reject' ? reason : '';
  return { ok: true, state };
}

export function summary(state) {
  const apps = state.apps;
  return {
    created: apps.length,
    issued: apps.filter(a => a.status === 'ISSUED').length,
    actionNeeded: apps.filter(a => ['ACTION_REQUIRED', 'PAYMENT_REQUIRED'].includes(a.status)).length,
    waitingInfo: state.prerequisite.status === 'MET' ? 0 : 1,
    done: apps.filter(a => a.status === 'ISSUED').length + (state.prerequisite.status === 'MET' ? 1 : 0),
    total: apps.length + 1,
    ready: apps.every(a => a.status === 'ISSUED') && state.prerequisite.status === 'MET',
  };
}
