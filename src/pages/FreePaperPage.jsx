import React, { useState } from 'react';
import { Link, useSearchParams } from 'react-router-dom';
import { useCanonical } from '@/lib/useCanonical';
import { useLanguage } from '@/lib/LanguageContext';
import { getSupabase } from '@/lib/supabaseClient';
import { track } from '@/lib/track';
import LandingNavbar from '@/components/landing/LandingNavbar';
import Footer from '@/components/landing/Footer';

// Free printable Paper 1 for parents, in exchange for a WhatsApp number.
// Saved to the leads table (INSERT-only for anon). If the phone columns from
// supabase/leads_whatsapp.sql are not there yet, the number is saved in the
// email column with a "whatsapp:" prefix so no lead is lost.
// One Paper 1 per class from Class 3 to 10. Class 11 and 12 papers are not made
// yet: those parents still sign up, see a "coming soon" note and get the Class 10
// paper as a warm-up.
const READY = ['3', '4', '5', '6', '7', '8', '9', '10'];
const pdfFor = (c) => `/downloads/vedicmindai-free-paper1-class${READY.includes(c) ? c : '10'}.pdf`;

const TEXT = {
  en: {
    kicker: 'For parents · free printable',
    title: 'Roz 10 minute maths: free Paper 1',
    sub: '7 questions your child can do in 10 minutes, with a Vedic speed trick, reasoning and aptitude. Every answer has worked steps, so you can teach it at home. No screen needed.',
    points: ['Print and solve, no app needed', 'A paper for each class from 3 to 10', 'Answers with steps for parents'],
    name: "Your name (optional)",
    wa: 'WhatsApp number',
    cls: "Your child's class",
    pick: 'Select class',
    btn: 'Get the free paper',
    sending: 'Saving…',
    note: "We'll send the paper link and booklet updates on WhatsApp. Reply STOP anytime to stop.",
    errWa: 'Please enter a 10-digit WhatsApp number.',
    errCls: "Please select your child's class.",
    errSave: 'Could not save. Please try again.',
    doneTitle: 'Your paper is ready',
    doneText: 'Download and print it. Set a 10-minute timer and let your child try.',
    download: 'Download Paper 1 (PDF)',
    levelNote: 'The Class 11 and 12 paper is coming soon, and we will WhatsApp you when it is ready. For now, here is the Class 10 paper as a warm-up.',
    soon: 'paper coming soon',
    buyTitle: 'Liked Paper 1? Get the full January booklet',
    buyText: '5 papers, 35 questions, the trick of the month and worked answers. ₹49 one time.',
    buyBtn: 'Get the booklet for ₹49 →',
    scoreLink: 'Child finished Paper 1? Check the score →',
    nextTitle: 'Want more practice today?',
    nextText: '5 free questions with instant answers, no sign-up.',
    nextBtn: 'Try 5 free questions →',
  },
  hi: {
    kicker: 'माता-पिता के लिए · मुफ़्त प्रिंट करने योग्य',
    title: 'रोज़ 10 मिनट मैथ्स: मुफ़्त पेपर 1',
    sub: '7 सवाल जो आपका बच्चा 10 मिनट में कर सकता है: वैदिक स्पीड ट्रिक, रीज़निंग और एप्टीट्यूड। हर उत्तर के साथ स्टेप्स हैं, ताकि आप घर पर समझा सकें। स्क्रीन की ज़रूरत नहीं।',
    points: ['प्रिंट करें और हल करें, ऐप की ज़रूरत नहीं', 'कक्षा 3 से 10 तक हर कक्षा का अलग पेपर', 'माता-पिता के लिए स्टेप्स के साथ उत्तर'],
    name: 'आपका नाम (वैकल्पिक)',
    wa: 'WhatsApp नंबर',
    cls: 'बच्चे की कक्षा',
    pick: 'कक्षा चुनें',
    btn: 'मुफ़्त पेपर पाएँ',
    sending: 'सेव हो रहा है…',
    note: 'हम पेपर का लिंक और बुकलेट की जानकारी WhatsApp पर भेजेंगे। बंद करने के लिए कभी भी STOP लिखें।',
    errWa: 'कृपया 10 अंकों का WhatsApp नंबर डालें।',
    errCls: 'कृपया बच्चे की कक्षा चुनें।',
    errSave: 'सेव नहीं हो पाया। कृपया फिर से कोशिश करें।',
    doneTitle: 'आपका पेपर तैयार है',
    doneText: 'डाउनलोड करके प्रिंट करें। 10 मिनट का टाइमर लगाएँ और बच्चे को हल करने दें।',
    download: 'पेपर 1 डाउनलोड करें (PDF)',
    levelNote: 'कक्षा 11 और 12 का पेपर जल्द आ रहा है, तैयार होते ही हम WhatsApp करेंगे। तब तक अभ्यास के लिए कक्षा 10 का पेपर लें।',
    soon: 'पेपर जल्द आ रहा है',
    buyTitle: 'पेपर 1 पसंद आया? जनवरी की पूरी बुकलेट लें',
    buyText: '5 पेपर, 35 सवाल, महीने की ट्रिक और स्टेप्स वाले उत्तर। एक बार ₹49।',
    buyBtn: '₹49 में बुकलेट लें →',
    scoreLink: 'बच्चे ने पेपर 1 कर लिया? स्कोर देखें →',
    nextTitle: 'आज और प्रैक्टिस करनी है?',
    nextText: '5 मुफ़्त सवाल, तुरंत उत्तर, साइन-अप की ज़रूरत नहीं।',
    nextBtn: '5 मुफ़्त सवाल हल करें →',
  },
};

