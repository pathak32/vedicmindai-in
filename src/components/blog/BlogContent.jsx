import React from 'react';
import { SAFFRON, VEDIC_BLUE } from '@/components/landing/HeroTrickCard';

// Turns a post's plain text (as stored in Supabase) into a readable article
// without changing the stored text:
//   - a short single line with no full stop        -> a section heading
//   - lines starting "Step 1:", "Step 2:" ...        -> numbered step cards
//   - a paragraph starting "Example"                -> a worked-example card,
//     with "Answer:" in saffron and "Check:" in green
//   - single line breaks inside a paragraph are kept (they were being
//     squashed into one long line before)
// Anything that doesn't match is shown as an ordinary paragraph.

const STEP_RE = /^step\s*\d+\s*[:.)-]/i;
const SPECIAL_START = /^(example|step|check|answer|practice|note|tip)\b/i;

export function splitBlocks(text) {
  return String(text || '').split(/\n\s*\n/).map(p => p.trim()).filter(Boolean);
}

function isHeading(block) {
  if (block.includes('\n')) return false;
  if (block.length > 80 || block.length < 3) return false;
  if (/[.,;]$/.test(block)) return false;
  if (SPECIAL_START.test(block)) return false;
  return block.split(/\s+/).length <= 12;
}

function stepLines(block) {
  const lines = block.split('\n').map(l => l.trim()).filter(Boolean);
  if (lines.length > 1 && lines.every(l => STEP_RE.test(l))) return lines;
  if (lines.length === 1 && (lines[0].match(/step\s*\d+\s*:/gi) || []).length >= 2) {
    return lines[0].split(/(?=step\s*\d+\s*:)/i).map(s => s.trim()).filter(Boolean);
  }
  return null;
}

function StepCards({ steps }) {
  return (
    <ol style={{ listStyle: 'none', padding: 0, margin: '4px 0 24px', display: 'grid', gap: 10 }}>
      {steps.map((s, i) => {
        const body = s.replace(STEP_RE, '').trim();
        return (
          <li key={i} style={{ display: 'flex', gap: 14, alignItems: 'flex-start', background: 'white', border: '1px solid #E0E7FF', borderRadius: 14, padding: '14px 16px' }}>
            <span style={{
              flexShrink: 0, width: 30, height: 30, borderRadius: '50%', background: i % 2 ? VEDIC_BLUE : SAFFRON,
              color: 'white', fontWeight: 700, fontSize: 14, display: 'inline-flex', alignItems: 'center', justifyContent: 'center',
            }}>{i + 1}</span>
            <span style={{ fontSize: 15.5, lineHeight: 1.65, color: '#1F2937' }}>{body}</span>
          </li>
        );
      })}
    </ol>
  );
}

function ExampleCard({ block }) {
  // Example paragraphs are sometimes one line ("Example: 97 × 96 Deficiency ...
  // Answer: 9312") and sometimes several. Split on the labels so each part
  // gets its own line either way.
  const parts = exampleParts(block);
  const [title, ...rest] = parts;
  return renderExample(title, rest);
}

function exampleParts(block) {
  return block
    .split(/\n|(?=\b(?:Deficiency|Surplus)\b)|(?=\b(?:Left part|Right part|Left|Right|Answer|Check)\s*:)/)
    .map(s => s.trim())
    .filter(Boolean);
}

function renderExample(title, rest) {
  return (
    <div style={{ margin: '4px 0 24px', borderRadius: 16, overflow: 'hidden', border: '1px solid #E0E7FF', background: 'white' }}>
      <div className="font-mono" style={{ background: '#0A1628', color: 'white', padding: '12px 18px', fontSize: 16, fontWeight: 700 }}>
        {title}
      </div>
      <div style={{ padding: '12px 18px', display: 'grid', gap: 6 }}>
        {rest.map((line, i) => {
          const isAnswer = /^answer\b/i.test(line);
          const isCheck = /^check\b/i.test(line);
          return (
            <div
              key={i}
              className="font-mono"
              style={{
                fontSize: isAnswer ? 17 : 14.5,
                fontWeight: isAnswer ? 700 : 500,
                color: isAnswer ? SAFFRON : isCheck ? '#047857' : '#1F2937',
                lineHeight: 1.6,
              }}
            >
              {line}
            </div>
          );
        })}
      </div>
    </div>
  );
}

export function BlogBlock({ block }) {
  const steps = stepLines(block);
  if (steps) return <StepCards steps={steps} />;
  if (/^example\b/i.test(block) && exampleParts(block).length >= 3) return <ExampleCard block={block} />;
  if (isHeading(block)) {
    return (
      <h2 className="font-heading" style={{ fontSize: 'clamp(20px,3.5vw,24px)', fontWeight: 700, color: '#0A1628', margin: '32px 0 12px', lineHeight: 1.3 }}>
        {block}
      </h2>
    );
  }
  const lines = block.split('\n');
  return (
    <p style={{ marginBottom: 20 }}>
      {lines.map((l, i) => (
        <React.Fragment key={i}>
          {i > 0 && <br />}
          {l}
        </React.Fragment>
      ))}
    </p>
  );
}

export { VEDIC_BLUE };
