import { L, isEn } from './assets/i18n.js';
import {drawPicture,topicPictures} from './illustrations.js';
import { practice, autoplayOnEntry } from './practice.js';
import './motion-topics.js';
import { drawDiagram } from './diagram.js';
import { getBeatContent } from './lesson-levels.js';
import { readLevel, writeLevel, readLastStep, rememberStep } from './learning-preferences.js';
import { glossary, levelNotes, topicIntros } from './reading-guide.js';

const topics = window.MOTION_TOPICS;
const steps = topics.flatMap((topic, topicIndex) =>
  topic.beats.map((beat, localIndex) => ({ topic, topicIndex, beat, localIndex }))
);
const firstSteps = topics.map((_, i) => steps.findIndex(step => step.topicIndex === i));
const durationMs = 6000;
const byId = id => document.getElementById(id);
const ui = Object.fromEntries([
  'curriculum', 'topic-position', 'topic-picker', 'lesson-title', 'lesson-eng',
  'beat-count', 'beat-title', 'beat-text', 'beat-tag', 'diagram', 'booking-value',
  'food-value', 'prev', 'next', 'play', 'play-icon', 'play-label', 'replay',
  'scrub', 'elapsed', 'beat-list', 'mode', 'speed', 'level', 'level-note',
  'term-name', 'term-definition', 'topic-intro', 'workflow-link'
].map(id => [id, byId(id)]));

const icons = {
  play: '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="m7 4 13 8-13 8z" fill="currentColor"/></svg>',
  pause: '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M6 4h4v16H6zm8 0h4v16h-4z" fill="currentColor"/></svg>'
};

let index = 0;
let progress = 0;
let playing = false;
let oneShot = false;
let lastTime = 0;
let frame = 0;
let drawnTopic = -1;
let level = readLevel();
let diagram;
let lastProgressLabel = '';
const bound = (value, min, max) => Math.max(min, Math.min(max, value));

function jumpButton(label, className, target, description) {
  const button = document.createElement('button');
  button.type = 'button';
  button.className = className;
  button.textContent = label;
  button.title = description;
  button.setAttribute('aria-label', description);
  button.addEventListener('click', () => jumpTo(target));
  return button;
}

function span(className, text) {
  const element = document.createElement('span');
  element.className = className;
  element.textContent = text;
  return element;
}

function buildCurriculum() {
  topics.forEach((topic, i) => {
    const seq = String(i + 1).padStart(2, '0');
    const button = jumpButton('', 'topic-button', firstSteps[i], L('หัวข้อที่ ', 'Topic ') + (i + 1) + ' ' + topic.short);
    button.append(span('topic-number', seq), span('topic-name', topic.short),
      span('topic-count', String(topic.beats.length)));
    ui.curriculum.append(button);
    if (ui['topic-picker']) {
      const option = new Option(seq + '  ' + topic.short, String(i));
      ui['topic-picker'].add(option);
    }
  });
}

function markCurrent(container, selected) {
  Array.from(container.children).forEach((button, i) => {
    if (i === selected) button.setAttribute('aria-current', 'step');
    else button.removeAttribute('aria-current');
  });
}

function renderReading() {
  const { beat, topic, topicIndex } = steps[index];
  const copy = getBeatContent(beat, level);
  const picture = topicPictures[topicIndex];
  const detail = { 'validation.failed':'docs','item.corrected':'docs','applications.created':'case','application.submitted':'case','prerequisite.checked':'blocked','correction.requested':'review','correction.resubmitted':'review','decision.made':'fee','license.issued':'issue','renewal.tracked':'renew','review.started':'review' };
  drawPicture(byId('picture'),detail[beat.tag] || picture);
  const lab = [0,1,2,3,4,6][topicIndex];
  practice(byId("practice"),level,index===19 ? 4 : index===20 ? 5 : index===27 ? 7 : lab,stop);
  ui.level.value = level;
  ui['level-note'].textContent = levelNotes[level];
  ui['topic-intro'].textContent = topicIntros[level]?.[topicIndex] ?? topic.intro;
  ui['beat-title'].textContent = copy.title;
  ui['beat-text'].textContent = copy.text;
  ui['beat-tag'].textContent = copy.tag;
  ui['booking-value'].textContent = copy.payload;
  ui['food-value'].textContent = copy.food;
  ui['term-name'].textContent = beat.tag;
  ui['term-definition'].textContent = glossary[beat.tag];
}

function labelBeatButtons() {
  const { topic } = steps[index];
  topic.beats.forEach((beat, i) => {
    const button = ui['beat-list'].children[i];
    const name = L('เหตุการณ์ที่ ', 'Event ') + (i + 1) + ' · ' + getBeatContent(beat, level).title;
    button.title = name;
    button.setAttribute('aria-label', name);
  });
}

