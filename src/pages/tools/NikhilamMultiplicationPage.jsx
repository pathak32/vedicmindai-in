import React, { useState } from 'react';
import ToolLayout, { StepList, AnswerBox, NumberInput, PrimaryButton, SAFFRON, VEDIC_BLUE } from '@/components/tools/ToolLayout';
import { nikhilam } from '@/lib/vedicTools';

const EXAMPLES = [[97, 96], [104, 108], [98, 103], [996, 993], [12, 13], [1012, 1005]];

export default function NikhilamMultiplicationPage() {
  const [a, setA] = useState('');
  const [b, setB] = useState('');
  const [result, setResult] = useState(null);
  const [error, setError] = useState('');

  const run = (x = a, y = b) => {
    const n1 = parseInt(String(x), 10);
    const n2 = parseInt(String(y), 10);
    if (![n1, n2].every((n) => Number.isFinite(n) && n >= 6 && n <= 149999)) { setError('Enter two whole numbers between 6 and 149,999.'); setResult(null); return; }
    const r = nikhilam(n1, n2);
    if (!r) { setError('This trick needs both numbers close to the same base, like 97 and 96 (near 100) or 996 and 993 (near 1000).'); setResult(null); return; }
    setError(''); setA(String(n1)); setB(String(n2)); setResult({ n1, n2, ...r });
  };

  return (
    <ToolLayout
      path="/tools/nikhilam-multiplication"
      title="Multiply Numbers Near 100 or 1000 — Free Nikhilam Calculator"
      intro="Enter two numbers close to 10, 100 or 1000 and see them multiplied with the Nikhilam trick, step by step."
      howItWorks={(
        <>
          <p>The sutra is <strong>Nikhilam Navatashcaramam Dashatah</strong>, “all from 9 and the last from 10”. Find how far each number is from the base.</p>
          <p style={{ marginTop: 10 }}>For 97 × 96: the distances are −3 and −4. Cross-subtract for the left part, 97 − 4 = 93. Multiply the distances for the right part, 3 × 4 = 12. The answer is <strong>9312</strong>.</p>
        </>
      )}
    >
      <div style={{ display: 'flex', gap: 10, alignItems: 'center', flexWrap: 'wrap' }}>
        <NumberInput value={a} onChange={setA} onSubmit={() => run()} placeholder="97" ariaLabel="First number" max={149999} />
        <span style={{ fontSize: 22, color: '#6B7280' }}>×</span>
        <NumberInput value={b} onChange={setB} onSubmit={() => run()} placeholder="96" ariaLabel="Second number" max={149999} />
        <PrimaryButton onClick={() => run()}>Multiply</PrimaryButton>
      </div>
      <div style={{ display: 'flex', flexWrap: 'wrap', gap: 8, marginTop: 12 }}>
        <span style={{ fontSize: 13, color: '#6B7280', alignSelf: 'center' }}>Try:</span>
        {EXAMPLES.map(([x, y]) => (
          <button key={`${x}x${y}`} type="button" onClick={() => run(x, y)} className="font-mono" style={{ fontSize: 13, padding: '6px 12px', borderRadius: 20, border: '1px solid #CBD5E1', background: 'white', color: '#0A1628', cursor: 'pointer' }}>
            {x} × {y}
          </button>
        ))}
      </div>
      {error && <p style={{ color: '#B91C1C', fontSize: 14, marginTop: 12 }}>{error}</p>}
      {result && (
        <div style={{ marginTop: 20 }}>
          <StepList steps={result.steps} />
          <AnswerBox label={`${result.n1} × ${result.n2}`}>
            <span style={{ color: SAFFRON }}>{result.left}</span><span style={{ color: VEDIC_BLUE }}>{result.rightText}</span>
          </AnswerBox>
        </div>
      )}
    </ToolLayout>
  );
}
