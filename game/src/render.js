// Drawing only: the run state in, DOM out. The renderer fills the
// static skeleton in index.html: the HUD, the chain trail, the snow
// tiles of the current word (the letter just inserted in gold), the
// guess tiles, the growth counts, the step clock and the panels for
// the title, melted and end screens. It holds no game rules.
import { EXAMPLE_CHAIN, LIVES_PER_RUN, SNOWBALLS_PER_RUN, STEP_SECONDS } from './config.js';
import { growthsOf, safeGrowthsOf, SCREEN_MELTED, SCREEN_OVER, SCREEN_PLAY, SCREEN_TITLE } from './snowball.js';
import { TARGET_LENGTH } from './words.js';

const KEY_ROWS = ['QWERTYUIOP', 'ASDFGHJKL', 'ZXCVBNM'];

/** The snowball's diameter in pixels for a word of this length. */
function ballSize(length) {
  return 34 + (length - 3) * 11;
}

function chainTrailHtml(chain, markCurrent) {
  return chain
    .map((word, index) => {
      const current = markCurrent && index === chain.length - 1 ? ' current' : '';
      const arrow = index === 0 ? '' : '<span class="chain-arrow">→</span>';
      return `${arrow}<span class="chain-word${current}">${word}</span>`;
    })
    .join('');
}

function tilesHtml(word, newIndex) {
  return [...word]
    .map((letter, index) => `<span class="tile${index === newIndex ? ' new' : ''}">${letter}</span>`)
    .join('');
}

function guessTilesHtml(guess, slots) {
  let html = '';
  for (let index = 0; index < slots; index += 1) {
    const letter = guess[index];
    html += letter
      ? `<span class="tile">${letter}</span>`
      : '<span class="tile empty">·</span>';
  }
  return html;
}