const CLASSES = ['3', '4', '5', '6', '7', '8', '9', '10', '11', '12'];

export default function FreePaperPage() {
  useCanonical('/free-paper');
  const { language } = useLanguage();
  const t = TEXT[language === 'hi' ? 'hi' : 'en'];
  const [params] = useSearchParams();
  const from = params.get('from') || 'direct';
  const [name, setName] = useState('');
  const [wa, setWa] = useState('');
  const [cls, setCls] = useState('');
  const [errors, setErrors] = useState({});
  const [state, setState] = useState('form'); // form | saving | done

  const submit = async (e) => {
    e.preventDefault();
    const er = {};
    if (!/^[6-9]\d{9}$/.test(wa)) er.wa = t.errWa;
    if (!cls) er.cls = t.errCls;
    setErrors(er);
    if (Object.keys(er).length) return;
    setState('saving');
    const phone = `+91${wa}`;
    const source = `parent_free_paper:${from}`;
    try {
      const sb = await getSupabase();
      let { error } = await sb.from('leads').insert({ email: null, phone, name: name.trim() || null, child_class: cls, source });
      if (error) {
        // Phone columns not added yet: keep the lead in the existing columns.
        ({ error } = await sb.from('leads').insert({ email: `whatsapp:${phone}`, source: `${source}:class-${cls}` }));
      }
      if (error) throw error;
      track('booklet_lead', { child_class: cls, from });
      try { sessionStorage.setItem('vm_parent_wa', wa); } catch { /* private mode */ }
      setState('done');
    } catch {
      setErrors({ save: t.errSave });
      setState('form');
    }
  };

  const inp = (err) => ({
    height: 46, width: '100%', padding: '0 14px', borderRadius: 12,
    border: `1.5px solid ${err ? '#EF4444' : 'rgba(30,64,175,0.2)'}`,
    fontSize: 15, outline: 'none', fontFamily: 'var(--font-body)',
    color: '#0A1628', background: 'white', boxSizing: 'border-box',
  });
  const lbl = { display: 'block', fontSize: 13, fontWeight: 600, color: '#374151', marginBottom: 6 };
  const errEl = (m) => m ? <div style={{ fontSize: 12, color: '#EF4444', marginTop: 4 }}>{m}</div> : null;

  return (
    <div style={{ minHeight: '100vh', background: '#F8FAFF' }}>
      <LandingNavbar />
      <div style={{ maxWidth: 960, margin: '0 auto', padding: '96px 18px 48px', display: 'grid', gap: 28, gridTemplateColumns: 'repeat(auto-fit, minmax(300px, 1fr))', alignItems: 'start' }}>
        <div>
          <div style={{ fontSize: 13, fontWeight: 700, color: '#E8751A', textTransform: 'uppercase', letterSpacing: 0.6, marginBottom: 8 }}>{t.kicker}</div>
          <h1 style={{ fontFamily: 'var(--font-heading)', fontSize: 32, lineHeight: 1.2, color: '#0A1628', margin: '0 0 12px' }}>{t.title}</h1>
          <p style={{ fontSize: 16, color: '#4B5563', lineHeight: 1.6, margin: '0 0 16px' }}>{t.sub}</p>
          <ul style={{ listStyle: 'none', padding: 0, margin: 0, display: 'grid', gap: 8 }}>
            {t.points.map(p => (
              <li key={p} style={{ fontSize: 15, color: '#0A1628' }}><span style={{ color: '#059669', fontWeight: 700, marginRight: 8 }}>✓</span>{p}</li>
            ))}
          </ul>
        </div>

        <div style={{ background: 'white', borderRadius: 20, padding: '26px 22px', boxShadow: '0 4px 24px rgba(10,22,40,0.10)' }}>
          {state !== 'done' ? (
            <form onSubmit={submit} style={{ display: 'flex', flexDirection: 'column', gap: 14 }}>
              <div>
                <label style={lbl}>{t.wa}</label>
                <div style={{ display: 'flex', gap: 8 }}>
                  <div style={{ ...inp(false), width: 64, display: 'flex', alignItems: 'center', justifyContent: 'center', color: '#4B5563' }}>+91</div>
                  <input value={wa} onChange={e => setWa(e.target.value.replace(/\D/g, '').slice(0, 10))} inputMode="numeric" autoComplete="tel-national" placeholder="98765 43210" style={inp(errors.wa)} />
                </div>
                {errEl(errors.wa)}
              </div>
              <div>
                <label style={lbl}>{t.cls}</label>
                <select value={cls} onChange={e => setCls(e.target.value)} style={{ ...inp(errors.cls), appearance: 'none', cursor: 'pointer' }}>
                  <option value="">{t.pick}</option>
                  {CLASSES.map(c => <option key={c} value={c}>Class {c}{READY.includes(c) ? '' : ` (${t.soon})`}</option>)}
                </select>
                {errEl(errors.cls)}
              </div>
              <div>
                <label style={lbl}>{t.name}</label>
                <input value={name} onChange={e => setName(e.target.value)} autoComplete="name" style={inp(false)} />
              </div>
              <button type="submit" disabled={state === 'saving'}
                style={{ height: 48, background: state === 'saving' ? '#6B7280' : '#E8751A', color: 'white', border: 'none', borderRadius: 12, fontSize: 16, fontWeight: 700, cursor: state === 'saving' ? 'not-allowed' : 'pointer' }}>
                {state === 'saving' ? t.sending : t.btn}
              </button>
              {errEl(errors.save)}
              <p style={{ fontSize: 12, color: '#6B7280', margin: 0, lineHeight: 1.5 }}>{t.note}</p>
            </form>
          ) : (
            <div style={{ display: 'flex', flexDirection: 'column', gap: 14 }}>
              <div style={{ fontSize: 22, fontWeight: 700, color: '#0A1628' }}>{t.doneTitle}</div>
              <p style={{ fontSize: 15, color: '#4B5563', margin: 0, lineHeight: 1.6 }}>{t.doneText}</p>
              <a href={pdfFor(cls)} download onClick={() => track('booklet_download', { child_class: cls })}
                style={{ height: 48, display: 'flex', alignItems: 'center', justifyContent: 'center', background: '#E8751A', color: 'white', borderRadius: 12, fontSize: 16, fontWeight: 700, textDecoration: 'none' }}>
                {t.download}
              </a>
              {!READY.includes(cls) && <p style={{ fontSize: 13, color: '#92400E', background: '#FFFBEB', borderRadius: 10, padding: '10px 12px', margin: 0, lineHeight: 1.5 }}>{t.levelNote}</p>}
              {READY.includes(cls) && (
                <div style={{ background: '#FFF4EA', border: '1px solid #F6C9A1', borderRadius: 14, padding: '14px 14px' }}>
                  <div style={{ fontWeight: 700, color: '#0A1628', marginBottom: 4 }}>{t.buyTitle}</div>
                  <div style={{ fontSize: 14, color: '#4B5563', marginBottom: 10, lineHeight: 1.5 }}>{t.buyText}</div>
                  <Link to={`/booklet?class=${cls}&from=free_paper`} onClick={() => track('booklet_upsell_click', { child_class: cls })}
                    style={{ display: 'inline-block', background: '#E8751A', color: 'white', borderRadius: 10, padding: '10px 16px', fontWeight: 700, fontSize: 14, textDecoration: 'none' }}>
                    {t.buyBtn}
                  </Link>
                  <div style={{ marginTop: 10 }}>
                    <Link to={`/score?class=${cls}&from=free_paper`} onClick={() => track('booklet_score_link', { child_class: cls })}
                      style={{ color: '#1E40AF', fontWeight: 600, fontSize: 13 }}>
                      {t.scoreLink}
                    </Link>
                  </div>
                </div>
              )}
              <div style={{ borderTop: '1px solid #E5E7EB', paddingTop: 14 }}>
                <div style={{ fontWeight: 700, color: '#0A1628', marginBottom: 4 }}>{t.nextTitle}</div>
                <div style={{ fontSize: 14, color: '#4B5563', marginBottom: 10 }}>{t.nextText}</div>
                <Link to="/demo?subject=Vedic%20Maths&count=5&from=blog" onClick={() => track('booklet_next_demo')}
                  style={{ display: 'inline-block', background: '#0A1628', color: 'white', borderRadius: 10, padding: '10px 16px', fontWeight: 700, fontSize: 14, textDecoration: 'none' }}>
                  {t.nextBtn}
                </Link>
              </div>
            </div>
          )}
        </div>
      </div>
      <Footer />
    </div>
  );
}
