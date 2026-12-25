-- Optional Supabase Schema for Digital Marketing Academy LMS
-- Run this inside the Supabase SQL Editor if you want multi-device cloud persistence.

create table if not exists public.lms_profiles (
  id uuid primary key references auth.users(id) on delete cascade,
  learner_name text not null default 'Aspiring Digital Marketer',
  target_role text not null default 'Digital Marketing Intern',
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now()
);

create table if not exists public.lms_states (
  user_id uuid primary key references auth.users(id) on delete cascade,
  payload jsonb not null,
  updated_at timestamptz not null default now()
);

alter table public.lms_profiles enable row level security;
alter table public.lms_states enable row level security;

create policy "Users manage own profile"
  on public.lms_profiles for all
  using (auth.uid() = id)
  with check (auth.uid() = id);

create policy "Users manage own LMS state"
  on public.lms_states for all
  using (auth.uid() = user_id)
  with check (auth.uid() = user_id);
