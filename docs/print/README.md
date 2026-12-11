# PDF เอกสารนำเสนอ · ระบบขอใบอนุญาตโรงแรม

`hotel-licensing-deck.html` คือหน้าต้นฉบับของ `assets/mockup/hotel-licensing-presentation.pdf` (16:9, 14 หน้า)
หน้าจอในสไลด์ 9–10 วาดจาก `assets/mockup-screens.js` ซึ่งเป็นข้อมูลชุดเดียวกับหน้า `mockup.html`
แก้หน้าจอที่ไฟล์นั้นครั้งเดียว แล้วสร้าง PDF ใหม่:

1. เปิดเซิร์ฟเวอร์ที่โฟลเดอร์หลักของ repo เพื่อให้ path `/assets/...` และฟอนต์โหลดได้
   `python -m http.server 8765 --bind 127.0.0.1`
2. พิมพ์เป็น PDF ด้วย Chrome แบบ headless
   `chrome --headless=new --no-pdf-header-footer --virtual-time-budget=10000 --run-all-compositor-stages-before-draw --print-to-pdf=assets/mockup/hotel-licensing-presentation.pdf http://127.0.0.1:8765/docs/print/hotel-licensing-deck.html`
3. เปิด PDF ตรวจว่าครบ 14 หน้า ไม่มีเนื้อหาล้นแถบท้ายหน้า ตัวอักษรไทยถูกต้อง ลิงก์แหล่งอ้างอิง S1–S9 ในหน้าสุดท้ายกดได้
   และขนาดไฟล์บนปุ่มในหน้า `mockup.html` ยังถูกต้อง
4. ฉบับภาษาอังกฤษ: พิมพ์ `http://127.0.0.1:8765/docs/print/hotel-licensing-deck.html?lang=en` เป็น `assets/mockup/hotel-licensing-presentation.en.pdf`
   ข้อความภาษาอังกฤษอยู่ใน `assets/i18n/deck.js` หน้าจอในสไลด์ 9–10 ใช้ข้อความอังกฤษจาก `assets/mockup-screens.js` เอง
   ขนาดไฟล์บนปุ่มภาษาอังกฤษอยู่ใน `assets/i18n/mockup.js`

เนื้อหาเป็นกรณีศึกษาเพื่อการนำเสนอ ไม่ใช่ระบบราชการจริง ห้ามใส่ข้อมูลจริงของบุคคล ตราราชการ QR หรือเลขบัญชีจริง
