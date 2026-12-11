import { L } from '../lib/i18n'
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
  name: L('ระบบขอใบอนุญาตโรงแรม', 'Hotel License Application System'),
  title: L('โรงแรม 60 ห้อง ต้องขออนุญาตอะไร', 'What does a 60-room hotel need to apply for'),
  subtitle: L('และต้องติดต่อหน่วยงานใดบ้าง', 'and which agencies does it deal with?'),
  intro:
    L('ผู้ประกอบการต้องการเปิดโรงแรม 60 ห้อง พร้อมห้องอาหารและสปา ลองตามเส้นทางคัดกรองจากข้อมูลโครงการไปจนถึงหน่วยงานที่รับคำขอแต่ละเรื่อง แล้วเลือกผลที่จุดตัดสินใจเพื่อดูว่าคำขอเปลี่ยนเส้นทางอย่างไร', 'An operator wants to open a 60-room hotel with a restaurant and a spa. Follow the screening route from the project details to the agency that handles each application, then pick an outcome at each decision point to see how the application changes course.'),
  sample: {
    order: 'HTL-DEMO-0001',
    item: L('60 ห้อง · ห้องอาหาร 150 ตร.ม. · สปา', '60 rooms · 150 sq m restaurant · spa'),
    amount: L('ข้อมูลสมมติ', 'Fictional data')
  },
  disclaimer: L('กรณีศึกษาเพื่อการนำเสนอ — ไม่ใช่ระบบราชการจริง', 'Case study for presentation — not a real government system'),
  version: '3.0',
  repo: 'https://github.com/Safeiooi/work-flow-of-Application'
}
const owner = L('ผู้ประกอบการ', 'Operator'),
  hub = L('ระบบกลาง', 'Central system'),
  dopa = L('นายทะเบียนโรงแรม', 'Hotel registrar'),
  local = L('เจ้าพนักงานท้องถิ่น', 'Local official'),
  hss = L('สบส.', 'HSS')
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
    durationLabel: L('จำลอง ' + seconds + ' วินาที', 'Simulated ' + seconds + ' s'),
    icon: type,
    next: to ? [{ to }] : []
  }
}
export const steps: Step[] = [
  step(
    'profile',
    L('กรอกข้อมูลโครงการ', 'Enter project details'),
    owner,
    'start',
    L('ผู้ประกอบการตอบแบบประเมินโดยยังไม่ต้องเข้าสู่ระบบ ระบุห้องพัก 60 ห้อง ห้องอาหาร และสปาเพื่อสุขภาพ ข้อที่ยังไม่รู้เลือก “ยังไม่ทราบ” ได้', 'The operator answers the assessment without signing in: 60 rooms, a restaurant and a health spa. Any question they cannot answer yet can be marked “Unknown”.'),
    L('โครงการ HTL-DEMO-0001 (ข้อมูลสมมติ)', 'Project HTL-DEMO-0001 (fictional data)'),
    'rooms=60 · food=yes · spa=health_spa',
    4,
    'classify'
  ),
  step(
    'classify',
    L('จัดประเภทโรงแรม', 'Classify the hotel'),
    hub,
    'system',
    L('กฎตรวจว่ามีห้องอาหาร แต่ยังไม่พบห้องประชุมสัมมนาหรือสถานบริการตามกฎหมาย จึงเสนอโรงแรมประเภท 2 เบื้องต้น พร้อมแสดงแหล่งกฎ [S1]', 'The rules find a restaurant but no meeting rooms or legally defined entertainment venue, so they suggest a provisional Type 2 hotel and show the rule source [S1]'),
    L('ห้องพัก + อาหาร · ไม่มีห้องประชุมหรือสถานบริการ', 'Rooms + food · no meeting rooms or entertainment venue'),
    L('HOTEL · ประเภท 2 เบื้องต้น', 'HOTEL · provisional Type 2'),
    2,
    'building'
  ),
  {
    ...step(
      'building',
      L('อาคารใช้เป็นโรงแรมได้?', 'Can the building be used as a hotel?'),
      local,
      'decision',
      L('เจ้าพนักงานท้องถิ่นตรวจการอนุญาตก่อสร้าง ดัดแปลง หรือเปลี่ยนการใช้อาคาร และผังเมืองของแปลง ลองเลือกผลเพื่อดูว่าคำขออื่นเดินต่อหรือต้องรอ [S4]', 'The local official checks permission to build, alter or change the use of the building, and the zoning of the plot. Pick an outcome to see whether the other applications go ahead or wait [S4]'),
      L('หลักฐานการใช้อาคาร · ผังเมือง', 'Proof of building use · zoning'),
      L('ผ่านเงื่อนไข หรือรอเงื่อนไขก่อนหน้า', 'Passes, or waits on a prior condition'),
      3
    ),
    next: [
      { to: 'hotel', condition: 'yes', label: L('ผ่าน', 'Passes') },
      { to: 'blocked', condition: 'no', label: L('ยังไม่ผ่าน', 'Not yet') }
    ]
  },
  step(
    'hotel',
    L('ยื่นใบอนุญาตโรงแรม', 'Apply for the hotel license'),
    dopa,
    'action',
    L('ระบบส่งคำขอย่อยถึงนายทะเบียนโรงแรมของกรมการปกครองตามท้องที่ ในกรุงเทพฯ ติดต่อส่วนกลาง ต่างจังหวัดติดต่อที่ว่าการอำเภอ เจ้าหน้าที่ตรวจเอกสารและนัดตรวจสถานที่', 'The system sends a sub-application to the Department of Provincial Administration hotel registrar for the area: the central office in Bangkok, or the district office in other provinces. Officers check the documents and book a site inspection.'),
    L('คำขอย่อย HOTEL · ประเภท 2', 'HOTEL sub-application · Type 2'),
    L('สถานะ “กำลังพิจารณา”', 'Status “Under review”'),
    3,
    'food'
  ),
  {
    ...step(
      'food',
      L('ห้องอาหารเกิน 200 ตร.ม.?', 'Restaurant over 200 sq m?'),
      hub,
      'decision',
      L('กฎแยกเส้นทางตามพื้นที่ประกอบการ ไม่เกิน 200 ตร.ม. ใช้การแจ้ง เกิน 200 ตร.ม. ขอใบอนุญาต ถ้ายังไม่ทราบพื้นที่ ระบบแสดงทั้งสองทางและรอข้อมูล [S2]', 'The rules split the route by floor area: up to 200 sq m needs a notification, over 200 sq m needs a license. If the area is unknown, the system shows both routes and waits for the figure [S2]'),
      L('พื้นที่ห้องอาหาร (ตัวอย่าง 150 ตร.ม.)', 'Restaurant floor area (example: 150 sq m)'),
      L('การแจ้ง หรือใบอนุญาต อย่างใดอย่างหนึ่ง', 'Either a notification or a license'),
      2
    ),
    next: [
      { to: 'foodPermit', condition: 'yes', label: L('เกิน 200 ตร.ม.', 'Over 200 sq m') },
      { to: 'foodNotice', condition: 'no', label: L('ไม่เกิน 200 ตร.ม.', 'Up to 200 sq m') }
    ]
  },
  step(
    'foodPermit',
    L('ขอใบอนุญาตจำหน่ายอาหาร', 'Apply for a food premises license'),
    local,
    'action',
    L('ยื่นต่อเทศบาล อบต. หรือสำนักงานเขตตามพื้นที่ เจ้าหน้าที่ตรวจสุขลักษณะของสถานที่ก่อนออกใบอนุญาตจัดตั้งสถานที่จำหน่ายอาหาร', 'Filed with the municipality, Subdistrict Administrative Organization or Bangkok district office for the area. Officers inspect the hygiene of the premises before issuing a license to establish a food premises.'),
    L('พื้นที่ห้องอาหารเกิน 200 ตร.ม.', 'Restaurant floor area over 200 sq m'),
    L('คำขอย่อย FOOD_PERMIT', 'FOOD_PERMIT sub-application'),
    3,
    'spa'
  ),
  step(
    'foodNotice',
    L('แจ้งจัดตั้งที่จำหน่ายอาหาร', 'Notify the food premises'),
    local,
    'action',
    L('ห้องอาหาร 150 ตร.ม. ในตัวอย่างใช้การแจ้ง ท้องถิ่นออกหนังสือรับรองการแจ้ง ไม่ต้องขอใบอนุญาตอีกใบสำหรับสถานที่เดียวกัน', 'The 150 sq m restaurant in this example only needs a notification. The local authority issues a notification certificate, so no separate license is needed for the same premises.'),
    L('พื้นที่ห้องอาหาร 150 ตร.ม.', 'Restaurant floor area 150 sq m'),
    L('หนังสือรับรองการแจ้ง (จำลอง)', 'Notification certificate (simulated)'),
    2,
    'spa'
  ),
  step(
    'spa',
    L('ขอใบอนุญาตกิจการสปา', 'Apply for the spa business license'),
    hss,
    'action',
    L('สปาเพื่อสุขภาพยื่นต่อกรมสนับสนุนบริการสุขภาพหรือสำนักงานสาธารณสุขจังหวัด ระบบไม่จัดสปาเป็นสถานบริการตามกฎหมายโดยอัตโนมัติ [S3]', 'A health spa applies to the Department of Health Service Support or the Provincial Public Health Office. The system never classes a spa as a legal entertainment venue automatically [S3]'),
    L('ประเภทสปา: เพื่อสุขภาพ', 'Spa type: health'),
    L('คำขอย่อย SPA', 'SPA sub-application'),
    3,
    'staff'
  ),
  step(
    'staff',
    L('ตรวจผู้ดำเนินการและผู้ให้บริการ', 'Check spa manager and service providers'),
    hss,
    'system',
    L('ตรวจใบอนุญาตผู้ดำเนินการสปาและหลักฐานขึ้นทะเบียนผู้ให้บริการ แยกจากใบอนุญาตกิจการ ถ้าหลักฐานขาด คำขอสปาขึ้น “ต้องแก้ไขข้อมูล”', 'Checks the spa manager license and the registration evidence of service providers, separately from the business license. If evidence is missing, the spa application shows “Correction required”'),
    L('รายชื่อผู้ดำเนินการและผู้ให้บริการ (สมมติ)', 'Names of the spa manager and service providers (fictional)'),
    L('หลักฐานครบ หรือ “ต้องแก้ไขข้อมูล”', 'Evidence complete, or “Correction required”'),
    2,
    'conditions'
  ),
  step(
    'conditions',
    L('ตรวจเงื่อนไขเพิ่มเติม', 'Check further conditions'),
    hub,
    'system',
    L('EIA ใช้เกณฑ์ทั่วไป 80 ห้องขึ้นไป หรือพื้นที่ใช้สอย 4,000 ตร.ม. ขึ้นไป โครงการนี้มี 60 ห้องแต่ยังไม่ทราบพื้นที่ใช้สอย จึงรอข้อมูล ส่วนการขายสุราและสถานบริการตรวจเมื่อเข้าข่าย [S5][S6]', 'The general EIA threshold is 80 rooms or more, or 4,000 sq m or more of usable floor area. This project has 60 rooms but its usable area is unknown, so it waits for the figure. Liquor sales and entertainment venues are checked only when they apply [S5][S6]'),
    L('rooms=60 · พื้นที่ใช้สอยรวม = ยังไม่ทราบ', 'rooms=60 · total usable area = unknown'),
    L('EIA รอข้อมูล · ขายสุรา ไม่เกี่ยวข้อง', 'EIA awaiting data · liquor sales not applicable'),
    2,
    'track'
  ),
  step(
    'track',
    L('ติดตามผลรายคำขอ', 'Track each application'),
    owner,
    'end',
    L('ผู้ประกอบการเห็นสถานะแยกรายคำขอ หน่วยงานที่รับผิดชอบ และสิ่งที่ต้องทำต่อ ระบบยังไม่ขึ้น “พร้อมเปิดกิจการ” จนทุกเงื่อนไขผ่านครบ', 'The operator sees a separate status for each application, the agency responsible and what to do next. The system does not show “Ready to open” until every condition is met.'),
    L('สถานะคำขอย่อยทั้งหมด', 'Status of every sub-application'),
    L('แดชบอร์ดโครงการ HTL-DEMO-0001', 'Project dashboard HTL-DEMO-0001'),
    1
  ),
  step(
    'blocked',
    L('รอแก้ไขด้านอาคาร', 'Waiting on building fixes'),
    owner,
    'end',
    L('คำขอที่ต้องใช้ผลตรวจอาคารขึ้นสถานะ “รอเงื่อนไขก่อนหน้า” ระบบบอกเอกสารที่ขาดและหน่วยงานที่ต้องติดต่อ ข้อมูลที่กรอกไว้ยังอยู่ครบ', 'Applications that need the building check show “Waiting on a prior condition”. The system lists the missing documents and the agency to contact. Everything already entered is kept.'),
    L('ผลตรวจอาคารยังไม่ผ่าน', 'Building check not passed'),
    L('รายการที่ต้องแก้ · ไม่ออกเอกสารใด', 'List of fixes · no document issued'),
    1
  )
]
export const statuses: Status[] = [
  { id: 'draft', label: L('แบบร่าง', 'Draft'), color: 'neutral', from: ['profile', 'classify'] },
  {
    id: 'needs-info',
    label: L('ต้องระบุข้อมูลเพิ่ม', 'More information needed'),
    color: 'neutral',
    from: ['food', 'conditions']
  },
  {
    id: 'review',
    label: L('กำลังพิจารณา', 'Under review'),
    color: 'neutral',
    from: ['hotel', 'foodPermit', 'spa']
  },
  { id: 'action', label: L('ต้องแก้ไขข้อมูล', 'Correction required'), color: 'error', from: ['staff'] },
  {
    id: 'blocked',
    label: L('รอเงื่อนไขก่อนหน้า', 'Waiting on a prior condition'),
    color: 'error',
    from: ['building', 'blocked']
  },
  {
    id: 'tracking',
    label: L('ติดตามผลรายคำขอ', 'Track each application'),
    color: 'success',
    from: ['foodNotice', 'track']
  }
]
export const faq = [
  [
    L('ทำไมไม่สรุปว่าต้องขอ 3 ใบ?', 'Why not just say three licenses are needed?'),
    L('บริการสามกลุ่มไม่ได้แปลว่ามีใบอนุญาตสามใบ ห้องอาหารใช้การแจ้งหรือใบอนุญาตอย่างใดอย่างหนึ่งตามพื้นที่ สปามีหลักฐานผู้ดำเนินการและผู้ให้บริการแยกต่างหาก และยังมีเงื่อนไขอาคารกับ EIA ที่ต้องตรวจก่อน', 'Three services do not mean three licenses. The restaurant needs either a notification or a license depending on its area, the spa needs separate evidence for its manager and service providers, and the building conditions and EIA have to be checked first.')
  ],
  [
    L('ผลจากแผนผังนี้ใช้ยื่นจริงได้ไหม?', 'Can the result of this diagram be used for a real application?'),
    L('ไม่ได้ เป็นกรณีศึกษาเพื่อนำเสนอและใช้ข้อมูลสมมติ ผลประเมินไม่ใช่การอนุญาต ก่อนยื่นจริงต้องตรวจคู่มือของหน่วยงานในพื้นที่และกฎหมายฉบับล่าสุด', 'No. This is a case study for presentation and uses fictional data. An assessment result is not a permit. Before applying for real, check the local agency manual and the latest version of the law.')
  ],
  [
    L('Super License ทำให้ขอครั้งเดียวจบแล้วหรือยัง?', 'Has Super License already made it a single application?'),
    L('ข่าว ก.พ.ร. วันที่ 3 ธ.ค. 2569 เป็นการเห็นชอบหลักการร่างพระราชกฤษฎีกานำร่อง ยังไม่ใช่กฎหมายที่มีผลบังคับ ต้นแบบนี้จึงยังส่งคำขอย่อยแยกตามหน่วยงาน [S7]', 'The OPDC news of 3 Dec 2026 reports approval in principle of a draft pilot Royal Decree. It is not yet law in force, so this prototype still sends a separate sub-application to each agency [S7]')
  ],
  [
    L('เวลาที่เห็นเป็นเวลาจริงหรือเปล่า?', 'Are the times shown real?'),
    L('เป็นวินาทีจำลองไว้เปรียบเทียบความยาวของแต่ละเส้นทาง ไม่ใช่ระยะเวลาพิจารณาจริง ค่าธรรมเนียมและระยะเวลาต้องดูจากคู่มือของหน่วยงาน', 'They are simulated seconds for comparing the length of each route, not real processing times. Fees and processing times must come from each agency manual.')
  ]
]

