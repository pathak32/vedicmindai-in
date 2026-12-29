import React, { useState } from 'react';
import { useCanonical } from '@/lib/useCanonical';
import { useNavigate, useLocation, Link } from 'react-router-dom';
import { track } from '@/lib/track';
import { motion } from 'framer-motion';
import { getSupabase } from '@/lib/supabaseClient';
import DashboardNavbar from '@/components/dashboard/DashboardNavbar';
import { useVedicAuth } from '@/lib/VedicAuthContext';
import { toast } from 'sonner';
import { useLanguage } from '@/lib/LanguageContext';
import { currentScreenlessMonth, screenlessPdfUrl, SCREENLESS_CLASSES } from '@/lib/screenless';

const glass = {
  background: 'rgba(255,255,255,0.75)',
  backdropFilter: 'blur(20px)',
  WebkitBackdropFilter: 'blur(20px)',
  border: '1px solid rgba(30,64,175,0.15)',
  boxShadow: '0 8px 32px rgba(10,22,40,0.08)',
  borderRadius: 16,
};

const PAPERS = 5;
const PER_PAPER = 7;

function ClassCard({ cls, onSelect, selected }) {
  return (
    <button
      onClick={() => onSelect(cls.id)}
      style={{
        ...glass,
        padding: '18px 16px',
        textAlign: 'left',
        cursor: 'pointer',
        border: selected ? '2px solid #3B82F6' : '1px solid rgba(30,64,175,0.15)',
        width: '100%',
      }}
    >
      <div style={{ fontFamily: 'var(--font-heading)', fontSize: 18, fontWeight: 700, color: '#0A1628', marginBottom: 4 }}>
        {cls.label}
      </div>
      <div style={{ fontFamily: 'var(--font-body)', fontSize: 12, color: '#6B7280', lineHeight: 1.4 }}>
        {cls.tagline}
      </div>
    </button>
  );
}

function ScoreSubmitForm({ classId, onClassChange, classes, month, t }) {
  const { user } = useVedicAuth();
  const [papers, setPapers] = useState(Array(PAPERS).fill(''));
  const [loading, setLoading] = useState(false);

  const filled = papers.filter(p => p !== '');
  const score = filled.reduce((sum, p) => sum + Number(p), 0);
  const total = filled.length * PER_PAPER;

  const setPaper = (i, value) => {
    const clean = value.replace(/\D/g, '').slice(0, 1);
    setPapers(prev => prev.map((p, j) => (j === i ? clean : p)));
  };

  const handleSubmit = async () => {
    if (filled.length === 0 || filled.some(p => Number(p) > PER_PAPER)) {
      toast.error(t('slErrValidScore'));
      return;
    }
    setLoading(true);
    try {
      const supabase = await getSupabase();
      const { error } = await supabase.from('screenless_submissions').insert({
        user_id: user?.id || null,
        class_id: classId,
        month_label: month.label,
        score,
        total,
        submitted_at: new Date().toISOString(),
        status: 'pending_review',
      });
      if (error) throw error;
      toast.success(t('slSuccessMsg'));
      setPapers(Array(PAPERS).fill(''));
    } catch (err) {
      console.error('Screenless submission error:', err.message);
      toast.error(t('slErrGeneric'));
    } finally {
      setLoading(false);
    }
  };

  const inputStyle = {
    height: 44, width: '100%', padding: '0 14px', borderRadius: 10,
    border: '1.5px solid rgba(30,64,175,0.2)', fontSize: 15, outline: 'none',
    fontFamily: 'var(--font-body)', color: '#0A1628', background: 'white', boxSizing: 'border-box',
  };
  const labelStyle = { display: 'block', fontSize: 12, fontWeight: 600, color: '#374151', marginBottom: 4 };

  return (
    <div style={{ ...glass, padding: 24 }}>
      <h3 style={{ fontFamily: 'var(--font-heading)', fontSize: 18, fontWeight: 700, color: '#0A1628', marginBottom: 6 }}>
        {t('slSubmitScoreTitle')}
      </h3>
      <p style={{ fontFamily: 'var(--font-body)', fontSize: 13, color: '#6B7280', marginBottom: 18, lineHeight: 1.5 }}>
        {t('slSubmitScoreDesc')}
      </p>

      <div style={{ marginBottom: 14 }}>
        <label style={labelStyle}>{t('slClassLabel')}</label>
        <select value={classId} onChange={e => onClassChange(e.target.value)} style={{ ...inputStyle, appearance: 'none', cursor: 'pointer' }}>
          {classes.map(c => <option key={c.id} value={c.id}>{c.label}</option>)}
        </select>
      </div>

      <label style={labelStyle}>{t('slPapersLabel')}</label>
      <div style={{ display: 'grid', gridTemplateColumns: `repeat(${PAPERS}, 1fr)`, gap: 8, marginBottom: 8 }}>
        {papers.map((p, i) => (
          <div key={i} style={{ textAlign: 'center' }}>
            <div style={{ fontSize: 11, color: '#6B7280', marginBottom: 4, fontFamily: 'var(--font-body)' }}>
              {t('slPaperShort')} {i + 1}
            </div>
            <input
              inputMode="numeric"
              aria-label={`${t('slPaperShort')} ${i + 1}`}
              value={p}
              onChange={e => setPaper(i, e.target.value)}
              placeholder={`/${PER_PAPER}`}
              style={{ ...inputStyle, padding: 0, textAlign: 'center' }}
            />
          </div>
        ))}
      </div>
      <p style={{ fontFamily: 'var(--font-body)', fontSize: 13, color: '#374151', marginBottom: 18 }}>
        {t('slTotalLabel')}: <strong>{score} / {total || PAPERS * PER_PAPER}</strong>
      </p>

      <button
        onClick={handleSubmit}
        disabled={loading}
        style={{
          width: '100%', height: 46, background: loading ? '#6B7280' : '#0A1628',
          color: 'white', border: 'none', borderRadius: 12, fontSize: 15, fontWeight: 700,
          cursor: loading ? 'not-allowed' : 'pointer', fontFamily: 'var(--font-body)',
        }}
      >
        {loading ? t('slSubmitting') : t('slSubmitBtn')}
      </button>
    </div>
  );
}

