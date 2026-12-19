import React, { useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { ArrowRight, RotateCw } from 'lucide-react';
import { useLanguage } from '@/lib/LanguageContext';

// The product, in the hero: a visitor does one Vedic trick before they
// scroll. It is also the site's signature look -- a big sum, and the answer
// split into two coloured halves that each come from one simple step
// (saffron = left part, blue = right part), e.g. 75² = 56|25.
//
// Every number here is checked by hand:
//   75²      -> 7 × 8 = 56, 5 × 5 = 25          -> 5625
//   98 × 97  -> 98 − 3 = 95, 2 × 3 = 06         -> 9506
//   104×103  -> 104 + 3 = 107, 4 × 3 = 12       -> 10712
export const SAFFRON = '#F97316';
export const VEDIC_BLUE = '#3B82F6';

const TRICKS = [
  { id: 'ekadhikena', sum: '75²', sutra: 'Ekadhikena Purvena', left: '56', right: '25', leftStep: '7 × 8 = 56', rightStep: '5 × 5 = 25', ruleKey: 'heroTrick1Rule' },
  { id: 'nikhilam', sum: '98 × 97', sutra: 'Nikhilam', left: '95', right: '06', leftStep: '98 − 3 = 95', rightStep: '2 × 3 = 06', ruleKey: 'heroTrick2Rule' },
  { id: 'nikhilam-above', sum: '104 × 103', sutra: 'Nikhilam (above 100)', left: '107', right: '12', leftStep: '104 + 3 = 107', rightStep: '4 × 3 = 12', ruleKey: 'heroTrick3Rule' },
];

export function SplitAnswer({ left, right, size = 44 }) {
  return (
    <span className="font-mono font-bold" style={{ fontSize: size, lineHeight: 1, letterSpacing: '0.02em', display: 'inline-flex', alignItems: 'stretch' }}>
      <span style={{ color: SAFFRON }}>{left}</span>
      <span aria-hidden="true" style={{ width: 2, margin: '0 6px', background: 'rgba(255,255,255,0.35)', borderRadius: 2 }} />
      <span style={{ color: VEDIC_BLUE }}>{right}</span>
    </span>
  );
}

export default function HeroTrickCard({ compact = false }) {
  const { t } = useLanguage();
  const [index, setIndex] = useState(0);
  const [revealed, setRevealed] = useState(false);
  const trick = TRICKS[index];

  const next = () => {
    setRevealed(false);
    setIndex(i => (i + 1) % TRICKS.length);
  };

  return (
    <div
      className="w-full rounded-2xl text-left"
      style={{
        background: 'rgba(255,255,255,0.07)',
        border: '1px solid rgba(255,255,255,0.18)',
        backdropFilter: 'blur(20px)',
        WebkitBackdropFilter: 'blur(20px)',
        padding: compact ? 18 : 28,
        boxShadow: '0 20px 60px rgba(0,0,0,0.25)',
      }}
    >
      <div className="flex items-center justify-between gap-3" style={{ marginBottom: compact ? 10 : 16 }}>
        <span style={{ fontSize: 12, fontWeight: 700, letterSpacing: '0.06em', textTransform: 'uppercase', color: '#FDBA74' }}>
          {t('heroTrickLabel')}
        </span>
        <span style={{ fontSize: 11, color: 'rgba(255,255,255,0.55)' }}>{trick.sutra}</span>
      </div>

      <AnimatePresence mode="wait">
        <motion.div
          key={trick.id + (revealed ? '-a' : '-q')}
          initial={{ opacity: 0, y: 8 }}
          animate={{ opacity: 1, y: 0 }}
          exit={{ opacity: 0, y: -8 }}
          transition={{ duration: 0.25 }}
        >
          <div className="flex flex-wrap items-center gap-x-3 gap-y-2">
            <span className="font-mono font-bold text-white" style={{ fontSize: compact ? 34 : 44, lineHeight: 1 }}>
              {trick.sum} =
            </span>
            {revealed
              ? <SplitAnswer left={trick.left} right={trick.right} size={compact ? 34 : 44} />
              : <span className="font-mono font-bold" style={{ fontSize: compact ? 34 : 44, lineHeight: 1, color: 'rgba(255,255,255,0.35)' }}>?</span>}
          </div>

          {revealed && (
            <div style={{ marginTop: compact ? 12 : 18 }}>
              <div className="grid grid-cols-2 gap-2" style={{ marginBottom: 10 }}>
                <div style={{ borderLeft: `3px solid ${SAFFRON}`, padding: '4px 10px' }}>
                  <div className="font-mono text-white" style={{ fontSize: 15, fontWeight: 600 }}>{trick.leftStep}</div>
                </div>
                <div style={{ borderLeft: `3px solid ${VEDIC_BLUE}`, padding: '4px 10px' }}>
                  <div className="font-mono text-white" style={{ fontSize: 15, fontWeight: 600 }}>{trick.rightStep}</div>
                </div>
              </div>
              <p style={{ fontSize: 13, lineHeight: 1.55, color: 'rgba(255,255,255,0.72)', margin: 0 }}>{t(trick.ruleKey)}</p>
            </div>
          )}
        </motion.div>
      </AnimatePresence>

      <div className="flex items-center gap-4" style={{ marginTop: compact ? 14 : 20 }}>
        {!revealed ? (
          <button
            type="button"
            onClick={() => setRevealed(true)}
            className="inline-flex items-center gap-2 h-10 px-4 rounded-xl text-sm font-semibold text-[#0A1628] bg-white hover:bg-blue-50 transition-colors"
          >
            {t('heroTrickReveal')} <ArrowRight className="w-4 h-4" aria-hidden="true" />
          </button>
        ) : (
          <button
            type="button"
            onClick={next}
            className="inline-flex items-center gap-2 h-10 px-4 rounded-xl text-sm font-semibold text-white border border-white/30 hover:bg-white/10 transition-colors"
          >
            <RotateCw className="w-4 h-4" aria-hidden="true" /> {t('heroTrickNext')}
          </button>
        )}
        <span className="flex gap-1.5" aria-hidden="true">
          {TRICKS.map((tr, i) => (
            <span key={tr.id} className="rounded-full" style={{ width: 7, height: 7, background: i === index ? SAFFRON : 'rgba(255,255,255,0.3)' }} />
          ))}
        </span>
      </div>
    </div>
  );
}