/** License catalogue for the base case (one source of truth for tab 1). */
export type License = {
  id: string
  name: string
  agency: string
  condition: string
  group: 'required' | 'verify' | 'conditional'
  sources: string[]
  icon: 'hotel' | 'restaurant' | 'spa' | 'building' | 'document-check' | 'shield'
}
export const licenseGroups: Record<License['group'], [string, string]> = {
  required: [
    L('ต้องดำเนินการใน base case', 'Required in the base case'),
    L('ห้องพัก ห้องอาหาร และสปาเพื่อสุขภาพ ตามข้อมูลที่โจทย์ให้', 'Rooms, a restaurant and a health spa, as given in the exercise')
  ],
  verify: [
    L('ตรวจสอบก่อนยื่น', 'Check before applying'),
    L('เงื่อนไขที่ส่งผลต่อคำขออื่น ต้องรู้ที่ตั้งและพื้นที่ใช้สอยจริงก่อนสรุป', 'Conditions that affect other applications. The actual location and usable floor area must be known before concluding')
  ],
  conditional: [
    L('ขึ้นกับเงื่อนไข', 'Depends on conditions'),
    L('ยื่นเฉพาะเมื่อกิจการเข้าข่าย โจทย์ยังไม่ระบุ จึงถือว่า “ต้องตรวจสอบเพิ่มเติม” ไม่ใช่ “ไม่ต้องขอ”', 'Apply only if the business qualifies. The exercise does not say, so these count as “Needs checking”, not “Not required”')
  ]
}
export const licenses: License[] = [
  {
    id: 'HOTEL',
    name: L('ใบอนุญาตประกอบธุรกิจโรงแรม', 'Hotel business license'),
    agency: L('นายทะเบียนโรงแรม · กรมการปกครอง กระทรวงมหาดไทย', 'Hotel registrar · Department of Provincial Administration, Ministry of Interior'),
    condition:
      L('ประเภท 2 เบื้องต้น ตรวจประเภทกิจการจริงและช่องทางของท้องที่ก่อนยื่น', 'Provisionally Type 2. Check the actual business type and the local filing channel before applying'),
    group: 'required',
    sources: ['S1'],
    icon: 'hotel'
  },
  {
    id: 'FOOD',
    name: L('หนังสือรับรองการแจ้ง หรือใบอนุญาตจัดตั้งสถานที่จำหน่ายอาหาร', 'Notification certificate, or license to establish a food premises'),
    agency: L('เจ้าพนักงานท้องถิ่น · เทศบาล อบต. หรือสำนักงานเขต กทม.', 'Local official · municipality, SAO or Bangkok district office'),
    condition:
      L('อย่างใดอย่างหนึ่งตามพื้นที่ ไม่เกิน 200 ตร.ม. ใช้การแจ้ง เกิน 200 ตร.ม. ขอใบอนุญาต', 'One or the other, by floor area: up to 200 sq m needs a notification, over 200 sq m needs a license'),
    group: 'required',
    sources: ['S2'],
    icon: 'restaurant'
  },
  {
    id: 'SPA',
    name: L('ใบอนุญาตสถานประกอบการเพื่อสุขภาพ ประเภทกิจการสปา', 'Health establishment license, spa category'),
    agency: L('กรมสนับสนุนบริการสุขภาพ (สบส.) · สำนักงานสาธารณสุขจังหวัด', 'Department of Health Service Support (HSS) · Provincial Public Health Office'),
    condition: L('สปาเพื่อสุขภาพ ไม่ใช่สถานบริการตามกฎหมายโดยอัตโนมัติ', 'A health spa is not automatically a legal entertainment venue'),
    group: 'required',
    sources: ['S3'],
    icon: 'spa'
  },
  {
    id: 'SPA_OPERATOR',
    name: L('ใบอนุญาตผู้ดำเนินการสปา', 'Spa manager license'),
    agency: L('สบส.', 'HSS'),
    condition: L('ตรวจคุณสมบัติของผู้ดำเนินการ อาจมีใบอนุญาตอยู่แล้ว', 'Checks the manager qualifications; they may already hold a license'),
    group: 'required',
    sources: ['S3'],
    icon: 'document-check'
  },
  {
    id: 'SPA_STAFF',
    name: L('หลักฐานการขึ้นทะเบียนผู้ให้บริการ', 'Service provider registration evidence'),
    agency: L('สบส. หรือหน่วยงานที่รับผิดชอบ', 'HSS or the responsible agency'),
    condition: L('หลักฐานบุคลากร ไม่ใช่ใบอนุญาตกิจการอีกใบ', 'Evidence about staff, not another business license'),
    group: 'required',
    sources: ['S3'],
    icon: 'document-check'
  },
  {
    id: 'BUILDING',
    name: L('อนุญาตก่อสร้าง ดัดแปลง เปลี่ยนการใช้อาคาร หรือหลักฐานการใช้อาคาร', 'Permission to build, alter or change building use, or proof of building use'),
    agency: L('เจ้าพนักงานท้องถิ่น · ฝ่ายโยธา', 'Local official · public works division'),
    condition:
      L('ตามสถานะอาคารและกฎหมายควบคุมอาคาร ตรวจผังเมืองและระบบความปลอดภัยก่อน', 'Depends on the building status and building control law. Check zoning and safety systems first'),
    group: 'verify',
    sources: ['S4'],
    icon: 'building'
  },
  {
    id: 'EIA',
    name: L('การประเมินผลกระทบสิ่งแวดล้อม (ไม่ใช่ใบอนุญาต)', 'Environmental impact assessment (not a license)'),
    agency: L('สผ. และหน่วยงานผู้มีอำนาจอนุญาต', 'ONEP and the permitting authority'),
    condition:
      L('เกณฑ์ทั่วไป 80 ห้องขึ้นไป หรือพื้นที่ใช้สอย 4,000 ตร.ม. ขึ้นไป และตรวจประกาศเฉพาะพื้นที่', 'General threshold of 80 rooms or more, or 4,000 sq m or more of usable floor area. Also check area-specific announcements'),
    group: 'verify',
    sources: ['S5'],
    icon: 'shield'
  },
  {
    id: 'LIQUOR',
    name: L('ใบอนุญาตขายสุรา', 'Liquor sales license'),
    agency: L('กรมสรรพสามิต · สำนักงานสรรพสามิตพื้นที่', 'Excise Department · area excise office'),
    condition: L('เฉพาะเมื่อจำหน่ายสุรา', 'Only if liquor is sold'),
    group: 'conditional',
    sources: ['S6'],
    icon: 'document-check'
  },
  {
    id: 'ENTERTAINMENT',
    name: L('ใบอนุญาตตั้งสถานบริการ', 'License to establish an entertainment venue'),
    agency: L('นายทะเบียนตามกฎหมายว่าด้วยสถานบริการ', 'Registrar under the Entertainment Places Act'),
    condition:
      L('เฉพาะกิจการที่เข้าข่าย สปาเพื่อสุขภาพไม่ถูกนับเป็นสถานบริการโดยอัตโนมัติ', 'Only for qualifying businesses. A health spa is not counted as an entertainment venue automatically'),
    group: 'conditional',
    sources: [],
    icon: 'shield'
  }
]
export const hotelTypes = [
  [L('ประเภท 1', 'Type 1'), L('ห้องพักอย่างเดียว ไม่เกิน 50 ห้อง', 'Rooms only, up to 50 rooms')],
  [
    L('ประเภท 2', 'Type 2'),
    L('ห้องพักอย่างเดียวเกิน 50 ห้อง หรือห้องพักกับห้องอาหาร/สถานที่ประกอบอาหาร', 'Rooms only, over 50 rooms, or rooms with a restaurant or food preparation area')
  ],
  [
    L('ประเภท 3', 'Type 3'),
    L('ห้องพัก + อาหาร + สถานบริการตามกฎหมาย หรือห้องประชุมสัมมนา (อย่างใดอย่างหนึ่ง)', 'Rooms + food + a legal entertainment venue or meeting rooms (either one)')
  ],
  [L('ประเภท 4', 'Type 4'), L('ห้องพัก + อาหาร + สถานบริการตามกฎหมาย และห้องประชุมสัมมนา', 'Rooms + food + a legal entertainment venue and meeting rooms')]
]
export const sources: [string, string, string][] = [
  [
    'S1',
    L('กฎกระทรวงกำหนดประเภทและหลักเกณฑ์การประกอบธุรกิจโรงแรม (ฉบับที่ 2) พ.ศ. 2566 ข้อ 4', 'Ministerial Regulation on hotel types and operating criteria (No. 2) B.E. 2566 (2023), clause 4 — in Thai'),
    'https://ratchakitcha.soc.go.th/documents/140A052N0000000001200.pdf'
  ],
  [
    'S2',
    L('กทม. คู่มือสถานที่จำหน่ายอาหาร (ตัวอย่างช่องทาง ตรวจท้องถิ่นจริง)', 'Bangkok manual for food premises (an example channel; check the actual local authority) — in Thai'),
    'https://gov.bangkok.go.th/ServiceDetail?id=8e02a846-0fb9-438a-a35a-60c458937e2b'
  ],
  [
    'S3',
    L('กรมสนับสนุนบริการสุขภาพ e-Service สถานประกอบการเพื่อสุขภาพ', 'Department of Health Service Support e-Service for health establishments — in Thai'),
    'https://hemd.hss.moph.go.th/services/e-service'
  ],
  [
    'S4',
    L('กฎกระทรวงลักษณะและระบบความปลอดภัยของอาคารโรงแรม พ.ศ. 2566', 'Ministerial Regulation on hotel building features and safety systems B.E. 2566 (2023) — in Thai'),
    'https://sciinfo.dss.go.th/rules/show/401'
  ],
  ['S5', L('สผ. คำถามที่พบบ่อย เกณฑ์ EIA โรงแรม', 'ONEP frequently asked questions: EIA criteria for hotels — in Thai'), 'https://www.onep.go.th/faq/'],
  [
    'S6',
    L('กรมสรรพสามิต แบบคำขออนุญาตขายสุรา ภส.08-05', 'Excise Department liquor sales license application form (PS 08-05) — in Thai'),
    'https://webdev.excise.go.th/act2560/form-act-2560/procedure-8/1132-2024-02-19-08-47-54'
  ],
  [
    'S7',
    L('ก.พ.ร. ข่าว 3 ธ.ค. 2569 ร่าง Super License กิจการโรงแรม (ร่าง ยังไม่มีผลบังคับ)', 'OPDC news, 3 Dec 2026: draft Super License for hotel businesses (a draft, not yet in force) — in Thai'),
    'https://www.opdc.go.th/53373/'
  ],
  ['S8', L('สพร. Biz Portal และ GDX', 'DGA Biz Portal and GDX — in Thai'), 'https://www.dga.or.th/bizportal-2/'],
  ['S9', 'W3C WCAG 2.2', 'https://www.w3.org/TR/WCAG22/']
]
export const roles = [...new Set(steps.map((s) => s.role))]
export const first = steps.find((s) => s.type === 'start')!
export const get = (id: string) => steps.find((s) => s.id === id)!
export const kindLabel: Record<Kind, string> = {
  start: L('จุดเริ่ม', 'Start point'),
  action: L('ยื่นหรือพิจารณาคำขอ', 'File or review an application'),
  system: L('ระบบตรวจกฎ', 'Rule check'),
  decision: L('จุดตัดสินใจ', 'Decision point'),
  end: L('จุดสิ้นสุด', 'End point')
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
  [owner]: 'M14 13a5 5 0 1 0 0-10 5 5 0 0 0 0 10z M4 26c1-6 5-9 10-9s9 3 10 9',
  [hub]: 'M3 4h8v6H3z M17 4h8v6h-8z M10 18h8v6h-8z M7 10v4h14v-4 M14 14v4',
  [dopa]: 'M2 10l12-7 12 7z M5 24h19 M7 13v8 M14 13v8 M21 13v8',
  [local]:
    'M4 25V9h20v16 M2 25h24 M8 13h3 M17 13h3 M8 18h3 M17 18h3 M12 25v-4h4v4 M14 4v5',
  [hss]:
    'M14 24C8 24 4 20 4 14c6 0 10 4 10 10z M14 24c6 0 10-4 10-10-6 0-10 4-10 10z M14 24V9 M10 9q4-7 8 0'
}