export default function ScreenlessLearningPage() {
  useCanonical('/screenless');
  const navigate = useNavigate();
  const location = useLocation();
  const { t } = useLanguage();
  const { user } = useVedicAuth();
  const month = currentScreenlessMonth();
  // A link like /screenless?class=9 opens with that class picked.
  const classFromLink = new URLSearchParams(location.search).get('class');
  const [selectedClass, setSelectedClass] = useState(
    SCREENLESS_CLASSES.includes(classFromLink) ? classFromLink : '8',
  );

  const CLASSES = [
    { id: '6',  label: `${t('authClassWord')} 6`,  tagline: t('slClass6Tagline') },
    { id: '7',  label: `${t('authClassWord')} 7`,  tagline: t('slClass7Tagline') },
    { id: '8',  label: `${t('authClassWord')} 8`,  tagline: t('slClass8Tagline') },
    { id: '9',  label: `${t('authClassWord')} 9`,  tagline: t('slClass9Tagline') },
    { id: '10', label: `${t('authClassWord')} 10`, tagline: t('slClass10Tagline') },
  ];

  const pdfUrl = screenlessPdfUrl(selectedClass, month);

  return (
    <div style={{ minHeight: '100vh', background: '#F0F4FF' }}>
      <DashboardNavbar />
      <main style={{ maxWidth: 1000, margin: '0 auto', padding: '40px 16px 80px' }}>

        {user && (
        <button
          onClick={() => navigate('/dashboard')}
          style={{
            display: 'inline-flex', alignItems: 'center', gap: 6,
            background: 'none', border: 'none', cursor: 'pointer',
            color: '#1E40AF', fontFamily: 'var(--font-body)',
            fontSize: 14, fontWeight: 500, padding: '8px 0',
            marginBottom: 16, minHeight: 44,
          }}
        >
          {t('slBackToDashboard')}
        </button>
        )}

        {/* Hero */}
        <div style={{ textAlign: 'center', marginBottom: 32 }}>
          <span style={{ fontSize: 40, display: 'block', marginBottom: 8 }}>📝</span>
          <h1 className="font-heading" style={{ fontSize: 'clamp(26px,5vw,34px)', fontWeight: 700, color: '#0A1628', marginBottom: 8 }}>
            {t('slHeroTitle')}
          </h1>
          <p style={{ fontFamily: 'var(--font-body)', fontSize: 15, color: '#4B5563', margin: 0 }}>
            {t('slHeroSubtitle')}
          </p>
          <div style={{
            display: 'inline-flex', alignItems: 'center', gap: 8, marginTop: 14,
            background: '#ECFDF5', border: '1px solid #A7F3D0', borderRadius: 99,
            padding: '6px 16px', fontFamily: 'var(--font-body)', fontSize: 13, fontWeight: 600, color: '#065F46',
          }}>
            {t('slHeroBadge')}
          </div>
        </div>

        {/* Class selector */}
        <h3 style={{ fontFamily: 'var(--font-heading)', fontSize: 16, fontWeight: 700, color: '#0A1628', marginBottom: 12 }}>
          {t('slChooseClass')}
        </h3>
        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(150px, 1fr))', gap: 10, marginBottom: 28 }}>
          {CLASSES.map(c => (
            <ClassCard key={c.id} cls={c} selected={selectedClass === c.id} onSelect={setSelectedClass} />
          ))}
        </div>

        {/* Selected class detail + download */}
        <div style={{ ...glass, padding: 28, marginBottom: 28, textAlign: 'center' }}>
          <div style={{
            display: 'inline-block', background: '#DBEAFE', color: '#1E40AF',
            borderRadius: 99, padding: '4px 14px', fontSize: 12, fontWeight: 700,
            fontFamily: 'var(--font-body)', marginBottom: 10,
          }}>
            {month.label} {t('slMonthSet')}
          </div>
          <h2 style={{ fontFamily: 'var(--font-heading)', fontSize: 22, fontWeight: 700, color: '#0A1628', marginBottom: 6 }}>
            {CLASSES.find(c => c.id === selectedClass)?.label} {t('slMockTestBooklet')}
          </h2>
          <p style={{ fontFamily: 'var(--font-body)', fontSize: 14, color: '#6B7280', marginBottom: 20, maxWidth: 480, marginLeft: 'auto', marginRight: 'auto' }}>
            {CLASSES.find(c => c.id === selectedClass)?.tagline}
          </p>

          <div style={{ display: 'flex', justifyContent: 'center', gap: '12px 24px', flexWrap: 'wrap', marginBottom: 22 }}>
            {[
              { icon: '📄', text: t('slStat1') },
              { icon: '🧮', text: t('slStat2') },
              { icon: '⏱️', text: t('slStat3') },
              { icon: '🎁', text: t('slStat4') },
            ].map(item => (
              <div key={item.text} style={{ display: 'flex', alignItems: 'center', gap: 6 }}>
                <span style={{ fontSize: 16 }}>{item.icon}</span>
                <span style={{ fontFamily: 'var(--font-body)', fontSize: 13, color: '#4B5563', fontWeight: 500 }}>{item.text}</span>
              </div>
            ))}
          </div>

          <motion.a
            key={pdfUrl}
            href={pdfUrl}
            download
            initial={{ opacity: 0, y: 6 }}
            animate={{ opacity: 1, y: 0 }}
            style={{
              display: 'inline-flex', alignItems: 'center', gap: 8,
              background: '#0A1628', color: 'white', textDecoration: 'none',
              borderRadius: 12, padding: '14px 32px', fontFamily: 'var(--font-body)',
              fontSize: 15, fontWeight: 700, minHeight: 48,
            }}
          >
            {t('slDownloadBtn')} {CLASSES.find(c => c.id === selectedClass)?.label} {t('slDownloadBtnSuffix')}
          </motion.a>

          {/* The free mock tests stay free; the ₹49 parents' booklet is the fuller pack */}
          <div style={{ background: '#FFF4EA', border: '1px solid #F6C9A1', borderRadius: 14, padding: '14px 16px', marginTop: 22, textAlign: 'left', maxWidth: 520, marginLeft: 'auto', marginRight: 'auto' }}>
            <div style={{ fontFamily: 'var(--font-heading)', fontWeight: 700, color: '#0A1628', marginBottom: 4 }}>{t('slBookletTitle')}</div>
            <div style={{ fontFamily: 'var(--font-body)', fontSize: 14, color: '#4B5563', marginBottom: 10, lineHeight: 1.5 }}>{t('slBookletText')}</div>
            <Link
              to={`/booklet?class=${selectedClass}&from=screenless`}
              onClick={() => track('booklet_upsell_click', { child_class: selectedClass, from: 'screenless' })}
              style={{ display: 'inline-block', background: '#E8751A', color: 'white', borderRadius: 10, padding: '10px 16px', fontFamily: 'var(--font-body)', fontWeight: 700, fontSize: 14, textDecoration: 'none' }}
            >
              {t('slBookletBtn')}
            </Link>
          </div>
        </div>

        {/* Score submission */}
        <ScoreSubmitForm classId={selectedClass} onClassChange={setSelectedClass} classes={CLASSES} month={month} t={t} />

        {/* Footer note */}
        <p style={{ textAlign: 'center', fontFamily: 'var(--font-body)', fontSize: 12, color: '#9CA3AF', marginTop: 24 }}>
          {t('slFooterNote')}
        </p>

      </main>
    </div>
  );
}
