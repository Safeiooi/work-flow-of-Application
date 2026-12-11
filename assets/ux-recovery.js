// Prototype demo on the UX page: form error recovery for the food-area question.
// Blank is not 0: the user either enters an area or chooses "unknown" to save a draft.
// A network failure keeps the draft and the same reference so a retry cannot duplicate it.
const screen = document.querySelector('#ux-screen');
const network = document.querySelector('#ux-network');
let step = 'form', area = '', unknown = false, error = '', attempts = 0;
const ref = 'RCV-DEMO-0042';

function el(tag, props = {}, ...children) {
  const node = Object.assign(document.createElement(tag), props);
  node.append(...children);
  return node;
}

function render(focusTarget) {
  screen.replaceChildren();
  if (step === 'form') {
    if (error) {
      const link = el('a', { href: '#ux-area', textContent: error });
      link.onclick = e => { e.preventDefault(); screen.querySelector('#ux-area').focus(); };
      screen.append(el('div', { className: 'summary', role: 'alert' }, el('b', { textContent: 'ยังบันทึกไม่ได้ · ' }), link));
    }
    const input = el('input', { id: 'ux-area', inputMode: 'decimal', value: area, disabled: unknown });
    input.setAttribute('aria-invalid', String(Boolean(error)));
    input.setAttribute('aria-describedby', 'ux-area-help');
    input.oninput = () => { area = input.value; };
    const check = el('input', { type: 'checkbox', id: 'ux-unknown', checked: unknown });
    check.onchange = () => { unknown = check.checked; error = ''; if (unknown) area = ''; render(); };
    screen.append(
      el('h3', { textContent: 'พื้นที่ห้องอาหาร' }),
      el('div', { className: 'field-line' },
        el('label', { htmlFor: 'ux-area', textContent: 'พื้นที่ (ตร.ม.)' }), input,
        el('small', { id: 'ux-area-help', textContent: 'ใช้ตัดสินว่าต้องแจ้งจัดตั้ง (ไม่เกิน 200 ตร.ม.) หรือขอใบอนุญาต' })),
      el('label', {}, check, ' ยังไม่ทราบ บันทึกเป็นแบบร่างก่อน'),
      el('button', { type: 'button', textContent: 'บันทึกและไปต่อ', onclick: save }));
  } else if (step === 'failed') {
    screen.append(el('h3', { textContent: 'ส่งไม่สำเร็จ ข้อมูลยังอยู่' }),
      el('p', { textContent: 'เครือข่ายขัดข้อง นี่ไม่ใช่ผลการพิจารณา แบบร่างถูกเก็บไว้ ลองส่งอีกครั้งด้วยเลขอ้างอิงเดิม' }),
      el('p', { textContent: 'เลขอ้างอิงสำหรับติดต่อเจ้าหน้าที่: ' + ref }),
      el('button', { type: 'button', textContent: 'ลองส่งอีกครั้ง', onclick: save }),
      el('button', { type: 'button', className: 'secondary', textContent: 'กลับไปแก้ไข', onclick: () => { step = 'form'; render('#ux-area'); } }));
  } else {
    const draft = unknown;
    screen.append(el('div', { className: 'ok', role: 'status' },
      el('b', { textContent: draft ? 'บันทึกแบบร่างแล้ว' : 'บันทึกแล้ว' })),
      el('p', { textContent: draft ? 'ยังไม่ทราบพื้นที่ ระบบแสดงทั้งเส้นทางแจ้งจัดตั้งและใบอนุญาตไว้ก่อน' : `พื้นที่ ${area} ตร.ม. · ${Number(area) <= 200 ? 'แจ้งจัดตั้งสถานที่จำหน่ายอาหาร' : 'ขอใบอนุญาตจัดตั้งสถานที่จำหน่ายอาหาร'}` }),
      el('p', { textContent: `เลขอ้างอิง ${ref}${attempts > 1 ? ` · ส่ง ${attempts} ครั้ง ได้คำขอเดียว` : ''}` }),
      el('a', { href: './mockup.html#screen-A05', textContent: 'ดูหน้าจอขั้นถัดไป: เอกสาร →' }));
  }
  if (focusTarget) screen.querySelector(focusTarget)?.focus();
}

function save() {
  if (step === 'form' && !unknown) {
    const text = area.trim().replace(/,/g, '');
    const value = Number(text);
    if (text === '') { error = 'ยังไม่ได้ระบุพื้นที่ห้องอาหาร — กรอกพื้นที่ หรือเลือกยังไม่ทราบเพื่อบันทึกแบบร่าง'; render('.summary a'); return; }
    if (!Number.isFinite(value) || value <= 0) { error = 'พื้นที่ต้องเป็นตัวเลขมากกว่า 0 — เช่น 150 หรือ 200.5'; render('.summary a'); return; }
  }
  error = '';
  attempts += 1;
  step = network.value === 'fail' && attempts === 1 ? 'failed' : 'done';
  render('button');
}

document.querySelector('#ux-reset').onclick = () => { step = 'form'; area = ''; unknown = false; error = ''; attempts = 0; network.value = 'ok'; render(); };
render();