export function createRenderer(documentRef) {
  const el = (id) => documentRef.getElementById(id);
  const hudSnowball = el('hud-snowball');
  const hudScore = el('hud-score');
  const hudBest = el('hud-best');
  const hudLives = el('hud-lives');
  const hudHints = el('hud-hints');
  const titleScreen = el('title-screen');
  const playScreen = el('play-screen');
  const meltedScreen = el('melted-screen');
  const overScreen = el('over-screen');
  const titleChain = el('title-chain');
  const titleBest = el('title-best');
  const chainTrail = el('chain-trail');
  const snowball = el('snowball');
  const currentWord = el('current-word');
  const movesLine = el('moves-line');
  const guessTiles = el('guess-tiles');
  const feedback = el('feedback');
  const timerBar = el('timer-bar');
  const timerText = el('timer-text');
  const hintButton = el('hint-button');
  const meltedChain = el('melted-chain');
  const meltReason = el('melt-reason');
  const meltLives = el('melt-lives');
  const overTitle = el('over-title');
  const overScore = el('over-score');
  const overChains = el('over-chains');
  const exampleChain = documentRef.querySelector('.example-chain');

  titleChain.innerHTML = chainTrailHtml(EXAMPLE_CHAIN, true);
  exampleChain.textContent = EXAMPLE_CHAIN.join(' → ');

  /** Build the on-screen letter keys once; clicks go to `onKey`. */
  function buildKeyboard(onKey) {
    const keyboard = el('keyboard');
    keyboard.innerHTML = '';
    for (const row of KEY_ROWS) {
      const rowEl = documentRef.createElement('div');
      rowEl.className = 'key-row';
      for (const letter of row) {
        const key = documentRef.createElement('button');
        key.type = 'button';
        key.className = 'key';
        key.textContent = letter;
        key.addEventListener('click', () => onKey(letter));
        rowEl.appendChild(key);
      }
      keyboard.appendChild(rowEl);
    }
    const actionRow = documentRef.createElement('div');
    actionRow.className = 'key-row';
    const erase = documentRef.createElement('button');
    erase.type = 'button';
    erase.className = 'key wide';
    erase.textContent = '⌫ Erase';
    erase.addEventListener('click', () => onKey('BACKSPACE'));
    const grow = documentRef.createElement('button');
    grow.type = 'button';
    grow.className = 'key wide';
    grow.textContent = 'Grow ⏎';
    grow.addEventListener('click', () => onKey('ENTER'));
    actionRow.appendChild(erase);
    actionRow.appendChild(grow);
    keyboard.appendChild(actionRow);
  }

  function drawHud(state, best) {
    const shown = Math.min(state.snowballIndex + 1, SNOWBALLS_PER_RUN);
    hudSnowball.textContent = `Snowball ${shown} of ${SNOWBALLS_PER_RUN}`;
    hudScore.textContent = `Score ${state.score}`;
    hudBest.textContent = `Best ${best}`;
    hudLives.textContent = '●'.repeat(Math.max(0, state.lives)) + '○'.repeat(Math.max(0, LIVES_PER_RUN - state.lives));
    hudHints.textContent = `Hints ${state.hintsLeft}`;
  }

  function drawPlay(state) {
    const word = state.chain[state.chain.length - 1];
    chainTrail.innerHTML = chainTrailHtml(state.chain, true);
    const size = ballSize(word.length);
    snowball.style.width = `${size}px`;
    snowball.style.height = `${size}px`;
    currentWord.innerHTML = tilesHtml(word, state.chain.length > 1 ? state.lastInsertedAt : -1);
    const moves = growthsOf(word).length;
    const safe = safeGrowthsOf(word).length;
    movesLine.textContent = `${word} has ${moves} growth${moves === 1 ? '' : 's'} in the dictionary; ${safe} keep${safe === 1 ? 's' : ''} a path to ${TARGET_LENGTH} letters. Grow it to ${word.length + 1} letters.`;
    guessTiles.innerHTML = guessTilesHtml(state.guess, word.length + 1);
    if (state.feedback) {
      feedback.textContent = state.feedback.text;
      feedback.className = state.feedback.ok ? 'ok' : 'bad';
    } else {
      feedback.textContent = `Insert one letter into ${word} to make a real word.`;
      feedback.className = '';
    }
    const fraction = Math.max(0, Math.min(1, state.secondsLeft / STEP_SECONDS));
    timerBar.style.width = `${fraction * 100}%`;
    timerBar.className = state.secondsLeft <= 15 ? 'low' : '';
    timerBar.id = 'timer-bar';
    timerText.textContent = `${Math.ceil(state.secondsLeft)}s`;
    hintButton.disabled = state.hintsLeft <= 0;
    hintButton.textContent = state.hintLevel === 0 ? 'Hint (?)' : 'Reveal (?)';
  }

  function drawMelted(state) {
    meltedChain.innerHTML = chainTrailHtml(state.chain, true);
    meltReason.textContent = state.meltReason;
    meltLives.textContent = `${state.lives} ${state.lives === 1 ? 'life' : 'lives'} left. The next seed is ${state.seeds[state.snowballIndex + 1] ?? ''}.`;
  }

  function drawOver(state, best) {
    overTitle.textContent = state.won ? 'Snowball complete!' : 'The run melted';
    overScore.textContent = state.won
      ? `You grew all ${SNOWBALLS_PER_RUN} snowballs. Final score ${state.score}. Best ${best}.`
      : `Final score ${state.score}. Best ${best}.`;
    overChains.innerHTML = state.finishedChains
      .map((finished) => {
        const mark = finished.completed
          ? '<span class="mark done">complete ✓</span>'
          : '<span class="mark melted">melted</span>';
        return `<div class="over-chain">${finished.words.join(' → ')}${mark}</div>`;
      })
      .join('');
  }

  /** Paint the whole board from the run state and the best score. */
  function draw(state, best) {
    drawHud(state, best);
    titleScreen.hidden = state.screen !== SCREEN_TITLE;
    playScreen.hidden = state.screen !== SCREEN_PLAY;
    meltedScreen.hidden = state.screen !== SCREEN_MELTED;
    overScreen.hidden = state.screen !== SCREEN_OVER;
    if (state.screen === SCREEN_TITLE) titleBest.textContent = `Best score ${best}`;
    else if (state.screen === SCREEN_PLAY) drawPlay(state);
    else if (state.screen === SCREEN_MELTED) drawMelted(state);
    else if (state.screen === SCREEN_OVER) drawOver(state, best);
  }

  return { draw, buildKeyboard };
}
