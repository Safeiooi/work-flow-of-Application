import { L } from './assets/i18n.js';
// input is what the receiver on the active route gets; output is what it produces or shows.
// Levels are reading viewpoints: beginner = ผู้ประกอบการ, intermediate = BA, advanced = Developer.
// All identifiers below are demo data for the case study, not real government records.
export const journey = [
  {
    topic: 1, from: L('ผู้ประกอบการ', 'Operator'), to: L('แบบประเมิน', 'Assessment'), title: L('ตอบแบบประเมินโดยยังไม่เข้าสู่ระบบ', 'Answer the assessment without signing in'),
    beginner: {
      explanation: L('คุณตอบคำถามสั้น ๆ เรื่องจำนวนห้อง ห้องอาหาร และสปา ข้อที่ยังไม่รู้ เช่น พื้นที่ใช้สอยรวม เลือก “ยังไม่ทราบ” ได้ ระบบยังไม่ขอชื่อหรือเลขบัตรประชาชน', 'You answer short questions about the number of rooms, the restaurant and the spa. Anything you do not know yet, such as the total usable floor area, can be marked “Unknown”. The system does not ask for your name or national ID number yet.'),
      input: L('ห้องพัก 60 ห้อง · มีห้องอาหาร · มีสปาเพื่อสุขภาพ', '60 rooms · has a restaurant · has a health spa'),
      output: L('รายการเบื้องต้น 3 กลุ่มกิจการ และข้อมูลที่ยังขาด', 'A first list for 3 business groups, and the details still missing'),
    },
    intermediate: {
      explanation: L('แบบประเมินถามเฉพาะข้อที่เปลี่ยนผลลัพธ์ ช่องที่ไม่รู้เก็บเป็น “ยังไม่ทราบ” ไม่แปลงเป็น 0 หรือ “ไม่ใช่” ตาม FR-01 และ FR-02', 'The assessment asks only questions that change the result. Unknown fields are stored as “Unknown”, never converted to 0 or “No”, per FR-01 and FR-02.'),
      input: 'roomCount=60 · hasFood=yes · foodAreaSqm=150\nspaType=health_spa · totalFloorAreaSqm=unknown',
      output: L('HOTEL ประเภท 2 เบื้องต้น · FOOD_NOTICE · SPA\nEIA ต้องระบุข้อมูลเพิ่ม', 'HOTEL provisional Type 2 · FOOD_NOTICE · SPA\nEIA more information needed'),
    },
    advanced: {
      explanation: L('Rule engine แบบ deterministic อ่านกฎตามเลขรุ่นและวันมีผล ทุกผลแนบเหตุผลและ source ID แบบประเมินสาธารณะไม่สร้าง session และไม่เก็บข้อมูลส่วนบุคคล', 'A deterministic rule engine reads rules by version number and effective date. Every result carries its reason and source ID. The public assessment creates no session and stores no personal data.'),
      input: L('POST /assessments (ไม่ต้องล็อกอิน)\n{"roomCount":60,"hasFood":"yes","foodAreaSqm":150,\n "spaType":"health_spa","totalFloorAreaSqm":null}', 'POST /assessments (no login)\n{"roomCount":60,"hasFood":"yes","foodAreaSqm":150,\n "spaType":"health_spa","totalFloorAreaSqm":null}'),
      output: 'ruleVersion R-2026-12 · results[]\nHOTEL=required [S1] · FOOD_NOTICE=required [S2]\nSPA=required [S3] · EIA=needs_info [S5]',
    },
  },
  {
    topic: 2, from: L('แบบประเมิน', 'Assessment'), to: L('ยืนยันตัวตน', 'Identity check'), title: L('ยืนยันตัวตนเมื่อจะยื่นคำขอ', 'Verify identity only when filing'),
    beginner: {
      explanation: L('เมื่อพร้อมยื่น ระบบจึงให้เข้าสู่ระบบด้วยบัญชีดิจิทัล ผลประเมินที่ทำไว้ถูกพาไปต่อ คุณไม่ต้องตอบคำถามใหม่', 'When you are ready to file, the system asks you to sign in with a digital account. Your assessment carries over, so you do not answer the questions again.'),
      input: L('กด “เริ่มยื่นคำขอ”', 'Press “Start application”'),
      output: L('เข้าสู่ระบบแล้ว · ผลประเมินถูกนำไปสร้างแบบร่าง', 'Signed in · the assessment becomes a draft'),
    },
    intermediate: {
      explanation: L('ยืนยันตัวตนเฉพาะจุดที่ต้องผูกคำขอกับผู้ยื่น ตรวจสิทธิ์ผู้ยื่นหรือผู้รับมอบอำนาจ ไม่ขอ OTP ซ้ำทุกหน้า และขอยืนยันเพิ่มเฉพาะธุรกรรมเสี่ยง', 'Identity is verified only where the application must be tied to the applicant. The system checks the rights of the applicant or an authorized representative, does not ask for an OTP on every page, and asks for extra confirmation only for risky transactions.'),
      input: L('ผลประเมิน A-0001 · ผู้ยื่น: นิติบุคคล (สมมติ)', 'Assessment A-0001 · applicant: a company (fictional)'),
      output: L('สิทธิ์ยื่นคำขอ · บทบาท applicant · ผู้รับมอบอำนาจต้องตรวจเพิ่ม', 'Right to file · role applicant · a representative needs extra checks'),
    },
    advanced: {
      explanation: L('ระบบจริงใช้ Digital ID หรือ SSO ที่ได้รับอนุญาต ฝั่งเซิร์ฟเวอร์ออก session cookie แบบ HttpOnly ไม่เก็บ token ใน localStorage ต้นแบบนี้ใช้ mock session เท่านั้น', 'A real system uses Digital ID or an approved SSO. The server issues an HttpOnly session cookie and never keeps tokens in localStorage. This prototype uses a mock session only.'),
      input: L('OIDC authorization code (ระบบจริง)\nต้นแบบ: role=applicant (mock)', 'OIDC authorization code (real system)\nPrototype: role=applicant (mock)'),
      output: L('session HttpOnly · scope case:create\nassessmentId A-0001 ผูกกับผู้ยื่น', 'session HttpOnly · scope case:create\nassessmentId A-0001 linked to the applicant'),
    },
  },
  {
    topic: 3, from: L('ยืนยันตัวตน', 'Identity check'), to: L('ระบบกลาง', 'Central hub'), title: L('สร้างแฟ้มกิจการและคำขอย่อย', 'Create the business file and sub-applications'),
    beginner: {
      explanation: L('ระบบสร้างแฟ้มโครงการ HTL-DEMO-0001 แล้วแยกเป็นคำขอย่อยตามหน่วยงาน คุณเห็นรายการเอกสารของแต่ละเรื่อง และใช้หลักฐานชุดเดิมซ้ำได้', 'The system creates project file HTL-DEMO-0001 and splits it into sub-applications by agency. You see the document list for each matter and can reuse the same evidence.'),
      input: L('ข้อมูลกิจการ + ผลประเมิน', 'Business details + assessment'),
      output: L('แฟ้มโครงการ 1 แฟ้ม · คำขอย่อย 3 เรื่อง · checklist เอกสาร', '1 project file · 3 sub-applications · document checklist'),
    },
    intermediate: {
      explanation: L('แฟ้มหนึ่งแฟ้มมีหลายคำขอย่อย สถานะของแฟ้มแยกจากสถานะคำขอย่อย checklist คำนวณจากเงื่อนไขของแต่ละเรื่อง ไม่ใช่รายการเดียวกันทุกเคส (FR-03)', 'One file holds several sub-applications, and the file status is separate from each sub-application status. The checklist is worked out from each matter’s conditions, not one list for every case (FR-03).'),
      input: 'Case HTL-DEMO-0001 · services: hotel, food, spa',
      output: L('APP-H01 · APP-F01 · APP-S01 = แบบร่าง (DRAFT)', 'APP-H01 · APP-F01 · APP-S01 = Draft (DRAFT)'),
    },
    advanced: {
      explanation: L('การใช้เอกสารซ้ำเป็นการอ้างอิงตามสิทธิ์ ไม่คัดลอกไฟล์ ไฟล์ต้องผ่าน allowlist ตรวจ MIME และ file signature แล้วเข้าคิวสแกนก่อนใช้ได้ ประวัติสถานะเป็นแบบ append-only', 'Reusing a document is a permitted reference, not a file copy. Files must pass an allowlist and MIME and file-signature checks, then a scan queue, before use. Status history is append-only.'),
      input: 'POST /cases/HTL-DEMO-0001/applications\nIdempotency-Key: K-0001',
      output: '201 Created · [APP-H01, APP-F01, APP-S01]\nstatus=DRAFT · history append-only',
    },
  },
  {
    topic: 4, from: L('ระบบกลาง', 'Central hub'), to: L('หน่วยงานผู้อนุญาต', 'Licensing agency'), title: L('ส่งคำขอย่อยถึงหน่วยงาน', 'Send sub-applications to agencies'),
    beginner: {
      explanation: L('เมื่อกดส่ง คุณได้เลขรับคำขอทันที ระบบส่งแต่ละเรื่องไปหน่วยงานที่รับผิดชอบ โรงแรมไปนายทะเบียน ห้องอาหารไปท้องถิ่น สปาไป สบส.', 'When you press send you get a receipt number at once. The system sends each matter to the agency responsible: the hotel to the registrar, the restaurant to the local authority, the spa to HSS.'),
      input: L('ยืนยัน “ส่งคำขอ”', 'Confirm “Submit”'),
      output: L('เลขรับคำขอ 3 เรื่อง · สถานะ “ส่งคำขอแล้ว”', '3 receipt numbers · status “Submitted”'),
    },
    intermediate: {
      explanation: L('ถ้าผลตรวจอาคารยังไม่ผ่าน คำขอที่พึ่งพาขึ้น “รอเงื่อนไขก่อนหน้า” ส่วนเรื่องที่ไม่พึ่งพาเดินต่อได้ ระบบส่งเฉพาะข้อมูลที่หน่วยงานนั้นต้องใช้ (FR-05)', 'If the building check has not passed, dependent applications show “Waiting on a prior condition” while independent ones carry on. The system sends only the data each agency needs (FR-05).'),
      input: L('APP-H01 · เงื่อนไขอาคาร = ผ่าน (จำลอง)', 'APP-H01 · building condition = passed (simulated)'),
      output: L('SUBMITTED → UNDER_REVIEW แยกตามหน่วยงาน', 'SUBMITTED → UNDER_REVIEW per agency'),
    },
    advanced: {
      explanation: L('Integration adapter แยกตามหน่วยงาน ส่งซ้ำด้วยรหัสธุรกรรมเดิมเมื่อเครือข่ายขาด ถ้าปลายทางยังไม่มี API ให้เจ้าหน้าที่รับเรื่องแบบ manual แล้วกระทบยอดสถานะ', 'An integration adapter per agency resends with the same transaction ID when the network drops. Where an agency has no API yet, officers take the case manually and the status is reconciled.'),
      input: 'outbox: application.submitted\ntxId T-0001 · target dopa-adapter',
      output: L('ack จากปลายทาง หรือเข้าคิว retry / dead-letter\nไม่แสดงว่าเชื่อมต่อจริงถ้ายังไม่ได้รับ ack', 'ack from the agency, or into the retry / dead-letter queue\nnever shown as connected until an ack arrives'),
    },
  },
  {
    topic: 5, from: L('หน่วยงานผู้อนุญาต', 'Licensing agency'), to: L('ระบบกลาง', 'Central hub'), title: L('หน่วยงานบันทึกผลพิจารณา', 'The agency records its decision'),
    beginner: {
      explanation: L('เจ้าหน้าที่ตรวจเอกสาร นัดตรวจสถานที่ แล้วบันทึกผล ถ้าขาดเอกสารจะบอกชัดว่าขาดอะไร และให้แก้เฉพาะรายการนั้น', 'Officers check the documents, inspect the site and record the result. If a document is missing they say exactly what, and you fix only that item.'),
      input: L('เอกสารคำขอสปา + ผลตรวจสถานที่', 'Spa application documents + site inspection result'),
      output: L('โรงแรม: กำลังพิจารณา · สปา: ต้องแก้ไขข้อมูล', 'Hotel: Under review · Spa: Correction required'),
    },
    intermediate: {
      explanation: L('แยกผลทางกฎหมายออกจากปัญหาทางเทคนิค “อนุมัติแล้ว” ยังไม่เท่ากับ “ออกใบอนุญาตแล้ว” การไม่อนุญาตต้องมีเหตุผลและช่องทางดำเนินการต่อ (FR-06, FR-07)', 'Legal outcomes are kept apart from technical problems. “Approved” is not the same as “License issued”. A refusal must give reasons and a way to proceed (FR-06, FR-07).'),
      input: L('ผลตรวจ: หลักฐานผู้ดำเนินการสปาไม่ครบ', 'Check result: spa manager evidence incomplete'),
      output: L('APP-S01 = ACTION_REQUIRED · เหตุผล · กำหนดส่งตามหน่วยงาน', 'APP-S01 = ACTION_REQUIRED · reason · due date set by the agency'),
    },
    advanced: {
      explanation: L('การเปลี่ยนสถานะตรวจที่ฝั่งเซิร์ฟเวอร์ตามบทบาทและกฎการเปลี่ยนสถานะ ใช้ optimistic locking กันการบันทึกทับ และเก็บ audit event ทุกครั้ง', 'Status changes are checked on the server against the role and the transition rules, with optimistic locking to stop overwrites, and an audit event is kept every time.'),
      input: 'PATCH /applications/APP-S01\n{"to":"ACTION_REQUIRED","reason":"..."} · If-Match: v3',
      output: '200 OK · version v4\naudit: officer O-12 · from UNDER_REVIEW',
    },
  },
  {
    topic: 5, from: L('ระบบกลาง', 'Central hub'), to: L('การแจ้งเตือน', 'Notification'), title: L('บอกผู้ยื่นว่าต้องทำอะไรต่อ', 'Tell the applicant what to do next'),
    beginner: {
      explanation: L('คุณได้รับข้อความว่า “คำขอสปาต้องแก้ไขเอกสาร 1 รายการ” พร้อมลิงก์ไปยังรายการที่ต้องแก้ ไม่ใช่แค่บอกว่าสถานะเปลี่ยน', 'You get a message saying “Your spa application needs 1 document fixed”, with a link to that item, not just a note that the status changed.'),
      input: L('ผลจากหน่วยงาน', 'Result from the agency'),
      output: L('แจ้งเตือน: แนบหลักฐานผู้ดำเนินการสปา', 'Notification: attach spa manager evidence'),
    },
    intermediate: {
      explanation: L('การแจ้งเตือนผูกกับสิ่งที่ต้องทำต่อและผู้รับผิดชอบ ช่องทางแจ้งเป็นเพียงทางเข้า ข้อมูลจริงอ่านจากแฟ้มคำขอ', 'Each notification is tied to the next task and who owns it. The channel is only a way in; the real data is read from the application file.'),
      input: 'APP-S01 = ACTION_REQUIRED',
      output: L('งาน: แก้ไขเอกสาร · ผู้รับผิดชอบ: ผู้ยื่น', 'Task: fix document · owner: applicant'),
    },
    advanced: {
      explanation: L('Notification service อ่าน event จาก outbox ส่งซ้ำได้โดยไม่เกิดข้อความซ้ำ เนื้อความไม่มีข้อมูลส่วนบุคคล ผู้ใช้กดลิงก์แล้วยืนยันตัวตนก่อนดูรายละเอียด', 'The notification service reads events from the outbox and can resend without duplicate messages. The text has no personal data; the user follows the link and verifies identity before seeing details.'),
      input: 'event application.action_required\neventId E-0042',
      output: L('ข้อความไม่มี PII · dedupe key E-0042', 'Message has no PII · dedupe key E-0042'),
    },
  },
  {
    topic: 6, from: L('การแจ้งเตือน', 'Notification'), to: L('หน้าติดตาม', 'Tracker'), title: L('เห็นสถานะแยกรายใบอนุญาต', 'See the status of each license'),
    beginner: {
      explanation: L('หน้าติดตามแสดงทีละเรื่อง โรงแรมกำลังพิจารณา ห้องอาหารออกหนังสือรับรองการแจ้งแล้ว (จำลอง) สปาต้องแก้ไขข้อมูล อาคารและ EIA รอข้อมูล', 'The tracking page shows one matter at a time: the hotel is under review, the restaurant notification certificate is issued (simulated), the spa needs a correction, and the building and EIA are waiting for data.'),
      input: L('เปิดแดชบอร์ดโครงการ', 'Open the project dashboard'),
      output: L('สถานะ 4 กลุ่ม · สิ่งที่ต้องทำ 1 รายการ', 'Statuses for 4 groups · 1 to-do'),
    },
    intermediate: {
      explanation: L('ความคืบหน้านับจากสถานะที่เสร็จจริง ไม่ได้แปลว่าเวลาผ่านไปหรืออนุมัติครบ แฟ้มยังไม่ขึ้น “พร้อมเปิดกิจการ” จนทุกข้อกำหนดผ่าน', 'Progress counts statuses that are truly done; it does not mean time has passed or everything is approved. The file does not show “Ready to open” until every requirement passes.'),
      input: 'applications[] + prerequisites[]',
      output: L('แฟ้ม = กำลังดำเนินการ · ค้าง: สปา อาคาร EIA', 'File = in progress · outstanding: spa, building, EIA'),
    },
    advanced: {
      explanation: L('หน้าติดตามอ่านจาก read model ที่อัปเดตจาก event มี updatedAt และแหล่งของสถานะ ถ้าปลายทางยังไม่ยืนยันให้แสดง “รอยืนยันจากหน่วยงาน”', 'The tracking page reads from a read model updated by events, with updatedAt and the source of each status. If an agency has not confirmed, it shows “Awaiting agency confirmation”.'),
      input: 'GET /cases/HTL-DEMO-0001',
      output: '{"apps":[{"id":"APP-H01","status":"UNDER_REVIEW",\n  "agency":"DOPA","updatedAt":"…"}], "ready": false}',
    },
  },
  {
    topic: 6, from: L('ระบบกลาง', 'Central hub'), to: L('งานเบื้องหลัง', 'Background jobs'), title: L('เตือนนัดตรวจและการต่ออายุ', 'Remind about inspections and renewals'),
    beginner: {
      explanation: L('ระบบเตือนวันนัดตรวจสถานที่และวันหมดอายุของเอกสารล่วงหน้า คุณจึงไม่ต้องจำเองว่าอะไรใกล้ครบกำหนด', 'The system reminds you ahead of inspection dates and document expiry dates, so you do not have to remember what is coming due.'),
      input: L('วันนัดตรวจและวันหมดอายุ (สมมติ)', 'Inspection and expiry dates (fictional)'),
      output: L('เตือนล่วงหน้า · ปุ่มขอเลื่อนนัดตามสิทธิ์', 'Advance reminder · a reschedule button where allowed'),
    },
    intermediate: {
      explanation: L('ติดตามอายุเอกสารและวันนัดแยกตามคำขอ เตือนตามกำหนดที่หน่วยงานกำหนด ไม่ใช้วันที่ระบบเดาเอง สถานะ “หมดอายุ” ใช้เมื่อครบกำหนดจริงเท่านั้น (FR-09)', 'Document validity and appointments are tracked per application. Reminders follow the dates the agency sets, never dates the system guesses. “Expired” is used only when the date is actually reached (FR-09).'),
      input: L('LicenseRecord · expiresAt จากหน่วยงาน', 'LicenseRecord · expiresAt from the agency'),
      output: L('งานต่ออายุ · EXPIRED เมื่อครบกำหนดจริง', 'Renewal task · EXPIRED only when actually due'),
    },
    advanced: {
      explanation: L('Scheduled job อ่านรายการที่ใกล้ครบกำหนด สร้างงานแจ้งเตือนแบบ idempotent และเก็บผลการส่ง ถ้าส่งไม่ถึงให้ลองใหม่ตาม backoff', 'A scheduled job reads items close to their due date, creates idempotent notification jobs and records the delivery result. Failed sends are retried with backoff.'),
      input: L('งานรายวัน · ช่วงเตือน 30 / 7 / 1 วัน', 'Daily job · reminders at 30 / 7 / 1 days'),
      output: L('notification jobs · delivered หรือ failed + retry', 'notification jobs · delivered, or failed + retry'),
    },
  },
];
