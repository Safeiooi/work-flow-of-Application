import { L } from './assets/i18n.js';
// One lab per stage of the licensing flow: a quick check, a data trace, and a failure case.
const labs = [
  [
    [L('ผลประเมินขึ้นว่า EIA “ต้องระบุข้อมูลเพิ่ม” แปลว่าไม่ต้องทำ EIA ใช่ไหม?', 'The assessment shows EIA as “More information needed”. Does that mean no EIA is required?'), L('ยังสรุปไม่ได้ ต้องรู้พื้นที่ใช้สอยก่อน', 'Cannot say yet; the usable floor area is needed first'), L('ใช่ ไม่ต้องทำ', 'Yes, no EIA needed'), L('ข้อที่ยังไม่ทราบไม่ถูกตีความว่า “ไม่ใช่” 60 ห้องยังต่ำกว่า 80 ห้อง แต่ถ้าพื้นที่ใช้สอยถึง 4,000 ตร.ม. ก็เข้าเกณฑ์ทั่วไป', 'An unknown answer is never read as “No”. 60 rooms is below 80, but a usable area of 4,000 sq m would still meet the general threshold.')],
    [L('คำตอบในแบบประเมิน', 'Assessment answers'), L('ห้องพัก = 60\nห้องอาหาร = มี · 150 ตร.ม.\nสปา = เพื่อสุขภาพ\nพื้นที่ใช้สอยรวม = ยังไม่ทราบ', 'Rooms = 60\nRestaurant = yes · 150 sq m\nSpa = health\nTotal usable area = unknown'), L('ผลที่ระบบคำนวณ', 'Result the system works out'), L('HOTEL        ต้องดำเนินการ   [S1]\nFOOD_NOTICE  ต้องดำเนินการ   [S2]\nSPA          ต้องดำเนินการ   [S3]\nEIA          ต้องระบุข้อมูลเพิ่ม [S5]', 'HOTEL        required          [S1]\nFOOD_NOTICE  required          [S2]\nSPA          required          [S3]\nEIA          more info needed  [S5]'), L('ช่องที่ไม่ทราบเก็บเป็น unknown จึงได้ “ต้องระบุข้อมูลเพิ่ม” แทนการเดาผล', 'Unknown fields are stored as unknown, so the result is “More information needed” instead of a guess.')],
    [L('ผู้ใช้ปิดบริการห้องอาหาร แต่ค่า 150 ตร.ม. ยังค้างอยู่ในฟอร์ม', 'The user turns off the restaurant, but 150 sq m is still left in the form'), L('ระบบอาจแนะนำการแจ้งจัดตั้งที่จำหน่ายอาหาร ทั้งที่ไม่มีห้องอาหารแล้ว', 'The system might recommend a food premises notification although there is no restaurant any more'), L('เมื่อปิดบริการ ให้ซ่อนคำถามที่เกี่ยวข้องและไม่ส่งค่าค้างเข้ากฎ (FR-02)', 'When a service is turned off, hide its questions and do not pass leftover values to the rules (FR-02)'), L('ทดสอบ T10 สลับห้องอาหารเปิดและปิด ผลต้องเปลี่ยนตาม และไม่มีค่าค้างในคำขอ', 'Test T10: switch the restaurant on and off; the result must follow and no leftover value may stay in the application')],
  ],
  [
    [L('ต้องเข้าสู่ระบบก่อนดูว่าต้องขอใบอนุญาตอะไรไหม?', 'Do you have to log in before seeing which licenses are needed?'), L('ไม่ต้อง ดูคำแนะนำได้ก่อน', 'No, the advice can be seen first'), L('ต้องเข้าสู่ระบบก่อนเสมอ', 'Yes, always log in first'), L('ข้อมูลสาธารณะและแบบประเมินไม่ต้องล็อกอิน ระบบยืนยันตัวตนเมื่อจะยื่นหรือดูข้อมูลส่วนตัว', 'Public information and the assessment need no login. The system verifies identity when you file or view personal data.')],
    [L('ก่อนเข้าสู่ระบบ', 'Before logging in'), L('assessmentId = A-0001\nowner = (ยังไม่มี)\nเก็บไว้ในหน้าเว็บชั่วคราว', 'assessmentId = A-0001\nowner = (none yet)\nkept in the web page for now'), L('หลังเข้าสู่ระบบ', 'After logging in'), L('assessmentId = A-0001\nowner = applicant (mock)\nสร้างแบบร่าง DRAFT', 'assessmentId = A-0001\nowner = applicant (mock)\ncreate a DRAFT'), L('ผลประเมินถูกผูกกับผู้ยื่นหลังยืนยันตัวตน ไม่ต้องตอบคำถามซ้ำ', 'The assessment is linked to the applicant after identity is verified, so no question is asked twice.')],
    [L('เซสชันหมดอายุระหว่างกรอกแบบร่าง', 'The session expires while a draft is being filled in'), L('ผู้ใช้อาจเสียข้อมูลที่กรอกไว้', 'The user may lose what they entered'), L('เตือนก่อนหมดเวลา บันทึกแบบร่างอย่างปลอดภัยฝั่งเซิร์ฟเวอร์ และพากลับมาที่เดิมหลังเข้าสู่ระบบใหม่', 'Warn before time runs out, save the draft safely on the server, and return to the same place after logging in again'), L('ทดสอบ T18 ตัดการเชื่อมต่อระหว่างกรอก แบบร่างยังอยู่และไม่มีผลอนุมัติปลอม', 'Test T18: cut the connection while filling in; the draft remains and no fake approval appears')],
  ],
  [
    [L('หลักฐานนิติบุคคลชุดเดียวกัน ต้องอัปโหลดใหม่ทุกคำขอไหม?', 'Does the same company evidence have to be uploaded again for every application?'), L('ไม่ต้อง อ้างอิงชุดเดิมได้ตามสิทธิ์', 'No, the existing set can be referenced with permission'), L('ต้องอัปโหลดซ้ำทุกเรื่อง', 'Yes, upload it for every matter'), L('คลังเอกสารเก็บหลักฐานครั้งเดียว แล้วให้คำขอย่อยอ้างอิงตามสิทธิ์ของหน่วยงานที่ต้องใช้', 'The document store keeps evidence once and lets sub-applications reference it, with the permission of the agency that needs it.')],
    [L('checklist ของคำขอสปา', 'Spa application checklist'), L('✓ หนังสือรับรองนิติบุคคล (ใช้ชุดเดิม)\n✓ แผนผังสถานที่\n✗ หลักฐานผู้ดำเนินการสปา', '✓ Company certificate (existing set)\n✓ Site plan\n✗ Spa manager evidence'), L('ผลเมื่อกดส่ง', 'Result on Submit'), L('ยังส่งไม่ได้ · ขาด 1 รายการ\n→ ไปที่ “หลักฐานผู้ดำเนินการสปา”', 'Cannot send yet · 1 item missing\n→ go to “Spa manager evidence”'), L('เอกสารบังคับขาด ระบบไม่ส่งคำขอและชี้รายการที่ขาด (FR-03)', 'A required document is missing, so the system does not send the application and points to the missing item (FR-03).')],
    [L('ผู้ใช้กด “ส่งคำขอ” สองครั้งเพราะเครือข่ายช้า', 'The user presses “Submit” twice because the network is slow'), L('อาจเกิดคำขอซ้ำสองชุด', 'Two copies of the application may be created'), L('ใช้ Idempotency-Key เดิมกับการส่งซ้ำ และให้เซิร์ฟเวอร์คืนเลขรับเดิม', 'Reuse the same Idempotency-Key for the retry and have the server return the same receipt number'), L('ทดสอบ T12 ส่งซ้ำด้วยคีย์เดิม ได้คำขอเดียวและเลขรับคงที่', 'Test T12: resend with the same key; there is one application and the receipt number stays the same')],
  ],
  [
    [L('ผลตรวจอาคารยังไม่ผ่าน ระบบควรออกใบอนุญาตโรงแรมได้ไหม?', 'The building check has not passed. Should the system issue the hotel license?'), L('ไม่ได้ ต้องขึ้น “รอเงื่อนไขก่อนหน้า”', 'No, it must show “Waiting on a prior condition”'), L('ได้ ถ้าเอกสารอื่นครบ', 'Yes, if the other documents are complete'), L('คำขอที่พึ่งพาเงื่อนไขอาคารขึ้น BLOCKED และบอกสิ่งที่ต้องแก้ ไม่มีการออกเอกสารข้ามขั้น (T14)', 'Applications that depend on the building condition become BLOCKED and say what needs fixing. Nothing is issued out of order (T14).')],
    [L('ข้อมูลที่ส่งให้นายทะเบียนโรงแรม', 'Data sent to the hotel registrar'), L('APP-H01 · ประเภท 2 เบื้องต้น\nเอกสาร: ผู้ยื่น สิทธิใช้อาคาร แผนผัง', 'APP-H01 · provisional Type 2\nDocuments: applicant, right to use the building, floor plan'), L('ข้อมูลที่ไม่ส่งไป', 'Data not sent'), L('รายชื่อผู้ให้บริการสปา\nเอกสารสุขลักษณะห้องอาหาร', 'Spa service provider names\nRestaurant hygiene documents'), L('ส่งเฉพาะข้อมูลที่หน่วยงานนั้นต้องใช้ ตามหลักเก็บข้อมูลเท่าที่จำเป็น', 'Send only the data that agency needs, following data minimisation.')],
    [L('adapter ส่งคำขอไปหน่วยงานแล้ว แต่ไม่ได้รับการตอบรับ', 'The adapter sent the application to the agency but got no acknowledgement'), L('ผู้ยื่นอาจเห็นว่า “ส่งแล้ว” ทั้งที่ปลายทางยังไม่ได้รับ', 'The applicant may see “Sent” although the agency has not received it'), L('เก็บ txId เดิม ลองส่งใหม่ตาม backoff ถ้าไม่สำเร็จเข้า dead-letter ให้เจ้าหน้าที่กระทบยอด', 'Keep the same txId and retry with backoff; if it still fails, move it to a dead-letter queue for an officer to reconcile'), L('ตรวจว่าเลขรับปลายทางตรงกับ txId และหน้าจอแสดง “รอยืนยันจากหน่วยงาน” จนกว่าได้ ack', 'Check that the agency receipt number matches the txId and that the screen shows “Awaiting agency confirmation” until the ack arrives')],
  ],
  [
    [L('เจ้าหน้าที่ขอเอกสารสปาเพิ่ม ผู้ยื่นต้องกรอกคำขอใหม่ทั้งหมดไหม?', 'The officer asks for one more spa document. Does the applicant have to fill in the whole application again?'), L('ไม่ต้อง แก้เฉพาะรายการที่ถูกขอ', 'No, fix only the item requested'), L('ต้องยื่นใหม่ทั้งชุด', 'Yes, refile the whole set'), L('คำขอแก้ผูกกับรายการเอกสาร เหตุผล และผู้ตรวจ ผู้ยื่นแก้เฉพาะรายการนั้น ประวัติเดิมยังอยู่ (T13)', 'The fix request is tied to the document item, the reason and the reviewer. The applicant fixes only that item, and the history stays (T13).')],
    [L('เจ้าหน้าที่บันทึก', 'The officer records'), L('APP-S01 → ACTION_REQUIRED\nเหตุผล: หลักฐานผู้ดำเนินการไม่ครบ\nกำหนดส่ง: ตามที่หน่วยงานกำหนด', 'APP-S01 → ACTION_REQUIRED\nReason: spa manager evidence incomplete\nDue: as set by the agency'), L('ผู้ยื่นเห็น', 'The applicant sees'), L('ต้องแก้ไขเอกสาร\n“กรุณาแนบหลักฐานใบอนุญาตผู้ดำเนินการสปา”\n[ แก้ไขเอกสาร ]', 'Document fix needed\n“Please attach the spa manager license”\n[ Fix document ]'), L('ข้อความบอกปัญหาและวิธีแก้ ไม่ใช้คำว่า pending หรือรหัสระบบบนหน้าจอผู้ยื่น', 'The message names the problem and the fix. No “pending” or system codes appear on the applicant screen.')],
    [L('เจ้าหน้าที่สองคนบันทึกผลคำขอเดียวกันพร้อมกัน', 'Two officers record a result for the same application at the same time'), L('ผลของคนหนึ่งอาจถูกเขียนทับ', 'One officer’s result may be overwritten'), L('ใช้ optimistic locking ด้วยเลขรุ่น ให้ผู้บันทึกทีหลังเห็นข้อมูลล่าสุดก่อนยืนยัน', 'Use optimistic locking with a version number, so the later one sees the latest data before confirming'), L('การบันทึกด้วยรุ่นเก่าถูกปฏิเสธ และ audit แสดงลำดับเหตุการณ์ครบ', 'A save with an old version is rejected, and the audit log shows the full sequence')],
  ],
  [
    [L('ข้อความแจ้งเตือนควรมีเลขบัตรประชาชนของผู้ยื่นไหม?', 'Should a notification include the applicant’s national ID number?'), L('ไม่ควร ใส่แค่สิ่งที่ต้องทำและลิงก์กลับ', 'No, only what to do and a link back'), L('ควร เพื่อยืนยันตัวตน', 'Yes, to confirm identity'), L('การแจ้งเตือนไม่ควรมีข้อมูลส่วนบุคคล ผู้ใช้กดลิงก์แล้วยืนยันตัวตนก่อนดูรายละเอียด', 'Notifications should carry no personal data. The user follows the link and verifies identity before seeing details.')],
    [L('เหตุการณ์จากระบบ', 'System event'), 'application.action_required\nappId = APP-S01\neventId = E-0042', L('ข้อความถึงผู้ยื่น', 'Message to the applicant'), L('“คำขอสปาต้องแก้ไขเอกสาร 1 รายการ”\nเปิดดูในระบบ →', '“Your spa application needs 1 document fixed”\nOpen in the system →'), L('เนื้อความบอกสิ่งที่ต้องทำ ข้อมูลจริงอยู่ในแฟ้มคำขอ', 'The text says what to do; the real data stays in the application file.')],
    [L('ระบบส่งข้อความเดิมซ้ำสามครั้งหลังรีสตาร์ต', 'The system sends the same message three times after a restart'), L('ผู้ยื่นสับสนและอาจคิดว่ามีปัญหาใหม่', 'The applicant is confused and may think there is a new problem'), L('ใช้ eventId เป็น dedupe key และเก็บผลการส่งของแต่ละเหตุการณ์', 'Use eventId as a dedupe key and store the delivery result of each event'), L('ส่ง event เดิมซ้ำ แล้วตรวจว่าผู้ยื่นได้ข้อความเดียว', 'Resend the same event and check that the applicant gets only one message')],
  ],
  [
    [L('สถานะ “อนุมัติแล้ว” แปลว่าได้ใบอนุญาตแล้วหรือยัง?', 'Does the status “Approved” mean the license has been issued?'), L('ยัง อาจต้องชำระค่าธรรมเนียมและรอออกเอกสาร', 'Not yet; fees and issuing may still be pending'), L('ใช่ ได้ใบอนุญาตแล้ว', 'Yes, the license is issued'), L('APPROVED แยกจาก ISSUED หน้าจอต้องบอกขั้นที่เหลือ เช่น ค่าธรรมเนียมหรือการออกเอกสาร (T16)', 'APPROVED is separate from ISSUED. The screen must show the remaining steps, such as fees or issuing (T16).')],
    [L('สถานะรายคำขอ', 'Status per application'), L('โรงแรม     กำลังพิจารณา\nห้องอาหาร  ออกหนังสือรับรองแล้ว (จำลอง)\nสปา        ต้องแก้ไขข้อมูล\nอาคาร/EIA  รอข้อมูล', 'Hotel         Under review\nRestaurant    Certificate issued (simulated)\nSpa           Correction required\nBuilding/EIA  Awaiting data'), L('สถานะแฟ้มโครงการ', 'Project file status'), L('กำลังดำเนินการ\nพร้อมเปิดกิจการ: ยังไม่ได้\nค้าง 3 เรื่อง', 'In progress\nReady to open: not yet\n3 matters outstanding'), L('แฟ้มรวมไม่ขึ้นพร้อมเปิดกิจการจนทุกข้อกำหนดผ่าน', 'The overall file never shows Ready to open until every requirement passes.')],
    [L('ชำระค่าธรรมเนียมแล้ว แต่ระบบรับผลชำระไม่ได้เพราะเครือข่ายขาด', 'The fee was paid, but the system missed the payment result because the network dropped'), L('ผู้ยื่นอาจจ่ายซ้ำ หรือระบบขึ้น “ชำระแล้ว” ก่อนยืนยันจริง', 'The applicant may pay twice, or the system may show “Paid” before it is confirmed'), L('แสดง “รอตรวจสอบการชำระ” เก็บเลขอ้างอิงเดิม และกระทบยอดกับผู้รับชำระก่อนเปลี่ยนสถานะ', 'Show “Checking payment”, keep the same reference number, and reconcile with the payment provider before changing the status'), L('ทดสอบ T15 เมื่อ callback ไม่มาถึง สถานะไม่เป็น PAID หรือ ISSUED จนกว่ายืนยัน', 'Test T15: when the callback never arrives, the status does not become PAID or ISSUED until confirmed')],
  ],
  [
    [L('ใบอนุญาตใกล้หมดอายุ ระบบควรเปลี่ยนเป็น “หมดอายุ” ล่วงหน้าไหม?', 'A license is about to expire. Should the system switch it to “Expired” early?'), L('ไม่ควร เตือนก่อน แล้วเปลี่ยนเมื่อครบกำหนดจริง', 'No, remind first and switch only when it is actually due'), L('ควร เพื่อให้รีบต่ออายุ', 'Yes, so the operator renews quickly'), L('EXPIRED ใช้เมื่อครบกำหนดจริงตามข้อมูลหน่วยงาน ก่อนหน้านั้นเป็นการเตือนต่ออายุ', 'EXPIRED is used only when the agency’s due date is actually reached. Before that, the system sends renewal reminders.')],
    [L('ข้อมูลใบอนุญาต (จำลอง)', 'License data (simulated)'), L('LIC-SAMPLE-H01\nออกโดย: หน่วยงานผู้มีอำนาจ\nหมดอายุ: ตามที่หน่วยงานกำหนด', 'LIC-SAMPLE-H01\nIssued by: the authorized agency\nExpires: as set by the agency'), L('งานที่ระบบสร้าง', 'Tasks the system creates'), L('เตือน 30 / 7 / 1 วันก่อนครบกำหนด\nลิงก์: ขั้นตอนต่ออายุ', 'Remind 30 / 7 / 1 days before due\nLink: renewal steps'), L('วันที่มาจากหน่วยงาน ไม่ใช่ค่าที่ระบบเดาเอง', 'Dates come from the agency, never guessed by the system.')],
    [L('งานเตือนต่ออายุไม่ทำงานไปหนึ่งคืน', 'The renewal reminder job did not run for one night'), L('ผู้ประกอบการอาจพลาดกำหนดต่ออายุ', 'The operator may miss the renewal date'), L('ให้งานทำซ้ำได้โดยไม่ซ้ำผล ย้อนตรวจรายการที่พลาดในรอบถัดไป และแจ้งเตือนทีมเมื่องานล้มเหลว', 'Make the job safe to rerun without duplicate results, catch up on missed items in the next run, and alert the team when the job fails'), L('จำลองงานหยุดหนึ่งรอบ รอบถัดไปต้องส่งเตือนที่ค้างครบโดยไม่ซ้ำ', 'Simulate one missed run; the next run must send every outstanding reminder without duplicates')],
  ],
];

