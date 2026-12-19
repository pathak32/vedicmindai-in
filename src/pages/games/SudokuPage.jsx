import React, { useEffect, useMemo, useState } from 'react';
import { useSearchParams } from 'react-router-dom';
import { makeSudoku, findClashes, SUDOKU_SIZES } from '@/lib/games/sudoku';
import { randomSeed } from '@/lib/games/rng';
import { saveBest, getBest, bumpGamesPlayed } from '@/lib/games/gameStorage';
import GameShell, { Card, Button, Chips, SignupNudge, MoreGames, DARK, BLUE } from './GameShell';

function fmt(sec) { return `${Math.floor(sec / 60)}:${String(sec % 60).padStart(2, '0')}`; }

export default function SudokuPage() {
  const [params, setParams] = useSearchParams();
  const size = [4, 6, 9].includes(Number(params.get('size'))) ? Number(params.get('size')) : 6;
  const [difficulty, setDifficulty] = useState('easy');
  const [seed, setSeed] = useState(randomSeed);
  const game = useMemo(() => makeSudoku(seed, size, difficulty), [seed, size, difficulty]);
  const [grid, setGrid] = useState(game.puzzle);
  const [selected, setSelected] = useState(null);
  const [seconds, setSeconds] = useState(0);
  const [done, setDone] = useState(false);
  const [mistakesShown, setMistakesShown] = useState(true);
  const bestKey = `sudoku-${size}-${difficulty}`;
  const [best, setBest] = useState(() => getBest(bestKey));

  useEffect(() => { setGrid(game.puzzle); setSelected(null); setSeconds(0); setDone(false); setBest(getBest(bestKey)); }, [game, bestKey]);
  useEffect(() => {
    if (done) return undefined;
    const id = setInterval(() => setSeconds((s) => s + 1), 1000);
    return () => clearInterval(id);
  }, [done, game]);

  const clashes = useMemo(() => findClashes(grid, size, game.boxR, game.boxC), [grid, size, game]);

  const place = (v) => {
    if (selected == null || game.puzzle[selected] !== 0 || done) return;
    const next = grid.slice();
    next[selected] = v;
    setGrid(next);
    if (next.every((x, i) => x === game.solution[i])) {
      setDone(true);
      bumpGamesPlayed();
      saveBest(bestKey, seconds, { lowerIsBetter: true });
      setBest(getBest(bestKey));
    }
  };

  useEffect(() => {
    const onKey = (e) => {
      const n = Number(e.key);
      if (n >= 1 && n <= size) place(n);
      else if (e.key === 'Backspace' || e.key === 'Delete' || e.key === '0') place(0);
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  });

  const cell = size === 9 ? 'min(10vw, 44px)' : size === 6 ? 'min(13vw, 52px)' : 'min(18vw, 64px)';
  const font = size === 9 ? 'min(5vw, 22px)' : size === 6 ? 'min(6.5vw, 26px)' : 'min(8vw, 30px)';
  const selRow = selected == null ? -1 : Math.floor(selected / size);
  const selCol = selected == null ? -1 : selected % size;
  const selVal = selected == null ? 0 : grid[selected];

  return (
    <GameShell path="/games/sudoku" title="Sudoku" tagline="Fill the grid so every row, column and box has each number once." accent="#6D28D9">
      <Chips options={[4, 6, 9].map((s) => ({ id: s, label: SUDOKU_SIZES[s].label }))} value={size} onChange={(s) => setParams({ size: String(s) })} />
      <div style={{ height: 8 }} />
      <Chips options={[{ id: 'easy', label: 'Easy' }, { id: 'medium', label: 'Medium' }, { id: 'hard', label: 'Hard' }]} value={difficulty} onChange={setDifficulty} />

      <Card style={{ marginTop: 14, textAlign: 'center' }}>
        <div style={{ display: 'flex', justifyContent: 'space-between', fontSize: 13, color: '#6B7280', marginBottom: 10 }}>
          <span>⏱ {fmt(seconds)}</span>
          <span>{best != null ? `Best ${fmt(best)}` : `${SUDOKU_SIZES[size].label} · ${difficulty}`}</span>
        </div>
        <div style={{ display: 'inline-grid', gridTemplateColumns: `repeat(${size}, ${cell})`, border: `2px solid ${DARK}`, borderRadius: 6, overflow: 'hidden' }}>
          {grid.map((v, i) => {
            const r = Math.floor(i / size); const c = i % size;
            const given = game.puzzle[i] !== 0;
            const related = r === selRow || c === selCol;
            const sameVal = selVal && v === selVal;
            const bad = mistakesShown && clashes.has(i) && !given;
            return (
              <button key={i} type="button" onClick={() => setSelected(i)} style={{
                width: cell, height: cell, padding: 0, fontSize: font, fontWeight: given ? 800 : 600,
                color: bad ? '#DC2626' : given ? DARK : BLUE,
                background: i === selected ? '#C7D2FE' : sameVal ? '#E0E7FF' : related ? '#F1F5F9' : 'white',
                border: 'none',
                borderRight: (c + 1) % game.boxC === 0 && c !== size - 1 ? `2px solid ${DARK}` : '1px solid #CBD5E1',
                borderBottom: (r + 1) % game.boxR === 0 && r !== size - 1 ? `2px solid ${DARK}` : '1px solid #CBD5E1',
                cursor: 'pointer', fontFamily: 'inherit', touchAction: 'manipulation',
              }}>{v || ''}</button>
            );
          })}
        </div>

        {!done && (
          <div style={{ marginTop: 16, display: 'flex', gap: 6, justifyContent: 'center', flexWrap: 'wrap' }}>
            {Array.from({ length: size }, (_, k) => k + 1).map((n) => (
              <button key={n} type="button" onClick={() => place(n)} style={{ width: 44, height: 48, borderRadius: 10, border: '1px solid #D1D5DB', background: '#F9FAFB', fontSize: 20, fontWeight: 700, color: DARK, cursor: 'pointer', fontFamily: 'inherit' }}>{n}</button>
            ))}
            <button type="button" onClick={() => place(0)} style={{ height: 48, padding: '0 14px', borderRadius: 10, border: '1px solid #D1D5DB', background: '#F9FAFB', fontSize: 14, fontWeight: 700, color: DARK, cursor: 'pointer', fontFamily: 'inherit' }}>Clear</button>
          </div>
        )}

        {done && <div style={{ marginTop: 16, fontSize: 20, fontWeight: 800, color: '#16A34A' }}>Solved in {fmt(seconds)}! 🎉</div>}

        <div style={{ marginTop: 14, display: 'flex', gap: 8, justifyContent: 'center', flexWrap: 'wrap' }}>
          <Button variant={done ? 'dark' : 'light'} onClick={() => setSeed(randomSeed())}>New puzzle</Button>
          {!done && <Button variant="light" onClick={() => setMistakesShown((m) => !m)}>{mistakesShown ? 'Hide clashes' : 'Show clashes'}</Button>}
        </div>
      </Card>
      {done && <SignupNudge line="Sudoku trains the same step-by-step thinking as our Reasoning chapters. Create a free account to try them." />}
      <MoreGames exclude="/games/sudoku" />
    </GameShell>
  );
}
