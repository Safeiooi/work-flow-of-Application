import { isEn } from './assets/i18n.js';

const levelNotesTh = {
  beginner: 'มุมมองผู้ประกอบการ: เห็นอะไรบนหน้าจอ และต้องทำอะไรต่อ',
  intermediate: 'มุมมอง BA: เงื่อนไข ข้อกำหนด การทดสอบ และสถานะถัดไป',
  advanced: 'มุมมอง Developer: การเปลี่ยนสถานะ การตรวจสิทธิ์ และ audit',
};

const topicIntrosTh = {
  beginner: ["ลองตอบคำถามแบบประเมินเหมือนเจ้าของโรงแรม 60 ห้อง แล้วดูว่าระบบบอกอะไรบ้างก่อนต้องเข้าสู่ระบบ", "เมื่อจะยื่นจริง คุณยืนยันตัวตนครั้งเดียว กรอกข้อมูลกิจการครั้งเดียว แล้วระบบแยกเป็นเรื่องย่อยให้", "แนบเอกสาร ระบบบอกทันทีว่าขาดอะไร แก้เฉพาะชิ้นนั้น แล้วได้เลขรับคำขอ", "คำขอเดินทางถึงหน่วยงานที่ดูแล ถ้าต้องแก้อะไร คุณจะรู้ชัดว่าแก้อะไรและทำไม", "หน่วยงานนัดตรวจสถานที่และพิจารณา คุณเห็นทุกขั้นบนหน้าติดตาม", "หลังอนุมัติยังมีค่าธรรมเนียมและการออกเอกสาร ระบบเตือนคุณก่อนถึงวันต่ออายุ"],
  advanced: ["Rule engine แบบ deterministic อ่านกฎตามรุ่นและวันมีผล แยก unknown ออกจาก no และแนบ source ID ทุกผล", "Mock session ในต้นแบบ ระบบจริงใช้ OIDC + คุกกี้ HttpOnly · RBAC ฝั่งเซิร์ฟเวอร์ · Case 1:N Application", "ไฟล์ผ่าน allowlist, file signature และคิวสแกน · validation คืน error แบบมีโครงสร้าง · Idempotency-Key กันส่งซ้ำ", "Guard ตรวจ prerequisite ก่อน transition · adapter อ่าน outbox ส่งซ้ำและ dead-letter · optimistic locking ตอนบันทึกผล", "Inspection findings ผูกข้อกำหนด · transition APPROVED/REJECTED เฉพาะบทบาท approver และต้องมีเหตุผล", "FeeTransaction แยกจาก LicenseRecord · callback ต้องยืนยันก่อน PAID · scheduled job เตือนต่ออายุแบบ idempotent"],
};

