-- Daily puzzle reminders: one row per browser or app that tapped Allow.
-- NOT applied yet. Run in the Supabase SQL editor only when the reminders go live.

create table if not exists public.push_subscriptions (
  id          bigint generated always as identity primary key,
  endpoint    text not null unique,
  p256dh      text not null,
  auth        text not null,
  user_id     uuid null references auth.users(id) on delete set null,
  topics      text[] not null default array['daily_puzzle'],
  language    text not null default 'en' check (language in ('en', 'hi')),
  timezone    text null,
  created_at  timestamptz not null default now(),
  last_sent_on date null
);

alter table public.push_subscriptions enable row level security;

-- Visitors (signed in or not) may add their own browser. Nobody can read,
-- change or delete rows from the website: only the sending job, which uses
-- the service role key, can, and the service role bypasses RLS.
drop policy if exists "Anyone can add a push subscription" on public.push_subscriptions;
create policy "Anyone can add a push subscription"
  on public.push_subscriptions
  for insert
  to anon, authenticated
  with check (
    char_length(endpoint) < 1000
    and endpoint like 'https://%'
    and (user_id is null or user_id = auth.uid())
  );
