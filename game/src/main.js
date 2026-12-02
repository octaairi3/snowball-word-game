// Boot and the wiring between the player and the rules: keyboard and
// mouse input go into the run, the step clock ticks while a snowball
// is in play, and the renderer paints the state after every change.
// The best score is kept in this browser between visits.
//
// ?seed=N fixes the snowball seeds. ?shot=start|play|feedback|end
// (with &seed=N) stages that scene instead of running the clock and
// sets window.__shotReady for a screenshot.
import { BEST_KEY } from './config.js';
import { createRandom } from './random.js';
import { createRenderer } from './render.js';
import { createRun, SCREEN_MELTED, SCREEN_OVER, SCREEN_PLAY, SCREEN_TITLE } from './snowball.js';
import { stageShot } from './shots.js';

const params = new URLSearchParams(window.location.search);
const shot = params.get('shot');
const seedParam = Number.parseInt(params.get('seed') ?? '', 10);
const seed = Number.isInteger(seedParam) ? seedParam : Math.floor(Math.random() * 4294967296);

const run = createRun(createRandom(seed));
const renderer = createRenderer(document);
const status = document.getElementById('status');

function readBest() {
  try {
    return Number.parseInt(window.localStorage.getItem(BEST_KEY) ?? '0', 10) || 0;
  } catch {
    return 0;
  }
}

function saveBest(value) {
  try {
    window.localStorage.setItem(BEST_KEY, String(value));
  } catch {
    // Storage can be off (private windows): the best score then lasts this visit only.
  }
}

let best = readBest();

function announce(message) {
  status.textContent = message;
}

function draw() {
  renderer.draw(run.state, best);
}

function settleScore() {
  if (run.state.score > best) {
    best = run.state.score;
    saveBest(best);
  }
}

function afterAction() {
  settleScore();
  draw();
  if (run.state.feedback) announce(run.state.feedback.text);
  if (run.state.screen === SCREEN_OVER) {
    announce(run.state.won ? `Run complete. Score ${run.state.score}.` : `Run over. Score ${run.state.score}.`);
  }
}

function pressKey(key) {
  const state = run.state;
  if (key === 'ENTER') {
    if (state.screen === SCREEN_TITLE || state.screen === SCREEN_OVER) run.startRun();
    else if (state.screen === SCREEN_MELTED) run.afterMelt();
    else run.submitGuess();
  } else if (key === 'BACKSPACE') {
    run.eraseLetter();
  } else if (key === 'HINT') {
    run.useHint();
  } else if (key === 'MELT') {
    run.meltByChoice();
  } else {
    run.typeLetter(key);
  }
  afterAction();
}

function runShot(name) {
  stageShot(name, run);
  settleScore();
  let painted = 0;
  function paint() {
    draw();
    painted += 1;
    if (painted < 2) requestAnimationFrame(paint);
    else window.__shotReady = true;
  }
  requestAnimationFrame(paint);
}

function runGame() {
  renderer.buildKeyboard(pressKey);
  document.getElementById('start-button').addEventListener('click', () => pressKey('ENTER'));
  document.getElementById('again-button').addEventListener('click', () => pressKey('ENTER'));
  document.getElementById('next-button').addEventListener('click', () => pressKey('ENTER'));
  document.getElementById('erase-button').addEventListener('click', () => pressKey('BACKSPACE'));
  document.getElementById('grow-button').addEventListener('click', () => pressKey('ENTER'));
  document.getElementById('hint-button').addEventListener('click', () => pressKey('HINT'));
  document.getElementById('melt-button').addEventListener('click', () => pressKey('MELT'));

  window.addEventListener('keydown', (event) => {
    if (event.metaKey || event.ctrlKey || event.altKey) return;
    if (event.key === 'Enter') pressKey('ENTER');
    else if (event.key === 'Backspace') pressKey('BACKSPACE');
    else if (event.key === '?') pressKey('HINT');
    else if (event.key === 'Escape') pressKey('MELT');
    else if (/^[a-zA-Z]$/.test(event.key)) pressKey(event.key.toUpperCase());
    else return;
    event.preventDefault();
  });

  // The step clock: tick in small slices so the timer bar moves
  // smoothly, and only while a snowball is in play.
  let last = performance.now();
  function frame(now) {
    requestAnimationFrame(frame);
    const elapsed = Math.min((now - last) / 1000, 0.25);
    last = now;
    if (run.state.screen === SCREEN_PLAY && !document.hidden) {
      run.tick(elapsed);
      settleScore();
      draw();
    }
  }

  announce('SNOWBALL. Press Enter or Start rolling to play.');
  draw();
  requestAnimationFrame(frame);
}

if (shot) {
  renderer.buildKeyboard(() => {});
  runShot(shot);
} else {
  runGame();
}
