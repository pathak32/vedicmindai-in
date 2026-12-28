import React, { useEffect, useMemo, useState, useCallback } from 'react';
import { useSearchParams } from 'react-router-dom';
import { useLanguage } from '@/lib/LanguageContext';
import {
  getTodaysPuzzle, getPuzzle, boardText, checkGuess, buildShareText, PUZZLE_EPOCH,
} from '@/lib/dailyPuzzle';
import { getDailyState, saveDailyState, recordDailyResult, getStreak, bumpGamesPlayed } from '@/lib/games/gameStorage';
import GameShell, { Card, Button, Chips, ShareButton, SignupNudge, MoreGames, DARK } from './GameShell';
import ReminderOffer from './ReminderOffer';
import { WinSharePanel, WinSharePopup } from '@/components/share/WinShare';

const COLOURS = { g: '#16A34A', y: '#EAB308', x: '#9CA3AF' };

const ERRORS = {
  digits: 'Fill every box. A number cannot start with 0.',
  range: "One of those numbers can't be in this puzzle. Check the hint.",
  must_end_in_5: 'The number must end in 5.',
  shape: 'Fill every box first.',
  not_number: 'Use digits only.',
};

function opSymbol(p) {
  if (p.kind === 'pair') return '×';
  if (p.op === 'x11') return '× 11';
  if (p.op === 'x5') return '× 5';
  return '²';
}

function splitDigits(digits, boxes) {
  const nums = []; let i = 0;
  for (const k of boxes) { nums.push(digits.slice(i, i + k)); i += k; }
  return nums;
}

function formatFormula(p, numbers) {
  if (p.kind === 'pair') return `${numbers[0]} × ${numbers[1]}`;
  if (p.op === 'x11') return `${numbers[0]} × 11`;
  if (p.op === 'x5') return `${numbers[0]} × 5`;
  return `${numbers[0]}²`;
}

// Most hints already start with the sutra's name ("Nikhilam: ..."). The page
// shows the name in bold just before the hint, so drop it from the hint to
// avoid "Nikhilam: Nikhilam: ...".
function hintText(puzzle, hi) {
  const name = hi ? puzzle.sutraHi : puzzle.sutra;
  const hint = (hi ? puzzle.hintHi : puzzle.hint) || '';
  // Hints can start with the sutra's name or its short form ("Ekadhikena: ..."
  // for "Ekadhikena Purvena"). The name is already shown, so drop that label.
  const colon = hint.indexOf(': ');
  if (!name || colon < 1) return hint;
  const label = hint.slice(0, colon);
  return name === label || name.startsWith(`${label} `) ? hint.slice(colon + 2) : hint;
}

