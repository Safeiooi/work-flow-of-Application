# PDF ของหน้า Mock up UI Screen

`mockup-a1042.html` คือหน้าต้นฉบับของ `assets/mockup/A1042-mock-up-ui-screen.pdf` (A4 แนวนอน 7 หน้า)
แก้เนื้อหาในไฟล์นี้ให้ตรงกับ `mockup.html` แล้วสร้าง PDF ใหม่:

1. เปิดเซิร์ฟเวอร์ที่โฟลเดอร์หลักของ repo เพื่อให้ path `/assets/...` และฟอนต์โหลดได้
   `python -m http.server 8765 --bind 127.0.0.1`
2. พิมพ์เป็น PDF ด้วย Chrome แบบ headless
   `chrome --headless=new --no-pdf-header-footer --virtual-time-budget=8000 --print-to-pdf=assets/mockup/A1042-mock-up-ui-screen.pdf http://127.0.0.1:8765/docs/print/mockup-a1042.html`
3. เปิด PDF ตรวจว่าทุกหน้าไม่ล้น และขนาดไฟล์บนปุ่มในหน้า `mockup.html` ยังถูกต้อง
