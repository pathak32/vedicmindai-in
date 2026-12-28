import React, { useState } from 'react';
import { toast } from 'sonner';
import { useVedicAuth } from '@/lib/VedicAuthContext';
import { useLanguage } from '@/lib/LanguageContext';
import { getSupabase } from '@/lib/supabaseClient';
import { track } from '@/lib/track';

// Sign-up now asks only the essentials. This card asks the rest later:
// a recovery question (used by Forgot Password), a WhatsApp number if it is
// different from the login mobile, and an optional email.
// Shown only to accounts without a recovery question, so older accounts
// never see it. "Later" hides it for this browser session.
export default function FinishAccountCard() {
  const { profile, refreshProfile } = useVedicAuth();
  const { t } = useLanguage();
  const [hidden, setHidden] = useState(() => {
    try { return sessionStorage.getItem('vm_finish_account_later') === '1'; } catch { return false; }
  });
  const [secQ, setSecQ] = useState('');
  const [secA, setSecA] = useState('');
  const [whatsapp, setWhatsapp] = useState('');
  const [email, setEmail] = useState('');
  const [errors, setErrors] = useState({});
  const [saving, setSaving] = useState(false);

  if (hidden || !profile || !profile.id || profile.security_question) return null;

  const later = () => {
    try { sessionStorage.setItem('vm_finish_account_later', '1'); } catch {}
    track('finish_account_later');
    setHidden(true);
  };

  const save = async () => {
    const e = {};
    if (!secQ) e.secQ = t('authErrSecQRequired');
    if (!secA.trim()) e.secA = t('authErrSecARequired');
    const wa = whatsapp.replace(/\D/g, '');
    if (wa && !/^[6-9]\d{9}$/.test(wa)) e.whatsapp = t('authErrValidWhatsapp');
    setErrors(e);
    if (Object.keys(e).length) return;
    setSaving(true);
    try {
      const updates = {
        security_question: secQ,
        security_answer: secA.trim().toLowerCase(),
        updated_at: new Date().toISOString(),
      };
      if (wa) updates.whatsapp = `+91${wa}`;
      if (email.trim()) updates.email = email.trim();
      const sb = await getSupabase();
      const { error } = await sb.from('profiles').update(updates).eq('id', profile.id);
      if (error) throw error;
      track('finish_account_saved', { added_whatsapp: !!wa, added_email: !!email.trim() });
      toast.success(t('finSaved'));
      await refreshProfile();
    } catch {
      toast.error(t('finErrSave'));
    } finally {
      setSaving(false);
    }
  };

  const inp = (err) => ({
    height: 42, width: '100%', padding: '0 12px', borderRadius: 10,
    border: `1.5px solid ${err ? '#EF4444' : 'rgba(30,64,175,0.2)'}`,
    fontSize: 14, outline: 'none', fontFamily: 'var(--font-body)',
    color: '#0A1628', background: 'white', boxSizing: 'border-box',
  });
  const lbl = { display: 'block', fontSize: 12, fontWeight: 600, color: '#374151', marginBottom: 4 };
  const err = (m) => m ? <div style={{ fontSize: 12, color: '#EF4444', marginTop: 4 }}>{m}</div> : null;

  return (
    <div style={{ background: 'white', border: '1px solid #BFDBFE', borderRadius: 16, padding: '16px 18px', margin: '12px 16px', boxShadow: '0 2px 12px rgba(30,64,175,0.06)' }}>
      <div style={{ fontWeight: 700, fontSize: 16, color: '#0A1628', marginBottom: 4 }}>{t('finTitle')}</div>
      <div style={{ fontSize: 13, color: '#4B5563', lineHeight: 1.5, marginBottom: 12 }}>{t('finText')}</div>
      <div style={{ display: 'grid', gap: 10, gridTemplateColumns: 'repeat(auto-fit, minmax(220px, 1fr))' }}>
        <div>
          <label style={lbl}>{t('authSecurityQuestion')}</label>
          <select value={secQ} onChange={e => setSecQ(e.target.value)} style={{ ...inp(errors.secQ), appearance: 'none', cursor: 'pointer' }}>
            <option value="">{t('authSelectQuestion')}</option>
            <option>{t('authSecQ1')}</option>
            <option>{t('authSecQ2')}</option>
            <option>{t('authSecQ3')}</option>
            <option>{t('authSecQ4')}</option>
            <option>{t('authSecQ5')}</option>
          </select>
          {err(errors.secQ)}
        </div>
        <div>
          <label style={lbl}>{t('authAnswer')}</label>
          <input value={secA} onChange={e => setSecA(e.target.value)} placeholder={t('authAnswerPlaceholder')} style={inp(errors.secA)} />
          {err(errors.secA)}
        </div>
        <div>
          <label style={lbl}>{t('finWhatsapp')}</label>
          <input value={whatsapp} onChange={e => setWhatsapp(e.target.value.replace(/\D/g, '').slice(0, 10))} inputMode="numeric" placeholder="10-digit number" style={inp(errors.whatsapp)} />
          {err(errors.whatsapp)}
        </div>
        <div>
          <label style={lbl}>{t('finEmailOptional')}</label>
          <input type="email" value={email} onChange={e => setEmail(e.target.value)} placeholder="you@email.com" style={inp(false)} />
        </div>
      </div>
      <div style={{ display: 'flex', gap: 10, marginTop: 12 }}>
        <button type="button" onClick={save} disabled={saving}
          style={{ height: 42, padding: '0 22px', background: saving ? '#6B7280' : '#0A1628', color: 'white', border: 'none', borderRadius: 10, fontWeight: 700, fontSize: 14, cursor: saving ? 'not-allowed' : 'pointer' }}>
          {saving ? t('finSaving') : t('finSave')}
        </button>
        <button type="button" onClick={later}
          style={{ height: 42, padding: '0 16px', background: 'white', color: '#4B5563', border: '1.5px solid rgba(30,64,175,0.2)', borderRadius: 10, fontWeight: 600, fontSize: 14, cursor: 'pointer' }}>
          {t('finLater')}
        </button>
      </div>
    </div>
  );
}
