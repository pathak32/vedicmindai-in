import React, { useState } from 'react';
import ToolLayout, { StepList, AnswerBox, NumberInput, PrimaryButton, ExampleChips, SAFFRON, VEDIC_BLUE } from '@/components/tools/ToolLayout';
import { squareEndingIn5 } from '@/lib/vedicTools';

const EXAMPLES = [35, 65, 85, 105, 115, 995];

export default function SquareEndingIn5Page() {
  const [value, setValue] = useState('');
  const [result, setResult] = useState(null);
  const [error, setError] = useState('');

  const run = (v = value) => {
    const n = parseInt(String(v), 10);
    if (!Number.isFinite(n) || n < 5 || n > 99995) { setError('Enter a number from 5 to 99995.'); setResult(null); return; }
    if (n % 10 !== 5) { setError('This trick is for numbers that end in 5, like 35 or 115.'); setResult(null); return; }
    setError(''); setValue(String(n)); setResult({ n, ...squareEndingIn5(n) });
  };

  return (
    <ToolLayout
      path="/tools/square-numbers-ending-in-5"
      title="Square Any Number Ending in 5 — Free Vedic Maths Checker"
      intro="Type a number that ends in 5 and see its square worked out the Vedic way, in one step you can do in your head."
      howItWorks={(
        <>
          <p>The sutra is <strong>Ekadhikena Purvena</strong>, “by one more than the one before”. Take the digits before the 5, multiply them by the next number up, and write 25 at the end.</p>
          <p style={{ marginTop: 10 }}>So 75² is 7 × 8 = 56, then 25: <strong>5625</strong>. It works because (10t + 5)² = 100·t(t + 1) + 25.</p>
        </>
      )}
    >
      <div style={{ display: 'flex', gap: 10 }}>
        <NumberInput value={value} onChange={setValue} onSubmit={() => run()} placeholder="e.g. 85" ariaLabel="Number ending in 5" max={99995} />
        <PrimaryButton onClick={() => run()}>Square it</PrimaryButton>
      </div>
      <ExampleChips items={EXAMPLES} onPick={(x) => run(x)} />
      {error && <p style={{ color: '#B91C1C', fontSize: 14, marginTop: 12 }}>{error}</p>}
      {result && (
        <div style={{ marginTop: 20 }}>
          <StepList steps={result.steps} />
          <AnswerBox label={`${result.n}²`}>
            <span style={{ color: SAFFRON }}>{result.left}</span><span style={{ color: VEDIC_BLUE }}>25</span>
          </AnswerBox>
        </div>
      )}
    </ToolLayout>
  );
}
