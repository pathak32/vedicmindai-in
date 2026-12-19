import React, { useState } from 'react';
import ToolLayout, { NumberInput, PrimaryButton, StepList } from '@/components/tools/ToolLayout';
import { checkAnswer } from '@/lib/vedicTools';

export default function DigitSumCheckerPage() {
  const [a, setA] = useState('');
  const [b, setB] = useState('');
  const [given, setGiven] = useState('');
  const [op, setOp] = useState('×');
  const [result, setResult] = useState(null);
  const [error, setError] = useState('');

  const run = () => {
    const nums = [a, b, given].map((v) => parseInt(String(v), 10));
    if (!nums.every((n) => Number.isFinite(n) && n >= 0 && n <= 999999999)) { setError('Fill in all three boxes with whole numbers.'); setResult(null); return; }
    setError('');
    setResult(checkAnswer(nums[0], nums[1], op, nums[2]));
  };

  let verdict = null;
  if (result) {
    if (!result.passes) {
      verdict = { color: '#B91C1C', bg: '#FEF2F2', text: `The digit sums don't match, so the answer is wrong. The right answer is ${result.correct.toLocaleString('en-IN')}.` };
    } else if (result.isCorrect) {
      verdict = { color: '#15803D', bg: '#F0FDF4', text: 'The digit sums match, and the answer is right.' };
    } else {
      verdict = { color: '#B45309', bg: '#FFFBEB', text: `The digit sums match, but the answer is still wrong: the check can't catch every slip, such as two swapped digits. The right answer is ${result.correct.toLocaleString('en-IN')}.` };
    }
  }

  return (
    <ToolLayout
      path="/tools/digit-sum-checker"
      title="Check a Maths Answer with Digit Sums — Free Navasesh Checker"
      intro="Type a sum and your answer. The digit-sum check (casting out nines) tells you in seconds if the answer can't be right."
      howItWorks={(
        <>
          <p>Add up the digits of each number until one digit is left, counting 9 as 0. For 47 × 23 = 1081: 4 + 7 = 11 → 2, and 2 + 3 = 5. Then 2 × 5 = 10 → 1.</p>
          <p style={{ marginTop: 10 }}>The answer 1081 gives 1 + 0 + 8 + 1 = 10 → 1. Both sides give 1, so the answer passes. If they differ, the answer is definitely wrong.</p>
        </>
      )}
    >
      <div style={{ display: 'flex', gap: 8, alignItems: 'center', flexWrap: 'wrap' }}>
        <NumberInput value={a} onChange={setA} onSubmit={run} placeholder="47" ariaLabel="First number" max={999999999} />
        <select value={op} onChange={(e) => setOp(e.target.value)} aria-label="Operation" style={{ fontSize: 18, padding: '10px 8px', borderRadius: 10, border: '2px solid #CBD5E1', background: 'white' }}>
          <option value="×">×</option>
          <option value="+">+</option>
        </select>
        <NumberInput value={b} onChange={setB} onSubmit={run} placeholder="23" ariaLabel="Second number" max={999999999} />
        <span style={{ fontSize: 22, color: '#6B7280' }}>=</span>
        <NumberInput value={given} onChange={setGiven} onSubmit={run} placeholder="1081" ariaLabel="Your answer" max={999999999} />
      </div>
      <div style={{ marginTop: 12 }}>
        <PrimaryButton onClick={run}>Check my answer</PrimaryButton>
      </div>
      {error && <p style={{ color: '#B91C1C', fontSize: 14, marginTop: 12 }}>{error}</p>}
      {result && (
        <div style={{ marginTop: 20 }}>
          <StepList steps={result.steps} />
          <div style={{ marginTop: 14, background: verdict.bg, color: verdict.color, borderRadius: 12, padding: '14px 16px', fontSize: 15, fontWeight: 600 }}>{verdict.text}</div>
        </div>
      )}
    </ToolLayout>
  );
}
