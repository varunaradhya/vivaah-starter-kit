-- Prevent invitation owners from setting status to paid/published through the
-- Supabase REST API. App server routes and Razorpay webhook use service_role.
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

drop policy if exists "public read published invitations" on public.invitations;
create policy "public read published invitations" on public.invitations
  for select using (status in ('published','paid'));

drop policy if exists "public read events for published invitations" on public.events;
create policy "public read events for published invitations" on public.events
  for select using (exists (select 1 from public.invitations i where i.id = invitation_id and i.status in ('published','paid')));

drop policy if exists "public read approved guestbook entries" on public.guestbook_entries;
create policy "public read approved guestbook entries" on public.guestbook_entries
  for select using (is_approved and exists (select 1 from public.invitations i where i.id = invitation_id and i.status in ('published','paid')));

drop policy if exists "public submit guestbook entries" on public.guestbook_entries;
create policy "public submit guestbook entries" on public.guestbook_entries
  for insert with check (
    is_approved = false and
    exists (select 1 from public.invitations i where i.id = invitation_id and i.status in ('published','paid'))
  );

drop policy if exists "public read gallery for published invitations" on public.gallery_items;
create policy "public read gallery for published invitations" on public.gallery_items
  for select using (exists (select 1 from public.invitations i where i.id = invitation_id and i.status in ('published','paid')));
