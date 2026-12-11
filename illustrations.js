// Teaching illustrations for the hotel-licensing case. Geometry stays fixed while Thai captions reflow.
// Every value shown is demo data; nothing here depicts a real permit, seal or QR code.
const ink='#172B42', blue='#E8F0FB', mint='#E0F2F1', amber='#FFF4D6', rose='#FDE8ED', paper='#fff';
const rect=(x,y,w,h,fill=paper,r=6)=>`<rect x="${x}" y="${y}" width="${w}" height="${h}" rx="${r}" fill="${fill}" stroke="${ink}" stroke-width="1.6"/>`;
const line=(d,dash='')=>`<path d="${d}" fill="none" stroke="${ink}" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"${dash?` stroke-dasharray="${dash}"`:''}/>`;
const txt=(x,y,t,size=13)=>`<text x="${x}" y="${y}" fill="${ink}" font-size="${size}" font-family="inherit" font-weight="600" text-anchor="middle">${t}</text>`;
const arrow=(x,y)=>line(`M${x} ${y}h24m-6 -5 6 5-6 5`);
const pill=(x,y,w,t,color)=>rect(x,y,w,24,color,12)+txt(x+w/2,y+16,t,12);
const card=(x,y,w,a,b,color)=>rect(x,y,w,59)+rect(x,y,w,23,color,5)+txt(x+w/2,y+16,a,12)+txt(x+w/2,y+45,b);
const phone=(x,a,b)=>rect(x,10,93,94,'#EEF2F6',10)+rect(x+6,18,81,71)+txt(x+46,42,a)+pill(x+10,53,73,b,mint)+line(`M${x+37} 96h18`);
const table=(x,header,rows,selected,color=mint)=>rect(x,11,135,91)+rect(x,11,135,22,blue)+txt(x+67,27,header,12)+rows.map((r,i)=>(i===selected?rect(x+3,34+i*21,129,20,color,3):'')+txt(x+67,48+i*21,r,12)).join('');
const panels={
  assess:['คำถามที่เปลี่ยนผลลัพธ์','แบบประเมินเก็บ “ยังไม่ทราบ” แยกจาก “ไม่ใช่” ผลจึงบอกได้ว่าข้อใดต้องระบุเพิ่ม',()=>phone(23,'ห้องพัก 60','พื้นที่ ยังไม่ทราบ')+arrow(132,56)+card(173,26,151,'ผลเบื้องต้น','HOTEL · FOOD · SPA',mint)],
  identity:['ยืนยันตัวตนเมื่อจะยื่น','ดูคำแนะนำได้โดยไม่ล็อกอิน ระบบขอยืนยันตัวตนตอนผูกคำขอกับผู้ยื่นเท่านั้น',()=>card(9,24,118,'ไม่ต้องล็อกอิน','ดูผลประเมิน',blue)+arrow(137,54)+card(175,24,149,'ยืนยันตัวตน','ผูกแบบร่างกับผู้ยื่น',mint)],
  case:['แฟ้มเดียว หลายคำขอย่อย','แฟ้มโครงการแยกเป็นคำขอย่อยตามหน่วยงาน สถานะของแฟ้มกับคำขอย่อยแยกกัน',()=>pill(10,43,122,'HTL-DEMO-0001',blue)+line('M132 55h18 M150 26v58 M150 26h20 M150 55h20 M150 84h20')+pill(170,14,154,'โรงแรม · แบบร่าง',mint)+pill(170,43,154,'ห้องอาหาร · แบบร่าง',mint)+pill(170,72,154,'สปา · แบบร่าง',mint)],
  route:['ส่งเฉพาะข้อมูลที่จำเป็น','แต่ละหน่วยงานได้รับเฉพาะเอกสารที่ใช้พิจารณาเรื่องของตน ไม่ส่งข้อมูลทั้งแฟ้ม',()=>card(9,26,112,'ระบบกลาง','3 คำขอย่อย',blue)+line('M121 55h22 M143 26v58 M143 26h20 M143 55h20 M143 84h20')+pill(163,14,161,'นายทะเบียนโรงแรม',paper)+pill(163,43,161,'เจ้าพนักงานท้องถิ่น',paper)+pill(163,72,161,'สบส.',paper)],
  review:['ขอแก้เฉพาะรายการ','เจ้าหน้าที่ระบุเอกสารที่ขาดและเหตุผล ผู้ยื่นแก้รายการนั้นแล้วส่งกลับเข้าคำขอเดิม',()=>table(12,'checklist สปา',['นิติบุคคล ✓','แผนผังสถานที่ ✓','ผู้ดำเนินการ ✗'],2,rose)+arrow(156,56)+card(192,26,132,'สถานะ','ต้องแก้ไขข้อมูล',amber)],
  notify:['บอกสิ่งที่ต้องทำ ไม่ใช่แค่สถานะ','ข้อความบอกงานถัดไปและลิงก์กลับเข้าระบบ ไม่มีข้อมูลส่วนบุคคลในเนื้อความ',()=>phone(23,'แจ้งเตือน','แก้เอกสาร 1 รายการ')+arrow(132,56)+card(173,26,151,'งานถัดไป','แนบหลักฐานสปา',mint)],
  dashboard:['สถานะแยกรายคำขอ','แฟ้มยังไม่พร้อมเปิดกิจการจนทุกเรื่องผ่าน ความคืบหน้านับจากสถานะที่เสร็จจริง',()=>table(12,'HTL-DEMO-0001',['โรงแรม · พิจารณา','อาหาร · ออกแล้ว*','สปา · ต้องแก้ไข'],2,rose)+arrow(156,56)+card(192,26,132,'พร้อมเปิดกิจการ','ยังไม่ได้',amber)],
  renew:['เตือนก่อนครบกำหนด','วันหมดอายุมาจากหน่วยงานผู้ออก ระบบเตือน 30, 7 และ 1 วันก่อนครบกำหนด',()=>line('M30 60H310')+[[60,'30 วัน'],[170,'7 วัน'],[250,'1 วัน']].map(([x,t])=>`<circle cx="${x}" cy="60" r="7" fill="${amber}" stroke="${ink}" stroke-width="1.6"/>`+txt(x,38,t,12)).join('')+`<circle cx="300" cy="60" r="9" fill="${rose}" stroke="${ink}" stroke-width="1.6"/>`+txt(300,88,'ครบกำหนด',12)+txt(60,88,'เตือน',12)],
  docs:['checklist ตามเงื่อนไข','เอกสารบังคับยังขาด ระบบจึงยังไม่ส่งคำขอ และพาไปยังรายการที่ต้องแก้',()=>table(12,'ก่อนส่งคำขอ',['แฟ้มกิจการ ✓','เอกสารอาคาร ✓','ผู้ดำเนินการสปา ✗'],2,rose)+arrow(156,56)+card(192,26,132,'ผลการตรวจ','ขาด 1 รายการ',amber)],
  blocked:['รอเงื่อนไขก่อนหน้า','ถ้าผลตรวจอาคารยังไม่ผ่าน คำขอที่พึ่งพาหยุดรอ และไม่มีการออกเอกสารข้ามขั้น',()=>card(9,24,118,'ตรวจอาคาร','ยังไม่ผ่าน',rose)+arrow(137,54)+card(175,24,149,'คำขอโรงแรม','รอเงื่อนไขก่อนหน้า',amber)],
  inspect:['นัดตรวจและบันทึกผล','ผู้ยื่นเห็นวัน เวลา สถานที่ และขอเลื่อนได้ตามสิทธิ์ ผลตรวจบันทึกพร้อมข้อแก้ไข',()=>rect(14,12,112,88)+rect(14,12,112,24,blue,5)+txt(70,29,'นัดตรวจ',12)+[0,1,2,3].map(c=>[0,1].map(r=>rect(24+c*24,44+r*25,18,18,c===2&&r===0?mint:paper,3)).join('')).join('')+arrow(140,56)+card(178,26,146,'ผลตรวจสถานที่','บันทึกพร้อมข้อแก้ไข',mint)],
  fee:['อนุมัติ ชำระ แล้วจึงออกเอกสาร','แต่ละขั้นเป็นสถานะแยกกัน ผลชำระที่ยังไม่ยืนยันไม่ทำให้ขึ้น “ชำระแล้ว”',()=>pill(8,43,96,'อนุมัติแล้ว',blue)+arrow(108,55)+pill(138,43,82,'รอชำระ',amber)+arrow(224,55)+pill(254,43,80,'ออกเอกสาร',mint)+txt(170,95,'ชำระไม่สำเร็จ ≠ ไม่อนุญาต',12)],
  issue:['เอกสารตัวอย่างมีลายน้ำ','ต้นแบบออกได้เฉพาะเอกสารตัวอย่าง ไม่มีตราหน่วยงานหรือ QR ที่ใช้ได้จริง',()=>rect(96,8,148,96,'#FBFCFE')+txt(170,32,'ใบอนุญาตตัวอย่าง',13)+line('M112 44h116')+txt(170,64,'HTL-DEMO-0001',12)+`<text x="170" y="92" fill="#9F1239" font-size="13" font-weight="700" text-anchor="middle" font-family="inherit" transform="rotate(-8 170 88)">ไม่มีผลทางกฎหมาย</text>`],
};
export const routePictures=['assess','identity','case','route','review','notify','dashboard','renew'];
export const topicPictures=['assess','identity','docs','route','inspect','fee'];
export const buildPictures=['dashboard','docs','assess','case','identity','route','review','renew'];

export function drawPicture(container,key){
  if(!panels[key]) key='assess';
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
