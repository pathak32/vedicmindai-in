// Sudoku in three sizes. 4×4 and 6×6 suit younger players, 9×9 is the classic.
// Every puzzle is checked to have exactly one solution.

import { mulberry32, shuffle } from './rng.js';

export const SUDOKU_SIZES = {
  4: { size: 4, boxR: 2, boxC: 2, label: '4 × 4', clues: { easy: 8, medium: 6, hard: 5 } },
  6: { size: 6, boxR: 2, boxC: 3, label: '6 × 6', clues: { easy: 20, medium: 16, hard: 13 } },
  9: { size: 9, boxR: 3, boxC: 3, label: '9 × 9', clues: { easy: 38, medium: 32, hard: 27 } },
};

function canPlace(grid, cfg, r, c, v) {
  const { size, boxR, boxC } = cfg;
  for (let i = 0; i < size; i++) {
    if (grid[r * size + i] === v || grid[i * size + c] === v) return false;
  }
  const br = Math.floor(r / boxR) * boxR; const bc = Math.floor(c / boxC) * boxC;
  for (let i = 0; i < boxR; i++) for (let j = 0; j < boxC; j++) {
    if (grid[(br + i) * size + bc + j] === v) return false;
  }
  return true;
}

function fill(grid, cfg, rng) {
  const idx = grid.indexOf(0);
  if (idx === -1) return true;
  const r = Math.floor(idx / cfg.size); const c = idx % cfg.size;
  for (const v of shuffle(rng, Array.from({ length: cfg.size }, (_, i) => i + 1))) {
    if (canPlace(grid, cfg, r, c, v)) {
      grid[idx] = v;
      if (fill(grid, cfg, rng)) return true;
      grid[idx] = 0;
    }
  }
  return false;
}

// Counts solutions, stopping at `limit`.
export function countSolutions(grid, cfg, limit = 2) {
  let best = -1; let bestCount = cfg.size + 1;
  for (let i = 0; i < grid.length; i++) {
    if (grid[i] !== 0) continue;
    const r = Math.floor(i / cfg.size); const c = i % cfg.size;
    let n = 0;
    for (let v = 1; v <= cfg.size; v++) if (canPlace(grid, cfg, r, c, v)) n++;
    if (n < bestCount) { best = i; bestCount = n; if (n === 0) return 0; }
  }
  if (best === -1) return 1;
  const r = Math.floor(best / cfg.size); const c = best % cfg.size;
  let total = 0;
  for (let v = 1; v <= cfg.size && total < limit; v++) {
    if (canPlace(grid, cfg, r, c, v)) {
      grid[best] = v;
      total += countSolutions(grid, cfg, limit - total);
      grid[best] = 0;
    }
  }
  return total;
}

export function makeSudoku(seed, size = 4, difficulty = 'easy') {
  const cfg = SUDOKU_SIZES[size];
  const rng = mulberry32(seed);
  const solution = new Array(size * size).fill(0);
  fill(solution, cfg, rng);
  const puzzle = solution.slice();
  const target = cfg.clues[difficulty] ?? cfg.clues.easy;
  let filled = puzzle.length;
  for (const i of shuffle(rng, puzzle.map((_, k) => k))) {
    if (filled <= target) break;
    const keep = puzzle[i];
    puzzle[i] = 0;
    if (countSolutions(puzzle.slice(), cfg, 2) !== 1) puzzle[i] = keep;
    else filled--;
  }
  return { size, boxR: cfg.boxR, boxC: cfg.boxC, puzzle, solution };
}

// Cells that clash with another cell in the same row, column or box.
export function findClashes(grid, size, boxR, boxC) {
  const bad = new Set();
  for (let i = 0; i < grid.length; i++) {
    const v = grid[i]; if (!v) continue;
    const r = Math.floor(i / size); const c = i % size;
    for (let j = i + 1; j < grid.length; j++) {
      if (grid[j] !== v) continue;
      const r2 = Math.floor(j / size); const c2 = j % size;
      const sameBox = Math.floor(r / boxR) === Math.floor(r2 / boxR) && Math.floor(c / boxC) === Math.floor(c2 / boxC);
      if (r === r2 || c === c2 || sameBox) { bad.add(i); bad.add(j); }
    }
  }
  return bad;
}
