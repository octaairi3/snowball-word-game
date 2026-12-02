// The screenshot scenes behind ?shot=start|play|feedback|end. Each
// scene plays the real rules forward from a fresh run with fixed
// seeds and fixed guesses, so the frame is a position a short game
// really reaches and the same seed always gives the same frame. The
// clock is set by hand in each scene instead of ticking.

/** Play `guesses` into the run, one accepted or refused growth each. */
function playGuesses(run, guesses) {
  for (const guess of guesses) {
    run.state.guess = guess;
    run.submitGuess();
  }
}

/**
 * Set `run` to the named scene. start is the title screen; play is
 * the AND snowball just grown to STRAND, mid-run; feedback is the
 * same snowball after a refused guess; end is a finished run with
 * all three chains complete.
 */
export function stageShot(name, run) {
  run.startRun();
  if (name === 'start') {
    run.state.screen = 'title';
    run.state.score = 0;
    return;
  }
  run.state.seeds = ['AND', 'SIN', 'PAN'];
  run.state.snowballIndex = 0;
  run.state.chain = ['AND'];
  run.state.score = 0;
  run.state.lives = 3;
  run.state.hintsLeft = 3;
  run.state.screen = 'play';

  if (name === 'play') {
    playGuesses(run, ['SAND', 'STAND', 'STRAND']);
    run.state.guess = 'STRAN';
    run.state.secondsLeft = 52;
    return;
  }
  if (name === 'feedback') {
    playGuesses(run, ['SAND']);
    run.state.guess = 'SANED';
    run.submitGuess();
    run.state.guess = 'SANED';
    run.state.secondsLeft = 38;
    return;
  }
  // end: finish all three snowballs along their seed chains.
  playGuesses(run, ['SAND', 'STAND', 'STRAND', 'STRANDS']);
  playGuesses(run, ['SING', 'STING', 'STRING', 'STRINGS']);
  playGuesses(run, ['PLAN', 'PLANE', 'PLANET', 'PLANETS']);
}
