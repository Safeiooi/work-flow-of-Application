# work flow of Application

เว็บบทเรียนภาษาไทยของ kamphon สำหรับตามออเดอร์หนึ่งรายการจากปุ่มสั่งอาหาร ผ่าน API และฐานข้อมูล จนเลขยืนยันกลับถึงหน้าจอ

[เปิดเว็บบน Vercel](https://work-flow-of-application.vercel.app/)

[![ภาพจากเว็บจริง ข้อมูลออเดอร์วิ่งจากผู้ใช้ผ่าน API ไปฐานข้อมูล แล้วเลขยืนยัน A1042 กลับมาที่หน้าจอ](docs/workflow-demo.gif)](https://work-flow-of-application.vercel.app/)

## จำลองเส้นทางชำระเงิน

[เปิดแผนผัง](https://work-flow-of-application.vercel.app/#diagram) หรือ [เริ่มที่จุดตัดสินใจของธนาคาร](https://work-flow-of-application.vercel.app/#step=bank) เลือกผลอนุมัติหรือปฏิเสธ แล้วติดตามคำตอบกลับไปยังร้านและมือถือ

รันในเครื่องด้วย `npm install` และ `npm run dev` ตรวจชนิดข้อมูลและสร้างไฟล์สำหรับเผยแพร่ด้วย `npm run build` ดูวิธีแก้ workflow และรายงานทดสอบใน [HANDOFF.md](HANDOFF.md)

## ลองเล่นบทเรียนเดิม

1. เปิด[เส้นทางออเดอร์](https://work-flow-of-application.vercel.app/order.html) เพื่อดูเส้นทางเล่นอัตโนมัติทั้ง 8 ช่วง หากอุปกรณ์ตั้งค่าลดการเคลื่อนไหว ให้กด **เล่นเส้นทาง**
2. กดหยุดหรือเลือกสถานีบนแผนภาพ แล้วกด **ดูข้อมูลจุดนี้** เพื่ออ่านว่าปลายทางรับอะไรและส่งอะไรต่อ
3. เปลี่ยน **ระดับเนื้อหา** ระหว่าง Beginner, Intermediate และ Advanced เพื่อลองทายผลพร้อมเฉลย ตรวจข้อมูลสองฝั่ง หรือวิเคราะห์เหตุขัดข้อง วิธีรับมือ และวิธีตรวจผลตามลำดับ
4. เปิด **บทเรียน 28 จังหวะ** เพื่อเจาะ DNS, HTTPS, การตรวจเซสชัน, SQL, ธุรกรรม และงานแจ้งเตือน บทเรียนมีทั้งตัวอย่างการสั่งอาหารและการจองที่นั่ง

## ลองอ่าน SQL คำสั่งเดียวกันสองระดับ

ในจังหวะที่ 17 แอปใช้การเชื่อมต่อจาก pool เพื่อส่งคำสั่งไปอ่านราคาที่ฐานข้อมูล ลองหยุดซองข้อมูลกลางทางแล้วสลับระดับดู ที่ **Beginner** จะเห็นว่าแอปกำลังอ่านราคาของเมนู M07 ส่วน **Advanced** จะแสดงคำสั่ง `SELECT price_baht FROM menu_items WHERE id=$1` พร้อมค่าที่ส่งแยกให้ `$1` คือ `M07`

[![กดเข้าบทเรียน 28 จังหวะ หยุดซองที่กำลังส่ง SQL แล้วเปลี่ยนจาก Beginner เป็น Advanced](docs/sql-lesson.gif)](https://work-flow-of-application.vercel.app/lesson.html#step-17)

[เปิดจังหวะที่ 17 แล้วลองสลับระดับด้วยตัวเอง](https://work-flow-of-application.vercel.app/lesson.html#step-17)

## ห้องทดลองสามมิติและวงจรพัฒนาแอป

[ลองเล่นห้องทดลองแอป 3D](https://work-flow-of-application.vercel.app/atlas.html#cases) · จากการโอนเงินสู่การเปิดไฟ ดูคำสั่งที่ฮับส่งให้หลอดและสถานะจริงที่หลอดตอบกลับก่อนสวิตช์บนหน้าจอเปลี่ยน

[![สลับจากธนาคารไปสมาร์ตโฮม แล้วหยุดอ่านข้อมูลทั้งสี่ช่วง](docs/atlas-demo.gif)](https://work-flow-of-application.vercel.app/atlas.html#cases)

[เลือกกรณีศึกษา](https://work-flow-of-application.vercel.app/atlas.html#cases) เพื่อดูธนาคาร เดลิเวอรี่ เกม สมาร์ตโฮม จองตั๋ว และสตรีมเพลง แต่ละกรณีมี 4 ช่วงข้อมูลกับสถานการณ์ขัดข้องโดยใช้ข้อมูลจำลอง ส่วน [บทเรียนการพัฒนาแอป](https://work-flow-of-application.vercel.app/atlas.html#development) มี 8 ขั้นพร้อมตัวอย่างงานส่งมอบ เกณฑ์ตรวจรับ และเครดิตแหล่งอ่านทั้งสี่กับงานออกแบบอ้างอิงที่ท้ายหน้า

ฉากสามมิติเขียนใน `studio/scene.jsx` ด้วย CSS 3D และ Remotion Player เมื่อแก้ฉากหรือข้อมูลใน `case-library.js` ให้รัน `npm ci` และ `npm run build` ในโฟลเดอร์ `studio` เพื่อสร้าง `assets/simulator.js` สำหรับเว็บ

## เปิดบนเครื่อง

ใช้ Python 3 แล้วรันจากโฟลเดอร์ที่มีไฟล์ README นี้

```sh
python -m http.server 8000 --bind 127.0.0.1
```

เปิด [หน้าแรกบนเครื่อง](http://127.0.0.1:8000/) ในเบราว์เซอร์ รุ่นนี้ใช้ HTML, CSS และ JavaScript modules โดยตรง ข้อมูล API และ SQL เป็นตัวอย่างจำลองสำหรับการสอน ระดับที่เลือกและจังหวะล่าสุดของบทเรียนละเอียดเก็บในเบราว์เซอร์ของผู้เรียน

## ไฟล์หลัก

| ไฟล์ | หน้าที่ |
| --- | --- |
| `index.html`, `workflow.js` | หน้าแรกและปุ่มควบคุมการเล่น |
| `overview-map.js`, `overview-journey.js` | แผนภาพและข้อมูลรับส่งของแต่ละช่วง |
| `lesson.html`, `player.js` | ตัวเล่นบทเรียนละเอียด |
| `motion-topics.js`, `lesson-levels.js` | เนื้อหาบทเรียนและตัวอย่างตามระดับ |

พัฒนาโดย [Safeiooi](https://github.com/Safeiooi) · ฟอนต์ IBM Plex Sans Thai ใช้ตาม [SIL Open Font License](assets/plex-OFL.txt)
