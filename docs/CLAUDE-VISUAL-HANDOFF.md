# ส่งต่อให้ Claude · ภาพประกอบ Workflow of Application

งานภาพประกอบเสร็จแล้วและเผยแพร่บน Vercel มี **106 แบบ** แต่ละแบบมี SVG และ WebP ชื่อเดียวกัน รวม **212 ไฟล์ภาพ** ถ้างานถัดไปต้องใช้ภาพประกอบ ให้เปิดคลังแล้วเลือกไฟล์เดิมที่ตรงกับเนื้อหาก่อน

- [เปิดคลังภาพพร้อมภาพตัวอย่าง](https://work-flow-of-application.vercel.app/assets/visuals/index.html)
- [ดาวน์โหลดชุด SVG และ WebP ทั้งหมด](https://work-flow-of-application.vercel.app/assets/workflow-visuals.zip)
- [ดูไฟล์ต้นฉบับใน GitHub ณ คอมมิตที่เพิ่มชุดภาพ](https://github.com/Safeiooi/work-flow-of-Application/tree/58b5ca6/assets/visuals)

## ตำแหน่งไฟล์

ใน workspace ของ Kamphon ภาพอยู่ใต้ `web/assets/visuals/` ส่วนใน repo `Safeiooi/work-flow-of-Application` อยู่ใต้ `assets/visuals/` ที่ราก repo เมื่ออ้างจากหน้าเว็บให้ใช้ URL ที่ขึ้นต้นด้วย `/assets/visuals/`

| โฟลเดอร์ | แบบ | เนื้อหา |
| --- | ---: | --- |
| `icons/` | 27 | ไอคอนเมนูและองค์ประกอบ เช่น มือถือ บัตร ธนาคาร เซิร์ฟเวอร์ และฐานข้อมูล |
| `scenes/` | 34 | ภาพสรุป 6 หน้าหลัก, 8 ขั้น UX/UI, 6 หัวข้อบทเรียน, 6 กรณีศึกษาแอป และ 8 ขั้นพัฒนาแอป |
| `beats/` | 28 | ภาพจากบทเรียนเดิม จังหวะ 01 ถึง 28 |
| `order/` | 8 | ภาพจากเส้นทางออเดอร์เดิม ช่วง 01 ถึง 08 |
| `comic/` | 9 | ภาพจากการ์ตูนกะเพราเดิม ฉาก 01 ถึง 09 |

ไอคอนและภาพสรุป 61 แบบเป็นงานวาดใหม่ อีก 45 แบบส่งออกจากบทเรียนเพื่อให้ตรงกับภาพบนหน้าจอ

## เลือกภาพให้ตรงกับงาน

- **ไอคอนเมนูธนาคาร** ใช้ `icons/bank.svg` ส่วนภาพอธิบายการทำงานของแอปธนาคารใช้ `scenes/case-bank.webp`
- **บทเรียน UX/UI** ใช้ภาพใน `scenes/` ตามลำดับ ได้แก่ `research`, `define`, `flow`, `wireframe`, `interface`, `prototype`, `test` และ `handoff` เช่น `/assets/visuals/scenes/wireframe.webp`
- **ต้นแบบจ่ายเงิน** ใช้ `scenes/prototype.webp` เป็นภาพสรุป หากต้องการให้ผู้เรียนกดลองจ่าย ให้ลิงก์ไปยัง [ต้นแบบที่โต้ตอบได้](https://work-flow-of-application.vercel.app/mood-tone.html#prototype)
- **สื่อสอนรายจังหวะ** ใช้หมายเลขสองหลัก เช่น `beats/beats-17.svg` สำหรับจังหวะที่ 17 หรือ `comic/comic-06.webp` สำหรับฉากคำขอไปถึงธนาคาร

เลือก SVG เมื่อต้องแก้เส้น สี หรือขยายภาพ เลือก WebP เมื่อต้องการวางภาพสำเร็จรูป หากแก้เนื้อหาในภาพ ให้ปรับทั้งสองรูปแบบให้ตรงกัน และอัปเดต ZIP เพื่อให้ผู้ดาวน์โหลดได้รับภาพรุ่นเดียวกับหน้าเว็บ
