create table public.fabio_hub_members (
 user_id uuid primary key references auth.users(id) on delete cascade,
 created_at timestamptz not null default now()
);
create table public.fabio_hub_inventory (
 id uuid primary key default gen_random_uuid(),
 name text not null check(length(trim(name)) between 1 and 150),
 location text not null check(location in ('frigo','dispensa','freezer')),
 quantity numeric check(quantity >= 0),
 unit text not null default '' check(length(unit) <= 35),
 note text not null default '' check(length(note) <= 1500),
 status text not null default 'available' check(status in ('available','low','expired')),
 expires_on date,
 created_at timestamptz not null default now(),
 updated_at timestamptz not null default now()
);
create table public.fabio_hub_shopping (
 id uuid primary key default gen_random_uuid(),
 name text not null check(length(trim(name)) between 1 and 150),
 quantity text not null default '' check(length(quantity) <= 100),
 purchased boolean not null default false,
 created_at timestamptz not null default now()
);
alter table public.fabio_hub_members enable row level security;
alter table public.fabio_hub_inventory enable row level security;
alter table public.fabio_hub_shopping enable row level security;
revoke all on public.fabio_hub_members,public.fabio_hub_inventory,public.fabio_hub_shopping from anon,authenticated;
grant select on public.fabio_hub_members to authenticated;
grant select,insert,update,delete on public.fabio_hub_inventory,public.fabio_hub_shopping to authenticated;
create policy fabio_hub_member_read on public.fabio_hub_members for select to authenticated using (user_id = (select auth.uid()));
create policy fabio_hub_inventory_members on public.fabio_hub_inventory for all to authenticated
using (exists(select 1 from public.fabio_hub_members where user_id=(select auth.uid())))
with check (exists(select 1 from public.fabio_hub_members where user_id=(select auth.uid())));
create policy fabio_hub_shopping_members on public.fabio_hub_shopping for all to authenticated
using (exists(select 1 from public.fabio_hub_members where user_id=(select auth.uid())))
with check (exists(select 1 from public.fabio_hub_members where user_id=(select auth.uid())));
create index fabio_hub_inventory_location_idx on public.fabio_hub_inventory(location,name);
create index fabio_hub_shopping_purchased_idx on public.fabio_hub_shopping(purchased,created_at);
