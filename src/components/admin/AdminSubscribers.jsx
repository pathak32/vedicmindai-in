import React, { useState, useEffect, useMemo } from 'react';
import { getSupabase } from '@/lib/supabaseClient';

// Paid users: when they subscribed, current status, renewal date and progress, plus
// WhatsApp shortcuts for feedback, renewal reminders and promotions.
// Plan, expiry and the latest payment come from `profiles`; the payment history and
// amounts come from `payments` (supabase/payments.sql). If that table is missing the
// tab still works from `profiles` alone.

const DAY = 86400000;
const FREE_PLANS = ['trial', 'free', '', null, undefined];

const STATUS = {
  active:   { label: 'Active',        bg: '#ECFDF5', color: '#065F46' },
  expiring: { label: 'Expiring soon', bg: '#FEF3C7', color: '#92400E' },
  expired:  { label: 'Expired',       bg: '#FEF2F2', color: '#991B1B' },
  lifetime: { label: 'Lifetime',      bg: '#EEF2FF', color: '#4338CA' },
  unknown:  { label: 'No expiry set', bg: '#F3F4F6', color: '#4B5563' },
};

function statusOf(expiresAt) {
  if (!expiresAt) return { key: 'unknown', days: null };
  const t = new Date(expiresAt).getTime();
  if (new Date(expiresAt).getFullYear() >= 2090) return { key: 'lifetime', days: null };
  const days = Math.ceil((t - Date.now()) / DAY);
  if (days < 0) return { key: 'expired', days };
  if (days <= 7) return { key: 'expiring', days };
  return { key: 'active', days };
}

const fmtDate = (d) => (d ? new Date(d).toLocaleDateString('en-IN') : '—');
const rupees = (paise) => (paise == null ? null : `₹${Math.round(paise / 100)}`);

function waLink(mobile, text) {
  const digits = String(mobile || '').replace(/\D/g, '');
  if (!digits) return null;
  const num = digits.length === 10 ? `91${digits}` : digits;
  return `https://wa.me/${num}?text=${encodeURIComponent(text)}`;
}

const MESSAGES = {
  feedback: (n) => `Hi ${n}, this is the VedicMind AI team. Thank you for subscribing! How is your learning going? We'd love your feedback on what you like and what we can improve.`,
  renew: (n, d) => `Hi ${n}, your VedicMind AI plan ${d} . Renew to keep your lessons, quizzes and progress going without a break.`,
  promo: (n) => `Hi ${n}, new Vedic Maths, Reasoning and Aptitude chapters are now live on VedicMind AI. Open the app to try them!`,
};

const card = { background: 'white', border: '1px solid #E5E7EB', borderRadius: 12, padding: '12px 16px', flex: '1 1 140px' };
const chip = (on) => ({
  padding: '6px 14px', borderRadius: 100, fontSize: 12, fontWeight: 600, cursor: 'pointer',
  border: `2px solid ${on ? '#6366F1' : '#E5E7EB'}`, background: on ? '#EEF2FF' : 'white', color: on ? '#4338CA' : '#6B7280',
});
const wa = { fontSize: 11, fontWeight: 600, padding: '4px 10px', borderRadius: 8, background: '#25D366', color: 'white', textDecoration: 'none' };