// Event codes of the mock licensing system, shared across viewpoints.
const glossaryTh = {
  "project.viewed": "ผู้เข้าชมเปิดหน้าบริการสาธารณะ ระบบยังไม่สร้างคำขอหรือเก็บข้อมูลส่วนบุคคล",
  "assessment.started": "ผู้ใช้เริ่มแบบประเมิน คำตอบยังอยู่ในหน้าเว็บเท่านั้น",
  "assessment.rooms": "จำนวนห้องผ่านการตรวจรูปแบบ ใช้เป็นข้อมูลเข้าในการประเมินประเภทโรงแรมและ EIA",
  "assessment.services": "บริการที่เลือกเปิดคำถามเงื่อนไขเพิ่ม และล้างค่าของคำถามที่ถูกซ่อน",
  "assessment.area": "ข้อมูลพื้นที่ที่ไม่ทราบถูกเก็บเป็น unknown เพื่อให้ผลขึ้น “ต้องระบุข้อมูลเพิ่ม” แทนการเดา",
  "rules.evaluated": "กฎคัดกรองคืนผลพร้อมเหตุผล แหล่งอ้างอิง และรุ่นของกฎที่ใช้",
  "checklist.shown": "ระบบแสดง checklist เบื้องต้นจากผลประเมิน พร้อมแหล่งอ้างอิงและวันที่ทบทวน",
  "session.created": "การยืนยันตัวตนจำลองเพื่อผูกคำขอกับผู้ยื่น ไม่ใช้ข้อมูลประจำตัวจริง",
  "profile.drafted": "แฟ้มกิจการถูกสร้างเป็นแบบร่าง ข้อมูลที่กรอกใช้ซ้ำได้ในคำขอย่อยทุกเรื่อง",
  "applicant.authorized": "การตรวจสิทธิ์ว่าผู้ยื่นทำแทนกิจการได้ หากไม่ครบให้ขอเอกสารเพิ่ม",
  "applications.created": "ระบบสร้างคำขอย่อยหนึ่งรายการต่อใบอนุญาต แต่ละรายการมีสถานะแยกกัน",
  "document.uploaded": "การรับไฟล์หลักฐานจำลอง ไฟล์ต้องผ่านการตรวจชนิดและสแกนก่อนใช้",
  "validation.failed": "การตรวจพบว่าเอกสารบังคับยังขาด ระบบไม่ส่งคำขอและชี้รายการที่ต้องแก้",
  "item.corrected": "การแก้เฉพาะรายการที่ขาด ประวัติเอกสารเดิมยังอยู่",
  "consent.reviewed": "การทบทวนข้อมูลและประกาศการใช้ข้อมูลก่อนยืนยันส่ง",
  "application.submitted": "การส่งคำขอที่ได้เลขรับคงที่ การส่งซ้ำด้วยคีย์เดิมไม่สร้างคำขอใหม่",
  "prerequisite.checked": "การตรวจเงื่อนไขก่อนหน้า หากยังไม่ผ่าน คำขอที่พึ่งพาจะหยุดรอโดยไม่ข้ามขั้น",
  "application.routed": "การส่งคำขอถึงหน่วยงานผ่านตัวเชื่อมจำลอง พร้อมการส่งซ้ำและการกระทบยอด",
  "review.started": "เจ้าหน้าที่เริ่มตรวจคำขอจากคิวงานของหน่วยงาน การเปิดดูถูกบันทึก",
  "correction.requested": "เจ้าหน้าที่ขอแก้เฉพาะรายการพร้อมเหตุผล ผู้ยื่นเห็นสิ่งที่ต้องทำต่อ",
  "correction.resubmitted": "ผู้ยื่นส่งรายการที่แก้กลับเข้าคำขอเดิม และเจ้าหน้าที่ตรวจซ้ำ",
  "inspection.scheduled": "การนัดตรวจสถานที่ พร้อมรายละเอียดและการขอเลื่อนตามสิทธิ์",
  "inspection.recorded": "การบันทึกผลตรวจสถานที่ ข้อแก้ไขทุกข้อผูกกับข้อกำหนด",
  "decision.made": "ผู้มีอำนาจตัดสินผล การอนุมัติแยกจากการออกใบอนุญาต",
  "fee.requested": "การแจ้งค่าธรรมเนียมเมื่อถึงขั้นที่กำหนด ต้นแบบไม่มีการชำระเงินจริง",
  "fee.reconciled": "การกระทบยอดผลชำระ สถานะชำระแล้วต้องมาจากการยืนยันเท่านั้น",
  "license.issued": "การออกเอกสารเมื่อครบเงื่อนไข ต้นแบบออกเฉพาะเอกสารตัวอย่างที่มีลายน้ำ",
  "renewal.tracked": "การติดตามวันหมดอายุและเงื่อนไขที่ค้าง พร้อมเตือนต่ออายุ"
};

const levelNotesEn = {
  beginner: 'Operator view: what is on screen, and what to do next',
  intermediate: 'BA view: conditions, requirements, tests and the next status',
  advanced: 'Developer view: status transitions, permission checks and audit',
};

