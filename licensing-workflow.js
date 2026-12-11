// Demo state machine for the applicant / officer dashboards (brief §6, §7.2, §7.3).
// Everything runs in memory with fictional data. The role check here only explains the
// rule for the demo: a production system enforces roles on the server, never in the page.

export const STATUS_TH = {
  DRAFT: 'แบบร่าง', SUBMITTED: 'ส่งคำขอแล้ว', BLOCKED: 'รอเงื่อนไขก่อนหน้า', UNDER_REVIEW: 'กำลังพิจารณา',
  ACTION_REQUIRED: 'ต้องแก้ไขข้อมูล', INSPECTION_SCHEDULED: 'นัดหมายตรวจสถานที่', APPROVED: 'อนุมัติแล้ว',
  PAYMENT_REQUIRED: 'รอชำระค่าธรรมเนียม', PAYMENT_REVIEW: 'รอตรวจสอบการชำระ', PAID: 'ยืนยันชำระแล้ว',
  REJECTED: 'ไม่ได้รับอนุญาต', ISSUED: 'ออกใบอนุญาตแล้ว', EXPIRED: 'หมดอายุ', WITHDRAWN: 'ถอนคำขอแล้ว',
  NEEDS_INFO: 'รอตรวจสอบข้อมูล', MET: 'ผ่านเงื่อนไขแล้ว',
};

export const TONE = {
  DRAFT: 'neutral', SUBMITTED: 'info', BLOCKED: 'warn', UNDER_REVIEW: 'info', ACTION_REQUIRED: 'warn',
  INSPECTION_SCHEDULED: 'info', APPROVED: 'good', PAYMENT_REQUIRED: 'warn', PAYMENT_REVIEW: 'warn', PAID: 'good',
  REJECTED: 'bad', ISSUED: 'good', EXPIRED: 'bad', WITHDRAWN: 'neutral', NEEDS_INFO: 'warn', MET: 'good',
};

export const ROLE_TH = { applicant: 'ผู้ประกอบการ (จำลอง)', officer: 'เจ้าหน้าที่ (จำลอง)', system: 'ระบบ' };

export function initialCase() {
  return {
    id: 'HTL-DEMO-0001', title: 'โครงการโรงแรม 60 ห้อง', seq: 3,
    prerequisite: { id: 'PRE-B01', name: 'อาคารและ EIA', agency: 'เจ้าพนักงานท้องถิ่น · สผ.', status: 'NEEDS_INFO',
      next: 'ยืนยันสถานะการใช้อาคารและพื้นที่ใช้สอยรวม', docs: ['หลักฐานการใช้อาคาร (ยังไม่แนบ)'] },
    apps: [
      { id: 'APP-H01', name: 'ใบอนุญาตประกอบธุรกิจโรงแรม', agency: 'นายทะเบียนโรงแรม', status: 'UNDER_REVIEW', needsBuilding: true, hasFee: true,
        next: 'รอเจ้าหน้าที่ตรวจเอกสาร', docs: ['แฟ้มกิจการ', 'แผนผังห้องพัก'], reason: '' },
      { id: 'APP-F01', name: 'หนังสือรับรองการแจ้งจัดตั้งสถานที่จำหน่ายอาหาร (150 ตร.ม.)', agency: 'เจ้าพนักงานท้องถิ่น', status: 'ISSUED', needsBuilding: false, hasFee: false,
        next: 'ดูเอกสารตัวอย่าง (มีลายน้ำ)', docs: ['หนังสือรับรองตัวอย่าง'], reason: '' },
      { id: 'APP-S01', name: 'ใบอนุญาตสถานประกอบการเพื่อสุขภาพ (สปา)', agency: 'สบส.', status: 'ACTION_REQUIRED', needsBuilding: false, hasFee: true,
        next: 'แนบหลักฐานผู้ดำเนินการสปา', docs: ['แผนผังสถานที่', 'หลักฐานผู้ดำเนินการ (ขาด)'], reason: 'แนบหลักฐานผู้ดำเนินการ' },
    ],
    audit: [
      { n: 1, actor: 'officer', app: 'APP-F01', label: 'ออกหนังสือรับรองการแจ้ง (จำลอง)', from: 'UNDER_REVIEW', to: 'ISSUED', reason: '' },
      { n: 2, actor: 'officer', app: 'APP-S01', label: 'ขอข้อมูลเพิ่ม', from: 'UNDER_REVIEW', to: 'ACTION_REQUIRED', reason: 'แนบหลักฐานผู้ดำเนินการ' },
      { n: 3, actor: 'system', app: 'APP-H01', label: 'ส่งถึงนายทะเบียนโรงแรม (จำลอง)', from: 'SUBMITTED', to: 'UNDER_REVIEW', reason: '' },
    ],
  };
}

