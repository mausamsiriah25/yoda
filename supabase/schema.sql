-- YODA Gaming Platform — Production Supabase PostgreSQL Schema
-- Safe to run in Supabase SQL Editor (uses IF NOT EXISTS; non-destructive).

-- 1. User Profiles (linked to auth.users)
create table if not exists public.profiles (
  id uuid primary key references auth.users(id) on delete cascade,
  username text unique not null,
  display_name text,
  avatar_key text not null default 'yoda-default',
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now()
);

alter table public.profiles enable row level security;

create policy "Public profiles are viewable by everyone"
  on public.profiles for select
  using (true);

create policy "Users can insert own profile"
  on public.profiles for insert
  with check (auth.uid() = id);

create policy "Users can update own profile"
  on public.profiles for update
  using (auth.uid() = id)
  with check (auth.uid() = id);

create policy "Users can delete own profile"
  on public.profiles for delete
  using (auth.uid() = id);

-- Automatically create a profile row when a new user signs up
create or replace function public.handle_new_user()
returns trigger
language plpgsql
security definer set search_path = public
as $$
declare
  base_username text;
begin
  base_username := coalesce(
    nullif(trim(new.raw_user_meta_data ->> 'username'), ''),
    'player_' || substr(new.id::text, 1, 8)
  );
  insert into public.profiles (id, username, display_name)
  values (new.id, base_username, base_username)
  on conflict (id) do nothing;
  return new;
end;
$$;

drop trigger if exists on_auth_user_created on auth.users;
create trigger on_auth_user_created
  after insert on auth.users
  for each row execute function public.handle_new_user();

-- 2. Game Scores (Leaderboards)
create table if not exists public.game_scores (
  id uuid primary key default gen_random_uuid(),
  user_id uuid not null references public.profiles(id) on delete cascade,
  game_slug text not null,
  mode text not null default 'Standard',
  score integer not null check (score >= 0 and score <= 10000000),
  metadata jsonb not null default '{}'::jsonb,
  verified boolean not null default false,
  created_at timestamptz not null default now()
);

create index if not exists idx_game_scores_leaderboard
  on public.game_scores (game_slug, mode, score desc);

create index if not exists idx_game_scores_user
  on public.game_scores (user_id, created_at desc);

alter table public.game_scores enable row level security;

create policy "Scores are viewable by everyone"
  on public.game_scores for select
  using (true);

create policy "Authenticated users can insert own scores"
  on public.game_scores for insert
  with check (auth.uid() = user_id);

-- 3. Game Progress (Cloud saves for level-based games)
create table if not exists public.game_progress (
  id uuid primary key default gen_random_uuid(),
  user_id uuid not null references public.profiles(id) on delete cascade,
  game_slug text not null,
  progress_data jsonb not null default '{}'::jsonb,
  updated_at timestamptz not null default now(),
  unique (user_id, game_slug)
);

alter table public.game_progress enable row level security;

create policy "Users can view own game progress"
  on public.game_progress for select
  using (auth.uid() = user_id);

create policy "Users can insert own game progress"
  on public.game_progress for insert
  with check (auth.uid() = user_id);

create policy "Users can update own game progress"
  on public.game_progress for update
  using (auth.uid() = user_id)
  with check (auth.uid() = user_id);

-- 4. Achievements
create table if not exists public.achievements (
  id uuid primary key default gen_random_uuid(),
  user_id uuid not null references public.profiles(id) on delete cascade,
  achievement_key text not null,
  unlocked_at timestamptz not null default now(),
  unique (user_id, achievement_key)
);

alter table public.achievements enable row level security;

create policy "Achievements are viewable by everyone"
  on public.achievements for select
  using (true);

create policy "Users can insert own achievements"
  on public.achievements for insert
  with check (auth.uid() = user_id);

-- 5. Cookie Preferences (optional server-side sync for logged-in users)
create table if not exists public.cookie_preferences (
  user_id uuid primary key references public.profiles(id) on delete cascade,
  analytics boolean not null default false,
  functional boolean not null default false,
  marketing boolean not null default false,
  updated_at timestamptz not null default now()
);

alter table public.cookie_preferences enable row level security;

create policy "Users can manage own cookie preferences"
  on public.cookie_preferences for all
  using (auth.uid() = user_id)
  with check (auth.uid() = user_id);

-- 6. Feedback Submissions
create table if not exists public.feedback_submissions (
  id uuid primary key default gen_random_uuid(),
  name text,
  email text,
  category text not null,
  subject text not null,
  message text not null,
  created_at timestamptz not null default now()
);

alter table public.feedback_submissions enable row level security;

-- Allow submissions via API/anon key; do NOT expose public SELECT to protect user emails.
create policy "Allow feedback insert"
  on public.feedback_submissions for insert
  with check (true);
