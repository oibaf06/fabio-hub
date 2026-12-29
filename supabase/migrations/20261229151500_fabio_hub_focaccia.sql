create table public.fabio_hub_focaccia (
  item text primary key check (item ~ '^[a-z0-9_]{1,60}$'),
  value smallint not null check (value between 0 and 4)
);
alter table public.fabio_hub_focaccia enable row level security;
revoke all on public.fabio_hub_focaccia from anon, authenticated, public;
grant select,insert,update on public.fabio_hub_focaccia to authenticated;
create policy household on public.fabio_hub_focaccia for all to authenticated
using (exists(select 1 from public.fabio_hub_members where user_id=(select auth.uid())))
with check (exists(select 1 from public.fabio_hub_members where user_id=(select auth.uid())));