export function practice(container, level, index, pause) {
  container.onfocusin = pause;
  const key = level + index;
  if (container.dataset.key === key) return;
  container.dataset.key = key;
  container.replaceChildren();
  const [quiz, trace, fault] = labs[index];
  const add = (tag, text) => {
    const el = document.createElement(tag);
    el.textContent = text;
    container.append(el);
    return el;
  };
  const button = (label, action) => {
    const el = add('button', label);
    el.type = 'button';
    el.onclick = () => { pause(); action(); };
    return el;
  };
  if (level === 'beginner') {
    add('h3',L('ลองทายจากสิ่งที่เห็น', 'Guess from what you see'));
    add('p',quiz[0]);
    const answer = document.createElement('p');
    answer.setAttribute('aria-live','polite');
    for (const n of (index % 2 ? [1,2] : [2,1])) {
      button(quiz[n], () => { answer.textContent = (n===1?L('ถูกต้อง · ', 'Correct · '):L('ลองพิจารณาอีกครั้ง · ', 'Think again · '))+quiz[3]; });
    }
    container.append(answer);
  } else if (level === 'intermediate') {
    add('h3',L('ตรวจข้อมูลสองฝั่ง', 'Check both sides of the data'));
    const code=document.createElement('pre');
    const controls=[0,2].map(n=>button(trace[n],()=>select(n)));
    function select(n) {
      code.textContent=trace[n+1];
      controls.forEach((el,i)=>el.setAttribute('aria-pressed',String(i===n/2)));
    }
    container.append(code); select(0); add('p',trace[4]);
  } else {
    add('h3',L('วิเคราะห์กรณีขัดข้อง', 'Analyse a failure case'));
    add('p',fault[0]);
    const result=document.createElement('div');
    button(L('ดูผลกระทบและวิธีตรวจสอบ', 'See the impact and how to check'),()=>{
      result.replaceChildren();
      [L('ผลกระทบ', 'Impact'),L('แนวทางรับมือ', 'How to handle it'),L('ตรวจว่าระบบทำงานถูกต้อง', 'Check the system works')].forEach((label,i)=>{
        const row=document.createElement('p'), title=document.createElement('strong');
        title.textContent=label+' · '; row.append(title,fault[i+1]); result.append(row);
      });
    });
    container.append(result);
  }
}

export function autoplayOnEntry(start) {
  if (matchMedia('(prefers-reduced-motion: reduce)').matches) return;
  if (!document.hidden) { start(); return; }
  const onVisible = () => {
    if (document.hidden) return;
    document.removeEventListener('visibilitychange',onVisible);
    start();
  };
  document.addEventListener('visibilitychange',onVisible);
}