function renderStep() {
  const { topic, topicIndex, beat, localIndex } = steps[index];
  const stationName = id => topic.nodes.find(node => node.id === id).label;
  byId('route-label').textContent = stationName(beat.from) + ' → ' + stationName(beat.to);
  if (drawnTopic !== topicIndex) {
    ui['lesson-title'].textContent = topic.title;
    const visual = byId('topic-visual');
    const art = [['hotel-campus',L('โครงการโรงแรม 60 ห้องที่มีห้องอาหารและสปา', 'A 60-room hotel project with a restaurant and a spa')],['secure-documents',L('แฟ้มกิจการและเอกสารที่ส่งอย่างปลอดภัย', 'A business file and documents sent securely')],['secure-documents',L('คลังเอกสารและการตรวจความครบถ้วน', 'A document store and completeness checks')],['one-stop',L('ระบบกลางส่งคำขอถึงหน่วยงานที่รับผิดชอบ', 'The central hub sends applications to the responsible agencies')],['one-stop',L('การนัดตรวจและพิจารณาของหน่วยงาน', 'Agency inspections and decisions')],['hotel-campus',L('โรงแรมที่ติดตามเงื่อนไขและการต่ออายุ', 'A hotel tracking its conditions and renewals')]][topicIndex];
    visual.src = '/assets/hotel/illustrations/' + art[0] + '.svg';
    visual.alt = art[1];
    ui['lesson-eng'].textContent = topic.eng;
    ui['lesson-eng'].hidden = isEn;
    if (ui['topic-position']) ui['topic-position'].textContent = L('หัวข้อที่ ', 'Topic ') + (topicIndex + 1) + L(' จาก ', ' of ') + topics.length;
    if (ui['topic-picker']) ui['topic-picker'].value = String(topicIndex);
    markCurrent(ui.curriculum, topicIndex);
    ui['beat-list'].replaceChildren(...topic.beats.map((item, k) =>
      jumpButton(String(k + 1), 'beat-jump', firstSteps[topicIndex] + k, L('เหตุการณ์ที่ ', 'Event ') + (k + 1) + ' · ' + item.title)
    ));
    labelBeatButtons();
    ui['workflow-link'].href = './order.html#stage-' + (topicIndex + 1);
    ui['workflow-link'].hidden = false;
    drawnTopic = topicIndex;
  }
  markCurrent(ui['beat-list'], localIndex);
  ui['beat-count'].textContent = L('เหตุการณ์ ', 'Event ') + (localIndex + 1) + ' / ' + topic.beats.length;
  renderReading();
  ui.elapsed.textContent = L('เหตุการณ์ที่ ', 'Event ') + (index + 1) + L(' จาก ', ' of ') + steps.length;
  ui.prev.disabled = index === 0;
  ui.next.disabled = index === steps.length - 1;
  diagram?.destroy?.();
  diagram = drawDiagram(ui.diagram, topic, localIndex);
  document.title = topic.short + L(' · ข้อกำหนดและสถานะ (กรณีศึกษา)', ' · Requirements and statuses (case study)');
  rememberStep(index + 1);
  const hash = '#step-' + (index + 1);
  if (location.hash !== hash) history.replaceState(null, '', hash);
  renderPosition();
  renderControls();
}

function renderPosition() {
  diagram.update(progress);
  const position = index + progress;
  ui.scrub.value = String(position);
  ui.scrub.style.setProperty('--scrub-progress', (position / steps.length * 100) + '%');
  const description = L('เหตุการณ์ ', 'Event ') + (index + 1) + L(' จาก ', ' of ') + steps.length + ' · ' + Math.round(progress * 100) + '%';
  if (lastProgressLabel !== description) {
    ui.scrub.setAttribute('aria-valuetext', description);
    lastProgressLabel = description;
  }
}

function renderControls() {
  const atEnd = index === steps.length - 1 && progress >= 1;
  let label = ui.mode.value === 'step' ? L('เล่นทีละเหตุการณ์', 'Play one') : L('เล่นต่อเนื่อง', 'Play all');
  if (playing) label = L('หยุดชั่วคราว', 'Pause');
  else if (atEnd) label = L('เล่นตั้งแต่ต้น', 'Replay');
  else if (progress >= 1) label = L('เล่นเหตุการณ์ถัดไป', 'Play next');
  else if (progress > 0) label = L('เล่นต่อ', 'Continue');
  ui['play-label'].textContent = label;
  ui['play-icon'].innerHTML = playing ? icons.pause : icons.play;
  ui.play.setAttribute('aria-label', label);
  ui.play.setAttribute('aria-pressed', String(playing));
  ui.play.dataset.playing = String(playing);
}

