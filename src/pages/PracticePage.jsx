import React, { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { useVedicAuth } from '@/lib/VedicAuthContext';
import { motion } from 'framer-motion';
import DashboardNavbar from '@/components/dashboard/DashboardNavbar';
import ModeSelector from '@/components/practice/ModeSelector';
import SpeedDrill from '@/components/practice/SpeedDrill';
import TopicPractice from '@/components/practice/TopicPractice';
import ChallengeMode from '@/components/practice/ChallengeMode';
import { useLanguage } from '@/lib/LanguageContext';

export default function PracticePage() {
  const navigate = useNavigate();
  const { user, loading } = useVedicAuth();
  const { t } = useLanguage();
  const [mode, setMode] = useState(null); // null | 'speed' | 'topic' | 'challenge'
  const [selectedTopic, setSelectedTopic] = useState('ekadhikena');

  useEffect(() => {
    if (!loading && !user) { navigate('/auth'); return; }
  }, []);

  return (
    <div style={{ minHeight: '100vh', background: '#F0F4FF', paddingTop: 'env(safe-area-inset-top, 0px)', paddingBottom: 'env(safe-area-inset-bottom, 0px)' }}>
      <DashboardNavbar />
      <main style={{ maxWidth: 900, margin: '0 auto', padding: '24px 16px 80px' }}>
        <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.3 }}>
          {!mode && (
            <>
              <h1 className="font-heading" style={{ fontSize: 'clamp(24px,5vw,32px)', fontWeight: 700, color: '#0A1628', marginBottom: 8 }}>
                {t('practiceArenaTitle')}
              </h1>
              <p style={{ fontSize: 16, color: '#4B5563', fontFamily: 'var(--font-body)', marginBottom: 32 }}>
                {t('practiceArenaSubtitle')}
              </p>
              <ModeSelector
                selectedTopic={selectedTopic}
                onTopicChange={setSelectedTopic}
                onStart={(m) => setMode(m)}
              />
              <button
                type="button"
                onClick={() => navigate('/games')}
                style={{ marginTop: 20, width: '100%', display: 'flex', alignItems: 'center', gap: 14, textAlign: 'left', background: 'white', border: '1px solid #E5E7EB', borderRadius: 16, padding: 16, cursor: 'pointer', fontFamily: 'var(--font-body)' }}
              >
                <span style={{ fontSize: 32 }}>🎮</span>
                <span style={{ flex: 1 }}>
                  <span style={{ display: 'block', fontSize: 16, fontWeight: 700, color: '#0A1628' }}>Brain Games</span>
                  <span style={{ display: 'block', fontSize: 13, color: '#4B5563', marginTop: 2 }}>Daily Vedic Puzzle, Speed Round, Sudoku, Memory Match and the Brain Skills Check</span>
                </span>
                <span style={{ fontSize: 14, fontWeight: 700, color: '#3B82F6' }}>Play →</span>
              </button>
            </>
          )}
          {mode === 'speed' && (
            <SpeedDrill onExit={() => setMode(null)} />
          )}
          {mode === 'topic' && (
            <TopicPractice topic={selectedTopic} onExit={() => setMode(null)} onChangeTopic={() => setMode(null)} />
          )}
          {mode === 'challenge' && (
            <ChallengeMode onExit={() => setMode(null)} />
          )}
        </motion.div>
      </main>
    </div>
  );
}