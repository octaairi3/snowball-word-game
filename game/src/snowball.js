// SNOWBALL's rules and state, with no drawing and no browser in it:
// the dictionary graph (which words grow into which), the check that
// judges one guess, and the run state machine (seeds, lives, hints,
// score, melts). The renderer reads the state this module returns;
// the shot stager plays the same functions, so a screenshot is a real
// game position, never a mock-up.
import { SEEDS, TARGET_LENGTH, WORDS_BY_LENGTH } from './words.js';
import {
  COMPLETE_BONUS,
  HINTS_PER_RUN,
  HINT_COST,
  LIVES_PER_RUN,
  POINTS_PER_LETTER,
  POINTS_PER_SECOND_LEFT,
  REVEAL_COST,
  SNOWBALLS_PER_RUN,
  STEP_SECONDS,
} from './config.js';

const WORD_SET = new Set();
for (const words of Object.values(WORDS_BY_LENGTH)) {
  for (const word of words) WORD_SET.add(word);
}

/** True when `word` is in the snow dictionary. */
export function isWord(word) {
  return WORD_SET.has(word);
}

/**
 * The index at which `grown` inserts its one new letter into `word`,
 * or -1 when `grown` is not `word` with exactly one letter inserted.
 * Deleting the letter at that index from `grown` gives `word` back.
 */
export function insertionIndex(word, grown) {
  if (grown.length !== word.length + 1) return -1;
  let w = 0;
  let insertedAt = -1;
  for (let g = 0; g < grown.length; g += 1) {
    if (w < word.length && grown[g] === word[w]) {
      w += 1;
    } else if (insertedAt === -1) {
      insertedAt = g;
    } else {
      return -1;
    }
  }
  return w === word.length ? insertedAt : -1;
}

/** True when `grown` keeps every letter of `word`, in order, plus one. */
export function isGrowth(word, grown) {
  return insertionIndex(word, grown) !== -1;
}

/** Every dictionary word `word` can grow into, in dictionary order. */
export function growthsOf(word) {
  const next = WORDS_BY_LENGTH[word.length + 1] ?? [];
  return next.filter((candidate) => isGrowth(word, candidate));
}

const reachesCache = new Map();

/**
 * True when some chain of growths carries `word` to the target
 * length. A growth that reaches is a safe move; one that does not
 * is a melting path, however legal it looks.
 */
export function reachesTarget(word) {
  if (word.length >= TARGET_LENGTH) return true;
  if (reachesCache.has(word)) return reachesCache.get(word);
  reachesCache.set(word, false);
  const safe = growthsOf(word).some((next) => reachesTarget(next));
  reachesCache.set(word, safe);
  return safe;
}

/** The growths of `word` that can still reach the target length. */
export function safeGrowthsOf(word) {
  return growthsOf(word).filter((next) => reachesTarget(next));
}

export const GUESS_OK = 'ok';
export const GUESS_LENGTH = 'length';
export const GUESS_ORDER = 'order';
export const GUESS_UNKNOWN = 'unknown';

/**
 * Judge one guess against the current word. Returns a verdict object:
 * { kind, message, insertedAt } where kind is GUESS_OK or the reason
 * the guess was refused. The message is written for the player and
 * names the exact rule the guess broke.
 */
export function judgeGuess(word, guess) {
  const grown = guess.toUpperCase().replace(/[^A-Z]/g, '');
  if (grown.length !== word.length + 1) {
    return {
      kind: GUESS_LENGTH,
      insertedAt: -1,
      message: `Grow by exactly one letter: ${word} has ${word.length}, so aim for ${word.length + 1}.`,
    };
  }
  const insertedAt = insertionIndex(word, grown);
  if (insertedAt === -1) {
    return {
      kind: GUESS_ORDER,
      insertedAt: -1,
      message: `Keep every letter of ${word}, in order. You may only insert one new letter: nothing changes, nothing moves.`,
    };
  }
  if (!isWord(grown)) {
    const moves = growthsOf(word).length;
    return {
      kind: GUESS_UNKNOWN,
      insertedAt,
      message: `${grown} is not in the snow dictionary. ${word} has ${moves} growth${moves === 1 ? '' : 's'} here: try another insertion.`,
    };
  }
  return { kind: GUESS_OK, insertedAt, message: '' };
}

