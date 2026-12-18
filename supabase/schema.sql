-- TEJIO AI starter schema. Run in the Supabase SQL Editor.
create extension if not exists pgcrypto;

create table if not exists public.profiles (
  id uuid primary key references auth.users(id) on delete cascade,
  full_name text,
  preferred_language text not null default 'English' check (preferred_language in ('English','Telugu')),
  education_level text,
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now()
);

create table if not exists public.learning_paths (
  id uuid primary key default gen_random_uuid(),
  slug text unique not null,
  title text not null,
  description text not null default '',
  level text not null default 'Beginner',
  language text not null default 'English',
  published boolean not null default false,
  created_at timestamptz not null default now()
);

create table if not exists public.enrollments (
  id uuid primary key default gen_random_uuid(),
  user_id uuid not null references public.profiles(id) on delete cascade,
  learning_path_id uuid not null references public.learning_paths(id) on delete cascade,
  status text not null default 'active' check (status in ('active','completed','paused')),
  enrolled_at timestamptz not null default now(),
  unique(user_id, learning_path_id)
);

create table if not exists public.learning_progress (
  id uuid primary key default gen_random_uuid(),
  user_id uuid not null references public.profiles(id) on delete cascade,
  learning_path_id uuid not null references public.learning_paths(id) on delete cascade,
  lesson_key text not null,
  completed boolean not null default false,
  completed_at timestamptz,
  unique(user_id, learning_path_id, lesson_key)
);

create table if not exists public.assessments (
  id uuid primary key default gen_random_uuid(),
  learning_path_id uuid references public.learning_paths(id) on delete cascade,
  title text not null,
  questions jsonb not null default '[]'::jsonb,
  published boolean not null default false,
  created_at timestamptz not null default now()
);

create table if not exists public.assessment_attempts (
  id uuid primary key default gen_random_uuid(),
  assessment_id uuid not null references public.assessments(id) on delete cascade,
  user_id uuid not null references public.profiles(id) on delete cascade,
  answers jsonb not null default '{}'::jsonb,
  score numeric,
  submitted_at timestamptz not null default now()
);

create table if not exists public.tutor_conversations (
  id uuid primary key default gen_random_uuid(),
  user_id uuid not null references public.profiles(id) on delete cascade,
  title text not null default 'New conversation',
  language text not null default 'English',
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now()
);

create table if not exists public.tutor_messages (
  id uuid primary key default gen_random_uuid(),
  conversation_id uuid not null references public.tutor_conversations(id) on delete cascade,
  user_id uuid not null references public.profiles(id) on delete cascade,
  role text not null check (role in ('user','assistant')),
  content text not null,
  created_at timestamptz not null default now()
);

create or replace function public.handle_new_user()
returns trigger language plpgsql security definer set search_path = '' as $$
begin
  insert into public.profiles (id, full_name)
  values (new.id, new.raw_user_meta_data ->> 'full_name')
  on conflict (id) do nothing;
  return new;
end;
$$;

drop trigger if exists on_auth_user_created on auth.users;
create trigger on_auth_user_created after insert on auth.users
for each row execute procedure public.handle_new_user();

alter table public.profiles enable row level security;
alter table public.learning_paths enable row level security;
alter table public.enrollments enable row level security;
alter table public.learning_progress enable row level security;
alter table public.assessments enable row level security;
alter table public.assessment_attempts enable row level security;
alter table public.tutor_conversations enable row level security;
alter table public.tutor_messages enable row level security;

create policy "Users can read own profile" on public.profiles for select to authenticated using (auth.uid() = id);
create policy "Users can update own profile" on public.profiles for update to authenticated using (auth.uid() = id) with check (auth.uid() = id);
create policy "Published learning paths are visible" on public.learning_paths for select to authenticated using (published = true);
create policy "Users manage own enrollments" on public.enrollments for all to authenticated using (auth.uid() = user_id) with check (auth.uid() = user_id);
create policy "Users manage own progress" on public.learning_progress for all to authenticated using (auth.uid() = user_id) with check (auth.uid() = user_id);
create policy "Published assessments are visible" on public.assessments for select to authenticated using (published = true);
create policy "Users manage own assessment attempts" on public.assessment_attempts for all to authenticated using (auth.uid() = user_id) with check (auth.uid() = user_id);
create policy "Users manage own tutor conversations" on public.tutor_conversations for all to authenticated using (auth.uid() = user_id) with check (auth.uid() = user_id);
create policy "Users manage own tutor messages" on public.tutor_messages for all to authenticated using (auth.uid() = user_id) with check (auth.uid() = user_id);

insert into public.learning_paths (slug,title,description,level,published) values
('ai-machine-learning','AI & Machine Learning','Understand AI foundations and build practical ML projects.','Beginner',true),
('programming-development','Programming & Development','Learn programming through guided practice and projects.','Beginner',true),
('career-readiness','Career Readiness','Build your portfolio and prepare for interviews.','Beginner',true)
on conflict (slug) do nothing;
