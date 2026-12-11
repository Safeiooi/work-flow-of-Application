// Rule-based licence assessment for the hotel case study (brief §7.1).
// Deterministic and side-effect free so it can be tested on its own.
// Results are preliminary guidance with source IDs, not a legal determination.
// Unknown answers stay unknown: blank is never treated as 0 or "no".

export const RULE_VERSION = 'R-2026-12 (ตัวอย่าง)';

export const STATUS = {
  required: 'ต้องดำเนินการ',
  conditional: 'ขึ้นกับเงื่อนไข',
  needs_info: 'ต้องระบุข้อมูลเพิ่ม',
  not_applicable: 'ไม่เกี่ยวข้อง',
  manual_review: 'ส่งเจ้าหน้าที่ตรวจ',
};

export const DEMO_INPUT = {
  roomCount: '60', hasFood: 'yes', foodAreaSqm: '150', spaType: 'health_spa',
  hasMeetingRoom: 'no', hasLegalEntertainment: 'no', sellsAlcohol: 'no',
  totalFloorAreaSqm: '', location: 'unknown', buildingUseStatus: 'unknown',
};

// Number(), not parseInt: "200.01" must stay 200.01. Blank means unknown (null).
function readArea(raw) {
  const text = String(raw ?? '').trim().replace(/,/g, '');
  if (text === '') return { value: null };
  const value = Number(text);
  if (!Number.isFinite(value) || value <= 0) return { error: 'กรอกพื้นที่เป็นตัวเลขมากกว่า 0 หรือเว้นว่างถ้ายังไม่ทราบ' };
  return { value };
}

function readRooms(raw) {
  const text = String(raw ?? '').trim();
  if (text === '') return { error: 'กรอกจำนวนห้องพัก' };
  const value = Number(text);
  if (!Number.isInteger(value) || value < 1) return { error: 'จำนวนห้องต้องเป็นจำนวนเต็มตั้งแต่ 1 ห้องขึ้นไป' };
  return { value };
}

export function validate(input) {
  const errors = {};
  const rooms = readRooms(input.roomCount);
  if (rooms.error) errors.roomCount = rooms.error;
  const food = input.hasFood === 'yes' ? readArea(input.foodAreaSqm) : { value: null };
  if (food.error) errors.foodAreaSqm = food.error;
  const total = readArea(input.totalFloorAreaSqm);
  if (total.error) errors.totalFloorAreaSqm = total.error;
  return { errors, rooms: rooms.value, foodArea: food.value, totalArea: total.value };
}

const item = (id, name, agency, status, reason, sources, group) => ({ id, name, agency, status, reason, sources, group });

function hotelType(rooms, hasFood, ent, meet) {
  if (hasFood === 'unknown') return { label: 'ยังสรุปประเภทไม่ได้', status: 'needs_info', reason: 'ระบุว่ามีห้องอาหารหรือไม่ ประเภทโรงแรมขึ้นกับบริการอาหาร' };
  if (hasFood === 'yes') {
    if (ent === 'yes' && meet === 'yes') return { label: 'ประเภท 4', status: 'required', reason: 'ห้องพัก + ห้องอาหาร + สถานบริการ และห้องประชุม (ตรวจข้อกฎหมายสถานบริการเพิ่ม)' };
    if ((ent === 'yes' && meet === 'no') || (ent === 'no' && meet === 'yes')) return { label: 'ประเภท 3', status: 'required', reason: 'ห้องพัก + ห้องอาหาร + ' + (ent === 'yes' ? 'สถานบริการ' : 'ห้องประชุมสัมมนา') };
    if (ent === 'no' && meet === 'no') return { label: 'ประเภท 2 (เบื้องต้น)', status: 'required', reason: 'ห้องพัก + ห้องอาหาร ไม่มีสถานบริการหรือห้องประชุม' };
    const atLeast = ent === 'yes' || meet === 'yes' ? 'ประเภท 3 หรือ 4' : 'ประเภท 2–4';
    return { label: atLeast + ' (ยังสรุปไม่ได้)', status: 'needs_info', reason: 'ระบุเรื่องสถานบริการและห้องประชุมให้ครบ' };
  }
  if (ent === 'yes' || meet === 'yes') return { label: 'ต้องให้เจ้าหน้าที่จัดประเภท', status: 'manual_review', reason: 'ไม่มีห้องอาหารแต่มีสถานบริการหรือห้องประชุม ไม่ตรงนิยามประเภทใดชัดเจน' };
  if (ent === 'unknown' || meet === 'unknown') return { label: 'ยังสรุปประเภทไม่ได้', status: 'needs_info', reason: 'ระบุเรื่องสถานบริการและห้องประชุม' };
  if (rooms > 50) return { label: 'ประเภท 2', status: 'required', reason: 'ห้องพักอย่างเดียวเกิน 50 ห้อง' };
  return { label: 'ประเภท 1 (ต้องตรวจข้อยกเว้น)', status: 'manual_review', reason: 'ห้องพักไม่เกิน 50 ห้อง อาจเข้าข้อยกเว้นหรือการแจ้งที่พักตามจำนวนห้องและผู้พัก' };
}

