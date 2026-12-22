create table if not exists public.book_taps (
  id uuid primary key default gen_random_uuid(),
  listing_id uuid not null references public.listings(id) on delete cascade,
  city text not null,
  agent_id uuid null,
  agent_name text null,
  user_id uuid null references auth.users(id) on delete set null,
  referral_code text null,
  created_at timestamptz not null default now()
);

create index if not exists book_taps_listing_id_idx on public.book_taps(listing_id);
create index if not exists book_taps_city_idx on public.book_taps(city);
create index if not exists book_taps_created_at_idx on public.book_taps(created_at desc);
create index if not exists book_taps_referral_code_idx on public.book_taps(referral_code) where referral_code is not null;

alter table public.book_taps enable row level security;

create or replace function public.log_book_tap(
  p_listing_id uuid,
  p_city text,
  p_agent_id uuid default null,
  p_agent_name text default null,
  p_referral_code text default null
)
returns uuid
language plpgsql
security definer
set search_path = public
as $$
declare
  inserted_id uuid;
begin
  if not exists (select 1 from public.listings where id = p_listing_id and is_approved = true) then
    raise exception 'Listing is not available';
  end if;

  insert into public.book_taps (listing_id, city, agent_id, agent_name, user_id, referral_code)
  values (
    p_listing_id,
    left(coalesce(nullif(trim(p_city), ''), 'Unknown'), 120),
    p_agent_id,
    left(nullif(trim(p_agent_name), ''), 160),
    auth.uid(),
    left(nullif(regexp_replace(coalesce(p_referral_code, ''), '[^a-zA-Z0-9_-]', '', 'g'), ''), 64)
  )
  returning id into inserted_id;

  return inserted_id;
end;
$$;

revoke all on function public.log_book_tap(uuid, text, uuid, text, text) from public;
grant execute on function public.log_book_tap(uuid, text, uuid, text, text) to anon, authenticated;

alter table if exists public.users add column if not exists referral_code text;
alter table if exists public.agent_registration add column if not exists referral_code text;
