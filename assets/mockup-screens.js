import { L } from './i18n.js';
// Shared screen specs for /mockup.html and docs/print/hotel-licensing-deck.html.
// Each screen is drawn from these blocks as HTML, so the web page and the PDF show the same frames.
// All values are fictional demo data. No real fees, IDs, seals or agency endpoints.

// Block types: bar, h, p, steps, field, choice, chip, row, alert, btn, list, doc, table, note
export const screens = [
  { id: 'A01', group: 'applicant', title: L('ภาพรวมบริการ', 'Service overview'), step: 1, ui: [
      ['bar', L('ระบบขอใบอนุญาตโรงแรม', 'Hotel License Application System')],
      ['note', L('กรณีศึกษา — ไม่ใช่ระบบราชการจริง', 'Case study — not a real government system')],
      ['h', L('ขออนุญาตทำโรงแรมในที่เดียว', 'Apply for your hotel licenses in one place')],
      ['p', L('ดูว่าต้องขออะไร ใครเป็นผู้ออก และเตรียมเอกสารก่อนยื่น', 'See what you need, who issues it, and prepare documents before filing')],
      ['list', [L('ประเมินได้โดยไม่ต้องเข้าสู่ระบบ', 'Assess without signing in'), L('ติดตามทุกคำขอในหน้าเดียว', 'Track every application on one page'), L('ข้อมูลอ้างอิง ณ 11 ธ.ค. 2569', 'Information as of 11 Dec 2026')]],
      ['btn', L('เริ่มประเมินใบอนุญาต', 'Start license assessment')],
      ['btn', L('ดูแหล่งอ้างอิง', 'View sources'), 'secondary']],
    desc: L('หน้าแรกบอกขอบเขตบริการ ข้อจำกัด และวันที่ทบทวนข้อมูล ผู้ใช้เริ่มประเมินได้ทันทีโดยไม่ต้องเข้าสู่ระบบ', 'The home screen states the service scope, its limits and the review date. Users can start an assessment at once without signing in.'),
    io: [[L('ผู้ใช้กด', 'User presses'), L('“เริ่มประเมินใบอนุญาต”', '“Start license assessment”')], [L('ระบบทำ', 'System does'), L('บันทึกเหตุการณ์ project.viewed (ไม่มีข้อมูลส่วนบุคคล)', 'Logs project.viewed (no personal data)')], [L('ไปที่', 'Goes to'), L('A02 แบบประเมิน', 'A02 Assessment')]],
    next: [[L('เริ่มประเมิน', 'Start assessment'), 'A02']], ref: 'FR-01' },

  { id: 'A02', group: 'applicant', title: L('แบบประเมินกิจการ', 'Business assessment'), step: 5, ui: [
      ['bar', L('ประเมินใบอนุญาต', 'License assessment')],
      ['steps', 2, 4],
      ['field', L('จำนวนห้องพัก', 'Number of rooms'), '60', 'ok'],
      ['choice', L('บริการอาหาร', 'Food service'), [L('มี', 'Yes'), L('ไม่มี', 'No'), L('ยังไม่ทราบ', 'Unknown')], 0],
      ['field', L('พื้นที่ห้องอาหาร (ตร.ม.)', 'Restaurant area (sq m)'), '', 'err', L('ยังไม่ได้ระบุพื้นที่ — กรอกพื้นที่ หรือเลือกยังไม่ทราบ', 'Area not given — enter it, or choose Unknown')],
      ['choice', L('บริการสปา', 'Spa service'), [L('สปาเพื่อสุขภาพ', 'Health spa'), L('ไม่มี', 'No'), L('ยังไม่ทราบ', 'Unknown')], 0],
      ['btn', L('ดูผลประเมิน', 'See results')],
      ['btn', L('บันทึกแบบร่าง', 'Save draft'), 'secondary']],
    desc: L('ถามทีละกลุ่มและซ่อนคำถามที่ไม่เกี่ยว ช่องว่างไม่ถูกนับเป็น 0 ข้อผิดพลาดบอกวิธีแก้ และมีทางเลือก “ยังไม่ทราบ” เสมอ', 'Questions come in groups and irrelevant ones are hidden. A blank is never counted as 0, errors explain the fix, and “Unknown” is always an option.'),
    io: [[L('ผู้ใช้กด', 'User presses'), L('“ดูผลประเมิน”', '“See results”')], [L('ระบบทำ', 'System does'), L('ตรวจข้อมูลแล้วคำนวณด้วยกฎรุ่นปัจจุบัน', 'Validates the data, then evaluates with the current rule version')], [L('สถานะ', 'Status'), L('ข้อมูลไม่ครบ → แสดงสรุปข้อผิดพลาด ไม่ล้างฟอร์ม', 'Incomplete data → shows an error summary without clearing the form')], [L('ไปที่', 'Goes to'), L('A03 ผลประเมิน', 'A03 Results')]],
    next: [[L('ดูผลประเมิน', 'See results'), 'A03'], [L('ย้อนกลับ', 'Back'), 'A01']], ref: 'FR-02 · T05' },

  { id: 'A03', group: 'applicant', title: L('ผลประเมินและแหล่งอ้างอิง', 'Results and sources'), step: 7, ui: [
      ['bar', L('ผลประเมินเบื้องต้น', 'Initial results')],
      ['alert', 'info', L('ยังไม่ใช่การอนุญาต ต้องตรวจกับหน่วยงานก่อนยื่น', 'Not a permit yet; check with the agencies before filing')],
      ['row', L('ใบอนุญาตประกอบธุรกิจโรงแรม', 'Hotel business license'), 'required', L('ต้องขอ', 'Required')],
      ['row', L('ห้องอาหาร (แจ้งหรือขออนุญาต)', 'Restaurant (notification or license)'), 'needs_info', L('ต้องระบุเพิ่ม', 'More info needed')],
      ['row', L('สถานประกอบการเพื่อสุขภาพ', 'Health establishment'), 'required', L('ต้องขอ', 'Required')],
      ['row', L('รายงานสิ่งแวดล้อม (EIA)', 'Environmental report (EIA)'), 'needs_info', L('ต้องระบุเพิ่ม', 'More info needed')],
      ['p', L('ยังไม่ทราบพื้นที่ใช้สอยรวม จึงยังสรุปข้อกำหนดด้านสิ่งแวดล้อมไม่ได้ [S5]', 'The total usable area is unknown, so the environmental requirement cannot be decided yet [S5]')],
      ['btn', L('เข้าสู่ระบบเพื่อยื่นคำขอ', 'Sign in to apply')]],
    desc: L('ทุกรายการบอกสถานะ เหตุผล หน่วยงาน และแหล่งอ้างอิง ข้อที่ยังไม่ทราบแสดงแยกเป็น “ต้องระบุเพิ่ม” ไม่ถูกตัดทิ้งเป็น “ไม่ต้องขอ”', 'Every item shows its status, reason, agency and source. Unknowns are listed separately as “More info needed”, never dropped as “Not required”.'),
    io: [[L('ผู้ใช้กด', 'User presses'), L('“เข้าสู่ระบบเพื่อยื่นคำขอ”', '“Sign in to apply”')], [L('ระบบทำ', 'System does'), L('แสดงผลจากกฎรุ่น 2026-12 พร้อมรหัสแหล่งอ้างอิง', 'Shows results from rule version 2026-12 with source IDs')], [L('ไปที่', 'Goes to'), L('A04 ยืนยันตัวตน', 'A04 Identity check')]],
    next: [[L('เข้าสู่ระบบเพื่อยื่น', 'Sign in to file'), 'A04'], [L('แก้คำตอบ', 'Edit answers'), 'A02']], ref: 'FR-01 · T01–T03' },

  { id: 'A04', group: 'applicant', title: L('ยืนยันตัวตน (แนวคิด)', 'Identity check (concept)'), step: 8, ui: [
      ['bar', L('เข้าสู่ระบบ', 'Sign in')],
      ['note', L('จำลอง — ไม่มีการเชื่อมต่อ Digital ID จริง', 'Simulated — no real Digital ID connection')],
      ['h', L('ยืนยันตัวตนก่อนยื่นคำขอ', 'Verify your identity before applying')],
      ['p', L('ระบบจริงจะส่งต่อไปยังผู้ให้บริการยืนยันตัวตนที่ได้รับอนุญาต และขอเฉพาะข้อมูลที่จำเป็น', 'A real system hands over to an approved identity provider and asks only for the data it needs')],
      ['list', [L('ชื่อผู้ยื่นและนิติบุคคลที่ผูกไว้', 'Applicant name and linked legal entity'), L('สิทธิ์ผู้รับมอบอำนาจ (ถ้ามี)', 'Proxy rights (if any)'), L('ไม่ขอ OTP ซ้ำทุกหน้า', 'No OTP on every page')]],
      ['btn', L('ดำเนินการต่อด้วยบัญชีทดลอง', 'Continue with a test account')],
      ['btn', L('กลับไปดูผลประเมิน', 'Back to results'), 'secondary']],
    desc: L('อธิบายว่าทำไมต้องยืนยันตัวตนตอนนี้ และข้อมูลใดจะถูกใช้ ต้นแบบไม่รับเลขบัตรประชาชน รหัสผ่าน หรือ OTP จริง', 'Explains why identity is needed now and which data is used. The prototype takes no real ID number, password or OTP.'),
    io: [[L('ผู้ใช้กด', 'User presses'), L('“ดำเนินการต่อด้วยบัญชีทดลอง”', '“Continue with a test account”')], [L('ระบบทำ', 'System does'), L('สร้าง session จำลอง ไม่เก็บ token ในเครื่อง', 'Creates a simulated session; stores no token on the device')], [L('ไปที่', 'Goes to'), L('A05 แฟ้มกิจการ', 'A05 Business file')]],
    next: [[L('ดำเนินการต่อ', 'Continue'), 'A05'], [L('กลับ', 'Back'), 'A03']], ref: 'NFR-01' },

  { id: 'A05', group: 'applicant', title: L('แฟ้มกิจการและรายการเอกสาร', 'Business file and document list'), step: 12, ui: [
      ['bar', 'HTL-DEMO-0001'],
      ['h', L('เอกสารที่ต้องเตรียม', 'Documents to prepare')],
      ['row', L('แผนผังอาคารและการใช้พื้นที่', 'Building plan and space use'), 'good', L('แนบแล้ว', 'Attached')],
      ['row', L('หลักฐานการใช้อาคาร', 'Building use evidence'), 'warn', L('ใช้ซ้ำได้ 3 คำขอ', 'Reused in 3 applications')],
      ['row', L('หลักฐานผู้ดำเนินการสปา', 'Spa manager evidence'), 'bad', L('ยังขาด', 'Missing')],
      ['row', L('หนังสือมอบอำนาจ', 'Power of attorney'), 'neutral', L('ไม่เกี่ยวข้อง', 'Not applicable')],
      ['alert', 'warn', L('ไฟล์ตัวอย่างเท่านั้น ห้ามอัปโหลดเอกสารจริง', 'Sample files only; never upload real documents')],
      ['btn', L('ตรวจสอบก่อนส่ง', 'Review before sending')]],
    desc: L('เอกสารชิ้นเดียวใช้ซ้ำกับหลายคำขอได้ บอกชัดว่าชิ้นไหนขาดและทำไม รายการที่ไม่เกี่ยวข้องถูกปิดพร้อมเหตุผล', 'One document can serve several applications. It is clear which item is missing and why, and irrelevant items are closed with a reason.'),
    io: [[L('ผู้ใช้กด', 'User presses'), L('“ตรวจสอบก่อนส่ง”', '“Review before sending”')], [L('ระบบทำ', 'System does'), L('ตรวจชนิดไฟล์ ขนาด และรายการบังคับ', 'Checks file type, size and required items')], [L('สถานะ', 'Status'), L('ขาดเอกสารบังคับ → ส่งจริงไม่ได้ ชี้รายการที่ขาด', 'Required document missing → cannot send; points to the missing item')], [L('ไปที่', 'Goes to'), L('A06 ตรวจสอบก่อนส่ง', 'A06 Review')]],
    next: [[L('ตรวจสอบก่อนส่ง', 'Review before sending'), 'A06']], ref: 'FR-03 · T07' },

  { id: 'A06', group: 'applicant', title: L('ตรวจสอบก่อนส่งและใบรับ', 'Review and receipt'), step: 16, ui: [
      ['bar', L('ตรวจสอบก่อนส่งคำขอ', 'Review before submitting')],
      ['p', L('ระบบจะส่งเฉพาะข้อมูลที่จำเป็นให้หน่วยงานที่รับผิดชอบ (แนวคิดระบบ)', 'The system sends only the data each responsible agency needs (system concept)')],
      ['table', [[L('คำขอ', 'Applications'), L('3 รายการ', '3')], [L('เอกสาร', 'Documents'), L('6 ชิ้น', '6')], [L('หน่วยงาน', 'Agencies'), L('โรงแรม · ท้องถิ่น · สบส.', 'Hotel · local · HSS')]]],
      ['btn', L('ยืนยันส่งคำขอ', 'Confirm and submit')],
      ['alert', 'good', L('รับคำขอแล้ว · เลขอ้างอิง RCV-DEMO-0042 · ส่งซ้ำได้คำขอเดิม', 'Application received · reference RCV-DEMO-0042 · resending returns the same application')]],
    desc: L('สรุปสิ่งที่จะถูกส่งก่อนยืนยัน หลังส่งได้เลขอ้างอิงสำหรับติดต่อเจ้าหน้าที่ ถ้ากดซ้ำหรือเครือข่ายขัดข้อง ระบบไม่สร้างคำขอใหม่', 'Summarizes what will be sent before confirming. After sending there is a reference for contacting officers; a double press or a network failure creates no new application.'),
    io: [[L('ผู้ใช้กด', 'User presses'), L('“ยืนยันส่งคำขอ”', '“Confirm and submit”')], [L('ระบบทำ', 'System does'), L('บันทึกด้วยคีย์ป้องกันส่งซ้ำ แล้วส่งต่อหน่วยงาน', 'Saves with an idempotency key, then forwards to the agencies')], [L('สถานะ', 'Status'), L('SUBMITTED · ยื่นคำขอแล้ว', 'SUBMITTED · submitted')], [L('ไปที่', 'Goes to'), L('A07 แดชบอร์ด', 'A07 Dashboard')]],
    next: [[L('ไปที่แดชบอร์ด', 'Go to dashboard'), 'A07'], [L('กลับไปแก้ไข', 'Go back and edit'), 'A05']], ref: 'FR-04 · T08' },

  { id: 'A07', group: 'applicant', title: L('แดชบอร์ดโครงการ', 'Project dashboard'), step: 19, ui: [
      ['bar', L('HTL-DEMO-0001 · ข้อมูลจำลอง', 'HTL-DEMO-0001 · simulated data')],
      ['p', L('ครบเงื่อนไข 1 จาก 3 คำขอ', '1 of 3 applications complete')],
      ['row', L('โรงแรม · นายทะเบียน', 'Hotel · registrar'), 'info', L('กำลังพิจารณา', 'Under review')],
      ['row', L('ห้องอาหาร · ท้องถิ่น', 'Restaurant · local'), 'good', L('ออกเอกสารแล้ว*', 'Document issued*')],
      ['row', L('สปา · สบส.', 'Spa · HSS'), 'warn', L('ต้องแก้ไขข้อมูล', 'Correction required')],
      ['row', L('อาคารและ EIA', 'Building and EIA'), 'warn', L('รอข้อมูลเพิ่ม', 'More info needed')],
      ['p', L('* เอกสารตัวอย่าง ไม่มีผลทางกฎหมาย', '* Sample document, no legal effect')],
      ['btn', L('แก้ไขเอกสารสปา', 'Fix spa document')]],
    desc: L('แต่ละคำขอมีสถานะของตัวเอง พร้อมหน่วยงาน อัปเดตล่าสุด และขั้นต่อไป สถานะใช้ทั้งคำ สัญลักษณ์ และสี', 'Each application has its own status, agency, last update and next step. Statuses use words, symbols and color together.'),
    io: [[L('ผู้ใช้กด', 'User presses'), L('“แก้ไขเอกสารสปา”', '“Fix spa document”')], [L('ระบบทำ', 'System does'), L('อ่านสถานะล่าสุดจากหน่วยงาน (จำลอง)', 'Reads the latest status from the agencies (simulated)')], [L('ไปที่', 'Goes to'), L('A08 ขอแก้ไข · A09 นัดตรวจ · A10 ผลพิจารณา', 'A08 Correction · A09 Inspection · A10 Decision')]],
    next: [[L('แก้ไขเอกสารสปา', 'Fix spa document'), 'A08'], [L('ดูนัดตรวจ', 'See inspection'), 'A09'], [L('ดูผลพิจารณา', 'See decision'), 'A10']], ref: 'FR-07' },

  { id: 'A08', group: 'applicant', title: L('ขอแก้ไขและส่งกลับ', 'Correction and resubmission'), step: 21, ui: [
      ['bar', L('สปา · ต้องแก้ไขข้อมูล', 'Spa · Correction required')],
      ['alert', 'warn', L('ต้องแก้ไขเอกสาร: กรุณาตรวจหลักฐานใบอนุญาตผู้ดำเนินการสปาและส่งเอกสารเพิ่มเติม', 'Document correction needed: please check the spa manager license evidence and send more documents')],
      ['table', [[L('เหตุผล', 'Reason'), L('หลักฐานหมดอายุ', 'Evidence expired')], [L('ผู้ขอ', 'Requested by'), L('เจ้าหน้าที่ สบส. (จำลอง)', 'HSS officer (simulated)')], [L('กำหนดส่ง', 'Due'), L('ตามที่หน่วยงานแจ้ง', 'As the agency states')]]],
      ['field', L('หลักฐานผู้ดำเนินการ', 'Manager evidence'), L('ไฟล์ตัวอย่าง.pdf', 'sample-file.pdf'), 'ok'],
      ['btn', L('ส่งเอกสารแก้ไข', 'Send corrected document')],
      ['btn', L('ดูเหตุผลทั้งหมด', 'See all reasons'), 'secondary']],
    desc: L('แก้เฉพาะรายการที่ถูกขอ ไม่ต้องยื่นใหม่ทั้งชุด ประวัติฉบับเดิมยังอยู่ และเจ้าหน้าที่เห็นว่าแก้อะไร', 'Fix only the requested item, without refiling everything. The earlier version’s history stays, and the officer sees what changed.'),
    io: [[L('ผู้ใช้กด', 'User presses'), L('“ส่งเอกสารแก้ไข”', '“Send corrected document”')], [L('ระบบทำ', 'System does'), L('ตรวจเวอร์ชันล่าสุด (optimistic locking) แล้วส่งกลับคำขอเดิม', 'Checks the latest version (optimistic locking), then returns it to the same application')], [L('สถานะ', 'Status'), 'ACTION_REQUIRED → UNDER_REVIEW'], [L('ไปที่', 'Goes to'), L('A07 แดชบอร์ด', 'A07 Dashboard')]],
    next: [[L('ส่งเอกสารแก้ไข', 'Send corrected document'), 'A07']], ref: 'FR-06 · T13' },

  { id: 'A09', group: 'applicant', title: L('นัดตรวจสถานที่', 'Site inspection'), step: 22, ui: [
      ['bar', L('นัดตรวจ · โรงแรม', 'Inspection · hotel')],
      ['h', L('เลือกช่วงเวลาตรวจ', 'Choose an inspection slot')],
      ['choice', L('ช่วงที่สะดวก', 'Preferred time'), [L('ช่วงเช้า', 'Morning'), L('ช่วงบ่าย', 'Afternoon'), L('ขอเลื่อน', 'Reschedule')], 1],
      ['p', L('เจ้าหน้าที่จะยืนยันวันเวลาอีกครั้ง ต้นแบบไม่ระบุวันจริง', 'The officer confirms the date and time; the prototype gives no real date')],
      ['list', [L('เตรียมแผนผังอาคารฉบับล่าสุด', 'Have the latest building plan ready'), L('ผู้ประสานงานหน้างาน 1 คน', 'One on-site coordinator')]],
      ['btn', L('ยืนยันช่วงเวลา', 'Confirm slot')],
      ['btn', L('ขอเลื่อนนัด', 'Ask to reschedule'), 'secondary']],
    desc: L('ผู้ยื่นเลือกช่วงเวลาหรือขอเลื่อนได้ในหน้าเดียว รายการเตรียมตัวลดการตรวจซ้ำ', 'The applicant picks a slot or asks to reschedule on one screen. A preparation list reduces repeat inspections.'),
    io: [[L('ผู้ใช้กด', 'User presses'), L('“ยืนยันช่วงเวลา”', '“Confirm slot”')], [L('ระบบทำ', 'System does'), L('ส่งคำขอนัดให้หน่วยงานยืนยัน', 'Sends the booking request for the agency to confirm')], [L('สถานะ', 'Status'), L('INSPECTION_SCHEDULED · นัดตรวจแล้ว', 'INSPECTION_SCHEDULED · inspection booked')], [L('ไปที่', 'Goes to'), L('A07 แดชบอร์ด', 'A07 Dashboard')]],
    next: [[L('ยืนยันช่วงเวลา', 'Confirm slot'), 'A07']], ref: 'FR-07' },

  { id: 'A10', group: 'applicant', title: L('ผลพิจารณาและค่าธรรมเนียม', 'Decision and fee'), step: 26, ui: [
      ['bar', L('โรงแรม · ผลพิจารณา', 'Hotel · decision')],
      ['row', L('ผลพิจารณา', 'Decision'), 'info', L('อนุมัติแล้ว', 'Approved')],
      ['row', L('ค่าธรรมเนียม', 'Fee'), 'warn', L('รอยืนยันการชำระ', 'Awaiting payment confirmation')],
      ['alert', 'warn', L('“อนุมัติแล้ว” ยังไม่ใช่ “ออกใบอนุญาตแล้ว” — ต้องยืนยันการชำระก่อน', '“Approved” is not yet “License issued” — payment must be confirmed first')],
      ['p', L('จำนวนเงินและช่องทางชำระตามที่หน่วยงานแจ้ง ต้นแบบไม่มี QR หรือเลขบัญชีจริง', 'The amount and payment channel come from the agency; the prototype has no real QR code or account number')],
      ['btn', L('ดูวิธีชำระ (จำลอง)', 'How to pay (simulated)')],
      ['btn', L('ดูเหตุผลกรณีไม่อนุญาต', 'See refusal reasons'), 'secondary']],
    desc: L('แยกผลอนุมัติออกจากการออกเอกสาร ผลชำระที่ยังไม่ยืนยันไม่เท่ากับชำระแล้ว กรณีไม่อนุญาตแสดงเหตุผลและช่องทางดำเนินการต่อ', 'Approval is kept apart from issuing. An unconfirmed payment is not “paid”. A refusal shows the reasons and a way to proceed.'),
    io: [[L('ระบบทำ', 'System does'), L('กระทบยอดผลชำระจำลองก่อนออกเอกสาร', 'Reconciles the simulated payment before issuing')], [L('สถานะ', 'Status'), 'APPROVED → PAYMENT_REQUIRED → PAYMENT_REVIEW → PAID → ISSUED'], [L('ไปที่', 'Goes to'), L('A11 เอกสารตัวอย่าง', 'A11 Sample document')]],
    next: [[L('ชำระแล้ว (จำลอง)', 'Paid (simulated)'), 'A11'], [L('กลับแดชบอร์ด', 'Back to dashboard'), 'A07']], ref: 'FR-08 · T16' },

  { id: 'A11', group: 'applicant', title: L('เอกสารตัวอย่างและการต่ออายุ', 'Sample document and renewal'), step: 28, ui: [
      ['bar', L('เอกสารและวันหมดอายุ', 'Documents and expiry')],
      ['doc', L('หนังสือรับรองตัวอย่าง', 'Sample certificate'), [[L('เลขตัวอย่าง', 'Sample number'), 'LIC-SAMPLE-H01'], [L('กิจการ', 'Business'), 'HTL-DEMO-0001'], [L('สถานะ', 'Status'), L('ออกใบอนุญาตแล้ว (จำลอง)', 'License issued (simulated)')]]],
      ['row', L('แจ้งเตือนต่ออายุ', 'Renewal reminder'), 'info', L('ล่วงหน้าตามที่หน่วยงานกำหนด', 'In advance, as the agency sets')],
      ['btn', L('ตั้งการแจ้งเตือน', 'Set reminder')]],
    desc: L('เอกสารตัวอย่างมีลายน้ำ ไม่มีตรา ลายเซ็น หรือ QR จริง ระบบติดตามวันหมดอายุและเงื่อนไขที่ค้าง', 'The sample document is watermarked, with no real seal, signature or QR code. The system tracks expiry and outstanding conditions.'),
    io: [[L('ระบบทำ', 'System does'), L('บันทึก license.issued และตั้งงานติดตามวันหมดอายุ', 'Logs license.issued and schedules an expiry tracking job')], [L('สถานะ', 'Status'), L('ISSUED → EXPIRED เมื่อพ้นกำหนด', 'ISSUED → EXPIRED once past due')], [L('ไปที่', 'Goes to'), L('A07 แดชบอร์ด', 'A07 Dashboard')]],
    next: [[L('กลับแดชบอร์ด', 'Back to dashboard'), 'A07']], ref: 'FR-09 · T17' },

  { id: 'O01', group: 'officer', title: L('คิวงานเจ้าหน้าที่', 'Officer work queue'), step: 18, wide: true, ui: [
      ['bar', L('คิวงาน · สบส. (บทบาทสาธิต)', 'Work queue · HSS (demo role)')],
      ['choice', L('หน่วยงาน', 'Agencies'), [L('ทั้งหมด', 'All'), L('สบส.', 'HSS'), L('ท้องถิ่น', 'Local')], 1],
      ['row', L('APP-S01 · สปาเพื่อสุขภาพ', 'APP-S01 · health spa'), 'info', L('กำลังพิจารณา', 'Under review')],
      ['row', L('APP-S07 · สปา (ข้อมูลจำลอง)', 'APP-S07 · spa (simulated data)'), 'warn', L('รอเอกสาร', 'Awaiting documents')],
      ['row', L('PRE-B01 · อาคารและ EIA', 'PRE-B01 · building and EIA'), 'warn', L('รอข้อมูลเพิ่ม', 'More info needed')],
      ['btn', L('เปิดคำขอ APP-S01', 'Open APP-S01')]],
    desc: L('เห็นเฉพาะคำขอในหน่วยงานของตน กรองตามสถานะและอายุเคส สิทธิ์ตรวจที่เซิร์ฟเวอร์ ไม่ใช่แค่ซ่อนปุ่ม', 'Officers see only their agency’s applications, filtered by status and case age. Permissions are checked on the server, not just by hiding buttons.'),
    io: [[L('เจ้าหน้าที่กด', 'Officer presses'), L('“เปิดคำขอ APP-S01”', '“Open APP-S01”')], [L('ระบบทำ', 'System does'), L('ตรวจสิทธิ์ตามหน่วยงานและบทบาท', 'Checks permissions by agency and role')], [L('ไปที่', 'Goes to'), L('O02 ตรวจเอกสาร', 'O02 Document review')]],
    next: [[L('เปิดคำขอ', 'Open application'), 'O02']], ref: 'NFR-01' },

  { id: 'O02', group: 'officer', title: L('ตรวจเอกสารและขอแก้ไข', 'Document review and correction request'), step: 20, wide: true, ui: [
      ['bar', L('APP-S01 · ตรวจเอกสาร', 'APP-S01 · document review')],
      ['table', [[L('แผนผังสถานที่', 'Site plan'), L('ผ่าน · ฉบับที่ 1', 'Passed · version 1')], [L('หลักฐานผู้ดำเนินการ', 'Manager evidence'), L('หมดอายุ', 'Expired')], [L('ขนาดไฟล์', 'File size'), L('ตรวจแล้ว · สแกนแล้ว', 'Checked · scanned')]]],
      ['field', L('เหตุผลที่ขอแก้ (จำเป็น)', 'Reason for the fix (required)'), L('หลักฐานผู้ดำเนินการหมดอายุ', 'Manager evidence expired'), 'ok'],
      ['btn', L('ขอข้อมูลเพิ่ม', 'Request more information')],
      ['btn', L('บันทึกว่าครบถ้วน', 'Mark complete'), 'secondary']],
    desc: L('เห็น metadata ของเอกสาร ไม่ต้องดาวน์โหลดทุกไฟล์ การขอแก้ต้องมีเหตุผลและรายการ ผู้ยื่นจึงแก้ได้ตรงจุด', 'Officers see document metadata without downloading every file. A correction request needs a reason and the items, so applicants can fix exactly what is needed.'),
    io: [[L('เจ้าหน้าที่กด', 'Officer presses'), L('“ขอข้อมูลเพิ่ม”', '“Request more information”')], [L('ระบบทำ', 'System does'), L('บันทึกเหตุผลใน audit และแจ้งผู้ยื่นโดยไม่ใส่ข้อมูลส่วนบุคคลในข้อความ', 'Records the reason in the audit log and notifies the applicant with no personal data in the message')], [L('สถานะ', 'Status'), 'UNDER_REVIEW → ACTION_REQUIRED'], [L('ไปที่', 'Goes to'), L('O03 ผลตรวจ', 'O03 Inspection result')]],
    next: [[L('ขอข้อมูลเพิ่ม', 'Request more information'), 'A08'], [L('ไปบันทึกผลตรวจ', 'Record inspection result'), 'O03']], ref: 'FR-06 · T13' },

  { id: 'O03', group: 'officer', title: L('ผลตรวจและการพิจารณา', 'Inspection and decision'), step: 24, wide: true, ui: [
      ['bar', L('APP-H01 · ผลตรวจสถานที่', 'APP-H01 · site inspection result')],
      ['row', L('ผลตรวจหน้างาน', 'On-site result'), 'good', L('ผ่าน', 'Passed')],
      ['row', L('เงื่อนไขอาคาร', 'Building condition'), 'warn', L('รอเงื่อนไขก่อนหน้า', 'Waiting on a prior condition')],
      ['alert', 'warn', L('อนุมัติไม่ได้: เงื่อนไขอาคารยังไม่ผ่าน สถานะจะเป็น “รอเงื่อนไขก่อนหน้า”', 'Cannot approve: the building condition is not met, so the status becomes “Waiting on a prior condition”')],
      ['field', L('เหตุผลกรณีไม่อนุญาต (จำเป็น)', 'Reason for refusal (required)'), '', 'neutral'],
      ['btn', L('อนุมัติ', 'Approve')],
      ['btn', L('ไม่อนุญาต', 'Refuse'), 'danger']],
    desc: L('ระบบตรวจเงื่อนไขก่อนอนุมัติ ถ้าเงื่อนไขค้างจะเปลี่ยนเป็น BLOCKED แทน การไม่อนุญาตต้องมีเหตุผลเสมอ', 'The system checks conditions before approval; with conditions outstanding it moves to BLOCKED instead. A refusal always needs a reason.'),
    io: [[L('เจ้าหน้าที่กด', 'Officer presses'), L('“อนุมัติ” หรือ “ไม่อนุญาต”', '“Approve” or “Refuse”')], [L('ระบบทำ', 'System does'), L('ตรวจกฎการเปลี่ยนสถานะฝั่งเซิร์ฟเวอร์', 'Checks status transition rules on the server')], [L('สถานะ', 'Status'), 'APPROVED · REJECTED · BLOCKED'], [L('ไปที่', 'Goes to'), L('O04 ประวัติ', 'O04 History')]],
    next: [[L('ดูประวัติ', 'See history'), 'O04'], [L('ผู้ยื่นเห็นผล', 'Applicant sees the result'), 'A10']], ref: 'FR-05 · T14' },

  { id: 'O04', group: 'officer', title: L('ประวัติและภาระงาน', 'History and workload'), step: 27, wide: true, ui: [
      ['bar', L('Audit และภาระงาน', 'Audit and workload')],
      ['list', [L('#5 ระบบ · APP-H01 · อนุมัติไม่ได้ → รอเงื่อนไขก่อนหน้า', '#5 System · APP-H01 · cannot approve → waiting on a prior condition'), L('#4 เจ้าหน้าที่ · APP-S01 · ขอข้อมูลเพิ่ม', '#4 Officer · APP-S01 · request more information'), L('#3 ผู้ยื่น · APP-S01 · ส่งเอกสารแก้ไข', '#3 Applicant · APP-S01 · send corrected document')]],
      ['table', [[L('เคสในคิว', 'Cases in queue'), L('ตัวอย่าง', 'Sample')], [L('อายุเคสเฉลี่ย', 'Average case age'), L('วัดจาก baseline จริง', 'Measured from a real baseline')], [L('ส่งซ้ำซ้อน', 'Duplicate submissions'), L('ตรวจจับได้', 'Detected')]]],
      ['note', L('ตัวเลขเป็นช่องว่างให้วัดจริง ไม่ใช่ผลที่เกิดขึ้นแล้ว', 'Figures are placeholders to measure for real, not results already achieved')]],
    desc: L('ทุกการเปลี่ยนสถานะมีผู้ทำ เวลา และเหตุผล แดชบอร์ดภาระงานแสดงช่องที่ต้องวัดจากข้อมูลจริง ไม่ใส่ตัวเลขสมมติ', 'Every status change has an actor, a time and a reason. The workload dashboard shows slots to measure from real data, with no invented figures.'),
    io: [[L('ระบบทำ', 'System does'), L('อ่าน audit events แบบเพิ่มอย่างเดียว', 'Reads append-only audit events')], [L('ใช้เพื่อ', 'Used to'), L('ทบทวนสิทธิ์ หาคอขวด และตอบข้อร้องเรียน', 'Review access, find bottlenecks and answer complaints')]],
    next: [[L('กลับคิวงาน', 'Back to queue'), 'O01']], ref: 'NFR-03' },
];

