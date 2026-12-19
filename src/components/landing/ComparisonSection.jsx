import React from 'react';
import { motion } from 'framer-motion';
import { Check, X, TriangleAlert } from 'lucide-react';
import { useLanguage } from '@/lib/LanguageContext';

// One icon set (lucide) instead of emoji, so the table looks the same on
// every phone and matches the rest of the site.
const MARKS = {
  yes: { Icon: Check, color: '#10B981', label: 'Yes' },
  no: { Icon: X, color: '#EF4444', label: 'No' },
  partly: { Icon: TriangleAlert, color: '#F59E0B', label: 'Partly' },
};

function Mark({ kind }) {
  const { Icon, color, label } = MARKS[kind];
  return <Icon size={20} strokeWidth={2.6} color={color} aria-label={label} role="img" />;
}

export default function ComparisonSection() {
  const { t } = useLanguage();

  const rows = [
    { feature: t('comparisonRow1'), us: 'yes', them: 'no', usSub: null },
    { feature: t('comparisonRow2'), us: 'yes', them: 'no', usSub: null },
    { feature: t('comparisonRow3'), us: 'yes', them: 'no', usSub: null },
    { feature: t('comparisonRow4'), us: 'yes', them: 'no', usSub: null },
    { feature: t('comparisonRow5'), us: 'yes', them: 'partly', usSub: null, themSub: t('comparisonRow5Sub') },
    { feature: t('comparisonRow6'), us: 'yes', them: 'no', usSub: t('comparisonRow6Sub') },
    { feature: t('comparisonRow7'), us: 'yes', them: 'partly', usSub: t('comparisonRow7UsSub'), themSub: t('comparisonRow7ThemSub') },
  ];

  return (
    <section style={{ background: '#F8FAFF', padding: '80px 0' }}>
      <div style={{ maxWidth: 700, margin: '0 auto', padding: '0 16px' }}>
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          style={{ textAlign: 'center', marginBottom: 32 }}
        >
          <h2 className="font-heading" style={{ fontSize: 'clamp(24px,4vw,32px)', fontWeight: 700, color: '#0A1628', margin: '0 0 10px' }}>
            {t('comparisonTitle')}
          </h2>
          <p style={{ fontFamily: 'var(--font-body)', fontSize: 16, color: '#4B5563', margin: 0 }}>
            {t('comparisonSubtitle')}
          </p>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ delay: 0.1 }}
          style={{
            border: '1px solid rgba(30,64,175,0.12)',
            borderRadius: 16,
            overflow: 'hidden',
            boxShadow: '0 4px 16px rgba(10,22,40,0.06)',
          }}
        >
          {/* Header row */}
          <div style={{ display: 'grid', gridTemplateColumns: 'minmax(140px,1fr) 90px 90px' }}>
            <div style={{ padding: '12px 20px', background: '#F3F4F6' }} />
            <div style={{
              padding: '12px 8px', background: '#0A1628',
              textAlign: 'center',
              fontFamily: 'var(--font-body)', fontSize: 13, fontWeight: 600, color: 'white',
            }}>
              VedicMindAI
            </div>
            <div style={{
              padding: '12px 8px', background: '#F3F4F6',
              textAlign: 'center',
              fontFamily: 'var(--font-body)', fontSize: 13, fontWeight: 600, color: '#4B5563',
            }}>
              {t('comparisonThemHeader')}
            </div>
          </div>

          {/* Data rows */}
          {rows.map((row, i) => (
            <div
              key={i}
              style={{
                display: 'grid',
                gridTemplateColumns: 'minmax(140px,1fr) 90px 90px',
                background: i % 2 === 0 ? 'white' : '#F8FAFF',
                borderTop: '1px solid rgba(30,64,175,0.07)',
              }}
            >
              {/* Feature name */}
              <div style={{ padding: '14px 20px', fontFamily: 'var(--font-body)', fontSize: 'clamp(12px,2vw,14px)', color: '#0A1628', display: 'flex', alignItems: 'center' }}>
                {row.feature}
              </div>

              {/* VedicMind col */}
              <div style={{ padding: '14px 8px', textAlign: 'center', display: 'flex', flexDirection: 'column', alignItems: 'center', justifyContent: 'center', gap: 2 }}>
                <Mark kind={row.us} />
                {row.usSub && (
                  <span style={{ fontFamily: 'var(--font-body)', fontSize: 11, color: '#10B981', fontWeight: 600 }}>
                    {row.usSub}
                  </span>
                )}
              </div>

              {/* Others col */}
              <div style={{ padding: '14px 8px', textAlign: 'center', display: 'flex', flexDirection: 'column', alignItems: 'center', justifyContent: 'center', gap: 2 }}>
                <Mark kind={row.them} />
                {row.themSub && (
                  <span style={{ fontFamily: 'var(--font-body)', fontSize: 11, color: '#9CA3AF', fontWeight: 600 }}>
                    {row.themSub}
                  </span>
                )}
              </div>
            </div>
          ))}
        </motion.div>
      </div>
    </section>
  );
}