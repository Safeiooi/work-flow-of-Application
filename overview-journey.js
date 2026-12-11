// input is what the receiver on the active route gets; output is what it produces or shows.
// Levels are reading viewpoints: beginner = ผู้ประกอบการ, intermediate = BA, advanced = Developer.
// All identifiers below are demo data for the case study, not real government records.
export const journey = [
  {
    topic: 1, from: 'ผู้ประกอบการ', to: 'แบบประเมิน', title: 'ตอบแบบประเมินโดยยังไม่เข้าสู่ระบบ',
    beginner: {
      explanation: 'คุณตอบคำถามสั้น ๆ เรื่องจำนวนห้อง ห้องอาหาร และสปา ข้อที่ยังไม่รู้ เช่น พื้นที่ใช้สอยรวม เลือก “ยังไม่ทราบ” ได้ ระบบยังไม่ขอชื่อหรือเลขบัตรประชาชน',
      input: 'ห้องพัก 60 ห้อง · มีห้องอาหาร · มีสปาเพื่อสุขภาพ',
      output: 'รายการเบื้องต้น 3 กลุ่มกิจการ และข้อมูลที่ยังขาด',
    },
    intermediate: {
      explanation: 'แบบประเมินถามเฉพาะข้อที่เปลี่ยนผลลัพธ์ ช่องที่ไม่รู้เก็บเป็น “ยังไม่ทราบ” ไม่แปลงเป็น 0 หรือ “ไม่ใช่” ตาม FR-01 และ FR-02',
      input: 'roomCount=60 · hasFood=yes · foodAreaSqm=150\nspaType=health_spa · totalFloorAreaSqm=unknown',
      output: 'HOTEL ประเภท 2 เบื้องต้น · FOOD_NOTICE · SPA\nEIA ต้องระบุข้อมูลเพิ่ม',
    },
    advanced: {
      explanation: 'Rule engine แบบ deterministic อ่านกฎตามเลขรุ่นและวันมีผล ทุกผลแนบเหตุผลและ source ID แบบประเมินสาธารณะไม่สร้าง session และไม่เก็บข้อมูลส่วนบุคคล',
      input: 'POST /assessments (ไม่ต้องล็อกอิน)\n{"roomCount":60,"hasFood":"yes","foodAreaSqm":150,\n "spaType":"health_spa","totalFloorAreaSqm":null}',
      output: 'ruleVersion R-2026-12 · results[]\nHOTEL=required [S1] · FOOD_NOTICE=required [S2]\nSPA=required [S3] · EIA=needs_info [S5]',
    },
  },
  {
    topic: 2, from: 'แบบประเมิน', to: 'ยืนยันตัวตน', title: 'ยืนยันตัวตนเมื่อจะยื่นคำขอ',
    beginner: {
      explanation: 'เมื่อพร้อมยื่น ระบบจึงให้เข้าสู่ระบบด้วยบัญชีดิจิทัล ผลประเมินที่ทำไว้ถูกพาไปต่อ คุณไม่ต้องตอบคำถามใหม่',
      input: 'กด “เริ่มยื่นคำขอ”',
      output: 'เข้าสู่ระบบแล้ว · ผลประเมินถูกนำไปสร้างแบบร่าง',
    },
    intermediate: {
      explanation: 'ยืนยันตัวตนเฉพาะจุดที่ต้องผูกคำขอกับผู้ยื่น ตรวจสิทธิ์ผู้ยื่นหรือผู้รับมอบอำนาจ ไม่ขอ OTP ซ้ำทุกหน้า และขอยืนยันเพิ่มเฉพาะธุรกรรมเสี่ยง',
      input: 'ผลประเมิน A-0001 · ผู้ยื่น: นิติบุคคล (สมมติ)',
      output: 'สิทธิ์ยื่นคำขอ · บทบาท applicant · ผู้รับมอบอำนาจต้องตรวจเพิ่ม',
    },
    advanced: {
      explanation: 'ระบบจริงใช้ Digital ID หรือ SSO ที่ได้รับอนุญาต ฝั่งเซิร์ฟเวอร์ออก session cookie แบบ HttpOnly ไม่เก็บ token ใน localStorage ต้นแบบนี้ใช้ mock session เท่านั้น',
      input: 'OIDC authorization code (ระบบจริง)\nต้นแบบ: role=applicant (mock)',
      output: 'session HttpOnly · scope case:create\nassessmentId A-0001 ผูกกับผู้ยื่น',
    },
  },
  {
    topic: 3, from: 'ยืนยันตัวตน', to: 'ระบบกลาง', title: 'สร้างแฟ้มกิจการและคำขอย่อย',
    beginner: {
      explanation: 'ระบบสร้างแฟ้มโครงการ HTL-DEMO-0001 แล้วแยกเป็นคำขอย่อยตามหน่วยงาน คุณเห็นรายการเอกสารของแต่ละเรื่อง และใช้หลักฐานชุดเดิมซ้ำได้',
      input: 'ข้อมูลกิจการ + ผลประเมิน',
      output: 'แฟ้มโครงการ 1 แฟ้ม · คำขอย่อย 3 เรื่อง · checklist เอกสาร',
    },
    intermediate: {
      explanation: 'แฟ้มหนึ่งแฟ้มมีหลายคำขอย่อย สถานะของแฟ้มแยกจากสถานะคำขอย่อย checklist คำนวณจากเงื่อนไขของแต่ละเรื่อง ไม่ใช่รายการเดียวกันทุกเคส (FR-03)',
      input: 'Case HTL-DEMO-0001 · services: hotel, food, spa',
      output: 'APP-H01 · APP-F01 · APP-S01 = แบบร่าง (DRAFT)',
    },
    advanced: {
      explanation: 'การใช้เอกสารซ้ำเป็นการอ้างอิงตามสิทธิ์ ไม่คัดลอกไฟล์ ไฟล์ต้องผ่าน allowlist ตรวจ MIME และ file signature แล้วเข้าคิวสแกนก่อนใช้ได้ ประวัติสถานะเป็นแบบ append-only',
      input: 'POST /cases/HTL-DEMO-0001/applications\nIdempotency-Key: K-0001',
      output: '201 Created · [APP-H01, APP-F01, APP-S01]\nstatus=DRAFT · history append-only',
    },
  },
  {
    topic: 4, from: 'ระบบกลาง', to: 'หน่วยงานผู้อนุญาต', title: 'ส่งคำขอย่อยถึงหน่วยงาน',
    beginner: {
      explanation: 'เมื่อกดส่ง คุณได้เลขรับคำขอทันที ระบบส่งแต่ละเรื่องไปหน่วยงานที่รับผิดชอบ โรงแรมไปนายทะเบียน ห้องอาหารไปท้องถิ่น สปาไป สบส.',
      input: 'ยืนยัน “ส่งคำขอ”',
      output: 'เลขรับคำขอ 3 เรื่อง · สถานะ “ส่งคำขอแล้ว”',
    },
    intermediate: {
      explanation: 'ถ้าผลตรวจอาคารยังไม่ผ่าน คำขอที่พึ่งพาขึ้น “รอเงื่อนไขก่อนหน้า” ส่วนเรื่องที่ไม่พึ่งพาเดินต่อได้ ระบบส่งเฉพาะข้อมูลที่หน่วยงานนั้นต้องใช้ (FR-05)',
      input: 'APP-H01 · เงื่อนไขอาคาร = ผ่าน (จำลอง)',
      output: 'SUBMITTED → UNDER_REVIEW แยกตามหน่วยงาน',
    },
    advanced: {
      explanation: 'Integration adapter แยกตามหน่วยงาน ส่งซ้ำด้วยรหัสธุรกรรมเดิมเมื่อเครือข่ายขาด ถ้าปลายทางยังไม่มี API ให้เจ้าหน้าที่รับเรื่องแบบ manual แล้วกระทบยอดสถานะ',
      input: 'outbox: application.submitted\ntxId T-0001 · target dopa-adapter',
      output: 'ack จากปลายทาง หรือเข้าคิว retry / dead-letter\nไม่แสดงว่าเชื่อมต่อจริงถ้ายังไม่ได้รับ ack',
    },
  },
  {
    topic: 5, from: 'หน่วยงานผู้อนุญาต', to: 'ระบบกลาง', title: 'หน่วยงานบันทึกผลพิจารณา',
    beginner: {
      explanation: 'เจ้าหน้าที่ตรวจเอกสาร นัดตรวจสถานที่ แล้วบันทึกผล ถ้าขาดเอกสารจะบอกชัดว่าขาดอะไร และให้แก้เฉพาะรายการนั้น',
      input: 'เอกสารคำขอสปา + ผลตรวจสถานที่',
      output: 'โรงแรม: กำลังพิจารณา · สปา: ต้องแก้ไขข้อมูล',
    },
    intermediate: {
      explanation: 'แยกผลทางกฎหมายออกจากปัญหาทางเทคนิค “อนุมัติแล้ว” ยังไม่เท่ากับ “ออกใบอนุญาตแล้ว” การไม่อนุญาตต้องมีเหตุผลและช่องทางดำเนินการต่อ (FR-06, FR-07)',
      input: 'ผลตรวจ: หลักฐานผู้ดำเนินการสปาไม่ครบ',
      output: 'APP-S01 = ACTION_REQUIRED · เหตุผล · กำหนดส่งตามหน่วยงาน',
    },
    advanced: {
      explanation: 'การเปลี่ยนสถานะตรวจที่ฝั่งเซิร์ฟเวอร์ตามบทบาทและกฎการเปลี่ยนสถานะ ใช้ optimistic locking กันการบันทึกทับ และเก็บ audit event ทุกครั้ง',
      input: 'PATCH /applications/APP-S01\n{"to":"ACTION_REQUIRED","reason":"..."} · If-Match: v3',
      output: '200 OK · version v4\naudit: officer O-12 · from UNDER_REVIEW',
    },
  },
  {
    topic: 5, from: 'ระบบกลาง', to: 'การแจ้งเตือน', title: 'บอกผู้ยื่นว่าต้องทำอะไรต่อ',
    beginner: {
      explanation: 'คุณได้รับข้อความว่า “คำขอสปาต้องแก้ไขเอกสาร 1 รายการ” พร้อมลิงก์ไปยังรายการที่ต้องแก้ ไม่ใช่แค่บอกว่าสถานะเปลี่ยน',
      input: 'ผลจากหน่วยงาน',
      output: 'แจ้งเตือน: แนบหลักฐานผู้ดำเนินการสปา',
    },
    intermediate: {
      explanation: 'การแจ้งเตือนผูกกับสิ่งที่ต้องทำต่อและผู้รับผิดชอบ ช่องทางแจ้งเป็นเพียงทางเข้า ข้อมูลจริงอ่านจากแฟ้มคำขอ',
      input: 'APP-S01 = ACTION_REQUIRED',
      output: 'งาน: แก้ไขเอกสาร · ผู้รับผิดชอบ: ผู้ยื่น',
    },
    advanced: {
      explanation: 'Notification service อ่าน event จาก outbox ส่งซ้ำได้โดยไม่เกิดข้อความซ้ำ เนื้อความไม่มีข้อมูลส่วนบุคคล ผู้ใช้กดลิงก์แล้วยืนยันตัวตนก่อนดูรายละเอียด',
      input: 'event application.action_required\neventId E-0042',
      output: 'ข้อความไม่มี PII · dedupe key E-0042',
    },
  },
  {
    topic: 6, from: 'การแจ้งเตือน', to: 'หน้าติดตาม', title: 'เห็นสถานะแยกรายใบอนุญาต',
    beginner: {
      explanation: 'หน้าติดตามแสดงทีละเรื่อง โรงแรมกำลังพิจารณา ห้องอาหารออกหนังสือรับรองการแจ้งแล้ว (จำลอง) สปาต้องแก้ไขข้อมูล อาคารและ EIA รอข้อมูล',
      input: 'เปิดแดชบอร์ดโครงการ',
      output: 'สถานะ 4 กลุ่ม · สิ่งที่ต้องทำ 1 รายการ',
    },
    intermediate: {
      explanation: 'ความคืบหน้านับจากสถานะที่เสร็จจริง ไม่ได้แปลว่าเวลาผ่านไปหรืออนุมัติครบ แฟ้มยังไม่ขึ้น “พร้อมเปิดกิจการ” จนทุกข้อกำหนดผ่าน',
      input: 'applications[] + prerequisites[]',
      output: 'แฟ้ม = กำลังดำเนินการ · ค้าง: สปา อาคาร EIA',
    },
    advanced: {
      explanation: 'หน้าติดตามอ่านจาก read model ที่อัปเดตจาก event มี updatedAt และแหล่งของสถานะ ถ้าปลายทางยังไม่ยืนยันให้แสดง “รอยืนยันจากหน่วยงาน”',
      input: 'GET /cases/HTL-DEMO-0001',
      output: '{"apps":[{"id":"APP-H01","status":"UNDER_REVIEW",\n  "agency":"DOPA","updatedAt":"…"}], "ready": false}',
    },
  },
  {
    topic: 6, from: 'ระบบกลาง', to: 'งานเบื้องหลัง', title: 'เตือนนัดตรวจและการต่ออายุ',
    beginner: {
      explanation: 'ระบบเตือนวันนัดตรวจสถานที่และวันหมดอายุของเอกสารล่วงหน้า คุณจึงไม่ต้องจำเองว่าอะไรใกล้ครบกำหนด',
      input: 'วันนัดตรวจและวันหมดอายุ (สมมติ)',
      output: 'เตือนล่วงหน้า · ปุ่มขอเลื่อนนัดตามสิทธิ์',
    },
    intermediate: {
      explanation: 'ติดตามอายุเอกสารและวันนัดแยกตามคำขอ เตือนตามกำหนดที่หน่วยงานกำหนด ไม่ใช้วันที่ระบบเดาเอง สถานะ “หมดอายุ” ใช้เมื่อครบกำหนดจริงเท่านั้น (FR-09)',
      input: 'LicenseRecord · expiresAt จากหน่วยงาน',
      output: 'งานต่ออายุ · EXPIRED เมื่อครบกำหนดจริง',
    },
    advanced: {
      explanation: 'Scheduled job อ่านรายการที่ใกล้ครบกำหนด สร้างงานแจ้งเตือนแบบ idempotent และเก็บผลการส่ง ถ้าส่งไม่ถึงให้ลองใหม่ตาม backoff',
      input: 'งานรายวัน · ช่วงเตือน 30 / 7 / 1 วัน',
      output: 'notification jobs · delivered หรือ failed + retry',
    },
  },
];
