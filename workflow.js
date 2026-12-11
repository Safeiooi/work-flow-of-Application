import { L } from './assets/i18n.js';
import {drawPicture,routePictures} from './illustrations.js';
import { practice, autoplayOnEntry } from './practice.js';
import { readLastStep, readLevel, writeLevel } from './learning-preferences.js';
import { journey } from './overview-journey.js';
import { mountOverviewMap } from './overview-map.js';

const byId = id => document.getElementById(id);
const beatLinks = [2, 8, 11, 18, 19, 20, 24, 28];
const duration = 4800;
const playButton = byId('overview-play');
const levelControl = byId('workflow-level');
let level = readLevel();
let current = positionFromUrl();
let progress = 0;
let playing = false;
let frame = 0;
let lastTime = 0;
const map = mountOverviewMap(byId('overview-map'), inspect);

function positionFromUrl() {
  const hop = /^#hop-([1-8])$/.exec(location.hash);
  if (hop) return Number(hop[1]) - 1;
  const stage = /^#stage-([1-6])$/.exec(location.hash);
  return stage ? journey.findIndex(leg => leg.topic === Number(stage[1])) : 0;
}

function showLeg() {
  const leg = journey[current];
  const copy = leg[level];
  drawPicture(byId('picture'),routePictures[current]);
  practice(byId("practice"),level,current,pause);
  byId('journey-count').textContent = L('ช่วงที่ ', 'Leg ') + (current + 1) + L(' จาก ', ' of ') + journey.length;
  byId('stage-count').textContent = leg.from + ' → ' + leg.to;
  byId('stage-title').textContent = leg.title;
  byId('stage-explanation').textContent = copy.explanation;
  byId('stage-input').textContent = copy.input;
  byId('stage-output').textContent = copy.output;
  const link = byId('stage-link');
  link.href = './lesson.html#step-' + beatLinks[current];
  link.setAttribute('aria-label',L('ดูเหตุการณ์ละเอียด ', 'See detailed events: ') + leg.title + L(' เหตุการณ์ที่ ', ', event ') + beatLinks[current]);
  byId('overview-prev').disabled = current === 0;
  byId('overview-next').disabled = current === journey.length-1;
  map.update(current,progress);
}

function showTransport() {
  const complete = current === journey.length-1 && progress >= 1;
  const label = playing ? L('หยุดชั่วคราว', 'Pause') : complete ? L('เล่นอีกครั้ง', 'Play again') : progress > 0 ? L('เล่นต่อ', 'Continue') : L('เล่นเส้นทาง', 'Play route');
  byId('play-caption').textContent = label;
  byId('play-symbol').setAttribute('d', playing ? 'M4 3H8V17H4ZM12 3H16V17H12Z' : 'M5 3 16 10 5 17Z');
  playButton.setAttribute('aria-pressed', String(playing));
  playButton.dataset.playing = String(playing);
}

function pause() {
  playing = false;
  cancelAnimationFrame(frame);
  showTransport();
}

function inspect(index, updateUrl = true) {
  pause();
  current = index;
  progress = 0;
  if (updateUrl) history.replaceState(null,'','#hop-' + (index + 1));
  showLeg();
  showTransport();
}

function tick(now) {
  if (!playing) return;
  progress += Math.max(0, now-lastTime) / duration;
  lastTime = now;
  if (progress >= 1) {
    const target = current + Math.floor(progress);
    if (target >= journey.length) {
      current = journey.length-1;
      progress = 1;
      showLeg();
      pause();
      return;
    }
    current = target;
    progress %= 1;
    showLeg();
  } else {
    map.update(current,progress);
  }
  frame = requestAnimationFrame(tick);
}

function play() {
  if (current===journey.length-1 && progress>=1) inspect(0);
  playing = true;
  lastTime = performance.now();
  showTransport();
  frame = requestAnimationFrame(tick);
}

playButton.addEventListener('click', () => {
  if (playing) {
    pause();
    history.replaceState(null,'','#hop-' + (current + 1));
  } else play();
});
byId('overview-prev').addEventListener('click', () => inspect(Math.max(0,current-1)));
byId('overview-next').addEventListener('click', () => inspect(Math.min(journey.length-1,current+1)));
byId('overview-restart').addEventListener('click', () => { inspect(0); play(); });
byId('inspect-leg').addEventListener('click', () => {
  pause();
  history.replaceState(null,'','#hop-' + (current + 1));
  byId('stage-title').focus({preventScroll:true});
  byId('stage-detail').scrollIntoView({block:'start'});
});
levelControl.addEventListener('change', () => {
  level = levelControl.value;
  writeLevel(level);
  showLeg();
});
function syncPreferences() {
  level = readLevel();
  levelControl.value = level;
  const step = readLastStep();
  const link = document.querySelector('.masthead .source-link');
  link.href = './lesson.html#step-' + step;
  link.firstChild.textContent = step > 1 ? L('อ่านต่อเหตุการณ์ที่ ', 'Continue at event ') + step + ' ' : L('ข้อกำหนดและสถานะ 28 เหตุการณ์ ', 'Requirements and statuses, 28 events ');
  showLeg();
}
window.addEventListener('hashchange', () => {
  if (/^#(?:stage-[1-6]|hop-[1-8])$/.test(location.hash) || !location.hash) inspect(positionFromUrl(), false);
});
window.addEventListener('pageshow', syncPreferences);
window.addEventListener('storage', syncPreferences);
document.addEventListener('visibilitychange', () => { if (document.hidden && playing) pause(); });
syncPreferences();
showTransport();

autoplayOnEntry(play);
