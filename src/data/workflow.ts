export type Kind = 'start' | 'action' | 'decision' | 'system' | 'end'
export type Step = {
  id: string
  title: string
  role: string
  type: Kind
  description: string
  inputs?: string[]
  outputs?: string[]
  durationLabel?: string
  seconds?: number
  icon: string
  next: { to: string; label?: string; condition?: 'yes' | 'no' }[]
}
export type Status = {
  id: string
  label: string
  color: string
  from: string[]
}
export const app = {
  name: 'Workflow of Application',
  title: 'ตามรอยเงิน 65 บาท',
  subtitle: 'จากปุ่มสั่งอาหาร ถึงคำตอบของธนาคาร',
  intro:
    'ลองสั่งกะเพราหนึ่งกล่อง แล้วตามข้อมูลจากมือถือ ผ่านร้านและผู้รับชำระ ไปจนถึงธนาคาร เลือกผลอนุมัติเพื่อดูว่าหน้าจอลูกค้าเปลี่ยนอย่างไร',
  sample: { order: 'A1042', item: 'กะเพรา × 1', amount: '฿65.00' },
  version: '2.0',
  repo: 'https://github.com/Safeiooi/work-flow-of-Application'
}
const customer = 'ลูกค้า',
  shop = 'ร้านอาหาร',
  gateway = 'Payment Gateway',
  bank = 'ธนาคาร'
