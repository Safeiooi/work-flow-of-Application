const scenes=[
  ['หนึ่งกล่องที่ตามรอยได้','mint','dish','เอากะเพราหนึ่งกล่องค่ะ','เราเลือกผัดกะเพราเพราะหนึ่งจานอธิบายได้ครบทั้งเมนู จำนวน ราคา และคนรับเงิน เมนูอื่นก็เดินทางแบบเดียวกัน มินเลือกเมนู M07 หนึ่งกล่อง ราคาในตัวอย่างคือ 65 บาท','ตะกร้า · M07 × 1'],
  ['กดยืนยันออเดอร์','mint','shop','ร้านได้รับรายการหรือยัง?','หน้าเว็บส่งรหัสเมนูและจำนวนไปที่ API ของร้าน เซิร์ฟเวอร์ตรวจบัญชีและอ่านราคาจากฐานข้อมูลของร้าน ก่อนบันทึกหัวออเดอร์กับรายการอาหาร','POST /orders → A1042 · 65 บาท'],
  ['เห็นเลขออเดอร์ก่อนจ่าย','shop','phone','ออเดอร์ A1042 รอชำระ','ร้านส่งเลขรายการกลับมาที่มือถือ ตอนนี้ร้านรู้ว่าลูกค้าสั่งอะไร แต่ยังไม่มีผลการชำระเงิน หน้าจอจึงแสดงปุ่มจ่าย 65 บาท','order = created · payment = unpaid'],
  ['แตะจ่าย 65 บาท','mint','phone','จ่ายด้วยบัตรใบนี้','ในตัวอย่างนี้มินเลือกบัตรและจ่ายแบบเรียกเก็บทันที เซิร์ฟเวอร์ตรวจเจ้าของออเดอร์ อ่านยอด 65 บาทจาก A1042 แล้วขอสร้างรายการชำระกับ Payment Gateway','A1042 → การชำระ P81 · THB 65.00'],
  ['Gateway รับข้อมูลบัตร','phone','gate','ส่งข้อมูลผ่านหน้าจ่ายเงิน','มินกรอกข้อมูลในแบบฟอร์มที่ผู้ให้บริการรับชำระดูแล ร้านอ้างถึงวิธีชำระด้วยรหัสแทนข้อมูลบัตร และผูก P81 กับออเดอร์เดิม เพื่อให้ติดตามผลได้แม้ปิดหน้าเว็บ','วิธีชำระแบบโทเคน + P81 → รออนุมัติ'],
  ['คำขอไปถึงธนาคาร','gate','bank','ขออนุมัติยอด 65 บาท','Gateway ส่งคำขอผ่านผู้ประมวลผลหรือธนาคารผู้รับบัตร และเครือข่ายบัตร ไปยังธนาคารผู้ออกบัตรของมิน ธนาคารตรวจสถานะบัตร วงเงิน และอาจขอให้มินยืนยันตัวตนเพิ่ม','Gateway → ผู้รับบัตร → เครือข่ายบัตร → ธนาคารผู้ออกบัตร'],
  ['ผลอนุมัติเดินทางกลับ','bank','gate','อนุมัติวงเงินแล้ว','ธนาคารตอบผลย้อนเส้นทางเดิม การอนุมัติเป็นการกันวงเงิน สำหรับตัวอย่างนี้ผู้ให้บริการดำเนินการเรียกเก็บต่อจนสำเร็จ ถ้าธนาคารปฏิเสธ ร้านคงออเดอร์ไว้ให้เลือกวิธีจ่ายใหม่','อนุมัติวงเงิน → เรียกเก็บสำเร็จ · P81'],
  ['ร้านตรวจผลจาก Gateway','gate','shop','ยืนยันผลของ P81','ผู้ให้บริการแจ้งผลมายังเซิร์ฟเวอร์ร้านผ่าน webhook ร้านตรวจลายเซ็น รหัสรายการ ยอดและสกุลเงินให้ตรงกับ A1042 แล้วบันทึกว่าจ่ายแล้ว หากได้รับเหตุการณ์เดิมซ้ำ ต้องไม่ออกใบเสร็จหรือส่งเข้าครัวซ้ำ','P81 สำเร็จ · 65 THB → A1042 paid'],
  ['มินได้ใบยืนยัน ร้านเริ่มทำอาหาร','slip','dish','รับชำระแล้วค่ะ','มือถืออ่านสถานะจากร้านแล้วแสดงใบยืนยัน A1042 ครัวจึงเริ่มทำผัดกะเพราหนึ่งกล่อง หากเน็ตมินหลุดหลังจ่าย ให้เปิดประวัติแล้วตรวจรายการเดิม การโอนยอดสุทธิเข้าบัญชีธนาคารของร้านเกิดตามรอบจ่ายของผู้ให้บริการ','มินเห็นใบยืนยัน · ร้านเห็นยอดที่ชำระ · ครัวรับ M07 × 1']
];
const captions={mint:'มิน · ลูกค้า',dish:'ผัดกะเพรา',phone:'มือถือของมิน',shop:'ร้านอาหาร',gate:'Payment Gateway',bank:'ธนาคารผู้ออกบัตร',slip:'ใบยืนยัน'};
const hops = [
  ['mint','phone','เมนู M07 × 1','การแตะเลือกกะเพรา 1 กล่อง','รายการในตะกร้า M07 × 1 ให้มินตรวจ'],
  ['phone','shop','POST /orders','รหัสเมนู M07 และจำนวน 1 กล่อง','คำสั่งบันทึกออเดอร์ A1042 พร้อมราคาจากฐานข้อมูล 65 บาท'],
  ['shop','phone','A1042 · unpaid','เลขออเดอร์ A1042 ยอด 65 บาท และสถานะรอชำระ','ปุ่ม “จ่าย 65 บาท” ให้มินยืนยัน'],
  ['mint','shop','จ่าย A1042','คำขอจากมือถือให้จ่ายออเดอร์ A1042','คำขอสร้างรายการชำระ 65 THB ไปที่ Gateway เพื่อรับรหัส P81'],
  ['phone','gate','ยืนยัน P81','ข้อมูลจากฟอร์มชำระเงินของ Gateway และรหัสรายการ P81','คำขอชำระด้วยวิธีชำระที่ผูกกับ P81 ไปยังผู้ประมวลผล'],
  ['gate','bank','ขออนุมัติ 65 THB','คำขออนุมัติ 65 บาท ผ่านธนาคารผู้รับบัตรและเครือข่ายบัตร','ผลอนุมัติหรือปฏิเสธ ย้อนกลับทางเครือข่ายบัตร'],
  ['bank','gate','อนุมัติ 65 THB','ผลอนุมัติวงเงินจากธนาคารผู้ออกบัตร','คำขอเรียกเก็บยอดที่อนุมัติ แล้วรอผลการเรียกเก็บ'],
  ['gate','shop','webhook · P81','เหตุการณ์ชำระสำเร็จของ P81 พร้อมลายเซ็นของ Gateway','สถานะ paid ลงฐานข้อมูลของ A1042 และรายการ M07 × 1 ให้ครัว'],
  ['shop','phone','A1042 · paid','ผลอ่านสถานะ A1042 จากร้าน ยอดชำระแล้ว 65 บาท','ใบยืนยันบนจอให้มินเห็นว่าออเดอร์เข้าสู่ครัวแล้ว']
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
  const [title,,,speech,body,status] = scenes[index];
  const [from,to,label,input,output] = hops[index];
  const art = (id,x) => `<g transform="translate(${x} 38) scale(.9)"><use href="./assets/krapao-comic.svg#${id}"/></g>`;
  $('comic-art').innerHTML = `<svg viewBox="0 0 400 162" role="img"><title>${captions[from]} ส่ง ${label} ไปที่ ${captions[to]}</title><rect width="400" height="162" rx="14" fill="${['#fff1d7','#f1eafd','#e3f4ee'][index%3]}"/><g text-anchor="middle" fill="#392d43" font-family="inherit"><text x="200" y="29" font-size="15">${speech}</text>${art(from,11)}${art(to,302)}<path d="M111 89H286l-8-5m8 5-8 5" stroke="#806780" fill="none"/><g id="comic-packet"><rect x="-9" y="-7" width="18" height="14" rx="3" fill="#682a86"/><path d="m-7-4 7 5 7-5" fill="none" stroke="white"/></g><text x="200" y="115" font-size="13">${label}</text><text x="57" y="148" font-size="12">${captions[from]}</text><text x="347" y="148" font-size="12">${captions[to]}</text></g></svg>`;
  $('comic-count').textContent = 'ฉาก ' + (index+1) + ' จาก 9';
  $('comic-name').textContent = title;
  $('comic-body').textContent = body;
  $('comic-in').textContent = captions[to] + ' รับอะไร';
  $('comic-input').textContent = input;
  $('comic-out').textContent = captions[to] + ' ส่งอะไรต่อ';
  $('comic-output').textContent = output;
  $('comic-status').textContent = status;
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
  $('comic-play').textContent=on?'Ⅱ หยุดดูข้อมูล':elapsed>=duration?'↺ เล่นอีกครั้ง':'▶ เล่นต่อ';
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
