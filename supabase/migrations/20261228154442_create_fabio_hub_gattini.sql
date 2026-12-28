create table public.fabio_hub_cat_care (
 id uuid primary key default gen_random_uuid(),
 kind text not null check (kind in ('litter','appointment')),
 cat text not null default 'both' check (cat in ('both','uva','polpetta')),
 title text not null check (length(btrim(title)) between 1 and 150),
 when_at timestamptz not null,
 notes text not null default '' check (length(notes) <= 1500),
 done boolean not null default false,
 created_at timestamptz not null default now(),
 updated_at timestamptz not null default now()
);
create table public.fabio_hub_cat_orders (
 id uuid primary key default gen_random_uuid(),
 ordered_on date not null,
 shop text not null check (length(btrim(shop)) between 1 and 120),
 total_eur numeric(10,2) not null check (total_eur >= 0),
 items jsonb not null default '[]'::jsonb check (jsonb_typeof(items) = 'array' and jsonb_array_length(items) <= 100 and length(items::text) <= 50000),
 notes text not null default '' check (length(notes) <= 1500),
 order_ref text check (length(order_ref) <= 120),
 created_at timestamptz not null default now(),
 updated_at timestamptz not null default now()
);
alter table public.fabio_hub_cat_care enable row level security;
alter table public.fabio_hub_cat_orders enable row level security;
revoke all on public.fabio_hub_cat_care,public.fabio_hub_cat_orders from anon,authenticated,public;
grant select,insert,update,delete on public.fabio_hub_cat_care,public.fabio_hub_cat_orders to authenticated;
create policy fabio_hub_cat_care_members on public.fabio_hub_cat_care for all to authenticated
using (exists(select 1 from public.fabio_hub_members where user_id=(select auth.uid())))
with check (exists(select 1 from public.fabio_hub_members where user_id=(select auth.uid())));
create policy fabio_hub_cat_orders_members on public.fabio_hub_cat_orders for all to authenticated
using (exists(select 1 from public.fabio_hub_members where user_id=(select auth.uid())))
with check (exists(select 1 from public.fabio_hub_members where user_id=(select auth.uid())));
create index fabio_hub_cat_care_kind_time_idx on public.fabio_hub_cat_care(kind,when_at desc);
create index fabio_hub_cat_orders_date_idx on public.fabio_hub_cat_orders(ordered_on desc,created_at desc);
create unique index fabio_hub_cat_orders_ref_idx on public.fabio_hub_cat_orders(shop,order_ref) where order_ref is not null;
