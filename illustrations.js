// Original teaching illustrations. Geometry stays fixed while Thai captions reflow.
const ink='#263347', blue='#e3ecff', mint='#c4edde', pink='#f8d9e9', paper='#fff';
const rect=(x,y,w,h,fill=paper,r=6)=>`<rect x="${x}" y="${y}" width="${w}" height="${h}" rx="${r}" fill="${fill}" stroke="${ink}" stroke-width="1.6"/>`;
const line=(d)=>`<path d="${d}" fill="none" stroke="${ink}" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"/>`;
const txt=(x,y,t,size=13)=>`<text x="${x}" y="${y}" fill="${ink}" font-size="${size}" font-family="inherit" font-weight="600" text-anchor="middle">${t}</text>`;
const arrow=(x,y)=>line(`M${x} ${y}h24m-6 -5 6 5-6 5`);
const pill=(x,y,w,t,color)=>rect(x,y,w,24,color,12)+txt(x+w/2,y+16,t,12);
const card=(x,y,w,a,b,color)=>rect(x,y,w,59)+rect(x,y,w,23,color,5)+txt(x+w/2,y+16,a,12)+txt(x+w/2,y+45,b);
const phone=(x,a,b)=>rect(x,10,93,94,'#e1e4f1',10)+rect(x+6,18,81,71)+txt(x+46,42,a)+pill(x+10,53,73,b,mint)+line(`M${x+37} 96h18`);
const receipt=(x)=>rect(x,12,93,90,'#fff9ec')+txt(x+46,35,'A1042',19)+line(`M${x+11} 45h70`)+txt(x+46,64,'1 × 65')+txt(x+46,89,'65 บาท',17);
const table=(x,header,rows,selected)=>rect(x,11,135,91)+rect(x,11,135,22,blue)+txt(x+67,27,header,12)+rows.map((r,i)=>(i===selected?rect(x+3,34+i*21,129,20,mint,3):'')+txt(x+67,48+i*21,r,12)).join('');
const panels={
  order:['จากตะกร้าสู่ข้อมูลคำขอ','หน้าจอแปลงเมนูและจำนวนเป็นสองช่องที่เซิร์ฟเวอร์อ่านได้',()=>phone(23,'ผัดกะเพรา','ยืนยัน × 1')+arrow(132,56)+card(173,26,151,'รายการที่เตรียมส่ง','M07  ×  1',pink)],
  net:['หาที่อยู่ก่อนส่งรายการ','DNS ตอบที่อยู่ของด่านหน้า จากนั้นเบราว์เซอร์จึงส่งคำขอผ่าน HTTPS',()=>card(9,24,118,'ค้นชื่อเครื่อง','api.example.test',blue)+arrow(137,54)+card(175,24,149,'ที่อยู่ที่ได้','203.0.113.10',mint)],
  api:['ตัวตนกับรายการมาจากคนละที่','API ตรวจเซสชันเพื่อระบุ U017 แล้วอ่าน M07 และจำนวนจากเนื้อหาคำขอ',()=>pill(12,17,115,'เซสชัน → U017',blue)+pill(12,68,115,'ตะกร้า → M07',pink)+line('M127 29h14v25h22 M127 80h14V54')+card(170,25,151,'รายการที่ตรวจแล้ว','U017 · M07 × 1',mint)],
  sql:['SQL เลือกแถวไหน','เงื่อนไข id = M07 เลือกแถวกลาง แล้วอ่านคอลัมน์ราคาได้ 65 บาท อีกสองแถวเป็นตัวอย่างสำหรับเปรียบเทียบ',()=>table(14,'id          ราคา',['M02          50','M07          65','M12          80'],1)+arrow(158,56)+card(195,28,128,'price_baht','65 บาท',mint)],
  commit:['ออเดอร์หนึ่งรายการมีสองส่วน','หัวออเดอร์และบรรทัดอาหารอยู่ในธุรกรรมเดียวกัน เมื่อบันทึกครบจึงยืนยัน A1042',()=>pill(9,13,143,'หัวรายการ · A1042',blue)+pill(9,72,143,'M07 × 1 · 65 บาท',pink)+line('M152 25h13v31h19 M152 84h13V56')+card(188,26,136,'COMMIT ✓','A1042',mint)],
  response:['แกะซองคำตอบ HTTP','รหัส 201 บอกว่าสร้างรายการแล้ว ส่วนเนื้อหาคำตอบบอกว่าเป็นออเดอร์ใดและยอดเท่าไร',()=>rect(20,20,102,75,pink)+line('M22 24l49 38 49-38')+arrow(135,57)+pill(172,15,150,'201 Created',mint)+pill(172,47,150,'orderId = A1042',blue)+pill(172,78,150,'totalBaht = 65',blue)],
  screen:['เลขยืนยันปรากฏบนหน้าจอ','เมื่อแอปอ่านผลสำเร็จ จึงเปลี่ยนจากกำลังส่งเป็นเลขออเดอร์ที่ใช้ติดตามได้',()=>phone(37,'ออเดอร์','กำลังส่ง')+arrow(148,55)+receipt(201)],
  queue:['รับออเดอร์แล้ว ยังมีงานรอส่ง','คิวเก็บงานแจ้งเตือน J81 ให้ Worker รับไปทำ ผู้ใช้เห็นเลขออเดอร์ได้ก่อนข้อความแจ้งเตือนจะมาถึง',()=>rect(14,25,131,57,blue)+[0,1,2].map((n)=>rect(25+n*37,38,31,29,n===2?mint:paper,3)+txt(40+n*37,57,n===2?'J81':'•')).join('')+arrow(154,54)+card(192,25,129,'Worker','ส่งคำยืนยัน',mint)],
  cache:['ตรวจสำเนาก่อนค้นตาราง','กรณีตัวอย่างยังไม่มีราคา M07 ในแคช จึงต้องอ่านฐานข้อมูลหลัก เมื่อได้ราคาแล้วจึงเติมสำเนาสำหรับครั้งต่อไป',()=>card(10,27,115,'แคช M07','MISS',pink)+arrow(139,57)+table(184,'ฐานข้อมูลหลัก',['M02          50','M07          65','M12          80'],1)],
  discover:['ดูหนึ่งเที่ยวจากสามมุม','จุดรอข้อมูลอยู่ระหว่างสิ่งที่ไรเดอร์รู้กับสิ่งที่ลูกค้าเห็น ทีมจึงเริ่มจากตามเหตุการณ์จริง',()=>card(7,28,88,'ไรเดอร์','ส่งพิกัด',blue)+arrow(103,56)+card(137,28,79,'ร้าน','รับสาย',pink)+arrow(221,56)+card(251,28,80,'ลูกค้า','รอหมุด',mint)],
  scope:['เลือกสิ่งที่ต้องรู้ในรุ่นแรก','รุ่นแรกให้ลูกค้าเห็นตำแหน่งล่าสุดและเวลาที่วัด ส่วนเวลาถึงโดยประมาณต้องมีข้อมูลเพิ่มเติม',()=>table(15,'ส่งในรุ่นแรก',['พิกัดล่าสุด','เวลาที่วัด','สถานะรอ'],0)+card(180,28,142,'รอบถัดไป','คาดเวลาถึง',pink)],
  design:['หน้าจอเดียวมีหลายสถานะ','ต้นแบบต้องสื่อสารทั้งตอนยังไม่มีพิกัดและตอนพิกัดเก่า เพื่อให้ผู้ใช้ตีความหมุดได้ถูกต้อง',()=>phone(38,'รอพิกัด','ยังไม่มีหมุด')+arrow(147,56)+phone(203,'มีพิกัดแล้ว','3 นาทีที่แล้ว')],
  contract:['พิกัดที่มาช้าไม่เขียนทับของใหม่','เมื่อเก็บลำดับ 38 แล้ว พิกัดลำดับ 37 ที่เพิ่งมาถึงต้องไม่ทำให้หมุดย้อนกลับ',()=>pill(14,19,112,'seq 38 ✓',mint)+pill(14,69,112,'seq 37 เก่า',pink)+line('M126 31h17v23h25 M126 81h15m4-4 7 8m0-8-7 8')+card(175,26,145,'latest_location','D12 · seq 38',blue)],
  build:['งานหนึ่งชิ้นก่อนรวมโค้ด','ทีมผูกเกณฑ์รับงานใน issue กับ pull request และตรวจผล CI ก่อนรวมเข้าสาขาหลัก',()=>card(7,27,81,'งาน','Issue',blue)+arrow(94,56)+card(128,27,81,'รีวิว','PR',pink)+arrow(218,56)+card(250,27,81,'ทดสอบ','CI ✓',mint)],
  test:['ทดสอบการส่งพิกัดสลับลำดับ','ป้อนพิกัด 38 แล้ว 37 ผลจริงที่เครื่องลูกค้าต้องยังแสดงตำแหน่งของ 38',()=>table(12,'ทดสอบส่ง',['ครั้งแรก  38','ครั้งถัดไป  37','คาดหวัง  38'],2)+arrow(155,56)+phone(201,'เครื่องลูกค้า','แสดง 38')],
  release:['ทดลองกลุ่มเล็กก่อนขยายผล','เริ่มเปิดฟีเจอร์ให้ร้านทดลอง ตรวจผลก่อนอนุญาตให้กลุ่มอื่นใช้ตาม',()=>card(9,28,104,'ร้านทดลอง','A',mint)+arrow(128,56)+rect(179,15,145,83,blue)+[0,1,2,3,4,5].map(n=>rect(191+(n%3)*42,28+Math.floor(n/3)*31,29,21,n===0?mint:paper)+txt(205+(n%3)*42,43+Math.floor(n/3)*31,String.fromCharCode(65+n),10)).join('')],
  measure:['แยกเวลารอออกจากเวลาประมวลผล','ตัวอย่างเวลาสมมติ จากวัดพิกัดถึงเซิร์ฟเวอร์รับใช้ 3 วินาที ส่วนจากรับถึงแสดงผลใช้อีก 1 วินาที',()=>line('M36 57H298')+[36,217,298].map((x,i)=>rect(x-5,52,10,10,mint,5)+txt(x,40,['วัด','รับ','แสดง'][i])+txt(x,83,['0 s','3 s','4 s'][i])).join('')]
};
export const routePictures=['order','net','api','sql','commit','response','screen','queue'];
export const buildPictures=['discover','scope','design','contract','build','test','release','measure'];

export function drawPicture(container,key){
  if(container.dataset.picture===key)return;
  const [title,description,draw]=panels[key];
  container.dataset.picture=key;
  const figure=document.createElement('figure');
  figure.className='teaching-figure';
  // The entire illustration comes from the authored templates above.
  figure.innerHTML='<svg xmlns="http://www.w3.org/2000/svg" role="img" viewBox="0 0 340 110"><title>'+title+'</title>'+draw()+'</svg>';
  const caption=document.createElement('figcaption'), heading=document.createElement('strong');
  heading.textContent=title;caption.append(heading,document.createTextNode(description));figure.append(caption);
  container.replaceChildren(figure);
}
