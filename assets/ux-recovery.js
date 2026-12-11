// Prototype demo on the UX page: form error recovery for the food-area question.
// Blank is not 0: the user either enters an area or chooses "unknown" to save a draft.
// A network failure keeps the draft and the same reference so a retry cannot duplicate it.
const L = (th, en) => document.documentElement.lang === 'en' ? en : th;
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
      screen.append(el('div', { className: 'summary', role: 'alert' }, el('b', { textContent: L('ยังบันทึกไม่ได้ · ', 'Not saved yet · ') }), link));
    }
    const input = el('input', { id: 'ux-area', inputMode: 'decimal', value: area, disabled: unknown });
    input.setAttribute('aria-invalid', String(Boolean(error)));
    input.setAttribute('aria-describedby', 'ux-area-help');
    input.oninput = () => { area = input.value; };
    const check = el('input', { type: 'checkbox', id: 'ux-unknown', checked: unknown });
    check.onchange = () => { unknown = check.checked; error = ''; if (unknown) area = ''; render(); };
    screen.append(
      el('h3', { textContent: L('พื้นที่ห้องอาหาร', 'Restaurant area') }),
      el('div', { className: 'field-line' },
        el('label', { htmlFor: 'ux-area', textContent: L('พื้นที่ (ตร.ม.)', 'Area (sq m)') }), input,
        el('small', { id: 'ux-area-help', textContent: L('ใช้ตัดสินว่าต้องแจ้งจัดตั้ง (ไม่เกิน 200 ตร.ม.) หรือขอใบอนุญาต', 'Decides between a notification (up to 200 sq m) and a license') })),
      el('label', {}, check, L(' ยังไม่ทราบ บันทึกเป็นแบบร่างก่อน', ' Unknown — save as a draft for now')),
      el('button', { type: 'button', textContent: L('บันทึกและไปต่อ', 'Save and continue'), onclick: save }));
  } else if (step === 'failed') {
    screen.append(el('h3', { textContent: L('ส่งไม่สำเร็จ ข้อมูลยังอยู่', 'Not sent — your data is still here') }),
      el('p', { textContent: L('เครือข่ายขัดข้อง นี่ไม่ใช่ผลการพิจารณา แบบร่างถูกเก็บไว้ ลองส่งอีกครั้งด้วยเลขอ้างอิงเดิม', 'A network problem, not a decision. The draft is kept; try sending again with the same reference.') }),
      el('p', { textContent: L('เลขอ้างอิงสำหรับติดต่อเจ้าหน้าที่: ', 'Reference for contacting an officer: ') + ref }),
      el('button', { type: 'button', textContent: L('ลองส่งอีกครั้ง', 'Try sending again'), onclick: save }),
      el('button', { type: 'button', className: 'secondary', textContent: L('กลับไปแก้ไข', 'Go back and edit'), onclick: () => { step = 'form'; render('#ux-area'); } }));
  } else {
    const draft = unknown;
    screen.append(el('div', { className: 'ok', role: 'status' },
      el('b', { textContent: draft ? L('บันทึกแบบร่างแล้ว', 'Draft saved') : L('บันทึกแล้ว', 'Saved') })),
      el('p', { textContent: draft ? L('ยังไม่ทราบพื้นที่ ระบบแสดงทั้งเส้นทางแจ้งจัดตั้งและใบอนุญาตไว้ก่อน', 'Area unknown, so the system shows both the notification and the license paths for now') : `${L('พื้นที่ ', 'Area ')}${area}${L(' ตร.ม.', ' sq m')} · ${Number(area) <= 200 ? L('แจ้งจัดตั้งสถานที่จำหน่ายอาหาร', 'food premises notification') : L('ขอใบอนุญาตจัดตั้งสถานที่จำหน่ายอาหาร', 'food premises license')}` }),
      el('p', { textContent: `${L('เลขอ้างอิง ', 'Reference ')}${ref}${attempts > 1 ? L(` · ส่ง ${attempts} ครั้ง ได้คำขอเดียว`, ` · sent ${attempts} times, one application`) : ''}` }),
      el('a', { href: './mockup.html#screen-A05', textContent: L('ดูหน้าจอขั้นถัดไป: เอกสาร →', 'See the next screen: documents →') }));
  }
  if (focusTarget) screen.querySelector(focusTarget)?.focus();
}

function save() {
  if (step === 'form' && !unknown) {
    const text = area.trim().replace(/,/g, '');
    const value = Number(text);
    if (text === '') { error = L('ยังไม่ได้ระบุพื้นที่ห้องอาหาร — กรอกพื้นที่ หรือเลือกยังไม่ทราบเพื่อบันทึกแบบร่าง', 'Restaurant area not given — enter the area, or choose Unknown to save a draft'); render('.summary a'); return; }
    if (!Number.isFinite(value) || value <= 0) { error = L('พื้นที่ต้องเป็นตัวเลขมากกว่า 0 — เช่น 150 หรือ 200.5', 'The area must be a number above 0 — e.g. 150 or 200.5'); render('.summary a'); return; }
  }
  error = '';
  attempts += 1;
  step = network.value === 'fail' && attempts === 1 ? 'failed' : 'done';
  render('button');
}

document.querySelector('#ux-reset').onclick = () => { step = 'form'; area = ''; unknown = false; error = ''; attempts = 0; network.value = 'ok'; render(); };
render();