export const byId = Object.fromEntries(screens.map(s => [s.id, s]));

const esc = t => String(t).replace(/[&<>"]/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c]));
const TONE = { required: 'info', needs_info: 'warn' };
const SYMBOL = { good: '✓', bad: '✕', warn: '!', info: 'i', neutral: '•' };

function chip(tone, text) {
  const t = TONE[tone] || tone;
  return `<span class="ui-chip ${t}"><b aria-hidden="true">${SYMBOL[t] || '•'}</b>${esc(text)}</span>`;
}

function block([type, a, b, c, d]) {
  switch (type) {
    case 'bar': return `<div class="ui-bar">${esc(a)}</div>`;
    case 'note': return `<p class="ui-note">${esc(a)}</p>`;
    case 'h': return `<p class="ui-h">${esc(a)}</p>`;
    case 'p': return `<p class="ui-p">${esc(a)}</p>`;
    case 'steps': return `<div class="ui-steps" aria-label="${L(`ขั้น ${a} จาก ${b}`, `Step ${a} of ${b}`)}">${Array.from({ length: b }, (_, i) => `<i class="${i < a ? 'on' : ''}"></i>`).join('')}<small>${L(`ขั้น ${a} จาก ${b}`, `Step ${a} of ${b}`)}</small></div>`;
    case 'field': return `<div class="ui-field ${c || ''}"><span>${esc(a)}</span><em>${esc(b || ' ')}</em>${d ? `<small>${esc(d)}</small>` : ''}</div>`;
    case 'choice': return `<div class="ui-choice"><span>${esc(a)}</span><div>${b.map((o, i) => `<em class="${i === c ? 'on' : ''}">${esc(o)}</em>`).join('')}</div></div>`;
    case 'row': return `<div class="ui-row"><span>${esc(a)}</span>${chip(b, c)}</div>`;
    case 'chip': return chip(a, b);
    case 'alert': return `<p class="ui-alert ${TONE[a] || a}">${esc(b)}</p>`;
    case 'btn': return `<span class="ui-btn ${b || ''}">${esc(a)}</span>`;
    case 'list': return `<ul class="ui-list">${a.map(x => `<li>${esc(x)}</li>`).join('')}</ul>`;
    case 'table': return `<dl class="ui-table">${a.map(([k, v]) => `<div><dt>${esc(k)}</dt><dd>${esc(v)}</dd></div>`).join('')}</dl>`;
    case 'doc': return `<div class="ui-doc"><p class="ui-h">${esc(a)}</p><dl>${b.map(([k, v]) => `<div><dt>${esc(k)}</dt><dd>${esc(v)}</dd></div>`).join('')}</dl><span class="ui-mark">${L('ตัวอย่าง — ไม่มีผลทางกฎหมาย', 'Sample — no legal effect')}</span></div>`;
    default: return '';
  }
}

// Returns the HTML of one screen frame. The frame is decorative for screen readers:
// the description and the input/output list next to it carry the same information.
export function frameHTML(screen) {
  return `<div class="ui-frame ${screen.wide ? 'wide' : ''}" aria-hidden="true"><div class="ui-id">${screen.id}</div>${screen.ui.map(block).join('')}</div>`;
}
