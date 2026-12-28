-- Partner programme for schools, coaching centres and tutors (/partners).
-- Run once in the Supabase SQL editor. Safe to re-run.
--
-- A partner signs up on /partners and gets a referral code straight away.
-- Their link is vedicmindai.in/ref/CODE?to=free-paper. Anyone who opens it gets
-- the code saved in their browser (see src/pages/ReferralLandingPage.jsx), so a
-- later sign-up or booklet purchase can be credited to that partner.
--
-- Privacy: anon can NOT read this table. Sign-up goes through the
-- register_partner() function, which only ever returns the caller's own code.
-- Reading the full list is admin-only (Supabase dashboard or admin role).

create table if not exists public.partners (
  id             uuid primary key default gen_random_uuid(),
  referral_code  text not null unique,
  contact_name   text not null,
  org_name       text,
  org_type       text not null default 'school',   -- school | coaching | tutor | other
  city           text,
  email          text not null unique,
  phone          text,
  student_count  text,
  status         text not null default 'active',   -- active | paused
  created_at     timestamptz not null default now()
);

create index if not exists partners_code_idx on public.partners (referral_code);

alter table public.partners enable row level security;

drop policy if exists "Admins read partners" on public.partners;
create policy "Admins read partners" on public.partners
  for select
  using (coalesce(auth.jwt() -> 'app_metadata' ->> 'role', '') = 'admin');

-- Sign-up. Returns the partner's referral code. If this email already signed up,
-- returns the same code again instead of making a second one.
create or replace function public.register_partner(
  p_contact_name  text,
  p_org_name      text,
  p_org_type      text,
  p_city          text,
  p_email         text,
  p_phone         text,
  p_student_count text
) returns text
language plpgsql
security definer
set search_path = public
as $$
declare
  v_email  text := lower(trim(coalesce(p_email, '')));
  v_code   text;
  v_prefix text;
  v_tries  int := 0;
begin
  if length(trim(coalesce(p_contact_name, ''))) < 2 then
    raise exception 'name required';
  end if;
  if v_email !~ '^[^@\s]+@[^@\s]+\.[^@\s]+$' then
    raise exception 'valid email required';
  end if;
  if p_phone is not null and p_phone !~ '^\+91[6-9][0-9]{9}$' then
    raise exception 'valid phone required';
  end if;

  select referral_code into v_code from partners where email = v_email;
  if v_code is not null then
    return v_code;
  end if;

  -- Code = up to 4 letters from the institution (or name) + 4 digits, e.g. STMA4821.
  v_prefix := upper(left(regexp_replace(coalesce(nullif(trim(p_org_name), ''), p_contact_name), '[^A-Za-z]', '', 'g'), 4));
  if length(v_prefix) < 2 then v_prefix := 'VM'; end if;

  loop
    v_code := v_prefix || lpad((floor(random() * 10000))::int::text, 4, '0');
    exit when not exists (select 1 from partners where referral_code = v_code)
          and not exists (select 1 from referrals where referral_code = v_code);
    v_tries := v_tries + 1;
    if v_tries > 20 then
      v_code := v_prefix || upper(substr(md5(random()::text), 1, 6));
      exit;
    end if;
  end loop;

  insert into partners (referral_code, contact_name, org_name, org_type, city, email, phone, student_count)
  values (
    v_code,
    left(trim(p_contact_name), 120),
    left(nullif(trim(p_org_name), ''), 160),
    case when p_org_type in ('school', 'coaching', 'tutor', 'other') then p_org_type else 'other' end,
    left(nullif(trim(p_city), ''), 80),
    v_email,
    p_phone,
    left(nullif(trim(p_student_count), ''), 20)
  );

  return v_code;
end;
$$;

revoke all on function public.register_partner(text, text, text, text, text, text, text) from public;
grant execute on function public.register_partner(text, text, text, text, text, text, text) to anon, authenticated;
