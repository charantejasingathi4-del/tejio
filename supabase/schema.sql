-- TEJIO AI backend schema. Run in Supabase SQL Editor once.
create extension if not exists pgcrypto;

create table if not exists public.profiles (
  id uuid primary key references auth.users(id) on delete cascade,
  full_name text,
  avatar_url text,
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now()
);
create table if not exists public.chat_sessions (
  id uuid primary key default gen_random_uuid(),
  user_id uuid not null references auth.users(id) on delete cascade,
  title text not null default 'New conversation',
  mode text not null default 'tutor' check (mode in ('tutor','research','career','general')),
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now()
);
create table if not exists public.chat_messages (
  id uuid primary key default gen_random_uuid(),
  session_id uuid not null references public.chat_sessions(id) on delete cascade,
  user_id uuid not null references auth.users(id) on delete cascade,
  role text not null check (role in ('user','assistant')),
  content text not null check (char_length(content) <= 12000),
  created_at timestamptz not null default now()
);
create table if not exists public.quiz_attempts (
  id uuid primary key default gen_random_uuid(),
  user_id uuid not null references auth.users(id) on delete cascade,
  quiz_key text not null,
  score integer not null default 0 check (score >= 0),
  total integer not null default 0 check (total >= 0 and score <= total),
  completed_at timestamptz not null default now()
);
create table if not exists public.learning_progress (
  id uuid primary key default gen_random_uuid(),
  user_id uuid not null references auth.users(id) on delete cascade,
  path_key text not null,
  topic_key text not null,
  completed boolean not null default false,
  updated_at timestamptz not null default now(),
  unique(user_id, path_key, topic_key)
);

alter table public.profiles enable row level security;
alter table public.chat_sessions enable row level security;
alter table public.chat_messages enable row level security;
alter table public.quiz_attempts enable row level security;
alter table public.learning_progress enable row level security;

drop policy if exists "Users manage their own profile" on public.profiles;
create policy "Users manage their own profile" on public.profiles for all using (auth.uid() = id) with check (auth.uid() = id);
drop policy if exists "Users manage their own chat sessions" on public.chat_sessions;
create policy "Users manage their own chat sessions" on public.chat_sessions for all using (auth.uid() = user_id) with check (auth.uid() = user_id);
drop policy if exists "Users manage their own chat messages" on public.chat_messages;
create policy "Users manage their own chat messages" on public.chat_messages for all using (auth.uid() = user_id) with check (auth.uid() = user_id);
drop policy if exists "Users manage their own quiz attempts" on public.quiz_attempts;
create policy "Users manage their own quiz attempts" on public.quiz_attempts for all using (auth.uid() = user_id) with check (auth.uid() = user_id);
drop policy if exists "Users manage their own learning progress" on public.learning_progress;
create policy "Users manage their own learning progress" on public.learning_progress for all using (auth.uid() = user_id) with check (auth.uid() = user_id);

create or replace function public.handle_new_user()
returns trigger language plpgsql security definer set search_path = '' as $$
begin
  insert into public.profiles (id, full_name)
  values (new.id, new.raw_user_meta_data ->> 'full_name')
  on conflict (id) do update set full_name = excluded.full_name;
  return new;
end;
$$;
drop trigger if exists on_auth_user_created on auth.users;
create trigger on_auth_user_created after insert on auth.users
for each row execute procedure public.handle_new_user();

create index if not exists chat_sessions_user_updated_idx on public.chat_sessions(user_id, updated_at desc);
create index if not exists chat_messages_session_created_idx on public.chat_messages(session_id, created_at);
create index if not exists quiz_attempts_user_completed_idx on public.quiz_attempts(user_id, completed_at desc);
create index if not exists learning_progress_user_path_idx on public.learning_progress(user_id, path_key);
