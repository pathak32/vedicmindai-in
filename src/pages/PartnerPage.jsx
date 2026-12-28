import React, { useState } from 'react';
import { useCanonical } from '@/lib/useCanonical';
import { useLanguage } from '@/lib/LanguageContext';
import { getSupabase } from '@/lib/supabaseClient';
import { track } from '@/lib/track';
import LandingNavbar from '@/components/landing/LandingNavbar';
import Footer from '@/components/landing/Footer';

// /partners — partner programme for schools, coaching centres and tutors.
// A partner signs up here and gets a referral code at once (register_partner()
// in supabase/partners_schema.sql). Their link sends parents to the free
// Paper 1 page with the code saved, so a later booklet purchase can be credited.
//
// COMMISSION (decided by Hitesh, Dec 28 2026): ₹15 on every ₹49 booklet, and
// 20% of the first payment of an app subscription, bought through the link.
const COMMISSION_PER_BOOKLET = 15;
const COMMISSION_SUBSCRIPTION_PCT = 20;

const SITE = 'https://vedicmindai.in';
const partnerLink = (code) => `${SITE}/ref/${code}?to=free-paper`;

const TEXT = {
  en: {
    kicker: 'For schools, coaching centres and tutors',
    title: 'Partner with VedicMindAI',
    sub: 'Give your students ready monthly practice in maths, reasoning and aptitude, and earn on every booklet their parents buy through your link.',
    howTitle: 'How it works',
    steps: [
      ['Sign up', 'Takes one minute. You get your own partner code and link straight away.'],
      ['Share your link', 'Send it to parents on WhatsApp or in your class group. They get a free Paper 1 for their child.'],
      ['Earn on every booklet', 'When a parent buys the monthly booklet through your link, it is credited to you.'],
    ],
    earnTitle: 'What you earn',
    earnAmount: (n) => `₹${n} on every ₹49 booklet bought through your link.`,
    earnSub: (p) => `${p}% of the first payment when a parent buys a VedicMindAI app subscription through your link.`,
    earnPending: 'A fixed amount on every ₹49 booklet bought through your link. The exact amount is being finalised, and we will email it to you before any payout.',
    forTitle: 'Who it suits',
    forList: ['Schools that want extra practice with no extra work for teachers', 'Coaching centres preparing students for Olympiad, Sainik School and aptitude tests', 'Home tutors who teach Class 3 to 10'],
    formTitle: 'Become a partner',
    name: 'Your name',
    org: 'School, coaching centre or brand (optional for tutors)',
    type: 'You are a',
    types: { school: 'School', coaching: 'Coaching centre', tutor: 'Tutor', other: 'Other' },
    city: 'City',
    email: 'Email',
    wa: 'WhatsApp number',
    students: 'Students you teach (approx.)',
    pick: 'Select',
    btn: 'Get my partner link',
    sending: 'Creating your link…',
    note: 'We use your email and WhatsApp only for partner updates and payouts.',
    errName: 'Please enter your name.',
    errEmail: 'Please enter a valid email.',
    errWa: 'Please enter a 10-digit WhatsApp number.',
    errSave: 'Could not save. Please try again, or WhatsApp us.',
    doneTitle: 'You are a VedicMindAI partner',
    yourCode: 'Your partner code',
    yourLink: 'Your link for parents',
    copy: 'Copy link',
    copied: 'Copied',
    share: 'Share on WhatsApp',
    shareText: (link) => `Free maths practice paper for your child: 7 questions, 10 minutes, answers with steps. Download here: ${link}`,
    doneNote: 'Save this code or take a screenshot. We will contact you on WhatsApp about your first payout.',
  },
  hi: {
    kicker: 'स्कूल, कोचिंग सेंटर और ट्यूटर के लिए',
    title: 'VedicMindAI के पार्टनर बनें',
    sub: 'अपने छात्रों को हर महीने मैथ्स, रीज़निंग और एप्टीट्यूड की तैयार प्रैक्टिस दें, और आपके लिंक से माता-पिता जो भी बुकलेट खरीदें, उस पर कमाएँ।',
    howTitle: 'यह कैसे काम करता है',
    steps: [
      ['साइन अप करें', 'एक मिनट लगता है। आपको तुरंत अपना पार्टनर कोड और लिंक मिलता है।'],
      ['लिंक शेयर करें', 'माता-पिता को WhatsApp या क्लास ग्रुप में भेजें। उन्हें बच्चे के लिए मुफ़्त पेपर 1 मिलता है।'],
      ['हर बुकलेट पर कमाएँ', 'जब कोई माता-पिता आपके लिंक से मासिक बुकलेट खरीदते हैं, तो वह आपके नाम जुड़ती है।'],
    ],
    earnTitle: 'आप कितना कमाएँगे',
    earnAmount: (n) => `आपके लिंक से खरीदी गई हर ₹49 की बुकलेट पर ₹${n}।`,
    earnSub: (p) => `आपके लिंक से कोई माता-पिता VedicMindAI ऐप का सब्सक्रिप्शन लें, तो पहले भुगतान का ${p}%।`,
    earnPending: 'आपके लिंक से खरीदी गई हर ₹49 की बुकलेट पर एक तय रकम। सही रकम तय की जा रही है, और किसी भी भुगतान से पहले हम आपको ईमेल करेंगे।',
    forTitle: 'किसके लिए',
    forList: ['स्कूल जो शिक्षकों पर बिना अतिरिक्त काम के प्रैक्टिस चाहते हैं', 'कोचिंग सेंटर जो ओलंपियाड, सैनिक स्कूल और एप्टीट्यूड की तैयारी कराते हैं', 'कक्षा 3 से 10 पढ़ाने वाले होम ट्यूटर'],
    formTitle: 'पार्टनर बनें',
    name: 'आपका नाम',
    org: 'स्कूल, कोचिंग सेंटर या ब्रांड (ट्यूटर के लिए वैकल्पिक)',
    type: 'आप हैं',
    types: { school: 'स्कूल', coaching: 'कोचिंग सेंटर', tutor: 'ट्यूटर', other: 'अन्य' },
    city: 'शहर',
    email: 'ईमेल',
    wa: 'WhatsApp नंबर',
    students: 'आप कितने छात्रों को पढ़ाते हैं (लगभग)',
    pick: 'चुनें',
    btn: 'मेरा पार्टनर लिंक पाएँ',
    sending: 'लिंक बन रहा है…',
    note: 'हम आपका ईमेल और WhatsApp सिर्फ़ पार्टनर अपडेट और भुगतान के लिए इस्तेमाल करते हैं।',
    errName: 'कृपया अपना नाम डालें।',
    errEmail: 'कृपया सही ईमेल डालें।',
    errWa: 'कृपया 10 अंकों का WhatsApp नंबर डालें।',
    errSave: 'सेव नहीं हो पाया। फिर से कोशिश करें, या हमें WhatsApp करें।',
    doneTitle: 'आप VedicMindAI के पार्टनर हैं',
    yourCode: 'आपका पार्टनर कोड',
    yourLink: 'माता-पिता के लिए आपका लिंक',
    copy: 'लिंक कॉपी करें',
    copied: 'कॉपी हो गया',
    share: 'WhatsApp पर शेयर करें',
    shareText: (link) => `आपके बच्चे के लिए मुफ़्त मैथ्स प्रैक्टिस पेपर: 7 सवाल, 10 मिनट, स्टेप्स के साथ उत्तर। यहाँ से डाउनलोड करें: ${link}`,
    doneNote: 'यह कोड सेव कर लें या स्क्रीनशॉट ले लें। पहले भुगतान के बारे में हम आपसे WhatsApp पर बात करेंगे।',
  },
};

