import { L } from './assets/i18n.js';
// Rule-based licence assessment for the hotel case study (brief §7.1).
// Deterministic and side-effect free so it can be tested on its own.
// Results are preliminary guidance with source IDs, not a legal determination.
// Unknown answers stay unknown: blank is never treated as 0 or "no".

export const RULE_VERSION = L('R-2026-12 (ตัวอย่าง)', 'R-2026-12 (sample)');

export const STATUS = {
  required: L('ต้องดำเนินการ', 'Required'),
  conditional: L('ขึ้นกับเงื่อนไข', 'Depends on conditions'),
  needs_info: L('ต้องระบุข้อมูลเพิ่ม', 'More information needed'),
  not_applicable: L('ไม่เกี่ยวข้อง', 'Not applicable'),
  manual_review: L('ส่งเจ้าหน้าที่ตรวจ', 'Refer to an officer'),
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
  if (!Number.isFinite(value) || value <= 0) return { error: L('กรอกพื้นที่เป็นตัวเลขมากกว่า 0 หรือเว้นว่างถ้ายังไม่ทราบ', 'Enter the area as a number above 0, or leave it blank if unknown') };
  return { value };
}

function readRooms(raw) {
  const text = String(raw ?? '').trim();
  if (text === '') return { error: L('กรอกจำนวนห้องพัก', 'Enter the number of rooms') };
  const value = Number(text);
  if (!Number.isInteger(value) || value < 1) return { error: L('จำนวนห้องต้องเป็นจำนวนเต็มตั้งแต่ 1 ห้องขึ้นไป', 'The number of rooms must be a whole number, 1 or more') };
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
  if (hasFood === 'unknown') return { label: L('ยังสรุปประเภทไม่ได้', 'Type not decided yet'), status: 'needs_info', reason: L('ระบุว่ามีห้องอาหารหรือไม่ ประเภทโรงแรมขึ้นกับบริการอาหาร', 'Say whether there is a restaurant; the hotel type depends on food service') };
  if (hasFood === 'yes') {
    if (ent === 'yes' && meet === 'yes') return { label: L('ประเภท 4', 'Type 4'), status: 'required', reason: L('ห้องพัก + ห้องอาหาร + สถานบริการ และห้องประชุม (ตรวจข้อกฎหมายสถานบริการเพิ่ม)', 'Rooms + restaurant + entertainment venue and meeting rooms (check entertainment venue law too)') };
    if ((ent === 'yes' && meet === 'no') || (ent === 'no' && meet === 'yes')) return { label: L('ประเภท 3', 'Type 3'), status: 'required', reason: L('ห้องพัก + ห้องอาหาร + ', 'Rooms + restaurant + ') + (ent === 'yes' ? L('สถานบริการ', 'entertainment venue') : L('ห้องประชุมสัมมนา', 'meeting rooms')) };
    if (ent === 'no' && meet === 'no') return { label: L('ประเภท 2 (เบื้องต้น)', 'Type 2 (preliminary)'), status: 'required', reason: L('ห้องพัก + ห้องอาหาร ไม่มีสถานบริการหรือห้องประชุม', 'Rooms + restaurant, no entertainment venue or meeting rooms') };
    const atLeast = ent === 'yes' || meet === 'yes' ? L('ประเภท 3 หรือ 4', 'Type 3 or 4') : L('ประเภท 2–4', 'Type 2–4');
    return { label: atLeast + L(' (ยังสรุปไม่ได้)', ' (not decided yet)'), status: 'needs_info', reason: L('ระบุเรื่องสถานบริการและห้องประชุมให้ครบ', 'Answer both the entertainment venue and meeting room questions') };
  }
  if (ent === 'yes' || meet === 'yes') return { label: L('ต้องให้เจ้าหน้าที่จัดประเภท', 'An officer must decide the type'), status: 'manual_review', reason: L('ไม่มีห้องอาหารแต่มีสถานบริการหรือห้องประชุม ไม่ตรงนิยามประเภทใดชัดเจน', 'No restaurant but an entertainment venue or meeting rooms; this fits no type definition clearly') };
  if (ent === 'unknown' || meet === 'unknown') return { label: L('ยังสรุปประเภทไม่ได้', 'Type not decided yet'), status: 'needs_info', reason: L('ระบุเรื่องสถานบริการและห้องประชุม', 'Answer the entertainment venue and meeting room questions') };
  if (rooms > 50) return { label: L('ประเภท 2', 'Type 2'), status: 'required', reason: L('ห้องพักอย่างเดียวเกิน 50 ห้อง', 'Rooms only, over 50 rooms') };
  return { label: L('ประเภท 1 (ต้องตรวจข้อยกเว้น)', 'Type 1 (check exemptions)'), status: 'manual_review', reason: L('ห้องพักไม่เกิน 50 ห้อง อาจเข้าข้อยกเว้นหรือการแจ้งที่พักตามจำนวนห้องและผู้พัก', 'Up to 50 rooms; may qualify for an exemption or a lodging notification, depending on rooms and guests') };
}

