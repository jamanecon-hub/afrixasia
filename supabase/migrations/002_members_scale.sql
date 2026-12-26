-- AfriXAsia membership scale-up: OAuth identity fields and durable rate limits.
-- Safe to apply on top of 001_members.sql. The API also stores these values in
-- members.profile, so the live site keeps working before this migration is applied.

alter table public.members add column if not exists auth_provider text;
alter table public.members add column if not exists avatar_url text;
alter table public.members add column if not exists oauth_sub text;

create index if not exists members_oauth_sub_idx on public.members (oauth_sub);

create table if not exists public.member_rate_limits (
  key text primary key,
  hits jsonb not null default '[]'::jsonb,
  cooldown_until timestamptz,
  updated_at timestamptz not null default now()
);

alter table public.member_rate_limits enable row level security;

-- No anon/authenticated policies: the server talks to PostgREST with the service role.
