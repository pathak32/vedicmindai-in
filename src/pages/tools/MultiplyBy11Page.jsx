import React, { useState } from 'react';
import ToolLayout, { StepList, AnswerBox, NumberInput, PrimaryButton, ExampleChips } from '@/components/tools/ToolLayout';
import { multiplyBy11 } from '@/lib/vedicTools';

const EXAMPLES = [23, 54, 87, 352, 4789, 12345];

export default function MultiplyBy11Page() {
  const [value, setValue] = useState('');
  const [result, setResult] = useState(null);
  const [error, setError] = useState('');

  const run = (v = value) => {
    const n = parseInt(String(v), 10);
    if (!Number.isFinite(n) || n < 1 || n > 999999999) { setError('Enter a whole number from 1 to 999,999,999.'); setResult(null); return; }
    setError(''); setValue(String(n)); setResult({ n, ...multiplyBy11(n) });
  };

  return (
    <ToolLayout
      path="/tools/multiply-by-11"
      title="Multiply Any Number by 11 — Free Vedic Maths Trick Calculator"
      intro="Type any number and see it multiplied by 11 the quick way: add each pair of neighbouring digits, no long multiplication."
      howItWorks={(
        <>
          <p>For 54 × 11, keep the outside digits and put their sum in the middle: 5, (5 + 4), 4 = <strong>594</strong>.</p>
          <p style={{ marginTop: 10 }}>If a sum is 10 or more, write the units digit and carry 1 to the left. 87 × 11 is 8, 15, 7, which becomes <strong>957</strong>. Longer numbers work the same way, one pair at a time.</p>
        </>
      )}
    >
      <div style={{ display: 'flex', gap: 10 }}>
        <NumberInput value={value} onChange={setValue} onSubmit={() => run()} placeholder="e.g. 352" ariaLabel="Number to multiply by 11" max={999999999} />
        <PrimaryButton onClick={() => run()}>× 11</PrimaryButton>
      </div>
      <ExampleChips items={EXAMPLES} onPick={(x) => run(x)} />
      {error && <p style={{ color: '#B91C1C', fontSize: 14, marginTop: 12 }}>{error}</p>}
      {result && (
        <div style={{ marginTop: 20 }}>
          <StepList steps={result.steps} />
          <AnswerBox label={`${result.n.toLocaleString('en-IN')} × 11`}>{result.answer.toLocaleString('en-IN')}</AnswerBox>
        </div>
      )}
    </ToolLayout>
  );
}