const STUDENT_RANGES = ['1-20', '21-50', '51-200', '201-500', '500+'];

export default function PartnerPage() {
  useCanonical('/partners');
  const { language } = useLanguage();
  const t = TEXT[language === 'hi' ? 'hi' : 'en'];
  const [f, setF] = useState({ name: '', org: '', type: 'school', city: 'Lucknow', email: '', wa: '', students: '' });
  const [errors, setErrors] = useState({});
  const [state, setState] = useState('form'); // form | saving | done
  const [code, setCode] = useState('');
  const [copied, setCopied] = useState(false);
  const set = (k, v) => setF(p => ({ ...p, [k]: v }));

  const submit = async (e) => {
    e.preventDefault();
    const er = {};
    if (f.name.trim().length < 2) er.name = t.errName;
    if (!/^[^@\s]+@[^@\s]+\.[^@\s]+$/.test(f.email.trim())) er.email = t.errEmail;
    if (!/^[6-9]\d{9}$/.test(f.wa)) er.wa = t.errWa;
    setErrors(er);
    if (Object.keys(er).length) return;
    setState('saving');
    try {
      const sb = await getSupabase();
      const { data, error } = await sb.rpc('register_partner', {
        p_contact_name: f.name.trim(),
        p_org_name: f.org.trim() || null,
        p_org_type: f.type,
        p_city: f.city.trim() || null,
        p_email: f.email.trim(),
        p_phone: `+91${f.wa}`,
        p_student_count: f.students || null,
      });
      if (error || !data) throw error || new Error('no code');
      setCode(data);
      track('partner_signup', { org_type: f.type });
      setState('done');
    } catch {
      setErrors({ save: t.errSave });
      setState('form');
    }
  };

  const copyLink = async () => {
    try { await navigator.clipboard.writeText(partnerLink(code)); setCopied(true); } catch { /* ignore */ }
  };

  const inp = (err) => ({
    height: 46, width: '100%', padding: '0 14px', borderRadius: 12,
    border: `1.5px solid ${err ? '#EF4444' : 'rgba(30,64,175,0.2)'}`,
    fontSize: 15, outline: 'none', fontFamily: 'var(--font-body)',
    color: '#0A1628', background: 'white', boxSizing: 'border-box',
  });
  const lbl = { display: 'block', fontSize: 13, fontWeight: 600, color: '#374151', marginBottom: 6 };
  const errEl = (m) => m ? <div style={{ fontSize: 12, color: '#EF4444', marginTop: 4 }}>{m}</div> : null;
  const card = { background: 'white', borderRadius: 16, padding: '18px 18px', boxShadow: '0 2px 12px rgba(10,22,40,0.06)' };
  const h2 = { fontFamily: 'var(--font-heading)', fontSize: 20, color: '#0A1628', margin: '0 0 12px' };

  return (
    <div style={{ minHeight: '100vh', background: '#F8FAFF' }}>
      <LandingNavbar />
      <div style={{ maxWidth: 1000, margin: '0 auto', padding: '96px 18px 48px', display: 'grid', gap: 28, gridTemplateColumns: 'repeat(auto-fit, minmax(300px, 1fr))', alignItems: 'start' }}>
        <div style={{ display: 'flex', flexDirection: 'column', gap: 18 }}>
          <div>
            <div style={{ fontSize: 13, fontWeight: 700, color: '#E8751A', textTransform: 'uppercase', letterSpacing: 0.6, marginBottom: 8 }}>{t.kicker}</div>
            <h1 style={{ fontFamily: 'var(--font-heading)', fontSize: 32, lineHeight: 1.2, color: '#0A1628', margin: '0 0 12px' }}>{t.title}</h1>
            <p style={{ fontSize: 16, color: '#4B5563', lineHeight: 1.6, margin: 0 }}>{t.sub}</p>
          </div>

          <div style={card}>
            <h2 style={h2}>{t.howTitle}</h2>
            <ol style={{ margin: 0, paddingLeft: 0, listStyle: 'none', display: 'grid', gap: 12 }}>
              {t.steps.map(([title, desc], i) => (
                <li key={title} style={{ display: 'flex', gap: 12 }}>
                  <span style={{ flex: '0 0 28px', height: 28, borderRadius: 14, background: '#FFF4E8', color: '#E8751A', fontWeight: 800, display: 'flex', alignItems: 'center', justifyContent: 'center' }}>{i + 1}</span>
                  <span><strong style={{ color: '#0A1628' }}>{title}.</strong> <span style={{ color: '#4B5563' }}>{desc}</span></span>
                </li>
              ))}
            </ol>
          </div>

          <div style={{ ...card, background: '#FFFBEB', border: '1px solid #FDE68A' }}>
            <h2 style={h2}>{t.earnTitle}</h2>
            {COMMISSION_PER_BOOKLET ? (
              <ul style={{ margin: 0, paddingLeft: 18, color: '#78350F', lineHeight: 1.6 }}>
                <li>{t.earnAmount(COMMISSION_PER_BOOKLET)}</li>
                <li>{t.earnSub(COMMISSION_SUBSCRIPTION_PCT)}</li>
              </ul>
            ) : (
              <p style={{ margin: 0, color: '#78350F', lineHeight: 1.6 }}>{t.earnPending}</p>
            )}
          </div>

          <div style={card}>
            <h2 style={h2}>{t.forTitle}</h2>
            <ul style={{ listStyle: 'none', padding: 0, margin: 0, display: 'grid', gap: 8 }}>
              {t.forList.map(p => (
                <li key={p} style={{ fontSize: 15, color: '#0A1628' }}><span style={{ color: '#059669', fontWeight: 700, marginRight: 8 }}>✓</span>{p}</li>
              ))}
            </ul>
          </div>
        </div>

        <div style={{ background: 'white', borderRadius: 20, padding: '26px 22px', boxShadow: '0 4px 24px rgba(10,22,40,0.10)' }}>
          {state !== 'done' ? (
            <form onSubmit={submit} style={{ display: 'flex', flexDirection: 'column', gap: 14 }}>
              <h2 style={{ ...h2, margin: 0 }}>{t.formTitle}</h2>
              <div>
                <label style={lbl}>{t.type}</label>
                <select value={f.type} onChange={e => set('type', e.target.value)} style={{ ...inp(false), appearance: 'none', cursor: 'pointer' }}>
                  {Object.entries(t.types).map(([k, v]) => <option key={k} value={k}>{v}</option>)}
                </select>
              </div>
              <div>
                <label style={lbl}>{t.name}</label>
                <input value={f.name} onChange={e => set('name', e.target.value)} autoComplete="name" style={inp(errors.name)} />
                {errEl(errors.name)}
              </div>
              <div>
                <label style={lbl}>{t.org}</label>
                <input value={f.org} onChange={e => set('org', e.target.value)} autoComplete="organization" style={inp(false)} />
              </div>
              <div>
                <label style={lbl}>{t.email}</label>
                <input type="email" value={f.email} onChange={e => set('email', e.target.value)} autoComplete="email" style={inp(errors.email)} />
                {errEl(errors.email)}
              </div>
              <div>
                <label style={lbl}>{t.wa}</label>
                <div style={{ display: 'flex', gap: 8 }}>
                  <div style={{ ...inp(false), width: 64, display: 'flex', alignItems: 'center', justifyContent: 'center', color: '#4B5563' }}>+91</div>
                  <input value={f.wa} onChange={e => set('wa', e.target.value.replace(/\D/g, '').slice(0, 10))} inputMode="numeric" autoComplete="tel-national" placeholder="98765 43210" style={inp(errors.wa)} />
                </div>
                {errEl(errors.wa)}
              </div>
              <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 12 }}>
                <div>
                  <label style={lbl}>{t.city}</label>
                  <input value={f.city} onChange={e => set('city', e.target.value)} style={inp(false)} />
                </div>
                <div>
                  <label style={lbl}>{t.students}</label>
                  <select value={f.students} onChange={e => set('students', e.target.value)} style={{ ...inp(false), appearance: 'none', cursor: 'pointer' }}>
                    <option value="">{t.pick}</option>
                    {STUDENT_RANGES.map(r => <option key={r} value={r}>{r}</option>)}
                  </select>
                </div>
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
              <div>
                <div style={lbl}>{t.yourCode}</div>
                <div style={{ fontSize: 28, fontWeight: 800, letterSpacing: 2, color: '#E8751A' }}>{code}</div>
              </div>
              <div>
                <div style={lbl}>{t.yourLink}</div>
                <div style={{ fontSize: 14, color: '#1E40AF', wordBreak: 'break-all', background: '#F0F4FF', borderRadius: 10, padding: '10px 12px' }}>{partnerLink(code)}</div>
              </div>
              <div style={{ display: 'flex', gap: 10, flexWrap: 'wrap' }}>
                <button type="button" onClick={copyLink}
                  style={{ height: 44, padding: '0 16px', background: '#0A1628', color: 'white', border: 'none', borderRadius: 10, fontWeight: 700, cursor: 'pointer' }}>
                  {copied ? t.copied : t.copy}
                </button>
                <a href={`https://wa.me/?text=${encodeURIComponent(t.shareText(partnerLink(code)))}`} target="_blank" rel="noopener noreferrer"
                  onClick={() => track('partner_share_whatsapp')}
                  style={{ height: 44, padding: '0 16px', display: 'inline-flex', alignItems: 'center', background: '#25D366', color: 'white', borderRadius: 10, fontWeight: 700, textDecoration: 'none' }}>
                  {t.share}
                </a>
              </div>
              <p style={{ fontSize: 13, color: '#6B7280', margin: 0 }}>{t.doneNote}</p>
            </div>
          )}
        </div>
      </div>
      <Footer />
    </div>
  );
}
