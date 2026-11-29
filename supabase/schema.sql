-- Initial Vivaah data model. Apply through Supabase SQL Editor after creating a project.
create extension if not exists pgcrypto;

create table public.profiles (
  id uuid primary key references auth.users(id) on delete cascade,
  full_name text,
  created_at timestamptz not null default now()
);

create table public.invitations (
  id uuid primary key default gen_random_uuid(),
  owner_id uuid not null references auth.users(id) on delete cascade,
  slug text unique not null,
  partner_one text not null,
  partner_two text not null,
  wedding_date date,
  city text,
  theme_key text not null default 'royal-edit',
  language text not null default 'en',
  love_story text,
  status text not null default 'draft' check (status in ('draft','published','paid','archived')),
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now()
);

create table public.events (
  id uuid primary key default gen_random_uuid(),
  invitation_id uuid not null references public.invitations(id) on delete cascade,
  title text not null,
  starts_at timestamptz,
  venue_name text,
  venue_address text,
  maps_url text,
  sort_order int not null default 0
);

create table public.guestbook_entries (
  id uuid primary key default gen_random_uuid(),
  invitation_id uuid not null references public.invitations(id) on delete cascade,
  guest_name text not null,
  message text not null,
  is_approved boolean not null default false,
  created_at timestamptz not null default now()
);

create table public.gallery_items (
  id uuid primary key default gen_random_uuid(),
  invitation_id uuid not null references public.invitations(id) on delete cascade,
  image_url text not null,
  caption text,
  sort_order int not null default 0
);

create table public.payments (
  id uuid primary key default gen_random_uuid(),
  invitation_id uuid not null references public.invitations(id) on delete cascade,
  owner_id uuid not null references auth.users(id) on delete cascade,
  provider text not null default 'razorpay',
  provider_order_id text unique,
  provider_payment_id text unique,
  amount_paise int not null,
  currency text not null default 'INR',
  status text not null default 'created' check (status in ('created','paid','failed','refunded')),
  created_at timestamptz not null default now()
);

alter table public.invitations enable row level security;
alter table public.events enable row level security;
alter table public.guestbook_entries enable row level security;
alter table public.gallery_items enable row level security;
alter table public.payments enable row level security;

-- Owners can manage their own invitation data. Public read policies should be added
-- only for published invitations and approved guestbook entries after app routes exist.
create policy "owners manage invitations" on public.invitations
  for all using (auth.uid() = owner_id) with check (auth.uid() = owner_id);

-- A user's own row must never be enough to activate a public share link.
-- Only trusted server/webhook calls made with the Supabase service role may
-- create a published row or transition a draft to a published/paid status.
create or replace function public.guard_invitation_publication_status()
returns trigger
language plpgsql
set search_path = ''
as $$
begin
  if coalesce(auth.role(), '') <> 'service_role' then
    if tg_op = 'INSERT' and new.status <> 'draft' then
      raise exception 'Only verified server payments may publish an invitation';
    end if;
    if tg_op = 'UPDATE' and new.status is distinct from old.status then
      raise exception 'Only verified server payments may change invitation status';
    end if;
  end if;
  return new;
end;
$$;
drop trigger if exists invitations_guard_publication_status on public.invitations;
create trigger invitations_guard_publication_status
  before insert or update on public.invitations
  for each row execute function public.guard_invitation_publication_status();
create policy "owners manage events" on public.events
  for all using (exists (select 1 from public.invitations i where i.id = invitation_id and i.owner_id = auth.uid()))
  with check (exists (select 1 from public.invitations i where i.id = invitation_id and i.owner_id = auth.uid()));
create policy "owners manage guestbook" on public.guestbook_entries
  for all using (exists (select 1 from public.invitations i where i.id = invitation_id and i.owner_id = auth.uid()))
  with check (exists (select 1 from public.invitations i where i.id = invitation_id and i.owner_id = auth.uid()));
create policy "owners manage gallery" on public.gallery_items
  for all using (exists (select 1 from public.invitations i where i.id = invitation_id and i.owner_id = auth.uid()))
  with check (exists (select 1 from public.invitations i where i.id = invitation_id and i.owner_id = auth.uid()));
create policy "owners read payments" on public.payments
  for select using (auth.uid() = owner_id);

-- Additional production foundations
alter table public.profiles add column if not exists role text not null default 'customer'
  check (role in ('customer','admin'));

create table if not exists public.invitation_views (
  id uuid primary key default gen_random_uuid(),
  invitation_id uuid not null references public.invitations(id) on delete cascade,
  viewed_at timestamptz not null default now(),
  referrer_domain text
);
create index if not exists invitation_views_invitation_time_idx
  on public.invitation_views(invitation_id, viewed_at desc);

create table if not exists public.admin_audit_events (
  id uuid primary key default gen_random_uuid(),
  admin_user_id uuid not null references auth.users(id),
  action text not null,
  target_type text not null,
  target_id text,
  metadata jsonb not null default '{}'::jsonb,
  created_at timestamptz not null default now()
);

alter table public.profiles enable row level security;
alter table public.invitation_views enable row level security;
alter table public.admin_audit_events enable row level security;

create policy "users read own profile" on public.profiles
  for select using (auth.uid() = id);
create policy "users update own profile" on public.profiles
  for update using (auth.uid() = id) with check (auth.uid() = id);

-- Public invitation data is visible only after verified publication.
create policy "public read published invitations" on public.invitations
  for select using (status in ('published','paid'));
create policy "public read events for published invitations" on public.events
  for select using (exists (select 1 from public.invitations i where i.id = invitation_id and i.status in ('published','paid')));
create policy "public read approved guestbook entries" on public.guestbook_entries
  for select using (is_approved and exists (select 1 from public.invitations i where i.id = invitation_id and i.status in ('published','paid')));
create policy "public submit guestbook entries" on public.guestbook_entries
  for insert with check (
    is_approved = false and
    exists (select 1 from public.invitations i where i.id = invitation_id and i.status in ('published','paid'))
  );
create policy "public read gallery for published invitations" on public.gallery_items
  for select using (exists (select 1 from public.invitations i where i.id = invitation_id and i.status in ('published','paid')));

-- Admin authorization must be assigned only by trusted server/service-role tooling.
-- The app should set a verified app_metadata.role='admin' claim after an explicit admin grant.
create policy "admins read all invitations" on public.invitations
  for select using ((auth.jwt() -> 'app_metadata' ->> 'role') = 'admin');
create policy "admins read all payments" on public.payments
  for select using ((auth.jwt() -> 'app_metadata' ->> 'role') = 'admin');
create policy "admins read audit events" on public.admin_audit_events
  for select using ((auth.jwt() -> 'app_metadata' ->> 'role') = 'admin');
create policy "admins read view analytics" on public.invitation_views
  for select using ((auth.jwt() -> 'app_metadata' ->> 'role') = 'admin');
create policy "owners read own invitation analytics" on public.invitation_views
  for select using (exists (select 1 from public.invitations i where i.id = invitation_id and i.owner_id = auth.uid()));

-- No client policy permits writing payment status, publishing status, admin roles,
-- or audit records. Trusted server endpoints/webhooks must perform those actions.
