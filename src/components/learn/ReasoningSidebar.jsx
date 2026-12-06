import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import { Lock, CheckCircle2, Sprout, Layers3, Flame, Crown, ChevronDown, ChevronRight, X } from 'lucide-react';
import { useLanguage } from '@/lib/LanguageContext';
import { RA_LEVEL1_CHAPTERS } from '@/data/reasoningAptitudeLevel1Content';
import { RA_LEVEL2_CHAPTERS } from '@/data/reasoningAptitudeLevel2Content';
import { RA_LEVEL3_CHAPTERS } from '@/data/reasoningAptitudeLevel3Content';
import { RA_LEVEL4_CHAPTERS } from '@/data/reasoningAptitudeLevel4Content';
import { getReasoningScores, isReasoningChapterUnlocked, isLevel2Unlocked, isLevel2ChapterUnlocked, isLevel3Unlocked, isLevel3ChapterUnlocked, isLevel4Unlocked, isLevel4ChapterUnlocked, REASONING_PASS_THRESHOLD } from '@/lib/reasoningProgress';
import { isReasoningChapterFreeAccess, getUserPlan } from '@/lib/planEngine';

const tr = (field, language) => field?.[language] ?? field?.en ?? '';

export default function ReasoningSidebar({ activeChapterId, onClose, showClose }) {
  const { language } = useLanguage();
  const [collapsed, setCollapsed] = useState({});
  const toggle = (id) => setCollapsed((p) => ({ ...p, [id]: !p[id] }));

  const l1Chapters = [...RA_LEVEL1_CHAPTERS].sort((a, b) => a.order - b.order);
  const l1Ids = l1Chapters.map((c) => c.id);
  const l2Chapters = [...RA_LEVEL2_CHAPTERS].sort((a, b) => a.order - b.order);
  const l2Ids = l2Chapters.map((c) => c.id);
  const l3Chapters = [...RA_LEVEL3_CHAPTERS].sort((a, b) => a.order - b.order);
  const l3Ids = l3Chapters.map((c) => c.id);
  const l4Chapters = [...RA_LEVEL4_CHAPTERS].sort((a, b) => a.order - b.order);
  const l4Ids = l4Chapters.map((c) => c.id);

  const scores = getReasoningScores();
  const l2Unlocked = isLevel2Unlocked(l1Ids);
  const l3Unlocked = isLevel3Unlocked(l2Ids);
  const l4Unlocked = isLevel4Unlocked(l3Ids);
  const plan = getUserPlan();

  function renderChapterList(chapters, ids, level = 1) {
    return chapters.map((c) => {
      const isActive = activeChapterId === c.id;
      const isDone = (scores[c.id] ?? 0) >= REASONING_PASS_THRESHOLD;
      const progressionUnlocked = level === 4
        ? isLevel4ChapterUnlocked(c.id, ids, l3Ids)
        : level === 3
        ? isLevel3ChapterUnlocked(c.id, ids, l2Ids)
        : level === 2
          ? isLevel2ChapterUnlocked(c.id, ids, l1Ids)
          : isReasoningChapterUnlocked(c.id, ids);
      // Free-plan users: only the one designated free chapter counts as
      // unlocked, regardless of progression. Basic+ users use the existing
      // progression check unchanged.
      const unlocked = plan === 'free' ? isReasoningChapterFreeAccess(c.id) : progressionUnlocked;

      const rowStyle = {
        display: 'flex', alignItems: 'center', gap: 8, height: 40, padding: '0 12px',
        borderRadius: 8, textDecoration: 'none', marginBottom: 2,
        background: isActive ? 'rgba(167,139,250,0.18)' : 'transparent',
        opacity: unlocked ? 1 : 0.45,
      };
      const inner = (
        <>
          {isDone ? (
            <CheckCircle2 size={14} color="#34D399" style={{ flexShrink: 0 }} />
          ) : unlocked ? (
            <span style={{ fontSize: 12, color: isActive ? '#C4B5FD' : '#8B85AD', flexShrink: 0, width: 14, textAlign: 'center' }}>{c.order}</span>
          ) : (
            <Lock size={12} color="#6B6590" style={{ flexShrink: 0 }} />
          )}
          <span style={{
            flex: 1, fontSize: 13, fontFamily: 'var(--font-body)',
            fontWeight: isActive ? 600 : 400,
            color: isActive ? '#F5F3FF' : unlocked ? '#B8B2D6' : '#6B6590',
            overflow: 'hidden', textOverflow: 'ellipsis', whiteSpace: 'nowrap',
          }}>
            {tr(c.title, language)}
          </span>
          {isDone && (
            <span style={{ fontSize: 10, color: '#34D399', fontFamily: 'var(--font-body)', flexShrink: 0 }}>{scores[c.id]}%</span>
          )}
        </>
      );
      if (!unlocked) {
        return <div key={c.id} style={{ ...rowStyle, cursor: 'not-allowed' }}>{inner}</div>;
      }
      return (
        <Link key={c.id} to={`/reasoning/${c.id}`} onClick={onClose} style={rowStyle}>
          {inner}
        </Link>
      );
    });
  }

  return (
    <div style={{ padding: 16, height: '100%', display: 'flex', flexDirection: 'column' }}>
      <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', paddingBottom: 12, borderBottom: '1px solid rgba(255,255,255,0.1)', marginBottom: 12 }}>
        <span style={{ fontFamily: 'var(--font-body)', fontWeight: 700, fontSize: 16, color: '#F5F3FF' }}>
          🧭 {language === 'hi' ? 'पाठ्यक्रम' : 'Curriculum'}
        </span>
        {showClose && (
          <button onClick={onClose} style={{ background: 'none', border: 'none', cursor: 'pointer', padding: 4 }}>
            <X size={20} color="#A5A0C4" />
          </button>
        )}
      </div>

      <div style={{ flex: 1, overflowY: 'auto' }}>

        {/* ── Level 1: Beginner ── */}
        <div style={{ marginBottom: 8 }}>
          <button onClick={() => toggle('beginner')} style={{ width: '100%', display: 'flex', alignItems: 'center', gap: 8, padding: '10px 8px', borderRadius: 10, border: 'none', cursor: 'pointer', background: 'transparent', textAlign: 'left' }}>
            <Sprout size={16} color="#A78BFA" />
            <span style={{ flex: 1, fontFamily: 'var(--font-body)', fontWeight: 600, fontSize: 14, color: '#F5F3FF' }}>
              {language === 'hi' ? 'शुरुआती (स्तर 1)' : 'Beginner (Level 1)'}
            </span>
            <span style={{ fontSize: 11, color: '#8B85AD', fontFamily: 'var(--font-body)', marginRight: 4 }}>
              {l1Chapters.filter((c) => (scores[c.id] ?? 0) >= REASONING_PASS_THRESHOLD).length}/{l1Chapters.length}
            </span>
            {collapsed.beginner ? <ChevronRight size={14} color="#8B85AD" /> : <ChevronDown size={14} color="#8B85AD" />}
          </button>
          {!collapsed.beginner && (
            <div style={{ paddingLeft: 4 }}>
              {renderChapterList(l1Chapters, l1Ids, 1)}
            </div>
          )}
        </div>

        {/* ── Level 2: Intermediate ── */}
        <div style={{ marginBottom: 8 }}>
          <button onClick={() => toggle('intermediate')} style={{ width: '100%', display: 'flex', alignItems: 'center', gap: 8, padding: '10px 8px', borderRadius: 10, border: 'none', cursor: 'pointer', background: 'transparent', textAlign: 'left' }}>
            <Layers3 size={16} color={l2Unlocked ? '#A78BFA' : '#6B6590'} />
            <span style={{ flex: 1, fontFamily: 'var(--font-body)', fontWeight: 600, fontSize: 14, color: l2Unlocked ? '#F5F3FF' : '#8B85AD' }}>
              {language === 'hi' ? 'मध्यम (स्तर 2)' : 'Intermediate (Level 2)'}
            </span>
            {!l2Unlocked && <Lock size={11} color="#6B6590" />}
            {l2Unlocked && (
              <span style={{ fontSize: 11, color: '#8B85AD', fontFamily: 'var(--font-body)', marginRight: 4 }}>
                {l2Chapters.filter((c) => (scores[c.id] ?? 0) >= REASONING_PASS_THRESHOLD).length}/{l2Chapters.length}
              </span>
            )}
            {collapsed.intermediate ? <ChevronRight size={14} color="#8B85AD" /> : <ChevronDown size={14} color="#8B85AD" />}
          </button>
          {!collapsed.intermediate && (
            <div style={{ paddingLeft: 4 }}>
              {l2Unlocked ? (
                renderChapterList(l2Chapters, l2Ids, 2)
              ) : (
                <div style={{ padding: '8px 12px' }}>
                  <p style={{ fontSize: 12, color: '#6B6590', fontFamily: 'var(--font-body)', margin: 0 }}>
                    {language === 'hi'
                      ? '🔒 सभी स्तर 1 अध्याय पूरे करने पर अनलॉक होगा'
                      : '🔒 Complete all Level 1 chapters to unlock'}
                  </p>
                  <div style={{ marginTop: 8 }}>
                    {l2Chapters.map((c, i) => (
                      <div key={c.id} style={{ fontSize: 12, color: '#6B6590', fontFamily: 'var(--font-body)', padding: '3px 0', display: 'flex', alignItems: 'center', gap: 6 }}>
                        <Lock size={10} color="#6B6590" />
                        {tr(c.title, language)}
                      </div>
                    ))}
                  </div>
                </div>
              )}
            </div>
          )}
        </div>

        {/* ── Level 3: Real Depth ── */}
        <div style={{ marginBottom: 8 }}>
          <button onClick={() => toggle('advanced')} style={{ width: '100%', display: 'flex', alignItems: 'center', gap: 8, padding: '10px 8px', borderRadius: 10, border: 'none', cursor: 'pointer', background: 'transparent', textAlign: 'left' }}>
            <Flame size={16} color={l3Unlocked ? '#A78BFA' : '#6B6590'} />
            <span style={{ flex: 1, fontFamily: 'var(--font-body)', fontWeight: 600, fontSize: 14, color: l3Unlocked ? '#F5F3FF' : '#8B85AD' }}>
              {language === 'hi' ? 'उन्नत (स्तर 3)' : 'Advanced (Level 3)'}
            </span>
            {!l3Unlocked && <Lock size={11} color="#6B6590" />}
            {l3Unlocked && (
              <span style={{ fontSize: 11, color: '#8B85AD', fontFamily: 'var(--font-body)', marginRight: 4 }}>
                {l3Chapters.filter((c) => (scores[c.id] ?? 0) >= REASONING_PASS_THRESHOLD).length}/{l3Chapters.length}
              </span>
            )}
            {collapsed.advanced ? <ChevronRight size={14} color="#8B85AD" /> : <ChevronDown size={14} color="#8B85AD" />}
          </button>
          {!collapsed.advanced && (
            <div style={{ paddingLeft: 4 }}>
              {l3Unlocked ? (
                renderChapterList(l3Chapters, l3Ids, 3)
              ) : (
                <div style={{ padding: '8px 12px' }}>
                  <p style={{ fontSize: 12, color: '#6B6590', fontFamily: 'var(--font-body)', margin: 0 }}>
                    {language === 'hi'
                      ? '🔒 सभी स्तर 2 अध्याय पूरे करने पर अनलॉक होगा'
                      : '🔒 Complete all Level 2 chapters to unlock'}
                  </p>
                  <div style={{ marginTop: 8 }}>
                    {l3Chapters.map((c) => (
                      <div key={c.id} style={{ fontSize: 12, color: '#6B6590', fontFamily: 'var(--font-body)', padding: '3px 0', display: 'flex', alignItems: 'center', gap: 6 }}>
                        <Lock size={10} color="#6B6590" />
                        {tr(c.title, language)}
                      </div>
                    ))}
                  </div>
                </div>
              )}
            </div>
          )}
        </div>

        {/* ── Level 4: Competitive Mastery ── */}
        <div style={{ marginBottom: 8 }}>
          <button onClick={() => toggle('master')} style={{ width: '100%', display: 'flex', alignItems: 'center', gap: 8, padding: '10px 8px', borderRadius: 10, border: 'none', cursor: 'pointer', background: 'transparent', textAlign: 'left' }}>
            <Crown size={16} color={l4Unlocked ? '#A78BFA' : '#6B6590'} />
            <span style={{ flex: 1, fontFamily: 'var(--font-body)', fontWeight: 600, fontSize: 14, color: l4Unlocked ? '#F5F3FF' : '#8B85AD' }}>
              {language === 'hi' ? 'मास्टर (स्तर 4)' : 'Master (Level 4)'}
            </span>
            {!l4Unlocked && <Lock size={11} color="#6B6590" />}
            {l4Unlocked && (
              <span style={{ fontSize: 11, color: '#8B85AD', fontFamily: 'var(--font-body)', marginRight: 4 }}>
                {l4Chapters.filter((c) => (scores[c.id] ?? 0) >= REASONING_PASS_THRESHOLD).length}/{l4Chapters.length}
              </span>
            )}
            {collapsed.master ? <ChevronRight size={14} color="#8B85AD" /> : <ChevronDown size={14} color="#8B85AD" />}
          </button>
          {!collapsed.master && (
            <div style={{ paddingLeft: 4 }}>
              {l4Unlocked ? (
                renderChapterList(l4Chapters, l4Ids, 4)
              ) : (
                <div style={{ padding: '8px 12px' }}>
                  <p style={{ fontSize: 12, color: '#6B6590', fontFamily: 'var(--font-body)', margin: 0 }}>
                    {language === 'hi'
                      ? '🔒 सभी स्तर 3 अध्याय पूरे करने पर अनलॉक होगा'
                      : '🔒 Complete all Level 3 chapters to unlock'}
                  </p>
                  <div style={{ marginTop: 8 }}>
                    {l4Chapters.map((c) => (
                      <div key={c.id} style={{ fontSize: 12, color: '#6B6590', fontFamily: 'var(--font-body)', padding: '3px 0', display: 'flex', alignItems: 'center', gap: 6 }}>
                        <Lock size={10} color="#6B6590" />
                        {tr(c.title, language)}
                      </div>
                    ))}
                  </div>
                </div>
              )}
            </div>
          )}
        </div>

      </div>
    </div>
  );
}
