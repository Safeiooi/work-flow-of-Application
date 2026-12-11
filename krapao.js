// Entrepreneur journey storyboard: 9 scenes. Each scene names a pain point, what the
// proposed system does about it, and the expected outcome. Art uses icon tiles only
// (no people, no agency seals) so nothing reads as an official document.
const scenes=[
  ['เริ่มต้นธุรกิจ','อยากเปิดโรงแรม 60 ห้อง มีห้องอาหารและสปา','ผู้ประกอบการวางแผนโรงแรม 60 ห้อง พร้อมห้องอาหารและสปา แต่ยังไม่รู้ว่าบริการสามอย่างนี้ต้องผ่านหน่วยงานใดบ้าง','รู้จุดเริ่มต้นจากหน้าเดียว'],
  ['ค้นหาข้อมูล','ต้องติดต่อกี่หน่วยงานกันแน่?','ข้อมูลอยู่หลายเว็บไซต์ ระบบรวมรายการตามเงื่อนไขของโครงการ พร้อมแหล่งอ้างอิงและวันที่ทบทวนข้อมูล','เลือกคำขอผิดน้อยลงตั้งแต่ต้น'],
  ['ประเมินกิจการ','พื้นที่ใช้สอยรวม… ยังไม่ทราบ','ผู้ประกอบการระบุจำนวนห้อง พื้นที่ห้องอาหาร และประเภทสปา ข้อที่ยังไม่รู้เลือก “ยังไม่ทราบ” ได้','ผลประเมินไม่เดาจากข้อมูลที่ขาด'],
  ['เตรียมเอกสาร','ยังขาดเอกสารอะไรอีก?','ระบบสร้าง checklist ตามเงื่อนไขของแต่ละคำขอ และนำหลักฐานที่เคยยื่นกลับมาใช้ได้ตามสิทธิ์','อัปโหลดเอกสารซ้ำน้อยลง'],
  ['ยื่นคำขอ','ข้อมูลไปถึงหน่วยงานที่ถูกต้องแน่นะ?','ก่อนส่ง ผู้ประกอบการตรวจสรุปข้อมูลและประกาศการใช้ข้อมูล เมื่อยืนยันแล้วได้ใบรับคำขอและเลขติดตามทันที','มีหลักฐานการยื่นที่ติดตามได้'],
  ['เจ้าหน้าที่ตรวจ','กรุณาแนบหลักฐานผู้ดำเนินการสปา','เจ้าหน้าที่ตรวจแล้วขอเอกสารเพิ่มหนึ่งรายการ ผู้ประกอบการแก้เฉพาะรายการนั้น ไม่ต้องกรอกคำขอใหม่ทั้งหมด','รอบการแก้ไขน้อยลง'],
  ['นัดตรวจสถานที่','ขอเลื่อนนัดได้ไหม?','หน่วยงานนัดตรวจสถานที่ ผู้ประกอบการเห็นวัน เวลา สถานที่ และช่องทางติดต่อ ขอเลื่อนนัดได้ตามสิทธิ์','นัดพลาดและเวลารอคิวลดลง'],
  ['ผลการพิจารณา','ผ่านหรือยัง ยังขาดอะไร?','ผลออกแยกรายคำขอ พร้อมเหตุผล และค่าธรรมเนียมเมื่อถึงขั้นที่กำหนด “อนุมัติแล้ว” ยังไม่เท่ากับ “ออกใบอนุญาตแล้ว”','โทรถามสถานะน้อยลง'],
  ['ติดตามและต่ออายุ','อย่าให้ลืมวันต่ออายุ','ใบอนุญาตตัวอย่างมีลายน้ำ “ไม่มีผลทางกฎหมาย” ระบบแสดงเงื่อนไขที่ยังค้าง และเตือนก่อนครบกำหนดต่ออายุ','ต่ออายุทันกำหนด เปิดกิจการตามแผน'],
];
const tiles={project:['hotel','โครงการโรงแรม'],portal:['workflow','ระบบกลาง'],wizard:['layout','แบบประเมิน'],docs:['document-check','เอกสาร'],agency:['building','หน่วยงานผู้อนุญาต'],calendar:['calendar','นัดตรวจสถานที่'],license:['license','ใบอนุญาตตัวอย่าง']};
const captions=Object.fromEntries(Object.entries(tiles).map(([k,[,name]])=>[k,name]));
// [from, to, packet label, pain point, what the system does]
const hops = [
  ['project','portal','แผนโครงการ','ข้อมูลกระจายหลายเว็บไซต์ ไม่รู้ว่าต้องเริ่มที่ไหน','หน้าเริ่มต้นบอกขอบเขตบริการ หน่วยงานที่เกี่ยวข้อง และปุ่มเริ่มประเมินโดยไม่ต้องล็อกอิน'],
  ['portal','agency','รายการตามเงื่อนไข','เงื่อนไขของแต่ละหน่วยงานต่างกัน อ่านแล้วสับสน','แยกรายการเป็น ต้องดำเนินการ / ตรวจก่อนยื่น / ขึ้นกับเงื่อนไข พร้อม source ID'],
  ['project','wizard','ห้อง · พื้นที่ · บริการ','กลัวตอบผิดแล้วได้ผลประเมินผิด','Wizard ถามเฉพาะข้อที่เปลี่ยนผล บอกเหตุผลที่ถาม และแยกผล “ต้องระบุข้อมูลเพิ่ม”'],
  ['wizard','docs','checklist','ต้องเตรียมเอกสารชุดเดิมซ้ำหลายครั้ง','คลังเอกสารที่อ้างอิงซ้ำได้ตามสิทธิ์ พร้อมเลขรุ่นและวันหมดอายุ'],
  ['docs','portal','ส่งคำขอ','ไม่แน่ใจว่าข้อมูลไปถึงหน่วยงานที่ถูกต้อง','หน้าตรวจสอบก่อนส่ง บอกว่าข้อมูลใดไปหน่วยงานใด และออกเลขรับคำขอทันที'],
  ['agency','project','ขอแก้เอกสาร','ถูกขอข้อมูลเพิ่มหลายรอบโดยไม่รู้เหตุผล','คำขอแก้ระบุรายการ เหตุผล และกำหนดส่ง แล้วส่งกลับเข้าคำขอเดิม'],
  ['agency','calendar','วันนัดตรวจ','ต้องประสานนัดตรวจกับหลายหน่วยงานเอง','ปฏิทินนัดตรวจ รายละเอียดนัด ช่องทางติดต่อ และการเตือนล่วงหน้า'],
  ['agency','portal','ผลรายคำขอ','ไม่รู้ว่าผลของแต่ละเรื่องอยู่ขั้นไหน','สถานะรายคำขอแบบข้อความ ไอคอน และสี พร้อมขั้นที่เหลือ'],
  ['portal','license','ใบอนุญาตตัวอย่าง','วันหมดอายุของเอกสารแต่ละใบไม่ตรงกัน','หน้าติดตามอายุ เงื่อนไขที่ค้าง และเตือนต่ออายุตามวันที่หน่วยงานกำหนด'],
];
const $ = id => document.getElementById(id);
const tabs = $('comic-scenes');
let index = 0, elapsed = 0, last = null, frame = 0, playing = false;
const duration = 6500;
const buttons = scenes.map(([title], i) => {
  const button = document.createElement('button');
  button.type = 'button';
  button.textContent = String(i + 1);
  button.setAttribute('aria-label', 'ฉาก ' + (i+1) + ' ' + title);
  button.title = title;
  button.onclick = () => select(i);
  tabs.append(button);
  return button;
});
function renderScene() {
  const [title,speech,body] = scenes[index];
  const [from,to,label] = hops[index];
  const art = (id,x) => `<g transform="translate(${x} 44)"><rect width="86" height="86" rx="18" fill="#ffffff" stroke="#173B63" stroke-width="2"/><image href="/assets/hotel/icons/${tiles[id][0]}.svg" x="19" y="19" width="48" height="48"/></g>`;
  $('comic-art').innerHTML = `<svg viewBox="0 0 400 162" role="img"><title>${captions[from]} ส่ง ${label} ไปที่ ${captions[to]}</title><rect width="400" height="162" rx="14" fill="${['#E8F0FB','#E0F2F1','#EEF2F6'][index%3]}"/><g text-anchor="middle" fill="#172B42" font-family="inherit"><text x="200" y="29" font-size="15">${speech}</text>${art(from,14)}${art(to,300)}<path d="M111 89H286l-8-5m8 5-8 5" stroke="#526579" stroke-dasharray="5 5" fill="none"/><g id="comic-packet"><rect x="-9" y="-7" width="18" height="14" rx="3" fill="#087F82"/><path d="m-7-4 7 5 7-5" fill="none" stroke="white"/></g><text x="200" y="115" font-size="13">${label}</text><text x="57" y="152" font-size="12">${captions[from]}</text><text x="343" y="152" font-size="12">${captions[to]}</text></g></svg>`;
  $('comic-count').textContent = 'ฉาก ' + (index+1) + ' จาก 9';
  $('comic-name').textContent = title;
  $('comic-body').textContent = body;
  $('comic-in').textContent = 'ปัญหาที่พบ';
  $('comic-input').textContent = hops[index][3];
  $('comic-out').textContent = 'สิ่งที่ระบบช่วย';
  $('comic-output').textContent = hops[index][4];
  $('comic-status').textContent = 'ผลที่คาดหวัง · ' + scenes[index][3];
  buttons.forEach((b,i) => b.setAttribute('aria-current',String(i===index)));
  $('comic-prev').disabled = index === 0;
  $('comic-next').disabled = index === scenes.length-1;
  paint();
}
function paint() {
  $('comic-packet').setAttribute('transform', 'translate(' + (112+166*Math.min(1,elapsed/(duration*.8))) + ' 89)');
}
function tick(now) {
  if (last !== null) elapsed += now-last;
  last = now;
  if (elapsed >= duration) {
    if (index === scenes.length-1) {elapsed=duration; paint(); setPlaying(false); return;}
    index++; elapsed=0; renderScene();
  } else paint();
  frame=requestAnimationFrame(tick);
}
function setPlaying(on) {
  cancelAnimationFrame(frame);
  playing=on; last=null;
  $('comic-play').textContent=on?'Ⅱ หยุดอ่าน':elapsed>=duration?'↺ เล่นอีกครั้ง':'▶ เล่นต่อ';
  if(on) frame=requestAnimationFrame(tick);
}
function select(i) {
  index=i; elapsed=0; setPlaying(false); renderScene();
}
$('comic-prev').onclick=()=>select(index-1);
$('comic-next').onclick=()=>select(index+1);
$('comic-play').onclick=()=>{
  if (!playing && elapsed>=duration) select(0);
  setPlaying(!playing);
};
renderScene();
const observer = new IntersectionObserver(entries=>{
  if (!entries.some(entry=>entry.isIntersecting)) return;
  observer.disconnect();
  if (!matchMedia('(prefers-reduced-motion: reduce)').matches) setPlaying(true);
});
observer.observe($('comic-art'));
document.addEventListener('visibilitychange',()=>{if(document.hidden) last=null;});
