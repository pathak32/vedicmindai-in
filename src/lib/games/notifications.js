// Daily puzzle reminders as browser push notifications.
//
// How it works:
// 1. After a visitor finishes their first daily puzzle, the game offers a reminder.
// 2. If they tap "Yes", the browser asks for permission. Nothing is asked before that.
// 3. The browser's push subscription is saved in Supabase (push_subscriptions).
// 4. A scheduled job (scripts/send-daily-puzzle-push.mjs) sends one message a day.
//
// It stays switched off until VITE_VAPID_PUBLIC_KEY is set in Vercel, so this
// code changes nothing for visitors until that key exists.

import { getSupabase } from '@/lib/supabaseClient';

const VAPID_PUBLIC_KEY = import.meta.env.VITE_VAPID_PUBLIC_KEY || '';
const ASKED_KEY = 'vm_games_notify_asked';

export function isPushSupported() {
  return Boolean(
    VAPID_PUBLIC_KEY &&
    typeof window !== 'undefined' &&
    'serviceWorker' in navigator &&
    'PushManager' in window &&
    'Notification' in window
  );
}

// True when it's worth showing our own soft "remind me?" card.
export function shouldOfferReminder() {
  if (!isPushSupported()) return false;
  if (Notification.permission !== 'default') return false;
  try { return !localStorage.getItem(ASKED_KEY); } catch { return false; }
}

export function markReminderAsked() {
  try { localStorage.setItem(ASKED_KEY, String(Date.now())); } catch { /* ignore */ }
}

function urlBase64ToUint8Array(base64String) {
  const padding = '='.repeat((4 - (base64String.length % 4)) % 4);
  const base64 = (base64String + padding).replace(/-/g, '+').replace(/_/g, '/');
  const raw = atob(base64);
  return Uint8Array.from([...raw].map((c) => c.charCodeAt(0)));
}

// Returns 'subscribed' | 'denied' | 'unsupported' | 'error'.
export async function subscribeToDailyReminder({ userId = null, language = 'en' } = {}) {
  markReminderAsked();
  if (!isPushSupported()) return 'unsupported';
  try {
    const permission = await Notification.requestPermission();
    if (permission !== 'granted') return 'denied';

    const registration = await navigator.serviceWorker.register('/sw.js');
    await navigator.serviceWorker.ready;
    const subscription =
      (await registration.pushManager.getSubscription()) ||
      (await registration.pushManager.subscribe({
        userVisibleOnly: true,
        applicationServerKey: urlBase64ToUint8Array(VAPID_PUBLIC_KEY),
      }));

    const json = subscription.toJSON();
    const supabase = await getSupabase();
    const { error } = await supabase.from('push_subscriptions').insert({
      endpoint: json.endpoint,
      p256dh: json.keys?.p256dh,
      auth: json.keys?.auth,
      user_id: userId,
      topics: ['daily_puzzle'],
      language,
      timezone: Intl.DateTimeFormat().resolvedOptions().timeZone || null,
    });
    // 23505 = this browser was already saved. That's fine.
    if (error && error.code !== '23505') return 'error';
    return 'subscribed';
  } catch {
    return 'error';
  }
}
