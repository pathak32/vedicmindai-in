import React, { useState, useEffect } from 'react';
import { track } from '@/lib/track';
import { useNavigate, useSearchParams, Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import { toast } from 'sonner';
import { useVedicAuth } from '@/lib/VedicAuthContext';
import { useLanguage } from '@/lib/LanguageContext';
import { validateMobileForCountry, validateCustomCountryCode, resolveCountryInfo, DEFAULT_COUNTRY } from '@/lib/countryCodes';
import MobileNumberInput from '@/components/MobileNumberInput';
import WhatsAppLogin from '@/components/auth/WhatsAppLogin';

// ─── Helpers ────────────────────────────────────────────────────────────────
function validateMobile(m, countryCode) {
  return validateMobileForCountry(m, countryCode || DEFAULT_COUNTRY.code);
}
function validateDOB(d) { return /^\d{2}\/\d{2}\/\d{4}$/.test(d); }
// True when a DD/MM/YYYY date of birth makes the person under 18 today.
function isUnder18(dob) {
  if (!validateDOB(dob)) return false;
  const [d, m, y] = dob.split('/').map(Number);
  const birth = new Date(y, m - 1, d);
  const eighteen = new Date(y + 18, m - 1, d);
  return eighteen > new Date() && birth <= new Date();
}


// ─── Sign Up Form ────────────────────────────────────────────────────────────
// One short screen: name, student or parent, class, mobile, password.
// Students also give a date of birth, because under-18 accounts need a
// parent's approval (ProtectedRoute sends them to /consent). Everything else
// (recovery question, WhatsApp, email) is asked later on the dashboard by
// FinishAccountCard. Referral code is prefilled from /ref links and stays
// behind a small "Have a referral code?" link.
function SignUpForm({ onSwitchTab }) {
  const { t } = useLanguage();
  const { signUpWithPassword } = useVedicAuth();
  const navigate = useNavigate();
  const [searchParams] = useSearchParams();
  const redirectTo = searchParams.get('redirect');
  const [name, setName]       = useState('');
  const [mobile, setMobile]   = useState('');
  const [countryCode, setCountryCode] = useState(DEFAULT_COUNTRY.code);
  const [customCountryCode, setCustomCountryCode] = useState("");
  const [dob, setDob]         = useState('');
  const [referralCode, setReferralCode] = useState(() => {
    // Auto-fill from referral URL if user came via /ref/:code
    return localStorage.getItem('vedicmind_ref') || '';
  });
  const [showReferral, setShowReferral] = useState(false);
  const [password, setPassword] = useState('');
  const [parentMobile, setParentMobile] = useState('');
  const [showPass, setShowPass] = useState(false);
  const [userType, setUserType] = useState(''); // 'student' or 'parent'
  const [grade, setGrade] = useState('');
  const [customGrade, setCustomGrade] = useState('');
  const [errors, setErrors]   = useState({});
  const [loading, setLoading] = useState(false);

  const isStudent = userType === 'student';
  const needsParent = isStudent && validateDOB(dob) && isUnder18(dob);

  const validate = () => {
    const e = {};
    if (!name.trim())            e.name     = t('authErrNameRequired');
    if (!userType)               e.userType = t('authErrSelectType');
    if (!grade)                  e.grade    = userType === 'parent' ? t('authErrChildClassRequired') : t('authErrYourClassRequired');
    if (grade === 'other' && !customGrade.trim()) e.grade = t('authErrSpecifyClass');
    if (isStudent && !validateDOB(dob)) e.dob = t('authErrDobFormat');
    if (needsParent && !/^[6-9]\d{9}$/.test(parentMobile)) e.parentMobile = t('authErrParentMobile');
    if (!validateMobile(mobile, countryCode)) e.mobile = t('authErrValidMobile');
    if (countryCode === 'OTHER' && !validateCustomCountryCode(customCountryCode)) e.mobile = t('authErrValidCountryCode');
    if (!password || password.length < 8) e.password = t('authErrMin8');
    return e;
  };

  const handleSignUp = async () => {
    const e = validate();
    setErrors(e);
    if (Object.keys(e).length) return;
    setLoading(true);
    try {
      const mobileCountryInfo = resolveCountryInfo(countryCode, customCountryCode);
      const fullMobile = `${mobileCountryInfo.code}${mobile}`;
      await signUpWithPassword({
        name: name.trim(),
        mobile: fullMobile,
        countryCode: mobileCountryInfo.code,
        countryName: mobileCountryInfo.name,
        dob: isStudent ? dob : null,
        email: null,
        referralCode: referralCode.trim() || null,
        password,
        securityQuestion: null,
        securityAnswer: null,
        // WhatsApp defaults to the login mobile; it can be changed later.
        whatsapp: fullMobile,
        userType,
        grade: grade === 'other' ? customGrade.trim() : grade,
        parentMobile: needsParent ? parentMobile : null,
      });
      toast.success(t('authToastAccountCreated'));
      track('sign_up', { method: 'password', user_type: userType, form: 'short' });
      localStorage.removeItem('vedicmind_ref');
      navigate(redirectTo || '/dashboard');
    } catch (err) {
      toast.error(err.message || t('authToastSignupFailed'));
    } finally {
      setLoading(false);
    }
  };

  const inp = (err) => ({
    height: 44, width: '100%', padding: '0 14px', borderRadius: 12,
    border: `1.5px solid ${err ? '#EF4444' : 'rgba(30,64,175,0.2)'}`,
    fontSize: 15, outline: 'none', fontFamily: 'var(--font-body)',
    color: '#0A1628', background: 'white', boxSizing: 'border-box',
  });

  return (
    <div style={{ display: 'flex', flexDirection: 'column', gap: 14 }}>
      {/* Name */}
      <div>
        <label style={lbl}>{t('authFullName')}</label>
        <input value={name} onChange={e => setName(e.target.value)}
          placeholder="Hitesh Pathak" style={inp(errors.name)} autoFocus />
        {errors.name && <Err>{errors.name}</Err>}
      </div>

      {/* Student or Parent */}
      <div>
        <label style={lbl}>{t('authIAmA')}</label>
        <div style={{ display:'flex', gap:10 }}>
          {['student','parent'].map(type => (
            <button key={type} type="button"
              onClick={() => { setUserType(type); setGrade(''); }}
              style={{
                flex:1, height:44, borderRadius:12, border: userType===type ? '2px solid #0A1628' : '1.5px solid rgba(30,64,175,0.2)',
                background: userType===type ? '#0A1628' : 'white',
                color: userType===type ? 'white' : '#4B5563',
                fontFamily:'var(--font-body)', fontSize:14, fontWeight:600, cursor:'pointer',
              }}>
              {type === 'student' ? t('authStudent') : t('authParent')}
            </button>
          ))}
        </div>
        {errors.userType && <Err>{errors.userType}</Err>}
      </div>

      {/* Grade — shown only after user type is selected */}
      {userType && (
        <div>
          <label style={lbl}>
            {userType === 'parent' ? t('authChildClass') : t('authYourClass')}
          </label>
          <select value={grade} onChange={e => { setGrade(e.target.value); setCustomGrade(''); }}
            style={{ ...inp(errors.grade), appearance:'none', cursor:'pointer' }}>
            <option value="">{t('authSelectClass')}</option>
            <option disabled style={{ color:'#9CA3AF', fontSize:12 }}>{t('authEarlyYears')}</option>
            <option value="Nursery">{t('authNursery')}</option>
            <option value="1">{t('authClassWord')} 1</option>
            <option value="2">{t('authClassWord')} 2</option>
            <option disabled style={{ color:'#9CA3AF', fontSize:12 }}>{t('authPrimarySupported')}</option>
            {['3','4','5','6','7','8','9','10'].map(g => (
              <option key={g} value={g}>{t('authClassWord')} {g}</option>
            ))}
            <option disabled style={{ color:'#9CA3AF', fontSize:12 }}>{t('authSeniorSecondary')}</option>
            <option value="11">{t('authClassWord')} 11</option>
            <option value="12">{t('authClassWord')} 12</option>
            <option disabled style={{ color:'#9CA3AF', fontSize:12 }}>{t('authCompetitivePrep')}</option>
            <option value="JEE">{t('authJEE')}</option>
            <option value="NEET">{t('authNEET')}</option>
            <option value="SSC">{t('authSSC')}</option>
            <option value="other">{t('authOtherSpecify')}</option>
          </select>
          {grade === 'other' && (
            <input
              value={customGrade}
              onChange={e => setCustomGrade(e.target.value)}
              placeholder={t('authCustomGradePlaceholder')}
              style={{ ...inp(false), marginTop: 8 }}
              autoFocus
            />
          )}
          {errors.grade && <Err>{errors.grade}</Err>}
        </div>
      )}

      {/* Student's date of birth (needed for parent approval under 18) */}
      {isStudent && (
        <div>
          <label style={lbl}>{t('authDOB')}</label>
          <input value={dob}
            onChange={e => {
              const raw = e.target.value.replace(/\D/g,'').slice(0,8);
              let v = raw;
              if (raw.length > 4) v = raw.slice(0,2) + '/' + raw.slice(2,4) + '/' + raw.slice(4);
              else if (raw.length > 2) v = raw.slice(0,2) + '/' + raw.slice(2);
              setDob(v);
            }}
            inputMode="numeric" placeholder="DD/MM/YYYY" style={inp(errors.dob)} maxLength={10} />
          {errors.dob && <Err>{errors.dob}</Err>}
        </div>
      )}

      {/* Parent or guardian mobile, required only for students under 18 */}
      {needsParent && (
        <div>
          <label style={lbl}>{t('authParentMobileLabel')}</label>
          <input value={parentMobile}
            onChange={e => setParentMobile(e.target.value.replace(/\D/g, '').slice(0, 10))}
            inputMode="numeric" placeholder={t('authParentMobilePlaceholder')} style={inp(errors.parentMobile)} />
          {errors.parentMobile && <Err>{errors.parentMobile}</Err>}
        </div>
      )}

      {/* Mobile */}
      <div>
        <label style={lbl}>{t('authMobileNumber')}</label>
        <MobileNumberInput
          countryCode={countryCode}
          onCountryCodeChange={setCountryCode}
          customCountryCode={customCountryCode}
          onCustomCountryCodeChange={setCustomCountryCode}
          mobile={mobile}
          onMobileChange={setMobile}
          placeholder={t('authMobilePlaceholder')}
          hasError={!!errors.mobile}
        />
        {errors.mobile && <Err>{errors.mobile}</Err>}
      </div>

      {/* Password */}
      <div>
        <label style={lbl}>{t('authPassword')}</label>
        <div style={{ position:'relative' }}>
          <input type={showPass?'text':'password'} value={password}
            onChange={e => setPassword(e.target.value)}
            placeholder={t('authPasswordPlaceholderMin')}
            style={{ ...inp(errors.password), paddingRight:44 }} />
          <button type="button" onClick={() => setShowPass(!showPass)}
            style={{ position:'absolute', right:12, top:'50%', transform:'translateY(-50%)', background:'none', border:'none', cursor:'pointer', fontSize:16, color:'#6B7280' }}>
            {showPass ? '🙈' : '👁'}
          </button>
        </div>
        {errors.password && <Err>{errors.password}</Err>}
      </div>

      {/* Referral code: prefilled from /ref links, otherwise behind a small link */}
      {referralCode && !showReferral ? (
        <p style={{ fontSize:12, color:'#059669', margin:0 }}>
          {t('authReferralApplied')} <strong>{referralCode}</strong>{' '}
          <button type="button" onClick={() => setShowReferral(true)} style={{ background:'none', border:'none', color:'#3B82F6', fontSize:12, cursor:'pointer', padding:0 }}>{t('authChange')}</button>
        </p>
      ) : showReferral ? (
        <div>
          <label style={lbl}>{t('authReferralCode')} <span style={{ color:'#9CA3AF', fontSize:12 }}>{t('authOptional')}</span></label>
          <input type="text" value={referralCode} onChange={e => setReferralCode(e.target.value)}
            placeholder={t('authReferralPlaceholder')} style={inp(false)} />
        </div>
      ) : (
        <button type="button" onClick={() => setShowReferral(true)}
          style={{ alignSelf:'flex-start', background:'none', border:'none', color:'#3B82F6', fontSize:13, cursor:'pointer', padding:0 }}>
          {t('authHaveReferral')}
        </button>
      )}

      <button type="button" onClick={handleSignUp} disabled={loading}
        style={{ width:'100%', height:46, background: loading?'#6B7280':'#0A1628', color:'white', border:'none', borderRadius:12, fontSize:15, fontWeight:700, cursor: loading?'not-allowed':'pointer', marginTop:4 }}>
        {loading ? t('authCreatingAccount') : t('authCreateAccount')}
      </button>
      <p style={{ textAlign:'center', fontSize:12, color:'#9CA3AF', margin:0 }}>
        {t('authShortFormNote')}
      </p>
    </div>
  );
}

// ─── Sign In Form ────────────────────────────────────────────────────────────
function SignInForm({ onSwitchTab, onPinSetupChange }) {
  const { t } = useLanguage();
  const { signInWithPassword } = useVedicAuth();
  const navigate = useNavigate();
  const [searchParams] = useSearchParams();
  const redirectTo = searchParams.get('redirect');
  const [mobile, setMobile]   = useState('');
  const [countryCode, setCountryCode] = useState(DEFAULT_COUNTRY.code);
  const [customCountryCode, setCustomCountryCode] = useState('');
  const [password, setPassword] = useState('');
  const [showPass, setShowPass] = useState(false);
  const [errors, setErrors]   = useState({});
  const [loading, setLoading] = useState(false);
  const [showWhatsApp, setShowWhatsApp] = useState(false);
  const handleSignIn = async () => {
    const e = {};
    if (!validateMobile(mobile, countryCode)) e.mobile = t('authErrValidMobile');
    if (countryCode === 'OTHER' && !validateCustomCountryCode(customCountryCode)) e.mobile = t('authErrValidCountryCode');
    if (!password)               e.password = t('authErrPasswordRequired');
    setErrors(e);
    if (Object.keys(e).length) return;
    setLoading(true);
    try {
      const countryInfo = resolveCountryInfo(countryCode, customCountryCode);
      await signInWithPassword({ mobile: `${countryInfo.code}${mobile}`, password });
      toast.success(t('authToastWelcomeBack'));
      navigate(redirectTo || '/dashboard');
    } catch (err) {
      toast.error(err.message || t('authToastLoginFailed'));
    } finally {
      setLoading(false);
    }
  };
  const inp = (err) => ({
    height:44, width:'100%', padding:'0 14px', borderRadius:12,
    border:`1.5px solid ${err?'#EF4444':'rgba(30,64,175,0.2)'}`,
    fontSize:15, outline:'none', fontFamily:'var(--font-body)',
    color:'#0A1628', background:'white', boxSizing:'border-box',
  });
  if (showWhatsApp) {
    return (
      <WhatsAppLogin
        onBack={(target) => (target === 'signup' ? onSwitchTab() : setShowWhatsApp(false))}
        onPinSetupChange={onPinSetupChange}
      />
    );
  }

  return (
    <div style={{ display:'flex', flexDirection:'column', gap:16 }}>
      <div>
        <label style={lbl}>{t('authMobileNumber')}</label>
        <MobileNumberInput
          countryCode={countryCode}
          onCountryCodeChange={setCountryCode}
          customCountryCode={customCountryCode}
          onCustomCountryCodeChange={setCustomCountryCode}
          mobile={mobile}
          onMobileChange={setMobile}
          placeholder={t('authMobilePlaceholder')}
          hasError={!!errors.mobile}
        />
        {errors.mobile && <Err>{errors.mobile}</Err>}
      </div>
      <div>
        <label style={lbl}>{t('authPassword')}</label>
        <div style={{ position:'relative' }}>
          <input type={showPass?'text':'password'} value={password}
            onChange={e => setPassword(e.target.value)}
            placeholder={t('authYourPassword')}
            style={{ ...inp(errors.password), paddingRight:44 }} />
          <button type="button" onClick={() => setShowPass(!showPass)}
            style={{ position:'absolute', right:12, top:'50%', transform:'translateY(-50%)', background:'none', border:'none', cursor:'pointer', fontSize:16, color:'#6B7280' }}>
            {showPass ? '🙈' : '👁'}
          </button>
        </div>
        {errors.password && <Err>{errors.password}</Err>}
      </div>
      <div style={{ textAlign:'right' }}>
        <button type="button" onClick={() => navigate('/forgot-password')}
          style={{ background:'none', border:'none', cursor:'pointer', fontSize:13, color:'#3B82F6', fontWeight:600 }}>
          {t('forgotPassword')}
        </button>
      </div>
      <button type="button" onClick={handleSignIn} disabled={loading}
        style={{ width:'100%', height:46, background: loading?'#6B7280':'#0A1628', color:'white', border:'none', borderRadius:12, fontSize:15, fontWeight:700, cursor: loading?'not-allowed':'pointer' }}>
        {loading ? t('authSigningIn') : t('authSignInSubmit')}
      </button>
      <div style={{ display:'flex', alignItems:'center', gap:10, color:'#9CA3AF', fontSize:12 }}>
        <span style={{ flex:1, height:1, background:'#E5E7EB' }} />or<span style={{ flex:1, height:1, background:'#E5E7EB' }} />
      </div>
      <button type="button" onClick={() => setShowWhatsApp(true)}
        style={{ width:'100%', height:46, background:'white', color:'#0A1628', border:'2px solid #0A1628', borderRadius:12, fontSize:15, fontWeight:700, cursor:'pointer' }}>
        Login with WhatsApp OTP
      </button>
    </div>
  );
}
// ─── Shared styles ───────────────────────────────────────────────────────────
const lbl = { display:'block', fontSize:13, fontWeight:600, color:'#374151', marginBottom:4 };
const Err = ({ children }) => <p style={{ color:'#EF4444', fontSize:12, margin:'3px 0 0' }}>{children}</p>;

// ─── Main AuthPage ───────────────────────────────────────────────────────────
export default function AuthPage() {
  const { t } = useLanguage();
  const [searchParams] = useSearchParams();
  // "Start free" buttons link to /auth?mode=signup so new visitors land on Sign Up.
  const [tab, setTab] = useState(() => (searchParams.get('mode') === 'signup' ? 'signup' : 'signin'));
  // True while a WhatsApp login is choosing a PIN. Keeps the page here until it's saved.
  const [pinSetupPending, setPinSetupPending] = useState(false);
  const { user, loading } = useVedicAuth();
  const navigate = useNavigate();
  const redirectTo = searchParams.get('redirect');

  // Keep the sign-in page out of Google's results. Google had indexed it,
  // and a "Sign In" result tells a new searcher nothing about the product.
  // (vercel.json also sends an X-Robots-Tag: noindex header for /auth.)
  useEffect(() => {
    let tag = document.querySelector('meta[name="robots"]');
    const created = !tag;
    if (!tag) {
      tag = document.createElement('meta');
      tag.setAttribute('name', 'robots');
      document.head.appendChild(tag);
    }
    const previous = tag.getAttribute('content');
    tag.setAttribute('content', 'noindex, follow');
    return () => {
      if (created) tag.remove();
      else if (previous) tag.setAttribute('content', previous);
    };
  }, []);

  useEffect(() => {
    if (!loading && user && !pinSetupPending) navigate(redirectTo || '/dashboard', { replace: true });
  }, [user, loading, pinSetupPending]);

  if (loading) return null;
  if (user && !pinSetupPending) return null;

  const tabBtn = (t) => ({
    flex:1, minHeight:44, border:'none', cursor:'pointer', borderRadius:8, padding:'10px 16px',
    fontFamily:'var(--font-body)', fontSize:14, fontWeight:600, transition:'all 0.2s',
    background: tab===t ? 'white' : 'transparent',
    color: tab===t ? '#0A1628' : '#4B5563',
    boxShadow: tab===t ? '0 1px 4px rgba(0,0,0,0.12)' : 'none',
  });

  return (
    <div style={{ display:'flex', flexDirection:'row', minHeight:'100vh', width:'100%', overflowX:'hidden' }}>
      <style>{`
        @media (max-width: 640px) {
          .auth-left { display: none !important; }
          .auth-right { width: 100% !important; padding: 16px !important; }
          .auth-card { padding: 20px 16px !important; }
        }
      `}</style>

      {/* Left panel */}
      <div className="auth-left" style={{
        width:'50%', background:'linear-gradient(135deg, #0A1628 0%, #0D2252 60%, #1E40AF 100%)',
        display:'flex', flexDirection:'column', alignItems:'center', justifyContent:'center',
        padding:'48px 40px', position:'relative', overflow:'hidden',
      }}>
        {[
          { text:'73×97=7081', style:{ top:'15%', left:'10%' } },
          { text:'√1764=42',   style:{ top:'55%', right:'8%' } },
          { text:'25²=625',    style:{ bottom:'20%', left:'15%' } },
        ].map(({ text, style }) => (
          <span key={text} style={{ position:'absolute', fontFamily:'var(--font-mono)', fontSize:13, color:'rgba(255,255,255,0.07)', userSelect:'none', pointerEvents:'none', ...style }}>{text}</span>
        ))}
        <div style={{ position:'relative', zIndex:2, textAlign:'center', maxWidth:360 }}>
          <img src="/icons/icon-192.png" alt="VedicMindAI" width={72} height={72} style={{ display:'block', margin:'0 auto 24px', borderRadius:18 }} />
          <h2 className="font-heading" style={{ fontSize:34, fontWeight:700, color:'white', lineHeight:1.2, marginBottom:24, whiteSpace:'pre-line' }}>
            {t('authHeroTagline')}
          </h2>
          <div style={{ display:'flex', flexDirection:'column', gap:14, textAlign:'left' }}>
            {[
              t('authHeroPoint1'),
              t('authHeroPoint2'),
              t('authHeroPoint3'),
              t('authHeroPoint4'),
              t('authHeroPoint5'),
            ].map(point => (
              <div key={point} style={{ display:'flex', alignItems:'center', gap:12 }}>
                <div style={{ width:20, height:20, borderRadius:'50%', background:'rgba(255,255,255,0.15)', display:'flex', alignItems:'center', justifyContent:'center', flexShrink:0, fontSize:11, color:'white' }}>✓</div>
                <span style={{ fontFamily:'var(--font-body)', fontSize:14, color:'rgba(255,255,255,0.85)' }}>{point}</span>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* Right panel */}
      <div className="auth-right" style={{ width:'50%', background:'white', display:'flex', alignItems:'flex-start', justifyContent:'center', padding:'32px 24px', minHeight:'100vh', boxSizing:'border-box', overflowY:'auto' }}>
        <div className="w-full max-w-md">
          {/* Home navigation */}
      <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', marginBottom: 20 }}>
        <Link to="/" style={{ display: 'inline-flex', alignItems: 'center', gap: 6, color: '#0A1628', fontFamily: 'DM Sans, sans-serif', fontSize: 14, fontWeight: 600, textDecoration: 'none', opacity: 0.75 }} onMouseEnter={e => e.currentTarget.style.opacity=1} onMouseLeave={e => e.currentTarget.style.opacity=0.75}>
          ← Back to Home
        </Link>
        <span style={{ fontFamily: 'Playfair Display, serif', fontWeight: 700, fontSize: 16, color: '#0A1628' }}>VedicMind</span>
      </div>
            <div className="glass-card auth-card" style={{ padding:'28px 24px' }}>
            {/* Tabs */}
            <div style={{ display:'flex', background:'#F0F4FF', borderRadius:12, padding:4, marginBottom:24 }}>
              <button type="button" style={tabBtn('signin')} onClick={() => setTab('signin')}>{t('signIn')}</button>
              <button type="button" style={tabBtn('signup')} onClick={() => setTab('signup')}>{t('signUp')}</button>
            </div>

            {tab === 'signin'
              ? <SignInForm onSwitchTab={() => setTab('signup')} onPinSetupChange={setPinSetupPending} />
              : <SignUpForm onSwitchTab={() => setTab('signin')} />
            }
          </div>

          <p style={{ textAlign:'center', fontSize:13, color:'#6B7280', marginTop:16 }}>
            {tab === 'signin' ? t('authDontHaveAccount') : t('authAlreadyHaveAccount')}
            <button type="button" onClick={() => setTab(tab==='signin'?'signup':'signin')}
              style={{ background:'none', border:'none', cursor:'pointer', color:'#3B82F6', fontWeight:700, fontSize:13 }}>
              {tab === 'signin' ? t('signUp') : t('signIn')}
            </button>
          </p>
        </div>
      </div>
    </div>
  );
}