function step(
  id: string,
  title: string,
  role: string,
  type: Kind,
  description: string,
  input: string,
  output: string,
  seconds: number,
  to?: string
): Step {
  return {
    id,
    title,
    role,
    type,
    description,
    inputs: [input],
    outputs: [output],
    seconds,
    durationLabel: seconds + ' วินาที',
    icon: type,
    next: to ? [{ to }] : []
  }
}
export const steps: Step[] = [
  step(
    'cart',
    'เลือกกะเพรา',
    customer,
    'start',
    'มินเลือกกะเพรา 1 กล่อง มือถือเก็บรหัสเมนูและจำนวนไว้ในตะกร้า',
    'เมนู M07',
    'M07 × 1',
    4,
    'order'
  ),
  step(
    'order',
    'ยืนยันออเดอร์',
    customer,
    'action',
    'มือถือส่งรายการให้ร้านผ่าน API เซิร์ฟเวอร์จะเป็นผู้ตรวจราคาอีกครั้ง',
    'ตะกร้าของมิน',
    'POST /orders · M07 × 1',
    3,
    'save'
  ),
  step(
    'save',
    'บันทึกออเดอร์',
    shop,
    'system',
    'ร้านอ่านราคาจากฐานข้อมูล บันทึกออเดอร์ แล้วส่งเลขอ้างอิงและยอดกลับให้มือถือ',
    'รหัสเมนู M07 และจำนวน 1',
    'A1042 · รอชำระ 65 บาท',
    1,
    'pay'
  ),
  step(
    'pay',
    'แตะจ่ายเงิน',
    customer,
    'action',
    'มินกดจ่าย 65 บาท ร้านตรวจยอดแล้วเปิดรายการชำระ มินยืนยันบัตรบนหน้าจ่ายของผู้ให้บริการ',
    'ออเดอร์ A1042',
    'รายการชำระ P81 · THB 65',
    5,
    'authorize'
  ),
  step(
    'authorize',
    'ขออนุมัติวงเงิน',
    gateway,
    'system',
    'ผู้รับชำระส่งยอดผ่านผู้ประมวลผลและเครือข่ายบัตรไปยังธนาคารผู้ออกบัตร',
    'P81 และวิธีชำระที่ผูกไว้',
    'คำขออนุมัติ 65 บาท',
    2,
    'bank'
  ),
  {
    ...step(
      'bank',
      'อนุมัติวงเงิน?',
      bank,
      'decision',
      'ธนาคารตรวจบัตรและวงเงิน ลองเลือกคำตอบเพื่อเปรียบเทียบสิ่งที่ร้านและลูกค้าจะเห็น',
      'คำขออนุมัติ 65 บาท',
      'ผลอนุมัติหรือปฏิเสธ',
      2
    ),
    next: [
      { to: 'capture', condition: 'yes', label: 'อนุมัติ' },
      { to: 'decline', condition: 'no', label: 'ปฏิเสธ' }
    ]
  },
  step(
    'capture',
    'เรียกเก็บเงิน',
    gateway,
    'system',
    'เมื่อได้ผลอนุมัติ ผู้รับชำระดำเนินการเรียกเก็บ เมื่อสำเร็จจึงส่งเหตุการณ์ให้ร้าน',
    'ผลอนุมัติวงเงิน P81',
    'webhook · payment.succeeded',
    2,
    'paid'
  ),
  step(
    'paid',
    'ยืนยันยอดให้ครัว',
    shop,
    'system',
    'ร้านตรวจลายเซ็นและยอดเงิน บันทึกสถานะชำระแล้วครั้งเดียว ก่อนส่งรายการเข้าครัว',
    'เหตุการณ์ P81 · THB 65',
    'A1042 paid · ครัวรับ M07 × 1',
    1,
    'receipt'
  ),
  step(
    'receipt',
    'รับใบยืนยัน',
    customer,
    'end',
    'มือถืออ่านผลจากร้าน มินเห็นใบยืนยันและครัวเริ่มทำอาหาร ส่วนเงินเข้าบัญชีร้านตามรอบโอน',
    'A1042 paid',
    'ใบยืนยัน 65 บาท',
    1
  ),
  step(
    'decline',
    'แจ้งผลปฏิเสธ',
    gateway,
    'system',
    'ผู้รับชำระส่งผลปฏิเสธให้ร้าน ร้านบันทึกว่าความพยายามจ่ายครั้งนี้ล้มเหลว',
    'ธนาคารปฏิเสธ P81',
    'ผลชำระไม่สำเร็จสำหรับ A1042',
    2,
    'retry'
  ),
  step(
    'retry',
    'เลือกวิธีจ่ายใหม่',
    customer,
    'end',
    'มือถืออ่านสถานะจากร้าน มินเห็นว่าออเดอร์เดิมยังรอชำระและเลือกบัตรใบอื่นได้',
    'A1042 ยังรอชำระ',
    'หน้าจอให้เลือกวิธีจ่ายใหม่',
    1
  )
]
export const statuses: Status[] = [
  { id: 'draft', label: 'ในตะกร้า', color: 'neutral', from: ['cart'] },
  { id: 'waiting', label: 'รอชำระ', color: 'neutral', from: ['save', 'pay'] },
  {
    id: 'processing',
    label: 'รอผลธนาคาร',
    color: 'neutral',
    from: ['authorize', 'bank']
  },
  { id: 'paid', label: 'ชำระแล้ว', color: 'success', from: ['paid', 'receipt'] },
  {
    id: 'failed',
    label: 'จ่ายไม่สำเร็จ',
    color: 'error',
    from: ['decline', 'retry']
  }
]
export const faq = [
  [
    'ทำไมร้านต้องตรวจราคาเอง?',
    'มือถือส่งรหัสเมนูและจำนวน ร้านอ่านราคาปัจจุบันจากฐานข้อมูลก่อนคำนวณยอดที่จะเรียกเก็บ'
  ],
  [
    'ปิดหน้าจอหลังจ่าย ร้านรู้ผลได้อย่างไร?',
    'ผู้รับชำระส่ง webhook มาที่ร้านโดยตรง เมื่อกลับมาเปิดแอป มือถืออ่านสถานะที่ร้านบันทึกไว้'
  ],
  [
    'เวลาที่เห็นเป็นเวลาจริงหรือเปล่า?',
    'เวลาในบทเรียนเป็นเวลาสมมติสำหรับเปรียบเทียบแต่ละเส้นทาง ยอดเงินและรหัสออเดอร์เป็นข้อมูลตัวอย่างทั้งหมด'
  ]
]
export const roles = [...new Set(steps.map((s) => s.role))]
export const first = steps.find((s) => s.type === 'start')!
export const get = (id: string) => steps.find((s) => s.id === id)!
export const kindLabel: Record<Kind, string> = {
  start: 'จุดเริ่ม',
  action: 'การกระทำ',
  system: 'ระบบประมวลผล',
  decision: 'จุดตัดสินใจ',
  end: 'จุดสิ้นสุด'
}
export function pathTime(s = first, seen = new Set<string>()): number {
  if (seen.has(s.id)) return 0
  return (
    (s.seconds || 0) +
    Math.max(
      0,
      ...s.next.map((n) => pathTime(get(n.to), new Set([...seen, s.id])))
    )
  )
}

export const roleSymbols: Record<string, string> = {
  [customer]: 'M8 2h12v24H8z M11 5h6 M13 22h2',
  [shop]:
    'M3 12l3-8h17l3 8 M5 12v13h19V12 M10 25v-8h6v8 M3 12q3 4 6 0q3 4 6 0q3 4 6 0q3 4 5 0',
  [gateway]: 'M2 10h15l-4-4 M17 10l-4 4 M26 20H11l4 4 M11 20l4-4',
  [bank]: 'M2 10l12-7 12 7z M5 24h19 M7 13v8 M14 13v8 M21 13v8'
}
