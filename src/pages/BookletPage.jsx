import React, { useState } from 'react';
import { Link, useSearchParams, useLocation } from 'react-router-dom';
import { useCanonical } from '@/lib/useCanonical';
import { useLanguage } from '@/lib/LanguageContext';
import { loadRazorpayScript } from '@/lib/loadRazorpay';
import { isRunningInTWA } from '@/lib/isTWA';
import { track } from '@/lib/track';
import LandingNavbar from '@/components/landing/LandingNavbar';
import Footer from '@/components/landing/Footer';

// Full monthly booklet for parents, ₹49 one time, no login needed.
// The price is set on the server (server/booklet.js), never here. After Razorpay
// Checkout, the server checks the payment and gives a download link for the
// child's class. Inside the Android app, Google Play rules don't allow this
// checkout, so the page asks the parent to open the website instead.
const CLASSES = ['3', '4', '5', '6', '7', '8', '9', '10'];
const SUPPORT_WA = 'https://wa.me/918573000191';

const TEXT = {
  en: {
    kicker: 'For parents · January 2027 booklet',
    title: 'The full monthly booklet, ₹49',
    sub: 'Five 10-minute papers for your child\u2019s class, printed at home. Your child practises one paper a day, and you check the answers with worked steps.',
    points: [
      '5 papers, 35 questions, for your child\u2019s class',
      'The Vedic trick of the month, explained step by step',
      'Answers with worked steps, so you can teach at home',
      '13 pages, print and solve, no screen needed',
    ],
    price: '₹49',
    priceNote: 'one time · instant download',
    wa: 'WhatsApp number',
    cls: "Your child's class",
    pick: 'Select class',
    name: 'Your name (optional)',
    btn: 'Pay ₹49 and download',
    opening: 'Opening payment…',
    checking: 'Confirming payment…',
    secure: 'Secure payment by Razorpay: UPI, cards or net banking. We also send the booklet link on WhatsApp.',
    errWa: 'Please enter a 10-digit WhatsApp number.',
    errCls: "Please select your child's class.",
    errLoad: 'The payment window could not open. Please check your internet and try again.',
    errStart: 'Could not start the payment. Please try again.',
    doneTitle: 'Payment done. Your booklet is ready',
    doneText: 'Download it and print it. Keep this page or the link we send on WhatsApp to download it again.',
    download: 'Download the booklet (PDF)',
    payId: 'Payment ID',
    failTitle: 'Payment received, link pending',
    failText: 'Your payment went through, but we could not make the download link just now. We will send the booklet on WhatsApp.',
    help: 'Need help? WhatsApp us',
    twa: 'To buy the booklet, open vedicmindai.in/booklet in your phone\u2019s browser.',
    freeFirst: 'Not sure yet? Try the free Paper 1 first',
    scoreKicker: 'Free Paper 1 · check the score',
    scoreQ: 'How many of the 7 questions did your child get right?',
    scoreHint: 'Check with the answer page at the end of Paper 1.',
    scoreHigh: (n) => `${n} out of 7. Great work! Keep the speed going with 5 more papers this month.`,
    scoreMid: (n) => `${n} out of 7, a good start. The full booklet has 5 papers with worked steps to turn this into 7 out of 7.`,
    scoreLow: (n) => `${n} out of 7. That is normal on a first try. The trick of the month and the worked steps in the full booklet help most here.`,
    scoreUnlock: 'Unlock the full booklet for ₹49',
    scoreChange: 'Change score',
  },
  hi: {
    kicker: 'माता-पिता के लिए · जनवरी 2027 बुकलेट',
    title: 'पूरी मासिक बुकलेट, ₹49',
    sub: 'आपके बच्चे की कक्षा के 5 पेपर, हर पेपर 10 मिनट का, घर पर प्रिंट करें। बच्चा रोज़ एक पेपर करे, और आप स्टेप्स वाले उत्तरों से जाँच करें।',
    points: [
      'बच्चे की कक्षा के 5 पेपर, 35 सवाल',
      'महीने की वैदिक ट्रिक, स्टेप बाय स्टेप',
      'स्टेप्स के साथ उत्तर, ताकि आप घर पर समझा सकें',
      '13 पेज, प्रिंट करें और हल करें, स्क्रीन की ज़रूरत नहीं',
    ],
    price: '₹49',
    priceNote: 'एक बार · तुरंत डाउनलोड',
    wa: 'WhatsApp नंबर',
    cls: 'बच्चे की कक्षा',
    pick: 'कक्षा चुनें',
    name: 'आपका नाम (वैकल्पिक)',
    btn: '₹49 देकर डाउनलोड करें',
    opening: 'पेमेंट खुल रहा है…',
    checking: 'पेमेंट की जाँच हो रही है…',
    secure: 'Razorpay से सुरक्षित पेमेंट: UPI, कार्ड या नेट बैंकिंग। बुकलेट का लिंक WhatsApp पर भी भेजेंगे।',
    errWa: 'कृपया 10 अंकों का WhatsApp नंबर डालें।',
    errCls: 'कृपया बच्चे की कक्षा चुनें।',
    errLoad: 'पेमेंट विंडो नहीं खुली। कृपया इंटरनेट जाँचें और फिर से कोशिश करें।',
    errStart: 'पेमेंट शुरू नहीं हो पाया। कृपया फिर से कोशिश करें।',
    doneTitle: 'पेमेंट हो गया। आपकी बुकलेट तैयार है',
    doneText: 'डाउनलोड करके प्रिंट करें। दोबारा डाउनलोड के लिए यह पेज या WhatsApp पर भेजा गया लिंक रखें।',
    download: 'बुकलेट डाउनलोड करें (PDF)',
    payId: 'पेमेंट ID',
    failTitle: 'पेमेंट मिल गया, लिंक बाकी है',
    failText: 'आपका पेमेंट हो गया है, पर अभी डाउनलोड लिंक नहीं बन पाया। हम बुकलेट WhatsApp पर भेज देंगे।',
    help: 'मदद चाहिए? WhatsApp करें',
    twa: 'बुकलेट खरीदने के लिए फ़ोन के ब्राउज़र में vedicmindai.in/booklet खोलें।',
    freeFirst: 'पहले मुफ़्त पेपर 1 आज़माएँ',
    scoreKicker: 'मुफ़्त पेपर 1 · स्कोर देखें',
    scoreQ: 'बच्चे ने 7 में से कितने सवाल सही किए?',
    scoreHint: 'पेपर 1 के आख़िर में दिए उत्तरों से मिलाएँ।',
    scoreHigh: (n) => `7 में से ${n}। बहुत बढ़िया! इस महीने 5 और पेपर से स्पीड बनाए रखें।`,
    scoreMid: (n) => `7 में से ${n}, अच्छी शुरुआत। पूरी बुकलेट में स्टेप्स के साथ 5 पेपर हैं, जिनसे यह 7 में से 7 बने।`,
    scoreLow: (n) => `7 में से ${n}। पहली बार में ऐसा होना आम है। महीने की ट्रिक और स्टेप्स वाले उत्तर सबसे ज़्यादा मदद करेंगे।`,
    scoreUnlock: '₹49 में पूरी बुकलेट अनलॉक करें',
    scoreChange: 'स्कोर बदलें',
  },
};

