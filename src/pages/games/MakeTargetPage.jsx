import React, { useState } from 'react';
import { makeTargetPuzzle, combine, OPS, fracToString, toFrac, TARGET_LEVELS } from '@/lib/games/makeTarget';
import { randomSeed } from '@/lib/games/rng';
import { saveBest, getBest, bumpGamesPlayed } from '@/lib/games/gameStorage';
import GameShell, { Card, Button, Chips, ShareButton, SignupNudge, MoreGames, DARK, BLUE } from './GameShell';

function freshTiles(numbers) {
  return numbers.map((n, i) => ({ id: `n${i}`, v: toFrac(n), label: String(n) }));
}

export default function MakeTargetPage() {
  const [level, setLevel] = useState('easy');
  const [puzzle, setPuzzle] = useState(() => makeTargetPuzzle(randomSeed(), 'easy'));
  const [tiles, setTiles] = useState(() => freshTiles(puzzle.numbers));
  const [history, setHistory] = useState([]);
  const [selected, setSelected] = useState(null);
  const [op, setOp] = useState(null);
  const [steps, setSteps] = useState([]);
  const [status, setStatus] = useState('playing'); // playing | won | gaveup
  const [solvedCount, setSolvedCount] = useState(() => getBest('make-target-solved') || 0);

  const newPuzzle = (lv = level) => {
    const p = makeTargetPuzzle(randomSeed(), lv);
    setPuzzle(p); setTiles(freshTiles(p.numbers)); setHistory([]); setSelected(null); setOp(null); setSteps([]); setStatus('playing');
  };

  const tapTile = (tile) => {
    if (status !== 'playing') return;
    if (!selected || !op) { setSelected(tile.id); return; }
    if (tile.id === selected) { setSelected(null); setOp(null); return; }
    const a = tiles.find((t) => t.id === selected);
    const v = combine(a.v, tile.v, op);
    if (!v) { setOp(null); return; } // division by zero
    const label = fracToString(v);
    const newTile = { id: `t${Date.now()}`, v, label };
    const nextTiles = tiles.filter((t) => t.id !== a.id && t.id !== tile.id).concat(newTile);
    setHistory((h) => [...h, { tiles, steps }]);
    setSteps((s) => [...s, `${a.label} ${op} ${tile.label} = ${label}`]);
    setTiles(nextTiles);
    setSelected(newTile.id); setOp(null);
    if (nextTiles.length === 1) {
      const [n, d] = v;
      if (d === 1 && n === puzzle.target) {
        setStatus('won');
        bumpGamesPlayed();
        const count = solvedCount + 1;
        setSolvedCount(count);
        saveBest('make-target-solved', count);
      }
    }
  };

  const undo = () => {
    const last = history[history.length - 1];
    if (!last || status === 'won') return;
    setTiles(last.tiles); setSteps(last.steps); setHistory((h) => h.slice(0, -1)); setSelected(null); setOp(null); setStatus('playing');
  };

  const reset = () => { setTiles(freshTiles(puzzle.numbers)); setHistory([]); setSteps([]); setSelected(null); setOp(null); setStatus('playing'); };

  const stuck = tiles.length === 1 && status === 'playing';

  return (
    <GameShell path="/games/make-the-target" title="Make the Target" tagline="Use all four numbers once, with + − × ÷, to make the target. Tap a number, an operation, then another number." accent="#0E7490">
      <Chips options={Object.entries(TARGET_LEVELS).map(([id, l]) => ({ id, label: l.label }))} value={level} onChange={(id) => { setLevel(id); newPuzzle(id); }} />
      <Card style={{ marginTop: 14, textAlign: 'center' }}>
        <div style={{ fontSize: 13, color: '#6B7280' }}>Target</div>
        <div style={{ fontSize: 52, fontWeight: 800, color: DARK, lineHeight: 1.1 }}>🎯 {puzzle.target}</div>

        <div style={{ display: 'flex', gap: 10, justifyContent: 'center', flexWrap: 'wrap', margin: '20px 0 14px' }}>
          {tiles.map((t) => (
            <button key={t.id} type="button" onClick={() => tapTile(t)} style={{
              minWidth: 64, height: 64, padding: '0 10px', borderRadius: 16, fontSize: 24, fontWeight: 800,
              border: selected === t.id ? `3px solid ${BLUE}` : '2px solid #D1D5DB',
              background: selected === t.id ? '#EEF2FF' : status === 'won' ? '#DCFCE7' : 'white',
              color: DARK, cursor: 'pointer', fontFamily: 'inherit', touchAction: 'manipulation',
            }}>{t.label}</button>
          ))}
        </div>

        {status === 'playing' && !stuck && (
          <div style={{ display: 'flex', gap: 8, justifyContent: 'center' }}>
            {OPS.map((o) => (
              <button key={o} type="button" disabled={!selected} onClick={() => setOp(o)} style={{
                width: 56, height: 50, borderRadius: 12, fontSize: 24, fontWeight: 800,
                border: op === o ? `3px solid ${BLUE}` : '1px solid #D1D5DB',
                background: op === o ? '#EEF2FF' : '#F9FAFB', color: DARK,
                cursor: selected ? 'pointer' : 'default', opacity: selected ? 1 : 0.4, fontFamily: 'inherit',
              }}>{o}</button>
            ))}
          </div>
        )}

        {steps.length > 0 && (
          <div style={{ marginTop: 14, fontSize: 14, color: '#374151', lineHeight: 1.8 }}>
            {steps.map((s, i) => <div key={i}>{s}</div>)}
          </div>
        )}

        {stuck && <div style={{ marginTop: 12, color: '#B45309', fontWeight: 700 }}>That makes {tiles[0].label}, not {puzzle.target}. Undo and try another way.</div>}
        {status === 'won' && <div style={{ marginTop: 12, fontSize: 20, fontWeight: 800, color: '#16A34A' }}>You made {puzzle.target}! 🎉</div>}
        {status === 'gaveup' && <div style={{ marginTop: 12, fontSize: 15, color: DARK }}>One way: <b>{puzzle.solution} = {puzzle.target}</b></div>}

        <div style={{ marginTop: 16, display: 'flex', gap: 8, justifyContent: 'center', flexWrap: 'wrap' }}>
          {status === 'playing' && <Button variant="light" onClick={undo} disabled={history.length === 0}>Undo</Button>}
          {status === 'playing' && <Button variant="light" onClick={reset}>Start over</Button>}
          {status === 'playing' && <Button variant="light" onClick={() => setStatus('gaveup')}>Show a way</Button>}
          {status !== 'playing' && <Button onClick={() => newPuzzle()}>Next puzzle</Button>}
        </div>
        {solvedCount > 0 && <div style={{ marginTop: 10, fontSize: 12, color: '#6B7280' }}>Targets made so far: {solvedCount}</div>}
      </Card>
      {status === 'won' && (
        <div style={{ textAlign: 'center', marginTop: 14 }}>
          <ShareButton text={`I made ${puzzle.target} from ${puzzle.numbers.join(', ')} in VedicMindAI's Make the Target 🎯 Can you? https://www.vedicmindai.in/games/make-the-target`} />
        </div>
      )}
      {status !== 'playing' && <SignupNudge />}
      <MoreGames exclude="/games/make-the-target" />
    </GameShell>
  );
}
