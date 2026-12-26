-- AfriXAsia member accounts, email verification tokens, and sessions.
-- Apply in the Supabase SQL editor or with the Supabase CLI.
-- The API uses the service role key; do not expose that key to the browser.

create extension if not exists pgcrypto;

create table if not exists public.members (
  id text primary key,
  email text not null unique,
  password_hash text,
  email_verified boolean not null default false,
  verified_at timestamptz,
  name text not null,
  organization text not null default '',
  job_title text not null default '',
  country text not null default '',
  region text not null default '',
  sector text not null default '',
  corridor text not null default '',
  bio text not null default '',
  membership_id text,
  public_key text,
  card_token text,
  welcome_sent_at timestamptz,
  profile jsonb not null default '{}'::jsonb,
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now()
);

create index if not exists members_email_idx on public.members (email);
create index if not exists members_public_key_idx on public.members (public_key);

create table if not exists public.member_verification_tokens (
  id uuid primary key default gen_random_uuid(),
  member_id text not null references public.members (id) on delete cascade,
  token_hash text not null unique,
  expires_at timestamptz not null,
  used_at timestamptz,
  created_at timestamptz not null default now()
);

create index if not exists member_verification_tokens_member_idx
  on public.member_verification_tokens (member_id);

create table if not exists public.member_sessions (
  id text primary key,
  member_id text not null references public.members (id) on delete cascade,
  expires_at timestamptz not null,
  created_at timestamptz not null default now()
);

create index if not exists member_sessions_member_idx on public.member_sessions (member_id);

alter table public.members enable row level security;
alter table public.member_verification_tokens enable row level security;
alter table public.member_sessions enable row level security;

-- No anon/authenticated policies: the server talks to PostgREST with the service role.