export function assess(input) {
  const { errors, rooms, foodArea, totalArea } = validate(input);
  if (Object.keys(errors).length) return { errors, results: [], type: null };
  const results = [];
  const type = hotelType(rooms, input.hasFood, input.hasLegalEntertainment, input.hasMeetingRoom);

  results.push(item('HOTEL', 'ใบอนุญาตประกอบธุรกิจโรงแรม', 'นายทะเบียนโรงแรม · กรมการปกครอง',
    type.status === 'manual_review' ? 'manual_review' : 'required', type.label + ' · ' + type.reason, ['S1'], 'hotel'));

  if (input.hasFood === 'no') results.push(item('FOOD', 'สถานที่จำหน่ายอาหาร', 'เจ้าพนักงานท้องถิ่น', 'not_applicable', 'ไม่มีบริการอาหาร', ['S2'], 'food'));
  else if (input.hasFood === 'unknown') results.push(item('FOOD', 'สถานที่จำหน่ายอาหาร', 'เจ้าพนักงานท้องถิ่น', 'needs_info', 'ระบุว่ามีห้องอาหารหรือไม่', ['S2'], 'food'));
  else if (foodArea === null) results.push(item('FOOD', 'แจ้งจัดตั้ง หรือ ใบอนุญาตจัดตั้งสถานที่จำหน่ายอาหาร', 'เจ้าพนักงานท้องถิ่น', 'needs_info',
    'ยังไม่ทราบพื้นที่ · ไม่เกิน 200 ตร.ม. → หนังสือรับรองการแจ้ง · เกิน 200 ตร.ม. → ใบอนุญาต (อย่างใดอย่างหนึ่ง)', ['S2'], 'food'));
  else if (foodArea <= 200) results.push(item('FOOD_NOTICE', 'หนังสือรับรองการแจ้งจัดตั้งสถานที่จำหน่ายอาหาร', 'เจ้าพนักงานท้องถิ่น', 'required',
    `พื้นที่ ${foodArea} ตร.ม. ไม่เกิน 200 ตร.ม. · ตรวจข้อบัญญัติท้องถิ่นก่อนยื่น`, ['S2'], 'food'));
  else results.push(item('FOOD_PERMIT', 'ใบอนุญาตจัดตั้งสถานที่จำหน่ายอาหาร', 'เจ้าพนักงานท้องถิ่น', 'required',
    `พื้นที่ ${foodArea} ตร.ม. เกิน 200 ตร.ม. · ตรวจข้อบัญญัติท้องถิ่นก่อนยื่น`, ['S2'], 'food'));

  if (input.spaType === 'none') results.push(item('SPA', 'สถานประกอบการเพื่อสุขภาพ', 'สบส.', 'not_applicable', 'ไม่มีบริการสปาหรือนวด', ['S3'], 'spa'));
  else if (input.spaType === 'unknown') results.push(item('SPA', 'สถานประกอบการเพื่อสุขภาพ', 'สบส.', 'needs_info', 'ระบุประเภทบริการ ระบบไม่จัดเป็นสถานบริการโดยอัตโนมัติ', ['S3'], 'spa'));
  else if (input.spaType === 'other') results.push(item('SPA', 'สถานประกอบการเพื่อสุขภาพ', 'สบส.', 'manual_review', 'บริการนวดหรือเสริมสวยแบบอื่น ให้เจ้าหน้าที่ตรวจประเภทกิจการ', ['S3'], 'spa'));
  else {
    results.push(item('SPA', 'ใบอนุญาตสถานประกอบการเพื่อสุขภาพ ประเภทกิจการสปา', 'สบส. / สำนักงานสาธารณสุขจังหวัด', 'required', 'มีสปาเพื่อสุขภาพ', ['S3'], 'spa'));
    results.push(item('SPA_OPERATOR', 'ใบอนุญาตผู้ดำเนินการสปา', 'สบส.', 'required', 'ตรวจคุณสมบัติผู้ดำเนินการ อาจมีใบอนุญาตอยู่แล้ว', ['S3'], 'spa'));
    results.push(item('SPA_STAFF', 'หลักฐานการขึ้นทะเบียนผู้ให้บริการ', 'สบส.', 'required', 'หลักฐานบุคลากร ไม่ใช่ใบอนุญาตกิจการอีกใบ', ['S3'], 'spa'));
  }

  const building = { approved: ['conditional', 'แนบหลักฐานการใช้อาคารที่มีอยู่ และตรวจผังเมือง'],
    needs_change: ['required', 'ต้องขออนุญาตก่อสร้าง ดัดแปลง หรือเปลี่ยนการใช้อาคาร'],
    unknown: ['needs_info', 'ระบุสถานะการใช้อาคาร ผลนี้มีผลต่อคำขออื่น'] }[input.buildingUseStatus] || ['needs_info', 'ระบุสถานะการใช้อาคาร'];
  results.push(item('BUILDING', 'การอนุญาตหรือหลักฐานการใช้อาคาร', 'เจ้าพนักงานท้องถิ่น / ฝ่ายโยธา', building[0], building[1], ['S4'], 'verify'));

  let eia;
  if (rooms >= 80 || (totalArea !== null && totalArea >= 4000)) eia = ['required', `เข้าเกณฑ์ทั่วไป (${rooms >= 80 ? rooms + ' ห้อง ≥ 80' : 'พื้นที่ ' + totalArea + ' ตร.ม. ≥ 4,000'})`];
  else if (totalArea === null) eia = ['needs_info', `${rooms} ห้องยังต่ำกว่า 80 ห้อง แต่ยังไม่ทราบพื้นที่ใช้สอยรวม (เกณฑ์ 4,000 ตร.ม.)`];
  else if (input.location === 'special_area') eia = ['manual_review', 'ไม่เข้าเกณฑ์ทั่วไป แต่อยู่ในพื้นที่ที่มีประกาศเฉพาะ'];
  else if (input.location === 'normal') eia = ['not_applicable', 'ไม่เข้าเกณฑ์ทั่วไป และยืนยันแล้วว่าไม่อยู่ในพื้นที่ประกาศเฉพาะ'];
  else eia = ['conditional', 'ไม่เข้าเกณฑ์ทั่วไป ยังต้องตรวจข้อกำหนดเฉพาะพื้นที่'];
  results.push(item('EIA', 'การประเมินผลกระทบสิ่งแวดล้อม (EIA)', 'สผ. และหน่วยงานผู้อนุญาต', eia[0], eia[1], ['S5'], 'verify'));

  const yn = (v, yes, why) => v === 'yes' ? ['required', yes] : v === 'unknown' ? ['needs_info', why] : ['not_applicable', 'ไม่มีบริการนี้'];
  const liquor = yn(input.sellsAlcohol, 'จำหน่ายสุรา', 'ระบุว่าจะจำหน่ายสุราหรือไม่');
  results.push(item('LIQUOR', 'ใบอนุญาตขายสุรา', 'กรมสรรพสามิต', liquor[0], liquor[1], ['S6'], 'conditional'));
  const ent = yn(input.hasLegalEntertainment, 'มีสถานบริการตามกฎหมาย · ตรวจเงื่อนไขก่อนยื่น', 'ระบุว่ามีสถานบริการตามกฎหมายหรือไม่');
  results.push(item('ENTERTAINMENT', 'ใบอนุญาตตั้งสถานบริการ', 'นายทะเบียนตามกฎหมายสถานบริการ', ent[0], ent[1], ['S1'], 'conditional'));

  return { errors: {}, results, type };
}