export default function AdminSubscribers() {
  const [profiles, setProfiles] = useState([]);
  const [payments, setPayments] = useState([]);
  const [paymentsMissing, setPaymentsMissing] = useState(false);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');
  const [filter, setFilter] = useState('all');
  const [query, setQuery] = useState('');
  const [openId, setOpenId] = useState(null);

  useEffect(() => { load(); }, []);

  async function load() {
    setLoading(true);
    setError('');
    try {
      const sb = await getSupabase();
      const { data: pro, error: pe } = await sb.from('profiles')
        .select('id, full_name, mobile, created_at, plan, plan_status, plan_expires_at, razorpay_payment_id, xp, lessons_completed')
        .or('razorpay_payment_id.not.is.null,plan.not.in.(trial,free)');
      if (pe) throw pe;
      setProfiles(pro || []);

      const { data: pay, error: payErr } = await sb.from('payments')
        .select('user_id, razorpay_payment_id, plan, amount_paise, paid_at, expires_at, source')
        .order('paid_at', { ascending: false });
      if (payErr) {
        if (payErr.code === '42P01' || payErr.message?.includes('does not exist')) setPaymentsMissing(true);
        setPayments([]);
      } else {
        setPaymentsMissing(false);
        setPayments(pay || []);
      }
    } catch (e) {
      setError(e.message || 'Could not load subscribers');
    } finally {
      setLoading(false);
    }
  }

  const rows = useMemo(() => {
    const byUser = {};
    payments.forEach((p) => { (byUser[p.user_id] ||= []).push(p); });
    return profiles
      .filter((p) => !FREE_PLANS.includes(p.plan) || p.razorpay_payment_id)
      .map((p) => {
        const history = byUser[p.id] || [];
        const first = history[history.length - 1];
        const st = statusOf(p.plan_expires_at);
        return {
          ...p, history, st,
          subscribedOn: first?.paid_at || null,
          lastAmount: history[0]?.amount_paise ?? null,
          renewals: Math.max(0, history.length - 1),
        };
      })
      .sort((a, b) => {
        const rank = { expiring: 0, expired: 1, active: 2, unknown: 3, lifetime: 4 };
        return rank[a.st.key] - rank[b.st.key] || (a.st.days ?? 1e9) - (b.st.days ?? 1e9);
      });
  }, [profiles, payments]);

  const counts = useMemo(() => {
    const c = { active: 0, expiring: 0, expired: 0, lifetime: 0, unknown: 0 };
    rows.forEach((r) => { c[r.st.key] += 1; });
    return c;
  }, [rows]);

  const monthStart = new Date(); monthStart.setDate(1); monthStart.setHours(0, 0, 0, 0);
  const revenueMonth = payments
    .filter((p) => new Date(p.paid_at) >= monthStart && p.amount_paise)
    .reduce((s, p) => s + p.amount_paise, 0);
  const newThisWeek = payments.filter((p) => Date.now() - new Date(p.paid_at).getTime() < 7 * DAY && p.source !== 'backfill').length;

  const q = query.trim().toLowerCase();
  const shown = rows.filter((r) => (filter === 'all' || r.st.key === filter)
    && (!q || (r.full_name || '').toLowerCase().includes(q) || (r.mobile || '').includes(q)));

  return (
    <div style={{ maxWidth: 980 }}>
      <h2 style={{ fontFamily: 'var(--font-heading)', fontSize: 20, marginBottom: 6 }}>💳 Subscribers</h2>
      <p style={{ fontSize: 13, color: '#6B7280', marginBottom: 16 }}>
        Everyone on a paid plan, with renewal dates, progress and quick WhatsApp messages. Expiring and expired users are listed first.
      </p>

      {paymentsMissing && (
        <div style={{ padding: 12, borderRadius: 10, background: '#FEF3C7', border: '1px solid #FDE68A', color: '#92400E', fontSize: 13, marginBottom: 14 }}>
          Payment history isn't set up yet, so subscribe dates and amounts show as —. Run <code>supabase/payments.sql</code> in the Supabase SQL Editor, then reload.
        </div>
      )}
      {error && <div style={{ padding: 12, borderRadius: 10, background: '#FEF2F2', color: '#991B1B', fontSize: 13, marginBottom: 14 }}>❌ {error}</div>}

      <div style={{ display: 'flex', gap: 10, flexWrap: 'wrap', marginBottom: 16 }}>
        <div style={card}><div style={{ fontSize: 12, color: '#6B7280' }}>Paid users</div><div style={{ fontSize: 22, fontWeight: 800 }}>{rows.length}</div></div>
        <div style={card}><div style={{ fontSize: 12, color: '#6B7280' }}>Active</div><div style={{ fontSize: 22, fontWeight: 800, color: '#059669' }}>{counts.active + counts.lifetime}</div></div>
        <div style={card}><div style={{ fontSize: 12, color: '#6B7280' }}>Expiring in 7 days</div><div style={{ fontSize: 22, fontWeight: 800, color: '#D97706' }}>{counts.expiring}</div></div>
        <div style={card}><div style={{ fontSize: 12, color: '#6B7280' }}>Expired</div><div style={{ fontSize: 22, fontWeight: 800, color: '#DC2626' }}>{counts.expired}</div></div>
        {!paymentsMissing && <>
          <div style={card}><div style={{ fontSize: 12, color: '#6B7280' }}>New payments (7 days)</div><div style={{ fontSize: 22, fontWeight: 800 }}>{newThisWeek}</div></div>
          <div style={card}><div style={{ fontSize: 12, color: '#6B7280' }}>Revenue this month</div><div style={{ fontSize: 22, fontWeight: 800 }}>{rupees(revenueMonth) || '₹0'}</div></div>
        </>}
      </div>

      <div style={{ display: 'flex', gap: 8, marginBottom: 14, flexWrap: 'wrap', alignItems: 'center' }}>
        {[['all', 'All'], ['active', 'Active'], ['expiring', 'Expiring soon'], ['expired', 'Expired'], ['lifetime', 'Lifetime']].map(([k, l]) => (
          <button key={k} onClick={() => setFilter(k)} style={chip(filter === k)}>{l}</button>
        ))}
        <input value={query} onChange={(e) => setQuery(e.target.value)} placeholder="Search name or phone"
          style={{ marginLeft: 'auto', padding: '7px 12px', border: '1px solid #E5E7EB', borderRadius: 8, fontSize: 13, minWidth: 180 }} />
        <button onClick={load} style={{ background: '#1e40af', color: 'white', border: 'none', borderRadius: 8, padding: '7px 14px', fontWeight: 600, fontSize: 12, cursor: 'pointer' }}>Refresh</button>
      </div>

      {loading ? <p style={{ color: '#9CA3AF', fontSize: 13 }}>Loading…</p> : shown.length === 0 ? (
        <p style={{ color: '#9CA3AF', fontSize: 13 }}>No subscribers match.</p>
      ) : shown.map((r) => {
        const s = STATUS[r.st.key];
        const name = (r.full_name || 'there').split(' ')[0];
        const renewText = r.st.key === 'expired' ? 'has expired' : r.st.days != null ? `expires on ${fmtDate(r.plan_expires_at)}` : 'is active';
        const open = openId === r.id;
        return (
          <div key={r.id} style={{ background: 'white', border: '1px solid #E5E7EB', borderRadius: 12, padding: '12px 16px', marginBottom: 8 }}>
            <div style={{ display: 'flex', alignItems: 'center', gap: 12, flexWrap: 'wrap' }}>
              <div style={{ flex: '1 1 220px', minWidth: 200 }}>
                <div style={{ fontWeight: 700, color: '#0A1628', fontSize: 14 }}>{r.full_name || 'Unnamed student'}</div>
                <div style={{ fontSize: 12, color: '#6B7280' }}>{r.mobile || '—'} · {r.plan_status || r.plan}</div>
              </div>
              <div style={{ fontSize: 12, color: '#4B5563', flex: '1 1 170px' }}>
                <div>Subscribed: {fmtDate(r.subscribedOn)}{r.lastAmount != null ? ` · ${rupees(r.lastAmount)}` : ''}</div>
                <div>Renews / expires: {r.st.key === 'lifetime' ? 'never' : fmtDate(r.plan_expires_at)}{r.st.days != null && r.st.days >= 0 ? ` (${r.st.days}d left)` : ''}</div>
              </div>
              <div style={{ fontSize: 12, color: '#4B5563', flex: '0 1 110px' }}>
                <div>⭐ {r.xp ?? 0} XP</div>
                <div>📚 {Array.isArray(r.lessons_completed) ? r.lessons_completed.length : (r.lessons_completed ?? 0)} lessons</div>
              </div>
              <span style={{ background: s.bg, color: s.color, borderRadius: 100, padding: '3px 12px', fontSize: 12, fontWeight: 600 }}>{s.label}</span>
              <div style={{ display: 'flex', gap: 6, flexWrap: 'wrap' }}>
                {waLink(r.mobile, MESSAGES.feedback(name)) && <>
                  <a style={wa} target="_blank" rel="noreferrer" href={waLink(r.mobile, MESSAGES.feedback(name))}>Feedback</a>
                  <a style={wa} target="_blank" rel="noreferrer" href={waLink(r.mobile, MESSAGES.renew(name, renewText))}>Renew</a>
                  <a style={wa} target="_blank" rel="noreferrer" href={waLink(r.mobile, MESSAGES.promo(name))}>Promo</a>
                </>}
                {r.history.length > 0 && (
                  <button onClick={() => setOpenId(open ? null : r.id)} style={{ ...wa, background: '#6B7280', border: 'none', cursor: 'pointer' }}>
                    {open ? 'Hide' : `History (${r.history.length})`}
                  </button>
                )}
              </div>
            </div>
            {open && (
              <div style={{ marginTop: 10, paddingTop: 10, borderTop: '1px solid #F3F4F6', fontSize: 12, color: '#4B5563' }}>
                {r.history.map((p) => (
                  <div key={p.razorpay_payment_id} style={{ display: 'flex', gap: 12, flexWrap: 'wrap', padding: '3px 0' }}>
                    <span>{fmtDate(p.paid_at)}</span>
                    <span>{p.plan || '—'}</span>
                    <span>{rupees(p.amount_paise) || '—'}</span>
                    <span style={{ fontFamily: 'monospace', color: '#9CA3AF' }}>{p.razorpay_payment_id}</span>
                  </div>
                ))}
              </div>
            )}
          </div>
        );
      })}
    </div>
  );
}
