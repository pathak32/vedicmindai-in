import React, { useEffect, useRef, useState } from 'react';
import { Link, useSearchParams } from 'react-router-dom';
import { makeBrainCheck, scoreBrainCheck, compactReport, expandReport, brainShareText, QUESTION_SECONDS, SKILLS, SKILL_ORDER } from '@/lib/games/brainSkills';
import { makeBrainShareFile } from '@/lib/games/brainShareImage';
import { WinSharePopup } from '@/components/share/WinShare';
import { randomSeed } from '@/lib/games/rng';
import { saveBrainReport, getBrainReport, bumpGamesPlayed } from '@/lib/games/gameStorage';
import { useVedicAuth } from '@/lib/VedicAuthContext';
import { playResultJingle, unlockResultSound } from '@/lib/games/resultSound';
import GameShell, { Card, Button, MoreGames, DARK, BLUE } from './GameShell';
import { BrainSharePanel, SoundToggle } from './BrainShare';

const DISCLAIMER = 'This is a fun skills check for practice. It is not an IQ test, and not a psychological or medical assessment.';

export default function BrainSkillsCheckPage() {
  const { user } = useVedicAuth() || {};
  const [params] = useSearchParams();
  const [previous] = useState(() => expandReport(getBrainReport()));
  // ?view=last opens the saved report straight away (from the Games page card).
  const openLast = params.get('view') === 'last' && !!previous;
  const [phase, setPhase] = useState(openLast ? 'report' : 'intro'); // intro | question | memorise | report
  const [questions, setQuestions] = useState([]);
  const [index, setIndex] = useState(0);
  const [answers, setAnswers] = useState([]);
  const [timeLeft, setTimeLeft] = useState(QUESTION_SECONDS);
  const [report, setReport] = useState(openLast ? previous : null);
  const [fresh, setFresh] = useState(false); // true only right after finishing, for the share pop-up
  const startedAt = useRef(0);

  const q = questions[index];

  const begin = () => {
    unlockResultSound(); // phones only allow sound after a tap
    const qs = makeBrainCheck(randomSeed());
    setQuestions(qs); setIndex(0); setAnswers([]); setReport(null);
    showQuestion(qs[0]);
  };

  function showQuestion(question) {
    setTimeLeft(QUESTION_SECONDS);
    if (question.memorise) setPhase('memorise');
    else { setPhase('question'); startedAt.current = Date.now(); }
  }

  // Memory questions: show the number briefly, then ask.
  useEffect(() => {
    if (phase !== 'memorise' || !q) return undefined;
    const id = setTimeout(() => { setPhase('question'); startedAt.current = Date.now(); }, q.showMs);
    return () => clearTimeout(id);
  }, [phase, q]);

  useEffect(() => {
    if (phase !== 'question') return undefined;
    const id = setInterval(() => setTimeLeft((t) => t - 1), 1000);
    return () => clearInterval(id);
  }, [phase, index]);

  const answer = (choice) => {
    const ms = Math.min(Date.now() - startedAt.current, QUESTION_SECONDS * 1000);
    const next = [...answers, { skill: q.skill, correct: choice === q.answer, ms }];
    setAnswers(next);
    if (index + 1 < questions.length) {
      setIndex(index + 1);
      showQuestion(questions[index + 1]);
    } else {
      const r = scoreBrainCheck(next);
      setReport(r);
      setFresh(true);
      saveBrainReport(compactReport(r));
      bumpGamesPlayed();
      setPhase('report');
      playResultJingle();
    }
  };

  useEffect(() => {
    if (phase === 'question' && timeLeft <= 0) answer(null);
  }); // eslint-disable-line react-hooks/exhaustive-deps

  return (
    <GameShell path="/games/brain-skills-check" title="Brain Skills Check" docTitle="Free Brain Skills Check: your Brain Skills Score in 8 minutes | VedicMindAI" tagline="15 quick questions across 5 skills. Get your Brain Skills Score and a free lesson for the skill to grow." accent="#4338CA">
      {phase === 'intro' && (
        <Card>
          <div style={{ textAlign: 'center', fontSize: 44 }}>🧠</div>
          <div style={{ fontSize: 15, color: '#374151', lineHeight: 1.6, margin: '8px 0 14px' }}>
            You'll get 3 questions on each of these skills, with {QUESTION_SECONDS} seconds for each one:
          </div>
          <div style={{ display: 'grid', gap: 8, marginBottom: 16 }}>
            {SKILL_ORDER.map((id) => (
              <div key={id} style={{ background: '#F5F7FF', borderRadius: 10, padding: '10px 12px', fontSize: 14 }}>
                <b style={{ color: DARK }}>{SKILLS[id].name}</b><span style={{ color: '#4B5563' }}> · {SKILLS[id].blurb}</span>
              </div>
            ))}
          </div>
          {previous && (
            <div style={{ fontSize: 13, color: '#6B7280', textAlign: 'center', marginBottom: 10 }}>
              Last time you scored {previous.total}/100.{' '}
              <button type="button" onClick={() => { setReport(previous); setPhase('report'); }} style={{ background: 'none', border: 'none', padding: 0, color: BLUE, fontWeight: 700, fontSize: 13, cursor: 'pointer', fontFamily: 'inherit', textDecoration: 'underline' }}>
                See and share that result
              </button>
            </div>
          )}
          <div style={{ textAlign: 'center' }}><Button onClick={begin} style={{ minWidth: 200 }}>Start the check</Button></div>
          <div style={{ textAlign: 'center', marginTop: 12 }}><SoundToggle /></div>
          <div style={{ marginTop: 14, fontSize: 12, color: '#6B7280', textAlign: 'center', lineHeight: 1.5 }}>{DISCLAIMER}</div>
        </Card>
      )}

      {(phase === 'question' || phase === 'memorise') && q && (
        <Card style={{ textAlign: 'center' }}>
          <div style={{ display: 'flex', justifyContent: 'space-between', fontSize: 13, color: '#6B7280' }}>
            <span>Question {index + 1} of {questions.length}</span>
            <span>{SKILLS[q.skill].name}</span>
          </div>
          <div style={{ height: 6, background: '#E5E7EB', borderRadius: 3, margin: '10px 0 20px', overflow: 'hidden' }}>
            <div style={{ height: '100%', width: `${(index / questions.length) * 100}%`, background: BLUE }} />
          </div>

          {phase === 'memorise' ? (
            <>
              <div style={{ fontSize: 14, color: '#4B5563' }}>Remember this number</div>
              <div style={{ fontSize: 46, fontWeight: 800, letterSpacing: '0.2em', color: DARK, margin: '16px 0' }}>{q.memorise}</div>
            </>
          ) : (
            <>
              <div style={{ fontSize: q.prompt.length > 60 ? 17 : 22, fontWeight: 700, color: DARK, lineHeight: 1.5, minHeight: 60 }}>{q.prompt}</div>
              <div style={{ display: 'grid', gridTemplateColumns: q.options.some((o) => o.length > 12) ? '1fr' : '1fr 1fr', gap: 10, marginTop: 18 }}>
                {q.options.map((o) => (
                  <button key={o} type="button" onClick={() => answer(o)} style={{ minHeight: 52, borderRadius: 12, border: '2px solid #E0E7FF', background: '#F8FAFF', fontSize: 17, fontWeight: 700, color: DARK, cursor: 'pointer', fontFamily: 'inherit', padding: '8px 10px', touchAction: 'manipulation' }}>{o}</button>
                ))}
              </div>
              <div style={{ marginTop: 14, fontSize: 13, color: timeLeft <= 5 ? '#DC2626' : '#6B7280' }}>⏱ {Math.max(0, timeLeft)}s</div>
            </>
          )}
        </Card>
      )}

      {phase === 'report' && report && (
        <>
          <Card style={{ textAlign: 'center', position: 'relative' }}>
            <div style={{ display: 'flex', justifyContent: 'flex-end', marginBottom: 6 }}><SoundToggle /></div>
            <div style={{ fontSize: 13, fontWeight: 700, color: '#6B7280', textTransform: 'uppercase', letterSpacing: '0.05em' }}>Your Brain Skills Score</div>
            <div style={{ fontSize: 64, fontWeight: 800, color: DARK, lineHeight: 1.1 }}>{report.total}<span style={{ fontSize: 24, color: '#9CA3AF' }}>/100</span></div>
            <div style={{ display: 'inline-block', marginTop: 6, background: '#EEF2FF', color: BLUE, borderRadius: 20, padding: '4px 14px', fontWeight: 700, fontSize: 14 }}>{report.band}</div>
            {report.correct != null && <div style={{ marginTop: 8, fontSize: 13, color: '#6B7280' }}>{report.correct} of {report.questions} correct</div>}
            {report.at && (
              <div style={{ marginTop: 4, fontSize: 12, color: '#9CA3AF' }}>Taken on {new Date(report.at).toLocaleDateString('en-IN', { day: 'numeric', month: 'short', year: 'numeric' })}</div>
            )}

            {!report.skills && (
              <div style={{ marginTop: 16, fontSize: 13, color: '#6B7280', lineHeight: 1.5 }}>Take the check again to see your score for each of the 5 skills.</div>
            )}
            {report.skills && <div style={{ marginTop: 20, textAlign: 'left', display: 'grid', gap: 10 }}>
              {report.skills.map((s) => (
                <div key={s.id}>
                  <div style={{ display: 'flex', justifyContent: 'space-between', fontSize: 14, fontWeight: 600, color: DARK }}>
                    <span>{s.name}</span><span>{s.score}</span>
                  </div>
                  <div style={{ height: 8, background: '#E5E7EB', borderRadius: 4, overflow: 'hidden', marginTop: 4 }}>
                    <div style={{ height: '100%', width: `${s.score}%`, background: s.id === report.top.id ? '#16A34A' : s.id === report.grow.id ? '#F59E0B' : BLUE }} />
                  </div>
                </div>
              ))}
            </div>}
          </Card>

          <Card style={{ marginTop: 14 }}>
            <BrainSharePanel report={report} />
          </Card>
          {fresh && (
            <WinSharePopup
              win={{
                id: `brain-${report.total}`,
                text: brainShareText(report),
                xText: `I scored ${report.total}/100 on the VedicMindAI Brain Skills Check. My top skill: ${report.top.name}. Can you beat it?`,
                url: 'https://www.vedicmindai.in/games/brain-skills-check',
              }}
              maker={() => makeBrainShareFile(report)}
              delay={2200}
            />
          )}

          <Card style={{ marginTop: 14 }}>
            <div style={{ fontSize: 15, fontWeight: 800, color: '#16A34A' }}>💪 Your top skill: {report.top.name}</div>
            <div style={{ fontSize: 14, color: '#4B5563', marginTop: 4, lineHeight: 1.6 }}>{report.top.blurb}</div>
            <div style={{ height: 1, background: '#E5E7EB', margin: '14px 0' }} />
            <div style={{ fontSize: 15, fontWeight: 800, color: '#B45309' }}>🌱 Skill to grow: {report.grow.name}</div>
            <div style={{ fontSize: 14, color: '#4B5563', marginTop: 4, lineHeight: 1.6 }}>{report.grow.helps}</div>
            <Link to={report.grow.lesson.to} style={{ display: 'inline-block', marginTop: 10, color: BLUE, fontWeight: 700, fontSize: 14 }}>{report.grow.lesson.label} →</Link>
          </Card>

          <Card style={{ marginTop: 14, background: '#F0F4FF' }}>
            <div style={{ fontSize: 15, fontWeight: 800, color: DARK, marginBottom: 6 }}>How VedicMindAI helps</div>
            <div style={{ fontSize: 14, color: '#374151', lineHeight: 1.7 }}>
              VedicMindAI teaches these skills with short daily practice: Vedic Maths shortcuts for calculation speed,
              Reasoning chapters for patterns and logic, Aptitude practice for focus, plus a Daily Quiz and Battle Mode with friends.
              Take this check again in a few weeks to see how your score changes.
            </div>
            <div style={{ marginTop: 14, display: 'flex', gap: 10, flexWrap: 'wrap' }}>
              <Link to={user ? '/learn' : '/auth?mode=signup'} style={{ background: DARK, color: 'white', padding: '10px 18px', borderRadius: 10, fontWeight: 700, fontSize: 14, textDecoration: 'none' }}>
                {user ? 'Go to my lessons' : 'Start learning free'}
              </Link>
            </div>
          </Card>

          <div style={{ textAlign: 'center', marginTop: 14 }}>
            <Button variant="light" onClick={begin}>Take it again</Button>
          </div>
          <div style={{ marginTop: 12, fontSize: 12, color: '#6B7280', textAlign: 'center', lineHeight: 1.5 }}>{DISCLAIMER}</div>
        </>
      )}
      <MoreGames exclude="/games/brain-skills-check" />
    </GameShell>
  );
}
