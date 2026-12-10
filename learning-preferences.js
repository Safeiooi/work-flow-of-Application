const levelKey = 'kamphon.learning-level';
const stepKey = 'kamphon.last-step';
const levels = ['beginner', 'intermediate', 'advanced'];
const sessionValues = new Map();

function read(key) {
  try { return localStorage.getItem(key) ?? sessionValues.get(key); }
  catch { return sessionValues.get(key); }
}

function write(key, value) {
  sessionValues.set(key, value);
  try { localStorage.setItem(key, value); } catch { /* Keep the choice for this page. */ }
}

export function readLevel() {
  const level = read(levelKey);
  return levels.includes(level) ? level : 'beginner';
}

export function writeLevel(level) {
  if (levels.includes(level)) write(levelKey, level);
}

export function readLastStep() {
  const step = Number(read(stepKey));
  return Number.isInteger(step) && step >= 1 && step <= 28 ? step : 1;
}

export function rememberStep(step) {
  if (step !== readLastStep() && Number.isInteger(step) && step >= 1 && step <= 28) {
    write(stepKey, String(step));
  }
}
