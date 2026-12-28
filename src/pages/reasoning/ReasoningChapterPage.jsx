import React, { useState, useEffect } from 'react';
import { useParams, useNavigate, Link } from 'react-router-dom';
import { Menu, ArrowLeft, Lock } from 'lucide-react';
import DashboardNavbar from '@/components/dashboard/DashboardNavbar';
import LearnPillarSwitcher from '@/components/learn/LearnPillarSwitcher';
import ReasoningSidebar from '@/components/learn/ReasoningSidebar';
import { useLanguage } from '@/lib/LanguageContext';
import { tx, optKey, optLabel } from '@/lib/bilingual';
import { getQuestionsByChapter, RA_LEVEL1_QUESTIONS } from '@/data/reasoningAptitudeLevel1';
import { buildAptitudeLessons, getLessonBests, saveLessonResult } from '@/lib/aptitudeLessons';
import { RA_LEVEL1_CHAPTERS, getChapterContent } from '@/data/reasoningAptitudeLevel1Content';
import { getLevel2QuestionsByChapter, RA_LEVEL2_QUESTIONS } from '@/data/reasoningAptitudeLevel2';
import { RA_LEVEL2_CHAPTERS, getLevel2ChapterContent } from '@/data/reasoningAptitudeLevel2Content';
import { getLevel3QuestionsByChapter, RA_LEVEL3_QUESTIONS } from '@/data/reasoningAptitudeLevel3';
import { RA_LEVEL3_CHAPTERS, getLevel3ChapterContent } from '@/data/reasoningAptitudeLevel3Content';
import { getLevel4QuestionsByChapter, RA_LEVEL4_QUESTIONS } from '@/data/reasoningAptitudeLevel4';
import { RA_LEVEL4_CHAPTERS, getLevel4ChapterContent } from '@/data/reasoningAptitudeLevel4Content';
import {
  StepBox, ExampleCard, SectionTitle, OriginBox, WhyItWorksBox, CommonMistakeBox, RealWorldBox,
} from '@/components/learn/ConceptTab';
import { saveReasoningChapterResult, isReasoningChapterUnlocked, isLevel2ChapterUnlocked, isLevel3ChapterUnlocked, isLevel4ChapterUnlocked, getReasoningScores, REASONING_PASS_THRESHOLD, reconcileReasoningFromServer } from '@/lib/reasoningProgress';
import { awardPoints, recalculateMonthlyStatus, POINTS } from '@/lib/knowledgePoints';
import { useVedicAuth } from '@/lib/VedicAuthContext';
import { pickQuizQuestions } from '@/lib/quizQuestionPicker';
import { WinSharePanel, WinSharePopup } from '@/components/share/WinShare';
import { chapterWin } from '@/lib/share/winShare';

const tr = (field, language) => field?.[language] ?? field?.en ?? '';

