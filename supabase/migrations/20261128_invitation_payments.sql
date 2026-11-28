-- Bring installations created from either historical invitations schema to the
-- fields required by the editor and payment flow.
alter table public.invitations add column if not exists user_id uuid references auth.users(id) on delete cascade;
alter table public.invitations add column if not exists owner_id uuid references auth.users(id) on delete cascade;
update public.invitations set user_id = owner_id where user_id is null and owner_id is not null;
update public.invitations set owner_id = user_id where owner_id is null and user_id is not null;
alter table public.invitations alter column user_id set not null;
alter table public.invitations alter column owner_id set not null;

alter table public.invitations add column if not exists slug text;
alter table public.invitations add column if not exists gallery jsonb not null default '[]'::jsonb;
alter table public.invitations add column if not exists parents_info text;
alter table public.invitations add column if not exists music_url text;
alter table public.invitations add column if not exists upi_id text;
alter table public.invitations add column if not exists cover_photo_url text;
alter table public.invitations add column if not exists timeline jsonb not null default '[]'::jsonb;
update public.invitations set slug = 'invitation-' || substr(id::text, 1, 8) where slug is null;
alter table public.invitations alter column slug set not null;
create unique index if not exists invitations_slug_unique_idx on public.invitations(slug);

alter table public.invitations drop constraint if exists invitations_status_check;
alter table public.invitations add constraint invitations_status_check
  check (status in ('draft','published','paid','archived'));

create table if not exists public.payments (
  id uuid primary key default gen_random_uuid(),
  invitation_id uuid not null references public.invitations(id) on delete cascade,
  owner_id uuid not null references auth.users(id) on delete cascade,
  provider text not null default 'razorpay',
  provider_order_id text not null unique,
  provider_payment_id text unique,
  amount_paise integer not null,
  currency text not null default 'INR',
  status text not null default 'created' check (status in ('created','paid','failed','refunded')),
  created_at timestamptz not null default now()
);
alter table public.payments enable row level security;
drop policy if exists "owners read payments" on public.payments;
create policy "owners read payments" on public.payments for select using (auth.uid() = owner_id);

insert into storage.buckets (id, name, public) values
  ('invitation-photos', 'invitation-photos', true),
  ('invitation-music', 'invitation-music', true)
on conflict (id) do update set public = excluded.public;
