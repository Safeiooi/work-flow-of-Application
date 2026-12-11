Reading this as: interactive workflow explainer for Thai learners tracing a food order, calm and minimal, dial ENERGY 2 / RHYTHM 2 / MOTION 2

## Design Decisions

| Decision | Reason |
| --- | --- |
| Color | Muted ink and warm paper keep the vermilion payment token visible in either theme. |
| Typeface | Prompt headings and Sarabun body distinguish short Thai labels from longer explanations. |
| Layout | Horizontal lanes assign each handoff to the customer, restaurant, gateway or bank. |
| Spacing | A wide canvas gives the approval and rejection branches room to diverge. |
| Cards | Borders group a step with its data while keeping the connecting line visible. |
| Icons | Five geometric glyphs distinguish step types without assigning a new color to every actor. |
| Motion | One moving token identifies the transfer currently in progress. |
| Sound | Optional ascending ticks mark progress while a different tone identifies a declined payment. |

## รันและแก้บทเรียน

ใช้ Node.js 22.12 ขึ้นไป ติดตั้งด้วย `npm install` และเปิดด้วย `npm run dev` ส่วน `npm run build` ตรวจ TypeScript และสร้าง dist สำหรับโฮสต์ไฟล์สแตติก

| ไฟล์ | หน้าที่ |
| --- | --- |
| src/data/workflow.ts | ชื่อบทเรียน ตัวอย่างใบสั่ง ขั้นตอน เจ้าของงาน ทางเลือก ข้อมูลเข้าออก เวลา สถานะ และคำถาม |
| src/flow/WorkflowCanvas.tsx | จัดอันดับด้วย Dagre วางเลนตามผู้รับผิดชอบ แสดงเส้นและจุดเคลื่อนที่ ส่งออก PNG |
| src/flow/useSimulation.ts | ติดตามเส้นทาง ความคืบหน้าบนเส้น การหยุดเล่นและการตัดสินใจ |
| src/sections/Reading.tsx | บทอ่านเรียงขั้น สถานะ ผู้รับผิดชอบ และคำถาม |
| src/components/Modal.tsx | กล่องรายละเอียด จัดการโฟกัส Escape และแผ่นรายละเอียดบนมือถือ |
| src/assets/illustrations/FlowArt.tsx | สัญลักษณ์ประเภทงานและภาพย่อจากข้อมูลขั้นตอน |
| src/main.tsx, src/theme.css, src/page.module.css | การนำทาง การตั้งค่า ตัวเล่นและรูปแบบหน้าจอ |
| src/lib/sound.ts | เสียงสังเคราะห์จาก Web Audio และการควบคุมระดับเสียง |
| IMAGE_PROMPTS.md | แนวทางภาพทดแทนในแต่ละตำแหน่ง |
| order.html, lesson.html, atlas.html | บทเรียนเดิมและการ์ตูน 9 ฉาก |

เพิ่ม Step ที่มี id ไม่ซ้ำ ตั้ง role และ next ให้ชี้ไปยัง id ที่มีจริง กำหนด seconds เป็นเวลาสมมติสำหรับการเรียนรู้และ durationLabel เป็นข้อความแสดงผล ใช้ next ว่างที่ปลายทาง ระบุ label และ condition เมื่อมีทางเลือก แล้วเพิ่ม id ใน statuses.from หากขั้นนั้นเปลี่ยนสถานะ สถิติเวลารวมคำนวณจากเส้นทางที่ยาวที่สุด ส่วนเวลาสรุปหลังจำลองรวมเฉพาะขั้นที่ผ่าน

แบบจำลองนี้รองรับกระบวนการแตกแขนงที่มีจุดเริ่มต้นเดียวและสิ้นสุด งานชำระเงินทั้งหมดเป็นข้อมูลจำลอง เมื่อเปลี่ยนเป็นกรณีใช้งานอื่นให้ปรับข้อความประกอบ ตัวอย่างใบสั่ง สถานะ และ FAQ ให้ตรงกับข้อมูลใหม่ โหมดสุ่มเลือกทางออกด้วยโอกาสเท่ากัน ขั้นต่อไปสำหรับผู้ดูแลคือทดสอบทุกแขนงหลังแก้ข้อมูล โดยเฉพาะเส้นทางปฏิเสธและลิงก์ของขั้นที่ย้าย

## Delivery gate

| ข้อ | ผล | หลักฐาน |
| --- | --- | --- |
| 1. Swap | PASS | แม้ปิดชื่อเว็บ ยังระบุเคสได้จากใบสั่ง A1042 ยอด 65 บาท เลนผู้รับชำระและทางแยกธนาคาร |
| 2. Design decisions | PASS | ตารางด้านบนให้เหตุผลครบทั้ง 8 รายการ |
| 3. Copy scan | PASS | ค้น src ทั้งหมดด้วย rg ไม่พบ em dash หรือคำในรายการต้องห้าม |
| 4. Data | PASS | ยอดเงินและเวลาเป็นค่าของกรณีจำลอง สถิตินับจากกราฟ คำถามอ้างถึงพฤติกรรมที่แสดงในบทเรียน |
| 5. Navigation | PASS | ทดลอง CTA, deep link, ขั้นข้างเคียง, ลิงก์บทเรียนเก่า, สถานะและรายชื่อผู้รับผิดชอบ |
| 6. Theme | PASS | ทดลองสลับ light/dark ทั้งแถบเครื่องมือและ Settings ตรวจข้อความหลักและป้ายบนพื้นผิวแต่ละธีม |
| 7. Mobile | PASS | ตรวจความกว้าง 360, 390, 768, 1024, 1440 px ไม่พบหน้าเลื่อนด้านข้าง ตรวจปุ่ม ลิงก์ และโหนดที่สเกลเริ่มต้นบนมือถือถึง 44 px |
| 8. Keyboard | PASS | Tab เข้าโหนด, Enter เปิดรายละเอียด, Escape ปิดและคืนโฟกัส มีวงโฟกัสสำหรับคีย์บอร์ด |
| 9. Runtime | PASS | รัน npm run dev และ npm run build ทดสอบด้วย Chrome ผ่าน Playwright ไม่มี console error ในชุดทดสอบหน้าเว็บจริง |
| 10. Lighthouse | PASS | Mobile Chrome บน production URL วันที่ 11 ธ.ค. 2026 ได้ Performance 87 และ Accessibility 100 ค่าความเร็วขึ้นกับสภาพการทดสอบ |

### ผลตามกลุ่มปุ่ม

- **การนำทาง** ผ่านปุ่มดู flow, จำลองตั้งแต่ขั้นแรก, ทีละขั้น, FAQ, หัวข้อสถานะและบทเรียนเดิม
- **แผนผัง** ผ่านโหนด รายการ ซูมเข้า ซูมออก จัดพอดี และดาวน์โหลด workflow.png
- **รายละเอียด** ผ่านลิงก์ก่อนหน้า/ถัดไป คัดลอก URL เปิดจาก URL และจำลองจากขั้นนั้น
- **ตัวเล่น** ผ่านเล่น หยุด ขยับหนึ่งขั้น เริ่มใหม่ เปลี่ยนความเร็ว อนุมัติ ปฏิเสธ สุ่มผล ดูบันทึก และเล่นอีกครั้ง
- **การตั้งค่า** ผ่านสลับธีม เปิดปิดเสียง ระดับเสียง เสียงเมื่อชี้ ลดการเคลื่อนไหว และทิศทางแผนผัง
- **วิธีใช้** ผ่านปิดคำแนะนำ เปิดทัวร์ 3 ขั้น ปิดด้วย Escape และปัดแถบจับบนมือถือ