export function assess(input) {
  const { errors, rooms, foodArea, totalArea } = validate(input);
  if (Object.keys(errors).length) return { errors, results: [], type: null };
  const results = [];
  const type = hotelType(rooms, input.hasFood, input.hasLegalEntertainment, input.hasMeetingRoom);

  results.push(item('HOTEL', L('ใบอนุญาตประกอบธุรกิจโรงแรม', 'Hotel business license'), L('นายทะเบียนโรงแรม · กรมการปกครอง', 'Hotel registrar · Department of Provincial Administration'),
    type.status === 'manual_review' ? 'manual_review' : 'required', type.label + ' · ' + type.reason, ['S1'], 'hotel'));

  if (input.hasFood === 'no') results.push(item('FOOD', L('สถานที่จำหน่ายอาหาร', 'Food premises'), L('เจ้าพนักงานท้องถิ่น', 'Local official'), 'not_applicable', L('ไม่มีบริการอาหาร', 'No food service'), ['S2'], 'food'));
  else if (input.hasFood === 'unknown') results.push(item('FOOD', L('สถานที่จำหน่ายอาหาร', 'Food premises'), L('เจ้าพนักงานท้องถิ่น', 'Local official'), 'needs_info', L('ระบุว่ามีห้องอาหารหรือไม่', 'Say whether there is a restaurant'), ['S2'], 'food'));
  else if (foodArea === null) results.push(item('FOOD', L('แจ้งจัดตั้ง หรือ ใบอนุญาตจัดตั้งสถานที่จำหน่ายอาหาร', 'Food premises notification or license'), L('เจ้าพนักงานท้องถิ่น', 'Local official'), 'needs_info',
    L('ยังไม่ทราบพื้นที่ · ไม่เกิน 200 ตร.ม. → หนังสือรับรองการแจ้ง · เกิน 200 ตร.ม. → ใบอนุญาต (อย่างใดอย่างหนึ่ง)', 'Area unknown · up to 200 sq m → notification certificate · over 200 sq m → license (one or the other)'), ['S2'], 'food'));
  else if (foodArea <= 200) results.push(item('FOOD_NOTICE', L('หนังสือรับรองการแจ้งจัดตั้งสถานที่จำหน่ายอาหาร', 'Food premises notification certificate'), L('เจ้าพนักงานท้องถิ่น', 'Local official'), 'required',
    L(`พื้นที่ ${foodArea} ตร.ม. ไม่เกิน 200 ตร.ม. · ตรวจข้อบัญญัติท้องถิ่นก่อนยื่น`, `Area ${foodArea} sq m, not over 200 sq m · check local bylaws before filing`), ['S2'], 'food'));
  else results.push(item('FOOD_PERMIT', L('ใบอนุญาตจัดตั้งสถานที่จำหน่ายอาหาร', 'Food premises license'), L('เจ้าพนักงานท้องถิ่น', 'Local official'), 'required',
    L(`พื้นที่ ${foodArea} ตร.ม. เกิน 200 ตร.ม. · ตรวจข้อบัญญัติท้องถิ่นก่อนยื่น`, `Area ${foodArea} sq m, over 200 sq m · check local bylaws before filing`), ['S2'], 'food'));

  if (input.spaType === 'none') results.push(item('SPA', L('สถานประกอบการเพื่อสุขภาพ', 'Health establishment'), L('สบส.', 'HSS'), 'not_applicable', L('ไม่มีบริการสปาหรือนวด', 'No spa or massage service'), ['S3'], 'spa'));
  else if (input.spaType === 'unknown') results.push(item('SPA', L('สถานประกอบการเพื่อสุขภาพ', 'Health establishment'), L('สบส.', 'HSS'), 'needs_info', L('ระบุประเภทบริการ ระบบไม่จัดเป็นสถานบริการโดยอัตโนมัติ', 'Say what kind of service; the system does not classify it as an entertainment venue automatically'), ['S3'], 'spa'));
  else if (input.spaType === 'other') results.push(item('SPA', L('สถานประกอบการเพื่อสุขภาพ', 'Health establishment'), L('สบส.', 'HSS'), 'manual_review', L('บริการนวดหรือเสริมสวยแบบอื่น ให้เจ้าหน้าที่ตรวจประเภทกิจการ', 'Another kind of massage or beauty service; an officer checks the business type'), ['S3'], 'spa'));
  else {
    results.push(item('SPA', L('ใบอนุญาตสถานประกอบการเพื่อสุขภาพ ประเภทกิจการสปา', 'Health establishment license, spa category'), L('สบส. / สำนักงานสาธารณสุขจังหวัด', 'HSS / provincial public health office'), 'required', L('มีสปาเพื่อสุขภาพ', 'Has a health spa'), ['S3'], 'spa'));
    results.push(item('SPA_OPERATOR', L('ใบอนุญาตผู้ดำเนินการสปา', 'Spa manager license'), L('สบส.', 'HSS'), 'required', L('ตรวจคุณสมบัติผู้ดำเนินการ อาจมีใบอนุญาตอยู่แล้ว', 'Check the manager’s qualifications; they may already hold a license'), ['S3'], 'spa'));
    results.push(item('SPA_STAFF', L('หลักฐานการขึ้นทะเบียนผู้ให้บริการ', 'Proof of service provider registration'), L('สบส.', 'HSS'), 'required', L('หลักฐานบุคลากร ไม่ใช่ใบอนุญาตกิจการอีกใบ', 'Staff evidence, not another business license'), ['S3'], 'spa'));
  }

  const building = { approved: ['conditional', L('แนบหลักฐานการใช้อาคารที่มีอยู่ และตรวจผังเมือง', 'Attach existing building use evidence and check zoning')],
    needs_change: ['required', L('ต้องขออนุญาตก่อสร้าง ดัดแปลง หรือเปลี่ยนการใช้อาคาร', 'Needs a permit to build, alter or change the use of the building')],
    unknown: ['needs_info', L('ระบุสถานะการใช้อาคาร ผลนี้มีผลต่อคำขออื่น', 'Give the building use status; this affects other applications')] }[input.buildingUseStatus] || ['needs_info', L('ระบุสถานะการใช้อาคาร', 'Give the building use status')];
  results.push(item('BUILDING', L('การอนุญาตหรือหลักฐานการใช้อาคาร', 'Building permit or building use evidence'), L('เจ้าพนักงานท้องถิ่น / ฝ่ายโยธา', 'Local official / public works'), building[0], building[1], ['S4'], 'verify'));

  let eia;
  if (rooms >= 80 || (totalArea !== null && totalArea >= 4000)) eia = ['required', L(`เข้าเกณฑ์ทั่วไป (${rooms >= 80 ? rooms + ' ห้อง ≥ 80' : 'พื้นที่ ' + totalArea + ' ตร.ม. ≥ 4,000'})`, `Meets the general threshold (${rooms >= 80 ? rooms + ' rooms ≥ 80' : 'area ' + totalArea + ' sq m ≥ 4,000'})`)];
  else if (totalArea === null) eia = ['needs_info', L(`${rooms} ห้องยังต่ำกว่า 80 ห้อง แต่ยังไม่ทราบพื้นที่ใช้สอยรวม (เกณฑ์ 4,000 ตร.ม.)`, `${rooms} rooms is below 80, but the total usable area is unknown (threshold 4,000 sq m)`)];
  else if (input.location === 'special_area') eia = ['manual_review', L('ไม่เข้าเกณฑ์ทั่วไป แต่อยู่ในพื้นที่ที่มีประกาศเฉพาะ', 'Below the general threshold, but in an area with a specific notice')];
  else if (input.location === 'normal') eia = ['not_applicable', L('ไม่เข้าเกณฑ์ทั่วไป และยืนยันแล้วว่าไม่อยู่ในพื้นที่ประกาศเฉพาะ', 'Below the general threshold, and confirmed outside any specific-notice area')];
  else eia = ['conditional', L('ไม่เข้าเกณฑ์ทั่วไป ยังต้องตรวจข้อกำหนดเฉพาะพื้นที่', 'Below the general threshold; area-specific rules still need checking')];
  results.push(item('EIA', L('การประเมินผลกระทบสิ่งแวดล้อม (EIA)', 'Environmental impact assessment (EIA)'), L('สผ. และหน่วยงานผู้อนุญาต', 'ONEP and the permitting agency'), eia[0], eia[1], ['S5'], 'verify'));

  const yn = (v, yes, why) => v === 'yes' ? ['required', yes] : v === 'unknown' ? ['needs_info', why] : ['not_applicable', L('ไม่มีบริการนี้', 'This service is not offered')];
  const liquor = yn(input.sellsAlcohol, L('จำหน่ายสุรา', 'Sells alcohol'), L('ระบุว่าจะจำหน่ายสุราหรือไม่', 'Say whether alcohol will be sold'));
  results.push(item('LIQUOR', L('ใบอนุญาตขายสุรา', 'Liquor license'), L('กรมสรรพสามิต', 'Excise Department'), liquor[0], liquor[1], ['S6'], 'conditional'));
  const ent = yn(input.hasLegalEntertainment, L('มีสถานบริการตามกฎหมาย · ตรวจเงื่อนไขก่อนยื่น', 'Has a legal entertainment venue · check conditions before filing'), L('ระบุว่ามีสถานบริการตามกฎหมายหรือไม่', 'Say whether there is a legal entertainment venue'));
  results.push(item('ENTERTAINMENT', L('ใบอนุญาตตั้งสถานบริการ', 'Entertainment venue license'), L('นายทะเบียนตามกฎหมายสถานบริการ', 'Registrar under the entertainment venue law'), ent[0], ent[1], ['S1'], 'conditional'));

  return { errors: {}, results, type };
}