/** Points one accepted growth pays, before the completion bonus. */
export function growthPoints(grown, secondsLeft) {
  return grown.length * POINTS_PER_LETTER + Math.max(0, Math.floor(secondsLeft)) * POINTS_PER_SECOND_LEFT;
}

export const SCREEN_TITLE = 'title';
export const SCREEN_PLAY = 'play';
export const SCREEN_MELTED = 'melted';
export const SCREEN_OVER = 'over';

/**
 * One run of SNOWBALL. `random` picks the seeds. The state object is
 * plain data the renderer draws: screen, chain (the words grown so
 * far, seed first), current word, guess being typed, feedback, score,
 * lives, hints, the step clock and the finished chains.
 */
export function createRun(random) {
  const state = {
    screen: SCREEN_TITLE,
    seeds: [],
    snowballIndex: 0,
    chain: [],
    guess: '',
    feedback: null,
    score: 0,
    lives: LIVES_PER_RUN,
    hintsLeft: HINTS_PER_RUN,
    hintLevel: 0,
    secondsLeft: STEP_SECONDS,
    finishedChains: [],
    lastGain: 0,
    lastInsertedAt: -1,
    meltReason: '',
    won: false,
  };

  function pickSeeds() {
    const pool = [...SEEDS];
    const picked = [];
    while (picked.length < SNOWBALLS_PER_RUN && pool.length > 0) {
      const at = Math.floor(random() * pool.length);
      picked.push(pool.splice(at, 1)[0]);
    }
    return picked;
  }

  function currentWord() {
    return state.chain[state.chain.length - 1];
  }

  function startSnowball() {
    state.chain = [state.seeds[state.snowballIndex]];
    state.guess = '';
    state.feedback = null;
    state.hintLevel = 0;
    state.secondsLeft = STEP_SECONDS;
    state.lastInsertedAt = -1;
    state.screen = SCREEN_PLAY;
  }

  function startRun() {
    state.seeds = pickSeeds();
    state.snowballIndex = 0;
    state.score = 0;
    state.lives = LIVES_PER_RUN;
    state.hintsLeft = HINTS_PER_RUN;
    state.finishedChains = [];
    state.won = false;
    state.meltReason = '';
    startSnowball();
  }

  function finishSnowball(completed) {
    state.finishedChains.push({ words: [...state.chain], completed });
    state.snowballIndex += 1;
    if (state.snowballIndex >= state.seeds.length) {
      state.won = state.lives > 0;
      state.screen = SCREEN_OVER;
    } else {
      startSnowball();
    }
  }

  function melt(reason) {
    state.lives -= 1;
    state.meltReason = reason;
    if (state.lives <= 0) {
      state.finishedChains.push({ words: [...state.chain], completed: false });
      state.won = false;
      state.screen = SCREEN_OVER;
    } else {
      state.screen = SCREEN_MELTED;
    }
  }

  /** Leave the melted screen: the next snowball, or the end screen. */
  function afterMelt() {
    if (state.screen !== SCREEN_MELTED) return;
    state.finishedChains.push({ words: [...state.chain], completed: false });
    state.snowballIndex += 1;
    if (state.snowballIndex >= state.seeds.length) {
      state.won = false;
      state.screen = SCREEN_OVER;
    } else {
      startSnowball();
    }
  }

  /**
   * Submit the typed guess. Returns the verdict so the caller can
   * announce it. An accepted growth pays points, extends the chain,
   * and then either completes the snowball, melts it (no growth is
   * left in the dictionary) or resets the step clock.
   */
  function submitGuess() {
    if (state.screen !== SCREEN_PLAY) return null;
    const word = currentWord();
    const grown = state.guess.toUpperCase().replace(/[^A-Z]/g, '');
    const verdict = judgeGuess(word, grown);
    if (verdict.kind !== GUESS_OK) {
      state.feedback = { ok: false, text: verdict.message };
      return verdict;
    }
    const gained = growthPoints(grown, state.secondsLeft);
    state.score += gained;
    state.lastGain = gained;
    state.lastInsertedAt = verdict.insertedAt;
    state.chain.push(grown);
    state.guess = '';
    state.hintLevel = 0;
    const newLetter = grown[verdict.insertedAt];
    if (grown.length >= TARGET_LENGTH) {
      state.score += COMPLETE_BONUS;
      state.feedback = {
        ok: true,
        text: `${grown} complete! +${gained} and a ${COMPLETE_BONUS}-point snowball bonus.`,
      };
      finishSnowball(true);
      return verdict;
    }
    if (growthsOf(grown).length === 0) {
      state.feedback = {
        ok: false,
        text: `${grown} has no growth left in the dictionary, so this snowball melts.`,
      };
      melt(`${grown} was a dead end: no word in the dictionary grows from it.`);
      return verdict;
    }
    state.feedback = {
      ok: true,
      text: `+${gained}  ${grown}: the new letter is ${newLetter}. Keep growing.`,
    };
    state.secondsLeft = STEP_SECONDS;
    return verdict;
  }

  /**
   * Spend a hint on the current step. Level 1 marks a slot a safe
   * letter can be inserted into; level 2 names one safe growth.
   * Returns the hint text, or null when no hint can be spent.
   */
  function useHint() {
    if (state.screen !== SCREEN_PLAY || state.hintsLeft <= 0) return null;
    const word = currentWord();
    const safe = safeGrowthsOf(word);
    if (safe.length === 0) return null;
    const pick = safe[Math.floor(random() * safe.length)];
    const at = insertionIndex(word, pick);
    state.hintsLeft -= 1;
    if (state.hintLevel === 0) {
      state.hintLevel = 1;
      state.score = Math.max(0, state.score - HINT_COST);
      const where = at === 0 ? 'at the front' : at === word.length ? 'at the end' : `after ${word[at - 1]}`;
      state.feedback = { ok: true, text: `Hint (-${HINT_COST}): a safe letter goes ${where} of ${word}.` };
    } else {
      state.hintLevel = 2;
      state.score = Math.max(0, state.score - REVEAL_COST);
      state.feedback = { ok: true, text: `Hint (-${REVEAL_COST}): ${pick} grows safely from ${word}.` };
    }
    return state.feedback.text;
  }

  /** Give up on this snowball: it melts and costs a life. */
  function meltByChoice() {
    if (state.screen !== SCREEN_PLAY) return;
    melt(`You melted ${currentWord()} on purpose to save the run.`);
  }

  /** Advance the step clock; running out of time melts the snowball. */
  function tick(seconds) {
    if (state.screen !== SCREEN_PLAY) return;
    state.secondsLeft -= seconds;
    if (state.secondsLeft <= 0) {
      state.secondsLeft = 0;
      melt(`Time ran out on ${currentWord()}.`);
    }
  }

  function typeLetter(letter) {
    if (state.screen !== SCREEN_PLAY) return;
    const clean = letter.toUpperCase().replace(/[^A-Z]/g, '');
    if (clean.length !== 1) return;
    if (state.guess.length < currentWord().length + 1) state.guess += clean;
  }

  function eraseLetter() {
    if (state.screen !== SCREEN_PLAY) return;
    state.guess = state.guess.slice(0, -1);
  }

  return {
    state,
    currentWord,
    startRun,
    submitGuess,
    useHint,
    meltByChoice,
    afterMelt,
    tick,
    typeLetter,
    eraseLetter,
  };
}
