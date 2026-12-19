import React, { useEffect, useState } from 'react';
import { makeMemoryBoard, MEMORY_LEVELS } from '@/lib/games/memoryMatch';
import { randomSeed } from '@/lib/games/rng';
import { saveBest, getBest, bumpGamesPlayed } from '@/lib/games/gameStorage';
import GameShell, { Card, Button, Chips, SignupNudge, MoreGames, DARK } from './GameShell';

export default function MemoryMatchPage() {
  const [level, setLevel] = useState('easy');
  const [board, setBoard] = useState(() => makeMemoryBoard(randomSeed(), 'easy'));
  const [open, setOpen] = useState([]);
  const [matched, setMatched] = useState(new Set());
  const [moves, setMoves] = useState(0);
  const [best, setBest] = useState(() => getBest('memory-easy'));
  const done = matched.size === board.pairs;

  const restart = (lv = level) => {
    setBoard(makeMemoryBoard(randomSeed(), lv)); setOpen([]); setMatched(new Set()); setMoves(0); setBest(getBest(`memory-${lv}`));
  };

  useEffect(() => {
    if (open.length !== 2) return undefined;
    const [a, b] = open.map((k) => board.cards.find((c) => c.key === k));
    if (a.pair === b.pair) {
      const next = new Set(matched); next.add(a.pair);
      setMatched(next); setOpen([]);
      if (next.size === board.pairs) {
        bumpGamesPlayed();
        saveBest(`memory-${level}`, moves, { lowerIsBetter: true });
        setBest(getBest(`memory-${level}`));
      }
      return undefined;
    }
    const id = setTimeout(() => setOpen([]), 900);
    return () => clearTimeout(id);
  }, [open, board, matched, level, moves]);

  const flip = (card) => {
    if (open.length === 2 || open.includes(card.key) || matched.has(card.pair)) return;
    if (open.length === 1) setMoves((m) => m + 1);
    setOpen((o) => [...o, card.key]);
  };

  return (
    <GameShell path="/games/memory-match" title="Memory Match" tagline="Flip two cards at a time. Match each sum to its answer, in as few moves as you can." accent="#059669">
      <Chips options={Object.entries(MEMORY_LEVELS).map(([id, l]) => ({ id, label: l.label }))} value={level} onChange={(id) => { setLevel(id); restart(id); }} />
      <Card style={{ marginTop: 14, textAlign: 'center' }}>
        <div style={{ display: 'flex', justifyContent: 'space-between', fontSize: 13, color: '#6B7280', marginBottom: 12 }}>
          <span>Moves: {moves}</span>
          <span>{best != null ? `Best: ${best} moves` : `${matched.size} of ${board.pairs} pairs`}</span>
        </div>
        <div style={{ display: 'grid', gridTemplateColumns: `repeat(4, 1fr)`, gap: 8, maxWidth: 420, margin: '0 auto' }}>
          {board.cards.map((card) => {
            const shown = open.includes(card.key) || matched.has(card.pair);
            const isMatched = matched.has(card.pair);
            return (
              <button key={card.key} type="button" onClick={() => flip(card)} style={{
                aspectRatio: '1 / 1', borderRadius: 14, border: 'none', cursor: 'pointer',
                background: isMatched ? '#D1FAE5' : shown ? 'white' : 'linear-gradient(135deg, #059669, #10B981)',
                boxShadow: shown ? 'inset 0 0 0 2px #A7F3D0' : '0 2px 6px rgba(0,0,0,0.12)',
                fontSize: card.text.length > 5 ? 16 : 22, fontWeight: 800, color: DARK,
                fontFamily: 'inherit', touchAction: 'manipulation', transition: 'background 0.2s',
              }}>{shown ? card.text : '?'}</button>
            );
          })}
        </div>
        {done && <div style={{ marginTop: 16, fontSize: 20, fontWeight: 800, color: '#16A34A' }}>All pairs found in {moves} moves! 🎉</div>}
        <div style={{ marginTop: 14 }}>
          <Button variant={done ? 'dark' : 'light'} onClick={() => restart()}>New board</Button>
        </div>
      </Card>
      {done && <SignupNudge line="Made for young learners. Create a free account for Vedic Maths lessons from Class 1 up." />}
      <MoreGames exclude="/games/memory-match" />
    </GameShell>
  );
}
