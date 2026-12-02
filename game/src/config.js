// Every tuning number, colour and label in one place. SNOWBALL is a
// DOM game laid out for a 1280x720 desktop window; the stylesheet
// scales the board to smaller windows, so no rule below depends on
// the screen size.

/** Snowballs in one run, lives in one run, and hints in one run. */
export const SNOWBALLS_PER_RUN = 3;
export const LIVES_PER_RUN = 3;
export const HINTS_PER_RUN = 3;

/** Seconds allowed for one growth step before the snowball melts. */
export const STEP_SECONDS = 75;

/** Points: a growth pays its new length times this, finishing a
 * snowball pays the bonus, and each second left on the step clock
 * pays the time rate. A hint costs points instead of a life. */
export const POINTS_PER_LETTER = 10;
export const COMPLETE_BONUS = 100;
export const POINTS_PER_SECOND_LEFT = 2;
export const HINT_COST = 15;
export const REVEAL_COST = 40;

/** Where the best score is kept between visits (this browser only). */
export const BEST_KEY = 'snowball.best';

export const PALETTE = {
  backdrop: '#0d1526',
  panel: '#16223d',
  panelEdge: '#2b3d63',
  snow: '#f4f8ff',
  snowShadow: '#c9dcf5',
  ink: '#12203c',
  text: '#eef3ff',
  muted: '#a9badd',
  gold: '#ffc94d',
  goldInk: '#5c3d00',
  good: '#57d992',
  bad: '#ff7a7a',
  tile: '#eaf1ff',
  tileEdge: '#b9cdef',
  emptyTile: '#1d2c4f',
};

export const FONT = 'system-ui, -apple-system, "Segoe UI", sans-serif';

/** The worked example the title screen shows, one growth at a time. */
export const EXAMPLE_CHAIN = ['AND', 'SAND', 'STAND', 'STRAND', 'STRANDS'];
