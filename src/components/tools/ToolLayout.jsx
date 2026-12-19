import React from 'react';
import { Link } from 'react-router-dom';
import { Gamepad2, ArrowRight, Calculator } from 'lucide-react';
import LandingNavbar from '@/components/landing/LandingNavbar';
import Footer from '@/components/landing/Footer';
import { useCanonical } from '@/lib/useCanonical';

export const SAFFRON = '#F97316';
export const VEDIC_BLUE = '#3B82F6';
export const NAVY = '#0A1628';

// Every free tool links to these, so the hub and the footer of each tool stay in step.
export const TOOLS = [
  { path: '/tools/square-numbers-ending-in-5', name: 'Square numbers ending in 5', blurb: '35², 85², 115² in one step.' },
  { path: '/tools/multiply-by-11', name: 'Multiply by 11', blurb: 'Any number × 11, digit by digit.' },
  { path: '/tools/nikhilam-multiplication', name: 'Multiply numbers near 100', blurb: '97 × 96 or 104 × 108 with the Nikhilam trick.' },
  { path: '/tools/digit-sum-checker', name: 'Check an answer with digit sums', blurb: 'Catch a wrong multiplication in seconds.' },
  { path: '/tools/vedic-square-calculator', name: 'Vedic square calculator', blurb: 'Square any number, with the sutra used.' },
  { path: '/tools/speed-math-test', name: 'Speed maths test', blurb: '3 questions, 5 seconds each.' },
];

export function StepList({ steps }) {
  return (
    <ol style={{ listStyle: 'none', padding: 0, margin: 0, display: 'grid', gap: 10 }}>
      {steps.map((s, i) => (
        <li key={i} style={{ display: 'flex', gap: 12, alignItems: 'flex-start', background: 'white', border: '1px solid #E5E7EB', borderRadius: 12, padding: '12px 14px' }}>
          <span style={{ flexShrink: 0, width: 26, height: 26, borderRadius: 13, background: VEDIC_BLUE, color: 'white', fontSize: 13, fontWeight: 700, display: 'flex', alignItems: 'center', justifyContent: 'center' }}>{i + 1}</span>
          <span style={{ fontSize: 15, color: '#1F2937', lineHeight: 1.55 }}>{s}</span>
        </li>
      ))}
    </ol>
  );
}

export function AnswerBox({ label = 'Answer', children }) {
  return (
    <div style={{ marginTop: 16, background: NAVY, color: 'white', borderRadius: 14, padding: '16px 18px', textAlign: 'center' }}>
      <div style={{ fontSize: 12, letterSpacing: 1, textTransform: 'uppercase', opacity: 0.7, marginBottom: 6 }}>{label}</div>
      <div className="font-mono" style={{ fontSize: 'clamp(26px,6vw,36px)', fontWeight: 700 }}>{children}</div>
    </div>
  );
}

export function NumberInput({ value, onChange, onSubmit, placeholder, ariaLabel, max }) {
  return (
    <input
      type="number"
      inputMode="numeric"
      min={1}
      max={max}
      value={value}
      placeholder={placeholder}
      aria-label={ariaLabel}
      onChange={(e) => onChange(e.target.value)}
      onKeyDown={(e) => { if (e.key === 'Enter' && onSubmit) onSubmit(); }}
      className="font-mono"
      style={{ flex: 1, minWidth: 0, fontSize: 20, padding: '12px 14px', borderRadius: 12, border: '2px solid #CBD5E1', outline: 'none', color: NAVY, background: 'white' }}
    />
  );
}

export function PrimaryButton({ children, onClick }) {
  return (
    <button type="button" onClick={onClick} style={{ background: SAFFRON, color: 'white', border: 'none', borderRadius: 12, padding: '12px 20px', fontSize: 15, fontWeight: 700, cursor: 'pointer', whiteSpace: 'nowrap' }}>
      {children}
    </button>
  );
}

