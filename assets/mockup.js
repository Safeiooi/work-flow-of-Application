// /mockup.html: screen map, click-through prototype, the Figma file and the screen-by-screen list.
// Screens come from mockup-screens.js, shared with the print deck. The Figma embed follows the
// site theme: Light page 0:1 or Dark page 9:157.
import { screens, byId, frameHTML } from './mockup-screens.js';

const esc = t => String(t).replace(/[&<>"]/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c]));
const badge = s => `<span class="mk-badge${s.group === 'officer' ? ' mk-badge-err' : ''}">${s.id}</span>`;

// Screen list
for (const s of screens) {
  const li = document.createElement('li');
  li.className = 'mk-screen' + (s.wide ? ' wide' : '');
  li.id = 'screen-' + s.id;
  li.innerHTML = frameHTML(s) + `<div>
    <h4>${badge(s)}${esc(s.title)}</h4>
    <p>${esc(s.desc)}</p>
    <dl class="mk-io">${s.io.map(([k, v]) => `<div><dt>${esc(k)}</dt><dd>${esc(v)}</dd></div>`).join('')}<div><dt>ข้อกำหนด</dt><dd>${esc(s.ref)}</dd></div></dl>
    <p class="mk-steps"><a href="./lesson.html#step-${s.step}"><span class="mk-num">${s.step}</span>เหตุการณ์ที่ ${s.step}</a></p>
  </div>`;
  document.getElementById(s.group === 'officer' ? 'list-officer' : 'list-applicant').append(li);
}

// Map
const lane = (group, label) => `<div class="mk-lane"><h3>${label}</h3><ol>${screens.filter(s => s.group === group)
  .map(s => `<li><a href="#screen-${s.id}"><b>${s.id}</b>${esc(s.title)}</a></li>`).join('')}</ol></div>`;
const map = document.getElementById('board-map');
map.innerHTML = lane('applicant', 'ผู้ประกอบการ') + lane('officer', 'เจ้าหน้าที่')
  + '<p class="mk-cross"><b>ทางเชื่อมสองฝั่ง</b> O02 ขอข้อมูลเพิ่ม → A08 · A08 ส่งกลับ → O02 ตรวจซ้ำ · O03 ผลพิจารณา → A10</p>';

// Click-through prototype
const proto = document.getElementById('board-proto');
const trail = [];
let current = 'A01';
function showScreen(id, push, focus) {
  if (push && current !== id) trail.push(current);
  current = id;
  const s = byId[id];
  proto.innerHTML = `<div class="mk-proto-screen">${frameHTML(s)}</div>
    <div class="mk-proto-side">
      <p class="mk-proto-id" aria-live="polite">${badge(s)}${esc(s.title)}</p>
      <p>${esc(s.desc)}</p>
      <h3>กดเพื่อไปต่อ</h3>
      <div class="mk-proto-next">${s.next.map(([label, to]) => `<button type="button" data-go="${to}">${esc(label)} <small>→ ${to}</small></button>`).join('')}</div>
      <div class="mk-proto-nav"><button type="button" data-act="back"${trail.length ? '' : ' disabled'}>ย้อนกลับ</button><button type="button" data-act="reset">เริ่มใหม่ที่ A01</button><button type="button" data-act="officer">มุมมองเจ้าหน้าที่ (สาธิต)</button></div>
    </div>`;
  if (focus) proto.querySelector('.mk-proto-next button')?.focus();
}
proto.addEventListener('click', e => {
  const b = e.target.closest('button');
  if (!b) return;
  if (b.dataset.go) showScreen(b.dataset.go, true, true);
  else if (b.dataset.act === 'back' && trail.length) showScreen(trail.pop(), false, true);
  else if (b.dataset.act === 'reset') { trail.length = 0; showScreen('A01', false, true); }
  else if (b.dataset.act === 'officer') showScreen('O01', true, true);
});
showScreen('A01', false, false);

// Figma file
const FIGMA = {
  file: '05gU3iR0LIUjhtTnRwTpfU', name: 'Hotel-Licensing-Mock-up', host: 'work-flow-of-application',
  light: { page: '0-1', start: '57-3' }, dark: { page: '9-157', start: '60-292' }
};
const frame = document.getElementById('figma-embed');
const open = document.getElementById('open-figma');
const hint = document.getElementById('board-hint');
const theme = () => (document.documentElement.dataset.theme === 'dark' ? 'dark' : 'light');
const figmaBase = kind => `https://www.figma.com/${kind}/${FIGMA.file}/${FIGMA.name}`;
const figmaDesign = () => `${figmaBase('design')}?node-id=${FIGMA[theme()].page}`;
const figmaProto = () => { const s = FIGMA[theme()].start; return `${figmaBase('proto')}?node-id=${s}&starting-point-node-id=${s.replace('-', '%3A')}`; };
const figmaEmbed = () => `https://embed.figma.com/design/${FIGMA.file}/${FIGMA.name}?node-id=${FIGMA[theme()].page}&embed-host=${FIGMA.host}&theme=${theme()}&footer=false&page-selector=false`;
const hints = {
  map: () => 'หน้าจอชุดนี้วาดด้วย HTML จากข้อมูลชุดเดียวกับเอกสาร PDF และไฟล์ Figma ไม่ใช่ภาพจากระบบจริง กดรหัสหน้าจอเพื่ออ่านรายละเอียดด้านล่าง',
  proto: () => 'กดปุ่มด้านขวาเพื่อไปหน้าถัดไป ปุ่ม “มุมมองเจ้าหน้าที่” สลับไปดูฝั่งผู้อนุญาต ทุกหน้าจอเป็นการสาธิตด้วยข้อมูลสมมติ',
  figma: () => `ไฟล์ Figma มีหน้าจอชุดเดียวกัน แสดงหน้า ${theme() === 'dark' ? 'Dark' : 'Light'} ตามโหมดของเว็บ ลากเพื่อเลื่อนดู ถ้ากรอบว่าง ให้กด “เปิดใน Figma” หรือ <a href="${figmaProto()}" target="_blank" rel="noopener">ลองกดตามเส้นทางใน Figma</a>`
};
function syncFigma() {
  open.href = figmaDesign();
  const view = panel.dataset.view;
  hint.innerHTML = hints[view]();
  if (view === 'figma' && frame.getAttribute('src') !== figmaEmbed()) frame.setAttribute('src', figmaEmbed());
}
new MutationObserver(syncFigma).observe(document.documentElement, { attributes: true, attributeFilter: ['data-theme'] });

// Tabs
const panel = document.getElementById('panel-board');
const tabs = [...document.querySelectorAll('.mk-tabs [role=tab]')];
function select(tab, focus) {
  tabs.forEach(t => { const on = t === tab; t.setAttribute('aria-selected', String(on)); t.tabIndex = on ? 0 : -1; });
  panel.dataset.view = tab.dataset.view;
  panel.setAttribute('aria-labelledby', tab.id);
  map.hidden = tab.dataset.view !== 'map';
  proto.hidden = tab.dataset.view !== 'proto';
  frame.hidden = tab.dataset.view !== 'figma';
  syncFigma();
  if (focus) tab.focus();
}
tabs.forEach((tab, i) => {
  tab.addEventListener('click', () => select(tab));
  tab.addEventListener('keydown', e => {
    const k = { ArrowRight: 1, ArrowLeft: -1 }[e.key];
    if (k) { e.preventDefault(); select(tabs[(i + k + tabs.length) % tabs.length], true); }
  });
});
syncFigma();