export default function DailyPuzzlePage() {
  const [params, setParams] = useSearchParams();
  const board = params.get('board') === 'junior' ? 'junior' : 'main';
  const { language } = useLanguage();
  const hi = language === 'hi';

  const { puzzle, preview } = useMemo(() => {
    const today = getTodaysPuzzle(board);
    return today ? { puzzle: today, preview: false } : { puzzle: getPuzzle(1, board), preview: true };
  }, [board]);

  const storeId = preview ? 0 : puzzle.number;
  const totalDigits = puzzle.boxes.reduce((a, b) => a + b, 0);
  const [state, setState] = useState(() => getDailyState(board, storeId));
  const [typed, setTyped] = useState('');
  const [message, setMessage] = useState('');
  const [showHint, setShowHint] = useState(false);
  const [streak, setStreak] = useState(() => getStreak(board));

  useEffect(() => {
    setState(getDailyState(board, storeId));
    setTyped(''); setMessage(''); setShowHint(false); setStreak(getStreak(board));
  }, [board, storeId]);

  const submit = useCallback(() => {
    if (state.done) return;
    if (typed.length < totalDigits) { setMessage(ERRORS.shape); return; }
    const parts = splitDigits(typed, puzzle.boxes);
    if (parts.some((s) => s.length > 1 && s[0] === '0') || parts.some((s) => s === '0')) { setMessage(ERRORS.digits); return; }
    const guess = parts.map(Number);
    const result = checkGuess(puzzle, guess);
    if (result.error) { setMessage(ERRORS[result.error] || 'Try another guess.'); return; }
    const rows = [...state.rows, result.colours];
    const guesses = [...state.guesses, { digits: typed, value: result.value, formula: formatFormula(puzzle, guess) }];
    const done = result.solved || rows.length >= puzzle.tries;
    const next = { rows, guesses, done, solved: result.solved };
    setState(next);
    saveDailyState(board, storeId, next);
    setTyped('');
    setMessage(result.solved ? '' : `${formatFormula(puzzle, guess)} = ${result.value}. ${result.value > puzzle.target ? 'Too big.' : 'Too small.'}`);
    if (done) {
      bumpGamesPlayed();
      if (!preview) setStreak(recordDailyResult(board, puzzle.number, result.solved));
    }
  }, [state, typed, totalDigits, puzzle, board, storeId, preview]);

  const press = useCallback((key) => {
    if (state.done) return;
    setMessage('');
    if (key === 'del') setTyped((t) => t.slice(0, -1));
    else if (key === 'enter') submit();
    else setTyped((t) => (t.length < totalDigits ? t + key : t));
  }, [state.done, submit, totalDigits]);

  useEffect(() => {
    const onKey = (e) => {
      if (e.key >= '0' && e.key <= '9') press(e.key);
      else if (e.key === 'Backspace') press('del');
      else if (e.key === 'Enter') press('enter');
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [press]);

  const renderBoxes = (digits, colours) => {
    let idx = 0;
    return (
      <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'center', gap: 8, flexWrap: 'wrap' }}>
        {puzzle.boxes.map((k, gi) => (
          <React.Fragment key={gi}>
            {gi > 0 && <span style={{ fontSize: 20, fontWeight: 700, color: '#6B7280' }}>×</span>}
            <div style={{ display: 'flex', gap: 4 }}>
              {Array.from({ length: k }).map(() => {
                const i = idx++;
                const c = colours?.[i];
                return (
                  <div key={i} style={{
                    width: 42, height: 48, borderRadius: 10, display: 'flex', alignItems: 'center', justifyContent: 'center',
                    fontSize: 22, fontWeight: 800,
                    background: c ? COLOURS[c] : 'white', color: c ? 'white' : DARK,
                    border: c ? 'none' : `2px solid ${digits[i] ? '#6366F1' : '#D1D5DB'}`,
                  }}>{digits[i] || ''}</div>
                );
              })}
            </div>
          </React.Fragment>
        ))}
        {puzzle.kind !== 'pair' && <span style={{ fontSize: 20, fontWeight: 700, color: '#6B7280' }}>{opSymbol(puzzle)}</span>}
      </div>
    );
  };

  const shareText = state.done ? buildShareText(puzzle, state.rows, hi ? 'hi' : 'en') : '';
  // Share picture for a solved puzzle. It shows how many tries it took, never the answer.
  const puzzleWin = state.done && state.solved ? {
    id: `puzzle-${puzzle.number}`,
    kicker: 'DAILY MATHS PUZZLE',
    big: String(state.rows.length),
    bigSuffix: `/${puzzle.tries}`,
    pill: `Puzzle #${puzzle.number}`,
    cardTitle: `Solved in ${state.rows.length} ${state.rows.length === 1 ? 'try' : 'tries'}`,
    cardLines: [streak.current > 1 ? `${streak.current}-day streak` : 'A new puzzle every day', 'No sign-up needed'],
    cta: 'Can you solve it faster?',
    ctaSub: 'Free daily puzzle',
    urlLabel: 'vedicmindai.in/games',
    text: shareText,
    xText: `I solved VedicMindAI Daily Puzzle #${puzzle.number} in ${state.rows.length}/${puzzle.tries} 🧮 Can you beat me?`,
    url: 'https://www.vedicmindai.in/games/daily-puzzle',
  } : null;

  return (
    <GameShell
      path="/games/daily-puzzle"
      title={board === 'junior' ? 'Junior Daily Puzzle' : 'Daily Vedic Puzzle'}
      docTitle="Daily Vedic Puzzle: a new maths puzzle every day | VedicMindAI"
      tagline="Find the sum behind the answer. Green: right digit, right box. Yellow: right digit, wrong box."
    >
      <Chips
        options={[{ id: 'main', label: 'Main · 6 tries' }, { id: 'junior', label: 'Junior · 4 tries' }]}
        value={board}
        onChange={(id) => setParams(id === 'junior' ? { board: 'junior' } : {})}
      />

      {preview && (
        <div style={{ marginTop: 14, background: '#EEF2FF', border: '1px solid #C7D2FE', borderRadius: 12, padding: '10px 14px', fontSize: 13, color: '#3730A3', textAlign: 'center' }}>
          Preview: daily puzzles start on {PUZZLE_EPOCH}. This is puzzle #1.
        </div>
      )}

      <Card style={{ marginTop: 14, textAlign: 'center' }}>
        <div style={{ display: 'flex', justifyContent: 'space-between', fontSize: 12, color: '#6B7280', marginBottom: 10 }}>
          <span>Puzzle #{puzzle.number}</span>
          <span>{streak.current > 0 ? `🔥 ${streak.current}-day streak` : `${puzzle.tries} tries`}</span>
        </div>
        <div style={{ fontSize: 'clamp(24px, 6vw, 34px)', fontWeight: 800, color: DARK, letterSpacing: '0.04em' }}>{boardText(puzzle)}</div>

        <div style={{ marginTop: 18, display: 'flex', flexDirection: 'column', gap: 8 }}>
          {state.rows.map((row, r) => (
            <div key={r}>
              {renderBoxes(state.guesses[r].digits.split(''), row)}
              {!state.solved || r < state.rows.length - 1 ? (
                <div style={{ fontSize: 12, color: '#6B7280', marginTop: 3 }}>{state.guesses[r].formula} = {state.guesses[r].value}</div>
              ) : null}
            </div>
          ))}
          {!state.done && renderBoxes(typed.split(''), null)}
        </div>

        {message && <div style={{ marginTop: 12, fontSize: 14, color: '#B45309', fontWeight: 600 }}>{message}</div>}

        {!state.done && (
          <>
            <div style={{ marginTop: 16, display: 'grid', gridTemplateColumns: 'repeat(5, 1fr)', gap: 6, maxWidth: 360, marginLeft: 'auto', marginRight: 'auto' }}>
              {['1', '2', '3', '4', '5', '6', '7', '8', '9', '0'].map((d) => (
                <button key={d} type="button" onClick={() => press(d)} style={keyStyle}>{d}</button>
              ))}
              <button type="button" onClick={() => press('del')} style={{ ...keyStyle, gridColumn: 'span 2', fontSize: 14 }}>⌫ Delete</button>
              <button type="button" onClick={() => press('enter')} style={{ ...keyStyle, gridColumn: 'span 3', background: DARK, color: 'white', fontSize: 15 }}>Check</button>
            </div>
            <div style={{ marginTop: 12, fontSize: 12, color: '#6B7280' }}>Try {state.rows.length + 1} of {puzzle.tries}</div>
            <button type="button" onClick={() => setShowHint((s) => !s)} style={{ marginTop: 10, background: 'none', border: 'none', color: '#6366F1', fontWeight: 700, cursor: 'pointer', fontSize: 14 }}>
              {showHint ? 'Hide hint' : '💡 Show the sutra hint'}
            </button>
            {showHint && (
              <div style={{ marginTop: 8, background: '#FFFBEB', border: '1px solid #FDE68A', borderRadius: 12, padding: 12, fontSize: 13, color: '#78350F', textAlign: 'left', lineHeight: 1.6 }}>
                <b>{hi ? puzzle.sutraHi : puzzle.sutra}</b><br />{hintText(puzzle, hi)}
              </div>
            )}
          </>
        )}

        {state.done && (
          <div style={{ marginTop: 18 }}>
            <div style={{ fontSize: 20, fontWeight: 800, color: state.solved ? '#16A34A' : DARK }}>
              {state.solved ? `Solved in ${state.rows.length}! 🎉` : 'So close. Here is the answer:'}
            </div>
            <div style={{ marginTop: 6, fontSize: 18, fontWeight: 700, color: DARK }}>{formatFormula(puzzle, puzzle.answer)} = {puzzle.target}</div>
            <div style={{ marginTop: 10, fontSize: 13, color: '#4B5563', lineHeight: 1.6 }}>
              <b>{hi ? puzzle.sutraHi : puzzle.sutra}</b>: {hintText(puzzle, hi)}
            </div>
            {!preview && streak.current > 0 && (
              <div style={{ marginTop: 12, display: 'inline-block', background: '#FFF7ED', color: '#C2410C', borderRadius: 30, padding: '6px 14px', fontWeight: 800 }}>🔥 {streak.current}-day streak</div>
            )}
            {state.solved && !preview ? (
              <>
                <WinSharePanel win={puzzleWin} title="Challenge your friends" style={{ marginTop: 16 }} />
                <WinSharePopup win={puzzleWin} delay={2200} />
              </>
            ) : (
              <div style={{ marginTop: 16, display: 'flex', gap: 10, justifyContent: 'center', flexWrap: 'wrap' }}>
                <ShareButton text={shareText} label="Challenge friends on WhatsApp" />
              </div>
            )}
            <div style={{ marginTop: 10, fontSize: 12, color: '#6B7280' }}>The share message shows your coloured squares, never the answer.</div>
          </div>
        )}
      </Card>

      {state.done && <ReminderOffer />}
      {state.done && <SignupNudge line="Create a free account to keep your streak safe on any phone, and learn the sutra behind today's puzzle." />}
      {state.done && board === 'main' && (
        <div style={{ textAlign: 'center', marginTop: 14 }}>
          <Button variant="saffron" onClick={() => setParams({ board: 'junior' })}>Try the Junior puzzle too</Button>
        </div>
      )}
      <MoreGames exclude="/games/daily-puzzle" />
    </GameShell>
  );
}

const keyStyle = {
  height: 48, borderRadius: 10, border: '1px solid #D1D5DB', background: '#F9FAFB',
  fontSize: 20, fontWeight: 700, color: DARK, cursor: 'pointer', fontFamily: 'inherit',
  touchAction: 'manipulation', WebkitTapHighlightColor: 'transparent',
};
