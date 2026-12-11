import { L } from './assets/i18n.js';
// Entrepreneur journey storyboard: 9 scenes. Each scene names a pain point, what the
// proposed system does about it, and the expected outcome. Art uses icon tiles only
// (no people, no agency seals) so nothing reads as an official document.
const scenes=[
  [L('เริ่มต้นธุรกิจ', 'Starting the business'),L('อยากเปิดโรงแรม 60 ห้อง มีห้องอาหารและสปา', 'A 60-room hotel, a restaurant and a spa'),L('ผู้ประกอบการวางแผนโรงแรม 60 ห้อง พร้อมห้องอาหารและสปา แต่ยังไม่รู้ว่าบริการสามอย่างนี้ต้องผ่านหน่วยงานใดบ้าง', 'The operator plans a 60-room hotel with a restaurant and a spa, but does not yet know which agencies these three services must go through.'),L('รู้จุดเริ่มต้นจากหน้าเดียว', 'Knows where to start from one page')],
  [L('ค้นหาข้อมูล', 'Finding information'),L('ต้องติดต่อกี่หน่วยงานกันแน่?', 'How many agencies do I need?'),L('ข้อมูลอยู่หลายเว็บไซต์ ระบบรวมรายการตามเงื่อนไขของโครงการ พร้อมแหล่งอ้างอิงและวันที่ทบทวนข้อมูล', 'Information is spread over many websites. The system gathers one list for the project’s conditions, with sources and the date the information was reviewed.'),L('เลือกคำขอผิดน้อยลงตั้งแต่ต้น', 'Fewer wrong applications from the start')],
  [L('ประเมินกิจการ', 'Assessing the business'),L('พื้นที่ใช้สอยรวม… ยังไม่ทราบ', 'Total usable area… unknown'),L('ผู้ประกอบการระบุจำนวนห้อง พื้นที่ห้องอาหาร และประเภทสปา ข้อที่ยังไม่รู้เลือก “ยังไม่ทราบ” ได้', 'The operator enters the number of rooms, the restaurant area and the spa type. Anything not known yet can be marked “Unknown”.'),L('ผลประเมินไม่เดาจากข้อมูลที่ขาด', 'The assessment never guesses from missing data')],
  [L('เตรียมเอกสาร', 'Preparing documents'),L('ยังขาดเอกสารอะไรอีก?', 'What documents am I missing?'),L('ระบบสร้าง checklist ตามเงื่อนไขของแต่ละคำขอ และนำหลักฐานที่เคยยื่นกลับมาใช้ได้ตามสิทธิ์', 'The system builds a checklist for each application’s conditions and reuses evidence filed before, with permission.'),L('อัปโหลดเอกสารซ้ำน้อยลง', 'Fewer repeated uploads')],
  [L('ยื่นคำขอ', 'Submitting'),L('ข้อมูลไปถึงหน่วยงานที่ถูกต้องแน่นะ?', 'Will it reach the right agency?'),L('ก่อนส่ง ผู้ประกอบการตรวจสรุปข้อมูลและประกาศการใช้ข้อมูล เมื่อยืนยันแล้วได้ใบรับคำขอและเลขติดตามทันที', 'Before sending, the operator reviews a summary and the data use notice. Once confirmed, they get a receipt and a tracking number at once.'),L('มีหลักฐานการยื่นที่ติดตามได้', 'Proof of filing that can be tracked')],
  [L('เจ้าหน้าที่ตรวจ', 'Officer review'),L('กรุณาแนบหลักฐานผู้ดำเนินการสปา', 'Please attach the spa manager evidence'),L('เจ้าหน้าที่ตรวจแล้วขอเอกสารเพิ่มหนึ่งรายการ ผู้ประกอบการแก้เฉพาะรายการนั้น ไม่ต้องกรอกคำขอใหม่ทั้งหมด', 'The officer asks for one more document. The operator fixes only that item instead of filling in the whole application again.'),L('รอบการแก้ไขน้อยลง', 'Fewer rounds of corrections')],
  [L('นัดตรวจสถานที่', 'Site inspection'),L('ขอเลื่อนนัดได้ไหม?', 'Can I reschedule?'),L('หน่วยงานนัดตรวจสถานที่ ผู้ประกอบการเห็นวัน เวลา สถานที่ และช่องทางติดต่อ ขอเลื่อนนัดได้ตามสิทธิ์', 'The agency books a site inspection. The operator sees the date, time, place and contact channel, and can ask to reschedule where allowed.'),L('นัดพลาดและเวลารอคิวลดลง', 'Fewer missed appointments and shorter waits')],
  [L('ผลการพิจารณา', 'Decision'),L('ผ่านหรือยัง ยังขาดอะไร?', 'Approved yet? What is missing?'),L('ผลออกแยกรายคำขอ พร้อมเหตุผล และค่าธรรมเนียมเมื่อถึงขั้นที่กำหนด “อนุมัติแล้ว” ยังไม่เท่ากับ “ออกใบอนุญาตแล้ว”', 'Results come out per application, with reasons, and fees at the step where they are due. “Approved” is not the same as “License issued”.'),L('โทรถามสถานะน้อยลง', 'Fewer calls asking for status')],
  [L('ติดตามและต่ออายุ', 'Tracking and renewal'),L('อย่าให้ลืมวันต่ออายุ', 'Don’t miss the renewal date'),L('ใบอนุญาตตัวอย่างมีลายน้ำ “ไม่มีผลทางกฎหมาย” ระบบแสดงเงื่อนไขที่ยังค้าง และเตือนก่อนครบกำหนดต่ออายุ', 'The sample license carries the watermark “No legal effect”. The system shows outstanding conditions and reminds before renewal is due.'),L('ต่ออายุทันกำหนด เปิดกิจการตามแผน', 'Renewed on time, opened on plan')],
];
const tiles={project:['hotel',L('โครงการโรงแรม', 'Hotel project')],portal:['workflow',L('ระบบกลาง', 'Central hub')],wizard:['layout',L('แบบประเมิน', 'Assessment')],docs:['document-check',L('เอกสาร', 'Documents')],agency:['building',L('หน่วยงานผู้อนุญาต', 'Licensing agency')],calendar:['calendar',L('นัดตรวจสถานที่', 'Site inspection')],license:['license',L('ใบอนุญาตตัวอย่าง', 'Sample license')]};
const captions=Object.fromEntries(Object.entries(tiles).map(([k,[,name]])=>[k,name]));
// [from, to, packet label, pain point, what the system does]
const hops = [
  ['project','portal',L('แผนโครงการ', 'Project plan'),L('ข้อมูลกระจายหลายเว็บไซต์ ไม่รู้ว่าต้องเริ่มที่ไหน', 'Information is spread across many websites; no idea where to start'),L('หน้าเริ่มต้นบอกขอบเขตบริการ หน่วยงานที่เกี่ยวข้อง และปุ่มเริ่มประเมินโดยไม่ต้องล็อกอิน', 'A start page shows the service scope, the agencies involved and a button to start the assessment without logging in')],
  ['portal','agency',L('รายการตามเงื่อนไข', 'Conditional list'),L('เงื่อนไขของแต่ละหน่วยงานต่างกัน อ่านแล้วสับสน', 'Each agency’s conditions differ and are confusing to read'),L('แยกรายการเป็น ต้องดำเนินการ / ตรวจก่อนยื่น / ขึ้นกับเงื่อนไข พร้อม source ID', 'Splits the list into Required / Check before applying / Depends on conditions, each with a source ID')],
  ['project','wizard',L('ห้อง · พื้นที่ · บริการ', 'Rooms · area · services'),L('กลัวตอบผิดแล้วได้ผลประเมินผิด', 'Afraid a wrong answer gives a wrong assessment'),L('Wizard ถามเฉพาะข้อที่เปลี่ยนผล บอกเหตุผลที่ถาม และแยกผล “ต้องระบุข้อมูลเพิ่ม”', 'The wizard asks only questions that change the result, says why it asks, and separates out “More information needed”')],
  ['wizard','docs','checklist',L('ต้องเตรียมเอกสารชุดเดิมซ้ำหลายครั้ง', 'Preparing the same documents again and again'),L('คลังเอกสารที่อ้างอิงซ้ำได้ตามสิทธิ์ พร้อมเลขรุ่นและวันหมดอายุ', 'A document store that can be referenced again with permission, with version numbers and expiry dates')],
  ['docs','portal',L('ส่งคำขอ', 'Submit'),L('ไม่แน่ใจว่าข้อมูลไปถึงหน่วยงานที่ถูกต้อง', 'Not sure the data reaches the right agency'),L('หน้าตรวจสอบก่อนส่ง บอกว่าข้อมูลใดไปหน่วยงานใด และออกเลขรับคำขอทันที', 'A review page before sending shows which data goes to which agency, and issues a receipt number at once')],
  ['agency','project',L('ขอแก้เอกสาร', 'Fix request'),L('ถูกขอข้อมูลเพิ่มหลายรอบโดยไม่รู้เหตุผล', 'Asked for more information many times without knowing why'),L('คำขอแก้ระบุรายการ เหตุผล และกำหนดส่ง แล้วส่งกลับเข้าคำขอเดิม', 'A fix request names the item, the reason and the deadline, and goes back into the same application')],
  ['agency','calendar',L('วันนัดตรวจ', 'Inspection date'),L('ต้องประสานนัดตรวจกับหลายหน่วยงานเอง', 'Has to arrange inspections with several agencies alone'),L('ปฏิทินนัดตรวจ รายละเอียดนัด ช่องทางติดต่อ และการเตือนล่วงหน้า', 'An inspection calendar with appointment details, contact channels and reminders')],
  ['agency','portal',L('ผลรายคำขอ', 'Result per application'),L('ไม่รู้ว่าผลของแต่ละเรื่องอยู่ขั้นไหน', 'Does not know what stage each matter is at'),L('สถานะรายคำขอแบบข้อความ ไอคอน และสี พร้อมขั้นที่เหลือ', 'A status per application in text, icon and color, with the remaining steps')],
  ['portal','license',L('ใบอนุญาตตัวอย่าง', 'Sample license'),L('วันหมดอายุของเอกสารแต่ละใบไม่ตรงกัน', 'Each document expires on a different date'),L('หน้าติดตามอายุ เงื่อนไขที่ค้าง และเตือนต่ออายุตามวันที่หน่วยงานกำหนด', 'A page tracking validity and outstanding conditions, with renewal reminders on the dates the agency sets')],
];
const $ = id => document.getElementById(id);
const tabs = $('comic-scenes');
let index = 0, elapsed = 0, last = null, frame = 0, playing = false;
const duration = 6500;
const buttons = scenes.map(([title], i) => {
  const button = document.createElement('button');
  button.type = 'button';
  button.textContent = String(i + 1);
  button.setAttribute('aria-label', L('ฉาก ', 'Scene ') + (i+1) + ' ' + title);
  button.title = title;
  button.onclick = () => select(i);
  tabs.append(button);
  return button;
});
function renderScene() {
  const [title,speech,body] = scenes[index];
  const [from,to,label] = hops[index];
  const art = (id,x) => `<g transform="translate(${x} 44)"><rect width="86" height="86" rx="18" fill="#ffffff" stroke="#173B63" stroke-width="2"/><image href="/assets/hotel/icons/${tiles[id][0]}.svg" x="19" y="19" width="48" height="48"/></g>`;
  $('comic-art').innerHTML = `<svg viewBox="0 0 400 162" role="img"><title>${L(`${captions[from]} ส่ง ${label} ไปที่ ${captions[to]}`, `${captions[from]} sends ${label} to ${captions[to]}`)}</title><rect width="400" height="162" rx="14" fill="${['#E8F0FB','#E0F2F1','#EEF2F6'][index%3]}"/><g text-anchor="middle" fill="#172B42" font-family="inherit"><text x="200" y="29" font-size="15">${speech}</text>${art(from,14)}${art(to,300)}<path d="M111 89H286l-8-5m8 5-8 5" stroke="#526579" stroke-dasharray="5 5" fill="none"/><g id="comic-packet"><rect x="-9" y="-7" width="18" height="14" rx="3" fill="#087F82"/><path d="m-7-4 7 5 7-5" fill="none" stroke="white"/></g><text x="200" y="115" font-size="13">${label}</text><text x="57" y="152" font-size="12">${captions[from]}</text><text x="343" y="152" font-size="12">${captions[to]}</text></g></svg>`;
  $('comic-count').textContent = L('ฉาก ', 'Scene ') + (index+1) + L(' จาก 9', ' of 9');
  $('comic-name').textContent = title;
  $('comic-body').textContent = body;
  $('comic-in').textContent = L('ปัญหาที่พบ', 'Problem');
  $('comic-input').textContent = hops[index][3];
  $('comic-out').textContent = L('สิ่งที่ระบบช่วย', 'How the system helps');
  $('comic-output').textContent = hops[index][4];
  $('comic-status').textContent = L('ผลที่คาดหวัง · ', 'Expected result · ') + scenes[index][3];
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
  $('comic-play').textContent=on?L('Ⅱ หยุดอ่าน', 'Ⅱ Pause'):elapsed>=duration?L('↺ เล่นอีกครั้ง', '↺ Play again'):L('▶ เล่นต่อ', '▶ Continue');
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
