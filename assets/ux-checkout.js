const screen = document.querySelector('#ux-screen')
const outcome = document.querySelector('#ux-outcome')
const states = {
  review: ['ตรวจรายการ', 'ข้าวผัดกะเพรา × 1', 'ยอดรวม 65 บาท · บัตรตัวอย่าง', 'จ่าย 65 บาท'],
  waiting: ['กำลังตรวจสอบยอด', 'ส่งคำขอชำระ 65 บาทแล้ว', 'ร้านกำลังรอผลของ A1042 กลับมาตรวจรายการนี้ได้', 'ตรวจสถานะออเดอร์'],
  paid: ['✓ ชำระแล้ว', 'ใบยืนยัน A1042 · 65 บาท', 'ร้านรับออเดอร์กะเพรา 1 กล่องแล้ว', 'ดูสถานะออเดอร์'],
  kitchen: ['ครัวรับออเดอร์แล้ว', 'กะเพรา × 1 · A1042', 'ยอดชำระ 65 บาท', 'ดูใบยืนยัน'],
  declined: ['จ่ายไม่สำเร็จ', 'ธนาคารปฏิเสธรายการนี้', 'ออเดอร์ A1042 ยังรอชำระ เลือกบัตรอีกใบเพื่อเริ่มใหม่', 'เลือกวิธีจ่ายใหม่'],
  method: ['เลือกวิธีจ่ายใหม่', 'ออเดอร์ A1042 · 65 บาท', 'ทดลองใช้บัตรสำรองสำหรับออเดอร์เดิม', 'ใช้บัตรสำรอง']
}
let state = 'review'
let backup = false
let checks = 0
function render() {
  const [title, line, detail, action] = states[state]
  const heading = document.createElement('h3')
  heading.textContent = title
  const description = document.createElement('p')
  description.textContent = line
  const note = document.createElement('p')
  note.textContent = state === 'review' && backup ? 'ยอดรวม 65 บาท · บัตรสำรอง' : detail
  if (state === 'waiting' && checks) note.textContent = 'ตรวจครั้งที่ ' + checks + ' · ร้านยังไม่ได้รับผลของ A1042'
  const button = document.createElement('button')
  button.type = 'button'
  button.textContent = action
  button.onclick = () => {
    if (state === 'review') { state = 'waiting'; checks = 0 }
    else if (state === 'waiting') { state = outcome.value; checks++ }
    else if (state === 'declined') state = 'method'
    else if (state === 'method') { backup = true; state = 'review' }
    else state = state === 'paid' ? 'kitchen' : 'paid'
    render()
    screen.querySelector('button').focus({preventScroll:true})
  }
  screen.replaceChildren(heading, description, note, button)
}
document.querySelector('#ux-reset').onclick = () => {
  state = 'review'; checks = 0; backup = false; outcome.value = 'paid'; render()
}
render()