export function ExampleChips({ items, onPick }) {
  return (
    <div style={{ display: 'flex', flexWrap: 'wrap', gap: 8, marginTop: 12 }}>
      <span style={{ fontSize: 13, color: '#6B7280', alignSelf: 'center' }}>Try:</span>
      {items.map((x) => (
        <button key={String(x)} type="button" onClick={() => onPick(x)} className="font-mono" style={{ fontSize: 13, padding: '6px 12px', borderRadius: 20, border: '1px solid #CBD5E1', background: 'white', color: NAVY, cursor: 'pointer' }}>
          {String(x)}
        </button>
      ))}
    </div>
  );
}

export default function ToolLayout({ path, title, intro, children, howItWorks }) {
  useCanonical(path);
  const others = TOOLS.filter((t) => t.path !== path).slice(0, 4);
  return (
    <div style={{ minHeight: '100vh', background: '#F0F4FF' }}>
      <LandingNavbar />
      <main style={{ maxWidth: 760, margin: '0 auto', padding: '96px 16px 60px' }}>
        <Link to="/tools" style={{ fontSize: 13, color: '#1E40AF', textDecoration: 'none' }}>← All free tools</Link>
        <div style={{ display: 'inline-flex', alignItems: 'center', gap: 6, marginTop: 14, background: 'rgba(249,115,22,0.1)', color: '#C2410C', borderRadius: 20, padding: '4px 12px', fontSize: 12, fontWeight: 600 }}>
          <Calculator size={14} /> Free tool · No signup
        </div>
        <h1 className="font-heading" style={{ fontSize: 'clamp(26px,5vw,38px)', fontWeight: 700, color: NAVY, margin: '12px 0 8px', lineHeight: 1.2 }}>{title}</h1>
        <p style={{ fontSize: 16, color: '#4B5563', lineHeight: 1.6, marginBottom: 24 }}>{intro}</p>

        <section style={{ background: 'white', border: '1px solid #E5E7EB', borderRadius: 18, padding: 'clamp(16px,4vw,24px)', boxShadow: '0 4px 20px rgba(10,22,40,0.05)' }}>
          {children}
        </section>

        {howItWorks && (
          <section style={{ marginTop: 32 }}>
            <h2 className="font-heading" style={{ fontSize: 22, fontWeight: 700, color: NAVY, marginBottom: 12 }}>How the trick works</h2>
            <div style={{ fontSize: 15, color: '#374151', lineHeight: 1.7 }}>{howItWorks}</div>
          </section>
        )}

        <section style={{ marginTop: 32, display: 'grid', gap: 12, gridTemplateColumns: 'repeat(auto-fit, minmax(240px, 1fr))' }}>
          <Link to="/games" style={{ textDecoration: 'none', background: NAVY, color: 'white', borderRadius: 16, padding: 18, display: 'block' }}>
            <Gamepad2 size={22} color={SAFFRON} />
            <div style={{ fontWeight: 700, fontSize: 16, margin: '8px 0 4px' }}>Play free maths games</div>
            <div style={{ fontSize: 13, opacity: 0.8 }}>Daily puzzle, speed rounds and more. No signup.</div>
          </Link>
          <Link to="/auth?mode=signup" style={{ textDecoration: 'none', background: SAFFRON, color: 'white', borderRadius: 16, padding: 18, display: 'block' }}>
            <ArrowRight size={22} />
            <div style={{ fontWeight: 700, fontSize: 16, margin: '8px 0 4px' }}>Learn every trick, free</div>
            <div style={{ fontSize: 13, opacity: 0.9 }}>50 Vedic Maths lessons with an AI tutor, in English and Hindi.</div>
          </Link>
        </section>

        <section style={{ marginTop: 32 }}>
          <h2 className="font-heading" style={{ fontSize: 18, fontWeight: 700, color: NAVY, marginBottom: 10 }}>More free tools</h2>
          <div style={{ display: 'grid', gap: 8 }}>
            {others.map((t) => (
              <Link key={t.path} to={t.path} style={{ textDecoration: 'none', color: '#1E40AF', fontSize: 15 }}>
                {t.name} <span style={{ color: '#6B7280' }}>· {t.blurb}</span>
              </Link>
            ))}
          </div>
        </section>
      </main>
      <Footer />
    </div>
  );
}
