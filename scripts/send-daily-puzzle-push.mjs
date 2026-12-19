// Sends the "today's puzzle is live" reminder to everyone who tapped Allow.
// Runs from GitHub Actions (.github/workflows/daily-puzzle-push.yml), not from
// Vercel, because all 12 Vercel functions are already in use.
//
// Safe by default: it only prints what it would send unless SEND=yes.
//
// Needs these secrets (never commit them):
//   SUPABASE_URL, SUPABASE_SERVICE_ROLE_KEY, VAPID_PUBLIC_KEY, VAPID_PRIVATE_KEY
// Optional: VAPID_SUBJECT (a mailto: address or the site URL), SEND=yes to really send.

import webpush from 'web-push';
import { createClient } from '@supabase/supabase-js';
import { puzzleNumberForDate } from '../src/lib/dailyPuzzle.js';

const { SUPABASE_URL, SUPABASE_SERVICE_ROLE_KEY, VAPID_PUBLIC_KEY, VAPID_PRIVATE_KEY } = process.env;
const VAPID_SUBJECT = process.env.VAPID_SUBJECT || 'https://www.vedicmindai.in';
const SEND = process.env.SEND === 'yes';

function todayInIndia() {
  return new Intl.DateTimeFormat('en-CA', { timeZone: 'Asia/Kolkata' }).format(new Date());
}

function message(lang, n) {
  return lang === 'hi'
    ? { title: 'आज की वैदिक पहेली आ गई 🧮', body: `पहेली #${n} तैयार है। क्या आप इसे 6 कोशिशों में हल कर सकते हैं?` }
    : { title: "Today's Vedic puzzle is live 🧮", body: `Puzzle #${n} is ready. Can you solve it in 6 tries?` };
}

async function main() {
  const today = todayInIndia();
  const n = puzzleNumberForDate(today);
  if (n < 1) { console.log(`Puzzles start later (today ${today}). Nothing to send.`); return; }

  if (!SUPABASE_URL || !SUPABASE_SERVICE_ROLE_KEY) throw new Error('Supabase secrets are missing.');
  const supabase = createClient(SUPABASE_URL, SUPABASE_SERVICE_ROLE_KEY, { auth: { persistSession: false } });

  if (SEND) {
    if (!VAPID_PUBLIC_KEY || !VAPID_PRIVATE_KEY) throw new Error('VAPID keys are missing.');
    webpush.setVapidDetails(VAPID_SUBJECT, VAPID_PUBLIC_KEY, VAPID_PRIVATE_KEY);
  }

  let sent = 0; let removed = 0; let failed = 0; let seen = 0;
  for (let from = 0; ; from += 500) {
    const { data, error } = await supabase
      .from('push_subscriptions')
      .select('id, endpoint, p256dh, auth, language, last_sent_on')
      .contains('topics', ['daily_puzzle'])
      .or(`last_sent_on.is.null,last_sent_on.lt.${today}`)
      .order('id')
      .range(from, from + 499);
    if (error) throw error;
    if (!data.length) break;
    seen += data.length;

    for (const row of data) {
      const payload = JSON.stringify({ ...message(row.language, n), url: '/games/daily-puzzle', tag: `daily-puzzle-${n}` });
      if (!SEND) continue;
      try {
        await webpush.sendNotification({ endpoint: row.endpoint, keys: { p256dh: row.p256dh, auth: row.auth } }, payload, { TTL: 12 * 3600 });
        await supabase.from('push_subscriptions').update({ last_sent_on: today }).eq('id', row.id);
        sent++;
      } catch (err) {
        if (err.statusCode === 404 || err.statusCode === 410) {
          // The person turned notifications off or the browser is gone.
          await supabase.from('push_subscriptions').delete().eq('id', row.id);
          removed++;
        } else {
          failed++;
        }
      }
    }
    if (!SEND) break; // a dry run only needs the first page to report
  }

  console.log(SEND
    ? `Puzzle #${n}: sent ${sent}, removed ${removed} turned-off browsers, ${failed} failed.`
    : `Dry run for puzzle #${n}: ${seen} browsers would get "${message('en', n).title}". Set SEND=yes to send.`);
}

main().catch((e) => { console.error(e.message || e); process.exit(1); });