// action → [role, allowed from statuses, label]
export const ACTIONS = {
  resubmit: ['applicant', ['ACTION_REQUIRED'], 'ส่งเอกสารแก้ไข (จำลอง)'],
  payOk: ['applicant', ['PAYMENT_REQUIRED'], 'จำลองชำระสำเร็จ'],
  payPending: ['applicant', ['PAYMENT_REQUIRED'], 'จำลองผลชำระยังไม่มา'],
  withdraw: ['applicant', ['DRAFT', 'SUBMITTED', 'UNDER_REVIEW', 'ACTION_REQUIRED', 'BLOCKED'], 'ถอนคำขอ'],
  requestCorrection: ['officer', ['UNDER_REVIEW', 'INSPECTION_SCHEDULED'], 'ขอข้อมูลเพิ่ม'],
  schedule: ['officer', ['UNDER_REVIEW'], 'นัดตรวจสถานที่'],
  recordPass: ['officer', ['INSPECTION_SCHEDULED'], 'บันทึกผลตรวจ: ผ่าน'],
  approve: ['officer', ['UNDER_REVIEW'], 'อนุมัติ'],
  reject: ['officer', ['UNDER_REVIEW', 'INSPECTION_SCHEDULED'], 'ไม่อนุญาต'],
  requestFee: ['officer', ['APPROVED'], 'แจ้งค่าธรรมเนียม (จำลอง)'],
  reconcile: ['officer', ['PAYMENT_REVIEW'], 'กระทบยอดแล้ว'],
  issue: ['officer', ['APPROVED', 'PAID'], 'ออกเอกสารตัวอย่าง'],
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
    if (role !== 'officer') return { ok: false, state: input, error: 'บทบาทนี้ทำรายการนี้ไม่ได้ ระบบจริงตรวจสิทธิ์ที่เซิร์ฟเวอร์' };
    const pre = state.prerequisite;
    if (pre.status === 'MET') return { ok: false, state: input, error: 'เงื่อนไขนี้ผ่านแล้ว' };
    log(state, role, pre.id, 'บันทึกว่าเงื่อนไขอาคารผ่าน (จำลอง)', pre.status, 'MET');
    pre.status = 'MET'; pre.next = 'ไม่มีงานค้าง'; pre.docs = ['หลักฐานการใช้อาคาร (ตัวอย่าง)'];
    for (const app of state.apps.filter(a => a.status === 'BLOCKED')) {
      log(state, 'system', app.id, 'เงื่อนไขก่อนหน้าครบ', 'BLOCKED', 'UNDER_REVIEW');
      app.status = 'UNDER_REVIEW'; app.next = 'รอเจ้าหน้าที่พิจารณา'; app.reason = '';
    }
    return { ok: true, state };
  }
  const spec = ACTIONS[action];
  const app = state.apps.find(a => a.id === appId);
  if (!spec || !app) return { ok: false, state: input, error: 'ไม่พบรายการนี้' };
  const [who, from, label] = spec;
  if (who !== role) return { ok: false, state: input, error: 'บทบาทนี้ทำรายการนี้ไม่ได้ ระบบจริงตรวจสิทธิ์ที่เซิร์ฟเวอร์' };
  if (!from.includes(app.status)) return { ok: false, state: input, error: `ทำรายการนี้ไม่ได้ขณะสถานะเป็น “${STATUS_TH[app.status]}”` };
  const reason = String(payload.reason || '').trim();
  const prev = app.status;
  const buildingMet = state.prerequisite.status === 'MET';
  let to = prev, next = app.next;

  switch (action) {
    case 'requestCorrection':
      if (!reason) return { ok: false, state: input, error: 'ระบุรายการที่ต้องแก้และเหตุผลก่อนบันทึก' };
      to = 'ACTION_REQUIRED'; next = reason; break;
    case 'reject':
      if (!reason) return { ok: false, state: input, error: 'ต้องกรอกเหตุผลก่อนบันทึกผลไม่อนุญาต' };
      to = 'REJECTED'; next = 'อ่านเหตุผล และช่องทางดำเนินการต่อหรืออุทธรณ์เมื่อใช้ได้'; break;
    case 'resubmit': to = 'UNDER_REVIEW'; next = 'รอเจ้าหน้าที่ตรวจซ้ำ';
      app.docs = app.docs.map(d => d.replace('(ขาด)', '(แนบแล้ว · จำลอง)')); break;
    case 'schedule': to = 'INSPECTION_SCHEDULED'; next = 'เตรียมสถานที่ตามวันเวลาที่หน่วยงานแจ้ง (จำลอง)'; break;
    case 'recordPass': to = 'UNDER_REVIEW'; next = 'รอการพิจารณา'; break;
    case 'approve':
      if (app.needsBuilding && !buildingMet) {
        log(state, 'system', app.id, 'อนุมัติไม่ได้: เงื่อนไขอาคารยังไม่ผ่าน', prev, 'BLOCKED');
        app.status = 'BLOCKED'; app.next = 'รอเงื่อนไขอาคารและ EIA'; app.reason = 'เงื่อนไขอาคารยังไม่ผ่าน';
        return { ok: true, state, message: 'คำขอนี้ขึ้นกับเงื่อนไขอาคาร จึงเปลี่ยนเป็น “รอเงื่อนไขก่อนหน้า” และยังไม่ออกเอกสาร' };
      }
      to = 'APPROVED'; next = app.hasFee ? 'รอแจ้งค่าธรรมเนียม · ยังไม่ใช่การออกใบอนุญาต' : 'รอออกเอกสาร'; break;
    case 'requestFee': to = 'PAYMENT_REQUIRED'; next = 'ชำระตามช่องทางของหน่วยงาน (ต้นแบบไม่มีการชำระจริง)'; break;
    case 'payOk': to = 'PAID'; next = 'รอออกเอกสาร'; break;
    case 'payPending': to = 'PAYMENT_REVIEW'; next = 'รอตรวจสอบการชำระ โปรดอย่าชำระซ้ำ'; break;
    case 'reconcile': to = 'PAID'; next = 'รอออกเอกสาร'; break;
    case 'issue':
      if (app.needsBuilding && !buildingMet) return { ok: false, state: input, error: 'ออกเอกสารไม่ได้: เงื่อนไขอาคารยังไม่ผ่าน' };
      if (prev === 'APPROVED' && app.hasFee) return { ok: false, state: input, error: 'ออกเอกสารไม่ได้: ต้องยืนยันการชำระค่าธรรมเนียมก่อน' };
      to = 'ISSUED'; next = 'ดูเอกสารตัวอย่าง (มีลายน้ำ) · ติดตามวันต่ออายุ'; break;
    case 'withdraw': to = 'WITHDRAWN'; next = 'สร้างคำขอใหม่ได้หากต้องการ'; break;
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
