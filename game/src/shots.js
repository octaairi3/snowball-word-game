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
 * the EAT snowball at its branching first step, mid-run; feedback is
 * the same snowball after a refused guess; end is a finished run with
 * all three chains complete.
 */
export function stageShot(name, run) {
  run.startRun();
  if (name === 'start') {
    run.state.screen = 'title';
    run.state.score = 0;
    return;
  }
  run.state.seeds = ['PAN', 'EAT', 'SIN'];
  run.state.snowballIndex = 1;
  run.state.chain = ['EAT'];
  run.state.score = 600;
  run.state.lives = 3;
  run.state.hintsLeft = 3;
  run.state.screen = 'play';

  if (name === 'play') {
    // EAT branches seven ways here and three of them melt, so the
    // frame shows a real choice with a real risk, mid-typing.
    run.state.guess = 'BEA';
    run.state.secondsLeft = 52;
    return;
  }
  if (name === 'feedback') {
    run.state.guess = 'EATT';
    run.submitGuess();
    run.state.guess = 'EATT';
    run.state.secondsLeft = 38;
    return;
  }
  // end: finish all three snowballs along their seed chains.
  run.state.snowballIndex = 0;
  run.state.chain = ['PAN'];
  run.state.score = 0;
  playGuesses(run, ['PLAN', 'PLANT', 'PLANET', 'PLANETS']);
  playGuesses(run, ['BEAT', 'BEAST', 'BREAST', 'BREASTS']);
  playGuesses(run, ['SING', 'SINGE', 'SINGER', 'SINGERS']);
}
