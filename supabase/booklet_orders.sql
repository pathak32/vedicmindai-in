-- ₹49 monthly booklet for parents (/booklet). Run once in the Supabase SQL editor. Safe to re-run.
-- 1) booklet_orders: one row per checkout. status 'created' = opened the payment,
--    'paid' = Razorpay confirmed it. Written only by the server (service role);
--    no one else can read or write it.
-- 2) A private Storage bucket "booklets" for the paid PDFs. After running this, open
--    Storage > booklets in the Supabase dashboard and upload the 8 files exactly as named:
--    VedicMindAI_Booklet_Class3_January2027.pdf ... VedicMindAI_Booklet_Class10_January2027.pdf

create table if not exists public.booklet_orders (
  id                   uuid primary key default gen_random_uuid(),
  razorpay_order_id    text not null unique,
  razorpay_payment_id  text,
  edition              text,            -- e.g. 2027-01
  child_class          text,
  phone                text,
  name                 text,
  amount_paise         int,
  status               text not null default 'created',  -- created | paid
  paid_at              timestamptz,
  created_at           timestamptz not null default now(),
  updated_at           timestamptz not null default now()
);

create index if not exists booklet_orders_status_idx on public.booklet_orders (status, created_at desc);

alter table public.booklet_orders enable row level security;

drop policy if exists "Admins read booklet orders" on public.booklet_orders;
create policy "Admins read booklet orders" on public.booklet_orders
  for select
  using (coalesce(auth.jwt() -> 'app_metadata' ->> 'role', '') = 'admin');

insert into storage.buckets (id, name, public)
values ('booklets', 'booklets', false)
on conflict (id) do update set public = false;
