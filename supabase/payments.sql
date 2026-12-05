-- Payment history for the admin Subscribers tab.
-- NOT YET RUN. Run once in the Supabase SQL Editor.
-- Rows are written by the server (api/verify-razorpay-payment.js and api/razorpay-webhook.js)
-- with the service role. Admins read them (app_metadata.role = 'admin').

create table if not exists public.payments (
  id                   uuid primary key default gen_random_uuid(),
  user_id              uuid not null references public.profiles(id) on delete cascade,
  razorpay_payment_id  text not null unique,
  razorpay_order_id    text,
  plan                 text,             -- e.g. basic_founding, pro_annual
  amount_paise         int,              -- gross amount in paise (12500 = Rs 125); null if unknown
  paid_at              timestamptz not null default now(),
  expires_at           timestamptz,
  source               text default 'verify'   -- verify | webhook | backfill
);

create index if not exists payments_user_idx on public.payments (user_id, paid_at desc);

alter table public.payments enable row level security;

create policy "Admins read payments" on public.payments
  for select
  using (coalesce(auth.jwt() -> 'app_metadata' ->> 'role', '') = 'admin');

-- Optional: add the payments that already exist on profiles (one row per user, latest payment).
insert into public.payments (user_id, razorpay_payment_id, razorpay_order_id, plan, paid_at, expires_at, source)
-- paid_at is estimated from the expiry date (30 days, or 365 for annual plans).
select id, razorpay_payment_id, razorpay_order_id, plan_status,
       coalesce(plan_expires_at - (case when plan_status like '%annual%' then interval '365 days' else interval '30 days' end), now()),
       plan_expires_at, 'backfill'
from public.profiles
where razorpay_payment_id is not null
on conflict (razorpay_payment_id) do nothing;
