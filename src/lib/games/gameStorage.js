// Saves game progress in the visitor's own browser (localStorage), so the
// Games section works with no sign-up. Nothing here talks to the server.

const PREFIX = 'vm_games_';

function read(key, fallback) {
  try {
    const raw = localStorage.getItem(PREFIX + key);
    return raw == null ? fallback : JSON.parse(raw);
  } catch {
    return fallback;
  }
}

function write(key, value) {
  try {
    localStorage.setItem(PREFIX + key, JSON.stringify(value));
  } catch {
    // Private mode or full storage: the game still works, it just won't remember.
  }
}

// Best score per game, e.g. getBest('speed-round'). Higher is better unless lowerIsBetter.
export function getBest(gameId) {
  return read('best_' + gameId, null);
}

export function saveBest(gameId, value, { lowerIsBetter = false } = {}) {
  const best = getBest(gameId);
  const better = best == null || (lowerIsBetter ? value < best : value > best);
  if (better) write('best_' + gameId, value);
  return better;
}

// Daily puzzle state for one board and puzzle number.
export function getDailyState(board, number) {
  return read(`daily_${board}_${number}`, { rows: [], guesses: [], done: false, solved: false });
}

export function saveDailyState(board, number, state) {
  write(`daily_${board}_${number}`, state);
}

// Streak of days solved in a row, per board.
export function getStreak(board) {
  return read('streak_' + board, { current: 0, best: 0, lastNumber: 0 });
}

export function recordDailyResult(board, number, solved) {
  const s = getStreak(board);
  if (s.lastNumber === number) return s; // already counted today
  let current = 0;
  if (solved) current = s.lastNumber === number - 1 ? s.current + 1 : 1;
  const next = { current, best: Math.max(s.best, current), lastNumber: number };
  write('streak_' + board, next);
  return next;
}

// Count how many games this visitor has finished, for the gentle sign-up nudge.
export function bumpGamesPlayed() {
  const n = read('played', 0) + 1;
  write('played', n);
  return n;
}

export function getGamesPlayed() {
  return read('played', 0);
}

// Last Brain Skills Check result, so the visitor can come back to their report.
// Pass a compactReport() from brainSkills.js; read it back with expandReport().
export function saveBrainReport(report) {
  write('brain_report', { ...report, at: Date.now() });
}

export function getBrainReport() {
  return read('brain_report', null);
}

// Whether the visitor turned the result sound off.
export function getSoundMuted() {
  return read('sound_muted', false) === true;
}

export function setSoundMuted(muted) {
  write('sound_muted', !!muted);
}