export default function BookletPage() {
  useCanonical(useLocation().pathname.startsWith('/score') ? '/score' : '/booklet');
  const { language } = useLanguage();
  const t = TEXT[language === 'hi' ? 'hi' : 'en'];
  const [params] = useSearchParams();
  const from = params.get('from') || 'direct';
  const startCls = CLASSES.includes(params.get('class') || '') ? params.get('class') : '';
  const [cls, setCls] = useState(startCls);
  const [wa, setWa] = useState(() => {
    try { return sessionStorage.getItem('vm_parent_wa') || ''; } catch { return ''; }
  });
  const [name, setName] = useState('');
  const [errors, setErrors] = useState({});
  const [state, setState] = useState('form'); // form | opening | checking | done | failed
  const [result, setResult] = useState(null);
  const inApp = isRunningInTWA();
  // /score: the parent first enters how many of Paper 1's 7 questions the child
  // got right, sees a short note on it, then the ₹49 unlock. Simplest version:
  // the parent counts from the answer page; nothing is typed in per question.
  const scoreMode = useLocation().pathname.startsWith('/score');
  const [score, setScore] = useState(null);
  const scoreLine = score === null ? '' : score >= 6 ? t.scoreHigh(score) : score >= 3 ? t.scoreMid(score) : t.scoreLow(score);

  const pay = async (e) => {
    e.preventDefault();
    const er = {};
    if (!/^[6-9]\d{9}$/.test(wa)) er.wa = t.errWa;
    if (!cls) er.cls = t.errCls;
    setErrors(er);
    if (Object.keys(er).length) return;
    setState('opening');
    track('booklet_buy_click', { child_class: cls, from });
    const ready = await loadRazorpayScript();
    if (!ready || !window.Razorpay) { setErrors({ pay: t.errLoad }); setState('form'); return; }
    let order;
    try {
      const r = await fetch('/api/create-razorpay-order?booklet=order', {
        method: 'POST', headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ cls, phone: wa, name: name.trim() }),
      });
      order = await r.json();
      if (!r.ok) throw new Error(order?.error || t.errStart);
    } catch (err) {
      setErrors({ pay: err.message || t.errStart }); setState('form'); return;
    }
    const rzp = new window.Razorpay({
      key: order.keyId,
      amount: order.amount,
      currency: order.currency,
      order_id: order.orderId,
      name: 'VedicMindAI',
      description: order.description,
      image: 'https://www.vedicmindai.in/logo.png',
      prefill: { contact: `+91${wa}`, name: name.trim() },
      notes: { product: 'booklet', edition: '2027-01', child_class: cls, phone: `+91${wa}` },
      theme: { color: '#E8751A' },
      handler: async (resp) => {
        setState('checking');
        try {
          const r = await fetch('/api/create-razorpay-order?booklet=verify', {
            method: 'POST', headers: { 'Content-Type': 'application/json' },
            body: JSON.stringify(resp),
          });
          const data = await r.json();
          if (!r.ok) throw new Error(data?.error || '');
          track('booklet_purchase', { child_class: cls, from, value: 49, currency: 'INR' });
          setResult(data); setState('done');
        } catch {
          setResult({ paymentId: resp.razorpay_payment_id }); setState('failed');
        }
      },
      modal: { ondismiss: () => { setState('form'); track('booklet_checkout_closed', { child_class: cls }); } },
    });
    rzp.open();
  };

  const inp = (err) => ({
    height: 46, width: '100%', padding: '0 14px', borderRadius: 12,
    border: `1.5px solid ${err ? '#EF4444' : 'rgba(30,64,175,0.2)'}`,
    fontSize: 15, outline: 'none', fontFamily: 'var(--font-body)',
    color: '#0A1628', background: 'white', boxSizing: 'border-box',
  });
  const lbl = { display: 'block', fontSize: 13, fontWeight: 600, color: '#374151', marginBottom: 6 };
  const errEl = (m) => m ? <div style={{ fontSize: 12, color: '#EF4444', marginTop: 4 }}>{m}</div> : null;
  const btn = { height: 48, display: 'flex', alignItems: 'center', justifyContent: 'center', background: '#E8751A', color: 'white', borderRadius: 12, fontSize: 16, fontWeight: 700, textDecoration: 'none', border: 'none' };
  const busy = state === 'opening' || state === 'checking';

  return (
    <div style={{ minHeight: '100vh', background: '#F8FAFF' }}>
      <LandingNavbar />
      <div style={{ maxWidth: 960, margin: '0 auto', padding: '96px 18px 48px', display: 'grid', gap: 28, gridTemplateColumns: 'repeat(auto-fit, minmax(300px, 1fr))', alignItems: 'start' }}>
        <div>
          <div style={{ fontSize: 13, fontWeight: 700, color: '#E8751A', textTransform: 'uppercase', letterSpacing: 0.6, marginBottom: 8 }}>{t.kicker}</div>
          <h1 style={{ fontFamily: 'var(--font-heading)', fontSize: 32, lineHeight: 1.2, color: '#0A1628', margin: '0 0 12px' }}>{t.title}</h1>
          <p style={{ fontSize: 16, color: '#4B5563', lineHeight: 1.6, margin: '0 0 16px' }}>{t.sub}</p>
          <ul style={{ listStyle: 'none', padding: 0, margin: '0 0 18px', display: 'grid', gap: 8 }}>
            {t.points.map(p => (
              <li key={p} style={{ fontSize: 15, color: '#0A1628' }}><span style={{ color: '#059669', fontWeight: 700, marginRight: 8 }}>✓</span>{p}</li>
            ))}
          </ul>
          <Link to="/free-paper?from=booklet" style={{ color: '#1E40AF', fontWeight: 600, fontSize: 14 }}>{t.freeFirst} →</Link>
        </div>

        <div style={{ background: 'white', borderRadius: 20, padding: '26px 22px', boxShadow: '0 4px 24px rgba(10,22,40,0.10)' }}>
          {(state === 'done' || state === 'failed') ? (
            <div style={{ display: 'flex', flexDirection: 'column', gap: 14 }}>
              <div style={{ fontSize: 22, fontWeight: 700, color: '#0A1628' }}>{state === 'done' ? t.doneTitle : t.failTitle}</div>
              <p style={{ fontSize: 15, color: '#4B5563', margin: 0, lineHeight: 1.6 }}>{state === 'done' ? t.doneText : t.failText}</p>
              {state === 'done' && result?.downloadUrl && (
                <a href={result.downloadUrl} onClick={() => track('booklet_paid_download', { child_class: cls })} style={btn}>{t.download}</a>
              )}
              {result?.paymentId && <div style={{ fontSize: 13, color: '#6B7280' }}>{t.payId}: {result.paymentId}</div>}
              <a href={SUPPORT_WA} target="_blank" rel="noopener noreferrer" style={{ color: '#059669', fontWeight: 600, fontSize: 14 }}>{t.help}</a>
            </div>
          ) : scoreMode && score === null ? (
            <div style={{ display: 'flex', flexDirection: 'column', gap: 12 }}>
              <div style={{ fontSize: 13, fontWeight: 700, color: '#E8751A', textTransform: 'uppercase', letterSpacing: 0.6 }}>{t.scoreKicker}</div>
              <div style={{ fontSize: 20, fontWeight: 700, color: '#0A1628', lineHeight: 1.35 }}>{t.scoreQ}</div>
              <div style={{ display: 'grid', gridTemplateColumns: 'repeat(4, 1fr)', gap: 8 }}>
                {[0, 1, 2, 3, 4, 5, 6, 7].map(n => (
                  <button key={n} type="button" onClick={() => { setScore(n); track('booklet_score', { score: n, child_class: cls || 'unknown', from }); }}
                    style={{ height: 52, borderRadius: 12, border: '1.5px solid rgba(30,64,175,0.2)', background: 'white', fontSize: 20, fontWeight: 700, color: '#0A1628', cursor: 'pointer' }}>
                    {n}
                  </button>
                ))}
              </div>
              <div style={{ fontSize: 13, color: '#6B7280' }}>{t.scoreHint}</div>
            </div>
          ) : inApp ? (
            <p style={{ fontSize: 15, color: '#0A1628', lineHeight: 1.6, margin: 0 }}>{t.twa}</p>
          ) : (
            <form onSubmit={pay} style={{ display: 'flex', flexDirection: 'column', gap: 14 }}>
              {scoreMode && score !== null && (
                <div style={{ background: '#FFF4EA', borderRadius: 12, padding: '12px 14px' }}>
                  <div style={{ fontSize: 15, color: '#0A1628', lineHeight: 1.5, fontWeight: 600 }}>{scoreLine}</div>
                  <button type="button" onClick={() => setScore(null)} style={{ background: 'none', border: 'none', padding: 0, marginTop: 6, color: '#1E40AF', fontSize: 13, cursor: 'pointer', textDecoration: 'underline' }}>{t.scoreChange}</button>
                </div>
              )}
              <div style={{ display: 'flex', alignItems: 'baseline', gap: 10 }}>
                <div style={{ fontSize: 34, fontWeight: 800, color: '#0A1628' }}>{t.price}</div>
                <div style={{ fontSize: 13, color: '#6B7280' }}>{t.priceNote}</div>
              </div>
              <div>
                <label style={lbl}>{t.cls}</label>
                <select value={cls} onChange={e => setCls(e.target.value)} style={{ ...inp(errors.cls), appearance: 'none', cursor: 'pointer' }}>
                  <option value="">{t.pick}</option>
                  {CLASSES.map(c => <option key={c} value={c}>Class {c}</option>)}
                </select>
                {errEl(errors.cls)}
              </div>
              <div>
                <label style={lbl}>{t.wa}</label>
                <div style={{ display: 'flex', gap: 8 }}>
                  <div style={{ ...inp(false), width: 64, display: 'flex', alignItems: 'center', justifyContent: 'center', color: '#4B5563' }}>+91</div>
                  <input value={wa} onChange={e => setWa(e.target.value.replace(/\D/g, '').slice(0, 10))} inputMode="numeric" autoComplete="tel-national" placeholder="98765 43210" style={inp(errors.wa)} />
                </div>
                {errEl(errors.wa)}
              </div>
              <div>
                <label style={lbl}>{t.name}</label>
                <input value={name} onChange={e => setName(e.target.value)} autoComplete="name" style={inp(false)} />
              </div>
              <button type="submit" disabled={busy} style={{ ...btn, background: busy ? '#6B7280' : '#E8751A', cursor: busy ? 'not-allowed' : 'pointer' }}>
                {state === 'opening' ? t.opening : state === 'checking' ? t.checking : (scoreMode ? t.scoreUnlock : t.btn)}
              </button>
              {errEl(errors.pay)}
              <p style={{ fontSize: 12, color: '#6B7280', margin: 0, lineHeight: 1.5 }}>{t.secure}</p>
            </form>
          )}
        </div>
      </div>
      <Footer />
    </div>
  );
}