function stop() {
  playing = false;
  lastTime = 0;
  cancelAnimationFrame(frame);
  frame = 0;
  renderControls();
}

function jumpTo(target, fraction = 0) {
  stop();
  oneShot = false;
  index = bound(target, 0, steps.length - 1);
  progress = bound(fraction, 0, 1);
  renderStep();
}

function advance(now) {
  if (!playing) return;
  const elapsed = Math.max(0, now - lastTime);
  lastTime = now;
  progress += elapsed * Number(ui.speed.value) / durationMs;
  if (progress >= 1) {
    if (oneShot || ui.mode.value === 'step' || index === steps.length - 1) {
      progress = 1;
      renderPosition();
      stop();
      return;
    }
    const whole = Math.floor(progress);
    if (index + whole >= steps.length) {
      index = steps.length - 1;
      progress = 1;
      renderStep();
      stop();
      return;
    }
    index += whole;
    progress -= whole;
    renderStep();
  } else {
    renderPosition();
  }
  frame = requestAnimationFrame(advance);
}

function start(replayOnly = false) {
  cancelAnimationFrame(frame);
  if (replayOnly) {
    progress = 0;
    oneShot = true;
  }
  else if (progress >= 1) {
    oneShot = false;
    index = index === steps.length - 1 ? 0 : index + 1;
    progress = 0;
    renderStep();
  }
  playing = true;
  lastTime = performance.now();
  renderPosition();
  renderControls();
  frame = requestAnimationFrame(advance);
}

function toggle() {
  if (playing) stop();
  else start();
}

function stepFromUrl() {
  const number = /^#step-(\d+)$/.exec(location.hash)?.[1];
  return bound((number ? Number(number) : readLastStep()) - 1, 0, steps.length - 1);
}

function syncLevel() {
  level = readLevel();
  renderReading();
  labelBeatButtons();
}
ui.level.addEventListener('change', () => {
  writeLevel(ui.level.value);
  syncLevel();
});
window.addEventListener('pageshow', syncLevel);
window.addEventListener('storage', () => { if (readLevel() !== level) syncLevel(); });
ui.play.addEventListener('click', toggle);
ui.prev.addEventListener('click', () => jumpTo(index - 1));
ui.next.addEventListener('click', () => jumpTo(index + 1));
ui.replay.addEventListener('click', () => start(true));
ui.mode.addEventListener('change', () => { oneShot = false; renderControls(); });
ui['topic-picker']?.addEventListener('change', event => jumpTo(firstSteps[Number(event.target.value)]));
ui.scrub.min = '0';
ui.scrub.max = String(steps.length);
ui.scrub.step = '0.001';
ui.scrub.addEventListener('input', () => {
  const position = bound(Number(ui.scrub.value), 0, steps.length);
  const target = Math.min(Math.floor(position), steps.length - 1);
  if (target !== index) jumpTo(target, position - target);
  else {
    stop();
    oneShot = false;
    progress = position - target;
    renderPosition();
    renderControls();
  }
});
ui.scrub.addEventListener('keydown', event => {
  if (event.key === 'ArrowRight' || event.key === 'ArrowLeft') {
    event.preventDefault();
    jumpTo(index + (event.key === 'ArrowRight' ? 1 : -1));
  }
});
document.querySelector('.skip-link').addEventListener('click', event => {
  event.preventDefault();
  byId('lesson').focus();
});
window.addEventListener('hashchange', () => {
  if (/^#step-\d+$/.test(location.hash)) jumpTo(stepFromUrl());
});
document.addEventListener('visibilitychange', () => { if (document.hidden && playing) stop(); });
document.addEventListener('keydown', event => {
  if (event.ctrlKey || event.metaKey || event.altKey || event.target.closest('input,select,textarea,button,a,summary,[contenteditable="true"]')) return;
  if (event.code === 'Space') { event.preventDefault(); toggle(); }
  else if (event.key === 'ArrowRight' && index < steps.length - 1) { event.preventDefault(); jumpTo(index + 1); }
  else if (event.key === 'ArrowLeft' && index > 0) { event.preventDefault(); jumpTo(index - 1); }
});

buildCurriculum();
index = stepFromUrl();
renderStep();
const landing = new URL(location.href);
if (landing.searchParams.get('open') === 'account') {
  const account = byId('account');
  account.open = true;
  account.querySelector('summary').focus();
  landing.searchParams.delete('open');
  history.replaceState(null, '', landing);
} else { autoplayOnEntry(start); }
