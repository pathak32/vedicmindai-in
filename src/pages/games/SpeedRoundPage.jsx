import React, { useEffect, useRef, useState } from 'react';
import { makeSpeedQuestion, SPEED_ROUND_SECONDS, pointsFor } from '@/lib/games/speedRound';
import { mulberry32, randomSeed } from '@/lib/games/rng';
import { getBest, saveBest, bumpGamesPlayed } from '@/lib/games/gameStorage';
import GameShell, { Card, Button, ShareButton, SignupNudge, MoreGames, DARK } from './GameShell';

export default function SpeedRoundPage() {
  const [phase, setPhase] = useState('ready'); // ready | playing | over
  const [timeLeft, setTimeLeft] = useState(SPEED_ROUND_SECONDS);
  const [question, setQuestion] = useState(null);
  const [input, setInput] = useState('');
  const [score, setScore] = useState(0);
  const [streak, setStreak] = useState(0);
  const [answered, setAnswered] = useState(0);
  const [missed, setMissed] = useState([]);
  const [flash, setFlash] = useState(null);
  const [best, setBest] = useState(() => getBest('speed-round'));
  const [newBest, setNewBest] = useState(false);
  const rngRef = useRef(null);
  const inputRef = useRef(null);

  const start = () => {
    rngRef.current = mulberry32(randomSeed());
    setScore(0); setStreak(0); setAnswered(0); setMissed([]); setInput(''); setNewBest(false);
    setTimeLeft(SPEED_ROUND_SECONDS);
    setQuestion(makeSpeedQuestion(rngRef.current, 0));
    setPhase('playing');
  };

  useEffect(() => {
    if (phase !== 'playing') return undefined;
    inputRef.current?.focus();
    const id = setInterval(() => setTimeLeft((t) => t - 1), 1000);
    return () => clearInterval(id);
  }, [phase]);

  useEffect(() => {
    if (phase === 'playing' && timeLeft <= 0) {
      setPhase('over');
      bumpGamesPlayed();
      const isBest = saveBest('speed-round', score);
      setNewBest(isBest && score > 0);
      setBest(getBest('speed-round'));
    }
  }, [timeLeft, phase, score]);

  const submit = (e) => {
    e?.preventDefault();
    if (phase !== 'playing' || input === '') return;
    const right = Number(input) === question.answer;
    setAnswered((n) => n + 1);
    if (right) {
      setScore((s) => s + pointsFor(question.level));
      setStreak((s) => s + 1);
      setFlash('right');
    } else {
      setStreak(0);
      setFlash('wrong');
      setMissed((m) => (m.length < 5 ? [...m, question] : m));
    }
    setTimeout(() => setFlash(null), 250);
    setInput('');
    setQuestion(makeSpeedQuestion(rngRef.current, right ? streak + 1 : 0));
    inputRef.current?.focus();
  };

  return (
    <GameShell path="/games/speed-round" title="60-second Speed Round" tagline="Answer as many as you can in one minute. Get three right in a row and the Vedic shortcuts appear." accent="#B45309">
      {phase === 'ready' && (
        <Card style={{ textAlign: 'center' }}>
          <div style={{ fontSize: 44 }}>⚡</div>
          <div style={{ fontSize: 15, color: '#374151', lineHeight: 1.6, margin: '8px 0 16px' }}>
            Warm-up sums are worth 1 point. Vedic shortcut questions are worth 2, and the hardest ones 3.
            A wrong answer resets your run.
          </div>
          {best != null && <div style={{ fontSize: 13, color: '#6B7280', marginBottom: 12 }}>Your best: {best} points</div>}
          <Button onClick={start} style={{ minWidth: 180 }}>Start</Button>
        </Card>
      )}

      {phase === 'playing' && question && (
        <Card style={{ textAlign: 'center', transition: 'background 0.2s', background: flash === 'right' ? '#ECFDF5' : flash === 'wrong' ? '#FEF2F2' : 'white' }}>
          <div style={{ display: 'flex', justifyContent: 'space-between', fontSize: 14, fontWeight: 700 }}>
            <span style={{ color: timeLeft <= 10 ? '#DC2626' : DARK }}>⏱ {timeLeft}s</span>
            <span style={{ color: DARK }}>Score {score}</span>
          </div>
          <div style={{ height: 6, background: '#E5E7EB', borderRadius: 3, margin: '10px 0 22px', overflow: 'hidden' }}>
            <div style={{ height: '100%', width: `${(timeLeft / SPEED_ROUND_SECONDS) * 100}%`, background: timeLeft <= 10 ? '#DC2626' : '#F59E0B', transition: 'width 1s linear' }} />
          </div>
          <div style={{ fontSize: 'clamp(34px, 9vw, 48px)', fontWeight: 800, color: DARK }}>{question.text}</div>
          {question.level > 0 && <div style={{ fontSize: 12, color: '#92400E', marginTop: 4 }}>Vedic shortcut · {question.level + 1} points</div>}
          <form onSubmit={submit} style={{ marginTop: 18, display: 'flex', gap: 8, justifyContent: 'center' }}>
            <input
              ref={inputRef}
              value={input}
              onChange={(e) => setInput(e.target.value.replace(/[^0-9]/g, '').slice(0, 6))}
              inputMode="numeric"
              autoComplete="off"
              aria-label="Your answer"
              style={{ width: 150, height: 52, fontSize: 26, fontWeight: 700, textAlign: 'center', borderRadius: 12, border: '2px solid #C7D2FE', outline: 'none' }}
            />
            <Button type="submit" style={{ height: 52 }}>Enter</Button>
          </form>
          <div style={{ marginTop: 10, fontSize: 12, color: '#6B7280' }}>Run: {streak} in a row</div>
        </Card>
      )}

      {phase === 'over' && (
        <>
          <Card style={{ textAlign: 'center' }}>
            <div style={{ fontSize: 14, color: '#6B7280' }}>Time's up</div>
            <div style={{ fontSize: 48, fontWeight: 800, color: DARK }}>{score}</div>
            <div style={{ fontSize: 14, color: '#4B5563' }}>points from {answered} answers{newBest ? ' · new best! 🎉' : best != null ? ` · best ${best}` : ''}</div>
            {missed.length > 0 && (
              <div style={{ marginTop: 16, textAlign: 'left', background: '#F9FAFB', borderRadius: 12, padding: 12 }}>
                <div style={{ fontSize: 13, fontWeight: 700, color: DARK, marginBottom: 6 }}>The trick for the ones you missed</div>
                {missed.map((q, i) => (
                  <div key={i} style={{ fontSize: 13, color: '#374151', marginBottom: 6, lineHeight: 1.5 }}>
                    <b>{q.text} = {q.answer}</b>: {q.trick}
                  </div>
                ))}
              </div>
            )}
            <div style={{ marginTop: 16, display: 'flex', gap: 10, justifyContent: 'center', flexWrap: 'wrap' }}>
              <Button onClick={start}>Play again</Button>
              <ShareButton text={`I scored ${score} points in the VedicMindAI 60-second Speed Round ⚡ Can you beat me? https://www.vedicmindai.in/games/speed-round`} />
            </div>
          </Card>
          <SignupNudge line="These shortcuts are taught step by step in the free Vedic Maths lessons. Create a free account to start." />
        </>
      )}
      <MoreGames exclude="/games/speed-round" />
    </GameShell>
  );
}