const topicIntrosEn = {
  beginner: [
    'Answer the assessment as the owner of a 60-room hotel and see what the system tells you before you have to sign in.',
    'When you file for real, you verify your identity once and enter the business details once, and the system splits them into separate matters for you.',
    'Attach documents and the system tells you at once what is missing. Fix only that item, then get a receipt number.',
    'The application travels to the agency in charge. If anything needs fixing, you know exactly what and why.',
    'The agency books a site inspection and decides. You see every step on the tracking page.',
    'After approval there is still the fee and the document to issue. The system reminds you before renewal is due.'
  ],
  advanced: [
    'A deterministic rule engine reads rules by version and effective date, keeps unknown apart from no, and attaches a source ID to every result.',
    'Mock session in the prototype; a real system uses OIDC + HttpOnly cookies · server-side RBAC · Case 1:N Application.',
    'Files pass an allowlist, a file-signature check and a scan queue · validation returns structured errors · an Idempotency-Key prevents duplicate submissions.',
    'A guard checks prerequisites before each transition · the adapter reads the outbox with retries and a dead-letter queue · optimistic locking when results are saved.',
    'Inspection findings are tied to requirements · only the approver role can move to APPROVED/REJECTED, and a reason is required.',
    'FeeTransaction is separate from LicenseRecord · a callback must be verified before PAID · a scheduled job sends idempotent renewal reminders.'
  ],
};

const glossaryEn = {
  'project.viewed': 'A visitor opens the public service page. The system creates no application and stores no personal data.',
  'assessment.started': 'The user starts the assessment. The answers stay in the page only.',
  'assessment.rooms': 'The room count passes the format check and feeds the hotel type and EIA assessment.',
  'assessment.services': 'Chosen services open extra conditional questions, and values of hidden questions are cleared.',
  'assessment.area': 'An unknown area is stored as unknown, so the result says “More information needed” instead of guessing.',
  'rules.evaluated': 'The screening rules return results with reasons, sources and the rule version used.',
  'checklist.shown': 'The system shows an initial checklist from the assessment, with sources and the review date.',
  'session.created': 'A simulated identity check links the application to the applicant, using no real identity data.',
  'profile.drafted': 'The business file is created as a draft; what is entered can be reused in every sub-application.',
  'applicant.authorized': 'A check that the applicant may act for the business; if anything is missing, more documents are requested.',
  'applications.created': 'The system creates one sub-application per license, each with its own status.',
  'document.uploaded': 'A sample evidence file is received; files must pass a type check and a scan before use.',
  'validation.failed': 'A required document is found missing; the system does not send the application and points to what to fix.',
  'item.corrected': 'Only the missing item is fixed; the earlier document history stays.',
  'consent.reviewed': 'The data and the data use notice are reviewed before confirming submission.',
  'application.submitted': 'A submission with a stable receipt number; resending with the same key creates no new application.',
  'prerequisite.checked': 'Prior conditions are checked; if not met, dependent applications wait without skipping a step.',
  'application.routed': 'The application reaches the agency through a simulated connector, with retries and reconciliation.',
  'review.started': 'An officer starts reviewing from the agency work queue; every view is logged.',
  'correction.requested': 'The officer asks for item-level fixes with reasons; the applicant sees what to do next.',
  'correction.resubmitted': 'The applicant returns the fixed items to the same application, and the officer reviews again.',
  'inspection.scheduled': 'A site inspection is booked, with details and rescheduling where allowed.',
  'inspection.recorded': 'Site inspection results are recorded; every fix is tied to a requirement.',
  'decision.made': 'The authorized official decides; approval is separate from issuing the license.',
  'fee.requested': 'The fee is requested at the set step; the prototype takes no real payment.',
  'fee.reconciled': 'Payment results are reconciled; the paid status must come from confirmation only.',
  'license.issued': 'The document is issued once conditions are met; the prototype issues only watermarked sample documents.',
  'renewal.tracked': 'Expiry dates and outstanding conditions are tracked, with renewal reminders.'
};

export const levelNotes = isEn ? levelNotesEn : levelNotesTh;
export const topicIntros = isEn ? topicIntrosEn : topicIntrosTh;
export const glossary = isEn ? glossaryEn : glossaryTh;