export default function ReasoningChapterPage() {
  const { chapterId: paramChapterId } = useParams();
  const navigate = useNavigate();
  const { language } = useLanguage();
  const { user } = useVedicAuth();
  const [sidebarOpen, setSidebarOpen] = useState(false);
  const [tab, setTab] = useState('concept');
  const [qIndex, setQIndex] = useState(0);
  const [selected, setSelected] = useState(null);
  const [score, setScore] = useState(0);
  const [finalScore, setFinalScore] = useState(null); // set once on last answer, avoids async state race
  const [, forceRerenderAfterSync] = useState(0);
  // Fixes the exact bug Hitesh hit: server (Supabase) had his real 10/10
  // completion the whole time, but a fresh browser session's localStorage
  // never gets told that — every unlock check below reads localStorage only.
  // Pull server progress down and merge it in before rendering lock states.
  useEffect(() => {
    if (!user?.id) return;
    reconcileReasoningFromServer(user.id).then((changed) => {
      if (changed) forceRerenderAfterSync((n) => n + 1);
    });
  }, [user?.id]);

  const sortedL1 = [...RA_LEVEL1_CHAPTERS].sort((a, b) => a.order - b.order);
  const l1Ids = sortedL1.map((c) => c.id);
  const sortedL2 = [...RA_LEVEL2_CHAPTERS].sort((a, b) => a.order - b.order);
  const l2Ids = sortedL2.map((c) => c.id);
  const sortedL3 = [...RA_LEVEL3_CHAPTERS].sort((a, b) => a.order - b.order);
  const l3Ids = sortedL3.map((c) => c.id);
  const sortedL4 = [...RA_LEVEL4_CHAPTERS].sort((a, b) => a.order - b.order);
  const l4Ids = sortedL4.map((c) => c.id);
  const allChapters = [...sortedL1, ...sortedL2, ...sortedL3, ...sortedL4];
  const sortedChapters = allChapters; // for backward compat
  const sortedChapterIds = allChapters.map((c) => c.id);

  const isL4Chapter = paramChapterId ? l4Ids.includes(paramChapterId) : false;
  const isL3Chapter = paramChapterId ? l3Ids.includes(paramChapterId) : false;
  const isL2Chapter = paramChapterId ? l2Ids.includes(paramChapterId) : false;
  const level = isL4Chapter ? 4 : isL3Chapter ? 3 : isL2Chapter ? 2 : 1;
  const chapterId = paramChapterId || sortedL1[0].id;
  const chapter = isL4Chapter ? getLevel4ChapterContent(chapterId)
    : isL3Chapter ? getLevel3ChapterContent(chapterId)
    : isL2Chapter ? getLevel2ChapterContent(chapterId) : getChapterContent(chapterId);
  // Fallback pool when a chapter has too few questions to run as lessons.
  const randomPool = (id, lvl) => pickQuizQuestions(
    lvl === 4 ? getLevel4QuestionsByChapter(id) : lvl === 3 ? getLevel3QuestionsByChapter(id) : lvl === 2 ? getLevel2QuestionsByChapter(id) : getQuestionsByChapter(id)
  ).questions;

  // Shuffled ONCE per chapter load, not on every render. The previous
  // version called getQuestionsByChapter() directly in the render body —
  // since that function does a fresh Math.random() shuffle internally,
  // every re-render (which happens after every click: selecting an
  // answer, Next Question) produced a brand-new random order. The
  // question sitting at the current index could silently become a
  // different question between renders, which is exactly what testers
  // were seeing as repeats/skips mid-quiz.
  // Chapters run as lessons of 10, easiest first. The pool is read in file order (not the
  // shuffled getters) so each lesson holds the same questions on every visit.
  const lessonsFor = (id, lvl) => buildAptitudeLessons((lvl === 4 ? RA_LEVEL4_QUESTIONS : lvl === 3 ? RA_LEVEL3_QUESTIONS : lvl === 2 ? RA_LEVEL2_QUESTIONS : RA_LEVEL1_QUESTIONS).filter((x) => x.chapter === id)).lessons;
  const initialLessons = lessonsFor(chapterId, level);
  const [lessons, setLessons] = useState(initialLessons);
  const [lessonIndex, setLessonIndex] = useState(0);
  const [chapterScore, setChapterScore] = useState(null);
  const [, setBestTick] = useState(0);
  const useLessons = lessons.length > 0;
  const [questions, setQuestions] = useState(() =>
    initialLessons.length > 0
      ? initialLessons[0]
      : randomPool(chapterId, level)
  );
  useEffect(() => {
    const built = lessonsFor(chapterId, level);
    setLessons(built);
    setLessonIndex(0);
    setChapterScore(null);
    setQuestions(built.length > 0 ? built[0] : randomPool(chapterId, level));
  }, [chapterId, level]);

  const loadLesson = (idx) => {
    setLessonIndex(idx);
    setQuestions(lessons[idx]);
    setQIndex(0); setSelected(null); setScore(0); setFinalScore(null);
  };

  const chapterIndex = allChapters.findIndex((c) => c.id === chapterId);
  const nextChapter = allChapters[chapterIndex + 1];
  const scores = getReasoningScores();
  const nextChapterUnlocked = nextChapter
    ? (l4Ids.includes(nextChapter.id)
      ? isLevel4ChapterUnlocked(nextChapter.id, l4Ids, l3Ids)
      : l3Ids.includes(nextChapter.id)
        ? isLevel3ChapterUnlocked(nextChapter.id, l3Ids, l2Ids)
        : l2Ids.includes(nextChapter.id)
          ? isLevel2ChapterUnlocked(nextChapter.id, l2Ids, l1Ids)
          : isReasoningChapterUnlocked(nextChapter.id, l1Ids))
    : false;

  const q = questions[qIndex];

  // If someone reaches this chapter directly (URL, back button, etc.)
  // without having unlocked it via the sidebar, bounce them to the last
  // chapter they've actually earned — mirrors how Sutra lessons enforce
  // this, which Reasoning never did until now.
  useEffect(() => {
    const isUnlocked = isL4Chapter
      ? isLevel4ChapterUnlocked(chapterId, l4Ids, l3Ids)
      : isL3Chapter
      ? isLevel3ChapterUnlocked(chapterId, l3Ids, l2Ids)
      : isL2Chapter
        ? isLevel2ChapterUnlocked(chapterId, l2Ids, l1Ids)
        : isReasoningChapterUnlocked(chapterId, l1Ids);
    if (!isUnlocked) {
      navigate(`/reasoning/${sortedL1[0].id}`, { replace: true });
    }
  }, [chapterId]);

  // Score is saved synchronously in handleAnswer on the last question
  // to avoid React async state race (score state lags by 1 update).

  const selectChapter = (id) => {
    navigate(`/reasoning/${id}`);
    setTab('concept');
    setQIndex(0);
    setSelected(null);
    setScore(0);
    setSidebarOpen(false);
  };

  const handleAnswer = (opt) => {
    if (selected) return;
    setSelected(opt);
    const correct = opt === q.answer;
    const newScore = correct ? score + 1 : score;
    if (correct) setScore(newScore);
    // On last question — compute final score synchronously (avoids React async state race)
    if (qIndex === questions.length - 1) {
      const pct = Math.round((newScore / questions.length) * 100);
      setFinalScore(pct);
      // With lessons, the chapter score is the average of the best score in each lesson.
      const chapterPct = useLessons ? saveLessonResult(chapterId, lessonIndex, pct, lessons.length) : pct;
      setChapterScore(chapterPct);
      setBestTick((n) => n + 1);
      const priorBest = getReasoningScores()[chapterId] ?? -1;
      saveReasoningChapterResult(chapterId, chapterPct);
      // Knowledge Points: same idempotent guard as the XP award below it —
      // only award on a genuinely new pass, never on a repeat attempt of an
      // already-passed chapter.
      if (user?.id && chapterPct >= REASONING_PASS_THRESHOLD && priorBest < REASONING_PASS_THRESHOLD) {
        awardPoints(user.id, newScore * POINTS.QUESTION_CORRECT, 'reasoning_lesson_quiz', chapterId);
        awardPoints(user.id, (questions.length - newScore) * POINTS.QUESTION_WRONG, 'reasoning_lesson_quiz', chapterId);
        awardPoints(user.id, POINTS.LESSON_COMPLETE, 'reasoning_lesson_completion', chapterId)
          .then(() => recalculateMonthlyStatus(user.id));
      }
    }
  };

  const nextQuestion = () => {
    setSelected(null);
    setQIndex((i) => Math.min(i + 1, questions.length - 1));
  };

  const restartQuiz = () => {
    setSelected(null);
    setQIndex(0);
    setScore(0);
    setFinalScore(null);
    if (useLessons) { setQuestions(lessons[lessonIndex]); return; }
    setQuestions(randomPool(chapterId, level));
  };

  return (
    <div style={{ minHeight: '100vh', background: '#100B22', display: 'flex', flexDirection: 'column' }}>
      <DashboardNavbar />

      <style>{`
        .ra-grid-bg3 {
          position: absolute; inset: 0; pointer-events: none;
          background-image:
            linear-gradient(rgba(167,139,250,0.05) 1px, transparent 1px),
            linear-gradient(90deg, rgba(167,139,250,0.05) 1px, transparent 1px);
          background-size: 42px 42px;
          mask-image: radial-gradient(ellipse 70% 60% at 30% 0%, black 40%, transparent 90%);
        }
        .reasoning-sidebar-desktop {
          width: 280px; flex-shrink: 0; height: calc(100vh - 64px);
          position: sticky; top: 64px; overflow-y: auto;
          border-right: 1px solid rgba(255,255,255,0.08);
          background: rgba(255,255,255,0.02);
        }
        .reasoning-sidebar-btn { display: none !important; }
        @media (max-width: 768px) {
          .reasoning-sidebar-desktop { display: none !important; }
          .reasoning-sidebar-btn { display: flex !important; }
        }
      `}</style>

      <div style={{ display: 'flex', flex: 1, position: 'relative' }}>
        <div className="reasoning-sidebar-desktop">
          <ReasoningSidebar activeChapterId={chapterId} />
        </div>

        {sidebarOpen && (
          <div style={{ position: 'fixed', inset: 0, zIndex: 200 }}>
            <div onClick={() => setSidebarOpen(false)} style={{ position: 'absolute', inset: 0, background: 'rgba(0,0,0,0.5)' }} />
            <div style={{ position: 'absolute', left: 0, top: 0, bottom: 0, width: 300, background: '#17102E', zIndex: 201 }}>
              <ReasoningSidebar activeChapterId={chapterId} onClose={() => setSidebarOpen(false)} showClose />
            </div>
          </div>
        )}

        <div style={{ flex: 1, position: 'relative', overflow: 'hidden', minWidth: 0 }}>
          <div className="ra-grid-bg3" />
          <div style={{ position: 'relative', maxWidth: 800, margin: '0 auto', padding: '28px 24px 80px' }}>
            <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', marginBottom: 14 }}>
              <Link to="/dashboard" style={{ display: 'inline-flex', alignItems: 'center', gap: 6, color: '#A5A0C4', fontSize: 14, textDecoration: 'none', fontFamily: 'var(--font-body)' }}>
                <ArrowLeft size={15} /> {language === 'hi' ? 'डैशबोर्ड' : 'Dashboard'}
              </Link>
              <button
                className="reasoning-sidebar-btn"
                onClick={() => setSidebarOpen(true)}
                style={{ display: 'none', alignItems: 'center', gap: 6, background: 'rgba(255,255,255,0.06)', border: 'none', borderRadius: 10, padding: '8px 14px', color: '#B8B2D6', cursor: 'pointer', fontFamily: 'var(--font-body)', fontSize: 13 }}
              >
                <Menu size={15} /> {language === 'hi' ? 'पाठ्यक्रम' : 'Curriculum'}
              </button>
            </div>

            <LearnPillarSwitcher active="reasoning" dark />

            <div style={{ display: 'inline-block', background: 'rgba(167,139,250,0.12)', border: '1px solid rgba(167,139,250,0.35)', color: '#C4B5FD', fontSize: 12, fontWeight: 700, padding: '4px 12px', borderRadius: 99, margin: '4px 0 16px', fontFamily: 'var(--font-body)' }}>
              {language === 'hi'
                ? `${['शुरुआती', 'मध्यम', 'उन्नत', 'विशेषज्ञ'][level - 1]} · अध्याय ${chapter.order}`
                : `${['BEGINNER', 'INTERMEDIATE', 'ADVANCED', 'EXPERT'][level - 1]} · CHAPTER ${chapter.order}`}
            </div>

            <h1 style={{ fontFamily: 'var(--font-heading)', fontSize: 34, fontWeight: 700, color: '#F5F3FF', marginBottom: 6 }}>
              {tr(chapter.title, language)}
            </h1>
            <p style={{ fontFamily: 'var(--font-body)', color: '#A5A0C4', marginBottom: 26 }}>
              {tr(chapter.subtitle, language)}
            </p>

            <div style={{ display: 'flex', gap: 8, marginBottom: 20 }}>
              <button
                onClick={() => setTab('concept')}
                style={{ padding: '9px 22px', borderRadius: 10, border: 'none', cursor: 'pointer', fontWeight: 600, fontSize: 14, fontFamily: 'var(--font-body)', background: tab === 'concept' ? '#A78BFA' : 'rgba(255,255,255,0.06)', color: tab === 'concept' ? '#1E0B4B' : '#B8B2D6' }}
              >
                {language === 'hi' ? 'सिद्धांत' : 'Concept'}
              </button>
              <button
                onClick={() => setTab('quiz')}
                style={{ padding: '9px 22px', borderRadius: 10, border: 'none', cursor: 'pointer', fontWeight: 600, fontSize: 14, fontFamily: 'var(--font-body)', background: tab === 'quiz' ? '#A78BFA' : 'rgba(255,255,255,0.06)', color: tab === 'quiz' ? '#1E0B4B' : '#B8B2D6' }}
              >
                {language === 'hi' ? `प्रश्नोत्तरी (${questions.length})` : `Quiz (${questions.length} questions)`}
              </button>
            </div>

            <div style={{ background: 'white', borderRadius: 20, padding: '32px 34px', boxShadow: '0 24px 60px rgba(0,0,0,0.35)' }}>
              {tab === 'concept' && (
                <>
                  <OriginBox text={chapter.origin} />
                  <SectionTitle>{{ en: 'How to Approach It', hi: 'कैसे हल करें' }}</SectionTitle>
                  {chapter.steps.map((s, i) => (
                    <StepBox key={i} number={i + 1} text={s.text} example={s.example} />
                  ))}
                  <WhyItWorksBox text={chapter.whyItWorks} />
                  <SectionTitle>{{ en: 'Worked Example', hi: 'हल किया गया उदाहरण' }}</SectionTitle>
                  <ExampleCard title={chapter.example.title} lines={chapter.example.lines} result={chapter.example.result} />
                  <CommonMistakeBox text={chapter.commonMistake} />
                  <RealWorldBox text={chapter.realWorld} />
                  <button
                    onClick={() => setTab('quiz')}
                    style={{ marginTop: 20, width: '100%', padding: '12px 20px', borderRadius: 10, background: '#6D28D9', color: 'white', border: 'none', cursor: 'pointer', fontWeight: 700, fontSize: 15, fontFamily: 'var(--font-body)' }}
                  >
                    {language === 'hi' ? 'अभ्यास शुरू करें →' : 'Start Practice →'}
                  </button>
                </>
              )}

              {tab === 'quiz' && useLessons && (
                <div style={{ display: 'flex', gap: 8, flexWrap: 'wrap', marginBottom: 18 }}>
                  {lessons.map((_, i) => {
                    const best = getLessonBests(chapterId)[i];
                    return (
                      <button key={i} onClick={() => loadLesson(i)} style={{ padding: '7px 16px', borderRadius: 99, border: '1px solid #D1D5DB', cursor: 'pointer', fontWeight: 600, fontSize: 13, fontFamily: 'var(--font-body)', background: i === lessonIndex ? '#0A1628' : 'white', color: i === lessonIndex ? 'white' : '#374151' }}>
                        {language === 'hi' ? `पाठ ${i + 1}` : `Lesson ${i + 1}`}{best !== undefined ? ` · ${best}%` : ''}
                      </button>
                    );
                  })}
                </div>
              )}

              {tab === 'quiz' && q && (
                <div>
                  <p style={{ fontSize: 13, color: '#6B7280', marginBottom: 8, fontFamily: 'var(--font-body)' }}>
                    {language === 'hi' ? `प्रश्न ${qIndex + 1} / ${questions.length} · स्कोर: ${score}` : `Question ${qIndex + 1} of ${questions.length} · Score: ${score}`}
                  </p>
                  <p style={{ fontFamily: 'var(--font-heading)', fontSize: 20, fontWeight: 700, color: '#0A1628', marginBottom: 20, whiteSpace: 'pre-line' }}>
                    {tx(q.prompt, language)}
                  </p>
                  <div style={{ display: 'grid', gap: 10 }}>
                    {q.options.map((o) => {
                      const opt = optKey(o);
                      const isCorrect = opt === q.answer;
                      let bg = '#F3F4F6';
                      if (selected && isCorrect) bg = '#D1FAE5';
                      else if (selected === opt && !isCorrect) bg = '#FEE2E2';
                      return (
                        <button
                          key={opt}
                          onClick={() => handleAnswer(opt)}
                          disabled={!!selected}
                          style={{ padding: '12px 16px', borderRadius: 10, border: '1px solid #E5E7EB', background: bg, textAlign: 'left', cursor: 'pointer', fontSize: 15, fontFamily: 'var(--font-body)' }}
                        >
                          {optLabel(o, language)}
                        </button>
                      );
                    })}
                  </div>

                  {/* Explanation — same pattern as the Vedic Maths Lesson Quiz fix,
                      shown immediately once an answer is selected */}
                  {selected && q.exp && (
                    <div style={{
                      marginTop: 14,
                      background: selected === q.answer ? '#F0FDF4' : '#FEF2F2',
                      border: `1px solid ${selected === q.answer ? '#BBF7D0' : '#FECACA'}`,
                      borderRadius: 12, padding: '14px 16px',
                      fontFamily: 'var(--font-body)', fontSize: 14, color: '#374151', lineHeight: 1.65,
                    }}>
                      {selected !== q.answer && (
                        <p style={{ margin: '0 0 6px', fontWeight: 700, color: '#B91C1C' }}>
                          {language === 'hi' ? `सही उत्तर: ${q.answer}` : `Correct answer: ${q.answer}`}
                        </p>
                      )}
                      <p style={{ margin: 0 }}>💡 {tx(q.exp, language)}</p>
                    </div>
                  )}
                  {selected && qIndex < questions.length - 1 && (
                    <button onClick={nextQuestion} style={{ marginTop: 20, padding: '10px 24px', borderRadius: 10, background: '#0A1628', color: 'white', border: 'none', cursor: 'pointer', fontWeight: 600, fontFamily: 'var(--font-body)' }}>
                      {language === 'hi' ? 'अगला प्रश्न →' : 'Next Question →'}
                    </button>
                  )}
                  {selected && qIndex === questions.length - 1 && finalScore !== null && (
                    <div style={{ marginTop: 20 }}>
                      {(() => {
                        const pct = finalScore;
                        const passed = (chapterScore ?? pct) >= REASONING_PASS_THRESHOLD;
                        // Re-read unlock status AFTER save — finalScore means save already happened
                        const nextNowUnlocked = nextChapter
                          ? isReasoningChapterUnlocked(nextChapter.id, sortedChapterIds)
                          : false;
                        return (
                          <>
                            <p style={{ fontWeight: 700, color: passed ? '#059669' : '#0A1628', marginBottom: 6, fontFamily: 'var(--font-body)' }}>
                              {language === 'hi' ? `पूरा हुआ! अंतिम स्कोर: ${score}/${questions.length} (${pct}%)` : `Done! Final score: ${score}/${questions.length} (${pct}%)`}
                            </p>
                            <p style={{ fontSize: 13, color: passed ? '#059669' : '#D97706', marginBottom: 16, fontFamily: 'var(--font-body)' }}>
                              {passed
                                ? (language === 'hi' ? `✓ अगला अध्याय अनलॉक हो गया (${REASONING_PASS_THRESHOLD}%+ चाहिए था)` : `✓ Next chapter unlocked (needed ${REASONING_PASS_THRESHOLD}%+)`)
                                : (language === 'hi' ? `अगला अध्याय अनलॉक करने के लिए ${REASONING_PASS_THRESHOLD}% चाहिए — दोबारा प्रयास करें` : `Need ${REASONING_PASS_THRESHOLD}%+ to unlock the next chapter — try again`)}
                            </p>
                          </>
                        );
                      })()}
                      <div style={{ display: 'flex', gap: 10, flexWrap: 'wrap' }}>
                        <button onClick={restartQuiz} style={{ padding: '10px 20px', borderRadius: 10, background: '#E5E7EB', color: '#374151', border: 'none', cursor: 'pointer', fontWeight: 600, fontFamily: 'var(--font-body)' }}>
                          {language === 'hi' ? 'दोबारा करें' : 'Retry Quiz'}
                        </button>
                        {nextChapter && (() => {
                          const passed = (chapterScore ?? finalScore) >= REASONING_PASS_THRESHOLD;
                          const nextNowUnlocked = nextChapter
                            ? isReasoningChapterUnlocked(nextChapter.id, sortedChapterIds)
                            : false;
                          return passed && nextNowUnlocked ? (
                            <button onClick={() => selectChapter(nextChapter.id)} style={{ padding: '10px 20px', borderRadius: 10, background: '#6D28D9', color: 'white', border: 'none', cursor: 'pointer', fontWeight: 600, fontFamily: 'var(--font-body)' }}>
                              {language === 'hi' ? 'अगला अध्याय →' : 'Next Chapter →'}
                            </button>
                          ) : null;
                        })()}
                      </div>
                      {finalScore >= REASONING_PASS_THRESHOLD && (() => {
                        const win = chapterWin({ subject: 'Reasoning', id: chapterId, title: chapter?.title, level, correct: score, total: questions.length, pct: finalScore });
                        return (
                          <>
                            <WinSharePanel win={win} style={{ marginTop: 18 }} />
                            <WinSharePopup win={win} />
                          </>
                        );
                      })()}
                    </div>
                  )}
                </div>
              )}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
