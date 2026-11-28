-- 20231128_create_invitations.sql
-- Supabase migration to create the invitations table

create table public.invitations (
  id uuid default uuid_generate_v4() primary key,
  user_id uuid not null references auth.users(id) on delete cascade,
  template text,
  bride_name text,
  groom_name text,
  event_date date,
  location text,
  status text check (status in ('draft','published','paid')) default 'draft',
  created_at timestamp with time zone default timezone('utc'::text, now()),
  updated_at timestamp with time zone default timezone('utc'::text, now())
);

-- Enable Row Level Security
alter table public.invitations enable row level security;

-- Policies: users can CRUD their own invitations
create policy "allow select own" on public.invitations for select using (auth.uid() = user_id);
create policy "allow insert own" on public.invitations for insert with check (auth.uid() = user_id);
create policy "allow update own" on public.invitations for update using (auth.uid() = user_id);
create policy "allow delete own" on public.invitations for delete using (auth.uid() = user_id);
