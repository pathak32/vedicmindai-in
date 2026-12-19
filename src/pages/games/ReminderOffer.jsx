import React, { useState } from 'react';
import { useVedicAuth } from '@/lib/VedicAuthContext';
import { useLanguage } from '@/lib/LanguageContext';
import { shouldOfferReminder, markReminderAsked, subscribeToDailyReminder } from '@/lib/games/notifications';
import { Card, Button, DARK } from './GameShell';

// A soft ask shown after a finished daily puzzle. The browser's own permission
// box only opens if the player taps "Yes, remind me".
export default function ReminderOffer() {
  const { user } = useVedicAuth() || {};
  const { language } = useLanguage();
  const [state, setState] = useState(() => (shouldOfferReminder() ? 'offer' : 'hidden'));

  if (state === 'hidden') return null;

  if (state === 'subscribed') {
    return <Card style={{ marginTop: 16, textAlign: 'center' }}>🔔 Done. We'll send one reminder a day when the new puzzle is live.</Card>;
  }
  if (state === 'denied' || state === 'error' || state === 'unsupported') {
    return <Card style={{ marginTop: 16, textAlign: 'center', fontSize: 14, color: '#4B5563' }}>No problem. The new puzzle is here every morning.</Card>;
  }

  return (
    <Card style={{ marginTop: 16, textAlign: 'center' }}>
      <div style={{ fontSize: 15, fontWeight: 700, color: DARK, marginBottom: 6 }}>🔔 Want a reminder for tomorrow's puzzle?</div>
      <div style={{ fontSize: 13, color: '#4B5563', marginBottom: 14 }}>One message a day, only when the new puzzle is live. Turn it off any time.</div>
      <div style={{ display: 'flex', gap: 10, justifyContent: 'center', flexWrap: 'wrap' }}>
        <Button disabled={state === 'working'} onClick={async () => {
          setState('working');
          setState(await subscribeToDailyReminder({ userId: user?.id || null, language: language === 'hi' ? 'hi' : 'en' }));
        }}>Yes, remind me</Button>
        <Button variant="light" onClick={() => { markReminderAsked(); setState('hidden'); }}>No thanks</Button>
      </div>
    </Card>
  );
}
